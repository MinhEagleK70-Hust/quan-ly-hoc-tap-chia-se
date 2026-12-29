/* Môn học lại từ đầu trong app (Vật lý): lộ trình, bài học có hình, thẻ công thức, đề thi.
   Nội dung nằm ở STUDY.c[mã môn] = { les: bài học, fml: công thức, thy: khung lý thuyết, papers: đề thi }.
   Thẻ công thức lưu chung chỗ với thẻ của môn học thuộc: S.study[mã môn].cd = { 'f:mã công thức': [mức, ngày nhẩm, ngày tới hạn] }.
   Điểm đề thử lưu ở ex: [mã đề, điểm nhân 100, 1000, ngày]. */
const STL = { plan: STT.plan, practice: [['path', 'Lộ trình'], ['formula', 'Công thức'], ['questions', 'Câu hỏi'], ['essay', 'Tự luận'], ['papers', 'Đề thi']] };
/* Môn chỉ thi tự luận: có wr trong STUDY.add, không có tab Câu hỏi. */
const STLW = { practice: [['path', 'Lộ trình'], ['formula', 'Công thức'], ['essay', 'Tự luận'], ['papers', 'Đề cũ']] }, isWr = id => !!STUDY.c[id]?.wr;
/* Môn có rd trong STUDY.add (Cơ sở dữ liệu, Cấu trúc dữ liệu): thêm Lộ trình và Cần nhớ, còn câu hỏi, tự luận, đề cũ và mức thuộc bài giữ như cũ. */
/* Môn có sims (bài mô phỏng code, xem sim.js) thì có thêm tab Mô phỏng. Môn có fill (bài điền số vào bảng, xem dienbang.js) thì có thêm tab Điền bảng. */
const STLR = { practice: [['path', 'Lộ trình'], ['formula', 'Cần nhớ'], ...STT.practice] }, STLS = { practice: [...STLR.practice.slice(0, 2), ['sim', 'Mô phỏng'], ...STT.practice] }, STSM = { practice: [...STT.practice, ['sim', 'Mô phỏng']] }, STLF = { practice: [...STLR.practice.slice(0, 2), ['fill', 'Điền bảng'], ...STT.practice] }, isRd = id => !!STUDY.c[id]?.rd;
const isLes = id => !!STUDY.c[id]?.les, PXKEY = 'e16-px', PAPMIN = 90;
let lHide = false, lAll = false, lVal = {}, FR = null, PX = null;
try { PX = JSON.parse(sessionStorage.getItem(PXKEY)); if (PX && (PX.v !== 2 || !isLes(PX.c))) PX = null; } catch { }
const keepPx = () => { try { PX ? sessionStorage.setItem(PXKEY, JSON.stringify(PX)) : sessionStorage.removeItem(PXKEY); } catch { } };
const n2 = x => String(Math.round(x * 100) / 100).replace('.', ',');

/* Hình minh họa, có thể kèm thanh kéo. */
const lVals = k => Object.fromEntries((STUDY.fig[k].ctl || []).map(c => [c.k, lVal[k]?.[c.k] ?? c.v]));
function lFig(k) {
  const F = STUDY.fig[k], v = lVals(k);
  return `<figure class="figr" data-fig="${k}"><div class="fs">${F.svg(v)}</div>${F.ctl ? `<div class="ctl">${F.ctl.map(c => `<label>${c.n}<b>${c.f(v[c.k])}</b><input type="range" name="${c.k}" min="${c.min}" max="${c.max}" step="${c.step}" value="${v[c.k]}"></label>`).join('')}</div><p class="fo" role="status">${F.out(v)}</p>` : ''}<figcaption>${subs(esc(F.cap))}</figcaption></figure>`;
}
addEventListener('input', e => {
  const b = e.target.closest?.('[data-fig]'); if (!b) return; const k = b.dataset.fig, F = STUDY.fig[k]; (lVal[k] ||= {})[e.target.name] = +e.target.value;
  const v = lVals(k); $('.fs', b).innerHTML = F.svg(v); $('.fo', b).innerHTML = F.out(v); e.target.previousElementSibling.innerHTML = F.ctl.find(c => c.k === e.target.name).f(v[e.target.name]);
});

/* Khung trả lời lý thuyết. hide che từ khóa để tự nhớ. */
const lMark = (s, hide) => inline(s).replace(/==([\s\S]+?)==/g, (_, x) => hide ? `<button type="button" class="hid2" aria-label="Hiện từ khóa"><span>${x}</span></button>` : `<mark>${x}</mark>`);
const lThy = (id, t, hide) => `<div class="thy">${STUDY.c[id].thy[t].map((x, i) => `<section><h3>${'abc'[i]}) ${esc(x.q)}</h3><ol>${x.p.map(([a, b]) => `<li>${lMark(a, hide)}<small>${esc(b)}</small></li>`).join('')}</ol></section>`).join('')}</div>`;
/* Đáp án câu lý thuyết theo phần A, B, ở Tự luận, Câu hỏi và Đề thi. Đổi được tiếng Việt, tiếng Anh. */
let lEn = false; /* đang xem tiếng Anh. en.js đặt lại trước mỗi lần vẽ trang; đang làm đề Vật lý thì mặc định tiếng Anh như đề thật */
const lPart = { A: ['Phần A. Kiến thức nền', 'Question A. Fundamental knowledge'], B: ['Phần B. Ứng dụng kỹ thuật', 'Question B. Engineering application'] };
const lAnsF = (id, t, D = STUDY.c[id].ans[t]) => `<div class="afm" data-ansf="${id}|${t}"><b>${lEn ? 'Formulas' : 'Công thức'}</b>${D.f.map(f => typeof f === 'string' ? `<span>${inline(`$${f}$`)}</span>` : `<span>${inline(`$${f[0]}$`)} <small>${esc(f[1 + lEn])}</small></span>`).join('')}</div>`;
const lAnsP = (id, t, k, D = STUDY.c[id].ans[t]) => `<div class="ans" data-ans="${id}|${t}|${k}"${lEn ? ' lang="en"' : ''}><h3>${lPart[k][+lEn]}</h3><p class="aq">${esc(D['q' + k][+lEn])}</p><ul>${D[k].map(x => `<li>${lMark(x[+lEn]).replace(/(<math(?:(?!<math)[\s\S])*?<\/math>)([.,;:]+)/g, '<span class="mnw">$1$2</span>')}</li>`).join('')}</ul></div>`;
const lAnsH = (id, t) => `<div class="fh"><h2>Đáp án lý thuyết</h2>${btn('len', lEn ? 'Tiếng Việt' : 'Tiếng Anh', 'pill thin lenb')}</div>${lAnsF(id, t)}`;
const lAnsN = (id, t) => { const D = STUDY.c[id].ans[t]; return `<p class="note">Theo Young &amp; Freedman, chương ${D.y}.${JSON.stringify(D).includes('†') ? ' Dấu † là công thức chuẩn nhưng không được đánh số trong sách.' : ''}${STUDY.c[id].det?.[t] ? ` Chỗ nào chưa hiểu thì ${btn('lmore', 'đọc lời giải đầy đủ có hình trong bài học', 'link', t)}.` : ''}</p>`; };
const lAns = (id, t) => {
  const physics = id === 'PH1026' && phTuoc[t];
  if (physics && backWho(id) === 'bd') return phTuocAnswer(id, t);
  return `${lAnsH(id, t)}${physics ? phLab(t, false) : ''}${lAnsP(id, t, 'A')}${lAnsP(id, t, 'B')}${lAnsN(id, t)}`;
};
/* Lời giải đầy đủ (STUDY.detail): tóm tắt, câu A, câu B, có hình và bảng. Nằm ở mục Đọc thêm cuối bài học. */
const lSec = { S: ['Tóm tắt lý thuyết', 'Theory summary'], A: ['Câu A. Lời giải', 'Question A. Solution'], B: ['Câu B. Lời giải', 'Question B. Solution'] };
const lSecT = (id, t, k) => { const b = k === 'B' && STUDY.c[id].det[t][lEn ? 'en' : 'vi'].b; return lSec[k][+lEn] + (b ? `: ${esc(b)}` : ''); };
const lLenB = () => btn('len', lEn ? 'Tiếng Việt' : 'Tiếng Anh', 'pill thin lenb');
const lDetB = (id, t, k) => mdx(STUDY.c[id].det[t][lEn ? 'en' : 'vi'][k]).replace(/<p>\{\{fig:(\w+)\}\}<\/p>/g, (_, f) => { const F = STUDY.c[id].dfig[f]; return `<figure class="figr">${F[+lEn]}<figcaption>${esc(F[2 + lEn])}</figcaption></figure>`; });
const lDetP = (id, t, k) => `<section class="det${k === 'S' ? ' sum' : ''}" data-det="${id}|${t}|${k}"${lEn ? ' lang="en"' : ''}><div class="fh"><h2>${lSecT(id, t, k)}</h2>${lLenB()}</div>${lDetB(id, t, k)}</section>`;
const lDet = (id, t) => ['S', 'A', 'B'].map(k => lDetP(id, t, k)).join('');
addEventListener('click', e => { const h = e.target.closest('.hid2'); if (h) h.classList.toggle('on'); });

