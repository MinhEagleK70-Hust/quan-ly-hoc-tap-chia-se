/* Âm thanh nền: tiếng mưa và nhạc. Bài có mục file là bản thu sẵn (js/nhac/), bài còn lại được tạo ngay trong trình duyệt bằng Web Audio.
   Mỗi lần mở trang đều tắt sẵn, bấm mới phát. Mức to nhỏ nằm trong BG (khóa e16-bg). */
const SND = (() => {
  let ctx, bus, rainG, lofiG, kit, timer = 0, next = 0, on = false, nap = 0;
  const vol = v => (v / 100) ** 2, hz = m => 440 * 2 ** ((m - 69) / 12), pick = a => a[Math.random() * a.length | 0];

  /* Tiếng mưa: nhiễu hồng cho nền, thêm nhiều giọt nhỏ. Cuối đoạn trộn chéo với đầu đoạn để lặp không nghe vấp. */
  function rainBuf(c, sec = 11, x = 1) {
    const r = c.sampleRate, N = sec * r | 0, F = x * r | 0, b = c.createBuffer(2, N, r);
    for (let ch = 0; ch < 2; ch++) {
      const s = new Float32Array(N + F); let p = [0, 0, 0, 0, 0, 0, 0];
      for (let i = 0; i < s.length; i++) { const w = Math.random() * 2 - 1; p[0] = .99886 * p[0] + w * .0555179; p[1] = .99332 * p[1] + w * .0750759; p[2] = .969 * p[2] + w * .153852; p[3] = .8665 * p[3] + w * .3104856; p[4] = .55 * p[4] + w * .5329522; p[5] = -.7616 * p[5] - w * .016898; s[i] = (p[0] + p[1] + p[2] + p[3] + p[4] + p[5] + p[6] + w * .5362) * .055; p[6] = w * .115926; }
      for (let k = 0; k < sec * 95; k++) { const a = Math.random() * (s.length - r * .05) | 0, f = 900 + Math.random() ** 2 * 4200, g = .012 + Math.random() ** 5 * .13, d = r * (.003 + Math.random() * .009), L = d * 6 | 0; for (let i = 0; i < L; i++) s[a + i] += g * Math.exp(-i / d) * Math.sin(2 * Math.PI * f * (1 - i / L * .18) * i / r) * Math.min(1, i / 12); }
      const o = b.getChannelData(ch); for (let i = 0; i < N; i++) { if (i < F) { const k = i / F * Math.PI / 2; o[i] = s[i] * Math.sin(k) + s[N + i] * Math.cos(k); } else o[i] = s[i]; }
    } return b;
  }
  function rain(c, out) {
    const b = rainBuf(c), lp = c.createBiquadFilter(), hp = c.createBiquadFilter(), g = c.createGain(), l = c.createOscillator(), lg = c.createGain();
    lp.type = 'lowpass'; lp.frequency.value = 5200; lp.Q.value = .3; hp.type = 'highpass'; hp.frequency.value = 130; g.gain.value = 1.5; l.frequency.value = .06; lg.gain.value = .28; l.connect(lg).connect(g.gain); l.start();
    for (const [rate, v] of [[1, 1], [.83, .7]]) { const s = c.createBufferSource(), sg = c.createGain(); s.buffer = b; s.loop = true; s.playbackRate.value = rate; sg.gain.value = v; s.connect(sg).connect(hp); s.start(0, rate < 1 ? 4.7 : 0); }
    hp.connect(lp).connect(g).connect(out);
  }

  /* ===== Nhạc lofi =====
     Mỗi bài: n tên, bpm nhịp, sw độ lắc nhịp (1 là đều), v chỉnh to nhỏ, tone độ sáng (Hz),
     A, B: hai đoạn hợp âm, mỗi đoạn 4 ô nhịp, mỗi ô [bass, ...các nốt đàn] theo số MIDI (60 là Đô giữa),
     mA, mB: giai điệu của từng ô, mỗi nốt [phách, cao độ]; end: hợp âm kết,
     comp: cách đệm (keys, arp, pad, bossa), ci: đàn đệm, li: đàn giai điệu, bass: kiểu bass,
     dr: trống { k: trống trầm, s: trống lẫy } mỗi tiếng [phách, độ to, khả năng có], sf độ cao trống lẫy, h độ to chũm chọe,
     arr: thứ tự đoạn, mỗi chữ 4 ô nhịp: i mở đầu, A B có giai điệu, a b thưa giai điệu, d nghỉ trống, o kết.
     Bản thu sẵn chỉ cần: file (đường dẫn không đuôi, tệp đặt window.NHAC là base64 của Ogg Opus), v chỉnh to nhỏ, by và page để ghi nguồn. Tệp chỉ tải khi tới lượt phát. */
  const SONGS = [
    { id: 'muapiano', n: 'Piano đêm mưa', file: 'js/nhac/muapiano', v: 1.25, by: 'KonstantinPazuzuStudio', page: 'modern-classical-quiet-rain-thunder-rain-and-piano-512040' },
    { id: 'theo', n: 'Đi cùng nhau', file: 'js/nhac/theo', v: .78, by: 'Purrple Cat', page: 'ambient-take-me-with-you-624529' },
    { id: 'saobien', n: 'Biển sao', file: 'js/nhac/saobien', v: .78, by: 'Purrple Cat', page: 'beats-sea-of-stars-625210' },
    { id: 'uoc', n: 'Điều ước', file: 'js/nhac/uoc', v: .61, by: 'Purrple Cat', page: 'ambient-wishes-623812' },
    { id: 'hien', n: 'Mưa bên hiên', bpm: 72, sw: 1.24, v: 1, tone: 3400, comp: 'keys', ci: 'rhodes', li: 'rhodes', bass: 'half', arr: 'iAaAadAaAadAao',
      loops: [
        [[41, 57, 60, 64, 67], [40, 55, 59, 62, 67], [38, 53, 57, 60, 64], [36, 52, 55, 59, 62]],
        [[38, 53, 57, 60, 64], [43, 53, 57, 59, 64], [36, 52, 55, 59, 62], [45, 55, 60, 62, 64]],
        [[45, 55, 60, 64, 71], [41, 57, 60, 64, 67], [36, 52, 55, 59, 64], [43, 53, 57, 59, 62]],
      ], scale: [72, 74, 76, 79, 81, 84], end: [36, 52, 55, 59, 62],
      dr: { k: [[0, .42], [2, .34, .5], [2.5, .34, .5]], s: [[1, .16], [3, .16]], sf: 1700, h: 1 } },
    { id: 'pho', n: 'Phố khuya', bpm: 66, sw: 1.32, v: 1, tone: 3000, comp: 'keys', ci: 'felt', li: 'vibes', bass: 'half', arr: 'iAaBbAadBaAo',
      A: [[36, 51, 55, 58, 62], [41, 56, 60, 63, 67], [44, 55, 60, 63, 70], [43, 53, 59, 63, 68]], B: [[41, 56, 60, 63, 67], [46, 56, 62, 67, 72], [39, 55, 58, 62, 65], [43, 53, 59, 63, 68]],
      mA: [[[.5, 74], [1, 75], [2.5, 79]], [[1, 77], [2, 75], [3, 72]], [[.5, 70], [1.5, 72], [3, 75]], [[1, 74], [2.5, 71]]], mB: [[[0, 72], [1.5, 75], [2.5, 79]], [[.5, 77], [2, 74]], [[0, 70], [1.5, 74], [3, 79]], [[1, 77], [2, 75], [3, 74]]],
      dr: { k: [[0, .4], [2.5, .3]], s: [[1, .1], [3, .12]], sf: 2300, h: .7 } },
    { id: 'tau', n: 'Chuyến tàu đêm', bpm: 78, sw: 1.28, v: .9, tone: 3300, comp: 'keys', ci: 'rhodes', li: 'guitar', bass: 'boom', arr: 'iAaBbAadAaBbAo',
      A: [[39, 55, 58, 62, 65], [38, 54, 60, 63, 70], [43, 53, 57, 58, 62], [36, 52, 58, 62, 67]], B: [[36, 51, 55, 58, 62], [41, 51, 57, 62, 67], [46, 57, 60, 62, 65], [38, 54, 60, 63, 70]],
      mA: [[[.5, 74], [1, 77], [1.5, 79], [3, 77]], [[0, 74], [1.5, 72], [2.5, 70]], [[.5, 67], [1, 70], [2.5, 74]], [[0, 72], [1, 70], [1.5, 67]]], mB: [[[0, 79], [1, 77], [2.5, 74]], [[.5, 72], [1.5, 74], [3, 77]], [[0, 74], [2, 70]], [[.5, 72], [1.5, 70], [2.5, 66]]], end: [43, 53, 57, 58, 62],
      dr: { k: [[0, .5], [1.5, .34, .6], [2.5, .42]], s: [[1, .2], [3, .22]], sf: 1300, h: 1.1 } },
  ];
  if (BG.song !== 'all' && !SONGS.some(s => s.id === BG.song)) BG.song = 'all';   // bài đã bỏ thì quay về Lần lượt
  /* Độ to của từng đàn khi đệm và khi chơi giai điệu. */
  const CV = { rhodes: .085, felt: .1, guitar: .15, pad: .075 }, LV = { rhodes: .042, felt: .1, guitar: .13, vibes: .055, box: .06, flute: .05 };
  function makeKit(c, out) {
    const r = c.sampleRate, k = { c, out, s: 0, n: 0 }, ns = c.createBuffer(1, r, r), d = ns.getChannelData(0); for (let i = 0; i < r; i++) d[i] = Math.random() * 2 - 1; k.noise = ns;
    k.dry = c.createGain(); k.tone = c.createBiquadFilter(); k.tone.type = 'lowpass'; k.tone.frequency.value = 3400; k.tone.Q.value = .4; k.dry.connect(k.tone).connect(out);
    const ir = c.createBuffer(2, r * 1.6 | 0, r); for (let ch = 0; ch < 2; ch++) { const a = ir.getChannelData(ch); for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / a.length) ** 3.2; }
    k.wet = c.createConvolver(); k.wet.buffer = ir; const rg = c.createGain(); rg.gain.value = .22; k.wet.connect(rg).connect(k.dry);
    k.soft = c.createBiquadFilter(); k.soft.type = 'lowpass'; k.soft.frequency.value = 1500; k.buf = {};
    k.tape = c.createDelay(.05); const wow = c.createOscillator(), wg = c.createGain(); k.tape.delayTime.value = .012; wow.frequency.value = .55; wg.gain.value = .0009; wow.connect(wg).connect(k.tape.delayTime); wow.start(); k.soft.connect(k.tape); k.tape.connect(k.dry); k.tape.connect(k.wet);   // băng cũ, cao độ lay nhẹ
    const cr = c.createBuffer(1, r * 5, r), a = cr.getChannelData(0); for (let i = 0; i < 45; i++) { const p = Math.random() * (a.length - 60) | 0, g = .04 + Math.random() ** 4 * .3; for (let j = 0; j < 40; j++) a[p + j] += g * (Math.random() * 2 - 1) * Math.exp(-j / 7); }
    const cs = c.createBufferSource(), cg = c.createGain(); cs.buffer = cr; cs.loop = true; cg.gain.value = .22; k.old = cg; cs.connect(cg).connect(k.dry); cs.start(); song(k, 0); return k;
  }
  /* Sang bài khác. Mỗi bài có đường tiếng riêng, nên đổi giữa chừng thì bài cũ tắt dần, không chồng tiếng. */
  function song(k, i, cut) {
    const c = k.c, V = SONGS[i].v, o = k.v; if (o) { if (cut) for (const g of o.all) g.gain.setTargetAtTime(0, c.currentTime, .12); setTimeout(() => { o.all.forEach(g => g.disconnect()); o.src?.stop(); }, cut ? 1200 : Math.max(15, next - c.currentTime + 12) * 1000); }
    const g = to => { const x = c.createGain(); x.gain.value = V; to.forEach(y => x.connect(y)); return x; };
    k.old.gain.setTargetAtTime(SONGS[i].file ? 0 : .22, c.currentTime, .3); if (SONGS[i].file) { k.v = { all: [g([k.out])] }; k.s = i; k.n = 0; return; }   // bản thu sẵn đi thẳng, không qua bộ lọc tiếng băng cũ
    k.v = { keys: g([k.soft]), lead: g([k.tape]), out: g([k.dry]), room: g([k.wet]) }; k.v.all = Object.values(k.v); k.s = i; k.n = 0; k.loop = null; k.tone.frequency.setTargetAtTime(SONGS[i].tone, c.currentTime, .3);
  }
  /* Tiếng các loại đàn. Mỗi cao độ chỉ tính một lần rồi giữ lại, nên lúc phát rất nhẹ máy. */
  const INST = {
    rhodes: [2.6, (w, i, s) => (Math.sin(w * i) + .12 * Math.sin(3 * w * i) * Math.exp(-s * 3) + .2 * Math.sin(2.002 * w * i) * Math.exp(-s * 5) + .06 * Math.sin(4 * w * i) * Math.exp(-s * 9)) * Math.exp(-s * 1.15) * Math.min(1, s / .011)],
    felt: [2.8, (w, i, s) => { let y = 0; for (let h = 1; h < 7; h++) y += Math.sin(w * h * (1 + .0004 * h * h) * i) / h ** 1.7 * Math.exp(-s * (.9 + h * .75)); return y * Math.min(1, s / .006); }],
    vibes: [3, (w, i, s) => (Math.sin(w * i) * Math.exp(-s * 1.1) + .22 * Math.sin(3.98 * w * i) * Math.exp(-s * 7)) * (1 - .22 * (1 - Math.cos(2 * Math.PI * 4.6 * s)) / 2) * Math.min(1, s / .004)],
    box: [3.2, (w, i, s) => (Math.sin(w * i) * Math.exp(-s * 1.5) + .3 * Math.sin(2.76 * w * i) * Math.exp(-s * 5) + .1 * Math.sin(5.4 * w * i) * Math.exp(-s * 14)) * Math.min(1, s / .002)],
    flute: [2.4, (w, i, s) => { const p = w * i + 2.6 * w * Math.min(1, s * 1.5) * Math.sin(2 * Math.PI * 4.8 * s); return (Math.sin(p) + .18 * Math.sin(2 * p) + .06 * Math.sin(3 * p) + .025 * (Math.random() * 2 - 1)) * Math.min(1, s / .07) * Math.exp(-s * .35); }],
    pad: [6.5, (w, i, s) => { let y = 0; for (let h = 1; h < 7; h++) y += (Math.sin(w * h * .9975 * i) + Math.sin(w * h * 1.0025 * i + h)) / h * Math.exp(-h * .42); return y * Math.min(1, s / 1.3) * Math.exp(-s * .1); }],
  };
  function tone(k, inst, m) {
    const id = inst + m; if (k.buf[id]) return k.buf[id]; const pl = inst === 'guitar', r = pl ? k.c.sampleRate : 22050, n = r * (pl ? 2.6 : INST[inst][0]) | 0, b = k.c.createBuffer(1, n, r), a = b.getChannelData(0), f = hz(m); let fix = 1;
    if (pl) { const N = Math.round(r / f - .5); let y = 0; for (let i = 0; i < N; i++) a[i] = y += .35 * (Math.random() * 2 - 1 - y); let q = 0; for (let i = 0; i < N; i++) q += a[i] / N; for (let i = 0; i < N; i++) a[i] -= q; const g = .5 ** (1 / (f * .55)); for (let i = N; i < n; i++) a[i] = g * .5 * (a[i - N] + (i > N ? a[i - N - 1] : 0)); fix = f * (N + .5) / r; }   // dây gảy
    else { const w = 2 * Math.PI * f / r, F = INST[inst][1]; for (let i = 0; i < n; i++) a[i] = F(w, i, i / r); }
    let p = 0; for (let i = 0; i < n; i++) { a[i] *= Math.min(1, (n - i) / (r * .06)); p = Math.max(p, Math.abs(a[i])); } for (let i = 0; i < n; i++) a[i] /= p; return k.buf[id] = { b, fix };
  }
  function note(k, inst, m, t, len, v, to = k.v.keys) { const c = k.c, s = c.createBufferSource(), g = c.createGain(), x = tone(k, inst, m), end = inst === 'pad' ? .5 : .14; s.buffer = x.b; s.playbackRate.value = x.fix * (1 + (Math.random() - .5) * .003); g.gain.setValueAtTime(v, t); g.gain.setTargetAtTime(0, t + len, end); s.connect(g).connect(to); s.start(t); s.stop(t + len + end * 7); }
  function low(k, m, t, len, v) { const c = k.c, o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = hz(m); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .02); g.gain.setTargetAtTime(0, t + len, .07); o.connect(g).connect(k.v.out); o.start(t); o.stop(t + len + .5); }
  function kick(k, t, v) { const c = k.c, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(115, t); o.frequency.exponentialRampToValueAtTime(46, t + .09); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0005, t + .3); o.connect(g).connect(k.v.out); o.start(t); o.stop(t + .32); }
  function hiss(k, t, type, f, len, v, q = .7) { const c = k.c, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = k.noise; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0004, t + len); s.connect(b).connect(g); g.connect(k.v.out); if (len > .1) g.connect(k.v.room); s.start(t, Math.random() * .7, len + .02); }
  const bars = s => s.file ? 1 : s.arr.length * 4 + 2;
  /* Tải và giải mã một bản thu. Phát xong thì bỏ khỏi bộ nhớ, lần sau tải lại từ bộ nhớ đệm của trình duyệt. */
  let line = Promise.resolve();
  const load = (s, c) => s.job ||= line = line.then(() => new Promise((ok, no) => { const e = document.createElement('script'); e.src = s.file + '.js'; e.onload = () => { e.remove(); const d = window.NHAC; window.NHAC = null; d ? ok(d) : no(Error('NHAC')); }; e.onerror = () => { e.remove(); no(Error('NHAC')); }; document.head.append(e); }))
    .then(d => { const b = atob(d), a = new Uint8Array(b.length); for (let i = 0; i < a.length; i++) a[i] = b.charCodeAt(i); return c.decodeAudioData(a.buffer); }).then(b => { s.buf = b; }, () => { s.bad = true; });
  /* Phát cả bản thu, đầu và cuối to nhỏ dần. Bài sau vào sớm 2,5 giây nên nghe liền mạch. */
  function record(k, s, t) { const c = k.c, b = s.buf, x = c.createBufferSource(), g = c.createGain(), end = t + b.duration; x.buffer = b; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .8); g.gain.setValueAtTime(1, end - 3); g.gain.linearRampToValueAtTime(0, end); x.connect(g).connect(k.v.all[0]); x.start(t); k.v.src = x; s.buf = s.job = null; return b.duration - 2.5; }
  /* Chơi một ô nhịp của bài đang phát, trả về độ dài ô đó. Hai ô cuối là hợp âm kết và khoảng nghỉ. */
  function play(k, t) {
    if (SONGS[k.s].file) { k.n++; return record(k, SONGS[k.s], t); }
    const s = SONGS[k.s], n = k.n++, B = 60 / s.bpm, len = B * 4, q = n % 4, sec = s.arr[n >> 2], h = () => Math.random() * .012, at = x => (x | 0) * B + (x % 1 === .5 ? B * .5 * s.sw : x % 1 * B), cv = CV[s.ci];
    if (!sec) { if (n === bars(s) - 2) { const [root, ...ch] = s.end || s.A[0]; ch.forEach((m, i) => note(k, s.ci, m, t + i * .05, len * 1.2, cv)); low(k, root, t, len, .13); } return len; }
    if (s.loops && (!k.loop || n % 8 === 0)) k.loop = pick(s.loops.filter(x => x !== k.loop));
    const isB = sec === 'B' || sec === 'b', [root, ...ch] = (s.loops ? k.loop : isB ? s.B : s.A)[q], drums = s.dr && !'ido'.includes(sec), full = 'ABd'.includes(sec);
    if (s.comp === 'keys') { ch.forEach((m, i) => note(k, s.ci, m, t + i * .014 + h(), B * 2.3, cv)); if (Math.random() < .75) ch.slice(1).forEach((m, i) => note(k, s.ci, m, t + at(2.5) + i * .01 + h(), B * 1.1, cv * .6)); }
    if (s.comp === 'arp') [0, 2, 1, 3, 2, 1, 3, 2].forEach((x, i) => { if (i % 2 === 0 || Math.random() < .85) note(k, s.ci, ch[x], t + at(i / 2) + h(), B * 1.7, cv * (i % 4 ? .75 : 1)); });
    if (s.comp === 'pad') ch.forEach((m, i) => note(k, 'pad', m, t + i * .06, len * .92, cv));
    if (s.comp === 'bossa') for (const x of n % 2 ? [.5, 2, 3.5] : [0, 1.5, 3]) ch.forEach((m, i) => note(k, s.ci, m, t + at(x) + i * .008 + h(), B * .85, cv * (x ? .7 : .85)));
    if (s.bass === 'long') low(k, root, t, len * .9, .14);
    else if (s.bass === 'bossa') { low(k, root, t, B * 1.3, .17); low(k, root, t + at(1.5), B * .4, .09); low(k, root + 7, t + at(2), B * 1.3, .15); low(k, root + 7, t + at(3.5), B * .4, .09); }
    else if (s.bass === 'boom') { low(k, root, t, B * 1.2, .22); low(k, root, t + at(1.5), B * .6, .14); low(k, Math.random() < .4 ? root + 12 : root, t + at(2.5), B, .18); }
    else { low(k, root, t, B * 1.5, .2); low(k, Math.random() < .3 ? root + 7 : root, t + at(2.5), B * .9, .15); }
    const lv = LV[s.li], lead = (x, m, v = 1) => note(k, s.li, m, t + at(x) + h(), B * (s.li === 'flute' ? 1.1 : 1.6), lv * v, s.li === 'rhodes' ? k.v.keys : k.v.lead);
    if (s.scale) { if (!'io'.includes(sec) && (n % 2 || Math.random() < .35)) { let i = Math.random() * s.scale.length | 0; for (const x of pick([[0, 1, 1.5], [1, 2.5], [.5, 1.5, 3], [2, 3]])) { i = Math.max(0, Math.min(s.scale.length - 1, i + pick([-1, -1, 1, 1, 2, -2]))); lead(x, s.scale[i]); } } }
    else if (full || (q > 1 && 'ab'.includes(sec))) for (const [x, m] of (isB ? s.mB : s.mA)[q]) if (Math.random() < (full ? .94 : .55)) lead(x, m, full ? 1 : .7);
    if (drums) {
      const D = s.dr, once = L => { for (const [x, v, p = 1] of L) if (Math.random() < p) kick(k, t + at(x), v); }; if (!(q === 3 && n % 16 === 15)) once(D.k);
      for (const [x, v] of D.s || []) hiss(k, t + at(x) + h(), 'bandpass', D.sf, .16, v); for (const x of D.rim ? D.rim[n % 2] : []) hiss(k, t + at(x), 'bandpass', 1900, .045, .32, 6);
    }
    if (s.dr) for (let i = 0; i < 8; i++) if (drums || (sec === 'd' && i % 2 === 0)) hiss(k, t + at(i / 2) + h(), 'highpass', 6800, .045, (i % 2 ? .028 : .05) * s.dr.h);
    return len;
  }

  /* Chọn bài: BG.song là mã bài (lặp lại bài đó) hoặc 'all' (lần lượt hết các bài, thứ tự xáo mỗi vòng). */
  let queue = [], now = '';
  function nextSong() { const i = SONGS.findIndex(s => s.id === BG.song && !s.bad); if (i >= 0) return i; queue = queue.filter(i => !SONGS[i].bad); if (!queue.length) { queue = SONGS.map((_, i) => i).filter(i => !SONGS[i].bad).sort(() => Math.random() - .5); if (kit.used && queue[0] === kit.s) queue.push(queue.shift()); } return queue.shift(); }
  function start(cut) { song(kit, nextSong(), cut); kit.used = true; const s = SONGS[kit.s], f = () => { if (kit.s !== SONGS.indexOf(s)) return; now = s.n; $$('[data-now]').forEach(e => { e.textContent = now; }); }; cut || !next ? f() : setTimeout(f, Math.max(0, (next - ctx.currentTime) * 1000)); }
  function feed() { if (!on || !BG.lofi) return; if (!kit.used) start(1); if (next < ctx.currentTime) next = ctx.currentTime + .15; while (next < ctx.currentTime + (kit.n >= bars(SONGS[kit.s]) ? 20 : 6)) { if (kit.n >= bars(SONGS[kit.s])) start(); const s = SONGS[kit.s]; if (s.bad) { start(1); continue; } if (s.file && !s.buf) { load(s, ctx).then(feed); return; } if (next < ctx.currentTime) next = ctx.currentTime + .05; next += play(kit, next); } }
  function mix() { if (!ctx) return; const t = ctx.currentTime; rainG.gain.setTargetAtTime(BG.rain ? vol(BG.vr) : 0, t, .25); lofiG.gain.setTargetAtTime(BG.lofi ? vol(BG.vl) * 1.5 : 0, t, .25); feed(); }
  function build(c) {
    bus = c.createGain(); bus.gain.value = 0; const lim = c.createDynamicsCompressor(); lim.threshold.value = -10; lim.ratio.value = 6; bus.connect(lim).connect(c.destination);
    rainG = c.createGain(); lofiG = c.createGain(); rainG.gain.value = lofiG.gain.value = 0; rainG.connect(bus); lofiG.connect(bus); rain(c, rainG); kit = makeKit(c, lofiG);
  }
  return {
    get on() { return on; },
    async toggle(v = !on) {
      clearTimeout(nap);
      if (v) { if (!BG.rain && !BG.lofi) { BG.rain = true; bgSave(); } if (!ctx) { ctx = new (window.AudioContext || webkitAudioContext)(); build(ctx); } on = true; await ctx.resume(); if (!on) return; bus.gain.setTargetAtTime(1, ctx.currentTime, .4); mix(); clearInterval(timer); timer = setInterval(feed, 700); }
      else if (ctx) { on = false; clearInterval(timer); bus.gain.setTargetAtTime(0, ctx.currentTime, .15); nap = setTimeout(() => ctx.suspend(), 900); }
    },
    mix, SONGS, get now() { return now; },
    /* Đổi bài ngay: tắt dần bài đang phát rồi vào bài mới. */
    skip() { if (!ctx || !kit) return; next = ctx.currentTime + .25; if (on && BG.lofi) { start(1); feed(); } else { kit.used = false; now = ''; } },
    /* Tạo thử vài ô nhịp ngoài loa để kiểm tra. */
    async test(kind, sec = 14, from = 4) { const c = new OfflineAudioContext(2, sec * 44100, 44100), g = c.createGain(); g.connect(c.destination); if (kind === 'rain') rain(c, g); else { const k = makeKit(c, g), i = Math.max(0, SONGS.findIndex(s => s.id === kind)); if (SONGS[i].file) await load(SONGS[i], c); song(k, i); k.n = SONGS[i].file ? 0 : from; for (let t = .1; t < sec && k.n < bars(SONGS[i]); ) t += play(k, t); } return c.startRendering(); },
  };
})();

