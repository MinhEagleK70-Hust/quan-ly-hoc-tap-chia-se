/* Môn học thuộc (Triết, Kinh tế chính trị): dàn ý, thẻ nhẩm và đề thử. Nội dung nằm ở STUDY.c[mã môn].mem = { q: câu hỏi, b: khối ý }.
   Kết quả lưu ở S.study[mã môn].cd = { mã thẻ: [mức 0 đến 4, ngày nhẩm gần nhất, ngày tới hạn] }, đề thử lưu ở ex. */
const STM = { plan: STT.plan, practice: [['outline', 'Dàn ý'], ['cards', 'Ôn nhớ'], ['mock', 'Đề thử']] };
const MGAP = [0, 1, 2, 4, 7], MGRD = ['Quên', 'Nhớ một phần', 'Nhớ hết'], ROM = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'], MDAY = 15, MOCKMIN = 10;
const MFORM = { 'Phân tích': 'Khái niệm, từng nội dung kèm ví dụ, rồi ý nghĩa.', 'Phân tích và vận dụng': 'Khái niệm, nội dung, rồi phần Đảng vận dụng: trước đổi mới, trong đổi mới, thành quả.', 'Giải thích vì sao': 'Khái niệm, trả lời thẳng câu hỏi, từng lý do, rồi ví dụ.', 'So sánh, quan hệ': 'Trình bày từng bên, chỗ khác nhau hoặc quan hệ, rồi ý nghĩa và ví dụ.' };
let MR = null, MK = null, mHide = false, mOpen = new Set(), mPick = [];
const isMem = id => !!STUDY.c[id]?.mem, tabsOf = (v, id) => isMem(id) ? STM[v] : isWr(id) && STLW[v] || isRd(id) && (STUDY.c[id].sims ? STLS : STUDY.c[id].fill ? STLF : STLR)[v] || (isLes(id) ? STL[v] : STUDY.c[id]?.sims && STSM[v] || STT[v]);
const mQ = (C, id) => C.mem.q.find(q => q.id === id), mB = (C, id) => C.mem.b.find(b => b.id === id), mCd = id => stx(id).cd ||= {};
const mW = C => C.mem.w || 'vấn đề', mWU = C => mW(C)[0].toUpperCase() + mW(C).slice(1), mNo = q => q.m ? `Câu ${q.m} điểm` : `Câu ${q.no}`;
/* Câu mà tài liệu mới cho yêu cầu, chưa có lời giải. */
const mGap = (C, q) => q.b.some(b => mB(C, b).w);
const mCodes = Q => Q.length && !Q[0].m ? `câu ${Q.map(q => q.no).join(', ')}` : [6, 4].map(m => [m, Q.filter(q => q.m === m).map(q => q.id.slice(2))]).filter(x => x[1].length).map(([m, L]) => `${m}đ câu ${L.join(', ')}`).join('; '), mUsed = (C, b) => C.mem.q.filter(q => q.b.includes(b)), mPts = L => sum(L, b => b.p.length);
/* Chương trong sách bắt đầu từ số khác 1 thì ghi số vào no của chủ đề. */
const mTn = (C, t) => `${mWU(C)} ${t.no || C.topics.indexOf(t) + 1}`, mHd = (q, i) => q.m ? `Câu ${i + 1}, ${q.m} điểm` : `Câu ${i + 1} (câu ${q.no} trong tài liệu)`;
/* Các khối của một vấn đề, mỗi khối một lần. */
const mOf = (C, t) => [...new Set(C.mem.q.filter(q => q.t === t).flatMap(q => q.b))].map(b => mB(C, b));
/* Mỗi khối ý là một thẻ. Mỗi câu hỏi là một thẻ khung: thấy đề thì đọc được các phần phải viết. */
const mCards = C => C.mem.cards ||= C.topics.flatMap(t => [...C.mem.b.filter(b => b.t === t.id && !b.w), ...C.mem.q.filter(q => q.t === t.id).map(q => ({ id: q.id, t: q.t, n: q.n, m: q.m, kq: 1, no: mNo(q), p: q.b.flatMap(b => mB(C, b).w ? mB(C, b).p : [[`==${mB(C, b).n}==`, '']]) }))]);
const mDue = id => { const c = mCd(id), d = dayNum(iso()); return left(id) < 0 ? [] : mCards(STUDY.c[id]).filter(k => c[k.id] && c[k.id][2] <= d).sort((a, b) => c[a.id][0] - c[b.id][0] || c[a.id][2] - c[b.id][2]); };
const mIni = s => s.split(/\s+/).map(w => (/[\p{L}\d]/u.exec(w) || [''])[0]).filter(Boolean).join('. ') + '.';
/* Một dòng dàn ý. m: '' tô đậm từ khóa, 'hide' che, 'hint' chỉ để chữ đầu, 'plain' bỏ dấu. */
const mLine = (s, m = '') => esc(s).replace(/==(.+?)==/g, (_, x) => m === 'hide' ? `<button type="button" class="hid" data-a="mmshow" aria-label="Hiện từ khóa"><span>${x}</span></button>` : m === 'hint' ? `<mark class="hint">${mIni(x)}</mark>` : m === 'plain' ? x : `<mark>${x}</mark>`);
/* Dòng không có chi tiết riêng đi chung với dòng phía trên. */
const mGroups = b => b.p.reduce((G, [k, d], i) => { if (d || !G.length) G.push({ i, k: [k], d }); else G.at(-1).k.push(k); return G; }, []);
const mPoints = (b, m) => `<ol class="pts">${mGroups(b).map(g => { const k = `${b.id}:${g.i}`, on = mOpen.has(k), L = g.k.map(x => `<span>${mLine(x, m)}</span>`).join(''); return `<li>${!g.d || m ? `<div class="pt">${L}</div>${g.d ? btn('mmopen', 'Chi tiết', 'txt', k, `aria-expanded="${on}"`) : ''}` : btn('mmopen', `<span>${L}</span>${ico(I.more)}`, 'pt', k, `aria-expanded="${on}"`)}${on ? `<div class="dt">${mdx(g.d)}</div>` : ''}</li>`; }).join('')}</ol>`;
const mBlock = (C, b, i, q) => { const o = mUsed(C, b.id).filter(x => x !== q); return `<section class="glass block mb"><header><i>${ROM[i]}</i><h2>${esc(b.n)}</h2>${mUsed(C, b.id).length > 1 ? `<span class="tag" title="Học một lần, dùng cho nhiều câu">Dùng chung ${q ? 'với ' : ''}${mCodes(o)}</span>` : ''}</header>${b.w ? '<p class="note gap">Tài liệu đã gửi chỉ nêu yêu cầu, chưa có lời giải. Tìm phần này trong giáo trình hoặc vở ghi.</p>' : ''}${mPoints(b, mHide ? 'hide' : '')}${b.note ? `<p class="note">${esc(b.note)}</p>` : ''}${b.tip && !mHide ? `<p class="tip"><b>Mẹo nhớ:</b> ${esc(b.tip)}</p>` : ''}</section>`; };
const mBadge = q => q.m ? `<i class="pt${q.m}">${q.m}đ</i>` : `<i class="pt4">${q.no}</i>`;

