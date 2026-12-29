/* Chương trình đào tạo do người dùng tự nhập: đọc tệp Excel (.xlsx), Word (.docx), CSV hoặc bảng chép từ web, tìm các dòng có học phần, cho xem lại rồi lưu vào danh sách môn. App không tự xếp môn vào kỳ.
   Mọi thứ chạy trong trình duyệt, tệp không gửi đi đâu. Kết quả nằm ở S.prog = { name, list: [[mã, tên, tín chỉ, kỳ, '', khối]] }, cùng dạng với CUR.
   Chương trình ET-E16 có sẵn chỉ dùng khi S.prog = 'e16'. */
const isE16 = () => S.prog === 'e16', blockName = b => isE16() ? BLOCKS[b]?.[0] || '' : b;
/* Nhóm để hiện danh sách môn: [mã nhóm, tên, số tín chỉ cần]. Chương trình tự nhập nhóm theo khối, không có khối thì theo kỳ. */
const setOf = c => c.block || (isE16() ? '' : c.std ? `Học kỳ ${c.std}` : 'Các môn khác');
function progSets() {
  if (isE16()) return Object.entries(BLOCKS).map(([k, [n, need]]) => [k, n, need]);
  const G = new Map(); for (const c of PROG().map(c => course(c[0]))) { const k = setOf(c), g = G.get(k) || [0, c.block ? 0 : c.std || 99]; g[0] += c.tc; G.set(k, g); }
  return [...G].sort((a, b) => a[1][1] - b[1][1]).map(([k, [n]]) => [k, k, n]);
}