/* ===== Lộ trình ===== */
const fOf = (id, t, all) => STUDY.c[id].fml.filter(f => (!t || f.t === t) && (all || f.k)), fLv = (id, f) => mCd(id)['f:' + f.id]?.[0] || 0;
const lCalc = (C, t) => C.essays.filter(e => e.t === t && !e.th);
const lFill = (C, s, t) => { const L = (C.fill || []).filter(x => x.t === t), k = L.filter(x => s.es['fb:' + x.id]?.[0] === 2).length; return L.length ? [['t', `Điền bảng ${k}/${L.length}`, k > 0]] : []; };
/* Năm bước của một chặng: [mã, tên, đã xong chưa]. */
function lSteps(id, t) {
  const C = STUDY.c[id], s = stx(id), F = fOf(id, t), n = C.qs.filter(q => q.t === t && s.q[q.id]).length;
  if (C.wr) { const E = lCalc(C, t), k = E.filter(e => s.es[e.id]).length; return [['r', 'Học bài', !!s.done[`r:${t}:0`]], ['f', `${F.length} công thức`, F.every(f => fLv(id, f) > 0)], ['b', `Tự luận ${k}/${E.length}`, k >= Math.min(2, E.length)]]; }
  if (C.rd) { const E = lCalc(C, t), k = E.filter(e => s.es[e.id]).length; return [['r', 'Học bài', !!s.done[`r:${t}:0`]], ['f', `${F.length} thẻ cần nhớ`, F.every(f => fLv(id, f) > 0)], ['p', 'Câu hỏi', !!s.done['p:' + t] || n >= Math.min(10, C.qs.filter(q => q.t === t).length)], ...lFill(C, s, t), ...(E.length ? [['b', `Tự luận ${k}/${E.length}`, k > 0]] : [])]; }
  return [['r', 'Học bài', !!s.done[`r:${t}:0`]], ['f', `${F.length} công thức`, F.every(f => fLv(id, f) > 0)], ['p', 'Trắc nghiệm', !!s.done['p:' + t] || n >= 10], ...(C.thy[t] ? [['y', 'Câu lý thuyết', !!s.es['ly-' + t]]] : []), ['b', 'Bài tính', lCalc(C, t).some(e => s.es[e.id])]];
}
const lNext = id => { for (const t of STUDY.c[id].topics) { const x = lSteps(id, t.id).find(x => !x[2]); if (x) return [t, x]; } return null; };
const LGOAL = [['Câu lý thuyết', '2,5', '1,25', 'Thuộc khung ba ý của 8 chủ đề. Viết được nửa là đủ.'], ['Trắc nghiệm', '5', '1,5', 'Đúng khoảng 3 đến 4 câu trên 12, chủ yếu là câu thay số vào công thức.'], ['Bài tính', '2,5', '0,5', 'Chép đúng công thức, đổi đơn vị, thay số.']];
function lPath() {
  const id = stC, C = STUDY.c[id], T = stT(C, seen); if (T) return lLesson(id, T);
  const nx = lNext(id), all = C.topics.map(t => lSteps(id, t.id)), done = sum(all, L => L.filter(x => x[2]).length), tot = sum(all, L => L.length);
  return `${sHead(id, examText(id), nx ? btn('lgo', `${done ? 'Học tiếp' : 'Bắt đầu'}: ${esc(nx[0].n)} ${ico(I.go)}`, 'pill dark', `${nx[0].id}|${nx[1][0]}`) : '')}<div class="scr">${C.mx ? `<section class="glass block tx"><h2 style="margin-top:0">Phần nào hay vào</h2>${mdx(C.mx.m)}</section>` : ''}<div class="lgrid"><ol class="path">${C.topics.map((t, i) => { const L = all[i], k = L.filter(x => x[2]).length, now = nx?.[0] === t; return `<li class="pt9 glass${now ? ' now' : ''}"><span class="no">${i + 1}</span><div><h2><a href="#practice/${id}/path/${t.id}">${esc(t.n)}</a></h2><p>Bài học ${t.min} phút. ${weightText(C, t.id)}.</p></div><small>${k} trên ${L.length}</small><div class="stp">${L.map(([m, n, ok]) => btn('lgo', `${ok ? ico(I.ok) : ''}${n}`, ok ? 'ok' : '', `${t.id}|${m}`, ok ? `aria-label="${n}, đã xong"` : '')).join('')}</div></li>`; }).join('')}</ol>
  ${C.wr ? wAside(C, done, tot) : C.rd ? rAside(C, done, tot) : `<aside><section class="glass block"><h2>3 điểm lấy ở đâu</h2><ul class="goal">${LGOAL.map(([n, a, b, d]) => `<li><b>${n}, ${a} điểm</b><b>nhắm ${b}</b><small>${d}</small></li>`).join('')}<li><b>Cộng lại</b><b>3,25</b></li></ul><p class="note">Đây là mục tiêu do app đề xuất, theo cấu trúc đề cuối kỳ 2025.1. Kỳ này thầy có thể đổi.</p></section>
  <section class="glass block"><h2>Cách đi</h2><p>Đi từ trên xuống, phần ngắn và dễ đứng trước. Mỗi chặng làm hết các bước rồi hãy sang chặng sau. Phần ghi <b>Học thêm</b> thì bỏ qua được.</p><div class="load"><i style="width:${Math.round(done / tot * 100)}%"></i></div><p class="note">Đã xong ${done} trên ${tot} bước.</p></section></aside>`}</div></div>`;
}
function lLesson(id, t) {
  const C = STUDY.c[id], L = C.les[t.id], i = C.topics.indexOf(t), nx = C.topics[i + 1], F = fOf(id, t.id), X = L.p.map((p, k) => [p, k]);
  return `<header class="ph sh"><a class="round soft" href="#practice/${id}" aria-label="Về lộ trình" title="Lộ trình">${ico(I.back)}</a><h1>${esc(t.n)}</h1><p>Chặng ${i + 1} trên ${C.topics.length}, khoảng ${t.min} phút</p></header>
  <div class="scr"><div class="lgrid"><div><p class="hook">${esc(L.hook)}</p>
  ${X.map(([p, k]) => { const h = `${p.f ? lFig(p.f) : ''}${mdx(p.m)}${p.drill ? `<div class="toc">${p.drill.map(key => C.essays.find(e => e.id === key)).filter(Boolean).map(e => `<a class="link" href="#practice/${id}/essay/${esc(e.id)}">${esc(e.n)}</a>`).join('')}</div>` : ''}${p.sy ? `<h3 class="syh">Ký hiệu trong phần này</h3>${syBox(p.sy)}` : ''}${p.r ? `<p class="note">${C.src?.includes('giáo trình') ? 'Giáo trình' : C.src?.includes('bài giảng') ? 'Bài giảng' : 'Slide'}: ${p.r.map(r => slide(id, r)).join('; ')}</p>` : ''}`; return p.x ? `<details class="glass block tx more2" id="lp${k}"><summary>${esc(p.h)} <span class="tag">Học thêm</span></summary>${h}</details>` : `<section class="glass block tx" id="lp${k}"><h2>${esc(p.h)}</h2>${h}</section>`; }).join('')}
  <section class="glass block" id="lpf"><div class="fh"><h2>${C.rd ? 'Cần nhớ' : 'Công thức phải nhớ'}</h2></div>${C.sy ? SYNOTE(C) : ''}<ul class="fml">${F.map(f => fRow(f, false)).join('')}</ul></section>
  ${C.thy[t.id] ? `<section class="glass block tx" id="lpy"><div class="fh"><h2>Khung trả lời câu lý thuyết</h2>${btn('lhide', lHide ? 'Hiện từ khóa' : 'Che từ khóa', 'pill thin', '', `aria-pressed="${lHide}"`)}</div><p class="note">Đề của thầy viết bằng tiếng Anh nên khung là câu tiếng Anh ngắn, dòng dưới là nghĩa. Che từ khóa, đọc to từng câu rồi bấm vào ô che để kiểm tra.</p>${lThy(id, t.id, lHide)}</section>` : ''}
  ${C.det?.[t.id] ? `<details class="glass block tx more2" id="lpd"><summary>Lời giải đầy đủ câu lý thuyết <span class="tag">Đọc thêm</span></summary><p class="note">Bản dài, có hình và bảng, để đọc khi muốn hiểu kỹ. Đi thi chỉ cần viết như đáp án ngắn ở phần Tự luận.</p>${lDet(id, t.id)}</details>` : ''}
  <div class="two">${btn('ldone', `Học xong, nhớ ${F.length} ${C.rd ? 'thẻ' : 'công thức'} ${ico(I.go)}`, 'pill dark', t.id)}${nx ? `<a class="pill thin" href="#practice/${id}/path/${nx.id}">Xem chặng ${i + 2}</a>` : ''}</div></div>
  <aside><section class="glass block"><h2>Trong bài</h2><div class="toc">${X.map(([p, k]) => btn('ljump', esc(p.h), '', 'lp' + k)).join('')}${btn('ljump', C.rd ? 'Cần nhớ' : 'Công thức phải nhớ', '', 'lpf')}${C.thy[t.id] ? btn('ljump', 'Khung trả lời câu lý thuyết', '', 'lpy') : ''}${C.det?.[t.id] ? btn('ljump', 'Lời giải đầy đủ, đọc thêm', '', 'lpd') : ''}</div></section>${C.sims?.some(x => x.t === t.id) ? `<section class="glass block"><h2>Xem code chạy từng bước</h2><div class="toc">${C.sims.filter(x => x.t === t.id).map(x => `<a href="#practice/${id}/sim/${x.id}">${esc(x.n)}</a>`).join('')}</div></section>` : ''}${C.fill?.some(x => x.t === t.id) ? `<section class="glass block"><h2>Chạy từng bước, điền bảng</h2><div class="toc">${C.fill.filter(x => x.t === t.id).map(x => `<a href="#practice/${id}/fill/${x.id}">${esc(x.n)}</a>`).join('')}</div></section>` : ''}
  <section class="glass block"><h2>${C.who === 'mn' && !/slide/i.test(C.src) ? 'Đọc trong tài liệu' : 'Xem thêm ở slide'}</h2><p class="note">${t.read.flat().map(r => slide(id, r)).join('; ')}</p></section></aside></div></div>`;
}
function lJobs(id) {
  if (isWr(id)) return wJobs(id);
  const C = STUDY.c[id], L = [], P = (x, pr) => ({ id: `m:${x.id}`, k: 'm', x: { ...x, min: PAPMIN }, min: PAPMIN, pr, n: `Thi thử: ${x.name}` }), W = (k, pr) => ({ id: `w:${k}`, k: 'w', min: 15, pr, n: 'Ôn hai chủ đề yếu nhất' });
  C.topics.forEach((t, i) => {
    L.push({ id: `r:${t.id}:0`, k: 'r', t, min: t.min, pr: 1, n: `Học bài: ${t.n}` }, { id: `f:${t.id}`, k: 'f', t, min: 10, pr: 1, n: `Nhớ công thức: ${t.n}` }, { id: `p:${t.id}`, k: 'p', t, min: 15, pr: 1, n: `Luyện 10 câu: ${t.n}` });
    C.essays.filter(e => e.t === t.id).forEach(e => L.push({ id: `e:${e.id}`, k: 'e', t, e, min: e.min, pr: e.th ? 1 : e === lCalc(C, t.id)[0] ? 2 : 3, n: e.th ? e.n : `Bài tính: ${e.n}` }));
    if (i === 4) L.push(W(1, 2));
  });
  /* Ba đề đầu vào kế hoạch, các đề sau để làm thêm. */
  const [a, ...b] = C.papers.slice(0, 3); L.push(P(a, 2)); b.forEach((x, i) => L.push(W(i + 2, 3), P(x, i ? 3 : 2))); return L;
}
/* Mở một buổi trong kế hoạch: học bài, nhớ công thức hoặc thi thử. */
const lGo = (id, j) => j.k === 'r' ? mTo(`#practice/${id}/path/${j.t.id}`) : j.k === 'f' ? fStart(id, fOf(id, j.t.id), 'card', j.t.n, j.id) : pStart(id, j.x.id, j.id);

