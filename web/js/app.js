let view = 'home', tab = 'today', cur = 0;
const btn = (a, label, cls = '', arg = '', extra = '') => `<button type="button" data-a="${a}" data-v="${esc(arg)}" class="${cls}" ${extra}>${label}</button>`;
const open = t => !t.done;
const TABS = { home: [['today', 'Hôm nay'], ['term', 'Kỳ này']], timetable: [['week', 'Theo tuần'], ['classes', 'Các lớp'], ['exams', 'Lịch thi']], gpa: [['gpa', 'Tổng quan'], ['grades', 'Nhập điểm']], courses: [['board', 'Xếp môn'], ['program', 'Chương trình']] };

function shell() {
  const open1 = view === 'notebook' && nbGet(nbId), sty = STT[view] && stC, T = open1 ? Object.entries(NBT) : sty ? tabsOf(view, stC) : TABS[view] || [], base = open1 ? `notebook/${nbId}` : sty ? `${view}/${stC}` : view, on = open1 ? nbTab : sty ? stX : tab;
  $('#top').innerHTML = `<a class="brand" href="#home"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 28V15a11 11 0 0 1 22 0v13M16 28V14M10.500 28V18M21.500 28V18"/></svg>Quản lý học tập</a>
  <div class="tabs glass"${T.length ? '' : ' hidden'} role="tablist" aria-label="Chế độ xem">${T.map(([k, t], i) => `<a role="tab" href="#${base}${i ? '/' + k : ''}" aria-selected="${on === k}">${t}</a>`).join('')}</div>
  <div class="tools">${btn('find', ico(I.find), 'round glass', '', 'aria-label="Tìm (Ctrl K)" title="Tìm (Ctrl K)"')}${bgBtns()}${btn('agent', `<span>Hỏi Gemini</span><b>${ico(I.go)}</b>`, 'cta', '', `aria-expanded="${AG.open}" aria-controls="agent"`)}</div>`;
  $('#rail').innerHTML = `<div>${NAV.map(([k, t, d]) => `<a href="#${k}"${view === k ? ' aria-current="page"' : ''}><span>${ico(d)}</span>${t}</a>`).join('')}</div>${btn('scenes', `<span class="thumb" data-th="${scene().id}" style="background-image:url(${SKY.small(scene(), 160)})"></span>Đổi cảnh`, 'sc')}`;
}
const scene = () => SCENES.find(s => s.id === S.scene) || SCENES[0];
const shot = (s, w) => s.nho ? (w > 480 && s.jpg) || s.nho : s.film ? `${s.film}${w > 480 ? '' : '-nho'}.jpg` : `https://images.unsplash.com/photo-${s.img}?w=${w}&q=80&auto=format&fit=crop`;
function paint() { const s = scene(); document.documentElement.dataset.mode = SKY.mode(s); document.documentElement.dataset.scene = s.id; $('#scene .shot').style.backgroundImage = `url(${shot(s, innerWidth * devicePixelRatio > 2000 ? 2880 : 2000)})`; SKY.set(s); }

