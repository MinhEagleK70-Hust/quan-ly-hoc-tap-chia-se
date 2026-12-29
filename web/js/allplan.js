/* ĐANG ẨN: trang Kế hoạch giờ là phần nhắc việc (V.week trong app.js), không còn lối vào Lịch chung. Mã và dữ liệu cũ vẫn giữ.
   Lịch chung: chia giờ học mỗi ngày cho mọi môn sắp thi. Thiết lập ở S.study.ALL { st, m phút ngày trống, m2 phút ngày có lớp, off, need {mã môn: phút} }.
   Kết quả ghi vào S.study[mã môn].p như kế hoạch riêng từng môn. Môn chưa có nội dung trong app thì chia thành các buổi tự ôn. */
const GNEED = { ET2060E: 900, ED3220: 240 }, GSELF = 45, GWARM = 9, GSOON = 21;
const gpNeed = (id, o) => (o || S.study.ALL)?.need?.[id] ?? GNEED[id] ?? 600, gpName = id => STUDY.c[id]?.name || course(id).name;
const gpExams = () => [...S.exams].filter(x => x.date > iso() || (x.date === iso())).sort((a, b) => a.date.localeCompare(b.date) || (a.kip || 9) - (b.kip || 9)).filter((x, i, L) => L.findIndex(y => y.c === x.c) === i);
const gpSelf = (id, o) => Array.from({ length: Math.ceil(gpNeed(id, o) / GSELF) }, (_, i) => ({ id: `o:${i + 1}`, k: 'o', min: GSELF, pr: 2, n: `Tự ôn, buổi ${i + 1}` }));
const jobsOf = (id, o) => STUDY.c[id] ? jobs(id) : gpSelf(id, o), gpOn = () => !!S.study.ALL?.m, gpDaily = id => !STUDY.c[id] ? 0 : isMem(id) ? MDAY : MIXMIN;
/* Số phút học được của một ngày. Ngày có một môn thi chỉ học buổi còn lại, ngày thi hai môn thì nghỉ. */
function gpCap(d, o, E) { const n = E.filter(x => x.date === d).length, m = o.off.includes(at(d).getDay()) ? 0 : heldOn(d).length ? o.m2 : o.m; return n > 1 ? 0 : n ? r5(m * .5) : m; }
/* Hôm trước một ngày thi chỉ ôn các môn thi trong hai ngày tới. */
const gpFor = (d, x, E) => x.date > d && (!E.some(y => y.date === add(d, 1)) || x.date <= add(d, 2));

