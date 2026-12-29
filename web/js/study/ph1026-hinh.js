/* Hình minh họa môn Vật lý đại cương II, vẽ bằng SVG để đổi màu theo nền sáng hoặc tối.
   Mỗi hình: cap (chú thích), svg(v) trả về mã SVG, ctl là thanh kéo nếu có [{k, n, min, max, step, v, f}], out(v) là dòng kết quả khi kéo. */
STUDY.fig = {};
{
  const svg = (h, s) => `<svg viewBox="0 0 640 ${h}" class="fg" role="img" aria-hidden="true">${s}</svg>`;
  /* Chữ: phần sau dấu _ viết thành chỉ số dưới, ví dụ v_mp. */
  const tx = (x, y, s, c = '', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${String(s).replace(/_(\w+)/g, '<tspan dy="4" font-size=".75em">$1</tspan><tspan dy="-4">\u200b</tspan>')}</text>`;
  const ln = (d, c = '', x = '') => `<path d="${d}" class="${c}" ${x}/>`;
  const ar = (x1, y1, x2, y2, c = 'e', w = 2.2) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 5 + w * 2.4, p = t => `${(x2 - L * Math.cos(a + t)).toFixed(1)} ${(y2 - L * Math.sin(a + t)).toFixed(1)}`; return `<path d="M${x1} ${y1}L${(x2 - L * .7 * Math.cos(a)).toFixed(1)} ${(y2 - L * .7 * Math.sin(a)).toFixed(1)}" class="${c}" stroke-width="${w}"/><path d="M${x2} ${y2}L${p(.45)}L${p(-.45)}Z" class="${c} hd"/>`; };
  const ch = (x, y, s, r = 11) => `<circle cx="${x}" cy="${y}" r="${r}" class="${s > 0 ? 'pos' : 'neg'}"/><path d="M${x - r * .5} ${y}h${r}${s > 0 ? `M${x} ${y - r * .5}v${r}` : ''}" class="sg" stroke-width="${r > 8 ? 2 : 1.5}"/>`;
  const into = (x, y, r = 6) => `<path d="M${x - r * .6} ${y - r * .6}l${r * 1.2} ${r * 1.2}m0 ${-r * 1.2}l${-r * 1.2} ${r * 1.2}" class="b" stroke-width="1.6"/>`;
  const outof = (x, y) => `<circle cx="${x}" cy="${y}" r="2.6" class="b hd"/>`;
  const box = (x, y, w, h, c = 'bx', r = 8) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}"/>`;
  const grid = (x0, y0, x1, y1, s, f) => { let o = ''; for (let x = x0; x <= x1; x += s) for (let y = y0; y <= y1; y += s) o += f(x, y); return o; };
  const plot = (f, a, b, n = 90) => { let p = ''; for (let i = 0; i <= n; i++) { const [x, y] = f(a + (b - a) * i / n); p += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`; } return p; };
  const vn = (x, d = 0) => x.toFixed(d).replace('.', ',');
  const sci = x => { const e = Math.floor(Math.log10(x)); return `${vn(x / 10 ** e, 1)} × 10<sup>${e}</sup>`; };
  const F = STUDY.fig;

  F.mach = { cap: 'Nối tiếp thì cùng một dòng điện. Song song thì cùng một hiệu điện thế.', svg: () => {
    const rs = (x, y, t, v) => box(v ? x - 11 : x - 26, v ? y - 24 : y - 11, v ? 22 : 52, v ? 48 : 22, 'res', 4) + (v ? tx(x + 26, y + 5, t) : tx(x, y - 19, t));
    const bat = (x, y) => `<path d="M${x - 13} ${y - 5}h26M${x - 7} ${y + 5}h14" class="w" stroke-width="3"/>`;
    return svg(230, ln('M60 95V50H270V170H60V105', 'w') + bat(60, 100) + rs(125, 50, 'R_1') + rs(210, 50, 'R_2') + ar(150, 170, 118, 170, 'pos') + tx(134, 160, 'I', 'pos') + tx(30, 105, 'V') + tx(165, 212, 'Nối tiếp: R = R_1 + R_2', 'bo')
      + ln('M380 95V50H590V170H380V105M490 50V170', 'w') + bat(380, 100) + rs(490, 110, 'R_1', 1) + rs(590, 110, '', 1) + tx(560, 115, 'R_2') + ar(430, 50, 456, 50, 'pos') + tx(440, 40, 'I', 'pos') + tx(350, 105, 'V') + tx(485, 212, '1/R = 1/R_1 + 1/R_2', 'bo'));
  } };
  F.tu = { cap: 'Vùng tô màu là chỗ có điện trường. Năng lượng của tụ nằm ở đó.', svg: () => {
    let s = box(130, 62, 380, 116, 'zone', 0) + box(120, 46, 400, 16, 'pl pos', 3) + box(120, 178, 400, 16, 'pl neg', 3);
    for (let x = 150; x <= 490; x += 48.5) s += ar(x, 68, x, 172) + `<path d="M${x - 5} 54h10M${x} 49v10M${x - 5} 186h10" class="sg" stroke-width="1.8"/>`;
    return svg(235, s + tx(320, 30, 'Bản dương, diện tích A') + tx(320, 220, 'Bản âm') + ln('M548 62V178M541 62h14M541 178h14', 'dm') + tx(568, 125, 'd') + tx(90, 125, 'E đều', 'e'));
  } };
  F.lorentz = { cap: 'Điện trường đẩy cả hạt đứng yên. Từ trường chỉ đẩy hạt đang chạy, và luôn đẩy ngang hông. Dấu × nghĩa là từ trường đi vào trang giấy.', svg: () => {
    let s = tx(160, 24, 'Trong điện trường', 'bo') + tx(480, 24, 'Trong từ trường', 'bo');
    for (const y of [60, 105, 150, 195]) s += ar(40, y, 280, y, 'e lo', 1.6);
    s += grid(370, 58, 595, 208, 37.5, into);
    return svg(230, s + ch(120, 128, 1, 14) + ar(138, 128, 218, 128, 'pos', 3.6) + tx(178, 116, 'F = qE', 'pos') + tx(110, 100, 'đứng yên') + tx(262, 52, 'E', 'e')
      + ch(440, 150, 1, 14) + ar(458, 150, 540, 150, 'w', 3) + tx(556, 156, 'v') + ar(440, 132, 440, 62, 'pos', 3.6) + tx(446, 52, 'F = qvB', 'pos', 'start'));
  } };
  F.khoi = { cap: 'Máy khối phổ. Ion bay lên qua khe, từ trường bẻ nó thành nửa vòng tròn rồi rơi xuống bản thu. Chấm tròn nghĩa là từ trường đi ra khỏi trang giấy.', ctl: [{ k: 'm', n: 'Khối lượng ion', min: 20, max: 60, step: 1, v: 40, f: x => `${x} u` }, { k: 'B', n: 'Từ trường B', min: .4, max: .8, step: .05, v: .5, f: x => `${vn(x, 2)} T` }],
    r: v => v.m * 1.6605e-27 * 1e5 / (1.602e-19 * v.B), out: v => `Bán kính r = mv/(qB) = <b>${vn(F.khoi.r(v) * 100, 1)} cm</b>. Ion nặng hơn thì bay vòng rộng hơn.`,
    svg: v => { const r = F.khoi.r(v) * 1250, x = 110, y = 225; return svg(280, box(60, 14, 540, 211, 'zone b0', 0) + grid(80, 34, 590, 214, 36, outof) + ln(`M60 ${y}H${x - 7}M${x + 7} ${y}H600`, 'w', 'stroke-width="4"') + ln(`M${x} ${y}A${r} ${r} 0 0 1 ${x + 2 * r} ${y}`, 'pos', 'stroke-width="3"') + ar(x, 268, x, 234, 'w', 3) + tx(x + 16, 262, 'v = 10⁵ m/s', '', 'start') + `<circle cx="${x + 2 * r}" cy="${y}" r="6" class="pos hd"/>` + ar(x + r, y - 3, x + r - r * .7, y - 3 - r * .7, 'dm', 1.6) + tx(x + r + 6, y - 10, 'r', 'bo', 'start') + tx(x + 2 * r, 250, 'chỗ rơi', 'pos')); } };
  F.so = { cap: 'Coi nội năng như tiền trong ví. Nhiệt nhận vào là tiền thu, công khí sinh ra là tiền chi.', svg: () => svg(200, box(230, 45, 180, 110, 'zone', 16) + tx(320, 92, 'Khí', 'in') + tx(320, 122, 'ΔU = Q − W', 'bo in') + ar(90, 100, 222, 100, 'pos', 6) + tx(150, 82, 'Q: nhiệt vào', 'pos') + ar(418, 100, 552, 100, 'e', 6) + tx(492, 82, 'W: khí sinh công', 'e') + tx(150, 130, 'tiền thu') + tx(492, 130, 'tiền chi')) };
  F.pv = { cap: 'Cùng xuất phát từ một điểm và cùng giãn nở. Diện tích dưới đường cong là công khí sinh ra.', svg: () => {
    const X = V => 60 + V * 105, Y = p => 262 - p * 200, iso = V => [X(V), Y(1 / V)], adi = V => [X(V), Y(V ** (-5 / 3))];
    return svg(300, ln(`${plot(iso, 1, 4)}L${X(4)} 262L${X(1)} 262Z`, 'fa') + ln(`${plot(adi, 1, 4)}L${X(4)} 262L${X(1)} 262Z`, 'fb') + ar(60, 262, 560, 262, 'w', 1.8) + ar(60, 262, 60, 24, 'w', 1.8) + tx(580, 268, 'V') + tx(60, 16, 'p') + ln(plot(iso, 1, 4), 'pos', 'stroke-width="3"') + ln(plot(adi, 1, 4), 'e', 'stroke-width="3"') + `<circle cx="${X(1)}" cy="${Y(1)}" r="5" class="w hd"/>` + tx(X(1) + 12, Y(1) + 2, 'bắt đầu', '', 'start') + tx(300, 118, 'Đẳng nhiệt: T giữ nguyên, có nhiệt đi vào', 'pos', 'start') + tx(X(4) + 10, 246, 'Đoạn nhiệt: T giảm', 'e', 'start') + tx(168, 286, 'nhỏ') + tx(480, 286, 'thể tích lớn'));
  } };
  F.nen = { cap: 'Nén một lèo thì đi theo đường đoạn nhiệt. Nén hai cấp có làm mát thì đi gần đường đẳng nhiệt hơn, bớt được phần công tô đậm.', svg: () => {
    const g = 1.4, X = V => 60 + V * 470, Y = p => 262 - (p - .6) * 26, pm = 3, P2 = 9, ad = (p1, V1) => V => [X(V), Y(p1 * (V1 / V) ** g)], Va = P2 ** (-1 / g), Vm = pm ** (-1 / g), V3 = 1 / pm, V4 = V3 * (pm / P2) ** (1 / g);
    return svg(300, ln(`${plot(ad(1, 1), Vm, Va)}L${X(V4)} ${Y(P2)}${plot(ad(pm, V3), V4, V3).replace('M', 'L')}Z`, 'fa st') + ar(60, 262, 575, 262, 'w', 1.8) + ar(60, 262, 60, 24, 'w', 1.8) + tx(592, 268, 'V') + tx(60, 16, 'p') + ln(plot(V => [X(V), Y(1 / V)], 1 / P2, 1), 'dm', 'stroke-dasharray="6 5"') + ln(plot(ad(1, 1), 1, Va), 'e', 'stroke-width="3"') + ln(`${plot(ad(1, 1), 1, Vm)}L${X(V3)} ${Y(pm)}${plot(ad(pm, V3), V3, V4).replace('M', 'L')}`, 'pos', 'stroke-width="3"') + tx(X(Va) + 12, Y(P2) + 14, 'Nén một cấp, khí nóng lên nhiều', 'e', 'start') + tx(X(Vm) + 14, Y(pm) + 2, 'Dừng lại làm mát rồi nén tiếp', 'pos', 'start') + tx(330, 254, 'đẳng nhiệt') + `<circle cx="${X(1)}" cy="${Y(1)}" r="5" class="w hd"/>` + tx(X(1), Y(1) - 12, 'bắt đầu'));
  } };
  const mb = (v, T, M) => { const a = M * 1e-3 / (2 * 8.314 * T); return 4 * Math.PI * (a / Math.PI) ** 1.5 * v * v * Math.exp(-a * v * v); };
  F.maxwell = { cap: 'Trục ngang là tốc độ, trục đứng là tỉ lệ phân tử có tốc độ đó. Nét đứt là khí nitơ ở 300 K để so sánh.', ctl: [{ k: 'T', n: 'Nhiệt độ', min: 200, max: 800, step: 10, v: 300, f: x => `${x} K` }, { k: 'M', n: 'Khối lượng mol', min: 20, max: 44, step: 1, v: 28, f: x => `${x} g/mol` }],
    sp: v => { const c = Math.sqrt(8.314 * v.T / (v.M * 1e-3)); return [c * Math.SQRT2, c * Math.sqrt(8 / Math.PI), c * Math.sqrt(3)]; },
    out: v => { const [a, b, c] = F.maxwell.sp(v); return `v<sub>mp</sub> = <b>${vn(a)}</b>, v<sub>avg</sub> = <b>${vn(b)}</b>, v<sub>rms</sub> = <b>${vn(c)}</b> m/s. Nóng hơn hoặc nhẹ hơn thì đường cong bè ra và dịch sang phải.`; },
    svg: v => {
      const X = u => 50 + u * .27, Y = f => 258 - f * 78000, S = F.maxwell.sp(v), c = u => [X(u), Y(mb(u, v.T, v.M))];
      return svg(292, ln(`${plot(c, 0, 2000)}L${X(2000)} 258L50 258Z`, 'fa') + ln(plot(u => [X(u), Y(mb(u, 300, 28))], 0, 2000), 'dm', 'stroke-dasharray="6 5"') + ln(plot(c, 0, 2000), 'pos', 'stroke-width="3"') + ar(50, 258, 606, 258, 'w', 1.8) + ar(50, 258, 50, 20, 'w', 1.8) + tx(600, 282, 'tốc độ (m/s)', '', 'end') + [500, 1000, 1500].map(u => ln(`M${X(u)} 258v5`, 'w') + tx(X(u), 278, u)).join('')
        + S.map((u, i) => { const x = X(u), y = 40 + i * 22; return ln(`M${x} 258V${y}H${X(S[2]) + 26}`, ['e', 'b', 'w'][i], 'stroke-width="1.6"') + tx(X(S[2]) + 32, y + 5, ['v_mp: đỉnh, nhiều phân tử nhất', 'v_avg: trung bình cộng', 'v_rms: dùng để tính động năng'][i], ['e', 'b', ''][i], 'start'); }).join(''));
    } };
  F.lo = { cap: 'Cùng nhiệt độ thì phân tử nhẹ bay nhanh hơn, đập vào lỗ nhiều lần hơn nên thoát ra nhanh hơn.', svg: () => {
    const M = [[90, 70, 40, 24], [150, 160, -34, 32], [230, 60, 42, 18], [280, 130, 46, -4], [200, 110, -30, -34], [110, 120, 36, -26]], H = [[130, 95, 16, 8], [250, 175, -14, 9], [310, 70, 12, 14], [180, 185, 18, -5], [70, 175, 12, -12]];
    return svg(230, ln('M400 105V30H40V205H400V125', 'w', 'stroke-width="4"') + M.map(([x, y, a, b]) => ar(x, y, x + a, y + b, 'pos', 1.8) + `<circle cx="${x}" cy="${y}" r="5" class="pos hd"/>`).join('') + H.map(([x, y, a, b]) => ar(x, y, x + a * 1.6, y + b * 1.6, 'e', 1.8) + `<circle cx="${x}" cy="${y}" r="10" class="e hd"/>`).join('') + [[420, 112], [470, 104], [520, 124]].map(([x, y]) => ar(x, y, x + 40, y + (y - 115) * .5, 'pos', 1.8) + `<circle cx="${x}" cy="${y}" r="5" class="pos hd"/>`).join('') + tx(480, 80, 'thoát ra ngoài') + tx(392, 148, 'lỗ rất nhỏ', '', 'end') + `<circle cx="440" cy="180" r="5" class="pos hd"/>` + tx(454, 185, 'nhẹ, bay nhanh', '', 'start') + `<circle cx="440" cy="206" r="10" class="e hd"/>` + tx(458, 211, 'nặng, bay chậm', '', 'start'));
  } };
  F.vatdan = { cap: 'Điện tích thừa dồn hết ra mặt ngoài, dày hơn ở đầu nhọn. Mũi tên điện trường luôn vuông góc với mặt.', svg: () => {
    const P = t => { const c = Math.cos(t), k = c > 0 ? 1 + .75 * c ** 3 : 1; return [270 + 130 * c * k, 130 + 78 * Math.sin(t) * (1 - .45 * Math.max(0, c))]; };
    let s = ln(`${plot(P, 0, 2 * Math.PI, 120)}Z`, 'met', 'stroke-width="2.5"'); for (const t of [0, .22, -.22, .5, -.5, .95, -.95, 1.5, -1.5, 2.1, -2.1, 2.7, -2.7, Math.PI]) { const [x, y] = P(t), [x1, y1] = P(t - .01), [x2, y2] = P(t + .01), L = Math.hypot(x2 - x1, y2 - y1), nx = (y2 - y1) / L, ny = -(x2 - x1) / L, k = Math.abs(t) < .3 ? 52 : Math.abs(t) < 1 ? 36 : 26; s += ar(x + nx * 8, y + ny * 8, x + nx * (10 + k), y + ny * (10 + k), 'e', 2) + ch(x - nx * 1, y - ny * 1, 1, 6.5); }
    return svg(260, s + tx(262, 126, 'E = 0 ở bên trong', 'bo in') + tx(262, 150, 'điện tích đứng yên', 'in') + tx(600, 96, 'đầu nhọn:', '', 'end') + tx(626, 190, 'E mạnh nhất', 'e', 'end'));
  } };
  F.hop = { cap: 'Lấy một hộp trụ nhỏ cắt ngang mặt vật dẫn. Chỉ nắp trên có điện trường xuyên qua.', svg: () => {
    let s = box(40, 130, 560, 110, 'met', 0) + ln('M40 130H600', 'w', 'stroke-width="2.5"'); for (let x = 60; x < 600; x += 44) s += ch(x, 130, 1, 7);
    for (const x of [130, 500, 560]) s += ar(x, 118, x, 60, 'e lo', 1.8);
    return svg(250, s + `<path d="M260 78V190a60 14 0 0 0 120 0V78" class="pb"/><ellipse cx="320" cy="78" rx="60" ry="14" class="pb"/>` + ar(320, 78, 320, 18, 'e', 3) + tx(334, 32, 'E', 'e', 'start') + tx(392, 48, 'nắp trên: thông lượng EA', '', 'start') + tx(320, 180, 'E = 0', 'bo in') + tx(392, 176, 'nắp dưới: bằng 0', '', 'start') + tx(250, 108, 'mặt bên: bằng 0', '', 'end') + tx(60, 222, 'bên trong kim loại', 'in', 'start'));
  } };
  F.long = { cap: 'Điện trường ngoài kéo điện tích tự do về hai phía vỏ hộp. Điện trường do chúng tạo ra triệt tiêu điện trường ngoài ở bên trong.', svg: () => {
    let s = ''; for (const y of [35, 215]) s += ar(30, y, 610, y, 'e', 1.8);
    for (const y of [75, 110, 145, 180]) s += ar(30, y, 206, y, 'e', 1.8) + ar(436, y, 610, y, 'e', 1.8) + ch(222, y, -1, 8) + ch(420, y, 1, 8);
    return svg(245, s + box(222, 55, 198, 142, 'met cage', 10) + s.slice(0, 0) + [75, 110, 145, 180].map(y => ch(222, y, -1, 8) + ch(420, y, 1, 8)).join('') + tx(321, 118, 'E = 0', 'bo in') + tx(321, 144, 'người, thiết bị an toàn', 'in') + tx(90, 22, 'điện trường ngoài', 'e'));
  } };
  F.doi = { cap: 'Điện thế V giống độ cao. Điện trường chỉ về phía xuống dốc, dốc càng đứng thì điện trường càng mạnh.', svg: () => {
    const f = x => 70 + 140 / (1 + Math.exp(-(x - 300) / 42)), P = plot(x => [x, f(x)], 60, 590);
    return svg(270, ln(`${P}L590 236L60 236Z`, 'fa') + ln(P, 'w', 'stroke-width="3"') + ar(60, 236, 610, 236, 'w', 1.8) + ar(60, 236, 60, 24, 'w', 1.8) + tx(60, 16, 'V') + tx(622, 242, 'x') + ch(235, f(235) - 15, 1, 13) + ar(256, f(235) - 6, 306, f(306) - 18, 'pos', 3.4) + tx(290, 82, 'điện tích dương tự lăn xuống', 'pos', 'start') + tx(130, 60, 'thế cao') + tx(530, 198, 'thế thấp') + ar(250, 256, 370, 256, 'e', 3) + tx(384, 261, 'E mạnh ở chỗ dốc', 'e', 'start') + tx(130, 256, 'phẳng: E = 0'));
  } };
  F.oxit = { cap: 'Lớp oxit cách điện trong transistor. Ngưỡng 10⁹ V/m của SiO₂ là con số gần đúng.', ctl: [{ k: 'd', n: 'Độ dày d', min: 1, max: 10, step: .5, v: 4, f: x => `${vn(x, 1)} nm` }, { k: 'V', n: 'Điện áp V', min: .5, max: 5, step: .1, v: 1.2, f: x => `${vn(x, 1)} V` }],
    out: v => { const E = v.V / (v.d * 1e-9); return `E = V/d = <b>${sci(E)} V/m</b>. ${E >= 1e9 ? 'Vượt ngưỡng, lớp oxit dễ bị đánh thủng.' : E >= 5e8 ? 'Gần ngưỡng, electron chui qua lớp oxit nhiều, dòng rò tăng.' : 'Còn cách xa ngưỡng đánh thủng.'}`; },
    svg: v => { const h = 14 + v.d * 11, E = v.V / v.d, y = 58, n = Math.min(8, Math.round(E * 7)); let s = box(110, 22, 380, 36, 'met', 0) + box(110, y, 380, h, 'zone', 0) + box(110, y + h, 380, 44, 'si', 0); for (let i = 0; i < n; i++) s += ar(150 + i * 42, y + h - 1, 150 + i * 42, y + 2, 'neg', 1.8) + ch(150 + i * 42, y + h + 12, -1, 7); return svg(250, s + tx(300, 46, 'cực cổng (kim loại)', 'in') + tx(300, y + h + 36, 'silicon', 'in') + ln(`M508 ${y}v${h}M501 ${y}h14M501 ${y + h}h14`, 'dm') + tx(524, y + h / 2 + 5, `d = ${vn(v.d, 1)} nm`, '', 'start') + tx(98, y + h / 2 + 5, 'lớp oxit', '', 'end')); } };
  F.thanh = { cap: 'Thanh trượt sang phải làm diện tích vòng dây tăng, từ thông tăng, nên có dòng điện chạy.', svg: () => svg(220, grid(100, 45, 560, 185, 35, into) + ln('M90 40H580M90 190H580M90 40V190', 'w', 'stroke-width="3"') + ln('M380 32V198', 'pos', 'stroke-width="7"') + ar(388, 115, 470, 115, 'w', 3.4) + tx(486, 104, 'v') + ar(250, 40, 200, 40, 'pos', 3) + tx(226, 28, 'dòng cảm ứng I', 'pos') + ln('M345 48V182M338 48h14M338 182h14', 'dm') + tx(328, 121, 'L') + tx(600, 121, 'B', 'b')) };
  F.haitruong = { cap: 'Bên trái là điện trường của điện tích đứng yên. Bên phải là điện trường sinh ra khi từ trường thay đổi.', svg: () => {
    let s = tx(160, 22, 'Trường tĩnh điện', 'bo') + tx(480, 22, 'Trường cảm ứng', 'bo');
    for (const h of [-92, -50, -16, 16, 50, 92]) { const m = 135 + h * .78; s += ln(`M75 135Q160 ${135 + h * 1.56} 245 135`, 'e', 'stroke-width="2"') + ar(150, m, 172, m, 'e', 2); }
    s += grid(456, 112, 505, 160, 24, into);
    for (const r of [46, 68, 90]) s += `<circle cx="480" cy="136" r="${r}" class="e" stroke-width="2"/>` + ar(480 + 9, 136 - r, 480 - 9, 136 - r, 'e', 2) + ar(480 - 9, 136 + r, 480 + 9, 136 + r, 'e', 2);
    return svg(262, s + ch(75, 135, 1, 14) + ch(245, 135, -1, 14) + tx(160, 252, 'đi từ + sang −') + tx(480, 252, 'vòng khép kín quanh vùng B đang tăng'));
  } };
  F.phanh = { cap: 'Tấm kim loại chạy sang phải qua vùng từ trường. Hai xoáy điện hiện ra ở hai mép vùng đó và cùng tạo lực kéo ngược lại.', svg: () => {
    const lo = (x, d) => `<ellipse cx="${x}" cy="130" rx="46" ry="50" class="pos" stroke-width="2.6"/>` + ar(x + d * 46, 140, x + d * 46, 118, 'pos', 2.6) + ar(x - d * 46, 120, x - d * 46, 142, 'pos', 2.6);
    return svg(262, box(60, 62, 500, 136, 'met', 6) + box(250, 40, 140, 180, 'zone b0', 0) + grid(268, 56, 380, 206, 26, into) + lo(230, 1) + lo(410, -1) + tx(320, 28, 'vùng có từ trường B', 'b') + ar(500, 235, 590, 235, 'w', 3.4) + tx(480, 240, 'tấm chạy v', '', 'end') + ar(320, 130, 170, 130, 'e', 5) + tx(120, 135, 'F hãm', 'e bo') + tx(230, 218, 'dòng Foucault', 'pos', 'end'));
  } };
  F.doirlc = { cap: 'Hai hệ có cùng một phương trình. Bộ phận cùng màu thì đóng cùng một vai.', svg: () => {
    const zig = (x, y, n, w, h) => { let p = `M${x} ${y}`; for (let i = 0; i < n; i++) p += `l${w / 2} ${i % 2 ? -h : h}l${w / 2} ${i % 2 ? h : -h}`; return p; }, coil = (x, y) => `M${x} ${y}` + 'a11 11 0 0 1 22 0'.repeat(4);
    return svg(250, tx(150, 24, 'Mạch RLC', 'bo') + ln('M60 110V60H92M180 60H240V95M240 145V200H60V124', 'w', 'stroke-width="2.4"') + ln(coil(92, 60), 'pos', 'stroke-width="3"') + tx(136, 90, 'L', 'pos bo') + box(229, 95, 22, 50, 'res b', 3) + tx(270, 126, 'R', 'b bo') + ln('M42 110h36M42 124h36', 'e', 'stroke-width="4"') + tx(24, 122, 'C', 'e bo')
      + tx(480, 24, 'Vật nặng gắn lò xo', 'bo') + ln('M360 45V205H620', 'w', 'stroke-width="3"') + ln(`M360 95h14${zig(374, 95, 5, 18, 13).slice(1).replace(/^[\d.]+ [\d.]+/, '')}h16`, 'e', 'stroke-width="3"') + tx(418, 72, 'lò xo k', 'e bo') + ln('M360 165h40M400 150v30M400 150h34M400 180h34M418 165h62M418 155v20', 'b', 'stroke-width="3"') + tx(418, 146, '', '') + tx(420, 199, 'cản b', 'b bo') + box(480, 70, 84, 134, 'mass', 8) + tx(522, 143, 'm', 'pos bo in') + ar(522, 58, 590, 58, 'w', 2.4) + tx(604, 63, 'x'));
  } };
  F.tatdan = { cap: 'Trái: dao động tắt dần theo thời gian. Phải: đường cộng hưởng, càng hẹp thì càng chọn được đúng một tần số.', ctl: [{ k: 'Q', n: 'Hệ số phẩm chất Q', min: 1, max: 30, step: 1, v: 8, f: x => x }],
    out: v => `Q = ${v.Q}. ${v.Q >= 15 ? 'Mất ít năng lượng, rung lâu, dải tần hẹp, nhưng phản ứng chậm.' : v.Q <= 4 ? 'Mất nhiều năng lượng, tắt nhanh, dải tần rộng, phản ứng nhanh.' : 'Ở mức giữa. Kéo sang hai đầu để thấy khác biệt.'} Tăng R thì Q giảm.`,
    svg: v => { const w = Math.sqrt(1 - 1 / (4 * v.Q * v.Q)), f = t => [30 + t * 4.4, 130 - 95 * Math.exp(-t / (2 * v.Q)) * Math.cos(w * t)], e = k => t => [30 + t * 4.4, 130 - k * 95 * Math.exp(-t / (2 * v.Q))], c = x => [370 + (x - .5) * 240, 225 - 185 / (1 + (v.Q * (x - 1 / x)) ** 2)]; return svg(262, ln(plot(e(1), 0, 62), 'dm', 'stroke-dasharray="5 5"') + ln(plot(e(-1), 0, 62), 'dm', 'stroke-dasharray="5 5"') + ln(plot(f, 0, 62, 300), 'pos', 'stroke-width="2.6"') + ar(30, 130, 318, 130, 'w', 1.6) + ar(30, 232, 30, 22, 'w', 1.6) + tx(314, 150, 't') + tx(44, 24, 'q', '', 'start') + tx(170, 254, 'dao động tắt dần') + ln(`${plot(c, .5, 1.5, 240)}L610 225L370 225Z`, 'fb') + ln(plot(c, .5, 1.5, 240), 'e', 'stroke-width="2.6"') + ar(370, 225, 624, 225, 'w', 1.6) + ln('M490 225v6', 'w') + tx(490, 250, 'ω_0') + tx(620, 246, 'ω') + tx(490, 24, 'độ rộng Δω = ω_0/Q')); } };

  /* Hình nhỏ đi kèm câu hỏi trong đề thi, chỉ có ký hiệu nên dùng chung cho hai thứ tiếng. */
  const q = (w, h, s) => () => `<svg viewBox="0 0 ${w} ${h}" class="fg" role="img" aria-hidden="true" style="max-width:${w}px">${s}</svg>`;
  const ring = (a, b, c = '') => `<path fill-rule="evenodd" d="M${110 - b} 90a${b} ${b} 0 1 0 ${2 * b} 0a${b} ${b} 0 1 0 ${-2 * b} 0ZM${110 - a} 90a${a} ${a} 0 1 0 ${2 * a} 0a${a} ${a} 0 1 0 ${-2 * a} 0Z" class="${c || 'met'}"/>`;
  const dim = (x1, y1, x2, y2) => ln(`M${x1} ${y1}L${x2} ${y2}` + (x1 === x2 ? `M${x1 - 5} ${y1}h10M${x2 - 5} ${y2}h10` : `M${x1} ${y1 - 5}v10M${x2} ${y2 - 5}v10`), 'dm');
  const dien = (y, x0 = 40, x1 = 240) => ln(`M${x0} ${y}H${x1}`, 'w', 'stroke-width="3"');
  const loop = v => q(270, 170, ln('M30 160V24', 'w', 'stroke-width="3"') + ar(30, 60, 30, 12, 'pos', 3) + tx(16, 44, v ? 'I' : 'I_1', 'pos') + `<rect x="100" y="36" width="96" height="108" rx="4" class="w" stroke-width="2.4"/>` + dim(32, 90, 98, 90) + tx(65, 82, 'r') + tx(148, 28, 'a') + tx(88, 130, 'b') + (v ? ar(196, 90, 250, 90, 'e', 3) + tx(226, 80, 'v', 'e') : tx(148, 95, 'I_2', 'pos')));
  STUDY.qfig = {
    cyc: q(230, 170, ln('M108 18A68 68 0 0 0 108 154Z', 'met') + ln('M122 18A68 68 0 0 1 122 154Z', 'met') + ln(plot(t => [115 + (4 + t * 2.75) * Math.cos(t), 86 + (4 + t * 2.75) * Math.sin(t)], 0, 21.5, 260), 'pos', 'stroke-width="1.8"') + dim(115, 86, 183, 86) + tx(150, 80, 'R', 'bo') + tx(212, 40, 'B', 'b') + into(212, 56)),
    vo: q(220, 180, ring(44, 74) + ln('M110 90L79 59M110 90H184', 'w') + tx(90, 84, 'a') + tx(140, 84, 'b') + tx(110, 153, 'ρ', 'bo')),
    vo2: q(220, 180, ring(50, 70) + `<circle cx="110" cy="90" r="18" class="met"/>` + tx(110, 95, '+3') + tx(203, 34, '+2')),
    ong: q(220, 180, ring(36, 74) + ln('M110 90L85 64M110 90H184', 'w') + tx(94, 88, 'a', '', 'end') + tx(140, 84, 'b') + tx(110, 153, 'I', 'pos bo')),
    cau: q(290, 170, `<circle cx="90" cy="86" r="62" class="met"/>` + ln('M90 86L46 42', 'w') + tx(62, 74, 'R') + ln('M90 86H252', 'dm') + tx(196, 78, 'z') + `<circle cx="252" cy="86" r="4" class="e hd"/>` + tx(90, 130, 'ρ = Kr')),
    dau: q(270, 190, box(20, 120, 230, 60, 'zone', 0) + box(125, 78, 26, 43, 'zone', 0) + box(118, 34, 7, 120, 'pl pos', 0) + box(151, 34, 7, 120, 'pl neg', 0) + ln('M121 34V14H100M155 34V14H176', 'w') + tx(138, 19, 'U') + dim(125, 52, 151, 52) + tx(138, 46, 'd') + dim(180, 78, 180, 120) + tx(194, 104, 'h') + tx(222, 158, 'ε_r')),
    thanhday: q(270, 190, grid(50, 70, 250, 180, 36, into) + ln('M20 26H250', 'w', 'stroke-width="3"') + ar(200, 26, 256, 26, 'pos', 3) + tx(236, 16, 'I', 'pos') + ln('M140 62V172', 'pos', 'stroke-width="7"') + dim(140, 28, 140, 60) + tx(154, 50, 'd') + dim(112, 62, 112, 172) + tx(98, 122, 'L') + ar(146, 116, 206, 116, 'e', 3) + tx(216, 128, 'v', 'e')),
    ray: q(280, 180, grid(60, 52, 250, 140, 32, into) + dien(34) + dien(146) + ln('M40 34V146', 'w', 'stroke-width="3"') + ln('M168 26V154', 'pos', 'stroke-width="7"') + dim(140, 36, 140, 144) + tx(126, 105, 'L') + ar(174, 90, 236, 90, 'e', 3) + tx(246, 104, 'v', 'e') + tx(262, 60, 'B', 'b')),
    roi: q(240, 200, grid(40, 20, 210, 92, 28, into) + ln('M20 106H226', 'dm') + `<rect x="80" y="52" width="86" height="86" class="pos" stroke-width="3.4"/>` + tx(178, 126, 's') + ar(123, 142, 123, 190, 'e', 3) + tx(138, 178, 'v', 'e') + tx(226, 40, 'B', 'b')),
    khungv: loop(1), khung: loop(0),
    lop: q(240, 140, box(30, 20, 150, 9, 'pl pos', 0) + box(30, 29, 150, 36, 'zone', 0) + box(30, 65, 150, 36, 'zone b0', 0) + box(30, 101, 150, 9, 'pl neg', 0) + ln('M30 65H180', 'dm') + tx(105, 52, 'K_1') + tx(105, 88, 'K_2') + dim(196, 29, 196, 101) + tx(212, 70, 'd')),
    haiday: q(230, 170, ln('M60 150V20M170 150V20', 'w', 'stroke-width="3"') + ar(60, 70, 60, 14, 'pos', 3) + ar(170, 70, 170, 14, 'pos', 3) + tx(42, 40, 'I_1', 'pos') + tx(192, 40, 'I_2', 'pos') + dim(62, 112, 168, 112) + tx(115, 104, '10 cm')),
  };
}
