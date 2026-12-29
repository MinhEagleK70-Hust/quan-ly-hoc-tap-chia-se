/* Hình của môn Tín hiệu và hệ thống (ET2060E): sơ đồ khối, phổ vạch, đồ thị, mặt phẳng cực và không.
   Nạp sau ph1026-hinh.js vì tệp đó tạo STUDY.fig. Đặt hình vào câu hỏi bằng g: 'tên', vào lời giải câu hỏi bằng f: 'tên', vào bài tự luận bằng một dòng riêng {{fig:tên}}. */
{
  const svg = (h, s) => `<svg viewBox="0 0 640 ${h}" class="fg" role="img" aria-hidden="true">${s}</svg>`;
  const tx = (x, y, s, c = '', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${s}</text>`;
  const ln = (d, c = 'w', x = '') => `<path d="${d}" class="${c}" ${x}/>`;
  const ar = (x1, y1, x2, y2, c = 'w', w = 2) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 5 + w * 2.4, p = t => `${(x2 - L * Math.cos(a + t)).toFixed(1)} ${(y2 - L * Math.sin(a + t)).toFixed(1)}`; return `<path d="M${x1} ${y1}L${(x2 - L * .7 * Math.cos(a)).toFixed(1)} ${(y2 - L * .7 * Math.sin(a)).toFixed(1)}" class="${c}" stroke-width="${w}"/><path d="M${x2} ${y2}L${p(.45)}L${p(-.45)}Z" class="${c} hd"/>`; };
  const vn = x => String(x).replace('.', ',').replace('-', '−');
  const plus = (x, y) => `<circle cx="${x}" cy="${y}" r="13" class="res"/>` + ln(`M${x - 6} ${y}h12M${x} ${y - 6}v12`);
  const dl = (x, y0, y1) => ln(`M${x} ${y0}V${y1}`) + `<rect x="${x - 17}" y="${(y0 + y1) / 2 - 14}" width="34" height="28" rx="5" class="res"/>` + tx(x, (y0 + y1) / 2 + 5, 'D', 'bo in');
  const last = L => L.reduce((m, v, i) => v ? i : m, 0);

  /* Cột bộ cộng ở x = X, nhận nhánh nhân hệ số từ đường trễ ở x = M. c[i] là hệ số ở hàng i. */
  const side = (c, X, M, Y, from) => {
    const n = last(c), d = X < M ? 1 : -1, sum = i => i ? i < n && !!c[i] : from || !!c[0]; let s = '';
    for (let i = n; i >= 1; i--) {
      if (c[i]) s += (i < n ? ar(M, Y(i), X + 13 * d, Y(i)) : ln(`M${M} ${Y(i)}H${X}`) + ar(M, Y(i), (X + M) / 2 - 22 * d, Y(i))) + tx((X + M) / 2 + (i < n ? 6 * d : 0), Y(i) - 8, vn(c[i]), 'e bo');
      s += (sum(i - 1) ? ar(X, Y(i) - (sum(i) ? 13 : 0), X, Y(i - 1) + 13) : ln(`M${X} ${Y(i) - (sum(i) ? 13 : 0)}V${Y(i - 1)}`)) + (sum(i) ? plus(X, Y(i)) : '');
    }
    return s;
  };
  /* Dạng trực tiếp II. b là hệ số nhánh thuận b0, b1..., a là hệ số ghi trên nhánh hồi tiếp (đã đổi dấu). */
  const df2 = (b, a, y = 'y[n]') => {
    const n = Math.max(b.length - 1, a.length), Y = i => 40 + i * 66, A = 170, M = 320, B = 470; let s = '';
    for (let i = 1; i <= n; i++) s += dl(M, Y(i - 1), Y(i));
    s += side([0, ...a], A, M, Y, 1) + side(b, B, M, Y) + tx(36, Y(0) + 5, 'x[n]') + ar(60, Y(0), A - 13, Y(0)) + ln(`M${A + 13} ${Y(0)}H${M}`) + plus(A, Y(0));
    s += b[0] ? ar(M, Y(0), B - 13, Y(0)) + tx((M + B) / 2, Y(0) - 8, vn(b[0]), 'e bo') + plus(B, Y(0)) + ar(B + 13, Y(0), 570, Y(0)) : ar(B, Y(0), 570, Y(0));
    return svg(Y(n) + 26, s + tx(604, Y(0) + 5, y));
  };
  /* Dạng trực tiếp I. */
  const df1 = (b, a) => {
    const n = Math.max(b.length - 1, a.length), Y = i => 40 + i * 66, Q = 130, A = 262, B = 388, M = 520; let s = '';
    for (let i = 1; i < b.length; i++) s += dl(Q, Y(i - 1), Y(i));
    for (let i = 1; i <= a.length; i++) s += dl(M, Y(i - 1), Y(i));
    s += side(b, A, Q, Y) + side([0, ...a], B, M, Y, 1) + tx(36, Y(0) + 5, 'x[n]') + ln(`M60 ${Y(0)}H${Q}`) + ar(Q, Y(0), A - 13, Y(0)) + tx((Q + A) / 2, Y(0) - 8, vn(b[0]), 'e bo') + plus(A, Y(0)) + ar(A + 13, Y(0), B - 13, Y(0)) + plus(B, Y(0)) + ar(B + 13, Y(0), 580, Y(0)) + tx(608, Y(0) + 5, 'y[n]');
    return svg(Y(n) + 26, s);
  };
  /* Phổ vạch. Mỗi khung: n tên trục đứng, L [[tần số chia π, chiều cao, nhãn chiều cao]]. */
  const spec = R => {
    const m = Math.max(...R.flatMap(r => r.L.map(l => Math.abs(l[0])))) * 1.18, X = v => 310 + v / m * 260; let s = '';
    R.forEach((r, k) => {
      const y = 118 + k * 140, H = Math.max(...R.flatMap(q => q.L.map(l => l[1])));
      s += ar(30, y, 596, y, 'w', 1.6) + ar(310, y, 310, y - 100, 'w', 1.6) + tx(310, y - 104, r.n, 'bo') + tx(612, y + 5, 'Ω');
      for (const [v, h, t] of r.L) s += ar(X(v), y, X(v), y - h / H * 62, 'e', 3) + tx(X(v) + (v ? 0 : 8), y - h / H * 62 - 8, t, 'e bo', v ? 'middle' : 'start') + tx(X(v), y + 18, v ? `${vn(v)}π` : '0');
    });
    return svg(R.length * 140 + 6, s);
  };
  /* Đồ thị liên tục. x, y: khoảng vẽ. L các đường gấp khúc, I các xung [t, cao, nhãn], xt và yt các vạch chia, dash các đường nét đứt. */
  const plot = o => {
    const [x0, x1] = o.x, [y0, y1] = o.y, h = o.h || 210, X = v => 50 + (v - x0) / (x1 - x0) * 530, Y = v => h - 34 - (v - y0) / (y1 - y0) * (h - 72), P = L => L.map(([a, b], i) => `${i ? 'L' : 'M'}${X(a).toFixed(1)} ${Y(b).toFixed(1)}`).join('');
    const low = v => (o.L || []).some(L => L.some(([a, b]) => a === v && b < 0)) || (o.I || []).some(([a, b]) => a === v && b < 0);
    let s = ar(34, Y(0), 604, Y(0), 'w', 1.6) + ar(X(0), h - 14, X(0), 22, 'w', 1.6) + tx(X(0), 15, o.n, 'bo') + tx(616, Y(0) + 5, o.v || 't');
    for (const L of o.dash || []) s += ln(P(L), 'dm', 'stroke-dasharray="6 5"');
    for (const v of o.xt || []) s += ln(`M${X(v)} ${Y(0) - 4}v8`) + tx(X(v) + (v ? 0 : -9), Y(0) + (low(v) ? -9 : 20), vn(v));
    for (const [v, t, r] of o.yt || []) s += ln(`M${X(0) - 4} ${Y(v)}h8`) + tx(X(0) + (r ? 9 : -9), Y(v) + (r ? 5 : -4), t ?? vn(v), '', r ? 'start' : 'end');
    for (const L of o.L || []) s += ln(P(L), 'e', 'stroke-width="3.2" stroke-linejoin="round"');
    for (const [v, a, t] of o.I || []) s += ar(X(v), Y(0), X(v), Y(a), 'pos', 3) + tx(X(v), Y(a) + (a > 0 ? -7 : 18), t, 'pos bo');
    return svg(h, s);
  };
  /* Dãy rời rạc bắt đầu từ n0. */
  const stem = (n0, v, n) => {
    const H = Math.max(1, ...v), G = Math.min(0, ...v), k = 128 / (H - G), y = 40 + H * k, a = Math.min(n0, 0) - 1, w = Math.max(n0 + v.length, 1) - a + 1, X = i => 60 + (i - a) / w * 510;
    return svg(214, ar(34, y, 604, y, 'w', 1.6) + ar(X(0), 196, X(0), 24, 'w', 1.6) + tx(X(0) + 8, 20, n, 'bo', 'start') + tx(616, y + 5, 'n') + v.map((c, i) => { const p = X(n0 + i); return ln(`M${p} ${y}V${y - c * k}`, 'e', 'stroke-width="3"') + `<circle cx="${p}" cy="${y - c * k}" r="5" class="e hd"/>` + tx(p + (n0 + i ? 0 : 11), y - c * k + (c < 0 ? 20 : -10), vn(c), 'e bo', n0 + i ? 'middle' : 'start') + (c < 0 ? tx(p - (n0 + i ? 0 : 10), y - 7, vn(n0 + i)) : tx(p - (n0 + i ? 0 : 10), y + 18, vn(n0 + i))); }).join(''));
  };
  const cross = (x, y) => ln(`M${x - 7} ${y - 7}l14 14m0 -14l-14 14`, 'e', 'stroke-width="3"'), ring = (x, y) => `<circle cx="${x}" cy="${y}" r="7" class="b" stroke-width="3"/>`;
  /* Mặt phẳng z. P cực, Z không: [phần thực, phần ảo, nhãn]. roc [bán kính trong, ngoài], ngoài 0 nghĩa là ra tới vô cùng. */
  const zp = o => {
    const k = 100 / o.R, X = x => 320 + x * k, Y = y => 132 - y * k, c = r => `M${320 - r * k} 132a${r * k} ${r * k} 0 1 0 ${2 * r * k} 0a${r * k} ${r * k} 0 1 0 ${-2 * r * k} 0Z`;
    return svg(264, (o.roc ? `<path d="${o.roc[1] ? c(o.roc[1]) : 'M150 8H490V256H150Z'}${o.roc[0] ? c(o.roc[0]) : ''}" class="zone" fill-rule="evenodd"/>` : '') + ln(c(1), 'dm', 'stroke-dasharray="6 5"') + ar(130, 132, 520, 132, 'w', 1.6) + ar(320, 258, 320, 12, 'w', 1.6) + tx(540, 137, 'Re') + tx(340, 20, 'Im') + (o.up ? tx(X(1) + 7, 122, '1', '', 'start') : tx(X(1) - 5, 150, '1', '', 'end'))
      + (o.Z || []).map(([x, y, t]) => ring(X(x), Y(y)) + tx(X(x) + 12, Y(y) + (y < 0 ? 18 : -10), t, 'b bo', 'start')).join('') + (o.P || []).map(([x, y, t]) => cross(X(x), Y(y)) + tx(X(x), Y(y) + (y > 0 ? -13 : 25), t, 'e bo')).join('') + tx(570, 226, '× cực', 'e bo') + tx(570, 248, '○ không', 'b bo'));
  };
  /* Mặt phẳng s. roc [từ, đến] theo phần thực, bỏ trống là vô cùng. */
  const sp = o => {
    const k = 200 / o.R, X = x => 320 + x * k, Y = y => 122 - y * k;
    return svg(244, (o.roc ? `<rect x="${o.roc[0] == null ? 90 : X(o.roc[0])}" y="14" width="${(o.roc[1] == null ? 550 : X(o.roc[1])) - (o.roc[0] == null ? 90 : X(o.roc[0]))}" height="216" class="zone"/>` : '') + ar(80, 122, 566, 122, 'w', 1.6) + ar(320, 236, 320, 12, 'w', 1.6) + tx(586, 127, 'Re') + tx(338, 20, 'Im')
      + (o.Z || []).map(([x, y, t]) => ring(X(x), Y(y)) + tx(X(x) + 4, Y(y) - 14, t, 'b bo', 'start')).join('') + (o.P || []).map(([x, y, t]) => cross(X(x), Y(y)) + tx(X(x) + (x ? 0 : -14), Y(y) + (y > 0 ? -13 : 25), t, 'e bo')).join('') + tx(570, 206, '× cực', 'e bo') + tx(570, 228, '○ không', 'b bo'));
  };
  const f = (n, cap, svg) => { STUDY.fig[n] = { cap, svg }; };
  const D2 = 'Mỗi ô D trễ một nhịp. Nhánh bên trái là hồi tiếp, lấy hệ số vế y đổi dấu. Nhánh bên phải là hệ số vế x.';

  /* Đề cuối kỳ */
  f('th251x', 'Đồ thị X(jΩ) trong đề 20251, vẽ lại theo đề.', () => plot({ x: [-3.6, 5.8], y: [0, 2.3], n: 'X(jΩ)', v: 'Ω', L: [[[-3, 0], [-3, 2], [-1, 0], [1, 2], [3, 0], [5, 2], [5, 0]]], xt: [-3, -1, 1, 3, 5], yt: [[2]], dash: [[[-3, 2], [5, 2]]] }));
  f('th251am', 'Vạch ở ±50π tách đôi quanh ±180π, chiều cao còn một nửa.', () => spec([{ n: '|X(jΩ)|', L: [[-50, 2, 'π'], [50, 2, 'π']] }, { n: '|Y(jΩ)|', L: [[-230, 1, 'π/2'], [-130, 1, 'π/2'], [130, 1, 'π/2'], [230, 1, 'π/2']] }]));
  f('th241so', 'Sơ đồ khối loại II trong đề 20241, vẽ lại theo đề.', () => df2([.5, 2.5, -.5], [-1.5, -.5]));
  f('th241am', 'Vạch ở ±60π dời tới ±200π ± 60π, chiều cao còn một nửa.', () => spec([{ n: '|X(jΩ)|', L: [[-60, 2, '2π'], [60, 2, '2π']] }, { n: '|Y(jΩ)|', L: [[-260, 1, 'π'], [-140, 1, 'π'], [140, 1, 'π'], [260, 1, 'π']] }]));
  f('th241y', 'Trong đoạn (−1; 1) đầu ra dao động, sau t = 1 thì giữ nguyên giá trị (sin 4)/2.', () => { const L = [[-1.8, 0], [-1, 0]]; for (let i = 1; i <= 60; i++) { const t = -1 + i / 30; L.push([t, (Math.sin(4 * t) + Math.sin(4)) / 4]); } L.push([2.4, Math.sin(4) / 2]); return plot({ x: [-1.9, 2.5], y: [-.55, .2], n: 'y(t)', L: [L], xt: [-1, 1, 2], yt: [[-.378, '−0,38', 1]] }); });
  f('th232y', 'Hai xung vuông cùng độ rộng 7 chập với nhau thành tam giác, đỉnh bằng 7.', () => plot({ x: [-8.5, 8.5], y: [0, 7.6], n: 'y(t)', L: [[[-8.5, 0], [-7, 0], [0, 7], [7, 0], [8.5, 0]]], xt: [-7, 7], yt: [[7]] }));
  f('th232s', 'Đáp ứng nhảy là tổng cộng dồn của h[n].', () => stem(-2, [2, 2, -1, 0, -1, 2, 2, 0], 's[n]'));
  f('th232r', 'Miền hội tụ nằm trong đường tròn đơn vị (nét đứt), bỏ điểm z = 0. Đường tròn đơn vị không nằm trong vùng tô.', () => zp({ R: 1.5, P: [[-1, 0, '−1']], roc: [.05, 1] }));
  f('th211y', 'Xung rộng 5 chập với xung rộng 10 thành hình thang, mặt trên cao 5.', () => plot({ x: [-7, 12], y: [0, 5.8], n: 'y(t)', L: [[[-7, 0], [-5, 0], [0, 5], [5, 5], [10, 0], [12, 0]]], xt: [-5, 5, 10], yt: [[5]] }));
  f('th211so', D2, () => df2([-2, -1, 3.5], [-.5, 1.5]));
  f('th211x', 'Hằng số −3 cho một vạch ở Ω = 0. Thừa số j chỉ đổi pha, không đổi biên độ.', () => spec([{ n: '|X(jΩ)|', L: [[-40, 1, 'π'], [0, 3.4, '6π'], [40, 1, 'π']] }]));
  f('th203y', 'y[n] của đề 20203, câu 1a.', () => stem(-4, [1, -2, -2, 4, -2, 1.5, 0, 0, .5], 'y[n]'));
  f('th203p', 'Cực kép ở 2 nằm ngoài đường tròn đơn vị (nét đứt).', () => zp({ R: 2.4, P: [[2, 0, '2 (kép)'], [-.5, 0, '−0,5']], Z: [[1, 1, '1 + j'], [1, -1, '1 − j']] }));
  f('th203so', D2 + ' Hệ số b0 bằng 0 nên không có nhánh trên cùng.', () => df2([0, .5, -1, 1], [3.5, -2, -2]));
  f('th202y', 'Xung rộng 6 chập với xung rộng 13 thành hình thang, mặt trên cao 6.', () => plot({ x: [-7, 16], y: [0, 7], n: 'y(t)', L: [[[-7, 0], [-5, 0], [1, 6], [8, 6], [14, 0], [16, 0]]], xt: [-5, 1, 8, 14], yt: [[6]] }));
  f('th202so', D2, () => df2([2.5, -1, 4.5], [-1.5, -.5]));
  f('th202am', 'fc = 90 Hz tức là 180π rad/s. Vạch ±60π dời tới 180π ± 60π.', () => spec([{ n: '|X(jΩ)|', L: [[-60, 2, 'π'], [60, 2, 'π']] }, { n: '|Y(jΩ)|', L: [[-240, 1, 'π/2'], [-120, 1, 'π/2'], [120, 1, 'π/2'], [240, 1, 'π/2']] }]));
  f('th192r', 'Vùng tô chứa đường tròn đơn vị (nét đứt) nên hệ thống ổn định.', () => zp({ R: 1.9, P: [[-1.5, 0, '−1,5']], roc: [.05, 1.5] }));
  f('th162y', 'Hai bản của x(t): một bản dời trái 1 và nhân 2, một bản dời phải 2 và đổi dấu.', () => plot({ x: [-1.8, 4.8], y: [-5.6, 10.6], h: 270, n: 'y(t)', L: [[[-1, 0], [-1, 2], [0, 0], [0, 6], [1, 10], [1, 0], [2, 0], [2, -1], [3, 0], [3, -3], [4, -5], [4, 0]]], xt: [-1, 1, 2, 3, 4], yt: [[6], [10], [-5]] }));
  f('th162so', 'Đầu ra là y[n−2] vì hệ thống không nhân quả, phải trễ thêm hai nhịp mới thực hiện được.', () => df2([-1, -.75, 0, 1, 3.75, 3], [-.75], 'y[n−2]'));
  f('th162p', 'Ba cực: 0 và −2 ± j. Một điểm không ở 1/4.', () => sp({ R: 2.6, P: [[0, 0, '0'], [-2, 1, '−2 + j'], [-2, -1, '−2 − j']], Z: [[.25, 0, '1/4']] }));

  /* Đề giữa kỳ */
  f('gk261x', 'Tín hiệu x(t) trong đề giữa kỳ 20261, câu 3.', () => plot({ x: [-1, 3], y: [0, 2.3], n: 'x(t)', L: [[[-1, 0], [0, 0], [2, 2], [2, 0], [3, 0]]], xt: [1, 2], yt: [[2]], dash: [[[0, 2], [2, 2]]] }));
  f('gk261y', 'Đoạn thẳng −1 − t trên [−3; −1] và một xung âm diện tích 1 ở t = 3.', () => plot({ x: [-3.8, 4], y: [-1.3, 2.3], n: 'y(t)', L: [[[-3.8, 0], [-3, 0], [-3, 2], [-1, 0], [4, 0]]], xt: [-3, -1, 3], yt: [[2]], I: [[3, -1, '(−1)']] }));
  f('gk261so1', 'Loại I: bên trái trễ x[n], bên phải trễ y[n].', () => df1([1, -3], [.5, -.5]));
  f('gk261so2', 'Loại II dùng chung một dãy trễ nên chỉ cần 2 ô D.', () => df2([1, -3], [.5, -.5]));
  f('gk252x', 'Tín hiệu x(t) trong đề giữa kỳ 20252, câu 3.', () => plot({ x: [-1, 4], y: [0, 1.25], n: 'x(t)', L: [[[-1, 0], [1, 0], [1, 1], [3, 0], [4, 0]]], xt: [1, 2, 3], yt: [[1]] }));
  f('gk252y', 'Đoạn thẳng 4 + 2t trên [−2; −1] và một xung diện tích 1/2 ở t = 2.', () => plot({ x: [-3, 3], y: [0, 2.3], n: 'y(t)', L: [[[-3, 0], [-2, 0], [-1, 2], [-1, 0], [3, 0]]], xt: [-2, -1, 2], yt: [[2]], I: [[2, 1.2, '(1/2)']] }));
  f('gk242so', 'Hệ số nhánh trái lấy từ vế y đổi dấu.', () => df2([1, -.5], [1.5, .5]));
  f('gk242so2', 'Sơ đồ loại II trong đề giữa kỳ 20242, vẽ lại theo đề.', () => df2([.5, 0, -.5], [1.5, -2]));

  f('gk261de', 'Sơ đồ khối trong đề giữa kỳ 20261, vẽ lại theo đề.', () => { const Y = i => 40 + i * 66; return svg(198, side([0, .5, -.5], 290, 460, Y, 1) + dl(150, Y(0), Y(1)) + dl(460, Y(0), Y(1)) + dl(460, Y(1), Y(2)) + ar(150, Y(1), 277, Y(1)) + tx(210, Y(1) - 8, '−3', 'e bo') + tx(36, Y(0) + 5, 'x[n]') + ar(60, Y(0), 277, Y(0)) + plus(290, Y(0)) + ar(303, Y(0), 570, Y(0)) + tx(604, Y(0) + 5, 'y[n]')); });
  const tri = R => svg(R.length * 136 - 8, R.map((r, k) => { const y = 104 + k * 136, X = v => 310 + v * 250 / r.m; return ar(40, y, 590, y, 'w', 1.6) + ar(310, y, 310, y - 84, 'w', 1.6) + tx(310, y - 88, r.n, 'bo') + tx(608, y + 5, r.v) + r.c.map(c => ln(`M${X(c - r.w)} ${y}L${X(c)} ${y - r.h * 60}L${X(c + r.w)} ${y}`, 'e', 'stroke-width="3"')).join('') + tx(X(r.c.at(-1)) + 14, y - r.h * 60 + 2, r.t, 'e bo', 'start') + r.x.map(([v, t]) => ln(`M${X(v)} ${y - 4}v8`) + tx(X(v), y + 19, t)).join(''); }).join(''));
  f('th11x', 'Phổ X(jΩ) của tín hiệu vào trong đề 2011, câu 3.', () => tri([{ n: 'X(jΩ)', v: 'Ω', m: 55, w: 10, c: [0], h: 1, t: '1', x: [[-10, '−10π'], [10, '10π']] }]));
  f('th11am', 'Trên: phổ sau điều biên. Dưới: phổ của dãy sau lấy mẫu 50 Hz, trục tần số chia cho 50.', () => tri([{ n: 'Y(jΩ)', v: 'Ω', m: 55, w: 10, c: [-30, 30], h: .6, t: '1/2', x: [[-40, '−40π'], [-20, '−20π'], [20, '20π'], [40, '40π']] }, { n: 'Dạng phổ của y[n]', v: 'ω', m: 1.1, w: .2, c: [-.6, .6], h: .6, t: '', x: [[-1, '−π'], [-.8, '−0,8π'], [-.4, '−0,4π'], [.4, '0,4π'], [.8, '0,8π'], [1, 'π']] }]));
  f('th11so', 'Sơ đồ trong đề 2011, câu 5, vẽ lại theo đề: ba nhánh song song.', () => svg(250, tx(34, 105, 'x[n]') + ln('M58 100H120M120 40V170') + ln('M120 40H520') + ar(520, 40, 520, 87) + tx(300, 32, '5', 'e bo') + ar(120, 100, 207, 100) + tx(165, 92, '3', 'e bo') + plus(220, 100) + ln('M233 100H420') + '<rect x="290" y="86" width="34" height="28" rx="5" class="res"/>' + tx(307, 105, 'D', 'bo in') + ar(420, 100, 507, 100) + ln('M380 100V134H220') + ar(220, 134, 220, 113) + tx(354, 127, '−1/3', 'e bo') + plus(520, 100) + ar(533, 100, 590, 100) + tx(612, 105, 'y[n]')
    + ar(120, 170, 207, 170) + plus(220, 170) + ar(233, 170, 407, 170) + plus(420, 170) + ln('M433 170H520') + ar(520, 170, 520, 113) + dl(320, 170, 228) + ln('M220 228H420') + ar(220, 228, 220, 183) + ar(420, 228, 420, 183) + tx(270, 220, '1/2', 'e bo') + tx(370, 220, '2', 'e bo')));

  /* Hình nền tảng */
  f('thconv', 'y[n] của ví dụ trong slide: x[n] có 4 mẫu, h[n] có 4 mẫu nên y[n] có 7 mẫu.', () => stem(-1, [1, 1.75, 2.25, 2.5, 1.5, .75, .25], 'y[n]'));
  f('thrc', 'Tụ nạp trong 2 giây rồi xả. Đỉnh ở t = 2 bằng 1 − e⁻² ≈ 0,86.', () => { const L = [[-1, 0], [0, 0]]; for (let i = 1; i <= 80; i++) { const t = i * .075; L.push([t, t < 2 ? 1 - Math.exp(-t) : Math.exp(-t) * (Math.exp(2) - 1)]); } return plot({ x: [-1, 6], y: [0, 1.1], n: 'y(t)', L: [L], dash: [[[0, 1], [2, 1], [2, 0]]], xt: [1, 2, 3, 4], yt: [[1]] }); });
  f('thalias', 'Lấy mẫu làm phổ gốc lặp lại quanh các bội của Ωs. Các bản sao chạm nhau là chồng phổ.', () => plot({ x: [-6.4, 6.4], y: [0, 1.3], n: 'Xs(jΩ)', v: 'Ω', L: [-4, 0, 4].map(c => [[c - 1.5, 0], [c, 1], [c + 1.5, 0]]), xt: [], yt: [[1, '1/Ts']], dash: [[[2, 0], [2, 1.1]], [[-2, 0], [-2, 1.1]]] }));

  /* Hình của các bài học lý thuyết (et2060e-lythuyet.js). ctl là thanh kéo, out là dòng chữ đổi theo thanh kéo. */
  const g = (n, o) => { STUDY.fig[n] = o; };
  const num = (x, d = 2) => vn(+x.toFixed(d)), curve = (h, a, b, n = 160) => Array.from({ length: n + 1 }, (_, i) => { const t = a + (b - a) * i / n; return [t, h(t)]; });
  const fill = (d, c) => `<path d="${d}" class="${c}" stroke="none"/>`;

  /* x(t) mẫu: đường dốc từ 0 lên 2 trên [0; 2], nhìn là biết đã bị lật hay chưa. */
  const HS = [-2, -1, -.5, .5, 1, 2];
  g('lsTime', {
    cap: 'Nét đứt là x(t) gốc, nét liền là x(at + b). Kéo để xem hình lật, co và dời.',
    ctl: [{ k: 'a', n: 'Hệ số a', min: 0, max: 5, step: 1, v: 5, f: v => vn(HS[v]) }, { k: 'b', n: 'Số b', min: -2, max: 2, step: 1, v: 1, f: v => vn(v) }],
    svg: v => { const a = HS[v.a], q = t => (t - v.b) / a, A = q(0), B = q(2), L = a > 0 ? [[-9, 0], [A, 0], [B, 2], [B, 0], [9, 0]] : [[-9, 0], [B, 0], [B, 2], [A, 0], [9, 0]]; return plot({ x: [-9, 9], y: [0, 2.4], n: 'x(at + b)', dash: [[[0, 0], [2, 2], [2, 0]]], L: [L], xt: [...new Set([-8, -6, -4, -2, 2, 4, 6, 8])], yt: [[2]] }); },
    out: v => { const a = HS[v.a], q = t => (t - v.b) / a, w = []; if (v.b) w.push(`dời ${v.b > 0 ? 'trái' : 'phải'} ${Math.abs(v.b)}`); if (a < 0) w.push('lật quanh trục đứng'); if (Math.abs(a) > 1) w.push(`co hẹp ${vn(Math.abs(a))} lần`); if (Math.abs(a) < 1) w.push(`giãn rộng ${vn(1 / Math.abs(a))} lần`); return `Theo thứ tự: ${w.join(', rồi ') || 'giữ nguyên'}. Điểm 0 của x đi tới t = ${num(q(0))}, điểm 2 đi tới t = ${num(q(2))}.`; },
  });

  f('lsCoBan', 'Bậc thang u(t), xung δ(t) và dốc r(t). Mũi tên của δ ghi diện tích, không phải chiều cao.', () => {
    const one = (x, n, s) => ar(x - 84, 120, x + 92, 120, 'w', 1.6) + ar(x, 140, x, 26, 'w', 1.6) + tx(x + 10, 30, n, 'bo', 'start') + tx(x + 90, 139, 't') + tx(x - 10, 138, '0') + s;
    return svg(150, one(108, 'u(t)', ln('M30 120H108V66H186', 'e', 'stroke-width="3.2"') + tx(97, 71, '1', '', 'end')) + one(320, 'δ(t)', ar(320, 120, 320, 58, 'pos', 3.4) + tx(334, 68, '1', 'pos bo', 'start')) + one(532, 'r(t)', ln('M450 120H532L610 42', 'e', 'stroke-width="3.2"')));
  });

  f('lsBatBien', 'Hai đường đi ra cùng một kết quả với mọi đầu vào thì hệ thống bất biến theo thời gian.', () => {
    const bx = (x, y, t, w = 118) => `<rect x="${x}" y="${y - 21}" width="${w}" height="42" rx="10" class="res"/>` + tx(x + w / 2, y + 5, t, 'in');
    const row = (y, n, a, b, o) => tx(20, y - 34, n, 'bo', 'start') + tx(40, y + 5, 'x[n]') + ar(66, y, 118, y) + bx(120, y, a) + ar(238, y, 298, y) + bx(300, y, b) + ar(418, y, 476, y) + tx(550, y + 5, o, 'e bo');
    return svg(196, row(58, 'Dời trước, qua hệ sau', 'dời n₀', 'hệ thống T', 'T{x[n − n₀]}') + row(154, 'Qua hệ trước, dời sau', 'hệ thống T', 'dời n₀', 'y[n − n₀]'));
  });

  /* Tích chập rời rạc, ví dụ slide chương 2 trang 6. */
  const CX = [1, 1, 1, 1], CH = [1, .75, .5, .25], cy = n => CX.reduce((s, x, i) => s + x * (CH[n - (i - 1)] || 0), 0);
  g('lsChap', {
    cap: 'Ví dụ trong slide: x[n] = {1; 1; 1; 1} bắt đầu ở n = −1, h[n] = {1; 0,75; 0,5; 0,25} bắt đầu ở n = 0.',
    ctl: [{ k: 'n', n: 'Đang tính y tại n', min: -2, max: 6, step: 1, v: 1, f: v => vn(v) }],
    svg: v => {
      const X = i => 200 + i * 44; let s = '';
      const row = (y, k, name, get, c, on) => { s += ar(24, y, 604, y, 'w', 1.6) + tx(24, y - 52, name, 'bo', 'start') + tx(616, y + 5, c === 'b' ? 'n' : 'k'); for (let i = -4; i <= 8; i++) { const h = get(i), hot = on(i); s += tx(X(i), y + 18, vn(i), i ? '' : 'bo'); if (h) s += ln(`M${X(i)} ${y}V${y - h * k}`, c, `stroke-width="${hot ? 5 : 3}"${hot ? '' : ' opacity=".45"'}`) + `<circle cx="${X(i)}" cy="${y - h * k}" r="${hot ? 6 : 4.5}" class="${c} hd"${hot ? '' : ' opacity=".45"'}/>`; } };
      const x = i => CX[i + 1] || 0, h = i => CH[v.n - i] || 0;
      row(78, 48, 'x[k]', x, 'e', i => x(i) && h(i)); row(178, 48, `h[${vn(v.n)} − k]`, h, 'pos', i => x(i) && h(i)); row(286, 24, 'y[n]', cy, 'b', i => i === v.n);
      return svg(312, s);
    },
    out: v => { const L = []; for (let i = -1; i <= 2; i++) { const h = CH[v.n - i]; if (h) L.push(`1·${vn(h)}`); } return `y[${vn(v.n)}] = ${L.length ? `${L.join(' + ')} = <b>${num(cy(v.n))}</b>` : '<b>0</b>, hai dãy không chồng lên nhau'}.`; },
  });

  /* Tích chập liên tục, ví dụ slide chương 2 trang 11. */
  const yt = t => t <= 0 ? 0 : t < 2 ? 1 - Math.exp(-t) : Math.exp(-t) * (Math.exp(2) - 1);
  g('lsChapT', {
    cap: 'Ví dụ mạch RC trong slide: x(t) = u(t) − u(t − 2), h(t) = e⁻ᵗu(t). Phần tô là x(τ)h(t − τ), diện tích của nó là y(t).',
    ctl: [{ k: 't', n: 'Thời điểm t', min: -1, max: 5, step: .25, v: 1.5, f: v => vn(v) }],
    svg: v => {
      const X = t => 170 + t * 78, Y = a => 112 - a * 72, Z = a => 262 - a * 72, t = v.t, p = (L, y) => L.map(([a, b], i) => `${i ? 'L' : 'M'}${X(a).toFixed(1)} ${y(b).toFixed(1)}`).join('');
      const h = curve(u => Math.exp(u - t), -2, t, 90), a = 0, b = Math.min(t, 2);
      const tk = (y, L) => L.map(q => ln(`M${X(q)} ${y - 4}v8`) + tx(X(q), y + 19, q)).join('');
      return svg(290, (b > a ? fill(p([[a, 0], ...curve(u => Math.exp(u - t), a, b, 40), [b, 0]], Y) + 'Z', 'fa') : '') + ar(10, 112, 604, 112, 'w', 1.6) + ar(X(0), 126, X(0), 18, 'w', 1.6) + tx(616, 117, 'τ') + ln(p([[0, 0], [0, 1], [2, 1], [2, 0]], Y), 'e', 'stroke-width="3"') + ln(p([...h, [t, 0]], Y), 'pos', 'stroke-width="3"') + tx(X(2) + 8, 38, 'x(τ)', 'e bo', 'start') + tx(X(-2) + 2, 92, 'h(t − τ)', 'pos bo', 'start') + tk(112, [1, 2, 3, 4, 5]) + tx(X(0) - 8, 131, '0')
        + ar(10, 262, 604, 262, 'w', 1.6) + ar(X(0), 274, X(0), 168, 'w', 1.6) + tx(616, 267, 't') + tx(X(0) + 8, 174, 'y(t)', 'bo', 'start') + ln(p([[-2, 0], [0, 0], ...curve(yt, .02, 5.4, 120)], Z), 'b', 'stroke-width="3"') + tk(262, [1, 2, 3, 4, 5]) + ln(`M${X(t)} 262V${Z(yt(t))}`, 'dm', 'stroke-dasharray="5 4"') + `<circle cx="${X(t)}" cy="${Z(yt(t))}" r="6.5" class="b hd"/>`);
    },
    out: v => v.t <= 0 ? `t = ${vn(v.t)}: chưa chồng lên nhau, y = <b>0</b>.` : v.t < 2 ? `t = ${vn(v.t)}: chồng từ 0 tới t, y = 1 − e<sup>−t</sup> = <b>${num(yt(v.t))}</b>.` : `t = ${vn(v.t)}: chồng từ 0 tới 2, y = e<sup>−t</sup>(e<sup>2</sup> − 1) = <b>${num(yt(v.t))}</b>.`,
  });

  f('lsThang', 'Xung rộng 3 chập xung rộng 5. Đầu bằng tổng hai đầu, cuối bằng tổng hai cuối, cao bằng độ rộng nhỏ hơn.', () => plot({ x: [-2.4, 8.4], y: [0, 3.5], n: 'y(t)', L: [[[-2.4, 0], [-1, 0], [2, 3], [4, 3], [7, 0], [8.4, 0]]], xt: [-1, 2, 4, 7], yt: [[3]], dash: [[[2, 0], [2, 3]], [[4, 0], [4, 3]]] }));

  f('lsSo1', 'Loại I của phương trình ví dụ: nửa trái trễ x, nửa phải trễ y.', () => df1([2, 1, 3], [.5, .25]));
  f('lsSo2', 'Loại II của cùng phương trình đó: hai dãy trễ gộp làm một, chỉ còn 2 ô D.', () => df2([2, 1, 3], [.5, .25]));

  /* Chuỗi Fourier của xung vuông rộng T/2, cao 1. */
  g('lsHai', {
    cap: 'Cộng dần các hài của xung vuông tuần hoàn (nét đứt), độ rộng xung bằng nửa chu kỳ.',
    ctl: [{ k: 'n', n: 'Cộng tới hài bậc', min: 0, max: 25, step: 1, v: 3, f: v => v }],
    svg: v => { const S = t => { let s = .5; for (let k = 1; k <= v.n; k++) s += 2 * Math.sin(k * Math.PI / 2) / (k * Math.PI) * Math.cos(2 * Math.PI * k * t); return s; }; return plot({ x: [-1.3, 1.3], y: [-.15, 1.25], n: 'x(t)', dash: [[[-1.3, 0], [-1.25, 0], [-1.25, 1], [-.75, 1], [-.75, 0], [-.25, 0], [-.25, 1], [.25, 1], [.25, 0], [.75, 0], [.75, 1], [1.25, 1], [1.25, 0], [1.3, 0]]], L: [curve(S, -1.3, 1.3, 420)], xt: [], yt: [[1]] }); },
    out: v => { let p = .25; for (let k = 1; k <= v.n; k++) p += 2 * (Math.sin(k * Math.PI / 2) / (k * Math.PI)) ** 2; return `Tổng này giữ được <b>${num(p / .5 * 100, 1)}%</b> công suất của tín hiệu. Hài bậc chẵn (khác 0) bằng 0 nên kéo qua số chẵn hình không đổi.`; },
  });

  g('lsSinc', {
    cap: 'Trên: xung vuông cao 1, rộng T₀. Dưới: phổ biên độ của nó.',
    ctl: [{ k: 'w', n: 'Độ rộng T₀', min: .5, max: 4, step: .5, v: 1, f: v => vn(v) }],
    svg: v => {
      const w = v.w, X = t => 320 + t * 60, U = q => 320 + q * 13.5, S = q => Math.abs(q) < 1e-6 ? w : Math.abs(2 * Math.sin(q * w / 2) / q), z = 2 * Math.PI / w;
      return svg(300, ar(34, 100, 604, 100, 'w', 1.6) + ar(320, 114, 320, 22, 'w', 1.6) + tx(330, 26, 'x(t)', 'bo', 'start') + tx(616, 105, 't') + ln(`M50 100H${X(-w / 2)}V48H${X(w / 2)}V100H590`, 'e', 'stroke-width="3.2"') + tx(X(w / 2), 118, vn(w / 2)) + tx(X(-w / 2), 118, vn(-w / 2))
        + ar(34, 262, 604, 262, 'w', 1.6) + ar(320, 276, 320, 148, 'w', 1.6) + tx(330, 154, '|X(jΩ)|', 'bo', 'start') + tx(616, 267, 'Ω') + ln(curve(S, -20, 20, 500).map(([a, b], i) => `${i ? 'L' : 'M'}${U(a).toFixed(1)} ${(262 - b / 4 * 98).toFixed(1)}`).join(''), 'pos', 'stroke-width="2.8"') + tx(U(z), 281, '2π/T₀') + tx(U(-z), 281, '−2π/T₀') + ln(`M${U(z)} 257v10M${U(-z)} 257v10`));
    },
    out: v => `Đỉnh cao T₀ = ${vn(v.w)}. Phổ về 0 lần đầu ở Ω = 2π/T₀ = <b>${num(2 * Math.PI / v.w)}</b> rad/s. Xung càng hẹp, phổ càng rộng.`,
  });

  g('lsDtft', {
    cap: 'Phổ biên độ của dãy M số 1 liên tiếp. Phần tô là một chu kỳ, từ −π tới π.',
    ctl: [{ k: 'm', n: 'Số mẫu M', min: 1, max: 10, step: 1, v: 5, f: v => v }],
    svg: v => { const M = v.m, X = q => 320 + q * 42, S = q => { const d = Math.sin(q / 2); return Math.abs(d) < 1e-6 ? M : Math.abs(Math.sin(q * M / 2) / d); }; return svg(196, `<rect x="${X(-Math.PI)}" y="30" width="${2 * Math.PI * 42}" height="124" class="zone"/>` + ar(34, 154, 604, 154, 'w', 1.6) + ar(320, 168, 320, 16, 'w', 1.6) + tx(330, 22, '|X|', 'bo', 'start') + tx(616, 159, 'ω') + ln(curve(S, -6.5, 6.5, 700).map(([a, b], i) => `${i ? 'L' : 'M'}${X(a).toFixed(1)} ${(154 - b / M * 104).toFixed(1)}`).join(''), 'e', 'stroke-width="2.8"') + [[-2, '−2π'], [-1, '−π'], [1, 'π'], [2, '2π']].map(([k, t]) => ln(`M${X(k * Math.PI)} 149v10`) + tx(X(k * Math.PI), 175, t)).join('') + tx(312, 48, M, '', 'end')); },
    out: v => v.m === 1 ? 'Chỉ có một mẫu, tức là δ[n]: phổ phẳng, bằng 1 ở mọi tần số.' : `Đỉnh cao ${v.m}, bằng tổng các mẫu. Phổ về 0 lần đầu ở ω = 2π/${v.m}. Đỉnh lặp lại tại ±2π vì phổ của dãy rời rạc có chu kỳ 2π.`,
  });

  /* Miền hội tụ của a^n u[n] và −a^n u[−n−1]. */
  g('lsRoc', {
    cap: 'Phần tô là miền hội tụ, nét đứt là đường tròn đơn vị, dấu × là cực z = a.',
    ctl: [{ k: 'a', n: 'Giá trị a', min: .3, max: 1.8, step: .1, v: .6, f: v => vn(v) }, { k: 's', n: 'Dãy', min: 0, max: 1, step: 1, v: 0, f: v => v ? 'bên trái' : 'bên phải' }],
    svg: v => zp({ R: 2, up: 1, P: [[v.a, 0, 'a']], roc: v.s ? [0, v.a] : [v.a, 0] }),
    out: v => { const a = vn(v.a), ok = v.s ? v.a > 1.001 : v.a < .999, on = Math.abs(v.a - 1) < .001; return `${v.s ? `−(${a})ⁿu[−n−1] hội tụ khi |z| &lt; ${a}` : `(${a})ⁿu[n] hội tụ khi |z| &gt; ${a}`}. Đường tròn đơn vị ${on ? 'trùng đúng biên' : ok ? 'nằm trong' : 'nằm ngoài'} miền hội tụ, nên dãy này ${ok ? '<b>có</b>' : '<b>không có</b>'} phổ X(e<sup>jω</sup>).`; },
  });
  const C3 = ['trong cùng', 'ở giữa', 'ngoài cùng'], YN = b => b ? '<b>có</b>' : '<b>không</b>';
  g('lsRoc3', {
    cap: 'Cùng một H(z) với hai cực 0,5 và 2. Mỗi miền hội tụ cho một h[n] khác nhau.',
    ctl: [{ k: 'r', n: 'Miền hội tụ', min: 0, max: 2, step: 1, v: 1, f: v => C3[v] }],
    svg: v => zp({ R: 2.6, up: 1, P: [[.5, 0, '0,5'], [2, 0, '2']], roc: [[0, .5], [.5, 2], [2, 0]][v.r] }),
    out: v => ['|z| &lt; 0,5: cả hai cực đều ra dãy bên trái.', '0,5 &lt; |z| &lt; 2: cực 0,5 ra dãy bên phải, cực 2 ra dãy bên trái.', '|z| &gt; 2: cả hai cực đều ra dãy bên phải.'][v.r] + ` Nhân quả: ${YN(v.r === 2)}. Ổn định: ${YN(v.r === 1)}.`,
  });
  g('lsRocS', {
    cap: 'Cùng một H(s) với hai cực −1 và 2. Phần tô là miền hội tụ, trục đứng là trục ảo.',
    ctl: [{ k: 'r', n: 'Miền hội tụ', min: 0, max: 2, step: 1, v: 1, f: v => ['bên trái', 'dải ở giữa', 'bên phải'][v] }],
    svg: v => sp({ R: 3.2, P: [[-1, 0, '−1'], [2, 0, '2']], roc: [[null, -1], [-1, 2], [2, null]][v.r] }),
    out: v => ['Re{s} &lt; −1: cả hai cực đều ra hàm bên trái, có u(−t).', '−1 &lt; Re{s} &lt; 2: cực −1 ra hàm bên phải, cực 2 ra hàm bên trái.', 'Re{s} &gt; 2: cả hai cực đều ra hàm bên phải, có u(t).'][v.r] + ` Nhân quả: ${YN(v.r === 2)}. Ổn định: ${YN(v.r === 1)}.`,
  });

  /* Chồng phổ: phổ gốc là tam giác, rộng tới 2πB. */
  g('lsMau', {
    cap: 'Phổ sau khi lấy mẫu: phổ gốc (tô đậm) lặp lại quanh các bội của Ωs. Trục đo theo 2πB.',
    ctl: [{ k: 's', n: 'Tần số lấy mẫu fs', min: 1.2, max: 4, step: .2, v: 3, f: v => `${vn(v)} B` }],
    svg: v => { const X = q => 320 + q * 50, tri = (c, k) => { const d = `M${X(c - 1)} 140L${X(c)} 60L${X(c + 1)} 140`; return (k ? '' : fill(d + 'Z', 'fb')) + ln(d, k ? 'pos' : 'e', 'stroke-width="2.6"'); }, ov = v.s < 2; let s = ''; for (let k = -4; k <= 4; k++) if (Math.abs(k * v.s) < 4.6) s += tri(k * v.s, k) + (k && Math.abs(k * v.s) < 5 ? tx(X(k * v.s), 176, `${Math.abs(k) > 1 ? vn(k) : k < 0 ? '−' : ''}Ωs`) : ''); if (ov) for (let k = -4; k < 4; k++) { const a = (k + 1) * v.s - 1, b = k * v.s + 1; if (Math.abs((a + b) / 2) < 4.6) s += fill(`M${X(a)} 140L${X((a + b) / 2)} ${140 - 80 * (b - a) / 2}L${X(b)} 140Z`, 'st'); } return svg(186, s + ar(20, 140, 610, 140, 'w', 1.6) + ar(320, 152, 320, 24, 'w', 1.6) + tx(330, 30, 'Xs(jΩ)', 'bo', 'start') + tx(622, 145, 'Ω') + tx(X(-1), 157, '−1') + tx(X(1), 157, '1')); },
    out: v => v.s < 1.999 ? `fs = ${vn(v.s)}B &lt; 2B: các bản sao <b>chồng lên nhau</b>, phần chồng không tách ra được nữa.` : v.s < 2.001 ? 'fs = 2B: các bản sao vừa chạm nhau, đây là tần số lấy mẫu tối thiểu.' : `fs = ${vn(v.s)}B &gt; 2B: các bản sao rời nhau, dùng bộ lọc thông thấp lấy lại được bản gốc.`,
  });

  g('lsAm', {
    cap: 'Trên: phổ X của tín hiệu tin. Dưới: phổ Y sau khi nhân với cos(Ωct).',
    ctl: [{ k: 'c', n: 'Tần số sóng mang Ωc', min: 0, max: 8, step: .5, v: 5, f: v => `${vn(v)} lần độ rộng phổ X` }],
    svg: v => { const X = q => 320 + q * 29, tri = (c, y, h, k) => { const d = `M${X(c - 1)} ${y}L${X(c)} ${y - h}L${X(c + 1)} ${y}`; return fill(d + 'Z', k ? 'fa' : 'fb') + ln(d, k ? 'pos' : 'e', 'stroke-width="2.6"'); }; return svg(248, tri(0, 100, 66) + ar(24, 100, 604, 100, 'w', 1.6) + ar(320, 112, 320, 16, 'w', 1.6) + tx(330, 20, 'X(jΩ)', 'bo', 'start') + tx(616, 105, 'Ω') + tx(311, 38, '1', '', 'end') + tri(-v.c, 220, 33, 1) + tri(v.c, 220, 33, 1) + ar(24, 220, 604, 220, 'w', 1.6) + ar(320, 232, 320, 140, 'w', 1.6) + tx(330, 146, 'Y(jΩ)', 'bo', 'start') + tx(616, 225, 'Ω') + (v.c ? tx(X(v.c), 240, 'Ωc') + tx(X(-v.c), 240, '−Ωc') + tx(X(v.c), 180, '1/2', 'pos bo') : '')); },
    out: v => v.c === 0 ? 'Ωc = 0: sóng mang là hằng số 1, chưa dời đi đâu, hai nửa cộng lại đúng bằng phổ gốc.' : v.c < 1 ? 'Ωc nhỏ hơn độ rộng phổ X: hai bản sao <b>đè lên nhau</b>, bên thu không tách lại được.' : `Phổ X được chép thành hai bản quanh ±Ωc, mỗi bản cao một nửa. Tần số lớn nhất của y là Ωc + độ rộng phổ X.`,
  });
}
