/* Kế hoạch ôn thi và Luyện tập. Nội dung từng môn nằm trong js/study/, kết quả học lưu ở S.study[mã môn]:
   st ngày bắt đầu, m số phút mỗi ngày, off các thứ nghỉ, p {buổi: ngày xếp}, done {buổi: ngày xong}, q {câu: [lần cuối đúng, phút làm, số lần đúng, số lần sai]},
   d {chủ đề: hai ngày luyện gần nhất}, star câu đánh dấu, es {bài tự luận: [mức tự chấm, ngày]}, ex [[đề, đúng, tổng, ngày]], mix ngày ôn trộn gần nhất. */
const STT = { plan: [['today', 'Hôm nay'], ['days', 'Lịch ôn'], ['topics', 'Chủ đề']], practice: [['questions', 'Câu hỏi'], ['essay', 'Tự luận'], ['exams', 'Đề cũ']] };
const LV = ['Chưa học', 'Mới đọc', 'Tạm ổn', 'Vững', 'Chắc'], GRD = ['Chưa làm được', 'Sai một bước', 'Làm được'], RUNKEY = 'e16-run';
let stC = '', stX = '', RUN = null, stF = null, seen = '';
try { RUN = JSON.parse(sessionStorage.getItem(RUNKEY)); } catch { }
if (RUN && !(STUDY.c[RUN.c] && !STUDY.c[RUN.c].wr && RUN.ids.every(i => STUDY.c[RUN.c].qs.some(q => q.id === i)))) RUN = null;
const keepRun = () => { try { RUN ? sessionStorage.setItem(RUNKEY, JSON.stringify(RUN)) : sessionStorage.removeItem(RUNKEY); } catch { } };
const stx = id => S.study[id] ||= { st: '', m: 0, off: [], p: {}, done: {}, q: {}, d: {}, star: [], es: {}, ex: [], mix: '', cd: {} };
const stQ = (C, id) => C.qs.find(q => q.id === id), stT = (C, t) => C.topics.find(x => x.id === t);
const r5 = n => Math.max(10, Math.round(n / 5) * 5), pgs = g => g.reduce((s, [, a, b]) => s + b - a + 1, 0), sum = (a, f) => a.reduce((s, x) => s + f(x), 0);
const hmin = n => n < 60 ? `${n} phút` : `${Math.floor(n / 60)} giờ${n % 60 ? ` ${n % 60} phút` : ''}`;
/* Ngày thi: lấy buổi sắp tới, không có thì lấy buổi gần nhất đã qua. */
const stExam = id => { const E = S.exams.filter(x => x.c === id).sort((a, b) => a.date.localeCompare(b.date)); return E.find(x => x.date >= iso()) || E.at(-1); };
/* Số câu của chủ đề trong các đề cuối kỳ. Môn không có đề thì đếm số bài trong phiếu bài tập. */
const finals = C => C.exams.filter(x => x.final);
const weight = (C, t) => C.mem ? C.mem.q.filter(q => q.t === t).length : finals(C).length ? C.qs.filter(q => q.t === t && finals(C).some(x => x.id === q.x)).length : C.essays.filter(e => e.t === t).length;
const weightText = (C, t) => { if (C.mx) return C.mx.t[t]; if (C.wr) { const n = weight(C, t); return n ? `Ra ${n} ý trong ${finals(C).length} đề cuối kỳ` : `${finals(C).length} đề cuối kỳ không hỏi riêng, đề giữa kỳ có hỏi`; } if (C.les && !C.rd) return stT(C, t).no ? `Chủ đề lý thuyết số ${stT(C, t).no} của thầy` : 'Không có câu lý thuyết, chỉ gặp ở trắc nghiệm và bài tính'; if (C.mem) return [6, 4].map(m => [m, C.mem.q.filter(q => q.t === t && q.m === m).length]).filter(x => x[1]).map(x => `${x[1]} câu ${x[0]} điểm`).join(', '); const n = weight(C, t), k = finals(C).length; return k ? (n ? `Ra ${n} câu trong ${k} đề cuối kỳ` : `Không có câu nào trong ${k} đề cuối kỳ`) : C.who === 'mn' ? (n ? `${n} bài làm tay` : 'Không có bài làm tay') : n ? `${n} bài trong phiếu bài tập` : 'Không có trong phiếu bài tập'; };