/* Buổi học sắp tới, bấm mũi tên để xem buổi kế tiếp. */
const dueCards = () => { const t = dayNum(iso()); return NB.map(n => [n, n.cards.filter(c => (c.due || 0) <= t).length]).filter(x => x[1]); };
const whenDay = d => { const n = dayNum(d) - dayNum(iso()); return n === 0 ? 'Hôm nay' : n === 1 ? 'Ngày mai' : `${WD[at(d).getDay()]} ${sd(d)}`; };
function featured() {
  const U = upcoming(), none = (h, p, b) => `<div class="pic"><svg class="art olive" viewBox="0 0 200 200" aria-hidden="true"></svg></div><div class="body"><div class="hd"><h2>${h}</h2></div><p>${p}</p>${b}</div>`;
  if (!Object.keys(S.tkb).length) return none('Chưa có thời khóa biểu', 'Dán thời khóa biểu từ eHUST để thấy buổi học sắp tới, phòng và lịch thi.', btn('imp', `Nhập từ eHUST ${ico(I.go)}`, 'more'));
  if (!U.length) return none('Hai tuần tới không có buổi học', 'Có thời khóa biểu kỳ mới thì dán lại từ eHUST.', `<a class="more" href="#timetable/exams">Xem lịch thi ${ico(I.go)}</a>`);
  cur = Math.min(cur, U.length - 1); const s = U[cur], c = course(s.k.c), nb = NB.find(n => n.course === c.id), on = s.d === iso() && s.a <= hm(), u = urlOf(s.r);
  return `<div class="pic">${art(c)}<small>${c.id}</small></div><div class="body"><div class="hd"><h2>${esc(c.name)}</h2><span class="n">${pad(cur + 1)} / ${pad(U.length)}</span></div>
  <p>${on ? 'Đang diễn ra' : whenDay(s.d)}, ${s.a} đến ${s.b}<br><b>${esc(roomText(s.r))}</b>${s.note ? `<br>${s.note}` : ''}</p>
  <div class="ft">${u ? `<a class="more" href="${esc(u)}" target="_blank" rel="noopener noreferrer">Vào lớp ${ico(I.go)}</a>` : nbOn ? `<a class="more" href="#notebook${nb ? '/' + nb.id : ''}">${nb ? 'Mở notebook' : 'Tạo notebook'} ${ico(I.go)}</a>` : `<a class="more" href="#timetable">Xem lịch tuần ${ico(I.go)}</a>`}<span>${btn('step', ico(I.back), 'round soft', -1, 'aria-label="Buổi trước"')}${btn('step', ico(I.go), 'round dark', 1, 'aria-label="Buổi sau"')}</span></div></div>`;
}
function examCard() {
  const t = iso(), e = S.exams.filter(x => x.date >= t).sort((a, b) => a.date.localeCompare(b.date) || (a.kip || 9) - (b.kip || 9)), x = e[0];
  if (!x) return `<div class="hd">${ico(I.cal)}${btn('exam', ico(I.plus), 'round white', '', 'aria-label="Thêm lịch thi"')}</div><h2>Thêm lịch thi</h2><p>Nhập ngày thi để thấy còn bao nhiêu ngày ôn.</p>`;
  const n = dayNum(x.date) - dayNum(t), d = at(x.date);
  return `<div class="hd"><strong>${n || ''}</strong>${btn('exam', ico(I.plus), 'round white', '', 'aria-label="Thêm hoặc sửa lịch thi"')}</div><h2>${n ? 'ngày nữa thi' : 'Thi hôm nay'}</h2><p>${esc(course(x.c).name)}<br>${WD[d.getDay()]}, ${sd(x.date)}${x.kip ? `, kíp ${x.kip}` : ''}${x.room && !x.room.includes(', ') ? `, ${esc(cut(x.room, 24))}` : ''}</p>`;
}
const V = {
  today() {
    const d = new Date(), t = iso(), L = heldOn(t), left = L.filter(s => s.b > hm()), nx = left[0], mai = heldOn(add(t, 1)), tk = Object.keys(S.tkb).length, due = dueCards(), T = total();
    const say = nx ? `Hôm nay ${left.length < L.length ? 'còn' : 'có'} ${left.length} buổi học. ${nx.a <= hm() ? 'Đang học' : 'Sắp tới là'} ${esc(course(nx.k.c).name)}${nx.a <= hm() ? '' : ` lúc ${nx.a}`}, ${esc(roomText(nx.r))}.` : `${L.length ? 'Hôm nay đã học xong.' : 'Hôm nay không có buổi học nào.'}${mai.length ? ` Ngày mai có ${mai.length} buổi, sớm nhất ${mai[0].a}.` : ''}`;
    let wk = 0; for (let x = t; x <= add(monday(t), 6); x = add(x, 1)) wk += heldOn(x).filter(s => x > t || s.b > hm()).length;
    return `<section class="hero"><p class="over">${termName(S.now)}</p><h1>${WD[d.getDay()]},<br><em>${d.getDate()} tháng ${d.getMonth() + 1}</em></h1>
    <p class="lead">${tk ? say : 'Nhập điểm để xem GPA, CPA. Dán thời khóa biểu từ eHUST thì lịch học sẽ hiện ở đây.'}</p>
    <p class="acts">${tk ? `<a class="pill dark" href="#timetable">Thời khóa biểu ${ico(I.go)}</a>` : `<a class="pill dark" href="#gpa/grades">Nhập điểm ${ico(I.go)}</a>`}${nbOn ? `<a class="ring" href="#notebook${due.length ? `/${due[0][0].id}/cards` : ''}"><span>${ico(due.length ? I.cards : I.book)}</span>${due.length ? 'Ôn thẻ nhớ' : 'Mở Notebook'}</a>` : `<a class="ring" href="#practice"><span>${ico(I.cards)}</span>Vào luyện tập</a>`}</p></section>
    <div class="deck"><section class="feat glass" aria-label="Buổi học sắp tới">${featured()}</section>
    <section class="stats glass" aria-label="Tình hình"><div>${ico(I.cal)}<b>${wk}</b><span>Buổi còn lại tuần này</span></div>${nbOn ? `<div>${ico(I.cards)}<b>${due.reduce((s, x) => s + x[1], 0)}</b><span>Thẻ đến hạn ôn</span></div>` : `<div>${ico(I.cards)}<b>${stDue()}</b><span>Thẻ đến hạn ôn</span></div>`}<a href="#gpa">${ico(NAV[2][2])}<b>${f2(T.cpa)}</b><span>CPA hiện tại</span></a></section>
    <section class="exam" aria-label="Lịch thi">${examCard()}</section></div>`;
  },
  /* Trang To-do list: bảy ngày tới, rồi các ngày sau đó có việc hoặc lịch thi. */
  week() {
    const t = iso(), d0 = at(t), end = add(t, 6), far = [...new Set([...S.tasks.filter(open), ...S.exams].map(x => x.date).filter(d => d > end))].sort(), late = S.tasks.filter(x => open(x) && x.date < t), now = S.tasks.filter(x => open(x) && x.date === t), star = S.tasks.filter(x => open(x) && x.star), ex = S.exams.filter(x => x.date >= t).sort((a, b) => a.date.localeCompare(b.date));
    const mini = x => `<li>${btn('done', '', 'tick', x.id, `aria-label="Xong: ${esc(x.title)}"`)}${btn('task', `<b>${esc(x.title)}</b><small>${x.n ? `${esc(near(x.n, 90))}<br>` : ''}${at(x.date).getDate()}/${at(x.date).getMonth() + 1}</small>`, 'tt', x.id, 'title="Bấm để sửa"')}</li>`;
    const grp = (k, n, a) => a.length ? `<h3 class="${k}">${n}<i>${a.length}</i></h3><ul>${a.map(mini).join('')}</ul>` : '';
    const L = grp('late', 'Quá hạn', late) + grp('now', 'Hôm nay', now) + grp('star', 'Quan trọng', star) + (ex.length ? `<h3 class="ex">Lịch thi<i>${ex.length}</i></h3><ul>${ex.map(x => `<li><span><b>${esc(course(x.c).name)}</b><small>Còn ${dayNum(x.date) - dayNum(t)} ngày, thi ${sd(x.date)}${x.kip ? `, kíp ${x.kip}` : ''}</small></span></li>`).join('')}</ul>` : '');
    const row = x => { const c = x.c && course(x.c); return `<li class="${x.done ? 'done' : ''}">${btn('done', '', 'tick', x.id, `aria-label="${x.done ? 'Bỏ đánh dấu' : 'Xong'}: ${esc(x.title)}"`)}${btn('task', `<b>${esc(x.title)}</b>${c && c.name !== x.title ? `<small>${esc(c.name)}</small>` : ''}${x.n ? `<small class="nt">${esc(x.n)}</small>` : ''}`, 'tt', x.id, 'title="Bấm để sửa"')}${btn('star', ico(I.star), 'mini' + (x.star ? ' on' : ''), x.id, `aria-label="Quan trọng" aria-pressed="${!!x.star}"`)}${btn('defer', ico(I.go), 'mini', x.id, 'aria-label="Dời sang hôm sau" title="Dời sang hôm sau"')}${btn('del', ico(I.bin), 'mini', x.id, 'aria-label="Xóa"')}</li>`; };
    return `<div class="week"><aside class="glass remind"><h2>Nhắc việc</h2><div class="scr">${L || '<p>Chưa có việc nào đang chờ.</p>'}</div></aside>
    <section class="line"><header class="lh"><h1>Tháng ${d0.getMonth() + 1}, ${d0.getFullYear()}</h1><div>${btn('exam', 'Lịch thi', 'pill thin')}${btn('task', `${ico(I.plus)}Thêm kế hoạch`, 'pill dark')}</div></header><div class="scr">${[...Array.from({ length: 7 }, (_, i) => add(t, i)), ...far].map((k, i) => { const d = at(k), a = S.tasks.filter(x => x.date === k), e = S.exams.filter(x => x.date === k); return `<article${i > 6 ? ' class="far"' : ''}><header><span>${i === 0 ? 'Hôm nay' : i === 1 ? 'Ngày mai' : WD[d.getDay()]}</span><strong>${d.getDate()}${i > 6 ? `/${d.getMonth() + 1}` : ''}</strong></header><ul class="glass">${e.map(x => `<li class="isx"><span><b>Thi ${esc(course(x.c).name)}</b><small>${x.kip ? `Kíp ${x.kip}` : 'Lịch thi'}${x.room ? `, ${esc(examRoom(x))}` : ''}</small></span></li>`).join('')}${heldOn(k).map(s => `<li class="les"><time>${s.a}</time><span><b>${esc(course(s.k.c).name)}</b><small>Tới ${s.b}, ${esc(roomText(s.r))}${s.note ? `, ${s.note.toLowerCase()}` : ''}</small></span></li>`).join('')}${a.map(row).join('')}<li class="new"><form data-f="task" data-d="${k}"><div><input name="t" placeholder="Thêm tên môn hoặc tên việc" aria-label="Tên việc ngày ${d.getDate()}/${d.getMonth() + 1}" autocomplete="off" maxlength="120"><textarea name="n" rows="2" maxlength="600" placeholder="Chi tiết, có thể bỏ trống" aria-label="Chi tiết"></textarea></div><button class="mini" aria-label="Lưu việc">${ico(I.plus)}</button></form></li></ul></article>`; }).join('')}</div></section></div>`;
  },
  term() {
    const n = COURSES.reduce((s, x) => s + x.tc, 0), t = iso();
    return `<div class="term"><header><h1>${termName(S.now)}</h1><p>${COURSES.length} môn, ${n} tín chỉ</p></header><div class="scr grid">${COURSES.map(c => { const K = (S.tkb[S.now]?.cls || []).filter(k => k.c === c.id), e = S.exams.find(x => x.c === c.id && x.date >= t); return `<button type="button" class="cc glass" data-a="info" data-v="${c.id}"><div class="pic">${art(c, 1)}</div><h2>${esc(c.name)}</h2><p>${K.length ? K.flatMap(k => k.s.map(s => `${WD[s.d]} ${s.a}`)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 3).join(', ') : `${c.tc} tín chỉ`}<br>${e ? `Thi ${sd(e.date)}${e.kip ? `, kíp ${e.kip}` : ''}` : 'Chưa có lịch thi'}</p></button>`; }).join('')}
    <a class="cc next" href="#courses"><span class="round white">${ico(I.up)}</span><h2>Xếp môn kỳ sau</h2><p>Chọn môn, kiểm tra học phần trước và tổng tín chỉ.</p></a></div></div>`;
  },
};
function render(focus) {
  if (location.hash === '#home/week') history.replaceState(null, '', '#plan');
  enPre();
  const [v, t, u] = (location.hash.slice(1) || 'home').split('/'); view = NAV.some(n => n[0] === v) ? v : 'home'; tab = TABS[view] ? (TABS[view].find(x => x[0] === t) || TABS[view][0])[0] : '';
  if (view === 'notebook') { if (nbId !== (t || '')) { eye = pin = found = null; draft = ''; } nbId = t || ''; nbTab = NBT[u] ? u : 'chat'; tab = 'nb'; }
  if (view === 'plan') stC = stX = ''; const body = view === 'plan' ? V.week() : STT[view] ? stView() : ''; shell(); document.documentElement.dataset.tab = view === 'home' ? tab : 'page'; const m = $('#main'); m.dataset.view = tab || 'soon';
  if (view === 'home') m.innerHTML = V[tab]();
  else if (view === 'timetable') { m.innerHTML = Object.keys(S.tkb).length || tab === 'exams' ? VT[tab]() : empty('Thời khóa biểu', 'Chọn tệp Excel hoặc dán từ eHUST để xem lịch từng tuần, phòng học, buổi đổi lịch và lịch thi.', `${xlBtn('tkb', 'pill dark')}${btn('imp', 'Dán từ eHUST', 'pill thin')}`); }
  else if (view === 'gpa') { if (tab === 'grades') pickTerm(u); m.innerHTML = S.terms.length ? VG[tab]() : empty('GPA, CPA', 'Xếp môn vào từng kỳ, rồi nhập điểm để xem GPA, CPA.', btn('start', 'Tự xếp môn', 'pill dark')); }
  else if (view === 'courses') { m.innerHTML = S.terms.length ? VC[tab]() : empty('Môn học', 'Xếp môn vào từng kỳ. Môn đã xếp sẽ hiện ở trang GPA, CPA để nhập điểm.', btn('start', 'Tự xếp môn', 'pill dark')); const n = $('.col.now'); if (n) $('#cols').scrollLeft = n.offsetLeft - $('#cols').offsetLeft - 2; }
  else if (view === 'notebook') { m.innerHTML = nbView(); showPage(); }
  else if (STT[view]) { m.innerHTML = body; m.dataset.view = 'study'; stTick(); simMount(); }
  else if (view === 'roadmap') { m.innerHTML = roadView(t); m.dataset.view = 'road'; }
  else m.innerHTML = `<section class="soon glass"><h1>${NAV.find(n => n[0] === view)[1]}</h1><p>Phần này đang để trống.</p></section>`;
  document.title = (view === 'notebook' ? nbGet(nbId)?.name || 'Notebook' : STT[view] && stC ? STUDY.c[stC].name : view === 'practice' && WHO[t] ? `Luyện tập ${WHO[t]}` : tab ? TABS[view].find(x => x[0] === tab)[1] : NAV.find(n => n[0] === view)[1]) + ' | Quản lý học tập'; enPost(); if (focus) m.focus({ preventScroll: true });
}
const keep = () => { const y = Object.fromEntries($$('.scr').map((e, i) => [e.closest('[data-t]')?.dataset.t || i, [e.scrollTop, e.scrollLeft]])), k = $$('.scr').length; render(); $$('.scr').forEach((e, i) => { const v = y[e.closest('[data-t]')?.dataset.t || i]; if (v && k) [e.scrollTop, e.scrollLeft] = v; }); $('#main').classList.add('still'); };
const dlg = (h, cls = '') => { const d = $('#dlg'); d.className = cls; d.innerHTML = h; if (!d.open) d.showModal(); };
const task = id => S.tasks.find(x => x.id === id);
const A = { ...AC, ...AG2, ...AT, ...AN, ...AH, ...AY, ...AROAD, ...AOWN,
  step(v) { const n = upcoming().length; cur = (cur + +v + n) % n; const f = $('.feat'); f.innerHTML = featured(); f.classList.remove('swap'); void f.offsetWidth; f.classList.add('swap'); $$('.ft button', f)[+v > 0 ? 1 : 0].focus(); },
  done(id) { const x = task(id); x.done = !x.done; save(); keep(); }, star(id) { const x = task(id); x.star = !x.star; save(); keep(); },
  defer(id) { const x = task(id), o = x.date; x.date = add(o < iso() ? iso() : o, 1); save(); keep(); toast(`Đã dời sang ${at(x.date).getDate()}/${at(x.date).getMonth() + 1}.`, () => { x.date = o; save(); keep(); }); },
  del(id) { const i = S.tasks.findIndex(x => x.id === id), [x] = S.tasks.splice(i, 1); save(); keep(); toast('Đã xóa việc.', () => { S.tasks.splice(i, 0, x); save(); keep(); }); },
  /* Thêm hoặc sửa một việc: tên in đậm, chi tiết bên dưới. */
  task(id) { const x = task(id) || { title: '', date: iso() }; dlg(`${dh(id ? 'Sửa kế hoạch' : 'Thêm kế hoạch')}<form data-f="taskd" data-id="${esc(id)}"><label>Tên môn hoặc tên việc<input name="t" list="tkc" maxlength="120" value="${esc(x.title)}" autocomplete="off" required></label><datalist id="tkc">${[...new Set([...COURSES.map(c => c.name), ...S.exams.map(e => course(e.c).name)])].map(n => `<option value="${esc(n)}"></option>`).join('')}</datalist><label>Chi tiết<textarea name="n" rows="4" maxlength="600" placeholder="Ví dụ: Học chương 2; làm bài 1 đến 5; xem lại công thức">${esc(x.n || '')}</textarea></label><div class="g3 g2"><label>Ngày<input type="date" name="d" value="${x.date}" required></label></div><label class="chk"><input type="checkbox" name="s"${x.star ? ' checked' : ''}>Quan trọng</label><button class="pill dark">Lưu</button></form>`, 'mid'); if (!id) $('#dlg [name=t]').focus(); },
  close() { $('#dlg').close(); },
  mine(v) { const u = snap(); if (v) takeMine(); else localStorage.setItem(MINEKEY, MINE.at); $('#dlg').close(); if (v) { paint(); render(); toast('Đã nạp dữ liệu mới.', u); } },
  hello() { dlg(`${dh('Chào bạn')}<p>App giúp bạn ${nbOn ? 'học từ PDF của mình' : 'ôn thi'}, xem thời khóa biểu và theo dõi điểm. Bạn muốn bắt đầu từ đâu?</p><div class="start">${nbOn ? '<a href="#notebook" data-a="go" data-v="notebook"><b>Học từ PDF</b><small>Hỏi đáp có số trang, tóm tắt, câu hỏi, thẻ nhớ. Ngành nào cũng dùng được.</small></a>' : '<a href="#practice" data-a="go" data-v="practice"><b>Luyện tập</b><small>Bài học, công thức, câu hỏi và đề thử của các môn đã có trong app.</small></a>'}<a href="#gpa/grades" data-a="go" data-v="gpa/grades"><b>Tính GPA, CPA</b><small>Tự thêm môn của bạn vào từng kỳ rồi nhập điểm, hoặc lấy từ tệp Excel.</small></a><a href="#courses/program" data-a="go" data-v="courses/program"><b>Nhập chương trình đào tạo</b><small>Từ tệp Excel, Word hoặc bảng chép trên eHUST. Sau đó bạn tự xếp môn vào từng kỳ.</small></a></div><p class="note">Dữ liệu chỉ nằm trong trình duyệt này, không có máy chủ nào giữ. Muốn dùng Gemini thì mỗi người tự lấy khóa miễn phí của mình.</p><div class="two">${btn('close', 'Xem quanh trước', 'pill thin')}</div>`, 'mid'); },
  go(v) { $('#dlg').close(); location.hash = '#' + v; },
  scenes() { dlg(`<header><h2>Đổi cảnh</h2>${btn('close', ico(I.x), 'round soft', '', 'aria-label="Đóng"')}</header>${bgBox()}${[['Phong cảnh', s => !s.kind], ['Phòng ấm đêm mưa', s => s.kind === 'film'], ['Căn hộ trên cao', s => s.kind === 'city'], ['Cực quang', s => s.kind === 'aurora']].map(([t, f]) => `<h3 class="scenek">${t}</h3><div class="sceneg">${SCENES.filter(f).map(s => btn('scene', `<img src="${SKY.small(s, 480)}" data-th="${s.id}" alt=""><b>${s.name}</b>`, S.scene === s.id ? 'on' : '', s.id, `aria-pressed="${S.scene === s.id}"`)).join('')}</div>${t === 'Phòng ấm đêm mưa' ? OWN.row() : ''}`).join('')}<p class="note">Ảnh từ Unsplash: ${SCENES.filter(s => !s.film).flatMap(s => [[s.page, s.by || s.name], ...(s.two ? [s.two] : [])]).map(([p, n]) => `<a href="https://unsplash.com/photos/${p}" target="_blank" rel="noopener">${n}</a>`).join(', ')}. Phòng khách kính ghép từ hai ảnh. Phim nền từ Pixabay, phần lớn do AI vẽ: ${SCENES.filter(s => s.film && s.page).map(s => `<a href="https://pixabay.com/videos/${s.page}/" target="_blank" rel="noopener">${s.by}</a>`).join(', ')}. Nhạc từ Pixabay: ${SND.SONGS.filter(s => s.file).map(s => `<a href="https://pixabay.com/music/${s.page}/" target="_blank" rel="noopener">${s.n} (${s.by})</a>`).join(', ')}.</p>`, 'wide'); },
  bglive: v => bgLive(v), bgsky: k => bgSky(k), bgsong: k => bgSong(k), sound: v => bgSound(v),
  scene(id) { S.scene = id; BG.at = Date.now(); bgSave(); save(); paint(); shell(); A.scenes(); },
  exam() { const E = [...S.exams].sort((a, b) => a.date.localeCompare(b.date)); dlg(`<header><h2>Lịch thi</h2>${btn('close', ico(I.x), 'round soft', '', 'aria-label="Đóng"')}</header>${E.length ? `<ul class="exl">${E.map(x => `<li><span><b>${esc(course(x.c).name)}</b><small>${at(x.date).toLocaleDateString('vi-VN')}${examLine(x) ? ', ' + esc(examLine(x)) : ''}</small></span>${btn('unexam', ico(I.bin), 'mini', x.id, 'aria-label="Xóa lịch thi"')}</li>`).join('')}</ul>` : ''}<form data-f="exam"><label>Môn<input name="c" list="exc" maxlength="100" placeholder="Chọn hoặc gõ tên môn" autocomplete="off" required></label><datalist id="exc">${[...new Set([...COURSES.map(c => c.id), ...coursesOf('tm')])].map(c => `<option value="${esc(`${c} ${course(c).name}`)}"></option>`).join('')}</datalist><label>Ngày thi<input type="date" name="d" min="${iso()}" required></label><button class="pill dark">Lưu lịch thi</button></form>`); },
  unexam(id) { S.exams = S.exams.filter(x => x.id !== id); save(); keep(); A.exam(); },
  find() { const h = nbOn ? 'Tìm môn, notebook hoặc trang' : 'Tìm môn hoặc trang'; dlg(`<input id="q" type="search" placeholder="${h}" aria-label="${h}" autocomplete="off"><div id="hits"></div>`, 'find'); hits(''); $('#q').focus(); },
};
/* Môn gõ ở hộp Lịch thi: có mã thì lấy theo mã, không thì tìm theo tên trong các môn của người dùng, không thấy nữa thì tạo môn mới mã TUON1, TUON2... */
function examCourse(s) {
  s = cut(s, 100).replace(/\s+/g, ' '); if (!s) return ''; const m = s.match(/^([A-Za-z]{2,4}\d{4}[A-Za-z]{0,2})(?:[ :-]+(.+))?$/);
  if (m) { const id = norm(m[1].toUpperCase()); if (!CURM[id]) S.extra[id] ||= { name: m[2] || id, tc: 0, cpa: false }; return id; }
  if (S.extra[s.toUpperCase()]) return s.toUpperCase();
  const had = [...new Set([...COURSES.map(c => c.id), ...S.exams.map(x => x.c), ...Object.keys(S.extra)])].find(c => fold(course(c).name) === fold(s)); if (had) return had;
  let n = 1; while (S.extra['TUON' + n]) n++; S.extra['TUON' + n] = { name: s, tc: 0, cpa: false }; return 'TUON' + n;
}
function hits(q) {
  q = fold(q.trim()); const a = [...COURSES.map(c => [c.name, c.id, '#home/term']), ...(nbOn ? NB : []).map(n => [n.name, 'Notebook', '#notebook/' + n.id]), ...Object.values(STUDY.c).flatMap(c => [[enRaw(c, 'name'), c.who ? `Luyện tập, ${WHO[c.who]}` : 'Luyện tập', '#practice/' + c.id]]), ...NAV.map(n => [n[1], 'Trang', '#' + n[0]])].filter(x => fold(x[0] + ' ' + x[1]).includes(q)).slice(0, 9);
  $('#hits').innerHTML = a.map(([t, s, u]) => `<a href="${esc(u)}"><b>${esc(t)}</b><small>${esc(s)}</small></a>`).join('') || '<p>Không có gì khớp.</p>';
}
addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b) return A[b.dataset.a](b.dataset.v); if (e.target.id === 'dlg' || e.target.closest('#hits a')) $('#dlg').close(); });
addEventListener('submit', e => { e.preventDefault(); const f = e.target, d = new FormData(f); const h = FC[f.dataset.f] || FN[f.dataset.f] || FH[f.dataset.f] || FY[f.dataset.f]; if (h) return h(f, d);
  if (f.dataset.f === 'task') { const t = d.get('t').trim(); if (!t) return; const n = cut(d.get('n'), 600); S.tasks.push({ id: uid(), title: t, ...(n ? { n } : {}), date: f.dataset.d }); save(); keep(); $(`form[data-d="${f.dataset.d}"] input`).focus(); }
  if (f.dataset.f === 'taskd') { const t = d.get('t').trim(), n = cut(d.get('n'), 600), u = snap(); if (!t) return; let x = task(f.dataset.id); if (!x) S.tasks.push(x = { id: uid() }); Object.assign(x, { title: t, date: d.get('d') }); if (n) x.n = n; else delete x.n; if (d.has('s')) x.star = true; else delete x.star; $('#dlg').close(); save(); keep(); toast('Đã lưu.', u); }
  if (f.dataset.f === 'exam') { const c = examCourse(d.get('c')); if (!c) return; S.exams.push({ id: uid(), c, date: d.get('d') }); save(); $('#dlg').close(); keep(); toast('Đã lưu lịch thi.'); } });
