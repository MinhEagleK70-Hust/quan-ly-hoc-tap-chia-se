/* Trang Môn học: xếp môn theo kỳ, tiến độ chương trình, nhập từ eHUST. */
let aim = null, pool = { q: '', all: false }; // aim: kỳ sẽ nhận môn khi bấm dấu cộng
const target = () => aim && S.terms.includes(aim) ? aim : S.terms.find(t => t > S.now) || S.now;
const LTR = { ...PT, ...NOPT }, num = v => { const x = parseFloat(String(v).replace(',', '.')); return isFinite(x) && x >= 0 && x <= 10 ? x : null; };
const f2 = x => x == null ? '–' : x.toFixed(2).replace('.', ','), f1 = x => x == null ? '' : String(x).replace('.', ',');
const ltr = p => { const g = GR[p.id]; return !g ? '' : g.opts.length > 1 ? g.opts.join(' / ') : g.l; };
const tc = t => S.plan.filter(p => p.t === t && got(p) !== 'W').reduce((s, p) => s + course(p.c).tc, 0);
const TAG = { ok: 'Đã đạt', now: 'Đang học', plan: 'Đã xếp', fail: 'Chưa đạt', wait: 'Chờ điểm', none: 'Chưa xếp' };

function poolList() {
  const q = fold(pool.q.trim()), L = PROG().map(c => course(c[0])).filter(c => (pool.all || q || state(c.id) === 'none' || state(c.id) === 'fail') && (!q || fold(c.id + ' ' + c.name).includes(q)));
  if (!PROG().length) return `<p>Chưa có chương trình đào tạo. Nhập chương trình thì các môn hiện ở đây, hoặc bạn tự thêm từng môn.</p><p class="two">${progBtn()}</p>`;
  return progSets().map(([k, n]) => { const a = L.filter(c => setOf(c) === k).sort((a, b) => (a.std || 99) - (b.std || 99)); return a.length ? `<h3>${esc(n)}</h3><ul>${a.map(c => { const s = state(c.id), o = opens(c.id).length; return `<li draggable="true" data-c="${c.id}"><button type="button" class="nm" data-a="info" data-v="${c.id}"><b>${esc(c.name)}</b><small>${idText(c.id)}${c.tc} TC${s === 'none' ? (c.std ? `, gợi ý kỳ ${c.std}` : '') : `, ${TAG[s].toLowerCase()}`}${o > 1 ? `, mở đường cho ${o} môn` : ''}</small></button>${btn('put', ico(I.plus), 'mini', c.id, `aria-label="Thêm ${esc(c.name)} vào ${termName(target())}" title="Thêm vào ${termName(target())}"`)}</li>`; }).join('')}</ul>` : ''; }).join('') || '<p>Không có môn nào khớp.</p>';
}
function column(t) {
  const a = S.plan.filter(p => p.t === t).sort((a, b) => course(b.c).tc - course(a.c).tc), n = tc(t), sum = termNo(t) === 3, st = termStat(t), when = t < S.now ? 'past' : t === S.now ? 'now' : 'fut';
  const max = sum ? LIMIT.summer : S.max, last = total().done >= 96, warn = when === 'past' ? '' : n > max ? `Vượt ${max} tín chỉ` : !sum && n && n < LIMIT.min && !last ? `Dưới mức tối thiểu ${LIMIT.min} tín chỉ` : '';
  return `<section class="col ${when}${t === target() ? ' aim' : ''}" data-t="${t}"><header><button type="button" data-a="aim" data-v="${t}" aria-pressed="${t === target()}" title="Chọn làm kỳ nhận môn"><h2>${termShort(t)}</h2><span>${termYear(t)}</span></button><p><b>${n}</b> tín chỉ<i>${when === 'past' ? (st.gpa == null ? 'Đã qua' : 'GPA ' + f2(st.gpa)) : when === 'now' ? 'Đang học' : t === target() ? 'Đang chọn' : 'Dự kiến'}</i></p>
  ${when === 'past' ? '' : `<div class="load${warn ? ' bad' : ''}" role="img" aria-label="${n} trên tối đa ${max} tín chỉ"><i style="width:${Math.min(100, n / max * 100)}%"></i></div>`}${warn ? `<p class="warn">${warn}</p>` : ''}</header>
  <ul class="scr">${a.map(p => { const c = course(p.c), m = when === 'past' ? [] : missing(p); return `<li draggable="true" data-p="${p.id}"><button type="button" data-a="co" data-v="${p.id}"><i class="${c.tone}">${c.tc}</i><span><b>${esc(c.name)}</b><small>${[idText(c.id).slice(0, -2), c.cpa ? '' : 'không tính CPA'].filter(Boolean).join(', ')}</small>${m.length ? `<small class="warn">Cần học trước: ${m.map(k => esc(course(k).name)).join(', ')}</small>` : ''}</span><em>${ltr(p)}</em></button></li>`; }).join('') || '<li class="hint">Kéo môn vào đây, hoặc bấm dấu cộng cạnh tên môn.</li>'}</ul>
  <footer>${a.length && when !== 'fut' ? `<a class="txt" href="#gpa/grades/${t}">${a.some(p => course(p.c).cpa && !got(p)) ? 'Nhập điểm' : 'Xem điểm'}</a>` : ''}${when === 'fut' && t === S.terms.find(x => x > S.now) ? btn('begin', 'Bắt đầu kỳ này', 'txt', t) : ''}</footer>${a.length || when !== 'now' ? btn('clterm', ico(I.x), 'mini cx', t, `aria-label="Xóa ${termName(t)}" title="${a.length ? 'Bỏ môn hoặc xóa kỳ' : 'Xóa kỳ'}"`) : ''}</section>`;
}
const head = (h, sub, more = '') => `<header class="ph"><h1>${h}</h1><p>${sub}</p><div>${more}</div></header>`;
const empty = (h, p, main = btn('imp', 'Nhập từ eHUST', 'pill dark')) => `<section class="soon glass"><h1>${h}</h1><p>${p}</p><p class="two">${main}</p><p class="note">Dữ liệu chỉ lưu trong trình duyệt này. Đã có tệp sao lưu? ${btn('restore', 'Khôi phục', 'link')}</p></section>`;

