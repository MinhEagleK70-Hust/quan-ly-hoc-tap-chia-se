/* Trang Thời khóa biểu: đọc chữ chép từ eHUST, lịch từng tuần, danh sách lớp, lịch thi. */
/* Thứ Hai của tuần 1 theo eHUST. Trường đánh số tuần liền cả năm học: kỳ 20262 bắt đầu từ tuần 22. Năm chưa có ở đây thì app hỏi khi nhập. */
const WEEK1 = { 2026: '2026-08-31' };
const week1 = t => Object.entries(S.tkb).find(([k]) => k.slice(0, 4) === t.slice(0, 4))?.[1].w1 || WEEK1[t.slice(0, 4)];
/* Giờ bắt đầu và kết thúc của tiết 1 đến 12. */
const PER_A = ['', '06:45', '07:30', '08:25', '09:20', '10:15', '11:00', '12:30', '13:15', '14:10', '15:05', '16:00', '16:45'];
const PER_B = ['', '07:30', '08:15', '09:10', '10:05', '11:00', '11:45', '13:15', '14:00', '14:55', '15:50', '16:45', '17:30'];
const mins = s => +s.slice(0, 2) * 60 + +s.slice(3), dmy = s => s.split('-').reverse().join('-'), sd = s => `${at(s).getDate()}/${at(s).getMonth() + 1}`;
const monday = d => add(d, -((at(d).getDay() + 6) % 7));
const weekOf = (K, d) => Math.floor((dayNum(d) - dayNum(K.w1)) / 7) + 1;
const weekList = s => s.split(',').flatMap(x => { const [a, b = a] = x.split('-').map(Number); return a > 0 && b >= a && b < 60 ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : []; });
const weekText = w => { const o = []; for (const n of w) { const l = o.at(-1); if (l && l[1] === n - 1) l[1] = n; else o.push([n, n]); } return o.map(([a, b]) => a === b ? a : `${a}–${b}`).join(', '); };
const KIND = { LT: 'Lý thuyết', BT: 'Bài tập', 'LT+BT': 'Lý thuyết và bài tập', TN: 'Thí nghiệm', TH: 'Thực hành' };

/* Các buổi đổi lịch, đọc từ lời eHUST ghi. Trả về Map, buổi ghi sau thay buổi ghi trước.
   eHUST có lúc đếm tiết buổi chiều từ 1 (tiết 5 đến 6 là 16:00), có lúc đếm tiếp từ 7. S là các buổi của lớp: buổi gốc học chiều mà ghi tiết nhỏ hơn 7 thì tiết mới cũng tính theo buổi chiều. */