/* Chữ trong câu hỏi: `mã`, chỉ số dưới viết σ_{…} hoặc Π_X. */
const subs = h => h.replace(/([\wΠσρ⋈÷)])_\{([^{}]+)\}/g, '$1<sub>$2</sub>').replace(/⋈_\{([^{}]+)\}/g, '⋈<sub>$1</sub>').replace(/([Πσρ])_([A-Za-z]+)/g, '$1<sub>$2</sub>');
const qt = s => /\$[^$]+\$/.test(s) ? inline(s) : subs(esc(s).replace(/`([^`]+)`/g, '<code>$1</code>'));
/* Trong bài tự luận, một dòng riêng {{fig:tên}} được thay bằng hình trong STUDY.fig. */
const mdg = s => mdx(s).replace(/<p>\{\{fig:(\w+)\}\}<\/p>/g, (h, k) => STUDY.fig?.[k] ? lFig(k) : h);
const mdx = s => md(s).split(/(<pre>[\s\S]*?<\/pre>)/).map((h, i) => i % 2 ? h : subs(h).replace(/__([^_<>]+?)__/g, '<u>$1</u>')).join('');
/* Đường dẫn slide chỉ có trên máy chủ nhân, khai báo ở du-lieu-cua-toi.js. Trình duyệt chỉ cho mở khi app chạy thẳng từ tệp. */
function slide(id, [k, a, b], x) {
  const f = x ? [x] : STUDY.c[id].files[k], dir = window.SLIDES?.[id]?.[x ? 'x' : f[2] || 'lt'], pg = a ? `, trang ${a}${b && b !== a ? `–${b}` : ''}` : '', t = `${esc(f[0].replace(/\.pdf$/, ''))}${pg}`;
  return dir && location.protocol === 'file:' && /\.pdf$/.test(f[0]) ? `<a class="link" href="${esc(encodeURI(dir + f[0]) + (a ? `#page=${a}` : ''))}" target="_blank" rel="noopener">${t}</a>` : `<span>${t}</span>`;
}
const srcOf = (id, q) => { const x = q.x && STUDY.c[id].exams.find(e => e.id === q.x); return x ? `${x.name}, câu ${q.n}` : q.s || STUDY.c[id].src || 'Soạn từ slide'; };

/* Mức thuộc bài, tính từ lần làm cuối của 10 câu làm gần nhất trong chủ đề. */
function mastery(id, t) {
  if (isMem(id)) return mMastery(id, t); if (isWr(id)) return wMastery(id, t);
  const C = STUDY.c[id], s = stx(id), Q = C.qs.filter(q => q.t === t), A10 = Q.filter(q => s.q[q.id]).sort((a, b) => s.q[b.id][1] - s.q[a.id][1]).slice(0, 10), n = A10.length, ok = A10.filter(q => s.q[q.id][0]).length, rate = n ? ok / n : 0;
  const D = s.d[t] || [], E = C.essays.filter(e => e.t === t), n2 = Math.min(5, Q.length), n3 = Math.min(8, Q.length), win = !E.length || E.some(e => s.es[e.id]?.[0] === 2), bad = E.some(e => s.es[e.id]?.[0] === 0);
  const read = stT(C, t).read.some((_, i) => s.done[`r:${t}:${i}`]); let l = n || read ? 1 : 0, up = isLes(id) ? 'Học bài rồi làm 5 câu' : 'Đọc slide rồi làm 5 câu';
  if (l) up = n < n2 ? `Làm thêm ${n2 - n} câu` : 'Cần đúng từ 60% số câu gần đây';
  if (n >= n2 && rate >= .6) { l = 2; up = n < n3 ? `Làm thêm ${n3 - n} câu` : 'Cần đúng từ 80% số câu gần đây'; }
  if (n >= n3 && rate >= .8) { l = 3; up = D.length < 2 ? 'Luyện lại vào một ngày khác' : 'Làm được một bài tự luận'; if (D.length > 1 && win) { l = 4; up = ''; } }
  if (bad && l > 2) { l = 2; up = 'Làm lại bài tự luận chưa làm được'; }
  const gap = D.length ? dayNum(iso()) - D.at(-1) : 0; if (l > 1 && gap >= 7) { l--; up = `${gap} ngày chưa luyện, làm lại vài câu`; }
  return { l, up, n, rate, all: Q.length, did: Q.filter(q => s.q[q.id]).length };
}
/* Chủ đề yếu nhất trong các chủ đề đã bắt đầu. */
const weakest = id => STUDY.c[id].topics.map(t => [t, mastery(id, t.id)]).filter(x => x[1].l && x[1].l < 4).sort((a, b) => a[1].l - b[1].l || a[1].rate - b[1].rate || weight(STUDY.c[id], b[0].id) - weight(STUDY.c[id], a[0].id));
const levelBar = l => `<span class="lv l${l}" role="img" aria-label="Mức ${l} trên 4: ${LV[l]}">${'<i></i>'.repeat(4)}</span>`;

/* Mọi buổi học của một môn, theo thứ tự nên học. pr là mức ưu tiên, 1 cao nhất. */
function jobs(id) {
  if (isMem(id)) return mJobs(id); if (isLes(id) && !isRd(id)) return lJobs(id);
  const C = STUDY.c[id], L = [];
  for (const t of C.topics) {
    if (C.rd) L.push({ id: `r:${t.id}:0`, k: 'r', t, min: t.min, pr: 1, n: `Học bài: ${t.n}` }, { id: `f:${t.id}`, k: 'f', t, min: 5, pr: 1, n: `Nhớ ý chính: ${t.n}` });
    else t.read.forEach((g, i) => L.push({ id: `r:${t.id}:${i}`, k: 'r', t, g, min: r5(pgs(g) * 1.2), pr: 1, n: `Đọc slide: ${t.n}${t.read.length > 1 ? `, phần ${i + 1}` : ''}` }));
    L.push({ id: `p:${t.id}`, k: 'p', t, min: 15, pr: 1, n: `Luyện 10 câu: ${t.n}` });
    C.essays.filter(e => e.t === t.id).forEach((e, i) => L.push({ id: `e:${e.id}`, k: 'e', t, e, min: e.min, pr: i ? 3 : 2, n: `Tự luận: ${e.n}` }));
  }
  const W = k => ({ id: `w:${k}`, k: 'w', min: 15, pr: k > 1 ? 3 : 2, n: 'Ôn hai chủ đề yếu nhất' }), M = x => ({ id: `m:${x.id}`, k: 'm', x, min: x.min, pr: x.final ? 2 : 4, n: `Thi thử: ${x.name}` });
  const f = finals(C).map(M).reverse(), g = C.exams.filter(x => !x.final).map(M);
  if (!C.exams.length) f.push(M({ id: 'mix', min: 45, final: 1, name: 'bộ 30 câu trộn mọi chủ đề' }));
  return [...L, W(1), ...g, ...f.slice(0, -1), W(2), ...f.slice(-1), W(3)];
}
/* Chọn buổi vừa số phút, bỏ ưu tiên thấp và chủ đề ít ra đề trước. */
function fit(id, L, cap) {
  const C = STUDY.c[id], w = j => j.t ? weight(C, j.t.id) : 99; let used = 0;
  const ok = new Set([...L].sort((a, b) => a.pr - b.pr || w(b) - w(a)).filter(j => used + j.min <= cap && (used += j.min)).map(j => j.id));
  return L.filter(j => ok.has(j.id));
}
const daysFor = (id, from, off) => { const e = stExam(id)?.date, D = []; if (e) for (let d = from < iso() ? iso() : from; d < e; d = add(d, 1)) if (!off.includes(at(d).getDay())) D.push(d); return D; };
const MIXMIN = 10, room = (D, m) => D.length * Math.max(10, m - MIXMIN);
/* Rải đều theo số phút, giữ nguyên thứ tự. */
function spread(L, D) { const all = sum(L, j => j.min), p = {}; let c = 0; for (const j of L) { p[j.id] = D[Math.min(D.length - 1, Math.floor((c + j.min / 2) / all * D.length))]; c += j.min; } return p; }
const planned = id => { const p = stx(id).p; return jobs(id).filter(j => p[j.id]); };
const onDay = (id, d) => planned(id).filter(j => stx(id).p[j.id] === d);
const missed = id => planned(id).filter(j => stx(id).p[j.id] < iso() && !stx(id).done[j.id]);
const mixOk = id => { if (isMem(id)) return mDue(id).length > 0; if (isWr(id)) return false; const s = stx(id); return STUDY.c[id].topics.some(t => s.d[t.id]); };

/* Chọn câu: chưa làm trước, rồi câu sai, rồi câu làm đã lâu. */
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickQ = (id, Q, n) => { const s = stx(id).q, k = q => !s[q.id] ? 0 : !s[q.id][0] ? 1 : 2; return shuf(Q).sort((a, b) => k(a) - k(b) || (k(a) === 2 ? s[a.id][1] - s[b.id][1] : 0)).slice(0, n); };
/* Ôn trộn: câu sai trước, rồi câu của chủ đề yếu, chỉ lấy chủ đề đã luyện. */
function mixSet(id, n) { const s = stx(id), on = new Set(STUDY.c[id].topics.filter(t => s.d[t.id]).map(t => t.id)), Q = STUDY.c[id].qs.filter(q => on.has(q.t)), bad = shuf(Q.filter(q => s.q[q.id] && !s.q[q.id][0])).slice(0, Math.ceil(n * .6)), lv = Object.fromEntries([...on].map(t => [t, mastery(id, t).l])); return shuf([...bad, ...shuf(Q.filter(q => !bad.includes(q))).sort((a, b) => lv[a.t] - lv[b.t] || (s.q[a.id]?.[1] || 0) - (s.q[b.id]?.[1] || 0)).slice(0, n - bad.length)]); }
/* Bộ 30 câu: chia theo tỉ lệ số câu của từng chủ đề. */
function allSet(id, n) { const C = STUDY.c[id], per = Math.ceil(n / C.topics.length); return shuf(C.topics.flatMap(t => pickQ(id, C.qs.filter(q => q.t === t.id), per))).slice(0, n); }
const fixed = q => q.a.some((_, i) => /^(Tất cả|Cả |Không có |Không câu|All of)/.test(enRaw(q.a, i))) || /(đáp án|câu) (đầu|cuối|thứ|[A-D]\b)/i.test(enRaw(q, 'e'));
function start(id, Q, o) {
  if (!Q.length) return toast('Không có câu nào khớp với lựa chọn này.');
  RUN = { c: id, ids: Q.map(q => q.id), i: 0, ans: {}, mode: 'one', ...o }; if (!STUDY.c[id].exams.some(x => x.id === o.x)) RUN.perm = Object.fromEntries(Q.filter(q => !fixed(q)).map(q => [q.id, shuf(q.a.map((_, i) => i))]));
  if (RUN.mode === 'exam') RUN.end = Date.now() + o.min * 6e4; keepRun(); location.hash = `#practice/${id}/run`; if (stX === 'run') render(true);
}
function record(id, q, ok) {
  const s = stx(id), o = s.q[q.id] || [0, 0, 0, 0], d = dayNum(iso()), D = s.d[q.t] || [];
  s.q[q.id] = [ok ? 1 : 0, Math.floor(Date.now() / 6e4), o[2] + (ok ? 1 : 0), o[3] + (ok ? 0 : 1)]; if (D.at(-1) !== d) s.d[q.t] = [...D, d].slice(-2);
}
function finishRun() {
  const { c, ids, ans, mode, sid, mix, x } = RUN, C = STUDY.c[c], s = stx(c), ok = ids.filter(i => ans[i] === stQ(C, i).k).length;
  if (mode === 'exam') for (const i of ids) if (ans[i] != null) record(c, stQ(C, i), ans[i] === stQ(C, i).k);
  const half = Object.keys(ans).length * 2 >= ids.length;
  if (mode === 'exam' && x && half) s.ex.push([x, ok, ids.length, iso()]);
  if (sid && half) s.done[sid] = iso(); if (mix) s.mix = iso(); RUN.over = 1; keepRun(); save();
}