/* Nút trên thanh đầu trang và các mục trong hộp Đổi cảnh. */
const BI = { snd: 'M5 9.500v5h3.500L13 18.500v-13L8.500 9.500zM16 9.500a3.500 3.500 0 0 1 0 5M18.500 7a7 7 0 0 1 0 10', mute: 'M5 9.500v5h3.500L13 18.500v-13L8.500 9.500zM16.500 10l4 4M20.500 10l-4 4', live: 'M4 9h10a2.500 2.500 0 1 0-2.500-2.500M4 13h14a2.500 2.500 0 1 1-2.500 2.500M4 17h6', still: 'M4.500 5.500h15v13h-15zM4.500 15l4.500-4 4 3.500 2.500-2 4 3.500' };
const bgBtns = () => btn('bglive', ico(SKY.on ? BI.live : BI.still), `round glass${SKY.on ? ' lit' : ''}`, '', `aria-pressed="${SKY.on}" aria-label="Nền động" title="${SKY.on ? 'Nền động đang bật, bấm để chuyển nền tĩnh' : 'Nền tĩnh, bấm để bật nền động'}"`)
  + btn('sound', ico(SND.on ? BI.snd : BI.mute), `round glass${SND.on ? ' lit' : ''}`, '', `aria-pressed="${SND.on}" aria-label="Âm thanh" title="${SND.on ? 'Tắt âm thanh' : 'Bật tiếng mưa và nhạc lofi'}"`);
