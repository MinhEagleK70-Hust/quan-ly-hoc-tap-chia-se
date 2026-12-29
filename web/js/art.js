/* Hình minh họa vẽ theo nội dung từng môn. */
const ART = {
  ET2060E() { // dao động tắt dần được lấy mẫu
    const f = x => 100 - 62 * Math.exp(-x / 95) * Math.cos(x / 11.5); let p = '', s = '';
    for (let x = 0; x <= 176; x += 2) p += `${x ? 'L' : 'M'}${12 + x} ${f(x).toFixed(1)}`;
    for (let x = 0; x <= 176; x += 11) s += `<path d="M${12 + x} 100V${f(x).toFixed(1)}" opacity=".55"/><circle cx="${12 + x}" cy="${f(x).toFixed(1)}" r="3.1" fill="currentColor" stroke="none"/>`;
    return `<path d="M12 100H188" opacity=".35"/>${s}<path d="${p}" opacity=".5"/>`;
  },
  ET2101E() { // cây nhị phân, một đường đi được tô đậm
    let o = '', n = ''; const on = new Set([1, 3, 6, 13]);
    const P = i => { const d = Math.floor(Math.log2(i)), k = i - 2 ** d; return [100 + (k + .5 - 2 ** d / 2) * 168 / 2 ** d, 42 + d * 38]; };
    for (let i = 1; i < 16; i++) { const [x, y] = P(i); if (i > 1) { const [a, b] = P(i >> 1), h = on.has(i); o += `<path d="M${a} ${b}L${x} ${y}" ${h ? 'stroke-width="2.4"' : 'opacity=".4"'}/>`; } n += `<circle cx="${x}" cy="${y}" r="${on.has(i) ? 6 : 4.5}" fill="${on.has(i) ? 'currentColor' : 'var(--p)'}"/>`; }
    return o + n;
  },
  AC2040E() { // ba bảng nối khóa
    const T = (x, y, w, r) => `<rect x="${x}" y="${y}" width="${w}" height="${r * 13 + 15}" rx="5" fill="var(--p)"/><path d="M${x} ${y + 15}h${w}"/>` + Array.from({ length: r }, (_, i) => `<path d="M${x + 8} ${y + 24 + i * 13}h${(w - 16) * (.55 + .4 * ((i * 7 + x) % 5) / 5)}" opacity="${i ? .4 : 1}"/>`).join('');
    return `<path d="M82 63C104 63 96 111 118 111M82 143C104 143 98 124 118 124" opacity=".7"/>${T(18, 40, 64, 3)}${T(18, 119, 64, 2)}${T(118, 87, 64, 4)}`;
  },
  PH1026() { // đường sức của lưỡng cực
    let s = ''; for (const h of [14, 34, 60, 94]) for (const g of [1, -1]) s += `<path d="M66 100C${66 - h * .25} ${100 - g * h * 1.25} ${134 + h * .25} ${100 - g * h * 1.25} 134 100" opacity="${1 - h / 150}"/>`;
    for (const g of [1, -1]) s += `<path d="M66 100C40 ${100 - g * 18} 26 ${100 - g * 34} 10 ${100 - g * 66}M134 100C160 ${100 - g * 18} 174 ${100 - g * 34} 190 ${100 - g * 66}" opacity=".35"/>`;
    return s + `<path d="M66 100H8M134 100h58" opacity=".35"/><circle cx="66" cy="100" r="9" fill="currentColor"/><path d="M62 100h8M66 96v8" stroke="var(--p)" stroke-width="2"/><circle cx="134" cy="100" r="9" fill="var(--p)"/><path d="M130 100h8" stroke-width="2"/>`;
  },
  SSH1111() { // đường xoáy ốc của sự phát triển
    let p = ''; for (let i = 0; i <= 260; i++) { const t = i / 260, a = t * Math.PI * 9, r = 14 + 62 * t; p += `${i ? 'L' : 'M'}${(100 + r * Math.cos(a)).toFixed(1)} ${(172 - 138 * t + r * .26 * Math.sin(a)).toFixed(1)}`; }
    return `<path d="M100 178V26" opacity=".3" stroke-dasharray="3 6"/><path d="${p}"/>`;
  },
  ET2022() { // trang báo cáo
    const L = (x, y, w, o = .45) => `<path d="M${x} ${y}h${w}" opacity="${o}"/>`;
    return `<rect x="46" y="26" width="108" height="148" rx="6" fill="var(--p)"/><path d="M60 46h62" stroke-width="5"/>${[62, 71, 80].map((y, i) => L(60, y, [80, 74, 52][i])).join('')}<path d="M60 134V96M60 134h80" opacity=".8"/><path d="M62 128l18-12 16 5 20-19 22-5" stroke-width="2.4"/>${[148, 157].map((y, i) => L(60, y, [80, 46][i])).join('')}`;
  },
  ED3220() { // các vòng giao nhau
    return [[78, 84], [122, 84], [100, 122]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="42" fill="currentColor" fill-opacity=".07"/>`).join('') + '<circle cx="100" cy="97" r="4.5" fill="currentColor"/>';
  },
};
/* Môn chưa có hình riêng: đường Lissajous, tỉ số tần số và pha lấy theo mã môn. */
const curve = id => { const h = hash(id), [a, b] = [[1, 2], [2, 3], [3, 4], [3, 5], [4, 5], [5, 6], [2, 5]][h % 7], ph = .5 + (h >> 4) % 5 * .22; let p = ''; for (let i = 0; i <= 360; i++) { const t = i * Math.PI / 180; p += `${i ? 'L' : 'M'}${(100 + 74 * Math.sin(a * t + ph)).toFixed(1)} ${(100 + 60 * Math.sin(b * t)).toFixed(1)}`; } return `<path d="M100 30V170M16 100H184" opacity=".25"/><path d="${p}Z"/>`; };
const art = (c, wide) => `<svg class="art ${c.tone}" viewBox="${wide ? '0 0 200 200' : '0 -20 200 220'}" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${(ART[c.id] || (() => curve(c.id)))()}</svg>`;
const ico = d => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
const I = { more: 'M6 9.500l6 6 6-6', ok: 'M5 12.500l4.500 4.500L19 7.500', cal: 'M5 6.5h14V20H5zM5 10.5h14M9 4v4M15 4v4', go: 'M5 12h14M13 6l6 6-6 6', back: 'M19 12H5M11 6l-6 6 6 6', up: 'M7 17 17 7M8.5 7H17v8.5', find: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l4.5 4.5', plus: 'M12 5v14M5 12h14', x: 'M6 6l12 12M18 6 6 18', star: 'm12 4.5 2.3 4.8 5.2.7-3.8 3.6.9 5.2L12 16.3l-4.6 2.5.9-5.2L4.5 10l5.2-.7z', bin: 'M5 7h14M10 7V4.5h4V7M7 7l.8 12.5h8.4L17 7', scene: 'M4 5h16v14H4zM4 16l5-5 4 4 2.5-2.5L20 17M15.5 9h.01', cards: 'M4 8h12v12H4zM8 8V4h12v12h-4', book: 'M12 6.5C10 5 7 4.6 4 5v13c3-.4 6 0 8 1.5 2-1.5 5-1.9 8-1.5V5c-3-.4-6 0-8 1.5zM12 6.5v13', fire: 'M12 21a6 6 0 0 0 6-6c0-4-3-5.500-3.500-9C11 7.500 10.500 10 10.500 12 9.500 11.500 9 10.500 9 9.500 7 11 6 13 6 15a6 6 0 0 0 6 6z' };