const VC = {
  board() {
    const T = total(), left = S.plan.filter(p => p.t >= S.now && !got(p) && course(p.c).cpa).reduce((s, p) => s + course(p.c).tc, 0);
    return `<div class="page">${head('Xếp môn', `Đã tích lũy ${T.done} trên ${S.total} tín chỉ, đang học và đã xếp thêm ${left}.`, `<a class="pill thin" href="#gpa/grades">Nhập điểm</a>`)}<div class="board"><aside class="glass pool"><div class="sr">${ico(I.find)}<input id="pq" type="search" placeholder="Tìm học phần" aria-label="Tìm học phần" value="${esc(pool.q)}" autocomplete="off"></div>
    <div class="seg" role="group" aria-label="Lọc">${btn('pf', 'Chưa xếp', pool.all ? '' : 'on', '', `aria-pressed="${!pool.all}"`)}${btn('pf', 'Tất cả', pool.all ? 'on' : '', 1, `aria-pressed="${pool.all}"`)}</div><div class="scr" id="pl">${poolList()}</div>${btn('extra', `${ico(I.plus)}${PROG().length ? 'Môn ngoài chương trình' : 'Tự thêm môn'}`, 'txt')}</aside>
    <div class="cols scr" id="cols">${S.terms.map(column).join('')}<section class="col addt">${btn('addterm', `${ico(I.plus)}Thêm học kỳ`, 'pill thin')}</section></div></div></div>`;
  },
  program() {
    const all = PROG().map(c => course(c[0]));
    if (!all.length) return `<div class="page">${head('Chương trình', 'Chưa có chương trình đào tạo.')}<section class="soon glass"><h2 class="big">Thêm chương trình của bạn</h2><p>Chọn tệp Excel hoặc Word của trường, hoặc dán bảng chép từ eHUST. App tìm các môn học, bạn xem lại rồi lưu, sau đó tự xếp môn vào từng kỳ.</p><p class="two">${progBtn()}${btn('extra', 'Tự thêm từng môn', 'pill thin')}</p></section></div>`;
    return `<div class="page">${head('Chương trình', isE16() ? `ET-E16 từ K69, ${S.total} tín chỉ.` : `${esc(S.prog.name)}, ${all.length} môn, ${S.total} tín chỉ.`, MY && isE16() ? '' : progBtn('pill thin'))}<div class="scr full"><div class="blocks">${progSets().map(([k, n, need]) => { const L = all.filter(c => setOf(c) === k), sum = (...s) => L.filter(c => s.includes(state(c.id))).reduce((a, c) => a + c.tc, 0), ok = sum('ok'), nw = sum('now', 'wait'), pl = sum('plan'), miss = Math.max(0, need - ok - nw - pl), pool = L.reduce((a, c) => a + c.tc, 0);
      return `<section class="glass bk"><header><h2>${esc(n)}</h2><p><b>${ok}</b> / ${need} TC</p></header><div class="bar" role="img" aria-label="Đạt ${ok}, đang học ${nw}, đã xếp ${pl}, còn thiếu ${miss} tín chỉ"><i class="ok" style="flex:${ok}"></i><i class="now" style="flex:${nw}"></i><i class="plan" style="flex:${pl}"></i><i style="flex:${miss}"></i></div><p class="note">${miss ? `Còn ${miss} tín chỉ chưa xếp${pool > need ? `, chọn trong ${pool} tín chỉ` : ''}.` : 'Đã xếp đủ tín chỉ.'}</p><ul>${L.map(c => { const s = state(c.id); return `<li>${btn('info', `<i class="${s}"></i><span>${esc(c.name)}</span><small>${c.tc} TC${s === 'none' ? '' : ', ' + TAG[s].toLowerCase()}</small>`, '', c.id)}</li>`; }).join('')}</ul></section>`; }).join('')}</div></div></div>`;
  },
};