/* ===== Công thức ===== */
const fShow = (f, big) => f.md ? `<div class="fmd tx">${mdx(f.f)}</div>` : tex(f.f, big), fHint = s => inline(s);
/* Chú thích ký hiệu: nghĩa và đơn vị. Chỉ môn có STUDY.syms mới hiện. */
const syBox = L => L?.length ? `<dl class="sy">${L.map(([x, m, u]) => `<div><dt>${tex(x)}</dt><dd>${esc(m)}${u ? ` <i>(${esc(u)})</i>` : ''}</dd></div>`).join('')}</dl>` : '';
const syOf = (id, t) => [...new Set(STUDY.c[id].fml.filter(f => f.t === t).flatMap(f => f.sy || []))];
const SYNOTE = C => `<p class="note">Dưới mỗi công thức là nghĩa và đơn vị của từng ký hiệu. Đổi hết ra đúng các đơn vị đó rồi hãy thay số. ${C.un || '1 GPa = 1000 MPa = 10⁹ N/m², 1 kN·m = 10⁶ N·mm, 1 mm⁴ = 10⁻¹² m⁴.'}</p>`;
const fRow = (f, hide) => `<li${f.md ? ' class="md"' : ''}><b>${esc(f.n)}</b>${hide ? `<div class="f"><button type="button" class="hid2" aria-label="Hiện công thức"><span>${fShow(f, true)}</span></button></div>` : `<div class="f">${fShow(f, true)}</div>`}<small>${fHint(f.v)}<br>${fHint(f.w)}</small>${syBox(f.sy)}</li>`;
const fDue = id => { const c = mCd(id), d = dayNum(iso()); return left(id) < 0 ? [] : STUDY.c[id].fml.filter(f => c['f:' + f.id]?.[2] <= d).sort((a, b) => fLv(id, a) - fLv(id, b)); };
const lDueRow = id => { const n = fDue(id).length; const w = isRd(id) ? 'thẻ' : 'công thức'; return n ? `<li><i class="dot"></i><span><b>Nhắc lại ${n} ${w} tới hạn</b><small>${w[0].toUpperCase() + w.slice(1)} hay quên quay lại sớm, đã nhớ thì giãn dần</small></span><em>${r5(n * .7)} phút</em>${btn('fdue', 'Bắt đầu', 'go')}</li>` : ''; };
/* Số thẻ tới hạn của mọi môn Tiến Minh, cho trang chủ. */
const stDue = () => sum(Object.values(STUDY.c).filter(c => !c.who && S.study[c.id]), c => c.les ? fDue(c.id).length : c.mem ? mDue(c.id).length : 0);
function fStart(id, L, mode, title, sid) { if (!L.length) return toast(`Không có ${isRd(id) ? 'thẻ' : 'công thức'} nào để nhắc.`); FR = { c: id, mode, ids: L.map(f => f.id), base: L.map(f => f.id), i: 0, title, sid, log: {}, first: {}, opt: {}, show: false }; mTo(`#practice/${id}/formula`); }
/* Ba lựa chọn sai lấy từ cùng chủ đề trước, thiếu thì lấy chủ đề khác. */
const fOpts = (id, f) => FR.opt[FR.i] ||= shuf([f, ...shuf(fOf(id, f.t, 1).filter(x => x !== f)), ...shuf(fOf(id, '', 1).filter(x => x.t !== f.t))].slice(0, 4)).map(x => x.id);
function lFormula() {
  const id = stC, C = STUDY.c[id], r = FR, by = i => C.fml.find(f => f.id === i);
  if (r?.c === id) {
    if (r.i >= r.ids.length) {
      const V = Object.entries(r.first), w = V.filter(x => x[1] < 2).map(x => by(x[0]));
      return `<header class="ph sh"><h1>${esc(enNow(r.title))}</h1></header><div class="scr res"><section class="glass block sc1"><strong>${V.length - w.length}<small>/${V.length}</small></strong><p>${C.rd ? 'thẻ' : 'công thức'} đúng ngay lần đầu.</p><div class="two">${r.sid || r.t ? btn('fnext', C.wr ? `Làm bài tự luận ${ico(I.go)}` : `Làm 10 câu ${ico(I.go)}`, 'pill dark', C.topics.find(t => t.n === enNow(r.title))?.id || '') : ''}${btn('fend', 'Xong', r.sid || r.t ? 'pill thin' : 'pill dark')}</div></section><div class="rv">${w.length ? `<section class="glass block"><h2>Nên xem lại</h2><ul class="fml">${w.map(f => fRow(f, false)).join('')}</ul></section>` : ''}</div></div>`;
    }
    const f = by(r.ids[r.i]), dash = `<div class="dash">${r.base.map(k => `<i class="${r.log[k] == null ? '' : r.log[k] ? 'on' : 'no'}"></i>`).join('')}</div>`, head = `<header class="ph sh"><h1>${esc(enNow(r.title))}</h1><p>Còn ${r.ids.length - r.i} ${C.rd ? 'thẻ' : 'công thức'}</p><div>${btn('fend', 'Dừng', 'pill thin')}</div></header>`;
    if (r.mode === 'pick') { const O = fOpts(id, f), a = r.log[f.id] == null ? null : r.pick; return `${head}<div class="scr qz glass block fopt">${dash}<div class="qtop"><small>${C.rd ? 'Chọn thẻ khớp với mô tả' : 'Chọn công thức cần dùng'}</small></div><h2 class="qq">${esc(f.w)}</h2><div class="opts">${O.map((o, i) => btn('fpick', `<i>${'ABCD'[i]}</i><span>${fShow(by(o))}</span>`, a ? (o === f.id ? 'ok' : o === a ? 'no' : 'dim') : '', o, a ? 'disabled' : '')).join('')}</div>${a ? `<div class="why"><p><b>${a === f.id ? 'Đúng.' : 'Chưa đúng.'}</b> ${esc(f.n)}. ${fHint(f.v)}</p></div><div class="two">${btn('fgo', r.i === r.ids.length - 1 ? 'Xem kết quả' : `Câu tiếp ${ico(I.go)}`, 'pill dark')}</div>` : ''}</div>`; }
    return `${head}<div class="scr qz glass block fc">${dash}<div class="qtop"><small>${esc(stT(C, f.t).n)}</small></div><h2 class="qq">${esc(f.n)}</h2><p class="note">${fHint(f.w)}</p>${r.show ? `<div class="fbig">${fShow(f, true)}</div><p>${fHint(f.v)}</p>${syBox(f.sy)}<div class="grade"><h3>Bạn viết được đến đâu?</h3><p class="two" tabindex="-1">${['Quên', 'Sai một chỗ', 'Đúng hết'].map((g, i) => btn('fgrade', `<i>${i + 1}</i>${g}`, 'pill thin', i)).join('')}</p></div>` : `<p>${C.rd ? 'Viết ra giấy' : 'Viết công thức ra giấy'} rồi mới lật thẻ.</p><div class="two">${btn('fflip', 'Lật thẻ', 'pill dark')}</div><p class="note">Phím cách để lật, phím 1 đến 3 để chấm.</p>`}</div>`;
  }
  const D = fDue(id), core = fOf(id), ok = core.filter(f => fLv(id, f) > 1).length;
  return `${sHead(id, `${core.filter(f => fLv(id, f) > 0).length} trên ${core.length} ${C.rd ? 'thẻ' : 'công thức'} cốt lõi đã nhớ, ${ok} nhớ được từ 2 ngày`)}<div class="scr"><section class="glass block xm"><div><h2>${D.length ? `${D.length} ${C.rd ? 'thẻ' : 'công thức'} tới hạn hôm nay` : `Hôm nay không có ${C.rd ? 'thẻ' : 'công thức'} tới hạn`}</h2><p>Lật thẻ: tự viết ${C.rd ? 'ra giấy' : 'công thức'} rồi đối chiếu.${C.wr ? '' : C.rd ? ' Chọn nhanh: đọc mô tả rồi chọn thẻ đúng.' : ' Chọn nhanh: đọc tình huống rồi chọn công thức, giống lúc làm trắc nghiệm.'}</p></div><div class="two">${D.length ? btn('fdue', `Nhắc lại ${ico(I.go)}`, 'pill dark') : ''}${C.wr ? '' : btn('fquick', 'Chọn nhanh 10 câu', `pill ${D.length ? 'thin' : 'dark'}`)}</div></section>
  <div class="fh"><div class="seg">${btn('fall', `${core.length} ${C.rd ? 'thẻ' : 'công thức'} cốt lõi`, lAll ? '' : 'on', '', `aria-pressed="${!lAll}"`)}${C.fml.length > core.length ? btn('fall', `Cả phần thêm, ${C.fml.length}`, lAll ? 'on' : '', 1, `aria-pressed="${lAll}"`) : ''}</div>${btn('lhide', `${lHide ? 'Hiện' : 'Che'} ${C.rd ? 'thẻ' : 'công thức'}`, 'pill thin', '', `aria-pressed="${lHide}"`)}</div>${C.sy ? SYNOTE(C) : ''}
  ${C.topics.map(t => `<section class="glass block"><div class="fh"><h2>${esc(t.n)}</h2>${btn('ftopic', 'Lật thẻ', 'pill thin', t.id)}</div><ul class="fml">${fOf(id, t.id, lAll).map(f => fRow(f, lHide)).join('')}</ul></section>`).join('')}</div>`;
}