addEventListener('input', e => { if (e.target.id === 'q') hits(e.target.value); });
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); A.find(); } if (e.target.id === 'q' && e.key === 'Enter') $('#hits a')?.click(); });
addEventListener('hashchange', () => { if ($('#dlg').open && !$('#dlg form')) $('#dlg').close(); $('#main').classList.remove('still'); render(true); });

/* Dữ liệu riêng của chủ máy, đọc từ du-lieu-cua-toi.js nằm cạnh thư mục web/. Không có tệp đó thì app chạy bình thường.
   Trình duyệt chưa có gì thì tự nạp. Đã có dữ liệu mà tệp mới hơn thì hỏi trước. */
const MINEKEY = 'e16-mine', MY = (() => { try { return window.MINE?.app === KEY ? clean(MINE.data) : null; } catch { return null; } })();
const PARTS = ['plan', 'tkb', 'exams', 'off', 'extra'], bare = !S.plan.length && !S.exams.length && !Object.keys(S.tkb).length;
function takeMine() {
  S = bare ? { ...MY, tasks: S.tasks.length ? S.tasks : MY.tasks, study: S.study, road: S.road } : { ...MY, study: S.study, road: S.road, tasks: S.tasks, scene: S.scene, goal: S.goal, max: S.max, total: S.total };
  localStorage.setItem(MINEKEY, MINE.at); save();
}
/* Người mới: có sẵn các kỳ của năm học trước, kỳ này và kỳ sau, không xếp sẵn môn nào. */
function starter() { const y = +S.now.slice(0, 4) - 1; S.terms = [1, 2, 3].map(k => `${y}${k}`); seed(); save(); }
const first = !localStorage.getItem(KEY), fill = MY && bare;
if (fill) takeMine(); else { if (!S.plan.length && !S.terms.length) starter(); if (first) save(); }
if (MY && PARTS.every(k => JSON.stringify(S[k]) === JSON.stringify(MY[k]))) localStorage.setItem(MINEKEY, MINE.at);
(window.CANH || []).forEach(SKY.add); // cảnh riêng của chủ máy, khai báo trong du-lieu-cua-toi.js nên không lên web chung
OWN.start(); // cảnh riêng đã nạp vào trình duyệt này
paint(); render(); drawAgent(); openLibrary();
if (fill) toast('Đã nạp lịch và điểm từ tệp trên máy.');
else if (MY && localStorage.getItem(MINEKEY) !== MINE.at) dlg(`${dh('Có dữ liệu mới')}<p>Tệp trên máy có lịch và điểm cập nhật ngày ${sd(MINE.at.slice(0, 10))}. Nạp vào sẽ thay điểm, môn đã xếp, thời khóa biểu và lịch thi đang có trong trình duyệt này. Việc cần làm, kết quả học và khóa Gemini giữ nguyên.</p><div class="two">${btn('mine', 'Nạp dữ liệu mới', 'pill dark', 1)}${btn('mine', 'Giữ như cũ', 'pill thin')}</div>`);
else if (first && view === 'home') A.hello();
