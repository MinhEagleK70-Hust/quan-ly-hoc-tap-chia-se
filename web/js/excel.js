/* Nhập bảng điểm, GPA từng kỳ, thời khóa biểu, lịch thi và buổi đổi lịch từ tệp Excel (.xlsx) hoặc CSV.
   App nhận ra loại bảng theo dòng tiêu đề, không theo tên tệp, nên chọn nhiều tệp cùng lúc hay một tệp nhiều trang tính đều được.
   Đọc tệp dùng readFile trong program.js. Tệp không gửi đi đâu, họ tên trong tệp không được lưu. */
const XCOL = { // tên cột: chữ không dấu, gạch dưới đổi thành dấu cách
  term: /^(hoc ky|ky|ky hoc|hk|semester)$/, code: /^(ma (hoc phan|hp|mon|mon hoc)|course (code|id))$/, name: /^(ten (hoc phan|hp|mon|mon hoc)|hoc phan|mon|mon hoc|course name)$/, tc: /^(so )?(tin chi|tc|stc)( hoc phan)?$|^credits?$/,
  qt: /^(diem )?(qt|qua trinh)$/, ck: /^(diem )?(ck|cuoi ky|thi)$/, w: /^trong so( ck| cuoi ky)?$/, l: /^diem chu$/,
  gpa: /^gpa( hoc ky)?$/, cpa: /^cpa$/, rl: /^(diem )?ren luyen$/, tl: /^(tin chi|tc) tich luy$/, cb: /^muc (canh bao|cc)$/,
  day: /^thu$/, half: /^buoi$/, a: /^(gio )?bat dau$/, b: /^(gio )?ket thuc$/, ab: /^(thoi gian|gio hoc)$/, per: /^tiet( hoc)?$/, k: /^ma lop( hoc)?$/, f: /^loai lop$/, r: /^phong( hoc| thi)?$/, w8: /^tuan( hoc)?$/, tm: /^(code|code teams|teams code|ma teams)$/, v: /^(so buoi )?vang$/,
  date: /^ngay( thi)?$/, kip: /^kip( thi)?$/, chg: /^noi dung thay doi$/,
};
function xlHead(r) {
  const H = {}; r.forEach((x, i) => { if (!x || x.length > 40) return; const s = fold(x).replace(/[_\s]+/g, ' ').replace(/[.:*]+$/, '').trim(); for (const k in XCOL) if (!(k in H) && XCOL[k].test(s)) { H[k] = i; break; } });
  const id = 'code' in H || 'name' in H;
  H.is = 'chg' in H && 'k' in H ? 'chg' : 'day' in H && id && ('w8' in H || 'a' in H || 'ab' in H) ? 'tkb' : 'date' in H && id ? 'exam' : 'gpa' in H && 'term' in H ? 'gpa' : id && ('qt' in H || 'ck' in H || 'l' in H || 'term' in H && 'tc' in H) ? 'mark' : '';
  return H.is ? H : null;
}
/* "20251", "2025.1", "Học kỳ 1 - Năm học 2025-2026", "HK hè 2025-2026" */
function xlTerm(s) {
  const t = fold(s || ''), no = x => /^(he|phu)$/.test(x) ? 3 : +x; let m = /(?:^|\D)(20\d\d)[.-]?([123])(?!\d)/.exec(t); if (m) return m[1] + m[2];
  m = /(?:ky|hk)\s*([123]|he|phu)(?!\d).*?(20\d\d)/.exec(t); if (m) return m[2] + no(m[1]); m = /(20\d\d)\s*[-–/]\s*20\d\d.*?(?:ky|hk)\s*([123]|he|phu)(?!\d)/.exec(t); return m ? m[1] + no(m[2]) : '';
}
/* Ngày trong Excel là số ngày tính từ 30/12/1899. */
function xlDate(s) {
  const n = +s; if (n > 40000 && n < 60000) return add('1899-12-30', Math.floor(n)); const m = /^(\d{1,2})[/.-](\d{1,2})[/.-](20\d\d)\b/.exec(s || ''), y = /^(20\d\d)-(\d\d)-(\d\d)\b/.exec(s || ''), d = m ? `${m[3]}-${pad(m[2])}-${pad(m[1])}` : y ? y[0] : '';
  return d && iso(at(d)) === d ? d : '';
}
/* Giờ: "08:00", "7h30", "0645", hoặc số của Excel (0,5 là 12 giờ trưa). */
function xlTime(s) {
  if (/^0?[.,]\d+$/.test(s || '')) { const n = Math.round(parseFloat(s.replace(',', '.')) * 1440); return `${pad(Math.floor(n / 60))}:${pad(n % 60)}`; }
  const m = /^(\d{1,2})[:hg](\d\d)?(?::\d\d)?$/i.exec(s || '') || /^(\d\d)(\d\d)$/.exec(s || ''); return m && +m[1] < 24 && +(m[2] || 0) < 60 ? `${pad(m[1])}:${pad(m[2] || 0)}` : '';
}
const xlDay = s => { const t = fold(s || '').replace(/^thu\s*|^t(?=\d)/, '').trim(), i = ['chu nhat', '', 'hai', 'ba', 'tu', 'nam', 'sau', 'bay'].indexOf(t); return /^(cn|chu nhat)$/.test(t) ? 0 : i > 1 ? i - 1 : /^[2-7]$/.test(t) ? +t - 1 : -1; };