/* Đọc phần chữ chép từ hai tab của trang bảng điểm eHUST. Không lưu họ tên hay mã số sinh viên. */
function parse(text) {
  const out = [], off = {}; let t = '', cur = null;
  const re = /Học kỳ\s*(\d)\s*[-–]\s*Năm học\s*(\d{4})|(?:^|[\n\t ])([A-Z]{2,4}\d{4}[A-Z]{0,2})[\t\n ]+([^\t\n]+?)[\t\n ]+(\d{1,2})[ \t]*(?=\n|$)|\b(QT|CK)\s*:\s*(\d+(?:[.,]\d+)?)|(?:^|\n)\s*\d+[\t ]+(20\d{2}[123])[\t ]+(\d(?:[.,]\d+)?|-)[\t ]+(\d(?:[.,]\d+)?|-)(?:[\t ]+(\d+|-)[\t ]+(\d+|-)[\t ]+\S+[\t ]+\S+[\t ]+\S+[\t ]+(?:Mức )?(\d|-))?/g;
  for (const m of text.replace(/\r/g, '').matchAll(re)) {
    if (m[1]) { t = m[2] + m[1]; cur = null; }
    else if (m[3]) { out.push(cur = { c: norm(m[3]), name: m[4].trim(), tc: +m[5], t }); }
    else if (m[6]) { if (cur) cur[m[6].toLowerCase()] = num(m[7]); }
    else if (m[8]) off[m[8]] = { gpa: num(m[9]), cpa: num(m[10]), ...Object.fromEntries([['rl', m[11]], ['tl', m[12]], ['cb', m[13]]].filter(x => /^\d+$/.test(x[1] || '')).map(([k, v]) => [k, +v])) };
  }
  return { rows: out, off };
}
function merge({ rows, off }) {
  for (const r of rows) {
    if (!PMAP[r.c]) { const x = S.extra[r.c]; S.extra[r.c] = { cpa: r.tc > 0 && !/^(PE|MIL|FL)/.test(r.c), ...(x?.tc ? x : {}), name: r.name, tc: r.tc || x?.tc || 0 }; }
    let p = S.plan.find(p => p.c === r.c && p.t === r.t);
    if (!p) S.plan.push(p = { id: uid(), c: r.c, t: r.t });
    setMark(p, { ...(r.qt != null ? { qt: r.qt } : {}), ...(r.ck != null ? { ck: r.ck } : {}), ...(r.w ? { w: r.w } : {}) }); if (r.l) p.l = r.l;
  }
  for (const [t, o] of Object.entries(off)) if (o.gpa != null) S.off[t] = o;
  const open = rows.filter(r => r.ck == null && !r.l).map(r => r.t).sort().pop(), last = rows.map(r => r.t).sort().pop();
  if (rows.length) { S.now = open || (last >= S.now ? last : S.now); seed(); }
  save();
}
/* Ba học kỳ của một năm học cho ô chọn. Kỳ đã có thì ghi rõ và khóa lại, chọn sẵn kỳ k hoặc kỳ còn trống đầu tiên. */
const termOpts = (y, k) => { const free = [1, 2, 3].filter(n => !S.terms.includes(`${y}${n}`)), on = free.includes(k) ? k : free[0]; return [1, 2, 3].map(n => `<option value="${n}"${n === on ? ' selected' : ''}${free.includes(n) ? '' : ' disabled'}>${n === 3 ? 'Học kỳ hè' : `Học kỳ ${n}`}${free.includes(n) ? '' : ', đã có'}</option>`).join('') + (free.length ? '' : '<option value="" selected disabled hidden>Năm này đã đủ kỳ</option>'); };
/* Luôn có sẵn kỳ hiện tại và kỳ chính kế tiếp để xếp môn. */
const seed = () => { S.terms = [...new Set([...S.terms, S.now, nextMain(S.now)])].sort(); };
const snap = () => { const o = JSON.stringify(S); return () => { S = JSON.parse(o); save(); keep(); }; };
const done = (msg, undo) => { save(); keep(); if (msg) toast(msg, undo); };
const dh = h => `<header><h2>${h}</h2>${btn('close', ico(I.x), 'round soft', '', 'aria-label="Đóng"')}</header>`;
const opt = (v, l, on) => `<option value="${esc(v)}"${on ? ' selected' : ''}>${esc(l)}</option>`;
function place(id, t) {
  const c = course(id), q = S.plan.find(p => p.c === id && p.t === t); if (q) return toast(`${c.name} đã có trong ${termName(t)}.`);
  const old = S.plan.find(p => p.c === id && p.t >= S.now && !got(p)), u = snap(); // đã xếp ở kỳ khác thì chuyển sang
  if (old) old.t = t; else S.plan.push({ id: uid(), c: id, t });
  done(`${old ? 'Đã chuyển' : 'Đã thêm'} ${c.name} vào ${termName(t)}.`, u);
}
const about = c => { const w = opens(c.id); return `<p>${idText(c.id)}${c.tc} tín chỉ${c.block ? '. ' + esc(blockName(c.block)) : ''}${c.std ? `. Gợi ý học kỳ ${c.std}` : ''}.</p>${c.pre.length ? `<p>Học trước: ${c.pre.map(k => `<b>${esc(course(k).name)}</b> (${TAG[state(k)].toLowerCase()})`).join(', ')}.</p>` : ''}${w.length ? `<p>Mở đường cho: ${w.map(k => esc(course(k).name)).join(', ')}.</p>` : ''}`; };