/* ===== Đọc tệp ===== */
class BadFile extends Error { }
const ZMAX = 40e6;
/* .xlsx và .docx là tệp zip. Chỉ giải nén các tệp con cần đọc. */
async function unzip(buf, want) {
  const v = new DataView(buf), out = {}; let e = buf.byteLength - 22; while (e >= 0 && v.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new BadFile('Tệp bị hỏng, không mở được.');
  let p = v.getUint32(e + 16, true), left = ZMAX;
  for (let i = v.getUint16(e + 10, true); i > 0 && v.getUint32(p, true) === 0x02014b50; i--) {
    const how = v.getUint16(p + 10, true), size = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), at0 = v.getUint32(p + 42, true), name = new TextDecoder().decode(new Uint8Array(buf, p + 46, nl)); p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true);
    if (!want(name)) continue; const s = at0 + 30 + v.getUint16(at0 + 26, true) + v.getUint16(at0 + 28, true); let st = new Blob([new Uint8Array(buf, s, size)]).stream(); if (how === 8) st = st.pipeThrough(new DecompressionStream('deflate-raw')); else if (how) throw new BadFile('Tệp nén theo kiểu app chưa đọc được.');
    const rd = st.getReader(), dec = new TextDecoder(); let t = ''; for (; ;) { const { value, done } = await rd.read(); if (done) break; if ((left -= value.length) < 0) throw new BadFile('Tệp quá lớn.'); t += dec.decode(value, { stream: true }); } out[name] = t + dec.decode();
  }
  return out;
}
const xml = t => new DOMParser().parseFromString(t, 'application/xml'), tagsOf = (n, t) => [...n.getElementsByTagNameNS('*', t)], flat = s => String(s ?? '').replace(/[\s\u00a0]+/g, ' ').trim();
async function rowsXlsx(buf) {
  const F = await unzip(buf, n => /^xl\/(sharedStrings\.xml|worksheets\/sheet\d+\.xml)$/.test(n)), words = n => tagsOf(n, 't').filter(t => t.parentNode.localName !== 'rPh').map(t => t.textContent).join('');
  const SS = F['xl/sharedStrings.xml'] ? tagsOf(xml(F['xl/sharedStrings.xml']), 'si').map(words) : [], col = r => [...r.replace(/\d/g, '')].reduce((n, c) => n * 26 + c.charCodeAt(0) - 64, 0) - 1;
  return Object.keys(F).filter(n => n.includes('sheet') && n.includes('worksheets')).sort((a, b) => a.match(/\d+/)[0] - b.match(/\d+/)[0]).flatMap(n => [null, ...tagsOf(xml(F[n]), 'row').map(r => { const o = []; tagsOf(r, 'c').forEach((c, i) => { const k = c.getAttribute('t'), v = tagsOf(c, 'v')[0]?.textContent ?? '', x = c.getAttribute('r') ? col(c.getAttribute('r')) : i; if (x < 200) o[x] = flat(k === 's' ? SS[+v] : k === 'inlineStr' ? words(c) : v); }); return Array.from(o, x => x || ''); })]);
}
async function rowsDocx(buf) {
  const body = tagsOf(xml((await unzip(buf, n => n === 'word/document.xml'))['word/document.xml'] || '<x/>'), 'body')[0]; if (!body) throw new BadFile('Không thấy nội dung trong tệp Word này.');
  const text = n => flat(tagsOf(n, 'p').map(p => tagsOf(p, 't').map(t => t.textContent).join('')).join(' ')), out = [];
  for (const n of body.children) if (n.localName === 'tbl') { out.push(null); for (const r of [...n.children].filter(x => x.localName === 'tr')) out.push([...r.children].filter(x => x.localName === 'tc').flatMap(c => [text(c), ...Array(Math.min(40, Math.max(0, (+tagsOf(c, 'gridSpan')[0]?.getAttributeNS('http://schemas.openxmlformats.org/wordprocessingml/2006/main', 'val') || 1) - 1))).fill('')])); }
    else { const s = flat(tagsOf(n, 't').map(t => t.textContent).join('')); if (s) out.push([s]); }
  return out;
}
const rowsHtml = t => [...new DOMParser().parseFromString(t, 'text/html').querySelectorAll('table')].flatMap(T => [null, ...[...T.rows].map(r => [...r.cells].flatMap(c => [flat(c.textContent), ...Array(Math.min(40, Math.max(0, c.colSpan - 1))).fill('')]))]);
/* Chữ thường: cột cách nhau bằng tab. Tệp CSV thì theo dấu phẩy hoặc chấm phẩy. */
function rowsText(t, csv) {
  const L = t.replace(/^\ufeff/, '').replace(/\r/g, '').split('\n'); if (!csv) return L.map(l => l.split('\t').map(flat));
  const d = (L[0].match(/;/g) || []).length > (L[0].match(/,/g) || []).length ? ';' : ',';
  return L.map(l => { const o = ['']; let q = false; for (const c of l) c === '"' ? q = !q : c === d && !q ? o.push('') : o[o.length - 1] += c; return o.map(flat); });
}
async function readFile(f) {
  if (f.size > 15e6) throw new BadFile('Tệp lớn hơn 15 MB.'); const buf = await f.arrayBuffer(), b = new Uint8Array(buf, 0, Math.min(4, buf.byteLength)), sig = [...b].map(x => x.toString(16).padStart(2, '0')).join('');
  if (sig === 'd0cf11e0') throw new BadFile('Đây là tệp kiểu cũ (.xls hoặc .doc). Mở bằng Excel hoặc Word, chọn Lưu thành, đổi sang .xlsx hoặc .docx rồi thử lại.');
  if (sig === '25504446') throw new BadFile('App chưa đọc được PDF. Hãy dùng tệp Excel, hoặc mở PDF chép bảng rồi dán.');
  if (sig === '504b0304') return /\.docx$/i.test(f.name) ? rowsDocx(buf) : /\.xlsx$/i.test(f.name) ? rowsXlsx(buf) : Promise.reject(new BadFile('Chỉ nhận tệp .xlsx, .docx hoặc .csv.'));
  const t = new TextDecoder().decode(buf); if (/<table[\s>]/i.test(t)) return rowsHtml(t); if (/\.(csv|txt|tsv)$/i.test(f.name)) return rowsText(t, !t.includes('\t')); throw new BadFile('Chỉ nhận tệp .xlsx, .docx hoặc .csv.');
}