/* Mức thuộc của một vấn đề, tính từ mức của các thẻ. Mỗi ngày một thẻ chỉ lên được một mức. */
function mMastery(id, t) {
  const L = mCards(STUDY.c[id]).filter(k => k.t === t), c = mCd(id), n = L.length, k = b => L.filter(x => (c[x.id]?.[0] || 0) >= b).length, did = L.filter(x => c[x.id]).length;
  let l = did || stx(id).done[`r:${t}:0`] ? 1 : 0, up = 'Học dàn ý rồi nhẩm thẻ';
  if (l) up = `Cần nhớ thêm ${Math.max(1, Math.ceil(n * .6) - k(1))} thẻ`;
  if (k(1) >= n * .6) { l = 2; up = k(1) < n ? `Còn ${n - k(1)} thẻ chưa nhớ` : 'Nhẩm lại vào một ngày khác'; }
  if (k(1) === n && k(2) >= n * .8) { l = 3; up = 'Nhẩm lại khi thẻ tới hạn'; }
  if (k(3) === n) { l = 4; up = ''; }
  return { l, up, n: did, rate: n ? k(1) / n : 0, all: n, did };
}
function mJobs(id) {
  const C = STUDY.c[id], T = C.topics, L = [], R = T.map(t => ({ id: `r:${t.id}:0`, k: 'r', t, min: r5(5 + mPts(mOf(C, t.id)) * 1.2), pr: 1, n: `Học dàn ý: ${t.n}` })), P = T.map(t => ({ id: `p:${t.id}`, k: 'p', t, min: r5(mCards(C).filter(k => k.t === t.id).length * 1.5), pr: 1, n: `Nhẩm lại: ${t.n}` }));
  T.forEach((_, i) => { L.push(R[i]); if (i) L.push(P[i - 1]); }); L.push(P.at(-1));
  for (let i = 1; i < 7; i++) L.push({ id: `m:t${i}`, k: 'm', min: 20, pr: i < 4 ? 2 : 3, n: `Đề thử số ${i}` });
  return L;
}
const mDESC = { r: j => `${mOf(STUDY.c[stC], j.t.id).length} khối, ${mPts(mOf(STUDY.c[stC], j.t.id))} ý, đọc dòng chính trước rồi mới mở chi tiết`, p: () => 'Nhẩm thành tiếng rồi lật thẻ, không nhìn dàn ý', m: () => 'Một câu 6 điểm và một câu 4 điểm, nhẩm khung rồi đối chiếu' };
const mRow = id => { const n = mDue(id).length, any = Object.keys(mCd(id)).length, d = any && !n; return `<li class="${d ? 'done' : ''}"><i class="dot"></i><span><b>${n ? `Nhẩm ${Math.min(n, MDAY)} thẻ tới hạn` : 'Thẻ tới hạn'}</b><small>${n ? 'Thẻ hay quên quay lại sớm, thẻ đã nhớ giãn dần' : d ? 'Hôm nay không còn thẻ tới hạn' : 'Mở sau khi bạn nhẩm vấn đề đầu tiên'}</small></span><em>${MDAY} phút</em>${n ? btn('mix', 'Bắt đầu', 'go') : ''}</li>`; };

