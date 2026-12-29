/* Trang Điền bảng: mỗi bài là một thuật toán chạy bằng số cụ thể. Hai chế độ trên cùng một đề: xem chạy từng bước, và tự điền số vào bảng.
   Bài nằm ở STUDY.c[mã môn].fill (tệp study/<môn>-dienbang.js), mỗi bài:
     { id, t: chủ đề, n: tên, d: một câu giới thiệu, r: chỗ trong slide, sets: [[tên đề, tham số], ...], q: p => đề bài (markdown), fx: p => công thức các cột (markdown), run: (B, p) => ... }
   run nhận bộ ghi B (lớp FB bên dưới) và chạy thuật toán thật, nên đáp số luôn do máy tính ra, không gõ tay.
   Kết quả lưu chung chỗ với bài tự luận: S.study[mã môn].es['fb:' + id] = [2 điền đúng, 1 còn sai hoặc phải xem đáp án, ngày]. Không cần mạng hay AI. */
const vnum = (x, dp = 4) => { if (Math.abs(x) < 1e-12) x = 0; let s = x.toFixed(dp); if (dp) s = s.replace(/\.?0+$/, ''); return (s === '-0' ? '0' : s).replace('-', '−').replace('.', ','); };
class FB {
  constructor() { this.T = []; this.S = []; this.C = []; this.end = ''; }
  /* Mở một bảng mới. cols: tên cột, null là bảng không có dòng tên cột. */
  table(h, cols, o = {}) { this.T.push({ h, cols, rows: [], s: Math.max(0, this.S.length), ...o }); return this; }
  /* Bắt đầu một bước. m là lời giải thích (markdown), fig là hình SVG hoặc bỏ trống. */
  step(m, fig) { this.S.push({ m, fig, c: [] }); return this; }
  /* Thêm một dòng. Ô chữ thường là chữ cho sẵn, ô phải điền tạo bằng n hoặc pick. */
  row(...c) { const t = this.T.at(-1); t.rows.push({ s: Math.max(0, this.S.length - 1), c }); c.forEach((x, j) => { if (x?.fb && !x.nm) x.nm = t.cols?.[j] || ''; }); return this; }
  put(x) { x.fb = 1; x.i = this.C.length; x.s = this.S.length - 1; this.C.push(x); this.S.at(-1)?.c.push(x); return x; }
  /* Ô số. dp: số chữ số sau dấu phẩy, h: phép tính đã thay số, nm: tên ô nếu khác tên cột. */
  n(v, dp = 4, h = '', nm = '') { return this.put({ v, dp, h, nm }); }
  /* Ô chọn. */
  pick(v, o, h = '', nm = '') { return this.put({ v, o, h, nm }); }
}
const fbShow = x => x.o ? x.v : x.f || vnum(x.v, x.dp);
/* Đọc số người dùng gõ: nhận dấu phẩy, dấu chấm và phân số như 2/3. */
const fbNum = s => { s = String(s).trim().replace(/[−–]/g, '-').replace(/,/g, '.').replace(/\s+/g, ''); const m = /^([+-]?\d*\.?\d+)\/(\d*\.?\d+)$/.exec(s); if (m) return +m[2] ? m[1] / m[2] : NaN; return /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s) ? +s : NaN; };
/* Lệch vài đơn vị ở chữ số cuối vẫn tính là đúng, vì mỗi người làm tròn một chỗ. */
const fbOk = (x, s) => x.o ? s === x.v : Math.abs(fbNum(s) - x.v) <= (x.dp ? Math.max(4.01 * 10 ** -x.dp, Math.abs(x.v) / 1000) : .01);
const fbGet = (id, k) => (STUDY.c[id].fill || []).find(x => x.id === k), fbRun = (x, p) => { const B = new FB(); x.run(B, p); return B; };
let FT = null; // bài đang mở: { key, x, k: số thứ tự đề, mode, i: bước đang xem, val, ok, first, sh: ô đã xem đáp án, cur: ô đang điền, B }
function fbLoad(x, k = 0, mode = 'xem') { FT = { key: `${stC}/${x.id}`, x, k, mode, i: 0, val: {}, ok: {}, first: {}, sh: {}, hint: {}, cur: -1, B: fbRun(x, x.sets[k][1]), done: false }; }