/* Gom mọi bảng trong các tệp thành một kết quả. tkb, exams chưa gắn mã môn cho môn không ghi mã, việc đó làm ở xlPut. */
function xlRows(R, O) {
  let H = null, title = '', t = '';
  for (const r of R) {
    if (!r) { H = null; title = t = ''; continue; } const full = r.filter(Boolean); if (!full.length) continue;
    const h = xlHead(r); if (h) { H = h; t = ''; O.seen.add(h.is); continue; }
    if (full.length === 1) { const x = xlTerm(full[0]); if (!H) title ||= x; else if (x) t = x; continue; } if (!H) { title ||= xlTerm(full.join(' ')); continue; }
    const g = k => k in H ? r[H[k]] || '' : '', code = g('code').toUpperCase().replace(/[^A-Z0-9]/g, ''), c = /^(?=.*\d)[A-Z0-9]{3,12}$/.test(code) ? norm(code) : '', n = cut(g('name'), 120), tm = xlTerm(g('term')) || t || title;
    if (H.is === 'gpa') { const x = xlTerm(g('term')), v = num(g('gpa')); if (x && v != null && v <= 4) { const o = O.off[x] = { gpa: r2(v), cpa: num(g('cpa')) }; for (const [k, m] of [['rl', 100], ['tl', 400], ['cb', 9]]) { const d = /\d+/.exec(g(k)); if (d && +d[0] <= m) o[k] = +d[0]; } } continue; }
    if (H.is === 'chg') { if (g('k')) O.chg.push([g('k'), g('chg')]); continue; }
    if (!c && !/\p{L}{2}/u.test(n)) continue;
    if (H.is === 'mark') { const p = k => { const x = num(g(k)); return x == null ? null : r2(x); }, l = g('l').toUpperCase().replace(/\s/g, ''), w = +g('w').replace(',', '.'), k = Math.round(+g('tc').replace(',', '.')); O.rows.push({ c, name: n || c, tc: k > 0 && k <= 20 ? k : 0, t: tm, ...(p('qt') != null ? { qt: p('qt') } : {}), ...(p('ck') != null ? { ck: p('ck') } : {}), ...(Object.hasOwn(LTR, l) ? { l } : {}), ...(WEIGHTS.includes(w) ? { w } : {}) }); continue; }
    if (H.is === 'exam') { const date = xlDate(g('date')), kip = +(/\d/.exec(g('kip'))?.[0] || 0); if (date) O.exams.push({ c, n, date, kip, room: cut(g('r'), 120), t: tm }); else O.bad++; continue; }
    /* Thời khóa biểu: giờ lấy ở cột Bắt đầu, Kết thúc, hoặc cột Thời gian, hoặc tính từ tiết. */
    const ab = g('ab').split(/\s*[-–]\s*/), P = g('per').split(/\s*[-–,]\s*/).map(Number), up = /^chieu/.test(fold(g('half'))) && P[0] <= 6 ? 6 : 0, a = xlTime(g('a')) || xlTime(ab[0]) || PER_A[P[0] + up], b = xlTime(g('b')) || xlTime(ab[1]) || PER_B[P.at(-1) + up], d = xlDay(g('day')), w = weekList(g('w8').replace(/\s/g, '').replace(/[;.]/g, ','));
    if (d < 0 || !a || !b || a >= b || !w.length) { O.bad++; continue; }
    const id = /^\d{5,7}$/.test(g('k')) ? g('k') : '', f = cut(g('f'), 12) || 'LT+BT'; let k = O.cls.find(k => k.t === tm && (id ? k.k === id : k.c === c && k.n === n && k.f === f)); if (!k) O.cls.push(k = { t: tm, k: id, c, n, f, code: cut(g('tm'), 60), v: +g('v') || 0, s: [] });
    if (!k.s.some(s => s.d === d && s.a === a && s.w.join() === w.join())) k.s.push({ d, w, a, b, r: cut(g('r'), 120) });
  }
}
/* Ghi kết quả vào dữ liệu: điểm trước, rồi thời khóa biểu, lịch thi, buổi đổi lịch. Bảng nào không có trong tệp thì phần đó giữ nguyên. */
function xlPut(O, w1) {
  const msg = [], code = x => x.c || examCourse(x.n), group = L => Object.entries(L.reduce((o, x) => { (o[x.t || termToday()] ||= []).push(x); return o; }, {})), n = Object.keys(O.off).length;
  if (O.rows.length || n) { for (const x of O.rows) x.c = code(x); MIS = []; merge({ rows: O.rows, off: O.off }); if (O.rows.length) msg.push(`điểm và môn của ${new Set(O.rows.map(x => x.t)).size} kỳ`); if (n) msg.push(`GPA của ${n} kỳ`); }
  for (const [t, L] of group(O.cls)) {
    const old = S.tkb[t]?.cls || []; let i = 0;
    putTkb({ cls: L.map(({ t, ...k }) => { k.c = code(k); k.n ||= course(k.c).name; k.k ||= String(++i).padStart(5, '0'); return { ...k, x: old.find(o => o.k === k.k && o.c === k.c)?.x || [] }; }), exams: null }, t, monday(week1(t) || w1)); msg.push(`${L.length} lớp của ${termName(t).toLowerCase()}`);
  }
  for (const [t, L] of group(O.exams)) {
    const E = []; for (const x of L) { const c = code(x), e = E.find(e => e.c === c && e.date === x.date && e.kip === x.kip); if (!e) E.push({ c, n: x.n, date: x.date, ...(x.kip ? { kip: x.kip } : {}), room: x.room }); else if (x.room && !e.room.split(', ').includes(x.room)) e.room += (e.room ? ', ' : '') + x.room; }
    putExams(E, t); msg.push(`${E.length} lịch thi`);
  }
  const hit = new Map(); for (const [id, s] of O.chg) for (const K of Object.values(S.tkb)) for (const k of K.cls) if (k.k === id) { if (!hit.has(k)) hit.set(k, new Map()); for (const [a, x] of moves(s, k.s)) hit.get(k).set(a, x); }
  let m = 0; for (const [k, X] of hit) if (X.size) { k.x = [...X.values()]; m += X.size; } if (m) msg.push(`${m} buổi đổi lịch`);
  return msg;
}