function gpBuild(o) {
  const E = gpExams(), F = o.st < iso() ? iso() : o.st, D = []; for (let d = F; E.length && d < E.at(-1).date; d = add(d, 1)) D.push(d);
  const run = top => {
    const cap = Object.fromEntries(D.map(d => [d, gpCap(d, o, E)])), res = {}, used = Object.fromEntries(D.map(d => [d, 0]));
    const G = E.map(x => { const soon = dayNum(x.date) - dayNum(iso()) <= GSOON, ws = soon ? F : add(x.date, -GWARM), W = D.filter(d => d >= ws && gpFor(d, x, E) && cap[d]); return { x, id: x.c, W, L: jobsOf(x.c, o).filter(j => j.pr <= top && !S.study[x.c]?.done[j.id]), i: 0, put: 0, sum: 0, q: {}, p: {} }; });
    /* Phần đã học hôm nay trừ vào giờ của hôm nay. */
    if (D[0] === iso()) used[iso()] = sum(E, x => sum(jobsOf(x.c, o).filter(j => S.study[x.c]?.done[j.id] === iso()), j => j.min));
    for (const d of D) { for (const g of G) if (g.W.includes(d) && g.W[0] !== d) used[d] += gpDaily(g.id); used[d] = Math.min(used[d], cap[d]); res[d] = cap[d] - used[d]; }
    /* Mỗi môn trải theo chỗ trống của từng ngày, tối đa 60% một ngày, hôm trước ngày thi môn khác thì tối đa 20%. Môn học thuộc trải đều vì cần gặp lại nhiều lần. */
    for (const g of G) {
      const R = sum(g.L, j => j.min), lim = d => Math.min(res[d], cap[d] * (!E.some(y => y.date === add(d, 1)) ? .6 : g.x.date === add(d, 1) ? 1 : .2)), w = d => isMem(g.id) ? cap[d] : res[d], get = f => sum(g.W, d => Math.min(w(d) * f, lim(d)));
      let a = 0, b = 50; for (let i = 0; i < 40; i++) { const f = (a + b) / 2; get(f) < R ? a = f : b = f; } for (const d of g.W) { g.q[d] = Math.min(w(d) * b, lim(d)); res[d] -= g.q[d]; }
    }
    const put = (g, d) => { const j = g.L[g.i++]; g.p[j.id] = d; g.put += j.min; used[d] += j.min; };
    for (const d of D) {
      for (const g of G) g.sum += g.q[d] || 0;
      for (;;) { const c = G.filter(g => g.i < g.L.length && g.W.includes(d) && g.sum - g.put >= g.L[g.i].min / 2 && used[d] + g.L[g.i].min <= cap[d] + 10).sort((a, b) => (b.sum - b.put) - (a.sum - a.put))[0]; if (!c) break; put(c, d); }
    }
    /* Buổi còn sót: tìm ngày còn chỗ, không đặt trước buổi đã xếp cuối cùng. */
    for (const g of G) while (g.i < g.L.length) { const last = Object.values(g.p).at(-1) || '', d = g.W.find(d => d >= last && used[d] + g.L[g.i].min <= cap[d] + 10); if (!d) break; put(g, d); }
    return { D, E, G, cap, used, miss: G.map(g => [g.id, g.L.length - g.i]).filter(x => x[1]) };
  };
  let r; for (const top of [4, 3, 2]) { r = run(top); r.top = top; if (!r.miss.length) break; } return r;
}
function gpApply(o) {
  const r = gpBuild(o); S.study.ALL = { ...stx('ALL'), ...o };
  for (const g of r.G) { const s = stx(g.id), old = Object.fromEntries(Object.entries(s.p).filter(([k]) => s.done[k])); Object.assign(s, { st: r.D[0], off: o.off, m: 0, p: { ...old, ...g.p } }); }
  return r;
}
const gpOpt = () => { const a = S.study.ALL || {}, late = new Date().getHours() >= 21; return { st: a.st > iso() ? a.st : late ? add(iso(), 1) : iso(), m: a.m || 300, m2: a.m2 || 240, off: a.off || [], need: a.need || {} }; };
const gpPlanned = id => { const p = S.study[id]?.p || {}; return jobsOf(id).filter(j => p[j.id]); };
const gpOnDay = d => gpExams().map(x => [x.c, gpPlanned(x.c).filter(j => S.study[x.c].p[j.id] === d)]).filter(x => x[1].length);
const gpMiss = () => gpExams().flatMap(x => gpPlanned(x.c).filter(j => S.study[x.c].p[j.id] < iso() && !S.study[x.c].done[j.id]).map(j => [x.c, j]));
/* Thứ tự trong ngày: môn cần làm bài trước, môn tự ôn giữa, môn học thuộc cuối. */
const gpSort = L => [...L].sort((a, b) => (isMem(a[0]) - isMem(b[0])) || (!STUDY.c[a[0]] - !STUDY.c[b[0]]));
const gpTone = id => `<i class="cdot" style="--k:var(--k${Math.max(0, S.exams.map(x => x.c).filter((c, i, a) => a.indexOf(c) === i).sort().indexOf(id)) % 6})"></i>`;
const gpActive = d => gpExams().filter(x => STUDY.c[x.c] && x.date > d && gpFor(d, x, gpExams()) && (Object.values(S.study[x.c]?.p || {}).some(v => v && v < d) || (d === iso() && isMem(x.c) && mDue(x.c).length))).map(x => x.c);