/* ===== Tìm học phần trong bảng ===== */
const RCODE = /^[A-Z]{2,5}[ .-]?\d{3,5}[A-Z]{0,3}$/, codeIn = s => { const u = String(s || '').toUpperCase(); return RCODE.test(u) ? u.replace(/[^A-Z0-9]/g, '') : ''; };
const ROMAN = { i: 1, ii: 2, iii: 3, iv: 4, v: 5, vi: 6, vii: 7, viii: 8, ix: 9, x: 10 }, tcIn = s => { const m = /^(\d{1,2})(?:[.,]0+)?(?:\s*\(.*\))?$/.exec(s || ''); return m && +m[1] <= 20 ? +m[1] : null; };
const semIn = s => { const m = /^(?:(?:hoc )?ky|hk|semester)?\s*(\d{1,2}|[ivx]+)\b/.exec(fold(s || '')), n = m && (ROMAN[m[1]] || +m[1]); return n > 0 && n <= 12 ? n : 0; };
/* Dòng tiêu đề của bảng: vị trí cột mã, tên, tín chỉ, kỳ. */
function headRow(r) {
  const w = r.map(x => x.length > 40 ? '' : fold(x)), at1 = f => w.findIndex(f), n = at1(x => /^(ten\b|hoc phan$|mon hoc$|course (name|title)|name$|subject)/.test(x)), c = at1(x => /^(ma\b|course code|code\b|subject code)/.test(x)), t = at1(x => /(tin chi|\btc\b|\bstc\b|credit|khoi luong)/.test(x) && !/hoc phi/.test(x)), s = at1(x => /^((hoc )?ky\b|hk\b|semester)/.test(x)), b = at1(x => /^(phan loai|khoi kien thuc|nhom( hoc phan| mon)?|loai hoc phan)$/.test(x));
  return n >= 0 && (c >= 0 || t >= 0) ? { n, c, t, s, b } : null;
}
function findRows(R) {
  const out = [], had = new Set(); let H = null, G = null, sem = 0, blk = '';
  const put = (c, n, tc, std) => { const k = c || 'n:' + fold(n); if (had.has(k) || n.length < 2 || !/\p{L}{2}/u.test(n)) return; had.add(k); out.push({ c, n: cut(n, 120), tc: tc ?? 0, std: std || 0, blk: cut(H?.b >= 0 && row[H.b] || blk, 80) }); };
  /* Kỳ có ghi năm học (Học kỳ 1 - Năm học 2026-2027) thì giữ mã kỳ 20261, đọc xong mới đổi ra kỳ thứ mấy. */
  const semOf = x => +xlTerm(x) || semIn(x); let row = [];
  for (const r of R) {
    if (!r) { H = G = null; continue; } const full = r.filter(Boolean); if (!full.length) continue; row = r;
    const h = headRow(r); if (h) { H = h; G = null; continue; }
    const code = H?.c >= 0 ? codeIn(r[H.c]) || (/^(?=.*\d)(?=.*[A-Za-z]|\d{5,})[\w.-]{3,12}$/.test(r[H.c] || '') && tcIn(r[H.c]) == null ? r[H.c].toUpperCase().replace(/[^A-Z0-9]/g, '') : '') : codeIn(r.find(codeIn));
    /* Dòng phụ dưới tiêu đề: các cột Kỳ 1, 2, 3... Ô nào có số thì môn học ở kỳ đó. */
    if (H && !code) { const g = r.map((x, i) => [i, i > H.n ? semIn(x) : 0]).filter(x => x[1]); if (g.length > 3 && g.every((x, i) => x[1] === i + 1)) { G = g; continue; } }
    if (H && (code || (H.c < 0 && r[H.n])) && r[H.n]) {
      const tc = H.t >= 0 ? tcIn(r[H.t]) : null; if (!code && tc == null) continue;
      const g = G?.find(([i]) => r[i]); put(code, r[H.n], tc, g ? g[1] : H.s >= 0 && !G ? semOf(r[H.s]) || sem : sem); continue;
    }
    if (code) { const i = r.findIndex(x => codeIn(x) === code), a = r.slice(i + 1), k = a.findIndex(x => /\p{L}{2}/u.test(x) && !codeIn(x)); if (k >= 0) { const N = a.slice(k + 1).map(tcIn).filter(x => x != null); put(code, a[k], N[0], N[1] > 0 && N[1] < 13 ? N[1] : sem); continue; } const m = r[i + 1] === undefined && full.length === 1; if (m) continue; }
    /* Một ô chữ đứng riêng là tên khối kiến thức hoặc tên học kỳ. */
    const one = [...new Set(full.filter(x => /\p{L}{2}/u.test(x)))]; if (one.length === 1 && one[0].length < 120 && !/^(tong|cong|total|ghi chu|note)/.test(fold(one[0]))) { const s = /^((hoc )?ky|hk|semester)\b/.test(fold(one[0])) && semOf(one[0]); if (s) sem = s; else if (!/^(khung )?chuong trinh\b|^nguon\b/.test(fold(one[0]))) blk = one[0].replace(/^[\dIVX]+(\.\d+)*[.)]?\s+/, ''); }
  }
  const y0 = Math.min(...out.filter(x => x.std > 99).map(x => Math.floor(x.std / 10))); for (const x of out) if (x.std > 99) { const n = (Math.floor(x.std / 10) - y0) * 2 + Math.min(2, x.std % 10); x.std = n > MAXSEM ? 0 : n; }
  return out;
}
/* Chữ chép từ web nhiều khi mất cột: thử từng dòng "mã tên tín chỉ kỳ", rồi tới kiểu mỗi ô một dòng. */
function findText(t) {
  const a = findRows(rowsText(t)), b = []; for (const l of t.split('\n')) { const m = /^(?:\d+[.)]?\s+)?([A-Z]{2,5}\d{3,5}[A-Z]{0,3})\s+(.+?)\s+(\d{1,2})(?:\s*\([\d\s-]*\))?(?:\s+(\d{1,2}))?(?:\s|$)/.exec(flat(l)); if (m && !b.some(x => x.c === m[1])) b.push({ c: m[1], n: cut(m[2], 120), tc: +m[3], std: +m[4] > 0 && +m[4] < 13 ? +m[4] : 0, blk: '' }); }
  const seen = new Set(), c = parse(t).rows.filter(x => !seen.has(x.c) && seen.add(x.c)).map(x => ({ c: x.c, n: cut(x.name, 120), tc: x.tc, std: 0, blk: '' })); return [a, b, c].reduce((x, y) => y.length > x.length ? y : x);
}