/* eHUST không cho chép dòng tên học kỳ. App tách kỳ theo thứ tự mã môn, đoán tên kỳ rồi để người dùng kiểm tra. */
let GI = null;
const prevTerm = t => termNo(t) === 1 ? `${+t.slice(0, 4) - 1}2` : t.slice(0, 4) + (termNo(t) === 3 ? '2' : '1');
const groups = () => { const o = []; GI.r.rows.forEach((x, i) => { if (!i || GI.cut.has(i)) o.push([]); o.at(-1).push([x, i]); }); return o; };
function drawGroups() {
  let t = ''; const G = groups(), T = G.map((g, i) => { const n = g.reduce((s, [x]) => s + x.tc, 0); return t = !i ? (g.some(([x]) => x.ck == null && x.tc) ? termToday() : prevTerm(termToday())) : termNo(t) === 1 && n <= LIMIT.summer ? `${+t.slice(0, 4) - 1}3` : prevTerm(t); });
  const all = []; for (let y = +termToday().slice(0, 4), e = y - 7; y >= e; y--) all.push(y + '3', y + '2', y + '1');
  dlg(`${dh('Kiểm tra học kỳ')}<p>eHUST không cho chép tên học kỳ nên app tự đoán. Sửa lại nếu sai.</p><form data-f="gi">${G.map((g, i) => `<fieldset class="gi"><select name="t${i}" aria-label="Học kỳ của nhóm ${i + 1}">${all.map(x => opt(x, termName(x), x === T[i])).join('')}</select><p>${g.map(([x, k]) => k ? btn('gicut', esc(x.name), 'link2', k) : `<span>${esc(x.name)}</span>`).join(', ')}</p></fieldset>`).join('')}<p class="note">Hai kỳ bị gộp làm một? Bấm vào môn đầu tiên của kỳ cũ hơn để tách. Bấm lần nữa để gộp lại.</p><p class="err" role="status"></p><button class="pill dark">Nhập</button></form>`, 'mid');
}
function finish(r, u, msg) { const n = Object.keys(r.off).length; MIS = []; merge(r); if (r.rows.length) msg.push(`${r.rows.length} học phần`); if (n) msg.push(`GPA của ${n} kỳ`); $('#dlg').close(); render(); toast(`Đã nhập ${msg.join(', ')}.${MIS.length ? ` GPA ${MIS.map(([t, g]) => `${termName(t).toLowerCase()} trên eHUST là ${f2(g)}`).join(', ')}, chưa khớp điểm từng môn, hãy kiểm tra lại.` : ''}`, u); }

