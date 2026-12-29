/* Trang Roadmap. Nội dung lộ trình là của riêng chủ máy, nằm ở window.ROAD trong du-lieu-cua-toi.js, không có trong web/.
   Máy không có tệp đó (bản web chung) thì trang chỉ hiện link sang roadmap.sh.
   Chủ máy muốn thấy lộ trình ở web chung thì mở #roadmap/rieng, chọn tệp lo-trinh-cua-toi.json. Tệp được đọc ngay trong trình duyệt, lưu ở localStorage ROADKEY, không gửi đi đâu.
   S.road: {mã ô: 0 chưa học, 1 đang học, 2 xong, 3 bỏ qua}. Ô chưa bấm thì theo số s ghi sẵn trong tệp riêng. */
const ROADST = ['Chưa học', 'Đang học', 'Xong', 'Bỏ qua'], ROADIC = { 1: 'M12 7.500v5l3 2M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16z', 2: I.ok, 3: 'M6 12h12' };
let roadOn = '';
const ROADKEY = 'e16-road';
/* Chỉ nhận đúng các trường của lộ trình và link https, vì tệp có thể bị sửa. Sai cấu trúc thì báo lỗi. */
function cleanRoad(o) {
  const T = (x, n = 600) => String(x ?? '').slice(0, n), seen = new Set();
  const node = x => {
    if (!/^[a-z][\w-]{0,19}$/i.test(x.id) || seen.has(x.id) || !x.t || !Array.isArray(x.h)) throw 0; seen.add(x.id);
    const c = (x.c || []).filter(k => /^[A-Z0-9]{3,12}$/.test(k)), r = (x.r || []).filter(a => Array.isArray(a) && /^https:\/\//.test(a[2])).map(a => [T(a[0], 30), T(a[1], 160), T(a[2]), a[3] ? 1 : 0]);
    return { id: x.id, t: T(x.t, 80), w: T(x.w), h: x.h.slice(0, 12).map(y => T(y, 300)), x: T(x.x), ...([1, 2, 3].includes(x.s) ? { s: x.s } : {}), ...(x.lab ? { lab: T(x.lab) } : {}), ...(c.length ? { c } : {}), ...(r.length ? { r } : {}) };
  };
  const stages = o.stages.map(g => { if (!g.n.length) throw 0; return { t: T(g.t, 60), n: g.n.map(node), p: node(g.p) }; }); if (!stages.length) throw 0;
  return { name: T(o.name, 120), note: T(o.note), stages };
}
const roadStored = () => { try { const j = localStorage.getItem(ROADKEY); return j ? cleanRoad(JSON.parse(j)) : undefined; } catch { return undefined; } };
/* Trang riêng của chủ máy, không có nút nào dẫn tới. Bản trên máy: tải tệp ra. Web chung: nạp tệp vào hoặc gỡ đi. */
function roadPriv() {
  const kept = !!localStorage.getItem(ROADKEY), up = (t, c) => `<label class="pill ${c} rup">${t}<input type="file" id="roadf" accept=".json,application/json"></label>`;
  if (window.ROAD && !kept) return `<section class="soon glass"><h1>Lộ trình riêng</h1><p>Tải tệp lộ trình kèm tình trạng học, rồi nạp vào web chung ở trang này. Tệp chỉ dành cho bạn.</p>${btn('roadout', 'Tải tệp lộ trình', 'pill dark')}</section>`;
  return `<section class="soon glass"><h1>Lộ trình riêng</h1><p>${kept ? 'Trình duyệt này đã có lộ trình riêng. Chọn tệp khác để thay, hoặc gỡ đi nếu đây là máy dùng chung.' : 'Chọn tệp lo-trinh-cua-toi.json trên máy bạn.'} Tệp chỉ lưu trong trình duyệt này, không gửi lên mạng.</p>${kept ? `<div class="two"><a class="pill dark" href="#roadmap">Xem lộ trình ${ico(I.go)}</a>${up('Chọn tệp khác', 'thin')}${btn('roadoff', 'Gỡ lộ trình', 'pill thin')}</div>` : up('Chọn tệp lộ trình', 'dark')}</section>`;
}
const roadAll = () => ROAD.stages.flatMap((g, i) => [...g.n.map(n => ({ ...n, g: i })), { ...g.p, g: i, prj: 1 }]);
const roadS = n => S.road[n.id] ?? n.s ?? 0;
/* Bước tiếp theo: ô đang học trước, rồi tới các ô chưa học theo thứ tự, nhiều nhất 3 ô. */
const roadNext = L => [...L.filter(n => roadS(n) === 1), ...L.filter(n => !roadS(n))].slice(0, 3);

/* Bản đồ: trục giữa là các chặng, một bên là ô kỹ năng, bên kia là bài thực hành, chặng sau thì đổi bên. */
const RG = { w: 744, side: 236, mid: 190, h: 44, gap: 9, stage: 68, prj: 92, sp: 46 };
function roadMap(L, on) {
  let y = 4, wires = '', trunk = [], box = ''; const cx = RG.w / 2, ml = cx - RG.mid / 2, mr = cx + RG.mid / 2, rx = RG.w - RG.side;
  const cell = (n, x, y, h, cls) => { const s = roadS(n); return btn('road', `${s ? ico(ROADIC[s]) : ''}<span>${n.prj ? '<small>Bài thực hành</small>' : ''}${esc(n.t)}</span>`, `rn s${s}${cls}${on === n.id ? ' on' : ''}`, n.id, `style="left:${x}px;top:${y}px;width:${RG.side}px;height:${h}px" aria-pressed="${on === n.id}" aria-label="${n.prj ? 'Bài thực hành: ' : ''}${esc(n.t)}, ${ROADST[s].toLowerCase()}"`); };
  ROAD.stages.forEach((g, i) => {
    const N = L.filter(n => n.g === i && !n.prj), P = L.find(n => n.g === i && n.prj), hh = N.length * (RG.h + RG.gap) - RG.gap, H = Math.max(hh, RG.prj, RG.stage), c = y + H / 2, right = i % 2 === 0, d = N.filter(n => roadS(n) === 2).length;
    N.forEach((n, k) => { const ty = c - hh / 2 + k * (RG.h + RG.gap), my = ty + RG.h / 2, a = right ? mr : ml, b = right ? rx : RG.side, m = (a + b) / 2; wires += `<path class="dot" d="M${a} ${c}C${m} ${c} ${m} ${my} ${b} ${my}"/>`; box += cell(n, right ? rx : 0, ty, RG.h, ''); });
    wires += `<path d="M${right ? ml : mr} ${c}H${right ? RG.side : rx}"/>`; box += cell(P, right ? 0 : rx, c - RG.prj / 2, RG.prj, ' prj');
    box += `<div class="rst" style="left:${ml}px;top:${c - RG.stage / 2}px;width:${RG.mid}px;height:${RG.stage}px"><small>Chặng ${i + 1}, xong ${d}/${N.length}</small><b>${esc(g.t)}</b></div>`;
    trunk.push(c); y += H + RG.sp;
  });
  const h = y - RG.sp + 4;
  return `<div class="rmap" style="width:${RG.w}px;height:${h}px"><svg viewBox="0 0 ${RG.w} ${h}" width="${RG.w}" height="${h}" aria-hidden="true"><path class="trk" d="M${cx} ${trunk[0]}V${trunk.at(-1)}"/>${wires}</svg>${box}</div>`;
}
function roadInfo(n) {
  const s = roadS(n), ul = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`, SAY = { ok: 'đã qua', now: 'đang học', plan: 'đã xếp', fail: 'chưa đạt', wait: 'chờ điểm' };
  return `<small class="k">Chặng ${n.g + 1}${n.prj ? ', bài thực hành' : ''}</small><h2>${esc(n.t)}</h2>
  <div class="rseg" role="group" aria-label="Tình trạng">${ROADST.map((t, i) => btn('roadst', t, s === i ? 'on' : '', i, `aria-pressed="${s === i}"`)).join('')}</div>
  <p>${esc(n.w)}</p><h3>${n.prj ? 'Các bước' : 'Học gì'}</h3>${ul(n.h)}<h3>Làm được thì coi là xong</h3><p>${esc(n.x)}</p>
  ${n.lab ? `<h3>Dùng ở lab</h3><p>${esc(n.lab)}</p>` : ''}
  ${n.c ? `<h3>Môn ở trường liên quan</h3><ul>${n.c.map(id => { const c = course(id), k = SAY[state(id)]; return `<li>${esc(c.name)} <small>${k || (c.std ? `kỳ ${c.std}` : '')}</small></li>`; }).join('')}</ul>` : ''}
  ${n.r ? `<h3>Tài liệu miễn phí</h3><ul class="rl">${n.r.map(([k, t, u, vi]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener noreferrer"><span class="tag">${esc(k)}</span><span>${esc(t)}<small>${vi ? 'Tiếng Việt' : 'Tiếng Anh'}</small></span></a></li>`).join('')}</ul>` : ''}`;
}
function roadView(t) {
  window.ROAD ||= roadStored(); if (t === 'rieng') return roadPriv();
  if (!window.ROAD) return `<section class="soon glass"><h1>Roadmap</h1><p>roadmap.sh có lộ trình học theo từng nghề và từng kỹ năng lập trình, kèm tài liệu ở mỗi bước. Trang viết bằng tiếng Anh, xem miễn phí.</p><a class="pill dark" href="https://roadmap.sh" target="_blank" rel="noopener noreferrer">Mở roadmap.sh ${ico(I.up)}</a></section>`;
  const L = roadAll(), N = roadNext(L), n = L.find(x => x.id === roadOn) || N[0] || L[0], K = L.filter(x => !x.prj), d = K.filter(x => roadS(x) === 2).length; roadOn = n.id;
  return `<div class="page road"><header class="ph"><h1>Roadmap</h1><p>${esc(ROAD.name)}. Xong ${d}/${K.length} kỹ năng.</p></header>
  <div class="rgrid"><section class="glass scr rbox" data-t="rmap" aria-label="Bản đồ kỹ năng">${roadMap(L, n.id)}<p class="note">${esc(ROAD.note)}</p></section>
  <aside class="glass rside">${N.length ? `<div class="rnext"><h3>Bước tiếp theo</h3>${N.map(x => btn('road', `<span>${esc(x.t)}</span>${roadS(x) === 1 ? '<small>Đang học</small>' : ''}`, x.id === n.id ? 'on' : '', x.id)).join('')}</div>` : ''}<div class="scr rinfo" data-t="rinfo-${n.id}">${roadInfo(n)}</div></aside></div></div>`;
}
const AROAD = {
  road(id) { roadOn = id; keep(); const b = $(`.rmap [data-v="${CSS.escape(id)}"]`); b?.focus({ preventScroll: true }); b?.scrollIntoView({ block: 'nearest' }); },
  roadst(v) { S.road[roadOn] = +v; save(); keep(); $(`.rseg [data-v="${+v}"]`)?.focus({ preventScroll: true }); },
  roadout() { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: ROADKEY, road: cleanRoad(ROAD), st: S.road })], { type: 'application/json' })); a.download = 'lo-trinh-cua-toi.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4e3); toast('Đã tải tệp lộ trình.'); },
  roadoff() { const j = localStorage.getItem(ROADKEY); localStorage.removeItem(ROADKEY); window.ROAD = undefined; roadOn = ''; location.hash = '#roadmap'; toast('Đã gỡ lộ trình khỏi trình duyệt này.', () => { localStorage.setItem(ROADKEY, j); render(); }); },
};
/* Nạp tệp: ô nào ở đây chưa bấm thì lấy tình trạng trong tệp, ô đã bấm thì giữ nguyên. */
async function roadIn(f) {
  try {
    const j = JSON.parse(await f.text()); if (j.app !== ROADKEY) throw 0; const R = cleanRoad(j.road);
    localStorage.setItem(ROADKEY, JSON.stringify(R)); window.ROAD = R; roadOn = '';
    for (const n of roadAll()) if (S.road[n.id] == null && [0, 1, 2, 3].includes(j.st?.[n.id])) S.road[n.id] = j.st[n.id];
    save(); location.hash = '#roadmap'; toast('Đã nạp lộ trình vào trình duyệt này.');
  } catch { toast('Tệp này không phải tệp lộ trình.'); }
}
addEventListener('change', e => { if (e.target.id === 'roadf' && e.target.files[0]) roadIn(e.target.files[0]); });