function setupAll(form) {
  const o = form || gpOpt(), E = gpExams(); if (!E.length) return dlg(`${dh('Lịch chung')}<p>Chưa có buổi thi nào sắp tới. Thêm lịch thi ở trang chủ rồi quay lại đây.</p>`);
  const H = v => [120, 150, 180, 210, 240, 270, 300, 330, 360].map(n => opt(n, hmin(n), n === v)).join(''), self = E.filter(x => !STUDY.c[x.c]), r = gpBuild(o), top = Math.max(0, ...r.D.map(d => r.used[d])), cut2 = r.top < 4;
  dlg(`${dh('Lịch chung')}<form data-f="setupall"><p>${E.length} môn thi, từ ${sd(E[0].date)} đến ${sd(E.at(-1).date)}.</p><div class="g3"><label>Bắt đầu<input type="date" name="st" value="${o.st}" min="${iso()}" max="${add(E.at(-1).date, -1)}" required></label><label>Ngày có lớp<select name="m2">${H(o.m2)}</select></label><label>Ngày không có lớp<select name="m">${H(o.m)}</select></label></div>
  <fieldset class="wd"><legend>Ngày nghỉ</legend>${[1, 2, 3, 4, 5, 6, 0].map(d => `<label><input type="checkbox" name="off" value="${d}"${o.off.includes(d) ? ' checked' : ''}><span>${d ? 'T' + (d + 1) : 'CN'}</span></label>`).join('')}</fieldset>
  ${self.length ? `<h3>Môn chưa có nội dung trong app</h3><p class="note">Bạn tự ước lượng cần bao nhiêu giờ. Để 0 nếu không muốn xếp.</p><div class="g3">${self.map(x => `<label>${esc(gpName(x.c))}<input type="number" name="need:${x.c}" min="0" max="60" step="1" value="${Math.round(gpNeed(x.c, o) / 60)}"></label>`).join('')}</div>` : ''}
  <p class="note" role="status">${r.D.length ? `${sum(r.G, g => g.i)} buổi trong ${r.D.length} ngày, ngày nhiều nhất ${hmin(top)}. ${r.miss.length ? `Chưa đủ giờ cho ${r.miss.map(([c, n]) => `${esc(gpName(c))} (${n} buổi)`).join(', ')}. Nên tăng giờ hoặc bớt ngày nghỉ.` : cut2 ? 'Đã bỏ các buổi ưu tiên thấp để vừa số giờ, xem ở mục Nếu còn giờ của từng môn.' : 'Đủ chỗ cho mọi buổi.'}` : 'Không còn ngày nào để xếp.'}</p><p class="err" role="alert"></p><button class="pill dark">${gpOn() ? 'Lưu và xếp lại' : 'Xếp lịch chung'}</button></form>`, 'mid');
}
const gpRead = f => { const d = new FormData(f), need = {}; for (const [k, v] of d) if (k.startsWith('need:')) need[k.slice(5)] = Math.min(60, Math.max(0, Math.round(+v || 0))) * 60; return { st: d.get('st') || iso(), m: +d.get('m'), m2: +d.get('m2'), off: d.getAll('off').map(Number), need: { ...(S.study.ALL?.need || {}), ...need } }; };
addEventListener('change', e => { const f = e.target.closest('form[data-f=setupall]'); if (!f) return; const n = e.target.name, v = e.target.value; setupAll(gpRead(f)); const g = $('form[data-f=setupall]'); (n === 'off' ? $(`[name=off][value="${v}"]`, g) : g.elements[n])?.focus(); });
FY.setupall = f => { const o = gpRead(f); if (o.off.length > 6) { $('.err', f).textContent = 'Cần ít nhất một ngày học trong tuần.'; return; } const u = snap(), r = gpApply(o); $('#dlg').close(); save(); if (location.hash === '#plan/all') render(true); else location.hash = '#plan/all'; toast(`Đã xếp ${sum(r.G, g => g.i)} buổi vào ${r.D.length} ngày.`, u); };