function moves(b, S = []) {
  const x = new Map();
  for (const m of b.matchAll(/^(?:\d+\. )?Buổi học ngày (\d\d-\d\d-\d{4}), từ (tiết )?(\S+) đến (\S+) tại (.*?)(?: ?\(Lí do: (.*)\))?$/gm)) {
    const f = dmy(m[1]), y = cut(m[6], 160), go = m[5].match(/ chuyển sang (?:ngày (\d\d-\d\d-\d{4})(?: tại)? ?)?(.*)$/), to = go?.[2] || '';
    if (!go || /^nghỉ(\s|$)/i.test(to)) { x.set(f, { f, off: 1, y }); continue; }
    const h = to.match(/^(.*?) ?từ (tiết )?(\S+) đến (\S+)$/), t = go[1] ? dmy(go[1]) : f, p = h && h[2], up = p && m[2] && +m[3] < 7 && +h[4] < 7 && S.some(s => s.d === at(f).getDay() && s.a >= '12:00') ? 6 : 0, a = h && (p ? PER_A[+h[3] + up] : h[3]), e = h && (p ? PER_B[+h[4] + up] : h[4]), ok = /^\d\d:\d\d$/.test(a) && /^\d\d:\d\d$/.test(e);
    x.set(f + t + (ok ? a : ''), { f, t, r: cut(h ? h[1] : to, 260), y, ...(ok && !(p && t === f) ? { a, b: e } : {}) }); // cùng ngày mà chỉ ghi tiết thì giữ giờ cũ
  }
  return x;
}
/* Đọc chữ chép từ trang Thời khóa biểu, mục Chi tiết. Trả về null nếu không thấy lớp nào. */
function readTkb(text) {
  const T = text.replace(/\r/g, '').split('\n').map(s => s.replace(/[\s\u00a0]+/g, ' ').trim()).filter(Boolean).join('\n');
  const H = [...T.matchAll(/^(.+)\n(\d{5,7}) ?- ?([A-Z]{2,4}\d{4}[A-Z]{0,2}) ?\(([^)\n]+)\)$/gm)]; if (!H.length) return readReg(T);
  const exams = [], cls = H.map((h, i) => {
    const b = T.slice(h.index + h[0].length, H[i + 1]?.index), c = norm(h[3]), s = [];
    for (const m of b.matchAll(/^(?:Sáng|Chiều|Tối) (T[2-7]|CN), Tuần: ?([\d, -]+)\n(?:Tiết [\d -]+\[)?(\d\d:\d\d) ?- ?(\d\d:\d\d)\]?(?:\n(?!Kỳ |Thay đổi|Lịch thi)(.+))?/gm)) s.push({ d: m[1] === 'CN' ? 0 : +m[1][1] - 1, w: weekList(m[2].replace(/ /g, '')), a: m[3], b: m[4], r: cut(m[5], 120) });
    for (const m of b.matchAll(/Mã \d+: Kíp (\d+) ngày (\d\d-\d\d-\d{4}) tại (.+)$/gm)) { const date = dmy(m[2]), e = exams.find(e => e.c === c && e.date === date && e.kip === +m[1]); if (e) { if (!e.room.split(', ').includes(m[3])) e.room += ', ' + m[3]; } else exams.push({ c, date, kip: +m[1], room: m[3] }); }
    return { k: h[2], c, n: cut(h[1], 120), f: h[4], code: cut(b.match(/^Code: (.+)$/m)?.[1], 60), v: +(b.slice(b.lastIndexOf('\nKỳ ') + 1).match(/^\d{1,2}$/m)?.[0] || 0), s, x: [...moves(b, s).values()] };
  });
  return { t: T.match(/^Kỳ\n? ?(20\d\d[123])$/m)?.[1] || '', cls, exams };
}
/* Trang Đăng ký lớp học phần. Chữ chép ra không có trạng thái của lớp, nên app nhận mọi lớp trong bảng. */
function readReg(T) {
  const cls = [];
  for (const m of T.matchAll(/^(T[2-7]|CN) \(([SCT])\)\n(?:Tiết (\d+) ?- ?(\d+)|(\d\d:\d\d) ?- ?(\d\d:\d\d))\n([\d, -]+)\n(?:(.+)\n)?(\d{5,7}) ([A-Z]{2,4}\d{4}[A-Z]{0,2}) (.+) (\S+) \([^)\n]*\)(?: ?\n?(Đã chọn|Yêu cầu hủy))?$/gm)) {
    if (m[13]) continue; const up = m[2] === 'C' ? 6 : 0, a = m[5] || PER_A[+m[3] + up], b = m[6] || PER_B[+m[4] + up]; if (!a || !b) continue;
    let k = cls.find(k => k.k === m[9]); if (!k) cls.push(k = { k: m[9], c: norm(m[10]), n: cut(m[11], 120), f: m[12], code: '', v: 0, s: [], x: [] });
    k.s.push({ d: m[1] === 'CN' ? 0 : +m[1][1] - 1, w: weekList(m[7].replace(/ /g, '')), a, b, r: cut(m[8], 120) });
  }
  return cls.length ? { t: T.match(/Đăng ký lớp kỳ (20\d\d[123])/)?.[1] || '', cls, exams: [], reg: 1 } : null;
}
/* Thay thời khóa biểu của kỳ đó. Lịch thi lấy từ eHUST lần trước cũng được thay, lịch thi tự nhập thì giữ. */
function putTkb(R, t, w1) {
  const old = S.tkb[t]?.cls || [], has = c => R.cls.some(k => k.c === c);
  S.plan = S.plan.filter(p => p.t !== t || got(p) || has(p.c) || !old.some(k => k.c === p.c)); // môn đã đổi sang lớp khác hoặc đã hủy
  S.tkb[t] = { w1, at: iso(), ...(R.reg ? { reg: 1 } : {}), cls: R.cls };
  for (const k of R.cls) if (!CURM[k.c]) S.extra[k.c] ||= { tc: 0, name: k.n };
  if (!S.terms.length) { S.now = t; seed(); }
  if (t >= S.now) for (const k of R.cls) if (!S.plan.some(p => p.c === k.c && p.t === t)) S.plan.push({ id: uid(), c: k.c, t });
  if (R.exams) putExams(R.exams, t); // null: tệp Excel không có lịch thi, giữ lịch thi cũ
  tkMon = null;
}
function putExams(E, t) {
  const mine = E.map(({ n, ...e }) => { if (n && !CURM[e.c]) S.extra[e.c] ||= { tc: 0, name: n }; return { id: S.exams.find(x => x.c === e.c && x.date === e.date)?.id || uid(), ...e, room: cut(e.room, 200), e: t }; });
  S.exams = [...S.exams.filter(x => x.e !== t && !mine.some(m => m.id === x.id)), ...mine];
}
/* Các buổi của một ngày, đã tính tuần học, buổi nghỉ, buổi dời và buổi bù. gone: buổi không diễn ra. */
function sess(d) {
  const out = [], wd = at(d).getDay();
  for (const [t, K] of Object.entries(S.tkb)) { const w = weekOf(K, d); for (const k of K.cls) {
    const day = k.s.filter(s => s.d === wd && s.w.includes(w));
    for (const s of day) {
      const m = k.x.filter(x => x.f === d), x = m.at(-1), o = { k, t, a: s.a, b: s.b, r: s.r };
      out.push(!x ? o : x.off ? { ...o, gone: 'Nghỉ', why: x.y } : x.t === d ? { ...o, r: x.r || s.r, ...(x.a ? { a: x.a, b: x.b } : {}), note: 'Đổi cách học', why: x.y } : { ...o, gone: `Dời sang ${sd(x.t)}`, why: x.y });
    }
    for (const x of k.x) if (!x.off && x.t === d && x.f !== d && x.a) out.push({ k, t, a: x.a, b: x.b, r: x.r, note: `Bù ngày ${sd(x.f)}`, why: x.y });
  } }
  return out.sort((a, b) => a.a.localeCompare(b.a));
}
const heldOn = d => sess(d).filter(s => !s.gone), hm = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };
const upcoming = (n = 8) => { const t = iso(), o = []; for (let i = 0; i < 14 && o.length < n; i++) { const d = add(t, i); o.push(...heldOn(d).filter(s => i || s.b > hm()).map(s => ({ ...s, d }))); } return o.slice(0, n); };
const urlOf = r => r.match(/https:\/\/[^\s"'<>]+/)?.[0], roomText = r => cut(r.replace(/https?:\/\/\S+/g, '').replace(/\s+/g, ' '), 60) || (urlOf(r) ? 'Online' : 'Chưa có phòng');
const examRoom = x => !x.room ? '' : x.room.includes(', ') ? `một trong các phòng ${x.room}` : x.room;
const examLine = x => [x.kip ? `kíp ${x.kip}` : '', examRoom(x)].filter(Boolean).join(', ');

let tkMon = null; // thứ Hai của tuần đang xem
const thead = (h, sub, more = '') => `<header class="ph"><h1>${h}</h1><p>${sub}</p><div>${more}${xlBtn('tkb')}${btn('imp', 'Nhập từ eHUST', 'pill thin')}</div></header>`;
const VT = {
  week() {
    const t = iso(), m = tkMon || monday(t), all = Array.from({ length: 7 }, (_, i) => { const d = add(m, i); return { d, L: sess(d), E: S.exams.filter(x => x.date === d) }; }), D = all[6].L.length || all[6].E.length ? all : all.slice(0, 6);
    const lo = Math.min(405, ...D.flatMap(x => x.L.map(s => mins(s.a)))), hi = Math.max(1050, ...D.flatMap(x => x.L.map(s => mins(s.b)))), pc = x => ((x - lo) / (hi - lo) * 100).toFixed(3) + '%';
    const K = Object.entries(S.tkb).filter(([, K]) => K.w1 <= add(m, 6)).sort((a, b) => b[1].w1.localeCompare(a[1].w1))[0], n = D.reduce((s, x) => s + x.L.filter(l => !l.gone).length, 0), left = D.reduce((s, x) => s + x.L.filter(l => !l.gone && (x.d > t || (x.d === t && l.b > hm()))).length, 0);
    const nowAt = mins(hm()), hours = []; for (let h = Math.ceil(lo / 60); h * 60 <= hi; h++) hours.push(h);
    /* Buổi trùng giờ nhau được chia cột. */
    const lanes = L => { const end = []; const a = L.map(s => { let i = end.findIndex(e => e <= s.a); if (i < 0) i = end.length; end[i] = s.b; return [s, i]; }); return a.map(([s, i]) => { const clash = a.filter(([o]) => o !== s && o.a < s.b && s.a < o.b), w = clash.length ? Math.max(i, ...clash.map(x => x[1])) + 1 : 1; return [s, clash.length ? i : 0, w]; }); };
    const box = d => ([s, i, w]) => `<button type="button" data-a="cls" data-v="${s.t}|${s.k.k}|${d}" class="ev ${course(s.k.c).tone}${s.gone ? ' gone' : ''}${mins(s.b) - mins(s.a) < 80 ? ' sm' : ''}" style="top:${pc(mins(s.a))};height:calc(${((mins(s.b) - mins(s.a)) / (hi - lo) * 100).toFixed(3)}% - 3px);left:${i / w * 100}%;width:calc(${100 / w}% - 4px)"><b>${esc(course(s.k.c).name)}</b><span>${s.gone || (mins(s.b) - mins(s.a) < 80 ? `${s.a}, ${esc(roomText(s.r))}` : `${s.a}–${s.b}`)}</span>${s.gone || mins(s.b) - mins(s.a) < 80 ? '' : `<span>${esc(roomText(s.r))}</span>`}${s.note ? `<i>${s.note}</i>` : ''}</button>`;
    return `<div class="page">${thead(K && weekOf(K[1], m) < 54 ? `Tuần ${weekOf(K[1], m)}` : `Tuần ${sd(m)}`, `${sd(m)} tới ${sd(add(m, 6))}. ${n ? `${n} buổi học${m === monday(t) ? left ? `, còn ${left} buổi` : ', đã học xong' : ''}` : 'Không có buổi học nào'}.`, `${btn('tkgo', ico(I.back), 'round soft', -7, 'aria-label="Tuần trước"')}${m === monday(t) ? '' : btn('tkgo', 'Tuần này', 'pill thin', 0)}${btn('tkgo', ico(I.go), 'round soft', 7, 'aria-label="Tuần sau"')}`)}
    <div class="glass tk scr"><div class="tkg" style="--n:${D.length};--h:${hi - lo}"><div class="tkh"><span></span>${D.map(x => `<div class="${x.d === t ? 'on' : ''}"><span>${WD[at(x.d).getDay()]}</span><b>${at(x.d).getDate()}</b>${x.E.map(e => `<a href="#timetable/exams">Thi ${esc(course(e.c).name)}${e.kip ? `, kíp ${e.kip}` : ''}</a>`).join('')}</div>`).join('')}</div>
    <div class="tkb"><div class="hrs">${hours.map(h => `<span style="top:${pc(h * 60)}">${h}:00</span>`).join('')}</div>${D.map(x => `<div class="day${x.d === t ? ' on' : ''}">${hours.map(h => `<hr style="top:${pc(h * 60)}">`).join('')}${lanes(x.L).map(box(x.d)).join('')}${x.d === t && nowAt > lo && nowAt < hi ? `<em style="top:${pc(nowAt)}"></em>` : ''}</div>`).join('')}</div></div></div></div>`;
  },
  classes() {
    return `<div class="page">${thead('Các lớp', 'Bấm vào một lớp để xem các buổi đổi lịch.')}<div class="scr tbs full">${Object.entries(S.tkb).sort((a, b) => (b[0] === S.now) - (a[0] === S.now) || b[0].localeCompare(a[0])).map(([t, K]) => `<section class="glass tb"><header><h2>${termName(t)}</h2><p>${K.reg ? `Theo trang đăng ký lớp ngày ${sd(K.at)}, có thể còn đổi` : `Cập nhật ngày ${sd(K.at)}`}</p></header><table class="cls"><thead><tr><th>Lớp</th><th>Lịch học</th><th>Phòng</th><th>Code</th><th>Vắng</th></tr></thead><tbody>${[...K.cls].sort((a, b) => ((a.s[0]?.d + 6) % 7 - (b.s[0]?.d + 6) % 7) || (a.s[0]?.a || '').localeCompare(b.s[0]?.a || '')).map(k => `<tr><td><button type="button" data-a="cls" data-v="${t}|${k.k}"><b>${esc(course(k.c).name)}</b><small>${KIND[k.f] || esc(k.f)}</small></button></td><td>${k.s.map(s => `${WD[s.d]}, ${s.a}–${s.b}<small>tuần ${weekText(s.w)}</small>`).join('')}</td><td>${esc([...new Set(k.s.map(s => roomText(s.r)))].join(', '))}</td><td>${esc(k.code.replace(/^TEAMS code: /i, ''))}</td><td>${k.v || ''}</td></tr>`).join('')}</tbody></table></section>`).join('')}</div></div>`;
  },
  exams() {
    const t = iso(), L = [...S.exams].filter(x => x.date >= t).sort((a, b) => a.date.localeCompare(b.date) || (a.kip || 9) - (b.kip || 9)), no = COURSES.filter(c => c.cpa && !S.exams.some(x => x.c === c.id)), by = [...new Set(L.map(x => x.date))], many = L.some(x => x.room?.includes(', '));
    return `<div class="page">${thead('Lịch thi', L.length ? `${L.length} bài thi, bài đầu còn ${dayNum(L[0].date) - dayNum(t)} ngày.` : 'Chưa có lịch thi nào sắp tới.', btn('exam', 'Thêm hoặc xóa', 'pill thin'))}<div class="scr full exs">${by.map(d => `<article><header><strong>${at(d).getDate()}</strong><span>${WD[at(d).getDay()]}<br>tháng ${at(d).getMonth() + 1}</span></header><ul class="glass">${L.filter(x => x.date === d).map(x => `<li><span><b>${esc(course(x.c).name)}</b><small>${esc([x.kip ? `Kíp ${x.kip}` : '', examRoom(x)].filter(Boolean).join(', ')) || 'Chưa có kíp và phòng'}</small></span></li>`).join('')}</ul><p><b>${dayNum(d) - dayNum(t) || 'Hôm nay'}</b>${dayNum(d) - dayNum(t) ? ' ngày nữa' : ''}</p></article>`).join('')}${many ? '<p class="note">Có môn eHUST liệt kê nhiều phòng cho cả lớp. Trước ngày thi, hãy xem danh sách phòng thi để biết phòng của bạn.</p>' : ''}${no.length ? `<p class="note">Chưa thấy lịch thi của: ${no.map(c => esc(c.name)).join(', ')}.</p>` : ''}</div></div>`;
  },
};
const AT = {
  tkgo(v) { tkMon = +v ? add(tkMon || monday(iso()), +v) : null; if (tkMon === monday(iso())) tkMon = null; keep(); },
  cls(v) {
    const [t, id, d] = v.split('|'), K = S.tkb[t], k = K.cls.find(k => k.k === id), c = course(k.c), s = d && sess(d).find(s => s.k === k), r = s ? s.r : k.s[0]?.r || '', u = urlOf(r), nb = nbOn && NB.find(n => n.course === k.c), ex = S.exams.filter(x => x.c === k.c && x.date >= iso());
    dlg(`${dh(esc(c.name))}<div class="abt"><p>${KIND[k.f] || esc(k.f)}, ${/^0/.test(k.k) ? '' : `lớp ${k.k}, `}${idText(k.c).slice(0, -2) || 'chưa có mã học phần'}.${k.v ? ` eHUST ghi vắng ${k.v} buổi.` : ''}</p>${s ? `<p><b>${WD[at(d).getDay()]} ${sd(d)}: ${s.gone || `${s.a} đến ${s.b}, ${esc(roomText(s.r))}`}</b>${s.note ? `. ${s.note}` : ''}${s.why ? `. Lý do: ${esc(s.why)}` : ''}</p>` : ''}${k.s.map(s => `<p>${WD[s.d]}, ${s.a} đến ${s.b}, ${esc(roomText(s.r))}, tuần ${weekText(s.w)}.</p>`).join('')}${k.code ? `<p>Code: <b>${esc(k.code)}</b></p>` : ''}${ex.map(x => `<p>Thi ngày ${sd(x.date)}${examLine(x) ? ', ' + esc(examLine(x)) : ''}.</p>`).join('')}</div>
    ${k.x.length ? `<h3 class="sub">Buổi đổi lịch</h3><ul class="exl">${[...k.x].sort((a, b) => b.f.localeCompare(a.f)).map(x => `<li><span><b>${sd(x.f)}: ${x.off ? 'nghỉ' : x.t === x.f ? 'đổi cách học' : `dời sang ${sd(x.t)}${x.a ? `, ${x.a} đến ${x.b}` : ''}`}</b><small>${esc([x.r ? roomText(x.r) : '', x.y].filter(Boolean).join('. '))}</small></span></li>`).join('')}</ul>` : ''}
    <div class="two">${u ? `<a class="pill dark" href="${esc(u)}" target="_blank" rel="noopener noreferrer">Mở ${esc(u.split('/')[2])}</a>` : ''}${nb ? `<a class="pill ${u ? 'thin' : 'dark'}" href="#notebook/${nb.id}" data-a="go" data-v="notebook/${nb.id}">Mở notebook</a>` : nbOn ? btn('go', 'Tạo notebook', 'pill thin', 'notebook') : u ? '' : btn('close', 'Đóng', 'pill thin')}</div>`, 'mid');
  },
};
/* Chỉ nhận đúng các trường của app khi khôi phục từ tệp. */
function cleanTkb(o) {
  const out = {}, D = x => /^\d{4}-\d\d-\d\d$/.test(x), H = x => /^\d\d:\d\d$/.test(x), s = (x, n) => cut(typeof x === 'string' ? x : '', n);
  for (const [t, K] of Object.entries(o || {})) if (/^\d{4}[123]$/.test(t) && D(K?.w1) && Array.isArray(K.cls)) out[t] = { w1: K.w1, at: D(K.at) ? K.at : iso(), ...(K.reg ? { reg: 1 } : {}), cls: K.cls.filter(k => /^\d{5,7}$/.test(k.k) && /^[A-Z0-9]{3,12}$/.test(k.c)).map(k => ({ k: k.k, c: k.c, n: s(k.n, 120), f: s(k.f, 12), code: s(k.code, 60), v: +k.v || 0,
    s: (k.s || []).filter(x => x.d >= 0 && x.d <= 6 && H(x.a) && H(x.b) && Array.isArray(x.w)).map(x => ({ d: +x.d, w: x.w.map(Number).filter(n => n > 0 && n < 60), a: x.a, b: x.b, r: s(x.r, 120) })),
    x: (k.x || []).filter(x => D(x.f) && (x.off || D(x.t))).map(x => ({ f: x.f, y: s(x.y, 160), ...(x.off ? { off: 1 } : { t: x.t, r: s(x.r, 260), ...(H(x.a) && H(x.b) ? { a: x.a, b: x.b } : {}) }) })) })) };
  return out;
}