function bgBox() {
  const row = (k, v, t) => `<div class="bgs"><label class="chk"><input type="checkbox" data-bg="${k}"${BG[k] ? ' checked' : ''}><b>${t}</b></label><input type="range" min="0" max="100" value="${BG[v]}" data-bg="${v}" aria-label="Âm lượng ${t.toLowerCase()}"></div>`;
  return `<div class="bgx"><section><h3>Nền</h3><div class="bgc">${btn('bglive', 'Nền động', SKY.on ? 'on' : '', 1, `aria-pressed="${SKY.on}"`)}${btn('bglive', 'Nền tĩnh', SKY.on ? '' : 'on', 0, `aria-pressed="${!SKY.on}"`)}</div>
  <h3>Thời tiết</h3><div class="bgc">${Object.entries(SKY.NAMES).map(([k, t]) => btn('bgsky', t, BG.sky === k ? 'on' : '', k, `aria-pressed="${BG.sky === k}"${SKY.on ? '' : ' disabled'}`)).join('')}</div><label class="chk"><input type="checkbox" data-bg="auto"${BG.auto ? ' checked' : ''}><b>Tự đổi cảnh mỗi 45 phút</b></label>${SKY.why ? `<p class="note">${esc(SKY.why)}.</p>` : ''}</section>
  <section><h3>Âm thanh</h3><div class="bgc">${btn('sound', 'Bật', SND.on ? 'on' : '', 1, `aria-pressed="${SND.on}"`)}${btn('sound', 'Tắt', SND.on ? '' : 'on', 0, `aria-pressed="${!SND.on}"`)}</div>${row('rain', 'vr', 'Tiếng mưa')}${row('lofi', 'vl', 'Nhạc lofi')}</section>
  <section class="bgw"><h3>Bài nhạc lofi</h3><div class="bgc">${[['all', 'Lần lượt'], ...SND.SONGS.map(s => [s.id, s.n])].map(([k, t]) => btn('bgsong', t, BG.song === k ? 'on' : '', k, `aria-pressed="${BG.song === k}"`)).join('')}</div><p class="note" data-nowp${SND.on && BG.lofi ? '' : ' hidden'}>Đang phát: <b data-now>${esc(SND.now)}</b>.${BG.song === 'all' ? ` ${btn('bgsong', 'Bài khác', 'link', 'next')}` : ' Bài này được lặp lại.'}</p></section></div>`;
}
function bgShow() { const b = document.activeElement?.closest('.bgx [data-a]'), t = document.activeElement?.closest('.tools [data-a]')?.dataset.a, k = b && [b.dataset.a, b.dataset.v]; shell(); const x = $('.bgx'); if (x) x.outerHTML = bgBox(); (k ? $(`.bgx [data-a="${k[0]}"][data-v="${k[1]}"]`) : t && $(`.tools [data-a="${t}"]`))?.focus(); }
function bgLive(v) { BG.live = v === '' ? !SKY.on : v === '1'; if (BG.live) SKY.retry(); bgSave(); paint(); bgShow(); }
function bgSky(k) { BG.sky = k; bgSave(); paint(); SKY.draw(); bgShow(); }
function bgSong(k) { if (k !== 'next') BG.song = k; if (k !== 'next' && !BG.lofi) BG.lofi = true; bgSave(); SND.skip(); if (k !== 'next' && !SND.on) SND.toggle(true); SND.mix(); bgShow(); }
function bgSound(v) { SND.toggle(v === '' ? !SND.on : v === '1'); bgShow(); }
addEventListener('input', e => { const k = e.target.dataset?.bg; if (!k) return; BG[k] = e.target.type === 'checkbox' ? e.target.checked : +e.target.value; if (k === 'auto') BG.at = Date.now(); bgSave(); SND.mix(); const p = $('[data-nowp]'); if (p) p.hidden = !(SND.on && BG.lofi); });