function mGrade(id, k, g) {
  const c = mCd(id), d = dayNum(iso()), o = c[k] || [0, 0, 0], e = stExam(id), end = e && dayNum(e.date) > d ? dayNum(e.date) - 1 : 1e6;
  const b = g === 0 ? 0 : g === 1 ? Math.max(1, o[0] - 1) : o[1] === d && o[0] ? o[0] : Math.min(4, o[0] + 1);
  c[k] = [b, d, b ? Math.max(d + 1, Math.min(end, d + (g === 1 ? 1 : MGAP[b]))) : d];
}
function mStart(id, L, title, sid) { if (!L.length) return toast('Không có thẻ nào để nhẩm.'); MR = { c: id, ids: L.map(k => k.id), base: L.map(k => k.id), i: 0, title, sid, log: {} }; MR.show = MR.hint = false; const h = `#practice/${id}/cards`; if (location.hash === h) render(true); else location.hash = h; }
const mTopic = (id, t, sid) => { const c = mCd(id); mStart(id, mCards(STUDY.c[id]).filter(k => k.t === t).sort((a, b) => (c[a.id]?.[0] || 0) - (c[b.id]?.[0] || 0)), stT(STUDY.c[id], t).n, sid); };

const mPair = C => C.mem.q[0].m ? 'Mỗi lần một câu 6 điểm và một câu 4 điểm' : 'Mỗi lần hai câu ở hai chương khác nhau';
const mHow = C => `<ol class="exl lvl how"><li><span><b>1. Học khung trước</b><small>Mở Dàn ý của một ${mW(C)}, chỉ đọc các dòng tô đậm. Thuộc tên các khối rồi mới mở chi tiết để hiểu.</small></span></li><li><span><b>2. Che rồi nói lại</b><small>Bấm Che từ khóa, đọc to từng dòng và tự điền chỗ trống. Không cần viết.</small></span></li><li><span><b>3. Nhẩm thẻ mỗi ngày</b><small>Đọc đề trên thẻ, nói hết các ý bằng lời của mình, rồi lật. Chấm thật: quên thì thẻ quay lại ngay.</small></span></li><li><span><b>4. Bốc đề thử</b><small>${mPair(C)}. Nhẩm khung trong ${MOCKMIN} phút, rồi đánh dấu ý đã nhớ.</small></span></li></ol><p>Khi viết bài: chép khung các phần ra nháp, mỗi ý một đoạn gồm câu khẳng định, giải thích và một ví dụ. Các khối dùng chung chỉ cần thuộc một lần.</p><p class="note">${C.mem.how || 'Dòng dàn ý và mẹo nhớ do app viết ngắn lại từ đề cương của lớp. Phần chi tiết là lời trong đề cương, đã sửa lỗi chính tả và vài chỗ viết nhầm. Số câu ghi theo thứ tự trong đề cương.'}</p>`;