const course1 = id => ({ ...course(id), name: STUDY.c[id].name, ...(STUDY.c[id].tone && { tone: STUDY.c[id].tone }) });
const left = id => { const e = stExam(id); return e ? dayNum(e.date) - dayNum(iso()) : null; };
const examText = id => { const e = stExam(id), n = left(id); return !e ? 'Chưa có lịch thi' : n < 0 ? `Đã thi ngày ${sd(e.date)}` : `${n ? `Còn ${n} ngày` : 'Thi hôm nay'}, thi ${sd(e.date)}${e.kip ? `, kíp ${e.kip}` : ''}`; };
const sHead = (id, sub, more = '') => `<header class="ph sh"><a class="round soft" href="#${view}${view === 'plan' ? '' : '/' + backWho(id)}" aria-label="Về danh sách môn" title="Các môn">${ico(I.back)}</a><h1>${esc(STUDY.c[id].name)}</h1><p>${sub}</p><div>${more}${whoOf(id) === 'tm' ? `<a class="pill thin" href="#${view === 'plan' ? 'practice/' + id : 'plan'}">${view === 'plan' ? 'Luyện tập' : 'Kế hoạch'}</a>` : ''}</div></header>`;
/* Trang đầu của Luyện tập: mỗi người một nút lớn, bấm vào mới thấy các môn. */
const isOf = (id, w) => whoOf(id) === w || !!SHARE[w]?.includes(id);
/* Tên vừa mở, để nút quay lại về đúng người khi hai người có chung một môn. */
let stW = sessionStorage.getItem('e16-who') || 'tm';
const setWho = w => { stW = w; try { sessionStorage.setItem('e16-who', w); } catch { } }, backWho = id => isOf(id, stW) ? stW : whoOf(id);
const coursesOf = w => Object.keys(STUDY.c).filter(id => isOf(id, w)).sort((a, b) => (stExam(a)?.date || '9').localeCompare(stExam(b)?.date || '9'));
const doneOf = id => isMem(id) ? [Object.keys(stx(id).cd || {}).length, mCards(STUDY.c[id]).length, 'thẻ'] : isWr(id) ? [wDid(id), STUDY.c[id].essays.length, 'bài'] : [STUDY.c[id].qs.filter(q => stx(id).q[q.id]).length, STUDY.c[id].qs.length, 'câu'];
const whoHome = () => `<div class="page"><header class="ph"><h1>Luyện tập</h1><p>Chọn tên của bạn</p></header><div class="scr scards whos">${Object.entries(WHO).map(([w, name]) => { const L = coursesOf(w); return `<a class="scard glass" href="#practice/${w}"><div class="trio">${L.map(id => `<div class="pic">${art(course1(id), 1)}</div>`).join('')}</div><div class="sb"><h2>${name}</h2><ul>${L.map(id => { const [a, b, u] = doneOf(id); return `<li><span>${esc(STUDY.c[id].name)}</span><small>${a}/${b} ${u}</small></li>`; }).join('')}</ul><b class="more">${L.length} môn ${ico(I.go)}</b></div></a>`; }).join('')}</div></div>`;
/* Mỗi môn một khung bấm riêng. w là nhóm đang mở. */
function stCard(id) {
    const plan = view === 'plan', C = STUDY.c[id], s = stx(id), P = planned(id), n = P.filter(j => s.done[j.id]).length, T = onDay(id, iso()).filter(j => !s.done[j.id]), late = missed(id).length, did = C.qs.filter(q => s.q[q.id]).length, ok = C.qs.filter(q => s.q[q.id]?.[0]).length, es = C.essays.filter(e => s.es[e.id]).length;
    const lines = isMem(id) && !plan ? [`${C.mem.q.length} câu hỏi trong ${C.topics.length} ${mW(C)}`, `Đã nhẩm ${Object.keys(s.cd || {}).length} trên ${mCards(C).length} thẻ`, mDue(id).length ? `${mDue(id).length} thẻ tới hạn hôm nay` : 'Chưa có thẻ tới hạn'] : isWr(id) && !plan ? wLines(id) : plan ? (P.length ? [T.length ? `Hôm nay ${T.length} buổi, ${hmin(sum(T, j => j.min))}` : 'Hôm nay đã xong', `Đã học ${n} trên ${P.length} buổi`, late ? `<span class="warn">Lỡ ${late} buổi</span>` : ''] : ['Chưa lập kế hoạch', `${C.topics.length} ${C.wr || C.rd ? 'chặng, từ dễ tới khó theo slide' : C.les ? 'chặng, dễ trước khó sau' : 'chủ đề từ slide của giảng viên'}`]) : [`Đã làm ${did} trên ${C.qs.length} câu${did ? `, đúng ${Math.round(ok / did * 100)}%` : ''}`, `Tự luận ${es} trên ${C.essays.length} bài`, C.papers ? `${C.papers.length} đề thử theo cấu trúc bạn dự đoán` : C.exams.length ? `${C.exams.length} đề cũ` : 'Chưa có đề cũ'];
    const pc = plan ? (P.length ? n / P.length : 0) : isMem(id) ? Object.keys(s.cd || {}).length / mCards(C).length : isWr(id) ? es / C.essays.length : did / C.qs.length;
    return `<a class="scard glass" href="#${view}/${id}"><div class="pic">${art(course1(id), 1)}<small>${codeOf(id)}</small></div><div class="sb">${whoOf(id) === 'tm' ? `<p class="when">${examText(id)}</p>` : ''}<h2>${esc(C.name)}</h2><ul>${lines.filter(Boolean).map(l => `<li>${l}</li>`).join('')}</ul><div class="load"><i style="width:${Math.round(pc * 100)}%"></i></div><b class="more">${plan ? (P.length ? 'Mở kế hoạch' : 'Lập kế hoạch') : 'Vào luyện tập'} ${ico(I.go)}</b></div></a>`;
}
const stHome = w => { setWho(w); return `<div class="page"><header class="ph sh"><a class="round soft" href="#practice" aria-label="Về trang chọn tên" title="Chọn tên khác">${ico(I.back)}</a><h1>${WHO[w]}</h1><p>Chọn một môn</p></header><div class="scr scards">${coursesOf(w).map(id => stCard(id)).join('')}</div></div>`; };
const DESC0 = { f: () => `Lật thẻ ${isRd(stC) ? 'cần nhớ' : 'công thức'}, tự viết ra giấy trước khi xem`, r: j => isLes(stC) ? (j.t.no ? 'Bài học ngắn có hình, cuối bài có khung trả lời lý thuyết' : 'Bài học ngắn có hình') : `Slide ${j.g.map(([k, a, b]) => `${STUDY.c[stC].files[k][0].replace(/\.pdf$/, '')}, trang ${a}–${b}`).join('; ')}`, p: () => 'Chấm và giải thích sau từng câu', e: j => j.e.s, w: () => { const w = weakest(stC).slice(0, 2); return w.length ? `Hiện là: ${w.map(x => x[0].n).join('; ')}` : 'Chọn theo kết quả luyện tập'; }, m: j => `Tính giờ ${j.min} phút, xem kết quả sau khi nộp` };
const jobRow = (j, x = '') => { const DESC = isMem(stC) ? mDESC : DESC0, d = stx(stC).done[j.id]; return `<li class="${d ? 'done' : ''}">${btn('sdone', '', 'tick', j.id, `aria-label="${d ? 'Bỏ đánh dấu' : 'Đánh dấu xong'}: ${esc(j.n)}"`)}<span><b>${esc(j.n)}</b><small>${x}${esc(DESC[j.k](j))}</small></span><em>${j.min} phút</em>${btn('sgo', d ? 'Mở lại' : 'Bắt đầu', 'go', j.id)}</li>`; };
const needPlan = () => `<section class="soon glass"><h2 class="big">Lập kế hoạch ôn</h2><p>${stExam(stC) ? examText(stC) + '. ' : ''}App chia ${STUDY.c[stC].topics.length} ${isMem(stC) ? 'vấn đề thành từng buổi học dàn ý, nhẩm thẻ và bốc đề thử' : isWr(stC) ? 'chặng thành từng buổi học bài, nhớ công thức, làm bài tự luận và thi thử' : isRd(stC) ? 'chặng thành từng buổi học bài, nhớ ý chính, làm câu hỏi, tự luận và thi thử' : isLes(stC) ? 'chặng thành từng buổi học bài, nhớ công thức, làm câu hỏi và thi thử' : 'chủ đề thành từng buổi đọc slide, luyện câu hỏi, làm tự luận và thi thử'}, rồi xếp vào các ngày trước khi thi.</p><p class="two">${btn('setup', 'Lập kế hoạch', 'pill dark')}${gpOn() ? '' : '<a class="pill thin" href="#plan/all">Xếp chung với môn khác</a>'}</p></section>`;
const mixRow = id => { if (isMem(id)) return mRow(id); if (isWr(id)) return lDueRow(id); const s = stx(id), d = s.mix === iso(); return `<li class="${d ? 'done' : ''}"><i class="dot"></i><span><b>Ôn trộn 10 câu</b><small>${mixOk(id) ? 'Câu từng sai và chủ đề yếu của các phần đã luyện' : 'Mở sau khi bạn luyện xong chủ đề đầu tiên'}</small></span><em>${MIXMIN} phút</em>${mixOk(id) ? btn('mix', d ? 'Làm nữa' : 'Bắt đầu', 'go') : ''}</li>${isLes(id) ? lDueRow(id) : ''}`; };
const VS = {
  plan: {
    today() {
      const id = stC, s = stx(id), P = planned(id), n = left(id); if (!P.length) return sHead(id, examText(id)) + needPlan();
      const T = onDay(id, iso()), M = missed(id), next = [...M, ...T].find(j => !s.done[j.id]) || P.find(j => !s.done[j.id]), done1 = P.filter(j => s.done[j.id]), early = done1.filter(j => s.p[j.id] > iso()).length, D = daysFor(id, iso(), s.off), extra = M.length && D.length ? Math.ceil(sum(M, j => j.min) / D.length) : 0, w = weakest(id).find(x => x[1].l < 3);
      const st = M.length ? `<span class="tag bad">Chậm ${M.length} buổi</span>` : `<span class="tag">${early ? `Sớm ${early} buổi` : 'Đúng tiến độ'}</span>`;
      const miss = M.length ? `<div class="glass block miss"><h2>Bạn lỡ ${M.length} buổi, ${hmin(sum(M, j => j.min))}</h2>${D.length ? `<p>Chia đều vào ${D.length} ngày còn lại thì mỗi ngày học thêm khoảng ${extra} phút.</p>` : ''}<p class="two">${D.length ? btn('resched', 'Chia lại lịch', 'pill dark') : ''}${btn('catchup', 'Học bù hôm nay', 'pill thin')}</p><ul class="jobs">${M.map(j => jobRow(j, `Lịch ngày ${sd(s.p[j.id])}. `)).join('')}</ul></div>` : '';
      const nxd = P.filter(j => s.p[j.id] > iso() && !s.done[j.id])[0];
      return `${sHead(id, st, btn('setup', 'Sửa kế hoạch', 'pill thin'))}<div class="sgrid"><div class="scr">${miss}<div class="glass block"><h2>Hôm nay, ${sd(iso())}</h2><ul class="jobs">${T.map(j => jobRow(j)).join('') || `<li class="none"><span>${s.st > iso() ? `Kế hoạch bắt đầu từ ${sd(s.st)}. Muốn học sớm thì bấm Bắt đầu buổi tiếp theo.` : 'Hôm nay không có buổi mới.'}</span></li>`}${mixRow(id)}</ul></div>${nxd ? `<p class="note">Buổi mới gần nhất sau hôm nay: ${esc(nxd.n)}, ${sd(s.p[nxd.id])}.</p>` : ''}</div>
      <aside class="scr"><section class="exam"><div class="hd"><strong>${n > 0 ? n : ''}</strong></div><h2>${n > 0 ? 'ngày nữa thi' : n === 0 ? 'Thi hôm nay' : 'Đã thi xong'}</h2><p>${stExam(id) ? `${WD[at(stExam(id).date).getDay()]}, ${sd(stExam(id).date)}${stExam(id).kip ? `, kíp ${stExam(id).kip}` : ''}${stExam(id).room ? `, ${esc(cut(stExam(id).room, 24))}` : ''}` : ''}</p></section>
      ${next ? btn('sgo', `<span>Bắt đầu buổi tiếp theo<small>${esc(next.n)}</small></span>${ico(I.go)}`, 'nextb', next.id) : '<p class="glass block">Bạn đã học xong mọi buổi trong kế hoạch.</p>'}
      <section class="glass block"><h2>Tiến độ</h2><p>${done1.length} trên ${P.length} buổi, còn ${hmin(sum(P.filter(j => !s.done[j.id]), j => j.min))}</p><div class="load"><i style="width:${Math.round(done1.length / P.length * 100)}%"></i></div>${w ? `<h3>Chủ đề yếu nhất</h3><p>${esc(w[0].n)}<br><small>${LV[w[1].l]}. ${w[1].up}.</small></p>${btn('ptopic', 'Luyện chủ đề này', 'txt', w[0].id)}` : ''}</section></aside></div>`;
    },
    days() {
      const id = stC, s = stx(id), P = planned(id), e = stExam(id); if (!P.length) return sHead(id, examText(id)) + needPlan();
      const G = {}; for (const j of P) (G[s.p[j.id]] ||= []).push(j); const rest = jobs(id).filter(j => !s.p[j.id] && !s.done[j.id]), D = Object.keys(G).sort();
      return `${sHead(id, `${D.length} ngày học${s.m ? `, khoảng ${s.m} phút mỗi ngày` : ', theo lịch chung'}`, btn('setup', 'Sửa kế hoạch', 'pill thin'))}<div class="scr days">${D.map(d => `<article class="${d === iso() ? 'on' : d < iso() ? 'past' : ''}"><header><span>${d === iso() ? 'Hôm nay' : WD[at(d).getDay()]}</span><strong>${at(d).getDate()}/${at(d).getMonth() + 1}</strong><small>${sum(G[d], j => j.min)} phút</small></header><ul class="glass jobs">${G[d].map(j => jobRow(j)).join('')}</ul></article>`).join('')}${e ? `<article class="isx"><header><span>${WD[at(e.date).getDay()]}</span><strong>${at(e.date).getDate()}/${at(e.date).getMonth() + 1}</strong></header><ul class="glass jobs"><li class="none"><span><b>Thi ${esc(STUDY.c[id].name)}</b><small>${[e.kip && `Kíp ${e.kip}`, e.room && esc(cut(e.room, 40))].filter(Boolean).join(', ')}</small></span></li></ul></article>` : ''}
      ${rest.length ? `<article class="rest"><header><span>Nếu còn giờ</span><small>Chưa xếp vì không đủ phút</small></header><ul class="glass jobs">${rest.map(j => `<li><i class="dot"></i><span><b>${esc(j.n)}</b><small>${esc((isMem(id) ? mDESC : DESC0)[j.k](j))}</small></span><em>${j.min} phút</em>${btn('sadd', 'Thêm vào hôm nay', 'go', j.id)}</li>`).join('')}</ul></article>` : ''}</div>`;
    },
    topics() {
      const id = stC, C = STUDY.c[id], L = C.topics.map(t => [t, mastery(id, t.id)]);
      return `${sHead(id, `${L.filter(x => x[1].l > 2).length} trên ${L.length} ${isMem(id) ? 'vấn đề' : 'chủ đề'} đã vững`, btn('rules', 'Cách tính mức', 'pill thin'))}<div class="scr tops">${L.map(([t, m], i) => `<section class="glass top"><span class="no">${i + 1}</span><div><h2>${esc(t.n)}</h2><p>${weightText(C, t.id)}. Slide: ${t.read.flat().map(r => slide(id, r)).join('; ')}</p></div><div class="lvb">${levelBar(m.l)}<b>${LV[m.l]}</b><small>${m.up || 'Giữ mức bằng cách luyện lại mỗi tuần'}</small></div><div class="tb2"><small>${m.did} trên ${m.all} ${C.mem ? 'thẻ' : C.wr ? 'bài' : 'câu'}</small>${btn('ptopic', 'Luyện', 'go', t.id)}</div></section>`).join('')}</div>`;
    },
  },
  practice: {
    questions() {
      const id = stC, C = STUDY.c[id], s = stx(id), f = stF ||= { t: [], w: 'all', n: 10, m: 'one' }, Q = filtered(id), did = C.qs.filter(q => s.q[q.id]).length, ok = C.qs.filter(q => s.q[q.id]?.[0]).length, seg = (k, v, l) => btn('sf', l, f[k] === v ? 'on' : '', `${k}|${v}`, `aria-pressed="${f[k] === v}"`), nn = f.n ? Math.min(f.n, Q.length) : Q.length;
      return `${sHead(id, `Đã làm ${did} trên ${C.qs.length} câu${did ? `, lần cuối đúng ${Math.round(ok / did * 100)}%` : ''}`)}<div class="scr">${RUN && !RUN.over && RUN.c === id ? `<div class="need glass"><p><b>Đang làm dở:</b> ${esc(enNow(RUN.title))}, đã trả lời ${Object.keys(RUN.ans).length} trên ${RUN.ids.length} câu</p><a class="pill dark" href="#practice/${id}/run">Làm tiếp</a></div>` : ''}
      <section class="glass block pickq"><h2>Chủ đề</h2><div class="chips">${btn('st0', 'Tất cả', f.t.length ? '' : 'on', '', `aria-pressed="${!f.t.length}"`)}${C.topics.map(t => btn('st1', `${esc(t.n)} <i>${C.qs.filter(q => q.t === t.id).length}</i>`, f.t.includes(t.id) ? 'on' : '', t.id, `aria-pressed="${f.t.includes(t.id)}"`)).join('')}</div>
      <div class="opt3"><div><h3>Lấy câu</h3><div class="seg">${seg('w', 'all', 'Tất cả')}${seg('w', 'new', 'Chưa làm')}${seg('w', 'bad', 'Từng sai')}${seg('w', 'star', 'Đánh dấu')}</div></div><div><h3>Số câu</h3><div class="seg">${seg('n', 10, '10')}${seg('n', 20, '20')}${seg('n', 30, '30')}${seg('n', 0, 'Hết')}</div></div><div><h3>Cách làm</h3><div class="seg">${seg('m', 'one', 'Từng câu')}${seg('m', 'exam', 'Thi thử')}</div></div></div>
      <p class="note">${f.m === 'one' ? 'Biết đúng sai và lời giải sau từng câu.' : `Tính giờ ${Math.max(5, Math.round(nn * 2))} phút, xem kết quả sau khi nộp.`} Có ${Q.length} câu khớp.</p><p class="two">${btn('qgo', `Làm ${nn} câu ${ico(I.go)}`, 'pill dark', '', nn ? '' : 'disabled')}${mixOk(id) ? btn('mix', 'Ôn trộn 10 câu', 'pill thin') : ''}</p></section></div>`;
    },
    essay() {
      const id = stC, C = STUDY.c[id], s = stx(id), e = C.essays.find(x => x.id === seen); if (e) return essayView(id, e);
      return `${sHead(id, `${C.essays.filter(e => s.es[e.id]).length} trên ${C.essays.length} bài đã làm`)}<div class="scr esl">${C.topics.map(t => [t, C.essays.filter(e => e.t === t.id)]).filter(x => x[1].length).map(([t, L]) => `<section class="glass block"><h2>${esc(t.n)}</h2><ul class="jobs">${L.map(e => { const g = s.es[e.id]; return `<li><span><b>${esc(e.n)}</b><small>${esc(e.s)}</small></span>${g ? `<span class="tag g${g[0]}">${GRD[g[0]]}, ${sd(g[1])}</span>` : ''}<em>${e.min} phút</em><a class="go" href="#practice/${id}/essay/${e.id}">${g ? 'Làm lại' : 'Làm bài'}</a></li>`; }).join('')}</ul></section>`).join('')}</div>`;
    },
    exams() {
      const id = stC, C = STUDY.c[id], s = stx(id), row = (x, n, h) => { const R = s.ex.filter(r => r[0] === x.id), b = R.length && R.reduce((a, r) => r[1] / r[2] > a[1] / a[2] ? r : a); return `<section class="glass block xm"><div><h2>${esc(x.name)}</h2><p>${n} câu trắc nghiệm, ${x.min} phút. ${h}</p>${b ? `<p><b>Tốt nhất ${b[1]} trên ${b[2]} câu</b>, ngày ${sd(b[3])}. Đã thi thử ${R.length} lần.</p>` : ''}</div><div class="two">${btn('xgo', 'Thi thử', 'pill dark', x.id)}${x.id === 'mix' ? '' : btn('xone', 'Làm từng câu', 'pill thin', x.id)}</div></section>`; };
      return `${sHead(id, C.exams.length ? `${C.exams.length} đề các kỳ trước` : 'Chưa có đề cũ')}<div class="scr">${C.exams.length ? '' : `<p class="note lead2">App chưa có đề cũ của môn này${whoOf(id) === 'tm' ? ', mà bài thi cuối kỳ chiếm 70% điểm' : ''}. Tìm được đề thì nên làm thử. Trong lúc chờ, bộ câu trộn dưới đây giúp bạn kiểm tra đều các chủ đề.</p>`}${C.exams.map(x => row(x, x.qs.length, `${esc(x.note || '')} Nguồn: ${slide(id, [0], x.file)}.`)).join('')}${row({ id: 'mix', name: 'Bộ 30 câu trộn mọi chủ đề', min: 45 }, 30, 'Mỗi lần bấm là một bộ khác, ưu tiên câu chưa làm.')}</div>`;
    },
    run: () => runView(),
  },
};
const filtered = id => { const f = stF, s = stx(id); return STUDY.c[id].qs.filter(q => (!f.t.length || f.t.includes(q.t)) && (f.w === 'all' || (f.w === 'new' ? !s.q[q.id] : f.w === 'bad' ? s.q[q.id]?.[3] : s.star.includes(q.id)))); };
let ES = null; // bài tự luận đang mở: { id, end, open }
function essayView(id, e) {
  if (ES?.id !== e.id) ES = { id: e.id }; const g = stx(id).es[e.id], C = STUDY.c[id];
  return `<header class="ph sh"><a class="round soft" href="#practice/${id}/essay" aria-label="Về danh sách bài" title="Danh sách bài">${ico(I.back)}</a><h1>${esc(e.n)}</h1><div>${ES.end ? `<b id="clk" class="clk" role="timer"></b>` : btn('etime', `Bấm giờ ${e.min} phút`, 'pill thin')}</div></header>
  <div class="scr egrid${ES.open ? ` both` : ''}"><section class="glass block tx"><p class="note">${esc(e.s)}${e.g ? `. ${enRaw(e, 's').startsWith('Câu do app') ? 'Xem lại' : isLes(id) && !C.rd || C.files.de ? 'Xem đề gốc' : 'Xem hình'}: ${slide(id, e.g)}` : ''}</p>${mdg(e.q)}${ES.open ? `<p class="two">${btn('eopen', 'Ẩn lời giải', 'pill thin', '', 'aria-pressed="true"')}</p>` : `<p class="two">${btn('eopen', 'Xem lời giải', 'pill dark', '', 'aria-pressed="false"')}</p><p class="note">Làm ra giấy trước. Mở lời giải xong thì tự chấm.</p>`}${C.sy ? `<details class="ansd"><summary>Ký hiệu của chương này</summary>${syBox(syOf(id, e.t))}</details>` : ''}</section>
  ${ES.open ? `<section class="glass block tx">${e.th ? lAns(id, e.t) : `<h2>Lời giải tham khảo</h2>${mdg(e.a)}`}<div class="grade"><h3>Bạn làm được đến đâu?</h3><p class="two">${[2, 1, 0].map(k => btn('egrade', GRD[k], g && g[0] === k && g[1] === iso() ? 'pill dark' : 'pill thin', k)).join('')}</p></div></section>` : ''}</div>`;
}
function qBody(q, r, showing) {
  const a = r.ans[q.id], P = r.perm?.[q.id] || q.a.map((_, i) => i), st = stx(r.c).star.includes(q.id);
  return `<div class="qtop"><small>${esc(srcOf(r.c, q))}</small>${btn('sstar', ico(I.star), 'mini' + (st ? ' on' : ''), q.id, `aria-label="Đánh dấu câu này" title="Đánh dấu" aria-pressed="${st}"`)}</div><h2 class="qq">${qt(q.q)}</h2>${q.g ? lFig(q.g) : ''}${q.c ? `<pre class="cd">${esc(q.c)}</pre>` : ''}<div class="opts">${P.map((o, i) => btn('sans', `<i>${'ABCD'[i]}</i><span>${qt(q.a[o])}</span>`, showing ? (o === q.k ? 'ok' : o === a ? 'no' : 'dim') : o === a ? 'sel' : '', o, showing ? 'disabled' : `aria-pressed="${o === a}"`)).join('')}</div>`;
}
const why = (id, q, ok) => `<div class="why"><p><b>${ok == null ? 'Bạn bỏ trống câu này.' : ok ? 'Đúng.' : 'Chưa đúng.'}</b> ${qt(q.e)}</p>${q.f ? lFig(q.f) : ''}${q.r ? `<p class="note">Xem lại: ${slide(id, q.r)}</p>` : isLes(id) ? `<p class="note">Xem lại: <a class="link" href="#practice/${id}/path/${q.t}">${esc(stT(STUDY.c[id], q.t).n)}</a></p>${STUDY.c[id].ans?.[q.t] ? `<details class="ansd tx"><summary>Đáp án lý thuyết phần A, B của chủ đề này</summary>${lAns(id, q.t)}</details>` : ''}` : ''}</div>`;
function runView() {
  const r = RUN; if (!r || r.c !== stC) return `${sHead(stC, '')}<section class="soon glass"><p>Không có bài nào đang làm.</p><p class="two"><a class="pill dark" href="#practice/${stC}${isRd(stC) ? '/questions' : ''}">Chọn câu hỏi</a></p></section>`;
  const C = STUDY.c[r.c], n = r.ids.length, bar = `<div class="dash">${r.ids.map(i => `<i class="${r.ans[i] == null ? '' : r.mode === 'exam' && !r.over ? 'on' : r.ans[i] === stQ(C, i).k ? 'on' : 'no'}"></i>`).join('')}</div>`;
  if (r.over) {
    const ok = r.ids.filter(i => r.ans[i] === stQ(C, i).k).length, bad = r.ids.filter(i => r.ans[i] !== stQ(C, i).k).map(i => stQ(C, i)), T = C.topics.map(t => [t, r.ids.filter(i => stQ(C, i).t === t.id)]).filter(x => x[1].length);
    return `<header class="ph sh"><a class="round soft" href="#practice/${stC}${isRd(stC) ? '/questions' : ''}" aria-label="Về trang Câu hỏi">${ico(I.back)}</a><h1>${esc(enNow(r.title))}</h1></header><div class="scr res"><section class="glass block sc1"><strong>${ok}<small>/${n}</small></strong><p>${r.mode === 'exam' ? `Quy ra thang 10: ${(ok / n * 10).toFixed(1).replace('.', ',')}. ` : ''}${bad.length ? `${bad.length} câu cần xem lại.` : 'Đúng hết.'}</p><ul class="bt">${T.map(([t, L]) => { const k = L.filter(i => r.ans[i] === stQ(C, i).k).length; return `<li><span>${esc(t.n)}</span><b>${k}/${L.length}</b></li>`; }).join('')}</ul><div class="two">${bad.length ? btn('again', `Làm lại ${bad.length} câu sai`, 'pill dark') : ''}${whoOf(stC) === 'tm' ? `<a class="pill thin" href="#plan">Về kế hoạch</a>` : `<a class="pill thin" href="#practice/${stC}">Chọn câu khác</a>`}</div></section><div class="rv">${bad.map(q => `<section class="glass block qz">${qBody(q, r, 1)}${why(stC, q, r.ans[q.id] == null ? null : false)}</section>`).join('')}</div></div>`;
  }
  const q = stQ(C, r.ids[r.i]), a = r.ans[q.id], one = r.mode === 'one', shown = one && a != null, last = r.i === n - 1;
  return `<header class="ph sh"><h1>${esc(enNow(r.title))}</h1><p>Câu ${r.i + 1} trên ${n}</p><div>${one ? '' : '<b id="clk" class="clk" role="timer"></b>'}${btn('rend', one ? 'Dừng' : 'Nộp bài', 'pill thin')}</div></header><div class="scr qz glass block">${bar}${qBody(q, r, shown)}${shown ? why(stC, q, a === q.k) : ''}<div class="two">${one ? (shown ? btn('rnext', last ? 'Xem kết quả' : `Câu tiếp ${ico(I.go)}`, 'pill dark') : '<p class="note">Bấm phím 1 đến 4 để chọn nhanh.</p>') : `${btn('rprev', 'Câu trước', 'pill thin', '', r.i ? '' : 'disabled')}${last ? btn('rend', 'Nộp bài', 'pill dark') : btn('rnext', `Câu tiếp ${ico(I.go)}`, 'pill dark')}`}</div>${one ? '' : `<div class="jump">${r.ids.map((i, k) => btn('rjump', k + 1, `${k === r.i ? 'cur' : ''}${r.ans[i] == null ? '' : ' has'}`, k, `aria-label="Câu ${k + 1}${r.ans[i] == null ? ', chưa trả lời' : ''}"`)).join('')}</div>`}</div>`;
}
function stView() {
  const [, c, x, y] = location.hash.slice(1).split('/'); if (view === 'plan' && c === 'all') { stC = ''; stX = 'all'; return gpView(); } stC = STUDY.c[c] && (view === 'practice' || whoOf(c) === 'tm') ? c : ''; seen = y || '';
  if (!stC) { stX = ''; return WHO[c] ? stHome(c) : whoHome(); }
  stX = x === 'run' && view === 'practice' ? 'run' : (tabsOf(view, stC).find(t => t[0] === x) || tabsOf(view, stC)[0])[0]; return `<div class="page st" data-t="${stC}-${stX}-${seen}${stX === 'run' && RUN ? RUN.i : ''}">${VS[view][stX]()}</div>`;
}
/* Đồng hồ đếm ngược cho thi thử và tự luận. */
function stTick() {
  const run = stX === 'run' && view === 'practice' && RUN && !RUN.over && RUN.mode === 'exam', end = run ? RUN.end : stX === 'mock' ? !MK?.ph && MK?.end : stX === 'papers' ? PX && !PX.ph && PX.end : ES?.end, el = $('#clk'); if (RUN && !RUN.over && RUN.mode === 'exam' && Date.now() >= RUN.end) { finishRun(); if (run) { $('#dlg').open && $('#dlg').close(); render(true); } toast('Hết giờ, bài thi thử đã được nộp.'); return; }
  if (!el || !end) return; const s = Math.round((end - Date.now()) / 1e3), z = Math.abs(s); el.textContent = `${s < 0 ? 'Quá ' : ''}${pad(Math.floor(z / 60))}:${pad(z % 60)}`; el.classList.toggle('warn', s < 60);
}
setInterval(stTick, 500);

