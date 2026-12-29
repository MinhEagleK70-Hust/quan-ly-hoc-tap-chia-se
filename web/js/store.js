const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const iso = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const at = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const add = (s, n) => { const d = at(s); d.setDate(d.getDate() + n); return iso(d); };
const dayNum = s => { const [y, m, d] = s.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, d) / 864e5); };
const WD = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const uid = () => Math.random().toString(36).slice(2, 9);
const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/gi, 'd').toLowerCase();

/* Mã kỳ viết như của trường: 20261 là học kỳ 1 năm học 2026–2027, số 3 là kỳ hè. */
const termNo = t => +t.slice(4), termYear = t => `${t.slice(0, 4)}–${+t.slice(0, 4) + 1}`;
const termShort = t => termNo(t) === 3 ? 'Học kỳ hè' : `Học kỳ ${termNo(t)}`, termName = t => `${termShort(t)}, ${termYear(t)}`;
const nextMain = t => termNo(t) === 1 ? t.slice(0, 4) + '2' : `${+t.slice(0, 4) + 1}1`;
const termToday = () => { const d = new Date(), y = d.getFullYear(), m = d.getMonth() + 1; return m >= 8 ? `${y}1` : m === 1 ? `${y - 1}1` : `${y - 1}2`; };

const KEY = 'e16-web';
const BLANK = { scene: 'betong', tasks: [], exams: [], tkb: {}, now: termToday(), terms: [], plan: [], extra: {}, off: {}, study: {}, road: {}, prog: null, max: LIMIT.max, total: 132, goal: 3.2 };
let S = { ...BLANK }, OLD = false; // OLD: dữ liệu lưu từ bản chưa có S.prog
try { const o = JSON.parse(localStorage.getItem(KEY) || 'null'); if (o) { OLD = !('prog' in o); S = { ...S, ...o }; } } catch { }
S.study = { ...S.study }; S.road = { ...S.road };
S.tasks = (S.tasks || []).filter(x => !x.hint || x.done); // bỏ gợi ý bài học của bản cũ

/* Chương trình đào tạo S.prog: 'e16' là danh mục ET-E16 có sẵn (CUR), { name, list } là chương trình người dùng tự nhập (program.js), null là chưa có.
   Học phần lấy từ chương trình trước, rồi tới S.extra. CURM chỉ còn để tra tên và tín chỉ theo mã. */
const CURM = Object.fromEntries(CUR.map(c => [c[0], c])), PROG = () => S.prog === 'e16' ? CUR : S.prog?.list || [];
let PMAP = {};
/* Dữ liệu cũ chưa có S.prog: ai có điểm hoặc lớp của môn ngành ET-E16 thì giữ chương trình có sẵn, người khác thì không. */
const progOf = d => { const own = c => CURM[c]?.[5] === 'nganh'; return (d.plan || []).some(p => own(p.c) && (p.l || p.qt != null || p.ck != null)) || Object.values(d.tkb || {}).some(K => K.cls?.some(k => own(k.c))) ? 'e16' : null; };
/* Bỏ các môn năm nhất ET-E16 bản cũ xếp sẵn mà chưa có điểm. */
const unseed = d => { d.plan = (d.plan || []).filter(p => p.l || p.qt != null || p.ck != null || !YEAR1[p.t]?.includes(p.c) || d.tkb?.[p.t]?.cls?.some(k => k.c === p.c)); };
if (OLD) { S.prog = progOf(S); if (!S.prog) unseed(S); }
const hash = s => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const norm = id => PMAP[id] ? id : PMAP[id.replace(/E$/, '')] ? id.replace(/E$/, '') : PMAP[id + 'E'] ? id + 'E' : CURM[id] ? id : CURM[id.replace(/E$/, '')] ? id.replace(/E$/, '') : CURM[id + 'E'] ? id + 'E' : id;
const cache = {};
function course(id) {
  if (cache[id]) return cache[id];
  const c = PMAP[id], x = S.extra[id], k = !c && !x && CURM[id], base = { id, tone: TONE[id] || ['olive', 'clay', 'slate', 'ember'][hash(id) % 4] };
  if (c) return cache[id] = { ...base, name: c[1], tc: c[2], std: c[3], pre: c[4] ? c[4].split(',') : [], block: S.prog === 'e16' && BLOCK_OF[id] || c[5], cpa: S.prog === 'e16' || c[2] > 0 && !/^(PE|MIL|FL)/.test(id) };
  if (k) return { ...base, name: k[1], tc: k[2], std: 0, pre: [], block: '', cpa: true };
  return { ...base, name: x ? x.name : id, tc: x ? x.tc : 0, std: 0, pre: [], block: '', cpa: !!(x && x.cpa) };
}
/* Mã do app tự đặt cho môn không có mã học phần thì không hiện ra. */
const idText = id => /^(TUON\d+|CT\d{3})$/.test(id) ? '' : id + ', ';
const opens = id => PROG().filter(c => c[4].split(',').includes(id)).map(c => c[0]);

