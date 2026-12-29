/* Hàm vẽ dùng chung cho hình bài học của Cơ sở dữ liệu (ac2040e-hinh.js) và Cấu trúc dữ liệu (et2101e-hinh.js).
   Nạp sau ph1026-hinh.js vì tệp đó tạo STUDY.fig. Khung vẽ rộng 640. */
{
  const T = s => esc(String(s));
  const svg = (h, s) => `<svg viewBox="0 0 640 ${h}" class="fg" role="img" aria-hidden="true">${s}</svg>`;
  /* Chữ. c: bo đậm, in không viền, e pos b là màu. a: start, middle, end. */
  const tx = (x, y, s, c = '', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${c}">${T(s)}</text>`;
  const ln = (d, c = 'w', x = '') => `<path d="${d}" class="${c}" ${x}/>`;
  const ar = (x1, y1, x2, y2, c = 'w', w = 2) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 5 + w * 2.4, p = t => `${(x2 - L * Math.cos(a + t)).toFixed(1)} ${(y2 - L * Math.sin(a + t)).toFixed(1)}`; return `<path d="M${x1} ${y1}L${(x2 - L * .7 * Math.cos(a)).toFixed(1)} ${(y2 - L * .7 * Math.sin(a)).toFixed(1)}" class="${c}" stroke-width="${w}"/><path d="M${x2} ${y2}L${p(.45)}L${p(-.45)}Z" class="${c} hd"/>`; };
  /* Mũi tên cong từ (x1, y1) tới (x2, y2), đỉnh cong ở độ cao yc. */
  const arc = (x1, y1, x2, y2, yc, c = 'w') => { const s = yc < y1 ? 1 : -1; return `<path d="M${x1} ${y1}C${x1} ${yc} ${x2} ${yc} ${x2} ${y2 - 9 * s}" class="${c}" stroke-width="2"/><path d="M${x2} ${y2}l-4.5 ${-10 * s}h9Z" class="${c} hd"/>`; };
  /* Ô chữ nhật có chữ. c là lớp tô, màu đổi theo nền ảnh nên trong lời đừng gọi tên màu: fa, fb, st (đậm), b0 (nhạt). */
  const box = (x, y, w, h, s = '', c = '', r = 5) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="w ${c}"/>${s === '' ? '' : tx(x + w / 2, y + h / 2 + 5, s, 'in')}`;
  const node = (x, y, s, c = '', r = 17) => `<circle cx="${x}" cy="${y}" r="${r}" class="res"/>${c ? `<circle cx="${x}" cy="${y}" r="${r}" class="w ${c}"/>` : ''}${tx(x, y + 5, s, 'in')}`;
  /* Dãy ô của một mảng. o: x, y, w, h, c(i) lớp tô, idx hiện chỉ số, p {chỉ số: chữ ghi dưới}. */
  const row = (A, o = {}) => { const { w = 48, h = 34, y = 20, c = () => '', idx = 1, p = {} } = o, x = o.x ?? 320 - A.length * w / 2; return A.map((v, i) => box(x + i * w, y, w, h, v ?? '', c(i, v), 0) + (idx ? tx(x + i * w + w / 2, y - 7, i + (o.i0 || 0), 'lo') : '') + (p[i] ? tx(x + i * w + w / 2, y + h + 18, p[i], 'e bo') : '')).join(''); };
  /* Bảng quan hệ. Trả về { s, w, h }. o.r(i) lớp tô dòng, o.c(j) lớp tô cột, o.x(i, j) lớp tô một ô, o.k các cột khóa chính (gạch chân). */
  const tb = (x, y, name, cols, rows, o = {}) => {
    const W = cols.map((c, j) => Math.max(c.length * 8.7, ...rows.map(r => String(r[j] ?? 'NULL').length * 7.9)) + 14), all = W.reduce((a, b) => a + b, 0), H = 25; let s = name ? tx(x, y - 7, name, 'bo', 'start') : '', X = x;
    cols.forEach((c, j) => { s += `<rect x="${X}" y="${y}" width="${W[j]}" height="${H}" class="w st"/>${tx(X + W[j] / 2, y + 17, c, 'bo in')}`; if (o.k?.includes(j)) s += ln(`M${X + W[j] / 2 - c.length * 3.9} ${y + 21}h${c.length * 7.8}`, 'w', 'stroke-width="1.4"'); rows.forEach((r, i) => { const Y = y + H * (i + 1); s += `<rect x="${X}" y="${Y}" width="${W[j]}" height="${H}" class="w ${o.x?.(i, j) || o.r?.(i, r) || o.c?.(j) || ''}" style="stroke-width:1.1"/>${tx(X + W[j] / 2, Y + 17, r[j] ?? 'NULL', 'in' + (r[j] == null ? ' lo' : ''))}`; }); X += W[j]; });
    return { s, w: all, h: H * (rows.length + 1), W };
  };
  /* Cây nhị phân { k, l, r }. o: x0, x1 khoảng ngang, y0, dy, c(n) lớp tô, t(n) chữ nhỏ bên cạnh. */
  const mk = (k, l, r) => ({ k, l, r }), walk = (n, f, d = 0) => { if (!n) return; walk(n.l, f, d + 1); f(n, d); walk(n.r, f, d + 1); };
  const tree = (root, o = {}) => {
    const { x0 = 30, x1 = 610, y0 = 30, dy = 52, c = () => '', t, r = 17 } = o, L = []; walk(root, (n, d) => L.push([n, d])); const g = Math.min(o.gap || 62, (x1 - x0) / Math.max(1, L.length)), s0 = (x0 + x1) / 2 - g * (L.length - 1) / 2, P = new Map(L.map(([n, d], i) => [n, [s0 + i * g, y0 + d * dy]])); let e = '', v = '';
    for (const [n] of L) { const [x, y] = P.get(n); for (const m of [n.l, n.r]) if (m) { const [a, b] = P.get(m); e += ln(`M${x} ${y}L${a} ${b}`, 'w', 'stroke-width="1.6"'); } v += node(x, y, n.k, c(n), r) + (t?.(n) != null ? tx(x + r + 3, y - r + 4, t(n), 'e', 'start') : ''); }
    return e + v;
  };
  /* Đồ thị. P {đỉnh: [x, y]}, E [[u, v, trọng số]], o: dir có hướng, c(đỉnh), ec(cạnh) lớp nét, t(đỉnh) nhãn trên đỉnh. */
  const graph = (P, E, o = {}) => {
    const r = o.r || 17; let e = '', w = '', v = '';
    for (const x of E) { const [a, b] = [P[x[0]], P[x[1]]], d = Math.hypot(b[0] - a[0], b[1] - a[1]), u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], c = o.ec?.(x) || 'w', k = c === 'w' ? 1.7 : 4; e += o.dir ? ar(a[0] + u[0] * r, a[1] + u[1] * r, b[0] - u[0] * (r + 1), b[1] - u[1] * (r + 1), c, k * .8) : ln(`M${a}L${b}`, c, `style="stroke-width:${k}"`); if (x[2] != null) { const q = x[3] || .5; w += tx(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q + 5, x[2], 'bo'); } }
    for (const k in P) v += node(...P[k], k, o.c?.(k) || '', r) + (o.t?.(k) != null ? tx(P[k][0], P[k][1] - r - 6, o.t(k), 'e bo') : '');
    return e + w + v;
  };
  /* Hình từng bước. F: danh sách [hình, lời giải thích]. v: bước hiện sẵn. */
  const steps = (cap, h, F, v = 0) => ({ cap, ctl: [{ k: 'b', n: 'Kéo để xem từng bước', min: 0, max: F.length - 1, step: 1, v, f: x => `${x} trên ${F.length - 1}` }], svg: x => svg(h, F[x.b][0]), out: x => F[x.b][1] });
  /* Hình có nhiều lựa chọn. L: danh sách [tên, hình, lời]. */
  const pick = (cap, n, h, L, v = 0) => ({ cap, ctl: [{ k: 'k', n, min: 0, max: L.length - 1, step: 1, v, f: x => T(L[x][0]) }], svg: x => svg(typeof h === 'function' ? h(x.k) : h, L[x.k][1]), out: x => L[x.k][2] });
  /* Vừa chọn loại vừa xem từng bước. L: danh sách [tên, các bước]. */
  const both = (cap, n, h, L, k = 0, v = 0) => { const M = Math.max(...L.map(l => l[1].length)) - 1, at = x => { const F = L[x.k][1]; return F[Math.min(x.b, F.length - 1)]; }; return { cap, ctl: [{ k: 'k', n, min: 0, max: L.length - 1, step: 1, v: k, f: x => T(L[x][0]) }, { k: 'b', n: 'Bước', min: 0, max: M, step: 1, v, f: x => String(x) }], svg: x => svg(h, at(x)[0]), out: x => at(x)[1] }; };
  STUDY.ve = { T, svg, tx, ln, ar, arc, box, node, row, tb, mk, walk, tree, graph, steps, pick, both };
}