function setup(id, keepForm) {
  const s = stx(id), e = stExam(id), ok = e && e.date > iso(), late = new Date().getHours() >= 21 && (!ok || e.date > add(iso(), 1)), cur1 = keepForm || { st: s.st > iso() ? s.st : late ? add(iso(), 1) : iso(), off: s.off, m: s.m };
  const L = jobs(id).filter(j => !s.done[j.id]), D = ok ? daysFor(id, cur1.st, cur1.off) : [], M = [30, 45, 60, 75, 90, 120], need = sum(L.filter(j => j.pr < 3), j => j.min), best = M.find(m => room(D, m) >= need) || 120, m = cur1.m || Math.min(90, best), F = fit(id, L, room(D, m)), miss = L.filter(j => j.pr < 3 && !F.includes(j)).length, too = Object.keys(STUDY.c).filter(c => c !== id && left(c) > 0 && planned(c).some(j => !stx(c).done[j.id]));
  dlg(`${dh('Kế hoạch ôn')}<form data-f="setup" data-c="${id}">${ok ? `<p>${examText(id)}.</p>` : `<label>Ngày thi<input type="date" name="x" min="${add(iso(), 1)}" required></label>`}<div class="g3 g2"><label>Bắt đầu<input type="date" name="st" value="${cur1.st}" min="${iso()}"${ok ? ` max="${add(e.date, -1)}"` : ''} required></label><label>Mỗi ngày<select name="m">${M.map(v => opt(v, `${v} phút`, v === m)).join('')}</select></label></div><fieldset class="wd"><legend>Ngày nghỉ</legend>${[1, 2, 3, 4, 5, 6, 0].map(d => `<label><input type="checkbox" name="off" value="${d}"${cur1.off.includes(d) ? ' checked' : ''}><span>${d ? 'T' + (d + 1) : 'CN'}</span></label>`).join('')}</fieldset>
  <p class="note" role="status">${ok ? D.length ? `${D.length} ngày học, xếp được ${F.length} trên ${L.length} buổi. ${miss ? `Còn ${miss} buổi quan trọng chưa vừa, nên chọn nhiều phút hơn.` : F.length < L.length ? 'Phần quan trọng đã đủ, các buổi còn lại nằm ở mục Nếu còn giờ.' : 'Đủ mọi buổi.'}` : 'Không còn ngày nào để xếp. Bỏ bớt ngày nghỉ hoặc bắt đầu sớm hơn.' : 'Nhập ngày thi để app chia buổi.'} ${too.map(c => `Môn ${esc(STUDY.c[c].name)} đang xếp ${stx(c).m} phút mỗi ngày, cộng lại là ${hmin(stx(c).m + m)}. `).join('')}${isMem(id) ? 'Số phút mỗi buổi là ước tính theo số ý.' : isLes(id) ? 'Số phút mỗi buổi là ước tính.' : 'Số phút đọc slide là ước tính 1,2 phút mỗi trang.'}</p><p class="err" role="alert"></p><button class="pill dark">${planned(id).length ? 'Lưu và xếp lại' : 'Xếp lịch'}</button></form>`, 'mid');
}
const readForm = f => { const d = new FormData(f); return { st: d.get('st') || iso(), m: +d.get('m'), off: d.getAll('off').map(Number) }; };
addEventListener('change', e => { const f = e.target.closest('form[data-f=setup]'); if (f && e.target.name !== 'x') { const n = e.target.name, v = e.target.value, x = f.x?.value; setup(f.dataset.c, readForm(f)); const g = $('form[data-f=setup]'); if (g.x) g.x.value = x; (n === 'off' ? $(`[name=off][value="${v}"]`, g) : g[n])?.focus(); } });
const FY = { setup(f) {
  const id = f.dataset.c, o = readForm(f), s = stx(id), u = snap(); if (f.x) S.exams.push({ id: uid(), c: id, date: f.x.value });
  if (o.off.length > 6) { $('.err', f).textContent = 'Cần ít nhất một ngày học trong tuần.'; return; }
  const D = daysFor(id, o.st, o.off); if (!D.length) { if (f.x) S.exams.pop(); $('.err', f).textContent = 'Không còn ngày nào để xếp trước hôm thi.'; return; }
  const L = fit(id, jobs(id).filter(j => !s.done[j.id]), room(D, o.m)), old = Object.fromEntries(Object.entries(s.p).filter(([k]) => s.done[k]));
  Object.assign(s, o, { p: { ...old, ...spread(L, D) } }); $('#dlg').close(); save(); render(); toast(`Đã xếp ${L.length} buổi vào ${D.length} ngày.`, u);
} };
const AY = {
  setup() { gpOn() ? setupAll() : setup(stC); },
  sdone(j) { const s = stx(stC); if (s.done[j]) delete s.done[j]; else s.done[j] = iso(); save(); keep(); },
  sadd(j) { const u = snap(); stx(stC).p[j] = iso(); save(); keep(); toast('Đã thêm vào hôm nay.', u); },
  resched() { if (gpOn()) return AY.gpredo(); const s = stx(stC), u = snap(), L = planned(stC).filter(j => !s.done[j.id]), D = daysFor(stC, iso(), s.off); Object.assign(s.p, spread(L, D)); save(); keep(); toast('Đã chia lại các buổi chưa học.', u); },
  catchup() { const s = stx(stC), u = snap(); for (const j of missed(stC)) s.p[j.id] = iso(); save(); keep(); toast('Đã chuyển các buổi lỡ sang hôm nay.', u); },
  sgo(k) {
    const id = stC, C = STUDY.c[id], j = jobs(id).find(j => j.id === k), Q = t => C.qs.filter(q => q.t === t);
    if (C.mem) return j.k === 'r' ? mTo(`#practice/${id}/outline/${j.t.id}`) : j.k === 'p' ? mTopic(id, j.t.id, k) : AY.mmdraw(k);
    if (C.les && (C.rd ? 'rf' : 'rfm').includes(j.k)) return lGo(id, j);
    if (j.k === 'r') return dlg(`${dh(esc(j.t.n))}<p>Đọc khoảng ${j.min} phút:</p><ul class="exl rd">${j.g.map(r => `<li><span>${slide(id, r)}</span></li>`).join('')}</ul><p class="note">${weightText(C, j.t.id)}.</p><div class="two">${btn('sread', 'Đã đọc, luyện 10 câu', 'pill dark', `${k}|1|${id}`)}${btn('sread', 'Đã đọc, để sau', 'pill thin', `${k}||${id}`)}</div>`, 'mid');
    if (j.k === 'p') return start(id, pickQ(id, Q(j.t.id), 10), { title: j.t.n, sid: k });
    if (j.k === 'e') { ES = null; return void (location.hash = `#practice/${id}/essay/${j.e.id}`); }
    if (j.k === 'm') return AY.xgo(j.x.id);
    const w = weakest(id).slice(0, 2).map(x => x[0].id); if (!w.length) return toast('Luyện ít nhất một chủ đề trước, app mới biết phần nào yếu.');
    start(id, shuf(w.flatMap(t => pickQ(id, Q(t), Math.ceil(10 / w.length)))), { title: 'Ôn chủ đề yếu', sid: k });
  },
  sread(v) { const [k, go, c] = v.split('|'), t = k.split(':')[1]; stC = c; stx(stC).done[k] = iso(); save(); $('#dlg').close(); if (go) return AY.sgo('p:' + t); keep(); toast('Đã đánh dấu đọc xong.'); },
  ptopic(t) { if (isWr(stC)) return AY.lgo(t + '|b'); if (isMem(stC)) return mTopic(stC, t, planned(stC).some(j => j.id === 'p:' + t) ? 'p:' + t : ''); start(stC, pickQ(stC, STUDY.c[stC].qs.filter(q => q.t === t), 10), { title: stT(STUDY.c[stC], t).n, sid: planned(stC).some(j => j.id === 'p:' + t) ? 'p:' + t : '' }); },
  mix() { if (isWr(stC)) return AY.fdue(); if (isMem(stC)) return mStart(stC, mDue(stC).slice(0, MDAY), 'Thẻ tới hạn'); start(stC, mixSet(stC, 10), { title: 'Ôn trộn', mix: 1 }); },
  rules() { if (isWr(stC)) return wRules(); if (isMem(stC)) return dlg(`${dh('Cách tính mức')}<p>App xét các thẻ của vấn đề. Mỗi ngày một thẻ chỉ lên được một mức, quên thì về mức đầu.</p><ul class="exl lvl">${['Đã học dàn ý, hoặc đã nhẩm vài thẻ', 'Nhớ từ 60% số thẻ', 'Nhớ đủ mọi thẻ, và từ 80% số thẻ nhớ được ở 2 ngày khác nhau', 'Mọi thẻ nhớ được ở 3 ngày khác nhau'].map((t, i) => `<li>${levelBar(i + 1)}<span><b>${LV[i + 1]}</b><small>${t}</small></span></li>`).join('')}</ul>`, 'mid'); dlg(`${dh('Cách tính mức')}<p>App xét lần làm cuối của 10 câu bạn làm gần nhất trong chủ đề.</p><ul class="exl lvl">${[['Đã đọc bài hoặc slide, hoặc làm dưới 5 câu'], ['Làm từ 5 câu, đúng từ 60%'], ['Làm từ 8 câu, đúng từ 80%'], ['Đạt mức Vững, luyện ở 2 ngày khác nhau và làm được một bài tự luận nếu chủ đề có']].map(([t], i) => `<li>${levelBar(i + 1)}<span><b>${LV[i + 1]}</b><small>${t}</small></span></li>`).join('')}</ul><p>Mức giảm khi tỉ lệ đúng giảm, hoặc khi 7 ngày không luyện. Bài tự luận tự chấm "Chưa làm được" giữ chủ đề ở mức Tạm ổn cho tới khi bạn làm lại.</p>`, 'mid'); },
  sf(v) { const [k, x] = v.split('|'); stF[k] = k === 'n' ? +x : x; keep(); }, st0() { stF.t = []; keep(); }, st1(t) { stF.t = stF.t.includes(t) ? stF.t.filter(x => x !== t) : [...stF.t, t]; keep(); },
  qgo() { const Q = pickQ(stC, filtered(stC), stF.n || 999), t = stF.t.length === 1 ? stT(STUDY.c[stC], stF.t[0]).n : `${Q.length} câu tự chọn`; start(stC, Q, { title: t, mode: stF.m, min: Math.max(5, Math.round(Q.length * 2)) }); },
  xgo(x) { const C = STUDY.c[stC], e = C.exams.find(e => e.id === x), sid = planned(stC).some(j => j.id === 'm:' + x) ? 'm:' + x : ''; start(stC, e ? e.qs.map(i => stQ(C, i)) : allSet(stC, 30), { title: e ? e.name : 'Bộ 30 câu trộn', mode: 'exam', min: e ? e.min : 45, x, sid }); },
  xone(x) { const C = STUDY.c[stC], e = C.exams.find(e => e.id === x); start(stC, e.qs.map(i => stQ(C, i)), { title: e.name }); },
  sans(o) { const q = stQ(STUDY.c[RUN.c], RUN.ids[RUN.i]); if (RUN.mode === 'one') { if (RUN.ans[q.id] != null) return; record(RUN.c, q, +o === q.k); save(); } RUN.ans[q.id] = +o; keepRun(); keep(); (RUN.mode === 'one' ? $('.qz .two .pill') : $('.opts .sel'))?.focus(); },
  rnext() { if (RUN.i === RUN.ids.length - 1) { finishRun(); return render(true); } RUN.i++; keepRun(); keep(); $('.opts button')?.focus({ preventScroll: true }); }, rprev() { RUN.i--; keepRun(); keep(); }, rjump(i) { RUN.i = +i; keepRun(); keep(); },
  rend(v) {
    const n = RUN.ids.length - Object.keys(RUN.ans).length;
    if (RUN.mode === 'one') { if (!Object.keys(RUN.ans).length) { RUN = null; keepRun(); return void (location.hash = `#practice/${stC}`); } if (n) { delete RUN.sid; RUN.ids = RUN.ids.filter(i => RUN.ans[i] != null); } finishRun(); return render(true); }
    if (n && !v) return dlg(`${dh('Nộp bài?')}<p>Còn ${n} câu chưa trả lời.</p><div class="two">${btn('rend', 'Nộp bài', 'pill dark', 1)}${btn('close', 'Làm tiếp', 'pill thin')}</div>`); $('#dlg').open && $('#dlg').close(); finishRun(); render(true);
  },
  again() { const C = STUDY.c[RUN.c]; start(RUN.c, RUN.ids.map(i => stQ(C, i)).filter(q => RUN.ans[q.id] !== q.k), { title: 'Làm lại câu sai' }); },
  sstar(q) { const s = stx(stC); s.star = s.star.includes(q) ? s.star.filter(x => x !== q) : [...s.star, q]; save(); keep(); },
  etime() { ES.end = Date.now() + STUDY.c[stC].essays.find(e => e.id === ES.id).min * 6e4; keep(); stTick(); }, eopen() { ES.open = !ES.open; if (ES.open) delete ES.end; keep(); },
  egrade(g) { const s = stx(stC), k = `e:${ES.id}`, u = snap(); s.es[ES.id] = [+g, iso()]; if (s.p[k]) s.done[k] = iso(); save(); keep(); toast(`Đã ghi: ${GRD[g]}.`, u); },
};
addEventListener('keydown', e => { if (view !== 'practice' || stX !== 'run' || !RUN || RUN.over || $('#dlg').open || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || !/^[1-4]$/.test(e.key)) return; $$('.opts button:not(:disabled)')[e.key - 1]?.click(); });
/* Chỉ nhận đúng các trường khi khôi phục từ tệp. */
function cleanStudy(o) {
  const out = {}, D = x => /^\d{4}-\d\d-\d\d$/.test(x), J = x => /^[\w:-]{1,40}$/.test(x), num1 = x => Number.isInteger(x) && x >= 0, obj = (x, f) => Object.fromEntries(Object.entries(x || {}).filter(([k, v]) => J(k) && f(v)));
  for (const [c, s] of Object.entries(o || {})) if (/^[A-Z0-9]{3,12}$/.test(c) && s) out[c] = { st: D(s.st) ? s.st : '', m: num1(s.m) && s.m <= 600 ? s.m : 0, ...(c === 'ALL' ? { m2: num1(s.m2) && s.m2 <= 600 ? s.m2 : 240, need: obj(s.need, v => num1(v) && v <= 3600) } : { cd: obj(s.cd, v => Array.isArray(v) && v.length === 3 && v.every(num1) && v[0] < 5) }), off: (s.off || []).filter(d => num1(d) && d < 7), p: obj(s.p, D), done: obj(s.done, D), q: obj(s.q, v => Array.isArray(v) && v.length === 4 && v.every(num1)), d: obj(s.d, v => Array.isArray(v) && v.length < 3 && v.every(num1)), star: (s.star || []).filter(J), es: obj(s.es, v => Array.isArray(v) && [0, 1, 2].includes(v[0]) && D(v[1])), ex: (s.ex || []).filter(v => Array.isArray(v) && J(v[0]) && num1(v[1]) && num1(v[2]) && v[2] && D(v[3])).map(v => v.slice(0, 4)), mix: D(s.mix) ? s.mix : '', ...(typeof s.sim?.code === 'string' ? { sim: { code: s.sim.code.slice(0, 20000), in: String(s.sim.in ?? '').slice(0, 4000) } } : {}) };
  return out;
}