function fbPage() {
  const id = stC, C = STUDY.c[id], x = fbGet(id, seen); if (x) return fbPlay(x); const s = stx(id), n = C.fill.filter(x => s.es['fb:' + x.id]?.[0] === 2).length;
  return `${sHead(id, `${n} trên ${C.fill.length} bài đã điền đúng`)}<div class="scr"><p class="note lead2">Mỗi bài là một thuật toán chạy bằng số nhỏ. Xem máy chạy từng bước trước, rồi đổi đề khác và tự điền số vào bảng.</p><div class="simls">${C.topics.map(t => [t, C.fill.filter(x => x.t === t.id)]).filter(x => x[1].length).map(([t, L]) => `<section class="glass block"><h2>${esc(t.n)}</h2><ul>${L.map(x => { const g = s.es['fb:' + x.id]; return `<li><a href="#practice/${id}/fill/${x.id}"><b>${esc(x.n)}${g ? ` <span class="tag g${g[0]}">${g[0] === 2 ? 'Đã điền đúng' : 'Nên làm lại'}</span>` : ''}</b><small>${esc(x.d)}</small></a></li>`; }).join('')}</ul></section>`).join('')}</div></div>`;
}
/* Một ô trong bảng. */
function fbCell(x, F) {
  if (!x?.fb) return x == null ? '' : inline(String(x)); if (F.mode === 'xem') return x.s > F.i ? '' : `<b>${esc(fbShow(x))}</b>`;
  const v = F.sh[x.i] ? fbShow(x) : F.val[x.i] ?? '', c = F.ok[x.i] ? (F.sh[x.i] ? 'sh' : 'ok') : v !== '' && F.ok[x.i] === false ? 'no' : '', a = `data-fb="${x.i}" class="${c}" ${F.ok[x.i] ? 'disabled' : ''} aria-label="${esc(String(x.nm).replace(/\$/g, ''))}"`;
  return x.o ? `<select ${a}><option value=""></option>${x.o.map(o => `<option${o === v ? ' selected' : ''}>${esc(o)}</option>`).join('')}</select>` : `<input ${a} value="${esc(v)}" inputmode="decimal" autocomplete="off" style="width:${Math.max(3.4, Math.min(8, fbShow(x).length * .6 + 1.7)).toFixed(1)}em">`;
}
const fbTable = (t, F) => F.mode === 'xem' && t.s > F.i ? '' : `<div class="fbt">${t.h ? `<h3>${inline(t.h)}</h3>` : ''}<div class="scroll"><table>${t.cols ? `<thead><tr>${t.cols.map(c => `<th>${inline(String(c))}</th>`).join('')}</tr></thead>` : ''}<tbody>${t.rows.map(r => `<tr class="${F.mode === 'xem' ? r.s === F.i ? 'now' : r.s > F.i ? 'fut' : '' : ''}">${r.c.map(x => `<td class="${x?.fb ? x.s === F.i && F.mode === 'xem' ? 'new' : '' : 'gv'}">${F.mode === 'xem' && r.s > F.i ? '' : fbCell(x, F)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>`;
const fbCalc = L => { const K = L.filter(x => x.h); return K.length ? `<ul class="fbc">${K.map(x => `<li>${x.nm ? `${inline(String(x.nm))} = ` : ''}${inline(x.h)}${x.o ? `, nên chọn <b>${esc(x.v)}</b>` : ` = <b>${esc(fbShow(x))}</b>`}</li>`).join('')}</ul>` : ''; };
/* Cột bên phải: hình và lời giải thích của bước đang xem, hoặc gợi ý cho ô đang điền. */
function fbSide(F) {
  const { B } = F, S = B.S, n = B.C.length;
  if (F.mode === 'xem') { const s = S[F.i]; return `${s.fig ? `<div class="fbg">${s.fig}</div>` : ''}<div class="tx fbm" role="status">${mdx(s.m)}${fbCalc(s.c)}${F.i === S.length - 1 && B.end ? `<div class="fbe">${mdx(B.end)}</div>` : ''}</div>`; }
  const did = Object.keys(F.ok).filter(k => F.ok[k]).length, x = B.C[F.cur]; let f = 0; while (f < S.length - 1 && S[f].c.every(c => F.ok[c.i])) f++; const g = S.slice(0, f + (did === n ? 1 : 0)).reverse().find(s => s.fig) || S.find(s => s.fig);
  return `${g ? `<div class="fbg">${g.fig}</div>` : ''}<div class="tx fbm" role="status">${F.done ? `<p><b>Xong bảng.</b> Đúng ngay lần đầu ${B.C.filter(c => F.first[c.i]).length} trên ${n} ô.</p><div class="fbe">${mdx(B.end || '')}</div>` : `<p><b>Đã đúng ${did} trên ${n} ô.</b> ${did ? '' : 'Điền từ trên xuống. Điền xong một ô thì bấm Enter, app chấm luôn ô đó. '}${x ? '' : 'Bấm vào một ô để xem gợi ý.'}</p>${x && !F.ok[x.i] ? `<p>Ô đang điền: <b>${inline(String(x.nm || 'số trong bảng'))}</b>${x.o ? '' : x.dp ? `, làm tròn ${x.dp} chữ số sau dấu phẩy` : ', số nguyên'}.${F.ok[x.i] === false && F.val[x.i] ? ' <span class="nog">Chưa đúng, tính lại nhé.</span>' : ''}</p>${F.hint[x.i] ? `<p>${x.h ? `Thay số: ${inline(x.h)}` : 'Ô này xem công thức ở phần Cách tính.'}</p>` : ''}<p class="two">${F.hint[x.i] ? '' : btn('fbhint', 'Gợi ý ô này', 'pill thin')}${btn('fbans', 'Hiện đáp án ô này', 'pill thin')}</p>` : ''}`}</div>`;
}
function fbPlay(x) {
  if (FT?.key !== `${stC}/${x.id}`) fbLoad(x); const F = FT, C = STUDY.c[stC], L = C.fill, nx = L[L.indexOf(x) + 1], T = stT(C, x.t), P = x.sets[F.k][1], fx = x.fx?.(P);
  return `<header class="ph sh simh"><a class="round soft" href="#practice/${stC}/fill" aria-label="Về danh sách bài" title="Danh sách bài">${ico(I.back)}</a><h1>${esc(x.n)}</h1><p>${esc(x.d)}</p><div>${nx ? `<a class="pill thin" href="#practice/${stC}/fill/${nx.id}">Bài sau</a>` : ''}</div></header>
  <div class="fbp"><section class="glass block scr" data-t="fbl"><div class="fbh"><div class="seg" role="group" aria-label="Chế độ">${[['xem', 'Xem chạy từng bước'], ['dien', 'Tự điền']].map(([k, n]) => btn('fbmode', n, F.mode === k ? 'on' : '', k, `aria-pressed="${F.mode === k}"`)).join('')}</div><label>Đề<select data-fbset>${x.sets.map((s, k) => `<option value="${k}"${k === F.k ? ' selected' : ''}>${esc(s[0])}</option>`).join('')}</select></label></div><div class="tx">${mdx(x.q(P))}</div>${fx ? `<details class="fbx"${F.mode === 'xem' && F.i > 1 ? '' : ' open'}><summary>Cách tính</summary><div class="tx">${mdx(fx)}</div></details>` : ''}<div class="fbs">${F.B.T.map(t => fbTable(t, F)).join('')}</div>${F.mode === 'dien' && !F.done ? `<p class="two">${btn('fball', 'Hiện hết đáp án', 'pill thin')}</p>` : ''}</section>
  <section class="glass block fbr"><div class="scr" data-t="fbr">${fbSide(F)}</div>${fbCtl(F)}</section></div>
  <p class="note simnt">${x.r ? `Slide: ${x.r.map(r => slide(stC, r)).join('; ')}. ` : ''}${esc(x.sets[F.k][2] || (F.k ? 'Đề do app soạn, đáp số do máy tính.' : 'Ví dụ trong slide.'))} <a href="#practice/${stC}/path/${T.id}">Đọc bài học</a></p>`;
}
function fbCtl(F) {
  const n = F.B.S.length, more = F.x.sets.length > 1;
  if (F.mode === 'dien') return F.done ? `<div class="two fbn">${btn('fbagain', 'Xóa hết, điền lại', 'pill thin')}${more ? btn('fbnext', 'Đề khác', 'pill dark', 'dien') : ''}</div>` : '';
  const b = (a, ic, lb, off) => btn('fbgo', ico(ic), 'round soft', a, `aria-label="${lb}" title="${lb}"${off ? ' disabled' : ''}`);
  return `<div class="simc"><input type="range" name="fbi" min="0" max="${n - 1}" value="${F.i}" aria-label="Kéo tới bước bất kỳ"><div>${b('home', simI.a, 'Về đầu', !F.i)}${b('back', simI.b, 'Bước trước', !F.i)}${F.i === n - 1 ? btn('fbnext', more ? 'Tự điền đề khác' : 'Tự điền', 'pill dark', 'dien') : btn('fbgo', `Bước sau ${ico(I.go)}`, 'pill dark', 'next')}${b('end', simI.d, 'Về cuối', F.i === n - 1)}<b class="simn">Bước ${F.i + 1} / ${n}</b></div></div>`;
}
/* Vẽ lại mà vẫn giữ con trỏ ở ô i. */
function fbDraw(i) { keep(); const e = i == null ? null : $(`[data-fb="${i}"]:not(:disabled)`); if (e) { e.focus({ preventScroll: true }); e.select?.(); } const r = $('.fbt .now:last-of-type') || $('.fbt .now'); if (FT.mode === 'xem' && r) { const b = $('.fbp>.scr'), a = r.getBoundingClientRect(), c = b.getBoundingClientRect(); if (a.bottom > c.bottom - 12) b.scrollTop += a.bottom - c.bottom + 30; else if (a.top < c.top) b.scrollTop -= c.top - a.top + 40; } }
function fbEnd() {
  const F = FT; if (F.done || !F.B.C.every(c => F.ok[c.i])) return; F.done = true; const n = F.B.C.length, k = F.B.C.filter(c => F.first[c.i]).length, s = stx(stC), g = k / n >= .8 && Object.keys(F.sh).length <= n * .1 ? 2 : 1, o = s.es['fb:' + F.x.id];
  if (!(o?.[0] === 2 && g < 2)) { s.es['fb:' + F.x.id] = [g, iso()]; save(); } toast(g === 2 ? 'Bảng đúng, đã ghi vào tiến độ.' : 'Đã điền hết. Làm thêm một đề nữa để chắc tay.');
}
function fbCheck(i, v) {
  const F = FT, x = F.B.C[i]; if (!x || F.ok[i]) return true; v = String(v).trim(); F.val[i] = v; if (!v) { delete F.ok[i]; return false; } const ok = fbOk(x, v); F.first[i] ??= ok && !F.hint[i]; F.ok[i] = ok; if (ok) fbEnd(); return ok;
}
const fbNextCell = i => FT.B.C.find(c => c.i > i && !FT.ok[c.i])?.i ?? FT.B.C.find(c => !FT.ok[c.i])?.i;
Object.assign(AY, {
  fbmode(m) { if (FT.mode === m) return; FT.mode = m; keep(); },
  fbgo(v) { const n = FT.B.S.length - 1; FT.i = v === 'home' ? 0 : v === 'end' ? n : Math.max(0, Math.min(n, FT.i + (v === 'next' ? 1 : -1))); fbDraw(); ($(`[data-a=fbgo][data-v=${v}]:not(:disabled)`) || $('.fbr .pill.dark'))?.focus({ preventScroll: true }); },
  fbnext(m) { fbLoad(FT.x, (FT.k + 1) % FT.x.sets.length, m); render(); $('.fbp .scr')?.scrollTo(0, 0); },
  fbagain() { fbLoad(FT.x, FT.k, 'dien'); render(); },
  fbhint() { FT.hint[FT.cur] = 1; fbDraw(FT.cur); },
  fbans() { const i = FT.cur; FT.first[i] = false; FT.sh[i] = FT.ok[i] = true; fbEnd(); FT.cur = fbNextCell(i) ?? -1; fbDraw(FT.cur); },
  fball() { for (const c of FT.B.C) if (!FT.ok[c.i]) { FT.first[c.i] = false; FT.sh[c.i] = FT.ok[c.i] = true; } fbEnd(); FT.cur = -1; keep(); },
});
addEventListener('focusin', e => { const i = e.target.dataset?.fb; if (i == null || !FT || FT.cur === +i) return; FT.cur = +i; const b = $('.fbr .scr'); if (b) b.innerHTML = fbSide(FT); });
addEventListener('input', e => { if (e.target.name === 'fbi' && FT) { FT.i = +e.target.value; fbDraw(); $('[name=fbi]')?.focus({ preventScroll: true }); } });
/* Rời ô hoặc bấm Enter thì chấm ô đó. Chỉ sửa lớp của ô, không vẽ lại cả trang để khỏi mất chỗ đang gõ. */
addEventListener('change', e => {
  if (e.target.matches?.('[data-fbset]')) { fbLoad(FT.x, +e.target.value, FT.mode); return render(); }
  const i = e.target.dataset?.fb; if (i == null || !FT) return; const ok = fbCheck(+i, e.target.value); if (FT.done) return void setTimeout(keep);
  e.target.className = ok ? 'ok' : FT.ok[i] === false ? 'no' : ''; if (ok) { e.target.disabled = true; if (e.target.tagName === 'SELECT' && FT.cur === +i) { const n = fbNextCell(+i); setTimeout(() => $(`[data-fb="${n}"]`)?.focus({ preventScroll: false })); } } const b = $('.fbr .scr'); if (b) b.innerHTML = fbSide(FT);
});
addEventListener('keydown', e => {
  const t = e.target, i = t.dataset?.fb;
  if (i != null && t.tagName === 'INPUT' && e.key === 'Enter') { e.preventDefault(); const ok = fbCheck(+i, t.value); FT.cur = ok ? fbNextCell(+i) ?? -1 : +i; return fbDraw(FT.cur); }
  if (view === 'practice' && stX === 'fill' && FT?.mode === 'xem' && !e.ctrlKey && !e.altKey && !e.metaKey && !/INPUT|SELECT|TEXTAREA/.test(t.tagName) && !$('#dlg').open && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { e.preventDefault(); AY.fbgo(e.key === 'ArrowRight' ? 'next' : 'back'); }
});
VS.practice.fill = fbPage;
/* Mỗi bài cũng là một hình kéo từng bước trong bài học, tên fb_<mã bài>, gạch ngang đổi thành gạch dưới. x.last: chỉ hiện chừng ấy bảng cuối cho gọn. */
for (const C of Object.values(STUDY.c)) for (const x of C.fill || []) {
  let B; const b = () => B ||= fbRun(x, x.sets[0][1]);
  STUDY.fig['fb_' + x.id.replace(/-/g, '_')] = { cap: `${x.n}. ${x.d}`, svg: v => `${b().S[v.b].fig || ''}<div class="fbl">${b().T.map(t => fbTable(t, { mode: 'xem', i: v.b })).filter(Boolean).slice(-(x.last || 9)).join('')}</div>`, out: v => { const s = b().S[v.b]; return [inline(s.m.replace(/\n+/g, ' ')), ...s.c.filter(x => x.h).map(x => `${x.nm ? `${inline(String(x.nm))} = ` : ''}${inline(x.h)}${x.o ? `, chọn <b>${esc(x.v)}</b>` : ` = <b>${esc(fbShow(x))}</b>`}`), ...(v.b === b().S.length - 1 && b().end ? [inline(b().end.replace(/\n+/g, ' '))] : [])].join('<br>'); }, get ctl() { return [{ k: 'b', n: 'Kéo để xem từng bước', min: 0, max: b().S.length - 1, step: 1, v: 0, f: k => `${k} trên ${b().S.length - 1}` }]; } };
}