function mOutline() {
  const id = stC, C = STUDY.c[id], q = mQ(C, seen), t = !q && stT(C, seen), bar = `${btn('mmhide', mHide ? 'Hiện từ khóa' : 'Che từ khóa', `pill thin${mHide ? ' on' : ''}`, '', `aria-pressed="${mHide}"`)}`;
  if (q || t) {
    const B = q ? q.b.map(b => mB(C, b)) : mOf(C, t.id), all = B.flatMap(b => mGroups(b).filter(g => g.d).map(g => `${b.id}:${g.i}`)), on = all.every(k => mOpen.has(k)), i = q ? C.mem.q.indexOf(q) : C.topics.indexOf(t), L = q ? C.mem.q : C.topics, nx = L[i + 1], done = t && stx(id).done[`r:${t.id}:0`];
    return `<header class="ph sh"><a class="round soft" href="#practice/${id}" aria-label="Về danh sách ${mW(C)}" title="Danh sách ${mW(C)}">${ico(I.back)}</a><h1>${q ? mNo(q) : mTn(C, t)}</h1><p>${B.length} khối, ${mPts(B)} ý</p><div>${bar}${btn('mmall', on ? 'Gập hết' : 'Mở hết chi tiết', 'pill thin', (on ? '-' : '+') + all.join(','))}</div></header>
    <div class="scr otl"><div class="oq">${q ? `<h2>${esc(q.n)}</h2><p>${mTn(C, stT(C, q.t))}: <a class="link" href="#practice/${id}/outline/${q.t}">${esc(stT(C, q.t).n)}</a>${q.k ? `. ${q.k}: ${MFORM[q.k]}` : ''}</p>` : `<h2>${esc(t.n)}</h2><p>${C.mem.q.filter(x => x.t === t.id).map(x => `<a class="link" href="#practice/${id}/outline/${x.id}">${mBadge(x)} ${esc(x.n)}</a>`).join('<br>')}</p><p class="note">${C.who ? 'Tài liệu' : 'Slide của lớp'}: ${t.read.flat().map(r => slide(id, r)).join('; ')}</p>`}</div>
    ${B.map((b, k) => mBlock(C, b, k, q || null)).join('')}
    <div class="two">${q ? btn('mmq', 'Nhẩm câu này', 'pill dark', q.id) : btn('mmdone', done ? `Nhẩm thẻ ${mW(C)} này` : 'Học xong, nhẩm thẻ', 'pill dark', t.id)}${nx ? `<a class="pill thin" href="#practice/${id}/outline/${nx.id}">${q ? 'Câu tiếp theo' : `${mWU(C)} tiếp theo`} ${ico(I.go)}</a>` : ''}</div></div>`;
  }
  const S1 = C.mem.b.map(b => [b, mUsed(C, b.id)]).filter(x => x[1].length > 1).sort((a, b) => b[1].length - a[1].length);
  return `${sHead(id, `${C.mem.q.length} câu hỏi trong ${C.topics.length} ${mW(C)}`, btn('mmhow', 'Cách ôn', 'pill thin'))}<div class="scr"><div class="vgrid">${C.topics.map((t, i) => { const m = mMastery(id, t.id); return `<section class="glass block vd"><header><i>${mTn(C, t).split(' ').pop()}</i><h2>${esc(t.n)}</h2><div>${levelBar(m.l)}<small>${LV[m.l]}</small></div></header><ul>${C.mem.q.filter(q => q.t === t.id).map(q => `<li><a href="#practice/${id}/outline/${q.id}">${mBadge(q)}<span>${esc(q.n)}${mGap(C, q) ? '<small>Chưa có lời giải trong tài liệu</small>' : ''}</span></a></li>`).join('')}</ul><a class="go" href="#practice/${id}/outline/${t.id}">Học cả ${mW(C)}, ${mPts(mOf(C, t.id))} ý</a></section>`; }).join('')}</div>
  <div class="vgrid two2"><section class="glass block"><h2>Khối dùng chung</h2><p class="note">Học một lần, dùng cho nhiều câu.</p><ul class="bt">${S1.map(([b, Q]) => `<li><span>${esc(b.n)}</span><b>${mCodes(Q)}</b></li>`).join('')}</ul></section>${C.mem.q[0].k ? `<section class="glass block"><h2>Bốn dạng câu hỏi</h2><ul class="bt fm">${Object.entries(MFORM).map(([k, d]) => `<li><span><b>${k}</b>${d}</span><b>${mCodes(C.mem.q.filter(q => q.k === k))}</b></li>`).join('')}</ul></section>` : `<section class="glass block"><h2>Ghi chú về tài liệu</h2><p class="note">${C.mem.how}</p></section>`}</div></div>`;
}
function mCardsView() {
  const id = stC, C = STUDY.c[id];
  if (MR?.c === id) {
    const r = MR, dash = `<div class="dash">${r.base.map(k => `<i class="${r.log[k] == null ? '' : r.log[k] ? 'on' : 'no'}"></i>`).join('')}</div>`;
    if (r.i >= r.ids.length) {
      const V = Object.values(r.first || {}), n = g => V.filter(x => x === g).length, w = Object.entries(r.first || {}).filter(x => x[1] < 2).map(x => mCards(C).find(k => k.id === x[0]));
      return `<header class="ph sh"><a class="round soft" href="#practice/${id}/cards" data-a="mmend" aria-label="Về trang Ôn nhớ">${ico(I.back)}</a><h1>${esc(r.title)}</h1></header><div class="scr res"><section class="glass block sc1"><strong>${n(2)}<small>/${V.length}</small></strong><p>thẻ nhớ hết ngay lần đầu${n(1) ? `, ${n(1)} thẻ nhớ một phần` : ''}${n(0) ? `, ${n(0)} thẻ quên` : ''}.</p><div class="two">${btn('mmend', 'Xong', 'pill dark')}</div></section><div class="rv">${w.length ? `<section class="glass block"><h2>Nên đọc lại</h2><ul class="jobs">${w.map(k => `<li><span><b>${esc(k.n)}</b><small>${MGRD[r.first[k.id]]}</small></span><a class="go" href="#practice/${id}/outline/${k.kq ? k.id : mUsed(C, k.id)[0].id}">Mở dàn ý</a></li>`).join('')}</ul></section>` : ''}</div></div>`;
    }
    const k = mCards(C).find(x => x.id === r.ids[r.i]), n = k.p.length, u = k.kq ? [] : mUsed(C, k.id);
    return `<header class="ph sh"><h1>${esc(r.title)}</h1><p>Còn ${r.ids.length - r.i} thẻ</p><div>${btn('mmstop', 'Dừng', 'pill thin')}</div></header><div class="scr qz glass block fc">${dash}<div class="qtop"><small>${k.kq ? `Khung ${k.no.toLowerCase()}: kể tên ${n} phần phải viết` : `${mTn(C, stT(C, k.t))}, ${n} ý. Dùng cho ${mCodes(u)}`}</small></div><h2 class="qq">${esc(k.n)}</h2>${r.show ? `${mPoints(k, '')}${k.tip ? `<p class="tip"><b>Mẹo nhớ:</b> ${esc(k.tip)}</p>` : ''}<div class="grade"><h3>Bạn nói được đến đâu?</h3><p class="two" tabindex="-1">${MGRD.map((g, i) => btn('mmg', `<i>${i + 1}</i>${g}`, 'pill thin', i)).join('')}</p></div>` : `${r.hint ? mPoints({ ...k, p: k.p.map(x => [x[0], '']) }, 'hint') : ''}<p class="note">${r.hint ? 'Chữ đầu của từng từ khóa. Nói tiếp cho trọn ý.' : `Nói thành tiếng ${n} ${k.kq ? 'phần' : 'ý'} rồi mới lật thẻ.`}</p><div class="two">${btn('mmflip', 'Lật thẻ', 'pill dark')}${r.hint ? '' : btn('mmhint', 'Gợi ý chữ đầu', 'pill thin')}</div><p class="note">Phím cách để lật, phím 1 đến 3 để chấm.</p>`}</div>`;
  }
  const c = mCd(id), D = mDue(id), all = mCards(C), ok = all.filter(k => (c[k.id]?.[0] || 0) > 1).length, tot = sum(C.topics, t => mPick.includes(t.id) ? all.filter(k => k.t === t.id).length : 0);
  return `${sHead(id, `${Object.keys(c).length} trên ${all.length} thẻ đã nhẩm, ${ok} thẻ nhớ được từ 2 ngày`, btn('mmhow', 'Cách ôn', 'pill thin'))}<div class="scr"><section class="glass block xm"><div><h2>${D.length ? `${D.length} thẻ tới hạn hôm nay` : 'Hôm nay không có thẻ tới hạn'}</h2><p>${D.length ? `Thẻ hay quên quay lại sớm, thẻ đã nhớ giãn dần 1, 2, 4 rồi 7 ngày${C.who ? '' : ', và không vượt quá hôm trước ngày thi'}.` : `Chọn ${mW(C)} bên dưới để nhẩm.`}</p></div><div class="two">${D.length ? btn('mix', `Nhẩm ${Math.min(D.length, MDAY)} thẻ ${ico(I.go)}`, 'pill dark') : ''}</div></section>
  <section class="glass block"><h2>Nhẩm theo ${mW(C)}</h2><ul class="jobs">${C.topics.map((t, i) => { const m = mMastery(id, t.id); return `<li><label class="pk"><input type="checkbox" data-mpick="${t.id}"${mPick.includes(t.id) ? ' checked' : ''} aria-label="Chọn ${mW(C)} ${i + 1}"></label><span><b>${mTn(C, t).split(' ').pop()}. ${esc(t.n)}</b><small>${m.did} trên ${m.all} thẻ đã nhẩm. ${m.up || 'Giữ mức bằng thẻ tới hạn'}.</small></span><div class="lvb w">${levelBar(m.l)}<small>${LV[m.l]}</small></div>${btn('ptopic', 'Nhẩm', 'go', t.id)}</li>`; }).join('')}</ul>${tot ? `<p class="two">${btn('mmpick', `Nhẩm trộn ${mPick.filter(x => stT(C, x)).length} ${mW(C)}, ${tot} thẻ`, 'pill dark')}</p>` : ''}</section></div>`;
}
function mMock() {
  const id = stC, C = STUDY.c[id], s = stx(id);
  if (MK?.c !== id) {
    const best = s.ex.length && Math.max(...s.ex.map(x => x[1] / x[2]));
    return `${sHead(id, `Đã thử ${s.ex.length} đề`)}<div class="scr"><section class="glass block xm"><div><h2>Bốc một đề</h2><p>${C.mem.q[0].m ? 'Một câu 6 điểm và một câu 4 điểm từ hai vấn đề khác nhau' : 'Hai câu ở hai chương khác nhau'}, ưu tiên câu bạn chưa nhớ. ${C.mem.q.some(q => mGap(C, q)) ? 'Câu chưa có lời giải thì không ra. App chưa biết cấu trúc đề thật. ' : ''}Nhẩm khung và ý chính trong ${MOCKMIN} phút, không cần viết, rồi đối chiếu với dàn ý.</p></div><div class="two">${btn('mmdraw', `Bốc đề ${ico(I.go)}`, 'pill dark')}</div></section>${s.ex.length ? `<section class="glass block"><h2>Các lần trước</h2><p class="note">Cao nhất: nhớ ${Math.round(best * 100)}% số ý.</p><ul class="bt">${s.ex.slice(-10).reverse().map(x => { const [a, b] = x[0].split('-').map(i => mQ(C, i)); return `<li><span>${sd(x[3])}: ${a ? esc(stT(C, a.t).n) : ''} và ${b ? esc(stT(C, b.t).n) : ''}</span><b>${x[1]} trên ${x[2]} ý</b></li>`; }).join('')}</ul></section>` : ''}</div>`;
  }
  const Q = [MK.a, MK.b].map(i => mQ(C, i)), tot = sum(Q, q => mPts(q.b.map(b => mB(C, b))));
  if (!MK.ph) return `<header class="ph sh"><h1>Đề thử</h1><p>Nhẩm khung và ý chính, chưa mở dàn ý</p><div><b id="clk" class="clk" role="timer"></b>${btn('mmquit', 'Bỏ đề này', 'pill thin')}</div></header><div class="scr">${Q.map((q, i) => `<section class="glass block ex2"><h3>${mHd(q, i)}</h3><h2>${esc(q.n)}</h2></section>`).join('')}<div class="two">${btn('mmcheck', 'Nhẩm xong, xem dàn ý', 'pill dark')}</div></div>`;
  return `<header class="ph sh"><h1>Đối chiếu</h1><p>Bấm vào từng ý bạn đã nói được</p><div><b class="clk">${MK.got.size}/${tot}</b>${btn('mmsave', 'Ghi kết quả', 'pill dark')}</div></header><div class="scr otl">${Q.map((q, i) => `<section class="glass block mchk"><h3>${mHd(q, i)}</h3><h2>${esc(q.n)}</h2>${q.b.map((b, n) => { const B = mB(C, b); return `<h4>${ROM[n]}. ${esc(B.n)}</h4>${B.p.map((p, k) => { const x = `${q.id}:${b}:${k}`, on = MK.got.has(x); return btn('mmtick', `<i>${on ? ico(I.ok) : ''}</i><span>${mLine(p[0])}</span>`, on ? 'on' : '', x, `aria-pressed="${on}"`); }).join('')}`; }).join('')}</section>`).join('')}<div class="two">${btn('mmsave', 'Ghi kết quả', 'pill dark')}</div></div>`;
}
Object.assign(VS.practice, { outline: mOutline, cards: mCardsView, mock: mMock });
const mTo = h => { if (location.hash === h) render(true); else location.hash = h; };
Object.assign(AY, {
  mmopen(k) { mOpen.has(k) ? mOpen.delete(k) : mOpen.add(k); keep(); $(`[data-a=mmopen][data-v="${k}"]`)?.focus({ preventScroll: true }); },
  mmall(v) { for (const k of v.slice(1).split(',')) v[0] === '+' ? mOpen.add(k) : mOpen.delete(k); keep(); },
  mmhide() { mHide = !mHide; if (mHide) mOpen.clear(); keep(); $('[data-a=mmhide]')?.focus(); },
  mmshow() { },
  mmhow() { dlg(`${dh('Cách ôn')}${mHow(STUDY.c[stC])}`, 'mid'); },
  mmdone(t) { stx(stC).done[`r:${t}:0`] ||= iso(); save(); mTopic(stC, t, `p:${t}`); },
  mmq(i) { const C = STUDY.c[stC], q = mQ(C, i), K = mCards(C); mStart(stC, [i, ...q.b].map(x => K.find(k => k.id === x)).filter(Boolean), mNo(q)); },
  mmpick() { const C = STUDY.c[stC], K = mCards(C).filter(k => mPick.includes(k.t)); mStart(stC, shuf(K), `Trộn ${mPick.filter(x => stT(C, x)).length} ${mW(C)}`); },
  mmflip() { MR.show = true; keep(); $('.grade .two')?.focus({ preventScroll: true }); }, mmhint() { MR.hint = true; keep(); $('[data-a=mmflip]')?.focus(); },
  mmg(g) {
    const r = MR, k = r.ids[r.i]; g = +g; (r.first ||= {})[k] ??= g; r.log[k] = g; mGrade(r.c, k, g); if (!g && r.ids.filter(x => x === k).length < 3) r.ids.splice(Math.min(r.ids.length, r.i + 5), 0, k);
    r.i++; r.show = r.hint = false; for (const x of [...mOpen]) if (x.startsWith(k + ':')) mOpen.delete(x); if (r.i >= r.ids.length && r.sid) stx(r.c).done[r.sid] = iso(); save(); render(); $('.scr')?.scrollTo(0, 0); $('[data-a=mmflip],[data-a=mmend].pill')?.focus({ preventScroll: true });
  },
  mmstop() { MR = null; render(true); }, mmend() { MR = null; mTo(`#practice/${stC}/cards`); },
  mmdraw(sid) {
    const id = stC, C = STUDY.c[id], c = mCd(id), w = q => Math.random() * (1 + 4 - sum(q.b, b => c[b]?.[0] || 0) / q.b.length) - (stx(id).ex.slice(-3).some(x => x[0].includes(q.id)) ? 3 : 0), P = (m, no) => C.mem.q.filter(q => q.m === m && q.t !== no && !mGap(C, q)).map(q => [w(q), q]).sort((a, b) => b[0] - a[0])[0][1], mk = C.mem.q[0].m, a = P(mk && 6), b = P(mk && 4, a.t);
    MK = { c: id, a: a.id, b: b.id, ph: 0, end: Date.now() + MOCKMIN * 6e4, got: new Set(), sid }; mTo(`#practice/${id}/mock`); stTick();
  },
  mmcheck() { MK.ph = 1; render(true); }, mmquit() { MK = null; render(true); }, mmtick(x) { MK.got.has(x) ? MK.got.delete(x) : MK.got.add(x); keep(); $(`[data-v="${x}"]`)?.focus({ preventScroll: true }); },
  mmsave() {
    const { c: id, a, b, got } = MK, C = STUDY.c[id], s = stx(id), u = snap(), Q = [a, b].map(i => mQ(C, i)), tot = sum(Q, q => mPts(q.b.map(x => mB(C, x)))); if (!got.size) return toast('Bấm vào ít nhất một ý bạn nhớ.');
    for (const q of Q) for (const x of q.b) { const n = mB(C, x).p.length, k = [...got].filter(g => g.startsWith(`${q.id}:${x}:`)).length; mGrade(id, x, k === n ? 2 : k ? 1 : 0); }
    s.ex.push([`${a}-${b}`, got.size, tot, iso()]); const j = MK.sid || planned(id).find(j => j.k === 'm' && !s.done[j.id])?.id; if (j) s.done[j] = iso(); MK = null; save(); render(true); toast(`Nhớ ${got.size} trên ${tot} ý. Khối chưa nhớ đã vào thẻ tới hạn.`, u);
  },
});
addEventListener('click', e => { const h = e.target.closest('.hid'); if (h) h.replaceWith(Object.assign(document.createElement('mark'), { textContent: h.textContent })); });
addEventListener('change', e => { const t = e.target.dataset.mpick; if (t) { mPick = e.target.checked ? [...mPick, t] : mPick.filter(x => x !== t); keep(); $(`[data-mpick="${t}"]`)?.focus({ preventScroll: true }); } });
addEventListener('keydown', e => {
  if (view !== 'practice' || stX !== 'cards' || !MR || MR.i >= MR.ids.length || $('#dlg').open || e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (!MR.show && e.key === ' ') { e.preventDefault(); AY.mmflip(); } else if (MR.show && /^[1-3]$/.test(e.key)) AY.mmg(e.key - 1);
});