const AC = {
  aim(t) { aim = t; keep(); }, pf(v) { pool.all = !!v; keep(); },
  put(id) { place(id, target()); },
  start() { seed(); save(); render(); },
  /* Chọn học kỳ và năm học muốn thêm, kỳ cũ hay kỳ sau đều được. Kỳ đã có thì không chọn được. */
  addterm() {
    const t = nextMain(S.terms.filter(t => termNo(t) !== 3).at(-1) || S.now), y = +t.slice(0, 4), y0 = +termToday().slice(0, 4), a = Math.min(y0 - 7, +(S.terms[0] || t).slice(0, 4) - 1), b = Math.max(y0 + 5, y + 1);
    dlg(`${dh('Thêm học kỳ')}<form data-f="addterm"><div class="g3 g2"><label>Năm học<select name="y" data-ty>${Array.from({ length: b - a + 1 }, (_, i) => a + i).map(x => opt(x, `${x}–${x + 1}`, x === y)).join('')}</select></label><label>Học kỳ<select name="k">${termOpts(y, termNo(t))}</select></label></div><p class="err" role="alert"></p><button class="pill dark">Thêm</button></form>`);
  },
  rmterm(t) { const u = snap(); $('#dlg').close(); S.plan = S.plan.filter(p => p.t !== t); delete S.off[t]; S.terms = S.terms.filter(x => x !== t); done(`Đã xóa ${termName(t)}.`, u); },
  emterm(t) { const u = snap(), n = S.plan.filter(p => p.t === t).length; $('#dlg').close(); S.plan = S.plan.filter(p => p.t !== t); delete S.off[t]; done(`Đã bỏ ${n} môn khỏi ${termName(t)}.`, u); },
  clterm(t) {
    const a = S.plan.filter(p => p.t === t), g = a.filter(p => got(p) || p.qt != null || p.ck != null).length; if (!a.length) return A.rmterm(t);
    dlg(`${dh(termName(t))}<p>Kỳ này đang có ${a.length} môn.${g ? ` <b>${g} môn đã có điểm, bỏ đi là mất điểm đã nhập.</b>` : ''} Môn thuộc chương trình đào tạo vẫn còn trong danh sách bên trái.</p><div class="two">${btn('emterm', 'Bỏ hết môn, giữ kỳ', 'pill dark', t)}${t === S.now ? '' : btn('rmterm', 'Xóa cả kỳ', 'pill thin', t)}</div>`);
  },
  begin(t) { const u = snap(); S.now = t; aim = null; seed(); done(`${termName(t)} là kỳ hiện tại. Trang chủ đã đổi theo.`, u); },
  pick(v) { const [id, l] = v.split('|'), p = S.plan.find(p => p.id === id), u = snap(); setMark(p, { l }); done(`${course(p.c).name}: ${l}.`, u); },
  info(id) { const c = course(id), a = S.plan.filter(p => p.c === id).sort((a, b) => a.t.localeCompare(b.t)); dlg(`${dh(esc(c.name))}<div class="abt">${about(c)}</div>${a.length ? `<ul class="exl">${a.map(p => `<li><span><b>${termName(p.t)}</b><small>${ltr(p) || (p.t === S.now ? 'Đang học' : 'Chưa có điểm')}</small></span>${btn('co', 'Mở', 'txt', p.id)}</li>`).join('')}</ul>` : ''}<form data-f="place" data-c="${id}"><label>${state(id) === 'ok' ? 'Học cải thiện vào kỳ' : 'Xếp vào kỳ'}<select name="t">${S.terms.filter(t => t >= S.now).map(t => opt(t, termName(t), t === target())).join('')}</select></label><button class="pill dark">Xếp môn</button></form>`); },
  co(id) {
    const p = S.plan.find(p => p.id === id), c = course(p.c), fut = p.t > S.now;
    dlg(`${dh(esc(c.name))}<div class="abt">${about(c)}</div><form data-f="co" data-p="${id}"><label>Kỳ học<select name="t">${S.terms.map(t => opt(t, termName(t), t === p.t)).join('')}</select></label>${fut ? '' : `<div class="g3"><label>Quá trình<input name="qt" inputmode="decimal" value="${f1(p.qt)}" autocomplete="off"></label><label>Cuối kỳ<input name="ck" inputmode="decimal" value="${f1(p.ck)}" autocomplete="off"></label><label>Trọng số cuối kỳ<select name="w">${opt('', 'Chưa rõ', !p.w)}${WEIGHTS.map(w => opt(w, f1(w), p.w === w)).join('')}</select></label></div>
    <label>Điểm chữ<select name="l">${opt('', 'Tính từ điểm thành phần', !p.l)}${Object.keys(LTR).map(l => opt(l, NOPT[l] ? `${l}, ${NOPT[l]}` : l, p.l === l)).join('')}</select></label>`}${!PMAP[p.c] && S.extra[p.c] ? `<div class="g3"><label>Tín chỉ<input name="k" type="number" min="0" max="20" value="${c.tc}"></label></div><label class="chk"><input type="checkbox" name="cpa"${c.cpa ? ' checked' : ''}>Tính vào CPA</label>` : ''}<p class="err" role="alert"></p><div class="two"><button class="pill dark">Lưu</button>${btn('drop', 'Bỏ khỏi kỳ này', 'pill thin', id)}</div></form>`);
  },
  drop(id) { const u = snap(), p = S.plan.find(p => p.id === id); S.plan = S.plan.filter(x => x !== p); $('#dlg').close(); done(`Đã bỏ ${course(p.c).name} khỏi ${termName(p.t)}.`, u); },
  extra() { const e = isE16(); dlg(`${dh(PROG().length ? 'Môn ngoài chương trình' : 'Thêm môn')}<form data-f="extra"><label>Tên môn<input name="n" required maxlength="90" autocomplete="off" placeholder="${e ? 'Bóng đá 1' : 'Kinh tế vi mô'}"></label><div class="g3 g2"><label>Mã học phần, có thể bỏ trống<input name="c" maxlength="12" autocomplete="off"></label><label>Tín chỉ<input name="k" type="number" min="0" max="20" value="${e ? 0 : 3}" required></label></div><label class="chk"><input type="checkbox" name="cpa"${e ? '' : ' checked'}>Tính vào CPA</label><button class="pill dark">Thêm vào ${termName(target())}</button></form>`); },
  imp() { dlg(`${dh('Nhập từ eHUST')}<p>Mở từng trang dưới đây trên eHUST, nhấn <kbd>Ctrl A</kbd> rồi <kbd>Ctrl C</kbd>, sau đó dán vào ô. Dán một phần hay cả ba, nối tiếp nhau, đều được.</p><ol class="steps"><li><a href="https://e.hust.edu.vn/students/learn/timetable" target="_blank" rel="noopener">Thời khóa biểu</a>, chọn mục <b>Chi tiết</b>.</li><li><a href="https://e.hust.edu.vn/students/learn/personal-transcript" target="_blank" rel="noopener">Bảng điểm cá nhân</a>, tab <b>Điểm chi tiết</b>.</li><li>Cũng trang đó, tab <b>Điểm tổng hợp</b>.</li></ol><p class="note">Muốn có lịch kỳ sau khi eHUST chưa đưa vào Thời khóa biểu: chép trang <b>Đăng ký lớp học phần</b>, sau khi mọi lớp đã báo Thành công. Nhập riêng, đừng dán chung với thời khóa biểu.</p><form data-f="imp"><textarea name="x" rows="6" placeholder="Dán ở đây" aria-label="Nội dung chép từ eHUST" required></textarea><label data-w1 hidden>Ngày thứ Hai của tuần 1, học kỳ 1<input type="date" name="w"></label><p class="err" role="status"></p><button class="pill dark">Nhập</button></form><p class="note">Dữ liệu chỉ nằm trong trình duyệt này. Họ tên và mã số sinh viên không được lưu.</p>`, 'mid'); },
  gicut(i) { GI.cut.has(+i) ? GI.cut.delete(+i) : GI.cut.add(+i); drawGroups(); },
  data() { dlg(`${dh('Sao lưu và thiết lập')}<form data-f="set"><div class="g3 g2"><label>Tín chỉ tối đa mỗi kỳ<select name="m">${[[24, '24, bình thường'], [18, '18, bị hạn chế (ELITECH)'], [14, '14, bị hạn chế (chuẩn)']].map(([v, l]) => opt(v, l, S.max === v)).join('')}</select></label><label>Tổng tín chỉ chương trình<input name="n" type="number" min="60" max="250" value="${S.total}" required></label></div><button class="pill dark">Lưu thiết lập</button></form><div class="two">${btn('backup', 'Tải tệp sao lưu', 'pill thin')}${btn('restore', 'Khôi phục từ tệp', 'pill thin')}</div><p class="note">Có sẵn bảng điểm trên eHUST? ${btn('imp', 'Dán vào để điền nhanh', 'link')}, sau đó vẫn sửa được từng môn.</p><p class="note">Tệp sao lưu có điểm của bạn, chỉ nên giữ riêng. Dùng nó để chuyển sang trình duyệt hoặc máy khác.</p>`, 'mid'); },
  backup() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: KEY, data: S }, null, 1)], { type: 'application/json' })); a.download = `tu-hoc-e16-${iso()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4e3); toast('Đã tải tệp sao lưu.'); },
  restore() { const f = document.createElement('input'); f.type = 'file'; f.accept = '.json,application/json'; f.onchange = async () => { try { load(await f.files[0].text()); } catch { toast('Tệp này không phải tệp sao lưu của app.'); } }; f.click(); },
};
/* Chỉ nhận đúng các trường và kiểu dữ liệu của app, vì tệp có thể do người khác gửi. */
function clean(d) {
  const T = t => /^\d{4}[123]$/.test(t), C = c => /^[A-Z0-9]{3,12}$/.test(c), D = x => /^\d{4}-\d\d-\d\d$/.test(x), I = x => /^\w{1,20}$/.test(x) ? x : uid(), N = (x, a, b, z) => typeof x === 'number' && x >= a && x <= b ? x : z, L = l => Object.hasOwn(LTR, l) ? l : null;
  const o = { ...BLANK, scene: SCENES.some(s => s.id === d.scene) ? d.scene : BLANK.scene, now: T(d.now) ? d.now : BLANK.now, max: N(d.max, 1, 40, 24), total: N(d.total, 1, 300, 132), goal: N(d.goal, 1, 4, 3.2), extra: {}, off: {}, study: cleanStudy(d.study), road: Object.fromEntries(Object.entries(d.road || {}).filter(([k, v]) => /^[\w-]{1,20}$/.test(k) && [0, 1, 2, 3].includes(v))) };
  o.prog = 'prog' in d ? cleanProg(d.prog) : progOf(d); o.terms = d.terms.filter(T); o.plan = d.plan.filter(p => C(p.c) && T(p.t)).map(p => ({ id: I(p.id), c: p.c, t: p.t, qt: N(p.qt, 0, 10, null), ck: N(p.ck, 0, 10, null), w: N(p.w, 0, 1, null), l: L(p.l), g: L(p.g) || '' }));
  o.tasks = d.tasks.filter(x => D(x.date)).map(x => ({ id: I(x.id), title: String(x.title).slice(0, 160), date: x.date, ...(C(x.c) ? { c: x.c } : {}), ...(x.n ? { n: String(x.n).slice(0, 600) } : {}), ...(x.done ? { done: true } : {}), ...(x.star ? { star: true } : {}) }));
  o.exams = d.exams.filter(x => C(x.c) && D(x.date)).map(x => ({ id: I(x.id), c: x.c, date: x.date, ...(x.kip ? { kip: N(x.kip, 1, 9, 1) } : {}), ...(x.kip || x.room ? { room: cut(x.room || '', 200) } : {}), ...(T(x.e) ? { e: x.e } : {}) })); o.tkb = cleanTkb(d.tkb);
  for (const [k, x] of Object.entries(d.extra || {})) if (C(k)) o.extra[k] = { name: String(x.name).slice(0, 120), tc: N(x.tc, 0, 20, 0), cpa: !!x.cpa };
  for (const [k, x] of Object.entries(d.off || {})) if (T(k)) o.off[k] = { gpa: N(x.gpa, 0, 4, null), cpa: N(x.cpa, 0, 4, null), ...Object.fromEntries([['rl', 100], ['tl', 400], ['cb', 9]].filter(([k, m]) => N(x[k], 0, m, null) != null).map(([k]) => [k, x[k]])) };
  return o;
}
function load(text) {
  const j = JSON.parse(text); if (j.app !== KEY) throw 0; const d = clean(j.data);
  const u = snap(); S = d; $('#dlg').close(); save(); paint(); render(); toast('Đã khôi phục dữ liệu.', u);
}
const FC = {
  addterm(f, d) {
    const t = `${d.get('y')}${d.get('k') || ''}`, u = snap(); if (!/^\d{4}[123]$/.test(t) || S.terms.includes(t)) { $('.err', f).textContent = 'Năm học này đã có đủ các kỳ. Hãy chọn năm khác.'; return; }
    S.terms.push(aim = t); $('#dlg').close(); done(`Đã thêm ${termName(t)}.`, u);
    if (location.hash.startsWith('#gpa')) A.gt(t); else $(`.col[data-t="${t}"]`)?.scrollIntoView({ inline: 'center', block: 'nearest' });
  },
  place(f, d) { $('#dlg').close(); place(f.dataset.c, d.get('t')); },
  co(f, d) {
    const p = S.plan.find(p => p.id === f.dataset.p), u = snap(), bad = k => d.get(k)?.trim() && num(d.get(k)) == null;
    if (bad('qt') || bad('ck')) { $('.err', f).textContent = 'Điểm phải là số từ 0 đến 10.'; return; }
    if (d.get('t') !== p.t && S.plan.some(q => q !== p && q.c === p.c && q.t === d.get('t'))) { $('.err', f).textContent = 'Kỳ đó đã có môn này.'; return; }
    if (d.has('l')) setMark(p, { qt: num(d.get('qt')), ck: num(d.get('ck')), w: +d.get('w') || null, l: d.get('l') || null }); else fixMarks(p.t); p.t = d.get('t');
    if (d.has('k')) Object.assign(S.extra[p.c], { tc: Math.min(20, Math.max(0, +d.get('k') || 0)), cpa: d.has('cpa') });
    $('#dlg').close(); done('Đã lưu.', u);
  },
  extra(f, d) { const m = d.get('c').trim().toUpperCase().replace(/[^A-Z0-9]/g, ''), c = m.length < 3 ? examCourse(d.get('n')) : norm(m), t = target(); if (!c) return; if (!PMAP[c]) S.extra[c] = { name: d.get('n').trim(), tc: +d.get('k'), cpa: d.has('cpa') }; $('#dlg').close(); place(c, t); },
  imp(f, d) {
    const x = d.get('x'), k = readTkb(x), r = parse(x), n = Object.keys(r.off).length, err = m => { $('.err', f).textContent = m; };
    if (!k && !r.rows.length && !n) return err('Chưa thấy lớp hay học phần nào. Hãy chép cả trang. Với thời khóa biểu, nhớ chọn mục Chi tiết trước khi chép.');
    const t = k && (k.t || termToday()), w = k && (week1(t) || d.get('w'));
    if (k && !w) { $('[data-w1]', f).hidden = false; return err(`App chưa biết tuần 1 của năm học ${termYear(t)} bắt đầu ngày nào. Chọn ngày đó rồi bấm Nhập lần nữa.`); }
    const u = snap(), msg = []; if (k) { putTkb(k, t, monday(w)); msg.push(`${k.cls.length} lớp của ${termName(t).toLowerCase()}`); if (k.exams.length) msg.push(`${k.exams.length} lịch thi`); }
    if (!r.rows.some(x => !x.t)) return finish(r, u, msg);
    GI = { r, u, msg, cut: new Set(r.rows.flatMap((x, i, a) => i && x.c <= a[i - 1].c ? [i] : [])) }; drawGroups();
  },
  gi(f, d) {
    const G = groups(), T = G.map((_, i) => d.get('t' + i)); if (T.some((t, i) => i && t >= T[i - 1])) { $('.err', f).textContent = 'Các kỳ phải khác nhau và xếp từ mới đến cũ.'; return; }
    G.forEach((g, i) => g.forEach(([x]) => { x.t = T[i]; })); finish(GI.r, GI.u, GI.msg); GI = null;
  },
  set(f, d) { S.max = +d.get('m'); S.total = +d.get('n'); $('#dlg').close(); done('Đã lưu thiết lập.'); },
};
addEventListener('input', e => { if (e.target.id === 'pq') { pool.q = e.target.value; $('#pl').innerHTML = poolList(); } });
addEventListener('change', e => { if ('ty' in e.target.dataset) { const f = e.target.form; f.elements.k.innerHTML = termOpts(e.target.value, +f.elements.k.value); $('.err', f).textContent = ''; return; } const g = e.target.dataset.goal; if (g) { S.plan.find(p => p.id === g).g = e.target.value; save(); keep(); $(`[data-goal="${g}"]`)?.focus(); } if (e.target.id === 'goal') { S.goal = Math.min(4, Math.max(1, num(e.target.value) || 3.2)); save(); keep(); $('#goal').focus(); } });
/* Kéo thả môn giữa các kỳ, hoặc kéo về danh sách để bỏ. */
let drag = null;
addEventListener('dragstart', e => { const l = e.target.closest?.('[draggable]'); if (!l) return; drag = { ...l.dataset }; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', drag.c || drag.p); document.body.classList.add('drag'); });
addEventListener('dragover', e => { const z = drag && e.target.closest?.('.col[data-t],.pool'); $$('.over-me').forEach(x => x !== z && x.classList.remove('over-me')); if (z) { e.preventDefault(); z.classList.add('over-me'); } });
addEventListener('dragend', () => { drag = null; document.body.classList.remove('drag'); $$('.over-me').forEach(x => x.classList.remove('over-me')); });
addEventListener('drop', e => { const z = drag && e.target.closest?.('.col[data-t],.pool'); if (!z) return; e.preventDefault(); const { c, p } = drag, t = z.dataset.t; drag = null; document.body.classList.remove('drag');
  if (c) return t && place(c, t); if (!t) return A.drop(p); const x = S.plan.find(q => q.id === p); if (x.t === t) return; if (S.plan.some(q => q.c === x.c && q.t === t)) return toast('Kỳ đó đã có môn này.'); const u = snap(); x.t = t; done(`Đã chuyển ${course(x.c).name} sang ${termName(t)}.`, u); });