/* ===== Đề thi ===== */
/* Chữ trong đề: chuỗi dùng chung, hoặc [Việt, Anh]. Bản tiếng Việt đổi dấu chấm thập phân thành dấu phẩy. */
const pVi = s => s.split(/(\$\$?[^$]+\$\$?)/).map((x, i) => x.replace(/(\d)\.(\d)/g, i % 2 ? '$1{,}$2' : '$1,$2')).join('');
const pT = x => { const s = typeof x === 'string' ? x : x[+lEn]; return lEn ? s : pVi(s); };
const pLi = x => `<li>${lMark(pT(x)).replace(/(<math(?:(?!<math)[\s\S])*?<\/math>)([.,;:]+)/g, '<span class="mnw">$1$2</span>')}</li>`;
/* Đề 12 câu: 8 câu 0,5 và 4 câu 0,25. Đề có số câu khác thì chia đều 5 điểm. */
const pPt = (i, n) => n === 12 ? (i < 8 ? .5 : .25) : 5 / n, pHit = (q, a) => a != null && (a === q.k || a === q.k2);
/* Tên tiếng Anh của chủ đề lý thuyết, cho đề ngẫu nhiên. */
const PEN = { vd: 'conductors in electrostatic equilibrium', dt: 'electric potential', tu: 'the energy of the electric field', mg: 'magnetic fields and magnetic forces', cu: 'electromagnetic induction', rl: 'RLC circuits and oscillations', kh: 'the ideal gas and the Maxwell speed distribution', nd: 'thermodynamics' };
function pMake(id, k) {
  const C = STUDY.c[id], P = C.papers.find(x => x.id === k); if (P) return { name: P.name, rid: P.rid, qs: P.qs, th: P.th, calc: P.calc };
  /* Đề ngẫu nhiên: trộn câu của các đề có sẵn, mỗi chủ đề ít nhất một câu; lý thuyết lấy từ các chủ đề của thầy. */
  const A = shuf(C.papers.flatMap(p => p.qs)), one = C.topics.map(t => A.find(q => q.t === t.id)).filter(Boolean), qs = shuf([...one, ...A.filter(q => !one.includes(q)).slice(0, 12 - one.length)]);
  const s = stx(id).es, T = shuf(C.topics.filter(t => C.ans[t.id])).sort((a, b) => (s['ly-' + a.id]?.[0] ?? -1) - (s['ly-' + b.id]?.[0] ?? -1))[0], D = C.ans[T.id];
  return { name: 'Đề ngẫu nhiên', qs, calc: shuf(C.papers.map(p => p.calc).filter(c => c.t !== T.id))[0], th: { t: T.id, q: [`Trình bày hiểu biết của bạn về chủ đề: ${enRaw(T, 'n')}.`, `State your understanding about ${PEN[T.id] || T.n}.`], f: D.f, p: [{ d: 1.5, q: D.qA, a: D.A }, { d: 1, q: D.qB, a: D.B }] } };
}
function pStart(id, k, sid) { if (isWr(id)) return wStart(id, k, sid); PX = { v: 2, c: id, id: k, ...pMake(id, k), ans: {}, g: {}, ph: 0, end: Date.now() + PAPMIN * 6e4, sid: sid || (planned(id).some(j => j.id === 'm:' + k) ? 'm:' + k : '') }; keepPx(); mTo(`#practice/${id}/papers`); stTick(); }
const pScore = () => { const n = PX.qs.length, S = (L, k) => sum(L, (x, i) => x.d * (PX.g[k + L.indexOf(x)] || 0) / 2), m = sum(PX.qs, q => pHit(q, PX.ans[PX.qs.indexOf(q)]) ? pPt(PX.qs.indexOf(q), n) : 0), y = S(PX.th.p, 'y'), b = S(PX.calc.p, 'b'); return { m, y, b, all: m + y + b }; };
const pQ = (q, i, show) => {
  const a = PX.ans[i], ok = pHit(q, a), F = q.f && STUDY.qfig[q.f];
  return `<div class="pq"><h3>${lEn ? 'Question' : 'Câu'} ${i + 1}. ${qt(pT(q.q))}<i>${n2(pPt(i, PX.qs.length))} điểm</i></h3>${F ? `<div class="qfig">${F()}</div>` : ''}<div class="opts${q.a.some(o => (typeof o === 'string' ? o : o[0]).length > 70) ? ' one' : ''}">${q.a.map((o, k) => btn('pans', `<i>${'ABCDE'[k]}</i><span>${qt(pT(o))}</span>`, show ? (k === q.k || k === q.k2 && k === a ? 'ok' : k === a ? 'no' : 'dim') : k === a ? 'sel' : '', `${i}|${k}`, show ? 'disabled' : `aria-pressed="${k === a}"`)).join('')}</div>${show ? `<div class="why"><p><b>${lEn ? (a == null ? 'Not answered.' : ok ? 'Correct.' : 'Incorrect.') : a == null ? 'Bỏ trống.' : ok ? 'Đúng.' : 'Chưa đúng.'} ${lEn ? 'Answer' : 'Đáp án'} ${'ABCDE'[q.k]}.</b> ${inline(pT(q.e))}</p>${q.s ? `<p class="note">${lEn ? `Same type as problem ${q.s} in the assignment` : `Cùng dạng bài ${q.s} trong phiếu bài tập của thầy`}.</p>` : ''}</div>` : ''}</div>`;
};
const pGr = (k, d) => `<div class="gr">${[['Chưa được', 0], ['Được một nửa', 1], ['Được hết', 2]].map(([n, v]) => btn('pgr', n, PX.g[k] === v ? 'pill dark' : 'pill thin', `${k}|${v}`, `aria-pressed="${PX.g[k] === v}"`)).join('')}<small>tối đa ${n2(d)} điểm</small></div>`;
const pPart = L => L.p.map((x, i) => `<p><b>${'abc'[i]})</b> ${inline(pT(x.q))} <span class="note">${n2(x.d)} điểm</span></p>`).join('');
function lPapers() {
  if (isWr(stC)) return wPapers();
  const id = stC, C = STUDY.c[id], s = stx(id);
  if (PX?.c !== id) {
    const row = (x, h) => { const R = s.ex.filter(r => r[0] === (x.rid || x.id) && (!x.from || r[3] >= x.from)), b = R.length ? Math.max(...R.map(r => r[1])) / 100 : 0; return `<section class="glass block xm"><div><h2>${esc(x.name)}</h2><p>${h}</p>${R.length ? `<p><b>Cao nhất ${n2(b)} điểm</b>, đã thử ${R.length} lần${b >= 3 ? ', qua mốc 3 điểm' : ''}.</p>` : ''}</div><div class="two">${btn('pstart', 'Làm đề', 'pill dark', x.id)}</div></section>`; };
    return `${sHead(id, `Đề cuối kỳ 2025.1, ${C.papers.length - 1} đề luyện và đề ngẫu nhiên`)}<div class="scr"><p class="note lead2">Các đề luyện do app soạn, khó ngang đề 2025.1: trắc nghiệm 5 điểm, bài tính 2,5 điểm, lý thuyết 2,5 điểm, ${PAPMIN} phút. Đề viết bằng tiếng Anh như đề thật, đổi sang tiếng Việt được bất cứ lúc nào, lời giải có cả hai thứ tiếng. Trong đề 2025.1, ${C.papers[0].qs.filter(q => q.s).length} trên ${C.papers[0].qs.length} câu trắc nghiệm cùng dạng với bài trong phiếu bài tập của thầy, nên các bài đó đáng làm trước.</p>${C.papers.map(p => row(p, esc(p.about))).join('')}${row({ id: 'rand', name: 'Đề ngẫu nhiên', from: C.papers[0].from }, 'Trộn câu của các đề trên, ưu tiên chủ đề lý thuyết bạn chưa chắc.')}<section class="glass block xm"><div><h2>30 câu trắc nghiệm trộn</h2><p>Chỉ luyện trắc nghiệm, 45 phút, chia đều các chủ đề. Dễ hơn đề thi, hợp để làm trước.</p></div><div class="two">${btn('xgo', 'Làm bài', 'pill thin', 'mix')}</div></section></div>`;
  }
  const P = PX, k = P.calc, y = P.th, N = P.qs.length, n = N - Object.keys(P.ans).length, H = (vi, en) => `<h2>${lEn ? en : vi}</h2>`, note = k.note ? `<p class="note">${esc(k.note)}</p>` : '';
  if (!P.ph) return `<header class="ph sh"><h1>${esc(P.name)}</h1><p>${n ? `Còn ${n} câu trắc nghiệm chưa chọn` : `Đã chọn đủ ${N} câu`}</p><div><b id="clk" class="clk" role="timer"></b>${lLenB()}${btn('pquit', 'Bỏ đề', 'pill thin')}</div></header><div class="scr pap" data-t="pap"><section class="glass block">${H('Phần I. Trắc nghiệm, 5 điểm', 'Part I (5.0 pts). Multiple choice questions')}${P.qs.map((q, i) => pQ(q, i, 0)).join('')}</section>
  <section class="glass block tx">${H('Phần II. Bài tính, 2,5 điểm', 'Part II (2.5 pts). Problem')}${note}${mdx(pT(k.q))}${pPart(k)}</section>
  <section class="glass block tx">${H('Phần III. Lý thuyết, 2,5 điểm', 'Part III (2.5 pts). Theory')}<p><b>${inline(pT(y.q))}</b></p>${pPart(y)}</section><p class="note">Phần II và III viết ra giấy. Bí quá thì vẫn viết công thức cần dùng.</p><div class="two">${btn('pend', 'Nộp bài và chấm', 'pill dark')}</div></div>`;
  const S1 = pScore();
  return `<header class="ph sh"><h1>${esc(P.name)}</h1><p>Tự chấm phần tự luận để ra điểm</p><div>${lLenB()}${btn('psave', 'Ghi điểm', 'pill dark')}</div></header><div class="scr res"><section class="glass block sc1"><strong>${n2(S1.all)}</strong><p>${S1.all >= 3 ? 'Đã qua mốc 3 điểm.' : `Còn thiếu ${n2(3 - S1.all)} điểm để tới mốc 3.`}</p><ul class="bt"><li><span>Trắc nghiệm</span><b>${n2(S1.m)}/5</b></li><li><span>Bài tính</span><b>${n2(S1.b)}/2,5</b></li><li><span>Lý thuyết</span><b>${n2(S1.y)}/2,5</b></li></ul><p class="note">Phần tự luận do bạn tự chấm. Điểm từng câu, từng ý là app tự chia, đề thật chỉ ghi điểm của cả phần.</p></section>
  <div class="pap" data-t="pap2"${lEn ? ' lang="en"' : ''}><section class="glass block tx">${H('Bài tính: ' + esc(k.n[0]), 'Problem: ' + esc(k.n[1]))}${note}${mdx(pT(k.q))}${k.p.map((x, i) => `<p><b>${'abc'[i]}) ${inline(pT(x.q))}</b></p>${mdx(pT(x.a))}${pGr('b' + i, x.d)}`).join('')}${k.s ? `<p class="note">${lEn ? `Same type as problem ${k.s} in the assignment` : `Cùng dạng bài ${k.s} trong phiếu bài tập của thầy`}.</p>` : ''}</section>
  <section class="glass block tx">${H('Lý thuyết', 'Theory')}<p>${inline(pT(y.q))}</p>${lAnsF(id, y.t, y)}${y.p.map((x, i) => `<div class="ansp"><h3>${'abc'[i]}) ${inline(pT(x.q))}</h3><ul>${x.a.map(pLi).join('')}</ul></div>${pGr('y' + i, x.d)}`).join('')}</section>
  <section class="glass block">${H('Trắc nghiệm', 'Multiple choice')}${P.qs.map((q, i) => pQ(q, i, 1)).join('')}</section></div></div>`;
}
Object.assign(VS.practice, { path: lPath, formula: lFormula, papers: lPapers });
Object.assign(AY, {
  lgo(v) {
    const [t, k] = v.split('|'), id = stC, C = STUDY.c[id]; if (k === 'r') return mTo(`#practice/${id}/path/${t}`); if (k === 'f') return AY.ftopic(t); if (k === 'p') return AY.ptopic(t);
    if (k === 't') { const L = C.fill.filter(x => x.t === t); return mTo(`#practice/${id}/fill/${(L.find(x => stx(id).es['fb:' + x.id]?.[0] !== 2) || L[0]).id}`); }
    ES = null; const L = lCalc(C, t), e = k === 'y' ? C.essays.find(e => e.id === 'ly-' + t) : L.find(e => stx(id).es[e.id]?.[0] !== 2) || L[0]; mTo(`#practice/${id}/essay/${e.id}`);
  },
  ldone(t) { stx(stC).done[`r:${t}:0`] ||= iso(); save(); AY.ftopic(t); },
  ljump(k) { const e = document.getElementById(k); if (e.tagName === 'DETAILS') e.open = true; e.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); },
  /* Mở bài học ngay tại mục lời giải đầy đủ. */
  lmore(t) { mTo(`#practice/${stC}/path/${t}`); let n = 0; const go = () => { if ($('#lpd')) AY.ljump('lpd'); else if (n++ < 40) setTimeout(go, 50); }; setTimeout(go, 50); },
  lhide() { lHide = !lHide; keep(); $('[data-a=lhide]')?.focus({ preventScroll: true }); },
  /* Nút Tiếng Anh, Tiếng Việt: xem en.js. */
  len() { enFlip(document.activeElement?.closest?.('.lenb')); },
  fall(v) { lAll = !!v; keep(); },
  ftopic(t) { const L = fOf(stC, t, lAll && stX === 'formula'); fStart(stC, L, 'card', stT(STUDY.c[stC], t).n, planned(stC).some(j => j.id === 'f:' + t) ? 'f:' + t : ''); FR.t = t; },
  fdue() { fStart(stC, fDue(stC), 'card', isRd(stC) ? 'Thẻ tới hạn' : 'Công thức tới hạn'); },
  fquick() { const id = stC; fStart(id, shuf(fOf(id, '', lAll)).sort((a, b) => fLv(id, a) - fLv(id, b)).slice(0, 10), 'pick', isRd(id) ? 'Chọn nhanh' : 'Chọn công thức'); },
  fflip() { FR.show = true; keep(); $('.grade .two')?.focus({ preventScroll: true }); },
  fgrade(g) {
    const r = FR, k = r.ids[r.i]; g = +g; r.first[k] ??= g; r.log[k] = g; mGrade(r.c, 'f:' + k, g); if (!g && r.ids.filter(x => x === k).length < 3) r.ids.splice(Math.min(r.ids.length, r.i + 4), 0, k);
    r.i++; r.show = false; if (r.i >= r.ids.length && r.sid) stx(r.c).done[r.sid] = iso(); save(); render(); $('[data-a=fflip],[data-a=fnext],[data-a=fend].pill')?.focus({ preventScroll: true });
  },
  /* Chọn nhanh dễ hơn tự viết nên không nâng mức thẻ, chỉ kéo câu sai về nhắc lại hôm nay. */
  fpick(o) { const r = FR, k = r.ids[r.i], ok = o === k; r.pick = o; r.first[k] = r.log[k] = ok ? 2 : 0; if (!ok) { mGrade(r.c, 'f:' + k, 0); save(); } keep(); $('[data-a=fgo]')?.focus({ preventScroll: true }); },
  fgo() { FR.i++; render(); $('.opts button')?.focus({ preventScroll: true }); },
  fnext(t) { FR = null; AY.ptopic(t); }, fend() { FR = null; render(true); },
  pstart(k) { pStart(stC, k); },
  pans(v) { const [i, o] = v.split('|').map(Number); PX.ans[i] = o; keepPx(); keep(); $(`[data-a=pans][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  pend(v) { const n = PX.qs.length - Object.keys(PX.ans).length; if (n && !v) return dlg(`${dh('Nộp bài?')}<p>Còn ${n} câu trắc nghiệm chưa chọn. Đề không trừ điểm câu sai thì cứ chọn đại.</p><div class="two">${btn('pend', 'Nộp bài', 'pill dark', 1)}${btn('close', 'Làm tiếp', 'pill thin')}</div>`); if ($('#dlg').open) $('#dlg').close(); PX.ph = 1; keepPx(); render(true); $('.scr')?.scrollTo(0, 0); },
  pquit() { PX = null; keepPx(); render(true); },
  pgr(v) { const [k, g] = v.split('|'); PX.g[k] = +g; keepPx(); keep(); $(`[data-a=pgr][data-v="${v}"]`)?.focus({ preventScroll: true }); },
  psave(v) {
    const miss = PX.th.p.length + PX.calc.p.length - Object.keys(PX.g).length; if (miss && !v) return dlg(`${dh('Ghi điểm?')}<p>Còn ${miss} phần tự luận chưa chấm, sẽ tính 0 điểm.</p><div class="two">${btn('psave', 'Ghi điểm', 'pill dark', 1)}${btn('close', 'Chấm tiếp', 'pill thin')}</div>`);
    if ($('#dlg').open) $('#dlg').close(); const s = stx(PX.c), u = snap(), p = pScore().all; s.ex.push([PX.rid || PX.id, Math.round(p * 100), 1000, iso()]); if (PX.sid) s.done[PX.sid] = iso(); PX = null; keepPx(); save(); render(true); toast(`Đã ghi ${n2(p)} điểm.`, u);
  },
});
addEventListener('keydown', e => {
  if (view !== 'practice' || stX !== 'formula' || !FR || FR.i >= FR.ids.length || $('#dlg').open || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (FR.mode === 'pick') { if (/^[1-4]$/.test(e.key)) $$('.opts button:not(:disabled)')[e.key - 1]?.click(); } else if (!FR.show && e.key === ' ') { e.preventDefault(); AY.fflip(); } else if (FR.show && /^[1-3]$/.test(e.key)) AY.fgrade(e.key - 1);
});
/* ===== Môn chỉ thi tự luận (wr: 1, Tín hiệu và hệ thống) =====
   Giống môn học lại từ đầu nhưng không có tab Câu hỏi. Mức thuộc bài tính theo bài tự luận và công thức.
   Đề cũ ở STUDY.papers: { id, name, min, pg trang trong tệp đề, about, qs: [[mã bài tự luận, điểm in trong đề, đề và lời giải thay thế nếu số liệu khác]] }.
   Câu trắc nghiệm trong STUDY.quiz, STUDY.exam của môn này được giữ lại nhưng không hiện, chỉ dùng để đếm mỗi chủ đề ra bao nhiêu ý. */
/* mx trong STUDY.add là ma trận đề: m là bảng hiện ở đầu Lộ trình, t là dòng ghi dưới từng chủ đề. Đề có own: 1 là app tự soạn, f là mã tệp đề gốc. */
const wPap = C => { const k = C.papers.filter(p => p.own).length; return k ? `${C.papers.length - k} đề thật, ${k} đề luyện app soạn theo mẫu` : ''; };
const wDid = id => STUDY.c[id].essays.filter(e => stx(id).es[e.id]).length;
const wLines = id => { const C = STUDY.c[id], F = fOf(id), k = F.filter(f => fLv(id, f) > 0).length; return [`Đã làm ${wDid(id)} trên ${C.essays.length} bài tự luận`, `Đã nhớ ${k} trên ${F.length} công thức`, wPap(C) || `${C.papers.length} đề cuối kỳ các năm trước`]; };
function wMastery(id, t) {
  const C = STUDY.c[id], s = stx(id), E = C.essays.filter(e => e.t === t), A = E.map(e => s.es[e.id]).filter(Boolean), ok = A.filter(g => g[0] === 2).length, F = fOf(id, t), k = F.filter(f => fLv(id, f) > 0).length, D = [...new Set(A.map(g => dayNum(g[1])))].sort((a, b) => a - b), n2 = Math.min(2, E.length), n3 = Math.min(3, E.length);
  let l = s.done[`r:${t}:0`] || A.length || k ? 1 : 0, up = l ? 'Làm được một bài tự luận' : 'Học bài rồi làm một bài tự luận';
  if (ok) { l = 2; up = ok < n2 ? `Làm được thêm ${n2 - ok} bài` : `Nhớ nốt ${F.length - k} công thức`; }
  if (ok && ok >= n2 && k === F.length) { l = 3; up = ok < n3 ? `Làm được thêm ${n3 - ok} bài` : 'Làm lại một bài vào ngày khác'; if (ok >= n3 && D.length > 1) { l = 4; up = ''; } }
  if (l > 2 && A.some(g => g[0] === 0)) { l = 2; up = 'Làm lại bài chưa làm được'; }
  const gap = D.length ? dayNum(iso()) - D.at(-1) : 0; if (l > 1 && gap >= 7) { l--; up = `${gap} ngày chưa luyện, làm lại một bài`; }
  return { l, up, n: A.length, rate: A.length ? ok / A.length : 0, all: E.length, did: A.length };
}
const wRules = () => dlg(`${dh('Cách tính mức')}<p>Môn này thi tự luận nên app tính theo bài tự luận bạn tự chấm và công thức bạn nhớ.</p><ul class="exl lvl">${['Đã học bài, hoặc mới nhớ vài công thức', 'Làm được một bài tự luận', 'Làm được 2 bài và nhớ đủ công thức của chủ đề', 'Làm được 3 bài, làm ở 2 ngày khác nhau'].map((x, i) => `<li>${levelBar(i + 1)}<span><b>${LV[i + 1]}</b><small>${x}</small></span></li>`).join('')}</ul><p>Chủ đề có ít bài hơn thì chỉ cần làm hết các bài đang có. Mức giảm khi 7 ngày không luyện. Bài tự chấm "Chưa làm được" giữ chủ đề ở mức Tạm ổn cho tới khi bạn làm lại.</p>`, 'mid');
/* Cột bên phải của Lộ trình. */
function wAside(C, done, tot) {
  const L = C.topics.map(t => [t, weight(C, t.id)]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 7), all = sum(C.topics, t => weight(C, t.id));
  return `<aside>${C.mx ? '' : `<section class="glass block"><h2>Đề hay hỏi gì</h2><ul class="goal">${L.map(([t, n]) => `<li><a class="link" href="#practice/${C.id}/path/${t.id}">${esc(t.n)}</a><b>${n} ý</b></li>`).join('')}</ul><p class="note">Đếm từ ${all} ý của ${C.papers.length} đề cuối kỳ. Mỗi câu a, b, c tính là một ý.</p></section>`}
  <section class="glass block"><h2>Cách đi</h2><p>Mỗi chặng: học bài, nhớ công thức, rồi làm bài tự luận ra giấy. Phần ghi <b>Học thêm</b> thì bỏ qua được.</p><div class="load"><i style="width:${Math.round(done / tot * 100)}%"></i></div><p class="note">Đã xong ${done} trên ${tot} bước.</p></section>${C.tip ? `<section class="glass block tx"><h2>Về bài thi</h2>${mdx(C.tip)}</section>` : ''}</aside>`;
}
function wJobs(id) {
  const C = STUDY.c[id], L = [], late = new Set(C.papers.slice(0, 3).flatMap(p => p.qs.map(q => q[0]))), M = (x, pr) => ({ id: `m:${x.id}`, k: 'm', x, min: x.min, pr, n: `Thi thử: ${x.name}` });
  C.topics.forEach(t => {
    L.push({ id: `r:${t.id}:0`, k: 'r', t, min: t.min, pr: 1, n: `Học bài: ${t.n}` }, { id: `f:${t.id}`, k: 'f', t, min: r5(5 + fOf(id, t.id).length * 1.2), pr: 1, n: `Nhớ công thức: ${t.n}` });
    /* Mỗi chủ đề hai bài đầu là chính. Bài nằm trong ba đề mới nhất để dành cho thi thử. */
    let k = 0; C.essays.filter(e => e.t === t.id).sort((a, b) => late.has(a.id) - late.has(b.id)).forEach(e => L.push({ id: `e:${e.id}`, k: 'e', t, e, min: e.min, pr: k++ < 2 && !late.has(e.id) ? 2 : 3, n: `Tự luận: ${e.n}` }));
  });
  return [...L, ...C.papers.slice(3).reverse().map(x => M(x, 4)), ...C.papers.slice(0, 3).reverse().map(x => M(x, 2))];
}
/* Đề cũ: làm ra giấy có tính giờ, nộp rồi mới thấy lời giải và tự chấm từng câu. */
const wItems = (C, P) => P.qs.map(([k, d, o]) => ({ ...C.essays.find(e => e.id === k), ...o, d: d || 10 / P.qs.length }));
const wScore = Q => sum(Q, (q, i) => q.d * (PX.g['w' + Q.indexOf(q)] || 0) / 2) / sum(Q, q => q.d) * 10;
function wStart(id, k, sid) { const P = STUDY.c[id].papers.find(x => x.id === k); PX = { v: 2, w: 1, c: id, id: k, g: {}, ph: 0, end: Date.now() + P.min * 6e4, sid: sid || (planned(id).some(j => j.id === 'm:' + k) ? 'm:' + k : '') }; keepPx(); mTo(`#practice/${id}/papers`); stTick(); }
function wPapers() {
  const id = stC, C = STUDY.c[id], s = stx(id), P = PX?.c === id && C.papers.find(x => x.id === PX.id);
  if (!P) return `${sHead(id, wPap(C) || `${C.papers.length} đề cuối kỳ, từ mới tới cũ`)}<div class="scr"><p class="note lead2">${wPap(C) ? 'Làm' : 'Đề gốc, làm'} ra giấy có tính giờ. Nộp xong mới hiện lời giải để bạn tự chấm từng câu.</p>${C.papers.map(p => { const R = s.ex.filter(r => r[0] === p.id), n = p.qs.filter(q => s.es[q[0]]).length; return `<section class="glass block xm"><div><h2>${esc(p.name)}</h2><p>${p.qs.length} câu, ${p.min} phút. ${esc(p.about)}${p.own ? '' : ` Đề gốc: ${slide(id, [p.f || 'de', p.pg])}.`}</p>${R.length ? `<p><b>Cao nhất ${n2(Math.max(...R.map(r => r[1])) / 100)} điểm</b>, đã thử ${R.length} lần.</p>` : n ? `<p>Bạn đã gặp ${n} trên ${p.qs.length} câu ở mục Tự luận.</p>` : ''}</div><div class="two">${btn('pstart', 'Làm đề', 'pill dark', p.id)}</div></section>`; }).join('')}</div>`;
  const Q = wItems(C, P), H = (q, i) => `<h2>Câu ${i + 1} <small class="note">${n2(q.d)} điểm</small></h2>`;
  if (!PX.ph) return `<header class="ph sh"><h1>${esc(P.name)}</h1><p>${P.min} phút, làm ra giấy</p><div><b id="clk" class="clk" role="timer"></b>${btn('pquit', 'Bỏ đề', 'pill thin')}</div></header><div class="scr pap" data-t="wpap">${Q.map((q, i) => `<section class="glass block tx">${H(q, i)}${mdg(q.q)}</section>`).join('')}<div class="two">${btn('wend', 'Nộp bài, xem lời giải', 'pill dark')}</div></div>`;
  const n = Object.keys(PX.g).length, S1 = wScore(Q);
  return `<header class="ph sh"><h1>${esc(P.name)}</h1><p>Đối chiếu lời giải rồi tự chấm</p><div>${btn('wsave', 'Ghi điểm', 'pill dark')}</div></header><div class="scr res"><section class="glass block sc1"><strong>${n2(S1)}</strong><p>${n < Q.length ? `Còn ${Q.length - n} câu chưa chấm.` : 'Đã chấm đủ, bấm Ghi điểm để lưu.'}</p><ul class="bt">${Q.map((q, i) => `<li><span>Câu ${i + 1}</span><b>${PX.g['w' + i] == null ? '–' : n2(q.d * PX.g['w' + i] / 2)}/${n2(q.d)}</b></li>`).join('')}</ul><p class="note">Thang 10. ${esc(P.about)}</p></section>
  <div class="pap" data-t="wpap2">${Q.map((q, i) => `<section class="glass block tx">${H(q, i)}${mdg(q.q)}<h3>Lời giải</h3>${mdg(q.a)}${pGr('w' + i, q.d)}</section>`).join('')}</div></div>`;
}
Object.assign(AY, {
  wend() { PX.ph = 1; keepPx(); render(true); $('.scr')?.scrollTo(0, 0); },
  wsave(v) {
    const id = PX.c, C = STUDY.c[id], P = C.papers.find(x => x.id === PX.id), Q = wItems(C, P), miss = Q.length - Object.keys(PX.g).length;
    if (miss && !v) return dlg(`${dh('Ghi điểm?')}<p>Còn ${miss} câu chưa chấm, sẽ tính 0 điểm.</p><div class="two">${btn('wsave', 'Ghi điểm', 'pill dark', 1)}${btn('close', 'Chấm tiếp', 'pill thin')}</div>`);
    if ($('#dlg').open) $('#dlg').close(); const s = stx(id), u = snap(), p = wScore(Q);
    Q.forEach((q, i) => { const g = PX.g['w' + i]; if (g != null) { s.es[q.id] = [g, iso()]; if (s.p['e:' + q.id]) s.done['e:' + q.id] = iso(); } });
    s.ex.push([P.id, Math.round(p * 100), 1000, iso()]); if (PX.sid) s.done[PX.sid] = iso(); PX = null; keepPx(); save(); render(true); toast(`Đã ghi ${n2(p)} điểm.`, u);
  },
});

/* ===== Môn có bài học mà vẫn giữ trắc nghiệm, tự luận, đề cũ (rd: 1) ===== */
function rAside(C, done, tot) {
  const ex = finals(C).length, L = C.topics.map(t => [t, weight(C, t.id)]).filter(x => x[1]).sort((a, b) => b[1] - a[1]).slice(0, 7);
  return `<aside><section class="glass block"><h2>${ex ? 'Đề hay hỏi gì' : C.who === 'mn' ? 'Bài làm tay ở đâu' : 'Phiếu bài tập có gì'}</h2><ul class="goal">${L.map(([t, n]) => `<li><a class="link" href="#practice/${C.id}/path/${t.id}">${esc(t.n)}</a><b>${n} ${ex ? 'câu' : 'bài'}</b></li>`).join('')}</ul><p class="note">${ex ? `Đếm câu trắc nghiệm của ${ex} đề cuối kỳ.` : C.who === 'mn' ? 'App chưa có đề cũ của môn này nên đếm theo bài tự luận trong app.' : 'App chưa có đề cũ của môn này nên đếm theo phiếu bài tập.'}</p></section>
  <section class="glass block"><h2>Cách đi</h2><p>Mỗi chặng: học bài, lật thẻ cần nhớ, làm câu hỏi${C.fill ? ', điền bảng' : ''} rồi làm bài tự luận ra giấy. Phần ghi <b>Học thêm</b> thì bỏ qua được.</p><div class="load"><i style="width:${Math.round(done / tot * 100)}%"></i></div><p class="note">Đã xong ${done} trên ${tot} bước.</p></section></aside>`;
}
