/* Trang GPA, CPA: tổng quan, dự kiến, học cải thiện, nhập điểm từng kỳ. Môn lấy từ S.plan, chính là các môn đã xếp ở trang Môn học. */
const goalSel = p => `<select data-goal="${p.id}" aria-label="Điểm dự kiến ${esc(course(p.c).name)}"><option value="">Dự kiến</option>${SCALE.map(([l]) => `<option${p.g === l ? ' selected' : ''}>${l}</option>`).join('')}</select>`;
/* Dự kiến của một kỳ: các môn chưa có điểm thật và điểm đã chọn thử. E là CPA sau kỳ đó, tính cả điểm dự kiến của các kỳ trước nó. */
function guess(t = S.now) {
  const L = S.plan.filter(p => p.t === t && !got(p) && course(p.c).cpa), G = L.filter(p => p.g), n = G.reduce((s, p) => s + course(p.c).tc, 0), x = {};
  for (const p of S.plan) if (p.g && p.t >= S.now && p.t <= t && !got(p) && course(p.c).cpa && !(PT[p.g] <= PT[x[p.c]])) x[p.c] = p.g;
  return { t, L, G, n, all: L.reduce((s, p) => s + course(p.c).tc, 0), gpa: n ? r2(G.reduce((s, p) => s + PT[p.g] * course(p.c).tc, 0) / n) : null, E: total(x) };
}
/* Môn đã học mà chưa nhập điểm, tính từ kỳ cũ nhất. */
const undone = () => S.plan.filter(p => p.t < S.now && course(p.c).cpa && !got(p)).sort((a, b) => a.t.localeCompare(b.t));
let gT = '';
/* Kỳ đang mở ở phần Nhập điểm. Địa chỉ luôn ghi rõ kỳ, để nhập xong một môn không bị nhảy sang kỳ khác. */
function pickTerm(t) {
  gT = S.terms.includes(t) ? t : S.terms.includes(gT) ? gT : undone()[0]?.t || (S.terms.includes(S.now) ? S.now : S.terms.at(-1) || '');
  if (gT && t !== gT) history.replaceState(null, '', '#gpa/grades/' + gT);
}
/* Môn nào học lại để lên A thì CPA tăng nhiều nhất. */
function better(T) {
  const best = {}; for (const p of S.plan) { const l = got(p); if (course(p.c).cpa && l in PT && !(PT[l] <= PT[best[p.c]])) best[p.c] = l; }
  return Object.entries(best).filter(([, l]) => PT[l] < 3.5).map(([c, l]) => ({ c, l, to: total({ [c]: 'A' }).cpa })).filter(x => x.to > T.cpa).sort((a, b) => b.to - a.to).slice(0, 5);
}
const VG = {
  gpa() {
    const T = total(), Q = guess(), rest = S.total - T.tc, need = rest > 0 ? (S.goal * S.total - T.sum) / rest : null, soon = Q.all ? (S.goal * (T.tc + Q.all) - T.sum) / Q.all : null, up = v => f2(Math.ceil(v * 100 - 1e-6) / 100);
    const terms = S.terms.filter(t => t <= S.now && (termStat(t).gpa != null || t < S.now && S.plan.some(p => p.t === t && course(p.c).cpa))).reverse(), last = terms.find(t => termStat(t).gpa != null), B = better(T), U0 = undone(), ex = terms.some(t => S.off[t]?.rl != null || S.off[t]?.cb != null);
    const goalT = Q => `<section class="glass tb"><header><h2>${Q.t === S.now ? 'Dự kiến kỳ này' : `Dự kiến ${termName(Q.t).toLowerCase()}`}</h2><p>${Q.G.length ? `GPA <b>${f2(Q.gpa)}</b>, CPA thành <b>${f2(Q.E.cpa)}</b>` : `${Q.L.length} môn, ${Q.all} tín chỉ`}</p></header>${Q.L.length ? `<p class="note">${Q.G.length ? `Mới tính ${Q.G.length} trên ${Q.L.length} môn đã chọn điểm.` : 'Chọn điểm bạn nghĩ sẽ đạt để xem GPA và CPA.'}</p><table><thead><tr><th>Học phần</th><th>TC</th><th>Điểm</th></tr></thead><tbody>${Q.L.map(p => `<tr><td><button type="button" data-a="co" data-v="${p.id}"><b>${esc(course(p.c).name)}</b><small>${p.c}</small></button></td><td>${course(p.c).tc}</td><td class="lt">${goalSel(p)}</td></tr>`).join('')}</tbody></table>` : `<p class="note">${S.plan.some(p => p.t === Q.t) ? 'Không có môn nào đang chờ điểm.' : 'Kỳ này chưa có môn. Xếp môn ở trang Môn học là hiện ở đây.'}</p>`}</section>`;
    const fut = S.terms.filter(t => t > S.now).map(guess).filter(q => q.L.length);
    return `<div class="page">${head('GPA, CPA', last ? `Điểm tới hết ${termName(last).toLowerCase()}.` : 'Chưa có điểm.', `<a class="pill thin" href="#gpa/grades">Nhập điểm</a>${xlBtn('gpa')}`)}<div class="gr"><aside class="glass sumr scr"><p>CPA</p><strong>${f2(T.cpa)}</strong><p class="bd">${T.cpa == null ? 'Chưa có điểm' : 'Học lực ' + band(BANDS, T.cpa).toLowerCase()}</p>
    <dl>${last ? `<div><dt>GPA kỳ gần nhất</dt><dd>${f2(termStat(last).gpa)}</dd></div>` : ''}<div><dt>Tín chỉ tích lũy</dt><dd>${T.done} / ${S.total}</dd></div><div><dt>Trình độ</dt><dd>${band(YEARS, T.done)}</dd></div><div><dt>Tín chỉ nợ</dt><dd>${T.debt}</dd></div></dl>
    <div class="what"><h2><label for="goal">Mục tiêu CPA</label></h2><input id="goal" inputmode="decimal" autocomplete="off" value="${f1(S.goal)}">${T.cpa == null || need == null ? '' : `<p>${need > 4 ? 'Không còn đủ tín chỉ để đạt mức này nếu chỉ học môn mới. Học cải thiện sẽ nâng thêm.' : need <= 0 ? 'Bạn đã chắc đạt mức này.' : `${rest} tín chỉ còn lại cần trung bình <b>${up(need)}</b>.`}</p>`}${T.cpa == null || soon == null ? '' : `<p>${soon > 4 ? 'Chưa thể đạt ngay sau kỳ này.' : soon <= 0 ? 'Sau kỳ này chắc chắn đạt.' : `Muốn đạt ngay sau kỳ này, GPA kỳ này cần từ <b>${up(soon)}</b>.`}</p>`}</div></aside>
    <div class="scr tbs">${U0.length ? `<section class="glass tb ask"><div><h2>Còn ${U0.length} môn chưa có điểm</h2><p class="note">Nhập điểm các kỳ đã học để có CPA và gợi ý học cải thiện.</p></div><a class="pill dark" href="#gpa/grades/${U0[0].t}">Nhập điểm ${ico(I.go)}</a></section>` : ''}${goalT(Q)}${fut.map(goalT).join('')}
    ${terms.length ? `<section class="glass tb"><header><h2>Các kỳ đã học</h2></header><table class="wide"><thead><tr><th>Học kỳ</th><th>GPA</th><th>CPA</th><th>TC tích lũy</th>${ex ? '<th>Rèn luyện</th><th>Cảnh báo</th>' : ''}</tr></thead><tbody>${terms.map(t => { const o = S.off[t] || {}, U = total({}, t); return `<tr><td><a href="#gpa/grades/${t}"><b>${termName(t)}</b></a></td><td><b>${f2(termStat(t).gpa)}</b></td><td>${f2(U.cpa)}</td><td>${U.done}</td>${ex ? `<td>${o.rl ?? '–'}</td><td>${o.cb == null ? '–' : o.cb ? `Mức ${o.cb}` : 'Không'}</td>` : ''}</tr>`; }).join('')}</tbody></table></section>` : ''}
    ${B.length ? `<section class="glass tb"><header><h2>Học cải thiện</h2></header><p class="note">CPA hiện tại sẽ thành bao nhiêu nếu học lại một môn và được A. Trường tính lần có điểm cao nhất.</p><table><thead><tr><th>Học phần</th><th>Đang có</th><th>CPA nếu được A</th></tr></thead><tbody>${B.map(x => `<tr><td><button type="button" data-a="info" data-v="${x.c}"><b>${esc(course(x.c).name)}</b><small>${course(x.c).tc} TC</small></button></td><td>${x.l}</td><td><b>${f2(x.to)}</b><small>+${f2(r2(x.to - T.cpa))}</small></td></tr>`).join('')}</tbody></table></section>` : ''}</div></div></div>`;
  },
  grades() {
    const t = gT, fut = t > S.now, a = S.plan.filter(p => p.t === t).sort((x, y) => course(y.c).cpa - course(x.c).cpa), s = termStat(t), Q = fut ? guess(t) : null, tcs = a.reduce((n, p) => n + course(p.c).tc, 0), left = a.filter(p => course(p.c).cpa && !got(p)).length, un = a.some(p => GR[p.id]?.opts.length > 1);
    const chip = x => { const n = S.plan.filter(p => p.t === x).length, g = x > S.now ? guess(x).gpa : termStat(x).gpa; return btn('gt', `<b>${termNo(x) === 3 ? 'Hè' : 'Kỳ ' + termNo(x)}, ${x.slice(2, 4)}–${pad((+x.slice(2, 4) + 1) % 100)}</b><span>${g != null ? f2(g) : n ? n + ' môn' : 'Trống'}</span>`, (x === t ? 'on' : '') + (x > S.now ? ' est' : ''), x, `aria-pressed="${x === t}" title="${termName(x)}"`); };
    const inp = (p, k, l) => `<input data-gd="${p.id}|${k}" inputmode="decimal" autocomplete="off" value="${f1(p[k])}" aria-label="${l} ${esc(course(p.c).name)}">`;
    const letter = p => { const c = course(p.c), G = GR[p.id], v = p.l || G?.l || ''; if (!c.cpa) return `<select data-gd="${p.id}|l" aria-label="Kết quả ${esc(c.name)}">${opt('', 'Chọn', !v)}${opt('P', 'Đạt', v === 'P')}${opt('F', 'Chưa đạt', v === 'F')}${v && !'PF'.includes(v) ? opt(v, v, true) : ''}</select>`;
      if (G?.opts.length > 1) return `<span class="pick">${G.opts.map(l => btn('pick', l, '', p.id + '|' + l, `aria-label="Chọn điểm ${l} cho ${esc(c.name)}"`)).join('')}</span>`;
      return `<select data-gd="${p.id}|l" aria-label="Điểm chữ ${esc(c.name)}">${opt('', 'Chọn', !v)}${SCALE.map(([l]) => opt(l, l, v === l)).join('')}<optgroup label="Trường hợp khác">${Object.entries(NOPT).map(([l, d]) => opt(l, `${l}, ${d}`, v === l)).join('')}</optgroup></select>`; };
    const row = p => { const c = course(p.c), again = S.plan.some(q => q.c === p.c && q.t < p.t); return `<tr><td><button type="button" data-a="co" data-v="${p.id}"><b>${esc(c.name)}</b><small>${[idText(c.id).slice(0, -2), c.cpa ? '' : c.tc || isE16() ? 'không tính CPA' : 'chưa có tín chỉ, bấm để sửa', again ? 'học lại' : ''].filter(Boolean).join(', ')}</small></button></td><td>${c.tc}</td>${fut ? `<td class="lt">${c.cpa ? goalSel(p) : ''}</td>` : `<td>${inp(p, 'qt', 'Quá trình')}</td><td>${inp(p, 'ck', 'Cuối kỳ')}</td><td>${c.cpa ? `<select data-gd="${p.id}|w" aria-label="Trọng số cuối kỳ ${esc(c.name)}">${opt('', 'Chưa rõ', !p.w)}${WEIGHTS.map(w => opt(w, f1(w), p.w === w)).join('')}</select>` : ''}</td><td class="lt">${letter(p)}</td>`}<td>${btn('drop', ico(I.x), 'mini', p.id, `aria-label="Bỏ ${esc(c.name)} khỏi kỳ này" title="Bỏ khỏi kỳ này"`)}</td></tr>`; };
    const note = fut ? 'Kỳ này chưa học, điểm chọn ở đây là dự kiến và không tính vào CPA hiện tại.' : t === S.now ? 'Môn nào có điểm rồi hãy nhập. Muốn thử điểm sắp đạt thì chọn ở <a class="link" href="#gpa">Tổng quan</a>.' : 'Chọn điểm chữ, hoặc điền quá trình, cuối kỳ và trọng số để app tự tính.';
    return `<div class="page">${head('Nhập điểm', 'Môn ở đây là các môn đã xếp ở trang Môn học.', `<a class="pill thin" href="#courses">Môn học</a>${xlBtn('gpa')}`)}<div class="scr tbs full"><nav class="gts" aria-label="Học kỳ">${S.terms.map(chip).join('')}${btn('gadd', ico(I.plus), 'new', '', 'aria-label="Thêm học kỳ" title="Thêm học kỳ"')}</nav>
    <section class="glass tb"><header><h2>${termName(t)}</h2><p>${fut ? (Q.gpa == null ? 'Chưa học' : `GPA dự kiến <b>${f2(Q.gpa)}</b>, CPA thành <b>${f2(Q.E.cpa)}</b>`) : s.gpa == null ? (t === S.now ? 'Đang học' : 'Chưa có điểm') : `GPA <b>${f2(s.gpa)}</b>, CPA <b>${f2(total({}, t).cpa)}</b>`}</p></header>${a.length ? `<p class="note">${a.length} môn, ${tcs} tín chỉ${!fut && left && left < a.length ? `, còn ${left} môn chưa có điểm` : ''}. ${note}</p>${un ? '<p class="note">Có môn ra được hai điểm chữ vì chưa rõ trọng số, GPA là tạm tính. Bấm chọn điểm đúng.</p>' : ''}
    <table class="${fut ? 'gin fu' : 'gin'}"><thead><tr><th>Học phần</th><th>TC</th>${fut ? '<th>Điểm dự kiến</th>' : '<th>Quá trình</th><th>Cuối kỳ</th><th>Trọng số CK</th><th>Điểm chữ</th>'}<th></th></tr></thead><tbody>${a.map(row).join('')}</tbody></table>` : '<p class="note">Kỳ này chưa có môn. Thêm ở đây hoặc ở trang Môn học đều được, hai trang dùng chung một danh sách.</p>'}
    <div class="two">${btn('addc', `${ico(I.plus)}Thêm môn`, a.length ? 'pill thin' : 'pill dark', t)}${t === S.terms.find(x => x > S.now) ? btn('begin', 'Bắt đầu kỳ này', 'pill thin', t) : ''}${!a.length && t !== S.now ? btn('rmterm', 'Xóa kỳ', 'pill thin', t) : ''}</div></section></div></div>`;
  },
};
/* Thêm nhiều môn vào một kỳ ngay ở phần Nhập điểm. */
let addT = '', addQ = '';
function addList() {
  const q = fold(addQ.trim()), L = [...new Set([...PROG().map(c => c[0]), ...(isE16() ? [] : Object.keys(S.extra))])].map(course).filter(c => !q || fold(c.id + ' ' + c.name).includes(q)).sort((a, b) => (state(a.id) !== 'none') - (state(b.id) !== 'none') || (a.std || 99) - (b.std || 99));
  return L.map(c => { const here = S.plan.some(p => p.c === c.id && p.t === addT), s = state(c.id); return `<li><span><b>${esc(c.name)}</b><small>${idText(c.id)}${c.tc} TC${s === 'none' ? (c.std ? `, gợi ý kỳ ${c.std}` : '') : `, ${TAG[s].toLowerCase()}`}</small></span>${here ? '<small>Đã có</small>' : btn('addc1', ico(I.plus), 'mini', c.id, `aria-label="Thêm ${esc(c.name)}"`)}</li>`; }).join('') || `<li>${q ? 'Không có môn nào khớp.' : 'Chưa có môn nào để chọn. Bấm Tự thêm môn, hoặc nhập chương trình ở trang Môn học.'}</li>`;
}
const AG2 = {
  gt(t) { history.replaceState(null, '', '#gpa/grades/' + t); keep(); $('.gts .on')?.focus({ preventScroll: true }); },
  gadd() { AC.addterm(); },
  addc(t) { addT = t; addQ = ''; dlg(`${dh('Thêm môn')}<p class="note abt">Vào ${termName(t).toLowerCase()}. Bấm dấu cộng, thêm nhiều môn liền nhau được.</p><div class="sr">${ico(I.find)}<input id="aq" type="search" placeholder="Tìm học phần" aria-label="Tìm học phần" autocomplete="off"></div><ul class="addl" id="al">${addList()}</ul><div class="two">${btn('close', 'Xong', 'pill dark')}${btn('addx', PROG().length ? 'Môn ngoài chương trình' : 'Tự thêm môn', 'pill thin')}</div>`, 'mid'); },
  addc1(id) { place(id, addT); const l = $('#al'), y = l.scrollTop; l.innerHTML = addList(); l.scrollTop = y; $('#aq').focus({ preventScroll: true }); },
  addx() { aim = addT; AC.extra(); },
};
/* Ô điểm: lưu ngay, vẽ lại sau khi con trỏ đã sang ô kế tiếp. Đang giữ chuột thì đợi thả, để cú bấm không bị mất. */
let ptr = false; const later = f => ptr ? addEventListener('pointerup', () => setTimeout(f), { once: true }) : setTimeout(f);
addEventListener('pointerdown', () => { ptr = true; }, true); for (const k of ['pointerup', 'pointercancel', 'keydown']) addEventListener(k, () => { ptr = false; }, true);
addEventListener('input', e => { if (e.target.id === 'aq') { addQ = e.target.value; $('#al').innerHTML = addList(); } });
addEventListener('change', e => {
  const d = e.target.dataset.gd; if (!d) return; const [id, k] = d.split('|'), p = S.plan.find(p => p.id === id), v = e.target.value.trim(); if (e.target.tagName === 'SELECT') ptr = false;
  if (k === 'l') setMark(p, { l: v || null }); else if (k === 'w') setMark(p, { w: +v || null }); else if (v && num(v) == null) toast('Điểm phải là số từ 0 đến 10.'); else setMark(p, { [k]: num(v) });
  save(); later(() => { const x = document.activeElement?.dataset?.gd; keep(); if (x) { const n = $(`[data-gd="${x}"]`); n?.focus({ preventScroll: true }); n?.select?.(); } });
});