/* Điểm chữ của từng lần học. Kỳ nào có GPA chính thức thì chỉ giữ tổ hợp điểm chữ khớp GPA đó. */
let GR = {}, FIT = {};
function grade() {
  GR = {}; FIT = {};
  for (const p of S.plan) { if (!course(p.c).cpa && !p.l) continue; const o = p.l ? [p.l] : possible(p.c, p.qt, p.ck, p.w); if (o.length) GR[p.id] = { l: o.length > 2 ? o[o.length >> 1] : o[0], opts: o }; }
  for (const [t, off] of Object.entries(S.off)) {
    const a = S.plan.filter(p => p.t === t && course(p.c).cpa && !(p.l in NOPT)), tc = a.reduce((s, p) => s + course(p.c).tc, 0);
    if (!tc || off.gpa == null || a.some(p => !GR[p.id]) || a.reduce((n, p) => n * GR[p.id].opts.length, 1) > 2e4) continue;
    let combos = [[]]; for (const p of a) combos = combos.flatMap(c => GR[p.id].opts.map(l => [...c, l]));
    const ok = combos.filter(c => r2(c.reduce((s, l, i) => s + PT[l] * course(a[i].c).tc, 0) / tc) === off.gpa);
    FIT[t] = ok.length; if (ok.length) a.forEach((p, i) => GR[p.id] = { l: ok[0][i], opts: [...new Set(ok.map(c => c[i]))] });
  }
}
const got = p => GR[p.id]?.l;
/* GPA chép từ eHUST chỉ dùng một lần để suy ra điểm chữ. Suy ra được thì ghi hẳn vào từng môn rồi bỏ GPA đó, từ đấy mọi số đều tính từ điểm người dùng nhập. */
let MIS = [];
const fixMarks = (t, skip) => { if (FIT[t] && S.off[t]?.gpa != null) for (const p of S.plan) if (p.t === t && p !== skip && !p.l && GR[p.id]?.opts.length === 1) p.l = GR[p.id].l; };
function settle() {
  for (const [t, o] of Object.entries(S.off)) {
    if (o.gpa == null || FIT[t] == null || FIT[t] > 1) continue;
    if (FIT[t]) fixMarks(t); else MIS.push([t, o.gpa]); delete o.gpa; delete o.cpa; if (!Object.keys(o).length) delete S.off[t];
  }
}
/* Sửa điểm một lần học. Đổi điểm thành phần thì điểm chữ được tính lại. */
function setMark(p, n) {
  fixMarks(p.t, p); delete FIT[p.t]; const old = p.l || null, moved = ['qt', 'ck', 'w'].some(k => k in n && (n[k] ?? null) !== (p[k] ?? null));
  Object.assign(p, n); if (moved && p.ck != null && course(p.c).cpa && (!('l' in n) || n.l === old)) p.l = null;
}
const termStat = t => { let s = 0, n = 0, bad = 0; for (const p of S.plan) { const c = course(p.c), l = got(p); if (p.t === t && c.cpa && l in PT) { s += PT[l] * c.tc; n += c.tc; if (!passed(p.c, l)) bad += c.tc; } } return { gpa: n ? r2(s / n) : null, tc: n, bad }; };
/* CPA lấy điểm cao nhất của mỗi học phần, học phần F vẫn tính 0 điểm. extra: điểm dự kiến {mã: điểm chữ}. */
function total(extra = {}, upTo = '99999') {
  const best = {}, ok = {};
  for (const p of S.plan) { const c = course(p.c), l = got(p); if (!c.cpa || !l || p.t > upTo) continue; if (passed(p.c, l)) ok[p.c] = c.tc; if (l in PT) best[p.c] = Math.max(best[p.c] ?? 0, PT[l]); }
  for (const [c, l] of Object.entries(extra)) { best[c] = Math.max(best[c] ?? 0, PT[l]); if (passed(c, l)) ok[c] = course(c).tc; }
  const n = Object.keys(best).reduce((s, c) => s + course(c).tc, 0), s = Object.entries(best).reduce((s, [c, x]) => s + x * course(c).tc, 0);
  return { cpa: n ? r2(s / n) : null, sum: s, tc: n, done: Object.values(ok).reduce((a, b) => a + b, 0), debt: Object.keys(best).filter(c => !ok[c]).reduce((s, c) => s + course(c).tc, 0) };
}
/* Trạng thái tốt nhất của một mã: đạt, đang học, đã xếp, chưa đạt hoặc chưa có. */
const state = id => { const a = S.plan.filter(p => p.c === id); return a.some(p => passed(id, got(p))) ? 'ok' : a.some(p => p.t === S.now && !got(p)) ? 'now' : a.some(p => p.t > S.now) ? 'plan' : a.some(p => got(p) === 'F') ? 'fail' : a.length ? 'wait' : 'none'; };
const missing = p => course(p.c).pre.filter(k => !S.plan.some(q => q.c === k && q.t < p.t && got(q) !== 'W'));

let COURSES = [];
function sync() {
  for (const k in cache) delete cache[k]; PMAP = Object.fromEntries(PROG().map(c => [c[0], c]));
  grade(); settle();
  S.terms = [...new Set([...S.terms, ...S.plan.map(p => p.t)])].sort();
  COURSES = S.plan.filter(p => p.t === S.now && !/^(PE|MIL)/.test(p.c)).map(p => course(p.c));
}
const save = () => { sync(); try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { toast('Trình duyệt không lưu được thay đổi.'); } };

sync();

let toastT; const toast = (m, undo) => { const t = $('#toast'); t.innerHTML = `<span>${esc(m)}</span>${undo ? '<button type="button">Hoàn tác</button>' : ''}`; t.className = 'on'; if (undo) $('button', t).onclick = () => { undo(); t.className = ''; }; clearTimeout(toastT); toastT = setTimeout(() => t.className = '', undo ? 6000 : 2800); };