/* ===== Giao diện ===== */
let PI = null, pasteHtml = '';
const progBtn = (cls = 'pill dark') => btn('prog', S.prog ? 'Đổi chương trình' : 'Nhập chương trình', cls);
const MAXSEM = 12;
function progCheck(L, name) {
  if (!L.length) return false; let k = 0; PI = L.slice(0, 250).map(x => ({ ...x, own: !x.c, c: x.c || `CT${String(++k).padStart(3, '0')}` }));
  dlg(`${dh('Kiểm tra lại chương trình')}<p>App tìm thấy ${PI.length} môn. Sửa chỗ nào đọc sai, bỏ chọn dòng không phải môn học.</p><form data-f="prog" class="pgf"><div class="g3 g2"><label>Tên chương trình<input name="name" maxlength="80" value="${esc(name)}" autocomplete="off"></label><label>Tổng tín chỉ cần học<input name="total" type="number" min="1" max="300" value="${Math.min(300, Math.max(1, sum(PI, x => /^(PE|MIL)/.test(x.c) ? 0 : x.tc)))}" required></label></div>
  <p class="note">Lưu xong, các môn nằm ở danh sách bên trái trang Môn học. App không tự xếp, bạn bấm dấu cộng hoặc kéo môn vào kỳ mình học. Cột Kỳ chỉ là gợi ý theo khung chương trình. Tổng tín chỉ đang cộng mọi môn, kể cả môn tự chọn, bạn sửa lại theo quy định của ngành.</p>
  <div class="pgt"><div class="pgh"><span></span><span>Mã</span><span>Tên môn</span><span>Tín chỉ</span><span>Kỳ</span></div>${PI.map((x, i) => `<div><input type="checkbox" name="on${i}" checked aria-label="Lấy môn ${esc(x.n)}"><span>${x.own ? '' : esc(x.c)}</span><input name="n${i}" value="${esc(x.n)}" maxlength="120" aria-label="Tên môn"><input name="t${i}" type="number" min="0" max="20" value="${x.tc}" aria-label="Tín chỉ"><input name="s${i}" type="number" min="1" max="${MAXSEM}" value="${x.std || ''}" aria-label="Kỳ"></div>`).join('')}</div><p class="err" role="alert"></p><div class="two"><button class="pill dark">Lưu chương trình</button>${btn('prog', 'Chọn tệp khác', 'pill thin')}</div></form>`, 'wide'); return true;
}
Object.assign(AC, {
  prog() { PI = null; pasteHtml = ''; dlg(`${dh('Nhập chương trình đào tạo')}<p>Chọn tệp Excel hoặc Word có bảng các môn học. App đọc mã môn, tên, số tín chỉ và kỳ học rồi cho bạn xem lại trước khi lưu.</p><p class="two">${btn('progfile', `Chọn tệp Excel, Word ${ico(I.up)}`, 'pill dark')}</p><h3 class="sub or">Hoặc dán từ eHUST</h3><p>Mở trang chương trình đào tạo, nhấn <kbd>Ctrl A</kbd> rồi <kbd>Ctrl C</kbd>, sau đó dán vào ô dưới. Bảng chép từ Excel, Word cũng dán được.</p><form data-f="progtext"><textarea name="x" rows="6" placeholder="Dán ở đây" aria-label="Chương trình đào tạo" required></textarea><p class="err" role="alert"></p><button class="pill thin">Đọc phần đã dán</button></form><p class="note">Tệp chỉ được đọc trong trình duyệt này, không gửi đi đâu.</p>`, 'mid'); },
  progfile() { const f = document.createElement('input'); f.type = 'file'; f.accept = '.xlsx,.docx,.csv,.xls,.doc'; f.onchange = () => f.files[0] && progOpen(f.files[0]); f.click(); },
});
async function progOpen(f) {
  const err = m => { const e = $('#dlg .err'); e ? e.textContent = m : toast(m); };
  try { if (!progCheck(findRows(await readFile(f)), f.name.replace(/\.\w+$/, '').slice(0, 80))) err('Không thấy môn học nào trong tệp. Bảng cần có cột mã hoặc tên môn, và cột tín chỉ.'); }
  catch (e) { if (!(e instanceof BadFile)) console.error(e); err(e instanceof BadFile ? e.message : 'Không đọc được tệp này. Thử chép bảng rồi dán vào ô.'); }
}
addEventListener('paste', e => { if (e.target.closest?.('form[data-f=progtext]')) pasteHtml = e.clipboardData?.getData('text/html') || ''; });
Object.assign(FC, {
  progtext(f, d) { const a = pasteHtml ? findRows(rowsHtml(pasteHtml)) : [], b = findText(d.get('x')); if (!progCheck(a.length >= b.length ? a : b, 'Chương trình của tôi')) $('.err', f).textContent = 'Chưa thấy môn học nào. Hãy chép cả bảng, gồm mã môn, tên và số tín chỉ.'; },
  prog(f, d) {
    const L = PI.map((x, i) => [x.c, d.get('n' + i).trim(), Math.min(20, Math.max(0, +d.get('t' + i) || 0)), Math.min(MAXSEM, Math.max(0, Math.round(+d.get('s' + i) || 0))), '', x.blk, d.has('on' + i)]).filter(x => x[6] && x[1]).map(x => x.slice(0, 6)); if (!L.length) { $('.err', f).textContent = 'Chưa chọn môn nào.'; return; }
    /* Môn đã xếp giữ nguyên. Môn chỉ có ở chương trình cũ thì chép tên và tín chỉ sang S.extra để không mất tên. */
    const u = snap(), has = new Set(L.map(x => x[0])); for (const { c } of S.plan) if (PMAP[c] && !has.has(c)) { const x = course(c); S.extra[c] ||= { name: x.name, tc: x.tc, cpa: x.cpa }; }
    S.prog = { name: d.get('name').trim() || 'Chương trình của tôi', list: L }; S.total = +d.get('total') || S.total; sync();
    seed(); PI = null; $('#dlg').close(); save(); if (location.hash === '#courses') render(true); else location.hash = '#courses'; toast(`Đã lưu ${L.length} môn. Bấm dấu cộng cạnh tên môn để xếp vào kỳ.`, u);
  },
});
/* Chỉ nhận đúng dạng khi khôi phục từ tệp sao lưu. */
function cleanProg(p) { if (p === 'e16') return p; if (!Array.isArray(p?.list)) return null; const list = p.list.filter(c => Array.isArray(c) && /^[A-Z0-9]{3,12}$/.test(c[0])).slice(0, 250).map(c => [c[0], String(c[1]).slice(0, 120), Math.min(20, Math.max(0, +c[2] || 0)), Math.min(MAXSEM, Math.max(0, Math.round(+c[3] || 0))), '', String(c[5] || '').slice(0, 80)]); return list.length ? { name: String(p.name || '').slice(0, 80), list } : null; }
