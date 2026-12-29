/* Vẽ một bước chạy của CPP.run thành hình: mảng, bảng, danh sách liên kết, cây, đồ thị, ngăn xếp... Trang mô phỏng (sim.js) gọi tới.
   SIMV.prep(R, cfg) xem trước mọi bước để biết khung cần rộng bao nhiêu, rồi Z.scene(i) trả về danh sách nét vẽ của bước i.
   SIMV.pen(svg) giữ các nét đang có trên màn hình và cho chúng chạy từ chỗ cũ sang chỗ mới.
   cfg (không bắt buộc): hide [tên không vẽ], bars, title {tên: tiêu đề}, names {mảng: tên từng ô}, ix {mảng: [biến chỉ số thêm]}, rng {mảng: [biến đầu, biến cuối]},
   lo {mảng: 1} khi mảng đánh số từ 1 và ô 0 bỏ trống, gen: 1 vẽ cây tổng quát (con trái nhất, anh em bên phải), red [tên trường màu, giá trị là đỏ],
   lay [[cột trái], [cột phải]] để xếp các hình thành cột, size {mảng: biến số phần tử}, empty {mảng: giá trị coi là trống}, main (mảng nhận dấu done), views [hình riêng, xem VIEW bên dưới]. */
const SIMV = (() => {
  const NUMK = new Set(['int', 'uint', 'char', 'bool', 'll', 'float', 'double']), CON = new Set(['vec', 'stack', 'queue', 'pq']), SKIP = new Set(['t', 'type', 'ty', 'cls', 'ret', 'd']), tw = s => String(s).length;
  const sz = t => t.k === 'arr' ? t.n * sz(t.of) : t.k === 'struct' ? t.size || 1 : 1;
  /* Kiểu struct có con trỏ tới chính nó là một nút. */
  const NT = new Map(), nodeT = t => { if (t?.k !== 'struct' || !t.fields) return null; if (!NT.has(t)) { const L = t.fields.filter(f => f.type.k === 'ptr' && f.type.to === t || f.type.k === 'arr' && f.type.of.k === 'ptr' && f.type.of.to === t); NT.set(t, L.length ? kind(t, L) : null); } return NT.get(t); };
  function kind(t, L) {
    /* Con trỏ thứ ba trỏ về nút cha thì không vẽ. */
    const up = L.length === 3 && L.find(f => /^(p|par|parent|cha|up)$/i.test(f.name)); if (up) L = L.filter(f => f !== up);
    const D = t.fields.filter(f => NUMK.has(f.type.k) || f.type.k === 'str' || f.type.k === 'arr' && f.type.of.k === 'char' || f.type.k === 'any'), many = L.some(f => f.type.k === 'arr'), nx = /next|nxt|tiep|sau|right|nextr/i, pv = /prev|prv|truoc|pre$|back|nextl/i;
    const two = !many && L.length === 2 && L.some(f => pv.test(f.name)) && (nx.test(L.find(f => !pv.test(f.name))?.name || '')), key = D.find(f => /^(info|data|key|val|value|x|name|ten|c|ch)$/i.test(f.name)) || D[0];
    return { t, name: t.name, D, key, list: !many && (L.length === 1 || two), next: L.length === 1 ? L[0] : two ? L.find(f => !pv.test(f.name)) : null, prev: two ? L.find(f => pv.test(f.name)) : null, L: many ? L.flatMap(f => f.type.k === 'arr' ? [...Array(f.type.n).keys()].map(i => ({ name: f.name + i, off: f.off + i })) : [f]) : L, bin: !many && L.length === 2 };
  }
  /* Đọc mã để biết biến nào là chỉ số của mảng nào, biến nào giữ tạm một phần tử. */
  const strip = n => n?.k === 'cast' ? strip(n.x) : n, base = n => n.k === 'id' || n.k === 'mem' ? n.n : n.k === 'idx' || n.k === 'un' && n.op === '*' ? base(n.x) : '', ids = n => { n = strip(n); return !n ? [] : n.k === 'id' || n.k === 'mem' ? [n.n] : n.k === 'num' ? [] : n.k === 'post' || n.k === 'un' ? ids(n.x) : n.k === 'bin' ? [...ids(n.l), ...ids(n.r)] : ['', '?']; };
  const walk = (n, f) => { if (Array.isArray(n)) { for (const x of n) walk(x, f); return; } if (!n || typeof n !== 'object') return; if (n.k) f(n); for (const k in n) if (!SKIP.has(k)) walk(n[k], f); };
  function read(P) {
    const F = {}, all = [...Object.values(P.fns).flat(), ...[...P.types.values()].filter(t => t.k === 'struct').flatMap(t => [...Object.values(t.methods).flat(), ...t.ctors])]; let sorty = 0;
    for (const f of new Set(all)) {
      const I = F[f.name] ||= { ix: {}, hold: new Set(), used: new Set() }, cell = n => { n = strip(n); return n && (n.k === 'idx' || n.k === 'un' && n.op === '*'); }, hold = (nm, n) => { n = strip(n); if (nm && cell(n)) I.hold.add(nm); };
      walk(f.body, n => {
        if (n.k === 'idx') { const b = base(n), s = [...new Set(ids(n.i))]; let d = 0, x = n.x; while (x.k === 'idx') { d++; x = x.x; } I.used.add(b); if (s.length === 1 && s[0]) ((I.ix[b] ||= [])[d] ||= new Set()).add(s[0]); }
        if (n.k === 'decl') for (const d of n.list) if (d.init && NUMK.has(d.type.k)) hold(d.name, d.init); if (n.k === 'asg' && n.op === '=' && n.l.k === 'id') hold(n.l.n, n.r);
        if (n.k === 'bin' && ['<', '>', '<=', '>='].includes(n.op) && (cell(n.l) || cell(n.r)) && n.l.k !== 'num' && n.r.k !== 'num' && /sort|sap|xep|bubble|insert|select|quick|partition|merge|heap|swap|main/i.test(f.name)) { const a = cell(n.l) && base(n.l), b = cell(n.r) && base(n.r); if (a && b && a === b || a && I.hold.has(n.r.n) || b && I.hold.has(n.l.n)) sorty = 1; }
      });
      for (const L of Object.values(I.ix)) for (const s of L) s?.forEach(x => I.hold.delete(x));
    } return { F, sorty };
  }
  const val = (st, id, o) => st.H.get(id)?.vals[o], g4 = v => { const s = String(Math.round(v * 1e4) / 1e4); return s; };
  /* Viết một ô thành chữ. */
  function txt(Z, st, v, t, e) {
    if (v === undefined) return ''; if (v === null) return 'NULL'; if (e !== undefined && v === e) return ''; const k = t?.k === 'any' ? (typeof v === 'number' ? 'int' : 'ptr') : t?.k;
    if (k === 'char') return v === 0 ? '\\0' : v === 32 ? '␣' : v === 10 ? '↵' : String.fromCharCode(v); if (k === 'bool') return v ? '1' : '0'; if (typeof v === 'number') return v === 2147483647 || Z?.cfg.inf && v >= Z.cfg.inf ? '∞' : v === -2147483648 ? '-∞' : k === 'float' || k === 'double' ? g4(v) : String(v); if (typeof v === 'string') return v;
    if (v.id != null) { const b = st.H.get(v.id); if (!b) return '✕'; const s = b.type.k === 'arr' ? b.type.of : b.type, N = nodeT(s); if (N?.key) return txt(Z, st, b.vals[v.o + N.key.off], N.key.type); if (b.kind === 'text') return b.vals.slice(v.o, -1).map(c => String.fromCharCode(c)).join(''); return b.name ? '&' + b.name + (v.o ? `[${v.o}]` : '') : '•'; } return v.con != null ? '…' : '•';
  }
  const cstr = (st, id, o, n) => { let s = ''; for (let i = 0; i < n; i++) { const c = val(st, id, o + i); if (!c) break; s += String.fromCharCode(c); } return s; };

  /* Gom mọi thứ cần vẽ ở một bước: A mảng, R con trỏ tới nút, B mảng con trỏ (bảng băm, danh sách kề), S chỗ trống đang được trỏ tới. */
  function collect(Z, st) {
    const A = [], by = new Map(), R = [], B = [], S = [], N = new Set(), seen = new Set(), top = st.fr.length - 1, F = st.fr, H = st.H, lowest = Math.max(0, F.findIndex(f => !f.mute));
    const add = (key, name, id, o, n, of, f, x = {}) => { const k = id + ':' + o; let e = by.get(k); if (!e) { e = { key, id, o, n, of, names: new Set(), title: name, pl: [], al: [], ...x }; by.set(k, e); A.push(e); } const s = name.split(/\.|->/).pop(); e.names.add(s); if (f >= 0) e.al[f] = name; return e; };
    const visit = (name, key, t, id, o, f, x = {}) => {
      const main = f <= lowest, B0 = H.get(id); if (!B0) return;
      if (t.k === 'any') t = B0.dyn || t; if (t.k === 'arr') {
        if (t.of.k === 'ptr' && nodeT(t.of.to)) { if (!B.some(b => b.id === id && b.o === o)) { B.push({ key, name, id, o, n: t.n, T: t.of.to }); N.add(t.of.to); } return; }
        if (nodeT(t.of)) { N.add(t.of); return; } add(key, name, id, o, t.n, t.of, f, { ...x, two: t.of.k === 'arr' ? 1 : 0, tb: t.of.k === 'struct' }); return;
      }
      if (t.k === 'ptr') {
        const v = B0.vals[o], T = nodeT(t.to); if (T) { N.add(t.to); R.push({ name, v: v || null, un: v === undefined, main, f, id, o, T: t.to }); if (v === null) { const p = H.get(id), q = p && nodeT(p.type.k === 'arr' ? p.type.of : p.type); if (q && q.t === t.to) { const s = sz(t.to), k = Math.floor(o / s) * s; S.push({ p: id + ':' + k, off: o - k, T: t.to, f, name }); } } return; }
        if (!v) return; const b = H.get(v.id); if (!b) return; if (b.type.k === 'arr' || b.kind === 'text') {
          const s = sz(t.to), e = A.find(e => e.id === v.id && v.o >= e.o && v.o <= e.o + e.n * sz(e.of) && !e.two), I = f >= 0 && Z.I.F[F[f].fn], nm = name.split(/\.|->/).pop();
          if (e) { if (v.o === e.o && (!I || I.used.has(nm) || !NUMK.has(t.to.k) || x.par)) { e.names.add(nm); if (f >= 0) e.al[f] = name; } else if (f === top) e.pl.push([name, (v.o - e.o) / s]); return; } const e2 = A.find(e => e.id === v.id && e.two); if (e2) { e2.names.add(nm); if (f >= 0) e2.al[f] = name; return; }
          if (b.type.of?.k === 'ptr' && nodeT(b.type.of.to)) { if (!B.some(q => q.id === v.id)) { B.push({ key, name, id: v.id, o: 0, n: b.type.n, T: b.type.of.to }); N.add(b.type.of.to); } return; }
          if (b.kind === 'heap') { const of = b.type.of, rows = of.k === 'ptr' && b.vals.some(q => q && H.get(q.id)?.type.k === 'arr'); const e = add(key, name, v.id, 0, b.type.n, of, f, { two: rows ? 2 : of.k === 'arr' ? 1 : 0, tb: of.k === 'struct' }); if (v.o) e.pl.push([name, v.o / s]); } else if (b.kind === 'text' && I?.used.has(nm)) add(key, name, v.id, v.o, b.vals.length - v.o, { k: 'char' }, f); return;
        }
        if (b.type.k === 'struct' && b.kind === 'heap' && !seen.has(v.id + ':' + v.o)) { seen.add(v.id + ':' + v.o); for (const g of b.type.fields || []) visit(`${name}->${g.name}`, `${key}.${g.name}`, g.type, v.id, v.o + g.off, f, { sib: [b.type, v.id, v.o] }); } return;
      }
      if (t.k === 'struct') { if (nodeT(t)) { N.add(t); R.push({ name, v: { id, o }, main, f, id: -1, o: 0, T: t, own: 1 }); return; } if (seen.has(id + ':' + o)) return; seen.add(id + ':' + o); for (const g of t.fields || []) visit(name ? `${name}.${g.name}` : g.name, `${key}.${g.name}`, g.type, id, o + g.off, f, { sib: [t, id, o] }); return; }
      if (CON.has(t.k)) { const c = B0.vals[o]?.con, q = c != null && H.get(c); if (!q) return; const s = sz(t.of); add(key, name, c, 0, q.vals.length / s, t.of, f, { ...x, con: t.k, two: t.of.k === 'vec' ? 3 : 0, tb: t.of.k === 'struct' && !nodeT(t.of), full: 1 }); return; }
      if (t.k === 'str' && f >= 0 && Z.str.has(name.split(/\.|->/).pop())) add(key, name, id, o, tw(B0.vals[o] || ''), { k: 'char' }, f, { str: 1, full: 1 });
    };
    for (const g of st.gl) visit(g.n, g.n, g.t, g.id, g.o, -1);
    F.forEach((f, i) => { if (f.self) visit('', f.fn + '.this', f.self.t, f.self.id, f.self.o, i); for (const v of f.vars) visit(v.n, `${f.fn}.${v.n}`, v.t, v.id, v.o, i, { par: 1 }); });
    /* Mảng đánh số từ lo: bỏ các ô đứng trước, mọi vị trí về sau tính từ ô lo. */
    const LO = Z.cfg.lo; if (LO) { for (const e of A) { const l = LO[e.title]; if (!l) continue; e.lo = l; if (e.two) continue; e.o += l * sz(e.of); e.n -= l; e.pl.forEach(p => p[1] -= l); } for (const b of B) { const l = LO[b.name]; if (l) { b.lo = l; b.o += l; b.n -= l; } } }
    return { A, R, B, S, N };
  }
  /* Tìm một biến số theo tên, từ hàm đang chạy ra ngoài. Tên có thể là S.n hoặc p->n. */
  function find(st, name, from = st.fr.length - 1) {
    const [a, ...r] = name.split(/\.|->/), step = (t, id, o) => { for (const n of r) { if (t.k === 'ptr') { const v = val(st, id, o); if (!v) return null; t = t.to; id = v.id; o = v.o; } const g = t.fields?.find(f => f.name === n); if (!g) return null; t = g.type; o += g.off; } return { t, id, o, v: val(st, id, o), tag: st.H.get(id)?.tags[o] }; };
    for (let i = from; i >= 0; i--) { const f = st.fr[i], v = f.vars.findLast(v => v.n === a); if (v) return { ...step(v.t, v.id, v.o), f: i }; if (f.self) { const g = f.self.t.fields?.find(g => g.name === a); if (g) return { ...step(g.type, f.self.id, f.self.o + g.off), f: i }; } } const g = st.gl.find(g => g.n === a); return g ? { ...step(g.t, g.id, g.o), f: -1 } : null;
  }
  const num = (st, n, from) => { const x = n && find(st, n, from); return typeof x?.v === 'number' ? x.v : null; };
  /* Nhãn chỉ số của mảng e: [[tên, vị trí]] theo chiều d. */
  function marksOf(Z, st, e, d = 0) {
    const L = d ? [] : e.pl.map(x => [...x, 1]), F = st.fr, more = Z.cfg.ix?.[e.title] || [];
    for (let f = F.length - 1; f >= 0; f--) {
      const I = Z.I.F[F[f].fn], S = new Set(); if (!I) continue; for (const n of e.names) I.ix[n]?.[d]?.forEach(x => S.add(x)); if (!d) more.forEach(n => S.add(n)); const G = [];
      for (const n of S) { let v = F[f].vars.findLast(v => v.n === n), x = v && (v.t.k === 'int' || v.t.k === 'uint' || v.t.k === 'll' || v.t.k === 'any') ? val(st, v.id, v.o) : null; if (!v && e.sib) { const g = e.sib[0].fields.find(g => g.name === n); if (g) x = val(st, e.sib[1], e.sib[2] + g.off); } if (!v && x == null) x = num(st, n, f); if (typeof x === 'number') G.push([n, x]); }
      if (G.length) { L.push(...G.filter(g => !L.some(l => l[0] === g[0])).map(([n, x]) => [n, x - (e.lo || 0)])); break; }
    } return L;
  }

  /* ===== Xếp chỗ cho các nút ===== */
  const alive = (st, T) => { const L = []; for (const b of st.H.values()) { if (b.type === T) L.push(b.id + ':0'); else if (b.type.k === 'arr' && b.type.of === T && b.kind !== 'text') { const s = sz(T); for (let i = 0; i < b.type.n; i++) L.push(b.id + ':' + i * s); } } return new Set(L); };
  const go = (st, k, off, S) => { const i = k.indexOf(':'), v = val(st, +k.slice(0, i), +k.slice(i + 1) + off); if (!v || v.id == null) return null; const q = v.id + ':' + v.o; return S.has(q) ? q : null; }, kv = v => v ? v.id + ':' + v.o : null;
  function layL(Z, st, K, C, prev) { /* danh sách: pos[nút] = [cột, hàng] */
    const T = K.t, S = alive(st, T), pos = new Map(), B = C.B.filter(b => b.T === T), Rt = C.R.filter(r => r.T === T && r.v && S.has(kv(r.v))), nx = k => go(st, k, K.next.off, S), rb = B.reduce((a, b) => a + b.n, 0), busy = [];
    const chain = k => { const L = []; while (k && !pos.has(k) && !L.includes(k)) { L.push(k); k = nx(k); } return [L, k && pos.has(k) ? k : null]; }, put = (L, c, r) => { for (; ;) { const u = busy[r] ||= []; if (!u.some(([a, b]) => c < b + 1 && c + L.length - 1 > a - 1)) { u.push([c, c + L.length - 1]); break; } r++; } L.forEach((k, i) => pos.set(k, [c + i, r])); };
    let row = 0; for (const b of B) for (let i = 0; i < b.n; i++, row++) { const v = val(st, b.id, b.o + i), k = kv(v); if (k && S.has(k) && !pos.has(k)) put(chain(k)[0], 0, row); }
    const M = Rt.filter(r => r.main), first = rb ? null : M[0] || (prev?.pos.size ? null : Rt[0]); let stick = 0;
    if (!rb && prev?.pos.size) {
      const old = [...prev.pos].filter(([k, p]) => p[1] === 0 && S.has(k)), O = new Map(old), links = K.prev ? [K.next, K.prev] : [K.next]; stick = old.length > 0 && !(first && !O.has(kv(first.v)));
      if (stick) for (const [k, p] of old) for (const f of links) { const t = go(st, k, f.off, S); if (t && (!O.has(t) || Math.abs(O.get(t)[0] - p[0]) !== 1)) stick = 0; }
      if (stick && S.size === 1 && old[0][1][0]) stick = 0; if (stick) { const m = Math.min(...old.map(x => x[1][0])); for (const [k, p] of old) pos.set(k, [p[0] - m, 0]); busy[0] = [[0, 99]]; }
    }
    if (!stick && first) put(chain(kv(first.v))[0], 0, 0); const hint = () => { let c = -1; for (const r of Rt) if (r.f === st.fr.length - 1) { const p = pos.get(kv(r.v)); if (p && p[1] === 0) c = Math.max(c, p[0] + .5); } return c; };
    const rest = [...M, ...Rt.filter(r => !r.main).reverse()].map(r => [kv(r.v), r.main]); for (const k of S) if (![...S].some(q => nx(q) === k)) rest.push([k, 0]); for (const k of S) rest.push([k, 0]);
    for (const [k, m] of rest) { if (pos.has(k)) continue; const [L, j] = chain(k), jp = j && pos.get(j), h = hint(), o = prev?.pos.get(k); put(L, jp ? Math.max(0, jp[0] - .5 - (L.length - 1)) : m ? 0 : o && o[1] > 0 ? o[0] : L.length === 1 && h > 0 ? h : 0, rb + (rb ? 0 : 1) + (jp && !rb ? Math.max(0, jp[1]) : 0) - (!pos.size && !rb ? 1 : 0)); }
    let c = 0, r = rb - 1; for (const p of pos.values()) { c = Math.max(c, p[0]); r = Math.max(r, p[1]); } return { pos, cols: c + 1, rows: r + 1, B, rb };
  }
  function layG(Z, st, K, C) { /* cây tổng quát: con trỏ đầu tới con trái nhất, con trỏ sau tới anh em bên phải */
    const T = K.t, S = alive(st, T), seen = new Set(), pos = new Map(), G = new Map(), [F, N] = K.L; let x = 0, r = 0;
    const put = (k, d) => { if (!k || seen.has(k)) return; seen.add(k); const ch = []; let c = go(st, k, F.off, S); while (c && !seen.has(c)) { ch.push(c); seen.add(c); c = go(st, c, N.off, S); } for (const c of ch) { seen.delete(c); put(c, d + 1); } G.set(k, ch); r = Math.max(r, d); pos.set(k, [ch.length ? (pos.get(ch[0])[0] + pos.get(ch.at(-1))[0]) / 2 : x++, d]); };
    for (const R of C.R) if (R.T === T && R.main) put(kv(R.v), 0); for (const k of S) if (![...S].some(q => go(st, q, F.off, S) === k || go(st, q, N.off, S) === k)) put(k, 0); for (const k of S) put(k, 0);
    return { pos, G, cols: Math.max(1, x), rows: r + 1, B: [], rb: 0 };
  }
  function layT(Z, st, K, C, prev) { /* cây: pos[nút] = [cột, tầng] */
    const T = K.t, S = alive(st, T), seen = new Set(), ord = [], dep = new Map(), kids = k => K.L.map(f => go(st, k, f.off, S)), Rt = C.R.filter(r => r.T === T && r.v && S.has(kv(r.v)));
    const ino = (k, d, out) => { if (!k || seen.has(k)) return; seen.add(k); const [l, ...r] = kids(k); ino(l, d + 1, out); out.push(k); dep.set(k, d); r.forEach(x => ino(x, d + 1, out)); };
    const M = Rt.filter(r => r.main); let n = 0; for (const r of M.length ? M : prev?.ord?.length ? [] : Rt.slice(0, 1)) { const L = []; ino(kv(r.v), 0, L); if (L.length) { if (n++) ord.push('|' + n); ord.push(...L); } }
    const rest = [...Rt.map(r => kv(r.v)), ...S]; if (prev) rest.sort((a, b) => (prev.pos.has(b) ? 1 : 0) - (prev.pos.has(a) ? 1 : 0) || (prev.pos.get(a)?.[1] ?? 0) - (prev.pos.get(b)?.[1] ?? 0));
    for (const k of rest) {
      if (seen.has(k)) continue; const L = [], o = prev?.pos.get(k), s = C.S.findLast(s => s.T === T && seen.has(s.p)); ino(k, o ? o[1] : s ? dep.get(s.p) + 1 : 0, L);
      if (o) { const P = prev.ord.slice(0, prev.ord.indexOf(L[0])).reverse().find(x => ord.includes(x)); ord.splice(P ? ord.indexOf(P) + 1 : 0, 0, ...L); } else if (s) ord.splice(ord.indexOf(s.p) + (K.L.findIndex(f => f.off === s.off) > 0 ? 1 : 0), 0, ...L); else ord.push(...L);
    }
    const pos = new Map(); let r = 0; ord.forEach((k, i) => { if (dep.has(k)) { pos.set(k, [i, dep.get(k)]); r = Math.max(r, dep.get(k)); } }); return { pos, ord, cols: ord.length, rows: r + 1, B: [], rb: 0 };
  }

  /* ===== Chuẩn bị ===== */
  const sibName = e => e.title;
  function prep(R, cfg = {}) {
    const I = read(R.P), Z = { R, cfg, I, str: new Set(Object.values(I.F).flatMap(f => [...f.used])), M: new Map(), L: [], C: [], hide: new Set(cfg.hide || []) }, V = (cfg.views || []).map((v, i) => ({ ...v, id: 'V' + i })), used = new Map(); Z.bars = cfg.bars ?? I.sorty;
    /* Số ô thật sự dùng tới của một mảng khai báo dư. */
    const len = (e, s) => { const k = e.id + ':' + e.o; if (!used.has(k)) { let m = -1; const T = R.tc.get(e.id); if (T) for (const o of T) if (o >= e.o && o < e.o + e.n * s) m = Math.max(m, Math.floor((o - e.o) / s)); used.set(k, e.n <= 12 ? e.n : Math.min(e.n, Math.max(m + 1, 1), 60)); } return used.get(k); };
    const dim = (e, st) => { const m = e.two === 1 ? e.of.n : 0; let r = e.n, c = m; if (e.two === 1) { const T = R.tc.get(e.id) || new Set(); let a = -1, b = -1; if (e.n > 9 || m > 9) { const k = 'd' + e.id + ':' + e.o; if (!used.has(k)) { for (const o of T) { const q = o - e.o; if (q >= 0 && q < e.n * m) { a = Math.max(a, Math.floor(q / m)); b = Math.max(b, q % m); } } used.set(k, [Math.min(e.n, a + 1 || 1, 14), Math.min(m, b + 1 || 1, 14)]); } [r, c] = used.get(k); } } else { c = 0; for (let i = 0; i < Math.min(e.n, 14); i++) { const v = val(st, e.id, i), b = v && st.H.get(v.id ?? v.con); if (b) c = Math.max(c, Math.min(14, b.vals.length)); } r = Math.min(e.n, 14); } return e.lo && e.two === 1 ? [r - e.lo, c - e.lo] : [r, c]; };
    let pv = new Map(); R.steps.forEach((st, si) => {
      const C = collect(Z, st), LL = new Map(); C.A = C.A.filter(e => ![...e.names, e.title].some(n => Z.hide.has(n)) && e.n > (e.full ? -1 : 0));
      for (const e of C.A) {
        const s = sz(e.of), m = Z.M.get(e.key) || { t: 'A', n: 0, w: 1, lo: Infinity, hi: -Infinity, lab: 0, neg: 0, r: 0, c: 0, over: 0, cols: null }; Z.M.set(e.key, m); e.m = m; e.s = s; e.em = cfg.empty?.[e.title];
        if (e.two) { [e.r, e.c] = dim(e, st); m.t = '2'; m.r = Math.max(m.r, e.r); m.c = Math.max(m.c, e.c); const q = two(st, e); for (let i = 0; i < e.r; i++) for (let j = 0; j < e.c; j++) m.w = Math.max(m.w, tw(txt(Z, st, q(i, j)[0], q.t, e.em))); m.lab = Math.max(m.lab, ...stack(marksOf(Z, st, e, 1))); m.neg = Math.max(m.neg, ...marksOf(Z, st, e, 0).map(x => tw(x[0]))); continue; }
        e.sh = e.full ? Math.min(e.n, 60) : len(e, s); const nm = cfg.size?.[e.title], z = nm && num(st, [].concat(nm)[0]); e.z = z == null ? e.sh : z + (Array.isArray(nm) ? nm[1] : 0) - (e.lo || 0); m.n = Math.max(m.n, e.sh); if (e.n > e.sh) m.more = 1;
        if (e.tb) { m.t = 'T'; m.f = flat(e.of); m.cols ||= m.f.map(f => tw(f.n)); for (let i = 0; i < e.sh; i++) m.f.forEach((f, j) => { m.cols[j] = Math.max(m.cols[j], tw(fval(Z, st, e, i, f))); }); continue; } if (e.con === 'stack' || cfg.pile?.includes(e.title)) m.t = 'S';
        for (let i = 0; i < e.sh; i++) { const v = e.str ? e.of : null, x = at(st, e, i); m.w = Math.max(m.w, tw(txt(Z, st, x, e.of, e.em))); if (typeof x === 'number') { m.lo = Math.min(m.lo, x); m.hi = Math.max(m.hi, x); } }
        const K = marksOf(Z, st, e); m.lab = Math.max(m.lab, ...stack(K)); if (K.some(k => k[1] === -1)) m.neg = 1; if (K.some(k => k[1] === e.sh)) m.over = 1; if (Z.bars && NUMK.has(e.of.k) && !['char', 'bool'].includes(e.of.k) && !e.con && (cfg.bars || e.n > 2)) m.b = 1;
      }
      for (const t of C.N) { const K = nodeT(t); if (Z.hide.has(K.name)) continue; const key = 'N:' + K.name, m = Z.M.get(key) || { t: 'N', K, c: 0, r: 0, w: K.D.map(() => 1), rb: 0 }; Z.M.set(key, m); const p = pv.get(key), L = (K.list ? layL : cfg.gen && K.bin ? layG : layT)(Z, st, K, C, p); pv.set(key, L); LL.set(key, L); m.c = Math.max(m.c, L.cols); m.r = Math.max(m.r, L.rows); m.rb = Math.max(m.rb, L.rb); if (L.B[0]) m.bw = Math.max(m.bw || 0, tw(L.B[0].name)); for (const k of L.pos.keys()) { const [a, b] = k.split(':').map(Number); K.D.forEach((f, i) => { m.w[i] = Math.max(m.w[i], tw(f.type.k === 'arr' ? cstr(st, a, b + f.off, f.type.n) : txt(Z, st, val(st, a, b + f.off), f.type))); }); } }
      const f = st.fr.at(-1), h = f && Z.I.F[f.fn]?.hold; if (h && !cfg.nohold) for (const v of f.vars) if (h.has(v.n) && NUMK.has(v.t.k) && !(cfg.hide || []).includes(v.n)) { const x = val(st, v.id, v.o); if (x !== undefined) { const m = Z.M.get('H') || { t: 'H', ks: [], w: 1 }; Z.M.set('H', m); if (!m.ks.includes(v.n)) m.ks.push(v.n); m.w = Math.max(m.w, tw(txt(Z, st, x, v.t))); } }
      Z.C.push(C); Z.L.push(LL);
    });
    for (const v of V) { v.V = VIEW[v.k]; const m = v.V.size(Z, v); if (m) Z.M.set(v.id, { t: 'V', v, W: m[0], H: m[1] }); }
    /* Xếp các khung thành hàng. */
    let L = [...Z.M]; if (Z.M.has('H') && !L.some(([, m]) => m.b)) { L = L.filter(x => x[0] !== 'H'); Z.M.delete('H'); } for (const [k, m] of L) if (m.t !== 'V') [m.W, m.H] = SIZE[m.t](m); const o = cfg.order || cfg.lay?.flat(), is = n => ([k, m]) => k === n || k.split('.').slice(1).join('.') === n || m.v?.k === n || k === 'N:' + n; if (o) { const p = q => { const i = o.findIndex(n => is(n)(q)); return i < 0 ? 99 : i; }; L.sort((a, b) => p(a) - p(b)); }
    /* lay: mỗi phần tử là một cột, trong cột xếp từ trên xuống. */
    if (cfg.lay) { const C = cfg.lay.map(() => []); for (const q of L) { const i = cfg.lay.findIndex(c => c.some(n => is(n)(q))); C[i < 0 ? C.length - 1 : i].push(q[1]); } const H = c => c.reduce((a, m) => a + m.H + 14, -14); let x = 0; Z.H = Math.max(...C.map(H)); for (const c of C) if (c.length) { const w = Math.max(...c.map(m => m.W)); let y = (Z.H - H(c)) / 2; for (const m of c) { m.x = x + (w - m.W) / 2; m.y = y; y += m.H + 14; } x += w + 34; } Z.W = x - 34; Z.scene = i => scene(Z, i); return Z; }
    const max = cfg.wide || Math.max(700, ...L.map(([, m]) => m.W)); let x = 0, y = 0, h = 0, W = 0; const rows = [[]]; for (const [, m] of L) { if (x && x + 34 + m.W > max) { rows.push([]); y += h + 16; x = 0; h = 0; } m.x = x ? x + 34 : 0; m.y = y; x = m.x + m.W; h = Math.max(h, m.H); W = Math.max(W, x); rows.at(-1).push(m); }
    for (const r of rows) { const w = r.length ? r.at(-1).x + r.at(-1).W : 0, H = Math.max(0, ...r.map(m => m.H)), d = (W - w) / 2; for (const m of r) { m.x += d; if (m.t !== 'V') m.y += (H - m.H) / 2; } } Z.W = Math.max(W, 60); Z.H = y + h; Z.scene = i => scene(Z, i); return Z;
  }
  const at = (st, e, i) => e.str ? (val(st, e.id, e.o) || '').charCodeAt(i) : val(st, e.id, e.o + i * e.s), tagAt = (st, e, i) => e.str ? 's' + i + ':' + at(st, e, i) : st.H.get(e.id)?.tags[e.o + i * e.s], stack = K => { const c = {}; let m = 0; for (const k of K) m = Math.max(m, c[k[1]] = (c[k[1]] || 0) + 1); return [m, 0]; };
  const flat = (t, p = '', o = 0) => (t.fields || []).flatMap(f => f.type.k === 'struct' ? flat(f.type, p + f.name + '.', o + f.off) : [{ n: p + f.name, off: o + f.off, t: f.type }]), fval = (Z, st, e, i, f) => { const o = e.o + i * e.s + f.off; return f.t.k === 'arr' ? (f.t.of.k === 'char' ? cstr(st, e.id, o, f.t.n) : `[${f.t.n}]`) : txt(Z, st, val(st, e.id, o), f.t); };
  /* Đọc ô [i][j] của mảng hai chiều, dù là int a[3][3], int** hay vector<vector<int>>. */
  function two(st, e) { const f = e.two === 1 ? (i, j) => { const l = e.lo || 0, o = e.o + ((i + l) * e.of.n + j + l) * sz(e.of.of); return [val(st, e.id, o), e.id, o]; } : (i, j) => { const v = val(st, e.id, i), id = v?.id ?? v?.con, b = v && st.H.get(id); return b ? [b.vals[(v.o || 0) + j], id, (v.o || 0) + j] : [undefined, -1, 0]; }; f.t = e.two === 1 ? e.of.of : e.two === 3 ? e.of.of : e.of.to; return f; }

  /* ===== Kích thước từng loại khung ===== */
  const CH = 34, BH = 92, cw = m => Math.min(130, Math.max(36, m.w * 9 + 14)), per = m => Math.max(1, Math.floor((760 - (m.neg + m.over) * cw(m)) / cw(m))), RP = m => 24 + CH + 18 + m.lab * 17 + (m.b ? BH : 0) + 8;
  const NG = 36, nodeW = m => m.K.D.map((f, i) => Math.max(34, m.w[i] * 9 + 14)), lw = m => nodeW(m).reduce((a, b) => a + b, 0) + (m.K.prev ? 44 : 22), rp = m => m.rb ? 37 : 84, tn = m => Math.max(36, m.w[Math.max(0, m.K.D.indexOf(m.K.key))] * 9 + 16), tp = m => Math.max(tn(m) + 8, 46);
  const SIZE = {
    A: m => { const p = per(m), r = Math.ceil(Math.max(1, m.n) / p); return [(Math.min(p, Math.max(1, m.n)) + m.neg + m.over) * cw(m) + (m.more ? 24 : 0), 20 + r * (RP(m) - 24)]; }, S: m => [Math.max(76, cw(m) + 60), 24 + Math.max(1, m.n) * 30 + 8],
    2: m => [30 + m.neg * 9 + m.c * cw(m), 36 + m.lab * 17 + m.r * 30], T: m => [34 + m.cols.reduce((a, c) => a + Math.max(34, c * 8.6 + 14), 0), 44 + m.n * 27], H: m => [cw(m) + 20, 20 + m.ks.length * 46],
    N: m => m.K.list ? [Math.max(120, (m.rb ? 78 : 0) + Math.max(1, m.c) * (lw(m) + NG)), (m.rb ? 14 : 26) + Math.max(1, m.r) * rp(m) + (m.rb ? 0 : 6)] : [Math.max(120, m.c * tp(m) + 40), 28 + Math.max(1, m.r) * 58],
  };

  /* ===== Vẽ một bước ===== */
  function scene(Z, i) {
    const st = Z.R.steps[i], C = Z.C[i], O = [], cfg = Z.cfg, rd = new Set(st.rd.map(x => x.join(':'))), wr = new Set(st.wd.map(x => x.join(':'))); if (st.err) { rd.clear(); wr.clear(); }
    const X = {
      Z, st, C, i, rd, wr, O, cfg, num: (n, f) => num(st, n, f), find: n => find(st, n), arr: n => C0(Z, i).find(e => e.title === n || e.names.has(n)), txt: (v, t, e) => txt(Z, st, v, t, e), at: (e, k) => at(st, e, k), tag: (e, k) => tagAt(st, e, k),
      cls: (id, o) => wr.has(id + ':' + o) ? 'wr' : rd.has(id + ':' + o) ? 'rd' : '',
      rect: (k, x, y, w, h, c = '', r = 0) => O.push({ k, t: 'r', p: [x, y, w, h], c, r, z: 0 }), text: (k, x, y, s, c = '', a = 'middle') => O.push({ k, t: 't', p: [x, y], s: String(s), c, a, z: 3 }), line: (k, x1, y1, x2, y2, c = '', b = 0, hd = 0) => O.push({ k, t: 'e', p: [x1, y1, x2, y2, b], c, hd, z: 1 }), circ: (k, x, y, r, c = '') => O.push({ k, t: 'c', p: [x, y, r], c, z: 2 }), pillr: (k, x, y, w, h, c = '') => O.push({ k, t: 'r', p: [x - w / 2, y - h / 2, w, h], c, r: h / 2, z: 2 }),
      /* Giá trị đi theo nhãn nguồn, nên khi chép sang ô khác thì số bay từ ô cũ. */
      val: (slot, x, y, s, tag, c = '', h = 0, w = 0) => O.push({ k: slot, t: 'v', p: [x, y, h], s: String(s), tag, c, w, z: 3 }),
    };
    for (const e of C.A) if (Z.M.has(e.key)) ({ A: dA, S: dS, 2: d2, T: dT }[e.m.t])(X, e, e.m); for (const [k, L] of Z.L[i]) dN(X, Z.M.get(k), L); const H = Z.M.get('H'); if (H) dH(X, H); for (const [, m] of Z.M) if (m.t === 'V') m.v.V.draw(X, m.v, m.x, m.y, m); return O;
  }
  /* Mảng của bước đó kể cả mảng bị giấu, cho các hình riêng. */
  const C0 = (Z, i) => { const c = Z.C[i]; if (!c.all) { c.all = collect(Z, Z.R.steps[i]).A; for (const e of c.all) e.s = sz(e.of); } return c.all; };
  const doneSet = (X, e) => { if (X.cfg.main ? e.title !== X.cfg.main : X.C.A[0] !== e) return null; const D = new Set(); for (const [a, b] of X.st.marks.done || []) for (let i = a; i <= (b ?? a); i++) D.add(i - (e.lo || 0)); return D; };
  const range = (X, e) => { const r = X.cfg.rng?.[e.title]; if (!r) return null; for (let f = X.st.fr.length - 1; f >= 0; f--) { const F = X.st.fr[f], a = F.vars.findLast(v => v.n === r[0]), b = F.vars.findLast(v => v.n === r[1]); if (a && b) { const x = val(X.st, a.id, a.o), y = val(X.st, b.id, b.o); return typeof x === 'number' && typeof y === 'number' ? [x - (e.lo || 0), y - (e.lo || 0)] : null; } } return null; };
  const ttl = (X, e) => X.cfg.title?.[e.title] ?? (e.al.at(-1) && e.al.at(-1) !== e.title ? `${e.al.at(-1)} (là ${e.title})` : e.title);
  function dA(X, e, m) {
    const { st } = X, w = cw(m), p = per(m), rh = RP(m) - 24, K = marksOf(X.Z, st, e), done = doneSet(X, e), rg = range(X, e), nm = X.cfg.names?.[e.title], pin = X.cfg.pin?.[e.title], q1 = pin && num(st, pin[0]) - (e.lo || 0), pv = q1 != null && X.at(e, q1) === num(st, pin[1]) ? q1 : null, as = X.cfg.as?.[e.title], k = e.key, x0 = m.x + m.neg * w, pos = i => [x0 + (i < 0 ? -1 : i >= e.sh && i % p === 0 && i ? p : i % p) * w, m.y + 20 + (i < 0 ? 0 : Math.floor((i >= e.sh && i % p === 0 && i ? i - 1 : i) / p)) * rh + (m.b ? BH : 0)];
    X.text(k + '/t', m.x + m.neg * w, m.y + 11, ttl(X, e) + (e.con === 'queue' ? ', lấy ra ở bên trái' : e.con === 'pq' ? ', phần tử ưu tiên ở bên trái' : ''), 'ti', 'start'); if (!e.sh) X.text(k + '/0', x0 + 2, m.y + 42, 'trống', 'lo', 'start');
    for (let i = 0; i < e.sh; i++) {
      const [x, y] = pos(i), v = X.at(e, i), o = e.str ? e.o : e.o + i * e.s, c = e.str ? (X.rd.has(e.id + ':' + o) && K.some(q => q[1] === i) ? 'rd' : '') : X.cls(e.id, o), off = i >= e.z || rg && (i < rg[0] || i > rg[1]), s = `${c || (done?.has(i) ? 'ok' : pv === i ? 'pin' : '')}${off ? ' dim' : ''}`;
      X.rect(`${k}/${i}`, x, y, w, CH, 'cell ' + s); X.text(`${k}/i${i}`, x + w / 2, y + CH + 13, nm ? nm[i] ?? i : i + (e.lo || 0), 'ix' + (off ? ' dim' : '')); const t = as && v != null && v !== e.em ? as(v) : X.txt(v, e.of, e.em); if (t !== '') { const h = m.b && typeof v === 'number' ? 8 + (m.hi > m.lo ? (v - Math.min(m.lo, m.lo > 0 && m.lo < m.hi * .5 ? 0 : m.lo)) / (m.hi - Math.min(m.lo, m.lo > 0 && m.lo < m.hi * .5 ? 0 : m.lo)) : 1) * (BH - 22) : 0; X.val(`${k}/v${i}`, x + w / 2, y + CH / 2, t, X.tag(e, i), s, h, m.b ? w - 10 : 0); }
    }
    if (m.more) X.text(k + '/m', pos(e.sh - 1)[0] + w + 8, pos(e.sh - 1)[1] + 21, '…', 'lo', 'start'); const c = {}; for (const [n, i] of K) { if (i < -1 || i > e.sh || i === e.sh && !m.over || i === -1 && !m.neg) continue; const [x, y] = pos(i), j = c[i] = (c[i] || 0) + 1; X.text(`${k}/k${n}`, x + w / 2, y + CH + 13 + j * 17, (j === 1 ? '↑' : '') + n, 'lab'); }
  }
  function dS(X, e, m) { const w = cw(m), k = e.key, x = m.x + (m.W - w) / 2, y = i => m.y + 24 + (m.n - 1 - i) * 30, n = Math.min(e.z, e.sh), as = X.cfg.as?.[e.title]; X.text(k + '/t', m.x + m.W / 2, m.y + 11, ttl(X, e), 'ti'); X.line(k + '/a', x - 5, m.y + 20, x - 5, y(0) + 33, 'wall'); X.line(k + '/b', x + w + 5, m.y + 20, x + w + 5, y(0) + 33, 'wall'); X.line(k + '/c', x - 5, y(0) + 33, x + w + 5, y(0) + 33, 'wall'); for (let i = 0; i < n; i++) { X.rect(`${k}/${i}`, x, y(i), w, 28, 'cell ' + X.cls(e.id, e.o + i * e.s), 4); X.val(`${k}/v${i}`, x + w / 2, y(i) + 14, (as && X.at(e, i) !== undefined ? as(X.at(e, i)) : X.txt(X.at(e, i), e.of, e.em)) || '?', X.tag(e, i)); } if (n) X.text(k + '/k', x - 11, y(n - 1) + 19, 'đỉnh →', 'lab', 'end'); else X.text(k + '/0', m.x + m.W / 2, y(0) + 19, 'rỗng', 'lo'); }
  function d2(X, e, m) {
    const w = cw(m), q = two(X.st, e), k = e.key, x0 = m.x + 26 + m.neg * 9, y0 = m.y + 34 + m.lab * 17, nm = X.cfg.names?.[e.title], R0 = marksOf(X.Z, X.st, e, 0), R1 = marksOf(X.Z, X.st, e, 1), c = {}; X.text(k + '/t', m.x, m.y + 11, ttl(X, e), 'ti', 'start');
    for (let j = 0; j < e.c; j++) X.text(`${k}/c${j}`, x0 + j * w + w / 2, y0 - 5, nm ? nm[j] : j + (e.lo || 0), 'ix'); for (let i = 0; i < e.r; i++) { X.text(`${k}/r${i}`, x0 - 7, y0 + i * 30 + 19, nm ? nm[i] : i + (e.lo || 0), 'ix', 'end'); for (let j = 0; j < e.c; j++) { const [v, id, o] = q(i, j); X.rect(`${k}/${i},${j}`, x0 + j * w, y0 + i * 30, w, 30, 'cell ' + X.cls(id, o)); const t = X.txt(v, q.t, e.em); if (t !== '') X.val(`${k}/v${i},${j}`, x0 + j * w + w / 2, y0 + i * 30 + 15, t, X.st.H.get(id)?.tags[o]); } }
    for (const [n, i] of R0) if (i >= 0 && i < e.r) X.text(`${k}/k${n}`, x0 - 20, y0 + i * 30 + 19, n + ' →', 'lab', 'end'); for (const [n, j] of R1) if (j >= 0 && j < e.c) { c[j] = (c[j] || 0) + 1; X.text(`${k}/l${n}`, x0 + j * w + w / 2, y0 - 20 - (c[j] - 1) * 16, n + (c[j] === 1 ? ' ↓' : ''), 'lab'); }
  }
  function dT(X, e, m) {
    const k = e.key, W = m.cols.map(c => Math.max(34, c * 8.6 + 14)), K = marksOf(X.Z, X.st, e), done = doneSet(X, e); X.text(k + '/t', m.x, m.y + 11, ttl(X, e), 'ti', 'start'); let x = m.x + 34; const nm = X.cfg.cols?.[e.title];
    m.f.forEach((f, j) => { X.text(`${k}/h${j}`, x + W[j] / 2, m.y + 32, nm?.[j] || f.n, 'ix'); for (let i = 0; i < e.sh; i++) { const y = m.y + 40 + i * 27, o = e.o + i * e.s + f.off; if (!j) X.text(`${k}/i${i}`, m.x + 26, y + 18, i + (e.lo || 0), 'ix', 'end'); X.rect(`${k}/${i},${j}`, x, y, W[j], 27, 'cell ' + (X.cls(e.id, o) || (done?.has(i) ? 'ok' : '')) + (i >= e.z ? ' dim' : '')); const t = X.cfg.cell?.[e.title]?.[f.n]?.(val(X.st, e.id, o)) ?? fval(X.Z, X.st, e, i, f); if (t !== '' && (i < e.z || !e.con)) X.val(`${k}/v${i},${j}`, x + W[j] / 2, y + 13.5, t, X.st.H.get(e.id)?.tags[o]); } x += W[j]; });
    const c = {}; for (const [n, i] of K) if (i >= 0 && i < e.sh) { c[i] = (c[i] || 0) + 1; X.text(`${k}/k${n}`, x + 6 + (c[i] - 1) * 26, m.y + 58 + i * 27, (c[i] === 1 ? '← ' : ', ') + n, 'lab', 'start'); }
  }
  function dH(X, m) { const w = cw(m), f = X.st.fr.at(-1); m.ks.forEach((n, j) => { const v = f?.vars.findLast(v => v.n === n); if (!v) return; const x = val(X.st, v.id, v.o); if (x === undefined) return; const y = m.y + 18 + j * 46; X.text('H/t' + n, m.x + 10 + w / 2, y - 5, n, 'lab'); X.rect('H/' + n, m.x + 10, y, w, 28, 'cell hold ' + X.cls(v.id, v.o), 6); X.val('H/v' + n, m.x + 10 + w / 2, y + 14, X.txt(x, v.t), X.st.H.get(v.id)?.tags[v.o]); }); }
  function dN(X, m, L) {
    const K = m.K, st = X.st, C = X.C, S = new Set(L.pos.keys()), top = st.fr.length - 1, pr = k => { const i = k.indexOf(':'); return [+k.slice(0, i), +k.slice(i + 1)]; }, kk = 'N:' + K.name, done = new Set((st.marks.seen || []).map(a => a[0])), P = new Map();
    /* Con trỏ nào đang chỉ vào nút nào. Biến của hàm đang chạy và biến gốc ở hàm ngoài cùng. */
    const lab = {}, own = new Set(); for (const r of C.R) if (r.T === K.t && r.v && !r.own && (r.f === top || r.main || r.f < 0 || st.fr[r.f]?.self && r.f === top)) { const k = kv(r.v), s = r.id + ':' + r.o; if (!S.has(k) || own.has(s) && r.f !== top) continue; own.add(s); const n = r.name.replace(/^this\./, ''); if (!(lab[k] ||= []).some(x => x[0] === n)) lab[k].push([n, r.f === top]); } for (const r of C.R) if (r.own && r.T === K.t && S.has(kv(r.v))) (lab[kv(r.v)] ||= []).push([r.name, 1]);
    const wait = new Set(), tn1 = new Set(C.R.filter(r => r.f === top && r.T === K.t).map(r => r.name)); for (const r of C.R) if (r.f < top && !r.main && r.v && tn1.has(r.name)) wait.add(kv(r.v)); const lit = k => { const [a, b] = pr(k); let c = ''; for (const f of K.t.fields) { const q = X.cls(a, b + f.off); if (q === 'wr') return 'wr'; if (q) c = q; } return c; }, dat = (k, f) => { const [a, b] = pr(k); return f.type.k === 'arr' ? cstr(st, a, b + f.off, f.type.n) : X.txt(val(st, a, b + f.off), f.type); }, raw = (k, f) => { const [a, b] = pr(k); return val(st, a, b + f.off); };
    if (K.list) {
      const W = nodeW(m), w = lw(m), pw = K.prev ? 22 : 0, x0 = m.x + (m.rb ? 78 : 0), y0 = m.y + (m.rb ? 6 : 28), p = rp(m), h = 32; for (const [k, [c, r]] of L.pos) P.set(k, [x0 + c * (w + NG), y0 + r * p]); let row = 0;
      for (const b of L.B) { X.text(b.key + '/t', m.x, m.y - 4, b.name, 'ti', 'start'); const K2 = marksOf(X.Z, st, { names: new Set([b.name.split(/\.|->/).pop()]), title: b.name, pl: [], lo: b.lo }); for (let i = 0; i < b.n; i++, row++) { const y = y0 + row * p, v = val(st, b.id, b.o + i); X.text(`${b.key}/i${i}`, m.x + 16, y + 21, X.cfg.names?.[b.name]?.[i] ?? i + (b.lo || 0), 'ix'); X.rect(`${b.key}/${i}`, m.x + 26, y, 28, h, 'cell ' + X.cls(b.id, b.o + i)); const q = P.get(kv(v)); if (q) X.line(`${b.key}/e${i}`, m.x + 40, y + 16, q[0] - 1, q[1] + 16, '', 0, 1); else X.line(`${b.key}/n${i}`, m.x + 26, y + h, m.x + 54, y, 'nul'); const g = K2.find(q => q[1] === i); if (g) X.text(`${b.key}/k`, m.x + 60, y + 21, '← ' + g[0], 'lab', 'start'); } }
      for (const [k, [x, y]] of P) {
        const c = lit(k), a = pr(k), lost = !Object.keys(lab).length ? 0 : 0; X.rect(k, x, y, w, h, 'node ' + (c || (done.has(a[0]) ? 'ok' : wait.has(k) ? 'wait' : '')), 6); let q = x + pw; K.D.forEach((f, i) => { X.text(`${k}/d${i}`, q + W[i] / 2, y + 21, dat(k, f) || '?', X.cls(a[0], a[1] + f.off) === 'wr' ? 'bo' : ''); q += W[i]; X.line(`${k}/l${i}`, q, y, q, y + h, 'sep'); }); if (K.prev) X.line(`${k}/lp`, x + pw, y, x + pw, y + h, 'sep');
        for (const f of K.prev ? [K.next, K.prev] : [K.next]) { const nx = f === K.next, cx = nx ? x + w - 11 : x + 11, v = raw(k, f), t = v && P.get(kv(v)), id = `${k}/e${f.name}`, cy = y + (K.prev ? (nx ? 11 : 21) : 16), cl = X.cls(a[0], a[1] + f.off) === 'wr' ? 'wr' : nx ? '' : 'pv'; if (v === null) X.line(id + 'n', nx ? x + w - 22 : x, y + h, nx ? x + w : x + 22, y, 'nul'); else if (v === undefined) X.text(id + 'q', cx, y + 21, '?', 'lo'); else if (!t) X.text(id + 'q', cx, y + 21, '✕', 'bad'); else { const same = t[1] === y, d = t[0] - x; X.circ(id + 'o', cx, cy, 2.6, 'dot'); if (same && nx && d > 0 && d < (w + NG) * 1.2) X.line(id, cx, cy, t[0] - 1, cy, cl, 0, 1); else if (same && !nx && d < 0 && d > -(w + NG) * 1.2) X.line(id, cx, cy, t[0] + w + 1, cy, cl, 0, 1); else if (same) X.line(id, cx, y + h, t[0] + w * (nx ? .35 : .7), t[1] + h + 1, cl, Math.abs(d) > w * 2.5 ? 34 : 24, 1); else X.line(id, cx, cy, t[0] + w * .4, t[1] > y ? t[1] - 1 : t[1] + h + 1, cl, 0, 1); } }
        chips(X, lab[k], x + w / 2, y - 8, kk, m.x);
      }
      if (!P.size && !L.B.length) { const r = C.R.find(r => r.T === K.t); X.text(kk + '/0', m.x + 4, y0 + 20, r ? `${r.name} ${r.un ? 'chưa gán' : '= NULL'}` : 'chưa có nút nào', 'lo', 'start'); }
    } else {
      const w = tn(m), p = tp(m), x0 = m.x + 20 + p / 2, y0 = m.y + 40, red = X.cfg.red, rf = red && K.D.find(f => f.name === red[0]), ex = K.D.filter(f => f !== K.key && f !== rf && f.type.k !== 'arr'); for (const [k, [c, r]] of L.pos) P.set(k, [x0 + c * p, y0 + r * 58]);
      for (const [k, [x, y]] of P) {
        const [a, b] = pr(k); L.G?.get(k)?.slice(1).forEach(c => { const t = P.get(c), d = Math.hypot(t[0] - x, t[1] - y); X.line(`${k}/g${c}`, x, y, t[0] - (t[0] - x) / d * 19, t[1] - (t[1] - y) / d * 19, 'cut'); }); K.L.forEach((f, i) => { const v = val(st, a, b + f.off), t = v && P.get(kv(v)); if (t) { const d = Math.hypot(t[0] - x, t[1] - y) || 1, h = L.G && i ? w / 2 : 19; X.line(`${k}/e${i}`, x, y, t[0] - (t[0] - x) / d * h, t[1] - (t[1] - y) / d * h, X.cls(a, b + f.off) === 'wr' ? 'wr' : L.G && i ? 'pv' : '', 0, 1); } else if (v && !t) X.text(`${k}/q${i}`, x + (i ? 14 : -14), y + 32, '✕', 'bad'); });
        const c = lit(k); X.pillr(k, x, y, w, 36, 'node ' + (rf ? (dat(k, rf) === red[1] ? 'red ' : 'blk ') : '') + (c || (done.has(a) ? 'ok' : wait.has(k) ? 'wait' : ''))); X.text(`${k}/d`, x, y + 5, dat(k, K.key) || '?', rf ? 'onc' : X.cls(a, b + K.key.off) === 'wr' ? 'bo' : ''); if (ex.length) X.text(`${k}/x`, x + w / 2 + 2, y - 11, ex.map(f => dat(k, f)).join(','), 'ix', 'start'); chips(X, lab[k], x, y - 23, kk, m.x);
      }
      const s = C.S.findLast(s => s.T === K.t && s.f === top && P.has(s.p)); if (s) { const [x, y] = P.get(s.p), d = K.L.findIndex(f => f.off === s.off) > 0 ? 1 : -1; X.line(kk + '/se', x, y, x + d * p * .42, y + 38, 'dsh'); X.circ(kk + '/sc', x + d * p * .5, y + 52, 13, 'dsh'); X.text(kk + '/st', x + d * p * .5, y + 56, s.name, 'lab'); }
      if (!P.size) { const r = C.R.find(r => r.T === K.t); X.text(kk + '/0', m.x + 4, y0 + 5, r ? `${r.name} ${r.un ? 'chưa gán' : '= NULL'}` : 'cây rỗng', 'lo', 'start'); }
    }
  }
  function chips(X, L, x, y, k, x0) { if (!L) return; const w = L.map(l => tw(l[0]) * 7.6 + 12), W = w.reduce((a, b) => a + b, 0) - 6; let q = Math.max(x0, x - W / 2); L.forEach(([n, t], i) => { X.text(`${k}/p${n}${t ? '' : '~'}`, q + (w[i] - 6) / 2, y, n, t ? 'lab' : 'lab low'); q += w[i]; }); }

  /* ===== Hình riêng cho từng loại bài =====
     Mỗi hình có size(Z, v) trả về [rộng, cao] và draw(X, v, x, y). */
  const each = (Z, f) => Z.R.steps.forEach((s, i) => f(s, i));
  const VIEW = {
    /* Cây các lần gọi hàm. v.fn: tên hàm (biểu thức chính quy). v.lb: hàm quay lui Try(k) thì ghi các giá trị đã gán x[1..k-1] thay cho tên hàm. */
    calls: {
      size(Z, v) {
        const A = Z.R.calls, keep = A.map((c, i) => v.fn.test(c.fn) && c.fn !== 'main'), N = A.map((c, i) => ({ c, i, ch: [] })), root = []; let n = 0; A.forEach((c, i) => { if (!keep[i]) return; n++; let u = c.up; while (u >= 0 && !keep[u]) u = A[u].up; (u >= 0 ? N[u].ch : root).push(N[i]); }); if (!n || n > (v.max || 90)) return null;
        const pre = c => { const k = +c.S[0], e = C0(Z, c.a).find(e => e.title === v.lb); return !(k > 1) || !e ? 'gốc' : Array.from({ length: k - 1 }, (_, i) => at(Z.R.steps[c.a], e, i + (e.lo ? 0 : 1))).join(' '); }, nm = new Set(root.flatMap(r => r.c.fn)), lb = c => { const a = c.S.filter(s => !/^[A-Za-z_]\w*$/.test(s) || /^(NULL|true|false)$/.test(s)).map(s => s.replace(/^nút /, '').replace(/^'(.)'$/, '$1')).join(v.sep || ', '); return v.lb ? pre(c) : v.short || n > 22 ? a : `${c.fn}(${a})`; }; let x = 0, d = 0; const w = Math.max(38, ...N.filter((_, i) => keep[i]).map(q => Math.max(tw(lb(q.c)), q.c.ret ? tw(q.c.ret) + 2 : 0) * 7.8 + 16)); const go1 = (q, y) => { d = Math.max(d, y); q.y = y; q.s = lb(q.c); q.ch.forEach(k => go1(k, y + 1)); q.x = q.ch.length ? (q.ch[0].x + q.ch.at(-1).x) / 2 : x++; }; root.forEach(r => go1(r, 0)); v.N = N.filter((_, i) => keep[i]); v.w = w; v.p = w + 8; return [Math.max(160, x * v.p), 24 + (d + 1) * 56];
      },
      draw(X, v, x, y) { const on = new Set(X.st.fr.map(f => f.c)), top = X.st.fr.at(-1)?.c; X.text(v.id + '/t', x, y + 11, v.t || 'Các lần gọi hàm', 'ti', 'start'); for (const q of v.N) { if (q.c.a > X.i) continue; const a = x + q.x * v.p + v.p / 2, b = y + 34 + q.y * 56; q.ch.forEach(k => { if (k.c.a <= X.i) X.line(`${v.id}/e${k.i}`, a, b + 12, x + k.x * v.p + v.p / 2, y + 34 + k.y * 56 - 12, 'thin'); }); X.pillr(`${v.id}/${q.i}`, a, b, v.w, 24, 'node ' + (q.i === top ? 'rd' : on.has(q.i) ? 'wait' : 'ok')); X.text(`${v.id}/s${q.i}`, a, b + 4.5, q.s, 'sm1'); if (q.c.ret != null && q.c.z >= 0 && q.c.z <= X.i + 1 && !on.has(q.i) || q.c.ret != null && q.i === top && X.st.msg.includes('trả về')) X.text(`${v.id}/r${q.i}`, a, b + 24, '= ' + q.c.ret.replace(/^nút /, ''), 'lab'); } },
    },
    /* Đồ thị. P {đỉnh: [x, y]}, adj ma trận kề (hoặc E [[u, v, w]]), names tên đỉnh, vis mảng đã thăm, d mảng khoảng cách, par mảng đỉnh trước, cur biến đỉnh đang xét, to biến đỉnh kề.
       off: 1 khi code đánh số đỉnh từ 1. path [mảng thứ tự đi, mảng đã qua]: vẽ đường đi đang có. */
    graph: {
      size(Z, v) { v.n = v.P.length; return [v.W || Math.max(...v.P.map(p => p[0])) + 34, v.H || Math.max(...v.P.map(p => p[1])) + 44]; },
      draw(X, v, x, y) {
        const nm = i => v.names?.[i] ?? i + (v.base || 0), P = v.P.map(p => [x + p[0], y + p[1]]), b0 = v.base || 0, A = v.adj && X.arr(v.adj), q = A && two(X.st, A), o1 = v.off || 0, sh = x => x == null ? x : x - o1, ed = L => new Set((L || []).map(a => a.slice(0, 2).map(sh).sort((a, b) => a - b).join('-'))), g = (n, i) => { const e = n && X.arr(n); return e ? X.at(e, i + (e.lo ? 0 : o1)) : undefined; }, [u, t] = (v.pair ? v.pair(X) || [] : [v.cur && X.num(v.cur), v.to && X.num(v.to)]).map(sh), M = X.st.marks, tree = ed(M.edge), drop = ed(M.drop), done = new Set(v.nd ? [] : (M.done || []).map(a => a[0] - o1));
        const E = A ? [] : v.E || []; if (A) for (let i = 0; i < v.n; i++) for (let j = v.dir ? 0 : i + 1; j < v.n; j++) { const w = q(i + (v.off || 0), j + (v.off || 0))[0]; if (w && w < 1e9) E.push([i, j, w]); } if (A) v.E = E;
        for (const [a, b, w] of E) { const k = [a, b].sort((a, b) => a - b).join('-'), par = v.par && (g(v.par, b) === a + o1 || !v.dir && g(v.par, a) === b + o1), at1 = u != null && t != null && (u === a && t === b || !v.dir && u === b && t === a), c = tree.has(k) || par ? 'wr' : drop.has(k) ? 'cut' : at1 ? 'rd' : 'eg', [p, r] = [P[a], P[b]], d = Math.hypot(r[0] - p[0], r[1] - p[1]), s = 18 / d; X.line(`${v.id}/e${a}-${b}`, p[0] + (r[0] - p[0]) * s, p[1] + (r[1] - p[1]) * s, r[0] - (r[0] - p[0]) * s, r[1] - (r[1] - p[1]) * s, c, 0, v.dir); if (v.w) { const f = v.wp?.[a + '-' + b] || .5; X.text(`${v.id}/w${a}-${b}`, p[0] + (r[0] - p[0]) * f, p[1] + (r[1] - p[1]) * f + 5, w, 'wt' + (c === 'rd' || c === 'wr' ? ' bo' : '')); } }
        if (v.path) { const go1 = [], pt = v.path[2]; for (let i = 0; i < v.n; i++) { const q = g(v.path[0], i), z = q && q - o1; if (!q || !pt && !g(v.path[1], z) || go1.includes(z)) break; go1.push(z); } if (pt && go1.length === v.n && X.num(pt)) go1.push(go1[0]); go1.forEach((q, i) => { if (!i) return; const p = P[go1[i - 1]], r = P[q], s = 18 / Math.hypot(r[0] - p[0], r[1] - p[1]); X.line(`${v.id}/q${i}`, p[0] + (r[0] - p[0]) * s, p[1] + (r[1] - p[1]) * s, r[0] - (r[0] - p[0]) * s, r[1] - (r[1] - p[1]) * s, 'wr', 0, 1); }); }
        P.forEach(([a, b], i) => { const c = u === i || v.pair && t === i ? 'rd' : v.col ? '' : done.has(i) || v.vis && g(v.vis, i) ? 'ok' : v.que && inq(X, v.que, i + o1) ? 'wait' : ''; X.circ(`${v.id}/${i}`, a, b, 18, 'node ' + c); X.text(`${v.id}/n${i}`, a, b + 5, nm(i), c === 'rd' ? 'bo' : ''); const d = g(v.d, i); if (d !== undefined) X.text(`${v.id}/d${i}`, a + (v.dp?.[i]?.[0] ?? 0), b + (v.dp?.[i]?.[1] ?? 34), d === 2147483647 || d >= 1e9 ? '∞' : v.dn ? v.dn + d : d, 'lab'); });
      },
    },
    /* Mảng vẽ thành cây (đống). a: tên mảng, n: biến số phần tử còn trong đống. Phần tử là struct thì viết các trường cách nhau bằng dấu phẩy. */
    heap: {
      size(Z, v) { let m = 0; each(Z, (s, i) => { const e = C0(Z, i).find(e => e.title === v.a || e.names.has(v.a)); if (e) m = Math.max(m, Math.min(15, Z.M.get(e.key)?.n || e.n)); }); v.m = m; v.L = Math.floor(Math.log2(Math.max(1, m))) + 1; v.W = Math.max(300, 2 ** (v.L - 1) * 58); return m ? [v.W, 38 + v.L * 58] : null; },
      draw(X, v, x, y) { const e = X.arr(v.a); if (!e) return; const n = Math.min(v.m, X.num(v.n) ?? v.m), p = i => { const d = Math.floor(Math.log2(i + 1)), k = i + 1 - 2 ** d; return [x + (k + .5) * v.W / 2 ** d, y + 46 + d * 58]; }, lo = e.lo || 0, r = v.r && X.num(v.r) - lo, S = e.of.k === 'struct' ? flat(e.of) : null, fv = (i, f) => val(X.st, e.id, e.o + i * e.s + f.off), done = new Set((X.st.marks.done || []).flatMap(([a, b]) => Array.from({ length: (b ?? a) - a + 1 }, (_, i) => a + i - lo))); X.text(v.id + '/t', x, y + 11, v.t || 'Cùng mảng đó vẽ thành cây', 'ti', 'start'); for (let i = 0; i < v.m; i++) { const [a, b] = p(i), out = i >= n, c = (S ? S.map(f => X.cls(e.id, e.o + i * e.s + f.off)).sort().at(-1) : X.cls(e.id, e.o + i * e.s)) || (done.has(i) ? 'ok' : ''); if (i && !out) { const [c1, d1] = p(i - 1 >> 1), l = Math.hypot(a - c1, b - d1); X.line(`${v.id}/e${i}`, c1, d1, a - (a - c1) / l * 18, b - (b - d1) / l * 18, 'thin'); } if (X.at(e, i) === undefined || S && out) continue; if (S) { const s = S.map(f => X.txt(fv(i, f), f.t)).join(', '); X.pillr(`${v.id}/${i}`, a, b, 54, 34, 'node ' + c); X.val(`${v.id}/v${i}`, a, b, s, 'h' + s); } else { X.circ(`${v.id}/${i}`, a, b, 18, 'node ' + c + (out ? ' dim' : '')); X.val(`${v.id}/v${i}`, a, b, X.txt(X.at(e, i), e.of), X.tag(e, i), out ? 'dim' : ''); } X.text(`${v.id}/i${i}`, a + (S ? 32 : 24), b - 12, i + lo, 'ix' + (out ? ' dim' : '')); if (r === i) X.text(`${v.id}/r`, a - 26, b + 5, v.r + ' →', 'lab', 'end'); } },
    },
    /* Tháp Hà Nội. n: số đĩa, mỗi lần chuyển là @move(từ, tới) với mã ký tự A, B, C. */
    hanoi: {
      size(Z, v) { return [540, 60 + v.n * 24]; },
      draw(X, v, x, y) { const G = [[], [], []], b = y + 34 + v.n * 24; for (let i = v.n; i >= 1; i--) G[0].push(i); for (const [f, t] of X.st.marks.move || []) { const d = G[f - 65].pop(); if (d) G[t - 65].push(d); } G.forEach((L, i) => { const c = x + 90 + i * 180; X.line(`${v.id}/p${i}`, c, y + 16, c, b, 'wall'); X.line(`${v.id}/b${i}`, c - 78, b, c + 78, b, 'wall'); X.text(`${v.id}/t${i}`, c, b + 20, 'ABC'[i], 'ti'); L.forEach((d, j) => { const w = 34 + d * (112 / v.n); X.O.push({ k: `${v.id}/d${d}`, t: 'r', p: [c - w / 2, b - 23 - j * 24, w, 21], c: 'disk d' + (d - 1) % 5, r: 8, z: 2 }); X.text(`${v.id}/s${d}`, c, b - 8 - j * 24, d, 'on'); }); }); },
    },
    /* Bàn cờ xếp hậu. x: mảng cột của hậu ở từng hàng, n: biến số hậu, i j: ô đang thử, base: chỉ số bắt đầu. */
    board: {
      size(Z, v) { v.N = Z.R.steps.reduce((m, s) => Math.max(m, num(s, v.n) || 0), 0) || 4; v.s = Math.min(48, 260 / v.N); return [v.N * v.s + 30, v.N * v.s + 26]; },
      draw(X, v, x, y) { const e = X.arr(v.x), b = v.base || 0, s = v.s, i0 = X.num(v.i), j0 = X.num(v.j), x0 = x + 24, y0 = y + 20, put = []; for (let i = 0; i < v.N; i++) { X.text(`${v.id}/r${i}`, x0 - 7, y0 + i * s + s / 2 + 5, i + b, 'ix', 'end'); X.text(`${v.id}/c${i}`, x0 + i * s + s / 2, y0 - 5, i + b, 'ix'); const q = e && X.at(e, i + b); if (q) put.push([i, q - b]); } for (let i = 0; i < v.N; i++) for (let j = 0; j < v.N; j++) { const hit = put.some(([a, c]) => i > a && (c === j || Math.abs(c - j) === i - a)), cur = i0 != null && i + b === i0 && j + b === j0; X.rect(`${v.id}/${i},${j}`, x0 + j * s, y0 + i * s, s, s, `cell ${(i + j) % 2 ? 'dk' : ''} ${cur ? (hit ? 'bad' : 'rd') : hit ? 'atk' : ''}`); } for (const [i, j] of put) X.text(`${v.id}/q${i}`, x0 + j * s + s / 2, y0 + i * s + s / 2 + s * .24, '♛', 'qn'); },
    },
    /* Các đoạn thẳng nằm trên một trục. a: mảng struct có hai trường đầu là mút trái, mút phải. last: biến giữ mút phải cuối cùng đã chọn. */
    segs: {
      size(Z, v) { let n = 0, m = 1; each(Z, (s, i) => { const e = C0(Z, i).find(e => e.title === v.a); if (e) { n = Math.max(n, e.n); for (let k = 0; k < e.n * e.s; k++) m = Math.max(m, val(s, e.id, e.o + k) || 0); } }); v.n = n; v.m = m; v.u = Math.min(40, 560 / m); return [m * v.u + 60, n * 32 + 46]; },
      draw(X, v, x, y) { const e = X.arr(v.a); if (!e) return; const u = v.u, x0 = x + 26, b = y + 8 + v.n * 32, dn = new Set((X.st.marks.done || []).map(a => a[0])), dr = new Set((X.st.marks.drop || []).map(a => a[0])), l = X.num(v.last), st = v.m > 24 ? 5 : v.m > 14 ? 2 : 1; X.line(v.id + '/ax', x0 - 8, b, x0 + v.m * u + 12, b, 'thin', 0, 1); for (let k = 0; k <= v.m; k += st) X.text(`${v.id}/k${k}`, x0 + k * u, b + 18, k, 'ix'); for (let i = 0; i < e.n; i++) { const p = val(X.st, e.id, e.o + i * e.s), q = val(X.st, e.id, e.o + i * e.s + 1), c = X.cls(e.id, e.o + i * e.s) || X.cls(e.id, e.o + i * e.s + 1); X.O.push({ k: `${v.id}/s${i}`, t: 'r', p: [x0 + p * u, y + 6 + i * 32, (q - p) * u, 24], c: 'cell ' + (c || (dn.has(i) ? 'ok' : '')) + (dr.has(i) ? ' dim' : ''), r: 8, z: 1 }); X.text(`${v.id}/t${i}`, x0 + (p + q) / 2 * u, y + 23 + i * 32, `${p}, ${q}`, 'sm1' + (dr.has(i) ? ' dim' : '')); } if (l != null && l >= 0) { X.line(v.id + '/l', x0 + l * u, y, x0 + l * u, b, 'dsh'); X.text(v.id + '/lt', x0 + l * u, b + 34, 'last = ' + l, 'lab'); } },
    },
    /* Lưới ô vuông. a: mảng hai chiều đánh số từ lo, R hàng, C cột, i j: ô đang xét, box: cạnh khối kẻ đậm, wall: giá trị là tường, num: 1 thì viết số (0 là trống). @buoc(hàng, cột, số) ghi số vào ô đã tới. */
    grid: {
      size(Z, v) { v.s = Math.min(v.num ? 44 : 32, 420 / v.C); return [v.C * v.s + 34, v.R * v.s + 30]; },
      draw(X, v, x, y) { const e = X.arr(v.a), lo = v.lo || 0, s = v.s, x0 = x + 24, y0 = y + 22, M = new Map((X.st.marks.buoc || []).map(([r, c, k]) => [r + ',' + c, k])), i0 = X.num(v.i), j0 = X.num(v.j), q = e && two(X.st, e); if (!e) return; for (let j = 0; j < v.C; j++) X.text(`${v.id}/c${j}`, x0 + j * s + s / 2, y0 - 6, j + lo, 'ix'); for (let i = 0; i < v.R; i++) { X.text(`${v.id}/r${i}`, x0 - 7, y0 + i * s + s / 2 + 5, i + lo, 'ix', 'end'); for (let j = 0; j < v.C; j++) { const [z, id, o] = q(i + (e.lo ? 0 : lo), j + (e.lo ? 0 : lo)), wall = v.wall !== undefined && z === v.wall, k = M.get(`${i + lo},${j + lo}`), cur = i0 === i + lo && j0 === j + lo; X.rect(`${v.id}/${i},${j}`, x0 + j * s, y0 + i * s, s, s, 'cell ' + (wall ? 'wall1' : (v.num && X.cls(id, o)) || (cur ? 'rd' : k !== undefined ? 'ok' : ''))); const t = v.num ? z || '' : k ?? ''; if (t !== '') X.text(`${v.id}/v${i},${j}`, x0 + j * s + s / 2, y0 + i * s + s / 2 + 5, t, 'bo'); } } if (v.box) for (let k = 0; k <= v.R; k += v.box) { X.line(`${v.id}/h${k}`, x0, y0 + k * s, x0 + v.C * s, y0 + k * s, 'wall'); X.line(`${v.id}/w${k}`, x0 + k * s, y0, x0 + k * s, y0 + v.R * s, 'wall'); } },
    },
    /* Rừng biểu diễn các tập không giao nhau. p: mảng nút cha (đánh số từ 1, gốc trỏ về chính nó), r: mảng hạng, n: số phần tử, cur: [biến đang xét]. */
    forest: {
      lay(X, v) { const e = X.arr(v.p), P = [], pos = {}; let x = 0, d = 0; if (!e) return null; for (let i = 0; i < v.n; i++) P.push(X.at(e, i + (e.lo ? 0 : 1)) - 1); const ch = i => P.flatMap((p, k) => p === i && k !== i ? [k] : []), put = (i, y) => { d = Math.max(d, y); const c = ch(i); c.forEach(k => put(k, y + 1)); pos[i] = [c.length ? (pos[c[0]][0] + pos[c.at(-1)][0]) / 2 : x++, y]; }; P.forEach((p, i) => { if (p === i) put(i, 0); }); return { P, pos, w: x, d: d + 1, e }; },
      size(Z, v) { let d = 1; each(Z, (s, i) => { const L = this.lay({ arr: n => C0(Z, i).find(e => e.title === n), at: (e, k) => at(s, e, k) }, v); if (L) d = Math.max(d, L.d); }); v.d = d; return [v.n * 50 + 10, 26 + d * 62]; },
      draw(X, v, x, y) { const L = this.lay(X, v); if (!L) return; X.text(v.id + '/t', x, y + 11, v.t || 'Mỗi cây là một tập, gốc là định danh', 'ti', 'start'); const { P, pos, e } = L, sx = (v.n - L.w) * 25, at1 = i => [x + 30 + sx + pos[i][0] * 50, y + 46 + pos[i][1] * 62], lb = {}, R = v.r && X.arr(v.r); for (const n of v.cur || []) { const q = X.num(n); if (q != null) (lb[q - 1] ||= []).push(n); } P.forEach((p, i) => { if (!pos[i]) return; const [a, b] = at1(i), c = X.cls(e.id, e.o + (i + (e.lo ? 0 : 1)) * e.s); if (p !== i) { const [q, w] = at1(p), s = 19 / Math.hypot(q - a, w - b); X.line(`${v.id}/e${i}`, a, b, q - (q - a) * s, w - (w - b) * s, c === 'wr' ? 'wr' : '', 0, 1); } X.circ(`${v.id}/${i}`, a, b, 18, 'node ' + (c || (lb[i] ? 'pin' : ''))); X.text(`${v.id}/n${i}`, a, b + 5, i + 1); if (R && p === i) X.text(`${v.id}/r${i}`, a + 21, b - 12, 'r=' + X.at(R, i + (R.lo ? 0 : 1)), 'ix', 'start'); if (lb[i]) X.text(`${v.id}/l${i}`, a, b + 34, lb[i].join(', '), 'lab'); }); },
    },
    /* Hàng đợi vòng. a mảng, f r biến đầu và cuối, n biến số phần tử. */
    ring: {
      size(Z, v) { let m = 0; each(Z, (s, i) => { const e = C0(Z, i).find(e => e.title === v.a); if (e) m = Math.max(m, e.n); }); v.m = m; return m ? [290, 262] : null; },
      draw(X, v, x, y) { const e = X.arr(v.a); if (!e) return; const cx = x + 145, cy = y + 131, R = 78, f = X.num(v.f), r = X.num(v.r), n = v.n ? X.num(v.n) : f < 0 ? 0 : (r - f + v.m) % v.m + 1, p = (i, R1) => { const a = i / v.m * 2 * Math.PI - Math.PI / 2; return [cx + R1 * Math.cos(a), cy + R1 * Math.sin(a)]; }, L = {}; for (let i = 0; i < v.m; i++) { const [a, b] = p(i, R), inq1 = n > 0 && (i - f + v.m) % v.m < n; X.O.push({ k: `${v.id}/${i}`, t: 'r', p: [a - 21, b - 17, 42, 34], c: 'cell ' + (X.cls(e.id, e.o + i * e.s) || (inq1 ? 'ok' : 'dim')), r: 8, z: 2 }); const t = X.txt(X.at(e, i), e.of); if (t !== '') X.val(`${v.id}/v${i}`, a, b, t, X.tag(e, i), inq1 ? '' : 'dim'); const [c, d] = p(i, R - 36); X.text(`${v.id}/i${i}`, c, d + 5, i, 'ix'); } for (const [k, i] of [[v.f, f], [v.r, r]]) if (i >= 0) { L[i] = (L[i] || 0) + 1; const [a, b] = p(i, R + 36); X.text(`${v.id}/k${k}`, a, b + 5 + (L[i] - 1) * 16 * (b < cy ? -1 : 1), k.split('.').pop(), 'lab'); } X.text(v.id + '/n', cx, cy + 5, n != null ? `${n} phần tử` : '', 'lo'); },
    },
    /* So khớp chuỗi. v văn bản, p mẫu, i vị trí đặt mẫu, j ký tự đang so. */
    match: {
      size(Z, v) { let a = 0, b = 0; each(Z, s => { for (const [n, k] of [[v.v, 0], [v.p, 1]]) { const e = find(s, n); if (e) { const L = str(s, e).length; k ? b = Math.max(b, L) : a = Math.max(a, L); } } }); v.a = a; v.b = b; v.s = Math.min(38, 700 / Math.max(1, a + 1)); return a ? [Math.max(200, (a + 1) * v.s), 150] : null; },
      draw(X, v, x, y) { const V = find(X.st, v.v), P = find(X.st, v.p); if (!V || !P) return; const a = str(X.st, V), b = str(X.st, P), s = v.s; let i = v.i ? X.num(v.i) : null, j = X.num(v.j); if (v.kmp) i = i == null ? null : i - (j || 0); i ??= 0; const cmp = X.st.yes != null && j != null && /\[/.test(X.st.msg), ok = X.st.yes && cmp, z = X.st.marks.found; for (let k = 0; k < a.length; k++) { const m = k - i, c = m >= 0 && m < Math.min(j ?? 0, b.length) ? 'ok' : m === j && j < b.length ? (cmp ? (/!=/.test(X.st.msg) !== ok ? 'ok' : 'bad') : 'rd') : ''; X.text(`${v.id}/i${k}`, x + k * s + s / 2, y + 14, k, 'ix'); X.rect(`${v.id}/a${k}`, x + k * s, y + 20, s, 34, 'cell ' + c); X.text(`${v.id}/x${k}`, x + k * s + s / 2, y + 43, a[k], 'bo'); if (k < b.length) { X.rect(`${v.id}/b${k}`, x + (i + k) * s, y + 74, s, 34, 'cell ' + (z ? 'ok' : k < (j ?? 0) ? 'ok' : k === j ? (cmp ? (/!=/.test(X.st.msg) !== ok ? 'ok' : 'bad') : 'rd') : '')); X.text(`${v.id}/y${k}`, x + (i + k) * s + s / 2, y + 97, b[k], 'bo'); } } if (j != null && j <= b.length) X.text(`${v.id}/j`, x + (i + j) * s + s / 2, y + 126, '↑j = ' + j, 'lab'); },
    },
    /* Mỗi lần chạy thân vòng lặp là một chấm: @dot(hàng, cột). */
    dots: { size(Z, v) { let r = 0, c = 0; for (const [a, b] of Z.R.steps.at(-1).marks.dot || []) { r = Math.max(r, a); c = Math.max(c, b); } v.s = Math.min(26, 420 / (c + 1), 230 / (r + 1)); v.r = r; return [Math.max(300, (c + 1) * v.s + 50), (r + 1) * v.s + 30]; }, draw(X, v, x, y) { const D = X.st.marks.dot || [], s = v.s; X.text(v.id + '/t', x, y + 11, v.t || 'Mỗi chấm là một lần chạy thân vòng lặp', 'ti', 'start'); const R = new Set(); D.forEach(([a, b], i) => { if (!R.has(a)) { R.add(a); X.text(`${v.id}/r${a}`, x + 30, y + 24 + a * s + s / 2 + 5, v.l ? v.l + '=' + a : a, 'ix', 'end'); } X.circ(`${v.id}/${a},${b}`, x + 38 + b * s + s / 2, y + 24 + a * s + s / 2, s * .34, 'pt ' + (i === D.length - 1 && X.st.now.dot ? 'wr' : 'ok')); }); } },
    /* Vài biến quan trọng viết to. a: [[tên biến, chú thích]] */
    nums: { size: (Z, v) => [v.a.length * 128, 74], draw(X, v, x, y) { v.a.forEach(([n, s], i) => { const q = X.find(n); X.rect(`${v.id}/${n}`, x + i * 128, y + 4, 116, 62, 'cell ' + (q && X.wr.has(q.id + ':' + q.o) ? 'wr' : ''), 12); X.text(`${v.id}/v${n}`, x + i * 128 + 58, y + 34, q && q.v !== undefined ? X.txt(q.v, q.t) : '…', 'bg'); X.text(`${v.id}/s${n}`, x + i * 128 + 58, y + 56, s || n, 'ix'); }); } },
  };
  const str = (st, e) => typeof e.v === 'string' ? e.v : e.v?.id != null ? cstr(st, e.v.id, e.v.o, 200) : e.t?.k === 'arr' ? cstr(st, e.id, e.o, e.t.n) : '', inq = (X, n, i) => { const e = X.arr(n); if (!e) return false; const f = X.num(X.cfg.qf || 'front'), r = X.num(X.cfg.qr || 'rear'); for (let k = f ?? 0; k < (r ?? e.n); k++) if (X.at(e, k) === i) return true; return false; };

  /* ===== Bút vẽ: cho nét chạy từ chỗ cũ sang chỗ mới ===== */
  const NS = 'http://www.w3.org/2000/svg', mk = (n, a = {}) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; }, f1 = x => Math.round(x * 10) / 10;
  const DRAW = {
    r: { mk: o => mk('rect', { rx: o.r }), ap: (e, p) => { e.setAttribute('x', f1(p[0])); e.setAttribute('y', f1(p[1])); e.setAttribute('width', f1(Math.max(0, p[2]))); e.setAttribute('height', f1(Math.max(0, p[3]))); } },
    c: { mk: () => mk('circle'), ap: (e, p) => { e.setAttribute('cx', f1(p[0])); e.setAttribute('cy', f1(p[1])); e.setAttribute('r', f1(p[2])); } }, t: { mk: o => mk('text', { 'text-anchor': o.a }), ap: (e, p) => { e.setAttribute('x', f1(p[0])); e.setAttribute('y', f1(p[1])); } },
    e: { mk: o => { const g = mk('g'); g.append(mk('path'), ...(o.hd ? [mk('path', { class: 'hd' })] : [])); return g; }, ap: (g, [a, b, c, d, w]) => { const A = w ? -Math.PI / 2 * Math.sign(w) : Math.atan2(d - b, c - a), hd = g.childNodes[1], q = hd ? 6 : 0, x = c - q * Math.cos(A), y = d - q * Math.sin(A), h = t => `${f1(c - 10 * Math.cos(A + t))} ${f1(d - 10 * Math.sin(A + t))}`; g.firstChild.setAttribute('d', w ? `M${f1(a)} ${f1(b)}C${f1(a)} ${f1(b + w)} ${f1(c)} ${f1(d + w)} ${f1(x)} ${f1(y)}` : `M${f1(a)} ${f1(b)}L${f1(x)} ${f1(y)}`); hd?.setAttribute('d', `M${f1(c)} ${f1(d)}L${h(.45)}L${h(-.45)}Z`); } },
    v: { mk: () => { const g = mk('g'); g.append(mk('rect', { class: 'cot', rx: 4 }), mk('text', { 'text-anchor': 'middle', y: 5 })); return g; }, ap: (g, [x, y, h]) => { g.setAttribute('transform', `translate(${f1(x)} ${f1(y)})`); const b = g.firstChild; if (h > 0) { b.setAttribute('y', f1(-20 - h)); b.setAttribute('height', f1(h)); } } },
  };
  function pen(svg) {
    const G = [0, 1, 2, 3].map(() => mk('g')); svg.replaceChildren(...G); let on = new Map(), raf = 0, t0 = 0, dur = 0;
    const dress = (n, o) => { if (n.c !== o.c) { n.el.setAttribute('class', `${o.t === 'v' ? 'vl ' : o.t === 'e' ? 'ln ' : ''}${o.c}`); n.c = o.c; } if (o.s !== n.s) { (o.t === 'v' ? n.el.lastChild : n.el).textContent = o.s; n.s = o.s; } if (o.t === 'v' && n.w !== o.w) { n.el.firstChild.setAttribute('width', o.w); n.el.firstChild.setAttribute('x', -o.w / 2); n.el.firstChild.style.display = o.w ? '' : 'none'; n.w = o.w; } };
    const paint = u => { const e = u < 1 ? 1 - (1 - u) ** 3 : 1; for (const n of on.values()) if (n.go) { n.at = n.to.map((v, i) => n.fr[i] + (v - n.fr[i]) * e); DRAW[n.t].ap(n.el, n.at); if (e === 1) n.go = 0; } };
    const tick = t => { const u = Math.min(1, (t - t0) / dur); paint(u); raf = u < 1 ? requestAnimationFrame(tick) : 0; };
    return function draw(O, ms) {
      cancelAnimationFrame(raf); raf = 0; const nw = new Map(), old = on, free = new Map(), still = document.hidden || !(ms > 0); svg.classList.toggle('still', still);
      /* Giá trị: giữ nguyên nếu ô vẫn chứa đúng nó, không thì tìm nơi nó vừa rời đi, không có thì chép từ nơi nó còn nằm. */
      const V = O.filter(o => o.t === 'v'), src = new Map(), keep = new Set(); for (const [k, n] of old) if (n.t === 'v') { const o = V.find(o => o.k === k); if (o && o.tag === n.tag) keep.add(k); else (free.get(n.tag) || free.set(n.tag, []).get(n.tag)).push(k); (src.get(n.tag) || src.set(n.tag, []).get(n.tag)).push(n.at); } const took = new Set();
      for (const o of O) {
        let n = null, fr = null; if (o.t === 'v') { if (keep.has(o.k)) n = old.get(o.k); else { const L = free.get(o.tag), pn = o.k.split('/')[0], i = L ? Math.max(0, L.findIndex(k => k.split('/')[0] === pn)) : -1; if (L?.length) { const k = L.splice(i, 1)[0]; n = old.get(k); took.add(k); } else fr = src.get(o.tag)?.[0]; } } else { n = old.get(o.k); if (n && n.t !== o.t) n = null; if (n) took.add(o.k); } if (o.t === 'v' && keep.has(o.k)) took.add(o.k);
        if (!n) { const el = DRAW[o.t].mk(o); n = { el, t: o.t, at: fr ? [fr[0], fr[1], o.p[2]] : o.p.slice() }; if (!still && !fr) { el.style.opacity = 0; requestAnimationFrame(() => { el.style.opacity = ''; }); } G[o.z].append(el); DRAW[o.t].ap(el, n.at); }
        n.tag = o.tag; dress(n, o); n.to = o.p; n.fr = n.at; n.go = n.to.some((v, i) => Math.abs(v - n.fr[i]) > .05) ? 1 : 0; nw.set(o.k, n);
      }
      for (const [k, n] of old) if (!took.has(k)) n.el.remove(); on = nw; if (still) return paint(1); dur = ms; t0 = performance.now(); raf = requestAnimationFrame(tick);
    };
  }
  /* Biến của hàm đang chạy, kể cả thuộc tính của đối tượng và biến toàn cục, cho bảng Biến. */
  function vars(Z, i) {
    const st = Z.R.steps[i], f = st.fr.at(-1), wr = new Set(st.wd.map(x => x.join(':'))), O = [], hide = new Set(Z.cfg.novar || []), put = (n, t, id, o) => {
      const b = st.H.get(id); if (!b || hide.has(n)) return; if (t.k === 'any') t = b.dyn || t; if (t.k === 'struct') { if (!nodeT(t)) for (const g of t.fields || []) put(`${n}${n ? '.' : ''}${g.name}`, g.type, id, o + g.off); return; }
      if (!NUMK.has(t.k) && t.k !== 'str' && t.k !== 'ptr') return; const v = b.vals[o], q = v && v.id != null && st.H.get(v.id); let s = v === undefined ? '?' : v === null ? 'NULL' : t.k === 'bool' ? (v ? 'true' : 'false') : t.k === 'char' || t.k === 'str' ? (t.k === 'str' ? `"${v}"` : `'${txt(Z, st, v, t)}'`) : t.k === 'ptr' ? (!q ? 'đã xóa' : nodeT(t.to) ? 'nút ' + (txt(Z, st, v, t) || '?') : q.type.k === 'arr' ? (q.kind === 'text' ? `"${txt(Z, st, v, t)}"` : v.o ? `${q.name || 'mảng'}[${v.o}]` : q.name === n ? '' : `mảng ${q.name || ''}`.trim()) : '&' + (q.name || 'ô nhớ')) : txt(Z, st, v, t); if (typeof v === 'number' && Z.cfg.vas?.[n] && v >= 0) s += ` (${Z.cfg.vas[n](v)})`; if (s && !O.some(x => x.n === n)) O.push({ n, v: s, ch: wr.has(id + ':' + o) });
    };
    if (f && !f.mute) { for (const v of f.vars) put(v.n, v.t, v.id, v.o); if (f.self) for (const g of f.self.t.fields || []) put(g.name, g.type, f.self.id, f.self.o + g.off); } for (const g of st.gl) put(g.n, g.t, g.id, g.o); return O.slice(0, 16);
  }
  /* Mọi mảng từng xuất hiện: { name, d số chiều, n, m, id, o, num }. */
  function arrs(R) {
    const L = [], put = (name, t, id, o, st) => { if (t.k === 'arr') { if (!L.some(x => x.name === name)) L.push({ name, d: t.of.k === 'arr' ? 2 : 1, n: t.n, m: t.of.n, id, o, num: ['int', 'uint', 'll', 'float', 'double'].includes(t.of.k) }); } else if (t.k === 'ptr') { const v = val(st, id, o), b = v && st.H.get(v.id); if (b?.kind === 'heap' && b.type.k === 'arr' && b.type.of.k !== 'ptr') put(name, b.type, v.id, 0, st); } else if (t.k === 'struct') for (const g of t.fields || []) if (g.type.k === 'arr') put(g.name, g.type, id, o + g.off, st); };
    for (const st of R.steps) { for (const g of st.gl) put(g.n, g.t, g.id, g.o, st); for (const f of st.fr) for (const v of f.vars) put(v.n, v.t, v.id, v.o, st); } return L;
  }
  return { prep, pen, vars, arrs, nodeT, find, read };
})();