const gpRow = ([id, j]) => { const d = S.study[id].done[j.id], v = `${id}|${j.id}`; return `<li class="${d ? 'done' : ''}">${btn('gpdone', '', 'tick', v, `aria-label="${d ? 'Bỏ đánh dấu' : 'Đánh dấu xong'}: ${esc(j.n)}"`)}<span><b>${esc(j.n)}</b><small>${gpTone(id)}${esc(gpName(id))}${j.k === 'o' ? ', học theo tài liệu của bạn' : ''}</small></span><em>${j.min} phút</em>${j.k === 'o' ? '' : btn('gpgo', d ? 'Mở lại' : 'Bắt đầu', 'go', v)}</li>`; };
const gpDayRows = d => gpActive(d).map(id => { const W = isWr(id), n = isMem(id) ? mDue(id).length : W ? fDue(id).length : 0, dn = isMem(id) || W ? Object.keys(mCd(id)).length && !n : stx(id).mix === iso(), can = isMem(id) || W ? n : mixOk(id); return `<li class="${dn ? 'done' : ''}"><i class="dot"></i><span><b>${isMem(id) ? (n ? `Nhẩm ${Math.min(n, MDAY)} thẻ tới hạn` : 'Thẻ tới hạn') : W ? (n ? `Nhắc lại ${n} công thức tới hạn` : 'Công thức tới hạn') : 'Ôn trộn 10 câu'}</b><small>${gpTone(id)}${esc(gpName(id))}${can || dn ? '' : ', mở sau khi học xong phần đầu'}</small></span><em>${gpDaily(id)} phút</em>${can ? btn('gpmix', 'Bắt đầu', 'go', id) : ''}</li>`; }).join('');
const gpClass = d => { const L = heldOn(d); return L.length ? `Có lớp ${[...new Set(L.map(s => `${s.a}–${s.b} ${course(s.k.c).name}`))].join('; ')}` : ''; };
const gpDash = E => { const N = f => E.filter(x => f(x.c)).map(x => gpName(x.c)).join(', '); return `<ul class="bt how2">${[['Đầu buổi', N(c => STUDY.c[c] && !isMem(c)), 'đọc slide rồi làm câu hỏi ngay, lúc còn tỉnh táo.'], ['Giữa buổi', N(c => !STUDY.c[c]), 'làm bài theo tài liệu của bạn, nghỉ 10 phút sau mỗi 50 phút.'], ['Trước khi ngủ', N(isMem), `học một phần dàn ý, rồi nhẩm thẻ ${MDAY} phút.`]].filter(x => x[1]).map(([a, n, t]) => `<li><span><b>${a}</b>${esc(n)}: ${t}</span></li>`).join('')}</ul>`; };
/* Môn từng xếp dạng tự ôn, nay đã có nội dung trong app. */
const gpStale = () => gpExams().map(x => x.c).filter(c => STUDY.c[c] && !gpPlanned(c).length && Object.keys(S.study[c]?.p || {}).some(k => k.startsWith('o:')));
function gpView() {
  const head = (sub, more = '') => `<header class="ph sh"><a class="round soft" href="#plan" aria-label="Về danh sách môn" title="Các môn">${ico(I.back)}</a><h1>Lịch chung</h1><p>${sub}</p><div>${more}</div></header>`, E = gpExams();
  if (!gpOn() || !E.length) return `<div class="page st">${head(E.length ? `${E.length} môn sắp thi` : 'Chưa có lịch thi')}<section class="soon glass"><h2 class="big">Chia giờ cho mọi môn thi</h2><p>App lấy lịch thi, thời khóa biểu và số giờ bạn học được mỗi ngày, rồi xếp từng buổi cho từng môn. Hôm trước ngày thi chỉ ôn môn sắp thi.</p><p class="two">${E.length ? btn('setupall', 'Xếp lịch chung', 'pill dark') : ''}</p></section></div>`;
  const t = iso(), M = gpMiss(), T = gpSort(gpOnDay(t)).flatMap(([c, L]) => L.map(j => [c, j])), daily = d => sum(gpActive(d), gpDaily), D = []; for (let d = add(t, 1); d <= E.at(-1).date; d = add(d, 1)) D.push(d);
  const next = [...M, ...T].find(([c, j]) => !S.study[c].done[j.id] && j.k !== 'o'), n = dayNum(E[0].date) - dayNum(t), X = d => E.filter(x => x.date === d), all = gpMiss().length, tl = sum(T.filter(([c, j]) => !S.study[c].done[j.id]), x => x[1].min);
  const exRow = x => `<li class="none isx"><span><b>Thi ${esc(gpName(x.c))}</b><small>${[x.kip && `Kíp ${x.kip}`, x.room && esc(cut(x.room, 40))].filter(Boolean).join(', ')}</small></span></li>`;
  return `<div class="page st" data-t="gp">${head(all ? `<span class="tag bad">Chậm ${all} buổi</span>` : '<span class="tag">Đúng tiến độ</span>', btn('setupall', 'Sửa lịch chung', 'pill thin'))}<div class="sgrid"><div class="scr">
  ${gpStale().length ? `<div class="need glass"><p><b>${gpStale().map(gpName).map(esc).join(', ')}</b> vừa có bài học trong app. Chia lại lịch để thay các buổi tự ôn bằng buổi học thật.</p>${btn('gpredo', 'Chia lại lịch', 'pill dark')}</div>` : ''}
  ${M.length ? `<div class="glass block miss"><h2>Bạn lỡ ${M.length} buổi, ${hmin(sum(M, x => x[1].min))}</h2><p class="two">${btn('gpredo', 'Chia lại vào các ngày còn lại', 'pill dark')}</p><ul class="jobs">${M.map(gpRow).join('')}</ul></div>` : ''}
  <div class="glass block"><h2>Hôm nay, ${sd(t)}</h2><p class="note">${[T.length ? `Còn ${hmin(tl + daily(t))}` : '', gpClass(t)].filter(Boolean).map(esc).join('. ')}</p><ul class="jobs">${X(t).map(exRow).join('')}${T.map(gpRow).join('') || (X(t).length ? '' : `<li class="none"><span>${S.study.ALL.st > t ? `Lịch bắt đầu từ ${sd(S.study.ALL.st)}.` : 'Hôm nay không có buổi mới.'}</span></li>`)}${gpDayRows(t)}</ul></div>
  <div class="days">${D.map(d => { const G = gpSort(gpOnDay(d)), y = daily(d), c = gpClass(d), all = sum(G, g => sum(g[1], j => j.min)) + (G.length ? y : 0), x = X(d); return `<article class="${x.length ? 'isx' : ''}"><header><span>${WD[at(d).getDay()]}</span><strong>${at(d).getDate()}/${at(d).getMonth() + 1}</strong><small>${all ? hmin(all) : 'Nghỉ'}</small></header><ul class="glass jobs">${x.map(exRow).join('')}${G.map(([c, L]) => `<li>${gpTone(c)}<span><b>${esc(gpName(c))}</b><small>${L.map(j => esc(j.n)).join('; ')}</small></span><em>${sum(L, j => j.min)} phút</em></li>`).join('')}${G.length && y ? `<li>${'<i class="cdot"></i>'}<span><small>Ôn trộn và nhẩm thẻ hằng ngày</small></span><em>${y} phút</em></li>` : ''}${!G.length && !x.length ? '<li class="none"><span>Ngày nghỉ</span></li>' : ''}${x.length > 1 ? '<li class="none"><span><small>Thi hai môn nên không xếp buổi học.</small></span></li>' : ''}${c ? `<li class="none lop"><span><small>${esc(c)}</small></span></li>` : ''}</ul></article>`; }).join('')}</div></div>
  <aside class="scr"><section class="exam"><div class="hd"><strong>${n || ''}</strong></div><h2>${n ? 'ngày nữa thi' : 'Thi hôm nay'}</h2><p>${esc(gpName(E[0].c))}, ${sd(E[0].date)}${E[0].kip ? `, kíp ${E[0].kip}` : ''}</p></section>
  ${next ? btn('gpgo', `<span>Bắt đầu buổi tiếp theo<small>${esc(next[1].n)}</small></span>${ico(I.go)}`, 'nextb', `${next[0]}|${next[1].id}`) : ''}
  <section class="glass block"><h2>Các môn</h2><ul class="bt gpc">${E.map(x => { const P = gpPlanned(x.c), dn = P.filter(j => S.study[x.c].done[j.id]).length, L = P.filter(j => !S.study[x.c].done[j.id]); return `<li><span>${gpTone(x.c)}<b>${STUDY.c[x.c] ? `<a href="#plan/${x.c}">${esc(gpName(x.c))}</a>` : esc(gpName(x.c))}</b><small>Thi ${sd(x.date)}. ${P.length ? `${dn} trên ${P.length} buổi${L.length ? `, còn ${hmin(sum(L, j => j.min))}` : ''}` : 'Chưa xếp buổi nào'}</small></span></li>`; }).join('')}</ul></section>
  <section class="glass block"><h2>Trong một ngày</h2>${gpDash(E)}</section></aside></div></div>`;
}
/* Khung Lịch chung ở đầu trang Kế hoạch. */
const gpCard = () => { const E = gpExams(); if (!E.length) return ''; const T = gpOn() ? gpOnDay(iso()).flatMap(([c, L]) => L.filter(j => !S.study[c].done[j.id])) : [], M = gpMiss().length; return `<a class="glass gcard" href="#plan/all"><div><h2>Lịch chung ${E.length} môn thi</h2><p>${gpOn() ? `${T.length ? `Hôm nay còn ${T.length} buổi, ${hmin(sum(T, j => j.min))}` : 'Hôm nay không còn buổi nào'}${M ? `. <span class="warn">Lỡ ${M} buổi</span>` : ''}` : 'Chia số giờ học mỗi ngày cho mọi môn, theo lịch thi và thời khóa biểu'}</p></div><b class="more">${gpOn() ? 'Mở lịch chung' : 'Xếp lịch chung'} ${ico(I.go)}</b></a>`; };
Object.assign(AY, {
  setupall() { setupAll(); },
  gpdone(v) { const [c, j] = v.split('|'), s = stx(c); if (s.done[j]) delete s.done[j]; else s.done[j] = iso(); save(); keep(); },
  gpgo(v) { const [c, j] = v.split('|'); stC = c; AY.sgo(j); }, gpmix(c) { stC = c; AY.mix(); },
  gpredo() { const u = snap(), r = gpApply({ ...gpOpt(), st: iso() }); save(); keep(); toast(r.miss.length ? `Đã chia lại, còn ${sum(r.miss, x => x[1])} buổi chưa vừa. Sửa lịch chung để thêm giờ.` : 'Đã chia lại các buổi chưa học.', u); },
});