/* ===== Giao diện ===== */
let XO = null;
const xlBtn = (kind, cls = 'pill thin') => btn('xl', 'Nhập từ Excel', cls, kind);
function xlSave(w1) {
  const u = snap(), msg = xlPut(XO, w1), bad = XO.bad; XO = null; if (!msg.length) { u(); $('#dlg .err').textContent = 'Chưa có lớp nào khớp với tệp đổi lịch. Hãy chọn kèm tệp thời khóa biểu.'; return; }
  save(); $('#dlg').close(); render(); toast(`Đã nhập ${msg.join(', ')}.${bad ? ` Bỏ qua ${bad} dòng thiếu ngày, giờ hoặc tuần học.` : ''}${MIS.length ? ` GPA ${MIS.map(([t, g]) => `${termName(t).toLowerCase()} trong tệp là ${f2(g)}`).join(', ')}, chưa khớp điểm từng môn, hãy kiểm tra lại.` : ''}`, u); MIS = [];
}
async function xlOpen(files) {
  const err = m => { const e = $('#dlg .err'); e ? e.textContent = m : toast(m); }, O = { rows: [], off: {}, cls: [], exams: [], chg: [], seen: new Set(), bad: 0 }; err('');
  for (const f of files) try { xlRows(await readFile(f), O); } catch (e) { if (!(e instanceof BadFile)) console.error(e); return err(`${f.name}: ${e instanceof BadFile ? e.message : 'không đọc được tệp này.'}`); }
  if (O.cls.length > 80) return err('Tệp có quá nhiều lớp, có vẻ là thời khóa biểu của cả trường. Hãy dùng tệp chỉ có các lớp của bạn.');
  const no = O.rows.filter(x => !x.t).length; if (no) return err('Bảng điểm chưa ghi học kỳ. Thêm cột Học kỳ, ví dụ 20251 là học kỳ 1 năm học 2025–2026.');
  if (!O.rows.length && !Object.keys(O.off).length && !O.cls.length && !O.exams.length && !O.chg.length) return err(O.seen.has('tkb') ? 'Các dòng trong tệp thiếu thứ, giờ học hoặc tuần học.' : 'Chưa thấy bảng nào đọc được. Dòng tiêu đề cần có các cột ghi ở trên.');
  XO = O; const t = O.cls.map(k => k.t || termToday()).find(t => !week1(t)); if (t) { $('#dlg [data-w1]').hidden = false; return err(`App chưa biết tuần 1 của năm học ${termYear(t)} bắt đầu ngày nào. Chọn ngày đó rồi bấm Nhập.`); }
  xlSave();
}
Object.assign(AC, {
  xl(kind) {
    XO = null; const g = kind === 'gpa';
    dlg(`${dh(g ? 'Nhập điểm từ Excel' : 'Nhập thời khóa biểu từ Excel')}<p>${g ? 'Chọn tệp bảng điểm. Có thêm tệp GPA, CPA từng kỳ thì chọn cùng lúc, app dùng nó để tìm đúng điểm chữ.' : 'Chọn tệp thời khóa biểu. Có thêm tệp lịch thi và tệp thay đổi lịch học thì chọn cùng lúc.'}</p><p class="two">${btn('xlfile', `Chọn tệp Excel ${ico(I.up)}`, 'pill dark')}</p><h3 class="sub or">Tệp cần có các cột</h3>${g ? '<p><b>Bảng điểm:</b> Học kỳ, Mã học phần, Tên học phần, Số tín chỉ, QT, CK. Có cột Điểm chữ thì app lấy luôn.</p><p><b>GPA từng kỳ:</b> Học kỳ, GPA, CPA.</p>' : '<p><b>Thời khóa biểu:</b> Thứ, Bắt đầu, Kết thúc, Học phần, Mã học phần, Mã lớp, Phòng, Tuần học.</p><p><b>Lịch thi:</b> Ngày thi, Kíp, Học phần, Mã học phần, Phòng thi.</p><p><b>Thay đổi lịch học:</b> Mã lớp, Nội dung thay đổi.</p>'}<form data-f="xl"><div data-w1 hidden><label>Ngày thứ Hai của tuần 1, học kỳ 1<input type="date" name="w" required></label><button class="pill dark">Nhập</button></div><p class="err" role="alert"></p></form><p class="note">${g ? 'Môn đã có trong app thì lấy điểm theo tệp, môn khác giữ nguyên.' : 'Thời khóa biểu cũ của kỳ đó được thay bằng tệp mới.'} Tệp chỉ được đọc trong trình duyệt này, không gửi đi đâu.</p>${g ? `<p class="note">Việc khác: ${btn('imp', 'Dán bảng điểm từ eHUST', 'link')}, ${btn('data', 'Sao lưu và thiết lập', 'link')}.</p>` : ''}`, 'mid');
  },
  xlfile() { const f = document.createElement('input'); f.type = 'file'; f.multiple = true; f.accept = '.xlsx,.csv,.xls'; f.onchange = () => f.files.length && xlOpen([...f.files]); f.click(); },
});
FC.xl = (f, d) => { if (XO && d.get('w')) xlSave(d.get('w')); };
