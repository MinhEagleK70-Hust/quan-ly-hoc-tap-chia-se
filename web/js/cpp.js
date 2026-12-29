/* Chạy code C/C++ từng bước ngay trong trình duyệt để mô phỏng. Không cần AI, không gửi code đi đâu, không dùng eval.
   CPP.run(code, { input, ann, max, mute }) trả về { steps, calls, out, err }. Mỗi bước giữ nguyên trạng thái bộ nhớ lúc đó để js/sim.js vẽ.
   Chỉ hỗ trợ phần C/C++ hay gặp trong môn Cấu trúc dữ liệu: biến, mảng, con trỏ, tham chiếu, struct, class, template đơn giản, đệ quy,
   new, delete, malloc, printf, scanf, cout, cin, string, vector, stack, queue, priority_queue, pair. Gặp thứ khác thì báo rõ dòng nào.
   ann: 1 thì đọc chú thích riêng của app trong code mẫu:
     //! lời giải thích, {biểu thức} được thay bằng giá trị sau khi chạy dòng đó, {-biểu thức} là giá trị trước khi chạy, {?chữ khi đúng|chữ khi sai}
         nhiều lời trên một dòng cách nhau bằng ;; {*} là lời tự sinh, và có thể ghi c: (điều kiện), s: (câu lệnh), f: (lúc gọi hàm), e: (hết hàm). Lời là - thì bỏ qua bước đó, kể cả khi chỉ một nhánh của {?…|…} là -.
         @tên(giá trị, ...) là đánh dấu cho phần vẽ, ví dụ @done(i).
     //~ không tính dòng này là một bước      //- ở dòng đầu của hàm: chạy cả hàm trong một bước */
const CPP = (() => {
  class CErr extends Error { constructor(m, line) { super(m); this.line = line || 0; } }
  const STOP = { stop: 1 }, EXIT = { exit: 1 }, BRK = { b: 1 }, CNT = { c: 1 };
  const K = k => ({ k }), INT = K('int'), UINT = K('uint'), CHAR = K('char'), BOOL = K('bool'), LL = K('ll'), FLT = K('float'), DBL = K('double'), VOID = K('void'), STR = K('str'), LIT = K('lit'), ANY = K('any'), NUL = K('null'), OUT = K('ostream'), IN = K('istream');
  const NUM = new Set(['int', 'uint', 'char', 'bool', 'll', 'float', 'double']), CON = new Set(['vec', 'stack', 'queue', 'pq']);
  const CONT = { vector: 'vec', stack: 'stack', queue: 'queue', deque: 'vec', priority_queue: 'pq' };
  const PRIM = new Set(['int', 'char', 'bool', 'float', 'double', 'void', 'long', 'short', 'unsigned', 'signed', 'size_t', 'string', 'auto']);
  const QUAL = new Set(['const', 'static', 'inline', 'extern', 'register', 'volatile', 'virtual', 'constexpr', 'typename']);
  const NOTYET = new Set(['map', 'set', 'unordered_map', 'unordered_set', 'multiset', 'multimap', 'list', 'bitset', 'tuple', 'shared_ptr', 'unique_ptr']);
  const ptr = to => ({ k: 'ptr', to });

  /* ===== Tách từ ===== */
  const OPS = ['<<=', '>>=', '...', '->', '++', '--', '<<', '>>', '<=', '>=', '==', '!=', '&&', '||', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '::'];
  function lex(src, ann) {
    src = src.replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/\u00a0/g, ' '); const notes = {}, quiet = new Set(), mute = new Set(), mac = new Map(), ESC = { n: '\n', t: '\t', r: '\r', 0: '\0', b: '\b', a: '\x07' };
    const cut = (s, line, off) => {
      const T = []; let i = 0; const n = s.length, add = (t, v, a, x) => T.push({ t, v, line, s: off + a, e: off + i, ...x });
      while (i < n) {
        const c = s[i], a = i;
        if (c === '\n') { line++; i++; continue; } if (/\s/.test(c)) { i++; continue; } if (c === '\\' && /^\\\r?\n/.test(s.slice(i, i + 3))) { i++; continue; }
        if (s.startsWith('//', i)) { let j = s.indexOf('\n', i); if (j < 0) j = n; if (ann) { const x = s.slice(i + 3, j).trim(); if (s[i + 2] === '!') notes[line] = x; else if (s[i + 2] === '~') quiet.add(line); else if (s[i + 2] === '-') mute.add(line); } i = j; continue; }
        if (s.startsWith('/*', i)) { let j = s.indexOf('*/', i + 2); if (j < 0) throw new CErr('Chú thích /* chưa có */ để đóng lại', line); line += s.slice(i, j).split('\n').length - 1; i = j + 2; continue; }
        if (c === '#') {
          let j = i; for (;;) { j = s.indexOf('\n', j); if (j < 0) { j = n; break; } if (/\\\r?$/.test(s.slice(i, j))) { j++; continue; } break; }
          const L = s.slice(i, j), m = /^#\s*define\s+(\w+)(\(([^)]*)\))?/.exec(L); if (m) mac.set(m[1], { ps: m[2] ? m[3].split(',').map(x => x.trim()).filter(Boolean) : null, body: cut(L.slice(m[0].length), line, off + i + m[0].length) }); line += L.split('\n').length - 1; i = j; continue;
        }
        let m = /^(0[xX][\da-fA-F]+|0[bB][01]+|(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)([uUlLfF]*)/.exec(s.slice(i, i + 60));
        if (m) { i += m[0].length; const fl = /[.eE]/.test(m[1]) && !/^0[xX]/.test(m[1]), v = Number(/^0\d+$/.test(m[1]) ? parseInt(m[1], 8) : m[1]); add('num', v, a, { ty: fl || /f/i.test(m[4]) ? (/f/i.test(m[4]) ? FLT : DBL) : /l/i.test(m[4]) || v > 2147483647 ? LL : /u/i.test(m[4]) ? UINT : INT }); continue; }
        m = /^[A-Za-z_]\w*/.exec(s.slice(i, i + 80)); if (m) { i += m[0].length; add('id', m[0], a); continue; }
        if (c === '"' || c === "'") {
          let v = ''; i++; while (i < n && s[i] !== c) { if (s[i] === '\n') throw new CErr(`Dấu nháy ${c} chưa được đóng`, line); if (s[i] === '\\') { i++; v += ESC[s[i]] ?? s[i]; i++; } else v += s[i++]; }
          if (i >= n) throw new CErr(`Dấu nháy ${c} chưa được đóng`, line); i++; if (c === "'") { if (v.length !== 1) throw new CErr("Dấu nháy đơn '…' chỉ chứa đúng một ký tự", line); add('chr', v.charCodeAt(0), a); } else add('str', v, a); continue;
        }
        const o = OPS.find(o => s.startsWith(o, i)) || c; if (o === c && !'+-*/%=<>!&|^~?:;,.()[]{}'.includes(c)) throw new CErr(`Ký tự lạ “${c}”`, line); i += o.length; add('op', o, a);
      }
      return T;
    };
    const A = cut(src, 1, 0), exp = (A, ban) => {
      const o = []; for (let k = 0; k < A.length; k++) {
        const x = A[k], m = x.t === 'id' && !ban.includes(x.v) && mac.get(x.v); if (!m || m.ps && A[k + 1]?.v !== '(') { o.push(x); continue; }
        let b = m.body; if (m.ps) { const g = [[]]; let d = 1; k += 2; for (; k < A.length; k++) { const y = A[k]; if (y.t === 'op') { if ('([{'.includes(y.v)) d++; else if (')]}'.includes(y.v) && !--d) break; else if (y.v === ',' && d === 1) { g.push([]); continue; } } g.at(-1).push(y); } b = b.flatMap(y => y.t === 'id' && m.ps.includes(y.v) ? g[m.ps.indexOf(y.v)] || [] : [y]); }
        o.push(...exp(b, [...ban, x.v]).map(y => ({ ...y, line: x.line, s: x.s, e: x.e })));
      } return o;
    };
    const T = mac.size ? exp(A, []) : A; T.push({ t: 'eof', v: 'hết code', line: T.at(-1)?.line || 1, s: src.length, e: src.length }); return { T, src, notes, quiet, mute };
  }

  /* ===== Đọc cú pháp ===== */
  function parse(code, ann) {
    let { T, src, notes, quiet, mute } = lex(code, ann), p = 0;
    const types = new Map(), fns = {}, globs = [], tpl = new Map(), busy = new Set(), tfn = new Set(), tdefs = [], insts = [], enums = {};
    const pk = (k = 0) => T[Math.min(p + k, T.length - 1)], isO = (x, v) => x.v === v && x.t !== 'str' && x.t !== 'chr' && x.t !== 'num', is = (v, k = 0) => isO(pk(k), v), eat = v => is(v) ? T[p++] : null;
    const fail = (m, l) => { throw new CErr(m, l ?? pk().line); }, show = x => x.t === 'str' ? '"' + x.v + '"' : x.t === 'chr' ? "'" + String.fromCharCode(x.v) + "'" : x.v;
    const need = (v, why = '') => eat(v) || fail(v === ';' ? 'Thiếu dấu ; ở cuối câu lệnh' : `Thiếu “${v}”${why} trước “${show(pk())}”`, (T[p - 1] || pk()).line);
    const name = what => pk().t === 'id' ? T[p++].v : fail(`Cần ${what} ở chỗ “${show(pk())}”`);
    const isType = (k = 0) => {
      const x = pk(k); if (x.t !== 'id') return false; if (x.v === 'std' && is('::', k + 1)) return isType(k + 2); if (PRIM.has(x.v) || QUAL.has(x.v) || ['struct', 'class', 'enum', 'union'].includes(x.v)) return true;
      if ((CONT[x.v] || x.v === 'pair' || NOTYET.has(x.v) || tpl.has(x.v) || busy.has(x.v)) && is('<', k + 1)) return true; if (!types.has(x.v)) return false;
      const y = pk(k + 1); return y.t === 'id' || ['*', '&', '&&', '>', ',', ')', '<', '>>', '...'].includes(y.v) && y.t === 'op';
    };
    const close = () => { if (is('>>')) { T[p] = { ...T[p], v: '>' }; return; } need('>'); };
    const skipTo = (a, b) => { let d = 0; for (; pk().t !== 'eof'; p++) { if (is(a)) d++; else if (is(b) && !--d) { p++; return; } } fail(`Thiếu “${b}”`); };
    function spec() {
      let st = 0, t = null, u = 0, lg = 0, sh = 0, cst = 0;
      for (;;) {
        const x = pk(); if (x.t !== 'id') break;
        if (x.v === 'std' && is('::', 1)) { p += 2; continue; }
        if (QUAL.has(x.v)) { if (x.v === 'static') st = 1; if (x.v === 'const' || x.v === 'constexpr') cst = 1; p++; continue; }
        if (x.v === 'unsigned') { u = 1; p++; continue; } if (x.v === 'signed') { sh = 1; p++; continue; } if (x.v === 'long') { lg++; p++; continue; } if (x.v === 'short') { sh = 1; p++; continue; }
        if (t) break;
        if (['struct', 'class', 'union'].includes(x.v)) { p++; t = struct(); continue; }
        if (x.v === 'enum') { p++; t = enumDef(); continue; }
        if (PRIM.has(x.v)) { p++; t = { int: INT, char: CHAR, bool: BOOL, float: FLT, double: DBL, void: VOID, size_t: UINT, string: STR, auto: ANY }[x.v]; continue; }
        if (is('<', 1)) {
          if (NOTYET.has(x.v)) fail(`App chưa hỗ trợ ${x.v}`);
          if (CONT[x.v]) { p += 2; const of = typeName(); let g = 0; while (eat(',')) { const a = p; typeName(); g ||= T.slice(a, p).some(y => y.v === 'greater'); } close(); t = { k: CONT[x.v], of, ...(g ? { min: 1 } : {}) }; continue; }
          if (x.v === 'pair') { p += 2; const a = typeName(); need(','); const b = typeName(); close(); t = pairT(a, b); continue; }
          if (x.v === 'greater' || x.v === 'less') { p += 2; typeName(); close(); t = VOID; continue; }
          if (busy.has(x.v)) { p++; t = types.get(x.v); skipTo('<', '>'); continue; }
          if (tpl.has(x.v)) { p += 2; const A = [typeName()]; while (eat(',')) A.push(typeName()); close(); t = inst(x.v, A); continue; }
        }
        if (types.has(x.v) && !u && !lg && !sh) { p++; t = types.get(x.v); continue; }
        break;
      }
      if (u || lg || sh) t = t === DBL ? DBL : t === CHAR ? CHAR : lg ? LL : u ? UINT : INT; if (!t) fail(`Không hiểu kiểu dữ liệu “${show(pk())}”`); return { t, st, cst };
    }
    const typeName = () => { let { t } = spec(); while (eat('*')) t = ptr(t); eat('&'); while (eat('[')) { const d = is(']') ? null : expr(); need(']'); t = { k: 'arr', of: t, dim: d }; } return t; };
    const pairs = new Map(), pairT = (a, b) => { const k = tid(a) + ',' + tid(b); if (!pairs.has(k)) pairs.set(k, { k: 'struct', name: 'pair', pair: 1, fields: [{ name: 'first', type: a }, { name: 'second', type: b }], methods: {}, ctors: [], stat: {} }); return pairs.get(k); };
    const tid = t => t.k === 'ptr' ? tid(t.to) + '*' : t.k === 'struct' ? t.name : t.of ? t.k + '<' + tid(t.of) + '>' : t.k;
    function inst(nm, A) {
      const D = tpl.get(nm), key = nm + '<' + A.map(tid) + '>'; if (D.done.has(key)) return D.done.get(key); const st = { k: 'struct', name: nm, fields: null, methods: {}, ctors: [], stat: {} }; D.done.set(key, st); insts.push([nm, A, st]);
      withT(D.ps, A, nm, st, () => { p = D.at; struct(st); }); return st;
    }
    const withT = (ps, A, nm, st, f) => { const old = [...ps, nm].map(k => [k, types.get(k)]), at = p, G = tpl.get(nm); ps.forEach((k, i) => types.set(k, A[i] || INT)); types.set(nm, st); tpl.delete(nm); busy.add(nm); try { f(); } finally { p = at; tpl.set(nm, G); busy.delete(nm); for (const [k, v] of old) v ? types.set(k, v) : types.delete(k); } };
    function enumDef() { eat('class'); if (pk().t === 'id') types.set(T[p++].v, INT); if (eat('{')) { let v = null, i = 0; while (!eat('}')) { const n = name('tên hằng'); if (eat('=')) { v = ternary(); i = 0; } enums[n] = v ? { k: 'bin', op: '+', l: v, r: { k: 'num', v: i, ty: INT }, line: pk().line } : { k: 'num', v: i, ty: INT }; i++; if (!eat(',') && !is('}')) need('}'); } } return INT; }
    function declr(t) {
      let ref = 0; for (;;) { if (eat('*')) { t = ptr(t); } else if (eat('&') || eat('&&')) ref = 1; else if (!eat('const')) break; }
      if (is('(') && is('*', 1)) fail('App chưa hỗ trợ con trỏ hàm'); const x = pk().t === 'id' ? T[p++] : null, D = []; while (is('[')) { p++; D.push(is(']') ? null : expr()); need(']'); }
      while (D.length) t = { k: 'arr', of: t, dim: D.pop() }; return { name: x?.v || '', type: t, ref, line: (x || pk()).line };
    }
    function params() {
      const L = []; need('('); if (is('void') && is(')', 1)) p++; while (!eat(')')) { if (eat('...')) continue; if (!isType()) fail(`Tham số của hàm cần có kiểu dữ liệu, ở chỗ “${show(pk())}”`); const { t } = spec(), d = declr(t); if (d.type.k === 'arr' && !d.ref) { d.type = ptr(d.type.of); d.arr = 1; } if (eat('=')) d.def = assign(); L.push(d); if (!is(')')) need(',', ' giữa các tham số'); } return L;
    }
    function fnRest(ret, nm, line, cls) {
      const f = { k: 'fn', name: nm, ret, params: params(), line, cls, init: [] }; eat('const'); eat('override'); f.mute = mute.has(line);
      if (cls && nm === cls.name && eat(':')) do { const n = name('tên thuộc tính'), b = is('{'); need(b ? '{' : '('); const A = []; while (!eat(b ? '}' : ')')) { A.push(assign()); eat(','); } f.init.push([n, A]); } while (eat(','));
      if (eat(';')) return null; if (eat('=')) { p++; need(';'); return null; } if (!is('{')) need('{', ' mở thân hàm'); const a = p; f.body = block(); f.end = T[p - 1].line; f.rec = T.slice(a, p).some((x, i) => x.t === 'id' && x.v === nm && T[a + i + 1]?.v === '('); return f;
    }
    const addM = (st, f) => { if (!f) return; if (f.name === st.name) st.ctors.push(f); else (st.methods[f.name] ||= []).push(f); };
    function struct(st) {
      const x = pk().t === 'id' ? T[p++] : null; if (!st) { const o = x && types.get(x.v); st = o?.k === 'struct' ? o : { k: 'struct', name: x?.v || '', fields: null, methods: {}, ctors: [], stat: {} }; if (x) types.set(x.v, st); }
      if (is(':')) fail('App chưa hỗ trợ kế thừa'); if (!eat('{')) return st; st.fields = []; const nm = x?.v || st.name;
      while (!eat('}')) {
        if (pk().t === 'eof') fail('Thiếu “}” để đóng struct', st.line); if (['public', 'private', 'protected'].includes(pk().v) && is(':', 1)) { p += 2; continue; } if (eat(';')) continue;
        if (is('friend')) { while (!eat(';')) p++; continue; } if (is('operator') || T.slice(p, p + 6).some((y, i) => y.v === 'operator' && !T.slice(p, p + i).some(z => ';({'.includes(z.v)))) fail('App chưa hỗ trợ nạp chồng toán tử (operator)');
        if (is('~') || is('virtual') && is('~', 1)) { while (!is('{') && !is(';')) p++; is('{') ? skipTo('{', '}') : p++; continue; }
        const l = pk().line; if (pk().t === 'id' && pk().v === nm && is('(', 1)) { p++; addM(st, fnRest(VOID, nm, l, { ...st, name: nm })); continue; }
        if (!isType()) fail(`Không hiểu “${show(pk())}” trong struct ${nm}`); const { t, st: sta } = spec(); if (eat(';')) continue;
        do { const d = declr(t); if (is('(')) { addM(st, fnRest(d.ref ? { k: 'ref', to: d.type } : d.type, d.name, l, st)); d.fn = 1; if (!is(',')) break; continue; } if (eat('=')) d.init = assign(); else if (is('{')) d.init = prim(); if (sta) st.stat[d.name] = d; else st.fields.push(d); } while (eat(',')); eat(';');
      } return st;
    }
    /* Câu lệnh */
    function block() { const l = need('{').line, body = []; while (!is('}')) { if (pk().t === 'eof') fail('Thiếu “}” để đóng khối mở ở dòng ' + l, l); body.push(stmt()); } p++; return { k: 'block', body, line: l }; }
    function decl() {
      const line = pk().line, { t, st } = spec(), list = []; if (eat(';')) return { k: 'none' };
      do { const d = declr(t); if (!d.name) fail(`Cần tên biến ở chỗ “${show(pk())}”`); d.st = st; if (eat('=')) d.init = is('{') ? prim() : assign(); else if (is('{')) d.init = prim(); else if (is('(')) { p++; d.args = []; while (!eat(')')) { d.args.push(assign()); if (!is(')')) need(','); } } list.push(d); } while (eat(','));
      return { k: 'decl', list, line };
    }
    const span = f => { const a = p, n = f(); n.src = src.slice(T[a].s, T[p - 1].e).replace(/\s+/g, ' '); return n; }, cond = () => { need('('); const n = span(expr); need(')'); return n; };
    function stmt() {
      const x = pk(), line = x.line; if (is('{')) return block(); if (eat(';')) return { k: 'none' };
      if (x.t === 'id') switch (x.v) {
        case 'if': { p++; const c = cond(), a = stmt(); return { k: 'if', c, a, b: eat('else') ? stmt() : null, line }; }
        case 'while': p++; return { k: 'while', c: cond(), a: stmt(), line };
        case 'do': { p++; const a = stmt(), l = pk().line; if (!eat('while')) fail('Vòng do cần có while (…) ở cuối'); const c = cond(); need(';'); return { k: 'do', a, c, line: l }; }
        case 'for': {
          p++; need('('); let i = null; if (isType()) { const q = p, { t } = spec(), d = declr(t); if (eat(':')) { const e = is('{') ? prim() : expr(); need(')'); return { k: 'each', d, e, a: stmt(), line }; } p = q; i = decl(); } else if (!is(';')) i = { k: 'expr', e: expr(), line };
          need(';'); const c = is(';') ? null : span(expr); need(';'); const s = is(')') ? null : expr(); need(')'); return { k: 'for', i, c, s, a: stmt(), line };
        }
        case 'return': { p++; const e = is(';') ? null : is('{') ? prim() : span(expr); need(';'); return { k: 'ret', e, line }; }
        case 'break': case 'continue': p++; need(';'); return { k: x.v, line };
        case 'switch': { p++; const c = cond(), L = []; need('{'); while (!eat('}')) { const l = pk().line; let v = null; if (eat('case')) v = ternary(); else if (!eat('default')) fail(`Trong switch cần case hoặc default, không phải “${show(pk())}”`); need(':'); const b = []; while (!is('case') && !is('default') && !is('}')) { if (pk().t === 'eof') fail('Thiếu “}” để đóng switch', line); b.push(stmt()); } L.push({ v, b, line: l }); } return { k: 'switch', c, L, line }; }
        case 'goto': fail('App chưa hỗ trợ goto'); break; case 'try': fail('App chưa hỗ trợ try, catch'); break; case 'else': fail('else này không có if đi kèm'); break;
        case 'typedef': typedef(); return { k: 'none' }; case 'using': while (!eat(';')) p++; return { k: 'none' };
      }
      if (isType()) { const d = decl(); if (d.k !== 'none') need(';'); return d; }
      const e = span(expr); need(';'); return { k: 'expr', e, line };
    }
    function typedef() { p++; const { t } = spec(); do { const d = declr(t); if (d.type.k === 'struct' && !d.type.name) d.type.name = d.name; types.set(d.name, d.type); } while (eat(',')); need(';'); }
    /* Biểu thức */
    const PREC = [['||'], ['&&'], ['|'], ['^'], ['&'], ['==', '!='], ['<', '>', '<=', '>='], ['<<', '>>'], ['+', '-'], ['*', '/', '%']], ASG = new Set(['=', '+=', '-=', '*=', '/=', '%=', '&=', '|=', '^=', '<<=', '>>=']);
    function expr() { let e = assign(); while (is(',')) { const line = T[p++].line; e = { k: 'comma', l: e, r: assign(), line }; } return e; }
    function assign() { const l = ternary(), x = pk(); if (x.t === 'op' && ASG.has(x.v)) { p++; return { k: 'asg', op: x.v, l, r: is('{') ? prim() : assign(), line: x.line }; } return l; }
    function ternary() { const c = bin(0); if (!is('?')) return c; const line = T[p++].line, a = assign(); need(':'); return { k: 'cond', c, a, b: assign(), line }; }
    function bin(i) { if (i === PREC.length) return unary(); let l = bin(i + 1); while (pk().t === 'op' && PREC[i].includes(pk().v)) { const x = T[p++]; l = { k: i === 0 ? 'or' : i === 1 ? 'and' : 'bin', op: x.v, l, r: bin(i + 1), line: x.line, pr: i }; } return l; }
    const args = () => { const A = []; need('('); while (!eat(')')) { A.push(is('{') ? prim() : assign()); if (!is(')')) need(',', ' giữa các đối số'); } return A; };
    function unary() {
      const x = pk(), line = x.line;
      if (x.t === 'op') { if (['!', '-', '+', '~', '*', '&', '++', '--'].includes(x.v)) { p++; return { k: 'un', op: x.v, x: unary(), line }; } if (x.v === '(' && isType(1)) { const q = p; p++; const t = typeName(); if (eat(')')) return { k: 'cast', t, x: unary(), line }; p = q; } }
      if (x.t === 'id') {
        if (x.v === 'sizeof') { p++; if (is('(') && isType(1)) { p++; const t = typeName(); need(')'); return { k: 'size', t, line }; } return { k: 'size', x: unary(), line }; }
        if (x.v === 'new') { p++; let { t } = spec(); while (eat('*')) t = ptr(t); if (eat('[')) { const n = expr(); need(']'); let u = t; const D = []; while (eat('[')) { D.push(expr()); need(']'); } while (D.length) u = { k: 'arr', of: u, dim: D.pop() }; const z = is('(') ? (args(), 1) : 0; return { k: 'new', t: u, n, z, init: is('{') ? prim() : null, line }; } return { k: 'new', t, a: is('(') ? args() : is('{') ? prim() : null, line }; }
        if (x.v === 'delete') { p++; if (eat('[')) need(']'); return { k: 'del', x: unary(), line }; }
        if (/^(static|dynamic|reinterpret|const)_cast$/.test(x.v)) { p++; need('<'); const t = typeName(); close(); need('('); const e = expr(); need(')'); return post({ k: 'cast', t, x: e, line }); }
      }
      return post(prim());
    }
    function post(e) {
      for (;;) {
        const x = pk(), line = x.line; if (x.t !== 'op') return e;
        if (x.v === '(') e = { k: 'call', f: e, a: args(), line }; else if (x.v === '[') { p++; const i = expr(); need(']'); e = { k: 'idx', x: e, i, line }; }
        else if (x.v === '.' || x.v === '->') { p++; e = { k: 'mem', x: e, ar: x.v === '->', n: name('tên thuộc tính'), line }; } else if (x.v === '++' || x.v === '--') { p++; e = { k: 'post', op: x.v, x: e, line }; } else return e;
      }
    }
    function prim() {
      const x = pk(), line = x.line;
      if (x.t === 'num') { p++; return { k: 'num', v: x.v, ty: x.ty, line }; } if (x.t === 'chr') { p++; return { k: 'num', v: x.v, ty: CHAR, line }; }
      if (x.t === 'str') { let v = ''; while (pk().t === 'str') v += T[p++].v; return { k: 'str', v, line }; }
      if (x.v === '(') { p++; const e = expr(); need(')'); return { ...e, par: 1 }; }
      if (x.v === '{') { p++; const L = []; while (!eat('}')) { L.push(is('{') ? prim() : assign()); if (!is('}')) need(',', ' giữa các phần tử'); } return { k: 'list', L, line }; }
      if (x.v === '[') fail('App chưa hỗ trợ hàm lambda'); if (x.t !== 'id') fail(x.t === 'eof' ? 'Code kết thúc giữa chừng, có thể thiếu dấu } hoặc ;' : `Không hiểu “${show(x)}” ở đây`);
      if (x.v === 'std' && is('::', 1)) { p += 2; return prim(); } if (x.v === 'this') { p++; return { k: 'this', line }; } if (x.v === 'operator') fail('App chưa hỗ trợ operator');
      if ((PRIM.has(x.v) || CONT[x.v] && is('<', 1) || x.v === 'pair' && is('<', 1) || tpl.has(x.v) && is('<', 1)) || types.has(x.v) && (is('(', 1) || is('{', 1))) { const { t } = spec(); return { k: 'ctor', t, a: is('{') ? prim() : args(), line }; }
      if (['if', 'for', 'while', 'return', 'else', 'do', 'switch', 'case', 'break'].includes(x.v)) fail(`Không hiểu “${x.v}” ở đây, có thể dòng trên thiếu dấu ; hoặc )`);
      p++; if (tfn.has(x.v) && is('<') && isType(1)) skipTo('<', '>'); if (is('::')) { p++; const n = name('tên'); return { k: 'id', n, cls: x.v, line }; } return { k: 'id', n: x.v, line };
    }
    /* Ngoài cùng */
    function top() {
      if (eat(';')) return; const line = pk().line;
      if (is('using')) { p++; if (!is('namespace') && is('=', 1)) { const n = T[p].v; p += 2; types.set(n, typeName()); need(';'); return; } while (!eat(';')) { if (pk().t === 'eof') need(';'); p++; } return; }
      if (is('typedef')) return typedef(); if (is('namespace')) fail('App chưa hỗ trợ tự tạo namespace');
      if (is('template')) {
        p++; need('<'); const ps = []; while (!is('>')) { p++; if (pk().t === 'id' && !['class', 'typename', 'int'].includes(pk().v)) ps.push(pk().v); if (pk().t === 'eof') fail('Thiếu “>”'); } p++;
        if (is('class') || is('struct')) { const nm = pk(1).v; if (is('{', 2)) { tpl.set(nm, { ps, at: p + 1, done: new Map() }); while (!is('{')) p++; skipTo('{', '}'); eat(';'); } else while (!eat(';')) p++; return; }
        const at = p; let q = p, c = ''; while (pk().t !== 'eof' && !is('{') && !is(';')) { if (is('::') && tpl.has(T[q].v)) c = T[q].v; if (pk().t === 'id' && tpl.has(pk().v)) q = p; p++; }
        if (is(';')) { p++; return; } if (c) { tdefs.push([c, ps, at]); skipTo('{', '}'); return; }
        p = at; const old = ps.map(k => types.get(k)); ps.forEach(k => types.set(k, ANY)); const q0 = T.slice(at, at + 12).findIndex(y => y.v === '('); if (q0 > 0) tfn.add(T[at + q0 - 1].v); try { top(); } finally { ps.forEach((k, i) => old[i] ? types.set(k, old[i]) : types.delete(k)); } return;
      }
      const own = pk().t === 'id' && types.get(pk().v), q = pk().t === 'id' && is('::', 1);
      if (q && own?.k === 'struct') { const nm = pk().v; p += 2; if (is('~')) { while (!is('{')) p++; skipTo('{', '}'); return; } if (pk().v === nm && is('(', 1)) { p++; addM(own, fnRest(VOID, nm, line, { ...own, name: nm })); return; } fail(`Không hiểu “${show(pk())}”`); }
      if (!isType()) { const x = pk(); fail(x.t === 'id' && is('(', 1) ? `Hàm “${x.v}” thiếu kiểu trả về (void, int…), hoặc câu lệnh nằm ngoài hàm` : x.v === '}' ? 'Thừa một dấu }' : `Không hiểu “${show(x)}”. Nếu đây là tên kiểu dữ liệu thì nó chưa được khai báo`); }
      const { t, st } = spec(); if (eat(';')) return;
      do {
        let d = declr(t); if (is('::') || is('<') && tpl.has(d.name)) {
          let c = types.get(d.name); if (is('<')) { while (!eat('>')) p++; } need('::'); if (c?.k !== 'struct') fail(`Chưa khai báo ${d.name}`); const n = pk().v === c.name && is('(', 1) ? T[p++].v : is('~') ? fail('App chưa hỗ trợ hàm hủy viết ngoài class') : name('tên hàm');
          if (is('(')) { addM(c, fnRest(d.ref ? { k: 'ref', to: d.type } : d.type, n, line, c)); return; } if (eat('=')) c.stat[n] = { ...d, name: n, init: assign() }; continue;
        }
        if (!d.name) fail(`Cần tên biến hoặc tên hàm ở chỗ “${show(pk())}”`);
        if (is('(') && (is(')', 1) || is('void', 1) || isType(1) || is('...', 1))) { const f = fnRest(d.ref ? { k: 'ref', to: d.type } : d.type, d.name, line); if (f) (fns[d.name] ||= []).push(f); return; }
        if (eat('=')) d.init = is('{') ? prim() : assign(); else if (is('{')) d.init = prim(); else if (is('(')) d.args = args(); globs.push(d);
      } while (eat(',')); need(';');
    }
    while (pk().t !== 'eof') top();
    for (const [c, ps, at] of tdefs) for (const [nm, A, st] of insts) if (nm === c) { const end = p; withT(ps, A, nm, st, () => { p = at; let t = VOID; if (pk().v === nm && is('<', 1)) skipTo('<', '>'); if (!is('::')) { p = at; t = spec().t; while (eat('*')) t = ptr(t); if (eat('&')) t = { k: 'ref', to: t }; while (!is('::')) p++; } p++; const n = name('tên hàm'); addM(st, fnRest(t, n, T[at].line, st)); }); p = end; }
    /* Lời giải thích trong code mẫu */
    const one = (s, line) => { const old = [T, p]; T = lex(s).T; T.forEach(x => { x.line = line; }); p = 0; try { const e = expr(); if (pk().t !== 'eof') fail('Lời giải thích sai cú pháp: ' + s, line); return e; } finally { [T, p] = old; } }, N = {};
    for (const [l, s] of Object.entries(notes)) N[l] = s.split(';;').map(x => {
      let m = /^\s*([csfe]):/.exec(x); const q = { on: m?.[1] || '', marks: [], pre: [] }; if (m) x = x.slice(m[0].length); x = x.replace(/@(\w+)\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, (_, k, a) => { q.marks.push([k, a.trim() ? a.split(',').map(y => one(y, +l)) : []]); return ''; }).trim(); q.skip = x === '-';
      const cat = x => x.split(/(\{(?:[^{}]|\{[^{}]*\})+\})/).map(y => { if (y[0] !== '{') return y; y = y.slice(1, -1); if (y === '*') return { auto: 1 }; if (y[0] === '?') return { yn: y.slice(1).split(/\|(?![^{]*\})/).map(cat) }; if (y[0] === '-') { q.pre.push(one(y.slice(1), +l)); return { pre: q.pre.length - 1 }; } return { e: one(y, +l) }; }); q.t = cat(x); return q;
    });
    return { fns, globs, types, enums, notes: N, quiet, src };
  }

  /* ===== Chạy ===== */
  class Block { constructor(id, type, kind, name) { Object.assign(this, { id, type, kind, name, vals: [], tags: [], dirty: 1, dead: '', tc: new Set() }); } }
  function run(code, o = {}) {
    const steps = [], calls = [], FS = [], heap = new Set(), GL = new Map(), statics = new Map(), MAX = o.max || 3000, LIM = o.lim || 400000; let F = null, P, nid = 0, tid = 0, ops = 0, out = '', ip = 0, cmp = 0, wr = 0, rd = [], wd = [], line = 0, peek = 0, marks = {}, marksNow = {}, prec = 6, fixed = 0, seed = 1; const input = o.input || '';
    const fail = (m, l) => { throw new CErr(m, l || line); };
    /* Kiểu và kích thước */
    const rt = t => t.k === 'arr' && t.n == null ? { k: 'arr', of: rt(t.of), n: t.dim ? Math.trunc(val(t.dim).v) : null } : t;
    const lay = st => { if (st.size == null) { if (!st.fields) fail(`struct ${st.name} chưa được khai báo đầy đủ`); let n = 0; st.fields = st.fields.map(f => ({ ...f, type: rt(f.type) })); for (const f of st.fields) { f.off = n; n += sz(f.type); } st.size = n; } return st; };
    const sz = t => t.k === 'arr' ? t.n * sz(t.of) : t.k === 'struct' ? lay(t).size : 1;
    const bytes = t => t.k === 'arr' ? t.n * bytes(t.of) : t.k === 'struct' ? (() => { let n = 0, m = 1; for (const f of lay(t).fields) { const a = al(f.type); m = Math.max(m, a); n = Math.ceil(n / a) * a + bytes(f.type); } return Math.max(1, Math.ceil(n / m) * m); })() : { char: 1, bool: 1, int: 4, uint: 4, float: 4, any: 4, str: 32, vec: 24, stack: 80, queue: 80, pq: 32 }[t.k] || 8, al = t => t.k === 'arr' ? al(t.of) : t.k === 'struct' ? Math.max(1, ...lay(t).fields.map(f => al(f.type))) : Math.min(8, bytes(t));
    const all = [], mkB = (t, kind, name) => { const b = new Block(++nid, t, kind, name); if (kind !== 'tmp') all.push(b); return b; }, conB = t => { const b = mkB(t, 'con', ''); b.arr = 1; return b; };
    const fill = (b, o, t, z) => { if (t.k === 'arr') { const s = sz(t.of); for (let i = 0; i < t.n; i++) fill(b, o + i * s, t.of, z); } else if (t.k === 'struct') for (const f of lay(t).fields) fill(b, o + f.off, f.type, z); else { b.vals[o] = t.k === 'str' ? '' : CON.has(t.k) ? conB(t) : z ? (t.k === 'ptr' ? null : 0) : undefined; b.tags[o] = ++tid; } };
    const copyV = v => v instanceof Block ? (() => { const c = conB(v.type); c.vals = v.vals.map(copyV); c.tags = v.tags.slice(); return c; })() : v;
    /* Đọc, ghi */
    const lost = (b, tx) => fail(b.dead === 'free' ? `${tx || 'Con trỏ'} trỏ tới vùng nhớ đã bị delete/free` : `${tx || 'Con trỏ'} trỏ tới biến của một hàm đã kết thúc`);
    const chk = R => { if (R.b.dead) lost(R.b, R.tx); if (R.o < 0 || R.o >= R.b.vals.length) fail(R.b.vals.length ? `${R.tx || 'Địa chỉ'} nằm ngoài vùng nhớ của mảng` : 'Truy cập vào vùng nhớ rỗng'); };
    function load(R) {
      if (!R.b) return R; const t = R.t; if (R.ci != null) { const s = R.b.vals[R.o]; return { t: CHAR, v: s.charCodeAt(R.ci) || 0, tx: R.tx }; }
      if (t.k === 'arr') { if (R.b.dead) lost(R.b, R.tx); return { t: ptr(t.of), v: { b: R.b, o: R.o }, tx: R.tx, arr: t.n }; } chk(R);
      if (t.k === 'struct') { const n = sz(t); if (!peek) for (let i = 0; i < n; i++) rd.push([R.b.id, R.o + i]); return { t, vals: R.b.vals.slice(R.o, R.o + n).map(copyV), tags: R.b.tags.slice(R.o, R.o + n), tx: R.tx, lv: R }; }
      const v = R.b.vals[R.o]; if (v === undefined) fail(`${R.tx || 'Ô nhớ này'} chưa được gán giá trị mà đã đem ra dùng`); if (!peek) { rd.push([R.b.id, R.o]); R.b.tc.add(R.o); }
      return { t: t.k === 'any' ? R.b.dyn || guess(v) : t, v, tx: R.tx, lv: R, tag: R.b.tags[R.o] };
    }
    const guess = v => typeof v === 'string' ? STR : v === null ? NUL : typeof v === 'object' ? (v instanceof Block ? v.type : ptr(v.b.type)) : Number.isInteger(v) ? INT : DBL;
    const val = n => load(ev(n));
    const cvNum = (v, k) => k === 'int' ? (Math.abs(v) < 2147483648 ? Math.trunc(v) : Math.trunc(v) | 0) : k === 'char' ? v << 24 >> 24 : k === 'bool' ? +!!v : k === 'uint' ? Math.trunc(v) >>> 0 : k === 'll' ? Math.trunc(v) : k === 'float' ? Math.fround(v) : v;
    const TN = { int: 'số nguyên', char: 'ký tự', bool: 'bool', ll: 'số nguyên', uint: 'số nguyên', float: 'số thực', double: 'số thực', ptr: 'con trỏ', str: 'chuỗi string', lit: 'chuỗi', struct: 'struct', vec: 'vector', null: 'NULL' };
    function conv(R, t) { /* đổi giá trị đơn sang kiểu t */
      const k = t.k; if (R.v === undefined && R.sig) fail(`${R.sig} chạy hết mà không có return giá trị nào`); if (k === 'any') return R.v;
      if (NUM.has(k)) { if (typeof R.v === 'number') return cvNum(R.v, k); if (k === 'bool') return +truth(R); if (R.t.k === 'null') return 0; fail(`Không đổi được ${TN[R.t.k] || R.t.k} sang ${TN[k]}`); }
      if (k === 'ptr') {
        if (R.v === null || R.v === 0) return null; if (R.t.k === 'lit') { const b = mkB({ k: 'arr', of: CHAR, n: R.v.length + 1 }, 'text', ''); b.arr = 1; b.vals = [...R.v].map(c => c.charCodeAt(0)); b.vals.push(0); b.tags = b.vals.map(() => ++tid); return { b, o: 0 }; }
        if (R.v?.b) { const b = R.v.b; if (b.raw != null && t.to.k !== 'void') { const n = Math.floor(b.raw / bytes(t.to)); if (!n && b.raw) fail(`Vùng nhớ malloc (${b.raw} byte) nhỏ hơn một ${t.to.name || t.to.k}`); b.type = n === 1 && t.to.k === 'struct' ? t.to : { k: 'arr', of: t.to, n }; b.arr = b.type.k === 'arr'; fill(b, 0, b.type, b.z); b.raw = null; b.dirty = 1; } return R.v; }
        fail(`Không gán được ${TN[R.t.k] || R.t.k} cho con trỏ`);
      }
      if (k === 'str') { if (typeof R.v === 'string') return R.v; if (R.t.k === 'ptr') return cstr(R); if (R.t.k === 'char') return String.fromCharCode(R.v); fail(`Không gán được ${TN[R.t.k] || R.t.k} cho string`); }
      if (CON.has(k)) { if (R.v instanceof Block) return copyV(R.v); fail('Hai kiểu dữ liệu không khớp nhau'); } if (k === 'fnp' || k === 'fn') return R.v; fail(`Không đổi được sang kiểu ${t.name || k}`);
    }
    function put(b, o, t, R, init) {
      if (t.k === 'struct') { if (!R.vals) { const C = lay(t).ctors.filter(c => c.params.length === 1); if (C.length) return construct(b, o, t, [R]); fail(`Không gán được ${TN[R.t?.k] || 'giá trị này'} cho struct ${t.name}`); } R.vals.forEach((v, i) => { b.vals[o + i] = copyV(v); b.tags[o + i] = R.tags?.[i] ?? ++tid; if (!peek) wd.push([b.id, o + i]); }); }
      else { if (R.t?.k === 'void') fail('Hàm kiểu void không trả về giá trị nào để dùng'); if (t.k === 'any') b.dyn = R.t; b.vals[o] = conv(R, t); b.tags[o] = R.tag ?? ++tid; if (!peek) wd.push([b.id, o]); }
      if (b.arr && !init && !peek) wr++; b.dirty = 1; if (t.k === 'struct') for (let i = lay(t).size; i--;) b.tc.add(o + i); else b.tc.add(o);
    }
    function store(L, R) {
      if (!L.b) fail('Vế trái của phép gán phải là một biến'); if (L.ci != null) { const s = L.b.vals[L.o]; L.b.vals[L.o] = s.slice(0, L.ci) + String.fromCharCode(conv(R, CHAR)) + s.slice(L.ci + 1); L.b.dirty = 1; wd.push([L.b.id, L.o]); return; }
      if (L.t.k === 'arr') fail('Không gán được cả mảng một lúc, phải gán từng phần tử'); if (L.b.kind === 'text') fail('Không sửa được chuỗi hằng viết trong dấu nháy kép'); chk(L); put(L.b, L.o, L.t, R);
    }
    const truth = R => R.t.k === 'istream' ? !!R.ok : R.t.k === 'ptr' || R.t.k === 'null' ? R.v !== null : R.t.k === 'lit' ? true : typeof R.v === 'number' ? R.v !== 0 : fail('Điều kiện phải là số, bool hoặc con trỏ');
    const at = (v, t, tx) => { if (v === null || v === undefined) fail(`${tx || 'Con trỏ'} đang là NULL nên không dùng được`); if (v.b.raw != null) conv({ t: ptr(VOID), v }, ptr(t)); return { b: v.b, o: v.o, t, tx: `*${tx || ''}` }; };
    const cstr = R => { let s = ''; const { b, o } = R.v || fail(`${R.tx || 'Chuỗi'} đang là NULL`); if (b.dead) lost(b, R.tx); for (let i = o; i < b.vals.length; i++) { const c = b.vals[i]; if (!c) { if (c === undefined) break; return s; } s += String.fromCharCode(c); } return s; };
    /* Tìm tên */
    function look(n) {
      for (let i = F.sc.length - 1; i >= 0; i--) { const x = F.sc[i].get(n); if (x) return x; } if (F.self) { const f = fld(F.self.t, n); if (f) return { ...F.self, o: F.self.o + f.off, t: f.type, tx: n }; const s = statM(F.self.t, n); if (s) return s; } return GL.get(n);
    }
    const fld = (st, n) => st.k === 'struct' && lay(st).fields.find(f => f.name === n), statM = (st, n) => { const d = st.stat?.[n]; if (!d) return null; if (!d.lv) { d.lv = null; const b = mkB(rt(d.type), 'global', n); fill(b, 0, b.type, 1); if (d.init) put(b, 0, b.type, val(d.init), 1); if (!statics.has(d)) statics.set(d, { b, o: 0, t: b.type, tx: n }); } return statics.get(d); };
    const CONST = { INT_MAX: [INT, 2147483647], INT_MIN: [INT, -2147483648], RAND_MAX: [INT, 32767], LLONG_MAX: [LL, 9223372036854775807], LLONG_MIN: [LL, -9223372036854775808], CHAR_MAX: [INT, 127], DBL_MAX: [DBL, Number.MAX_VALUE], FLT_MAX: [DBL, 3.4028234663852886e38], M_PI: [DBL, Math.PI], EOF: [INT, -1], true: [BOOL, 1], false: [BOOL, 0], NULL: [NUL, null], nullptr: [NUL, null], endl: [LIT, '\n'], ends: [LIT, ''], flush: [LIT, ''], fixed: [K('manip'), 'f'], cout: [OUT], cerr: [OUT], cin: [IN], left: [K('manip'), ''], right: [K('manip'), ''], boolalpha: [K('manip'), 'b'] };
    /* Tính biểu thức. Trả về { t, v } là giá trị, hoặc { t, b, o } là ô nhớ. tx là cách đọc, l r op để kể lại phép tính. */
    function ev(n) {
      if (n.line) line = n.line; if (!peek && ++ops > LIM) throw STOP;
      switch (n.k) {
        case 'num': return { t: n.ty, v: n.v, lit: 1 }; case 'str': return { t: LIT, v: n.v, lit: 1 }; case 'list': return { t: K('list'), list: n.L };
        case 'id': {
          if (n.cls) { const st = P.types.get(n.cls); const s = st && statM(st, n.n); if (s) return s; if (n.n in P.enums) return ev(P.enums[n.n]); }
          const x = look(n.n); if (x) return x.t.k === 'any' && x.b.dyn ? { ...x, t: x.b.dyn } : x; if (n.n in P.enums) return ev(P.enums[n.n]); const c = CONST[n.n]; if (c) return { t: c[0], v: c[1], tx: n.n, lit: 1 }; if (P.fns[n.n]) return { t: K('fnp'), v: n.n, tx: n.n };
          return fail(LIB[n.n] ? `Gọi hàm ${n.n} thì phải có dấu ngoặc ()` : `Tên “${n.n}” chưa được khai báo`);
        }
        case 'this': if (!F.self) fail('this chỉ dùng được trong hàm của struct hoặc class'); return { t: ptr(F.self.t), v: { b: F.self.b, o: F.self.o }, tx: 'this' };
        case 'comma': ev(n.l); return ev(n.r);
        case 'and': case 'or': { const l = val(n.l), a = truth(l); if (a === (n.k === 'or')) return { t: BOOL, v: +a, op: n.op, l, pr: n.pr }; const r = val(n.r); return { t: BOOL, v: +truth(r), op: n.op, l, r, pr: n.pr }; }
        case 'cond': return truth(val(n.c)) ? ev(n.a) : ev(n.b);
        case 'bin': { const l = ev(n.l); if (l.t.k === 'ostream') { print(val(n.r)); return l; } if (l.t.k === 'istream') { if (l.ok === false) return l; const L = ev(n.r); return { ...l, ok: scan(L), got: [...(l.got || []), L] }; } const a = load(l), b = val(n.r); line = n.line; return bin(n.op, a, b, n.pr); }
        case 'un': return un(n);
        case 'post': { const L = ev(n.x), v = load(L), r = bin(n.op[0], v, { t: INT, v: 1 }); store(L, r); return { t: v.t, v: v.v, inc: n.op, L, nv: r.v }; }
        case 'asg': {
          const L = ev(n.l); if (n.r.k === 'list') { if (L.t.k === 'struct' || CON.has(L.t.k)) { initAt(L.b, L.o, L.t, n.r); return { ...L, as: { L, r: null } }; } fail('Không gán được danh sách {…} cho biến này'); }
          let r = val(n.r), rr = r; line = n.line; if (n.op !== '=') { const old = load(L); r = bin(n.op.slice(0, -1), old, r); } store(L, r); return { ...L, as: { L, r: rr, op: n.op } };
        }
        case 'idx': {
          const X = ev(n.x), i = val(n.i); line = n.line; if (typeof i.v !== 'number') fail('Chỉ số của mảng phải là số nguyên'); const k = i.v, tx = `${X.tx || '…'}[${k}]`;
          if (X.t.k === 'arr' && X.b) { if (k < 0 || k >= X.t.n + (n.adr || 0)) fail(`Chỉ số ${k} vượt ra ngoài mảng ${X.tx} (chỉ có từ 0 đến ${X.t.n - 1})`); return { b: X.b, o: X.o + k * sz(X.t.of), t: X.t.of, tx }; }
          if (X.t.k === 'str') { const s = load(X).v; if (k < 0 || k > s.length) fail(`Chỉ số ${k} vượt ra ngoài chuỗi ${X.tx || ''}`); return X.b ? { b: X.b, o: X.o, t: CHAR, ci: k, tx } : { t: CHAR, v: s.charCodeAt(k) || 0, tx }; }
          if (X.t.k === 'vec') { const c = load(X).v, s = sz(X.t.of); if (k < 0 || k * s >= c.vals.length) fail(`Chỉ số ${k} vượt ra ngoài vector ${X.tx} (đang có ${c.vals.length / s} phần tử)`); return { b: c, o: k * s, t: X.t.of, tx }; }
          const q = load(X); if (q.t.k === 'lit') return { t: CHAR, v: q.v.charCodeAt(k) || 0 }; if (q.t.k !== 'ptr') fail(`${X.tx || 'Biến này'} không phải mảng nên không dùng [ ] được`); if (q.v === null) fail(`${X.tx} đang là NULL nên không dùng được`); if (q.v.b.raw != null) conv(q, q.t); const s = sz(q.t.to), o = q.v.o + k * s, b = q.v.b;
          if (b.dead) lost(b, X.tx); if (o < 0 || o >= b.vals.length + (n.adr || 0)) fail(`Chỉ số ${k} vượt ra ngoài mảng ${X.tx} (chỉ có từ 0 đến ${Math.floor((b.vals.length - q.v.o) / s) - 1})`); return { b, o, t: q.t.to, tx };
        }
        case 'mem': {
          let X = ev(n.x); if (n.ar) { const q = load(X); if (q.t.k !== 'ptr') fail(`${X.tx || 'Biến này'} không phải con trỏ, dùng dấu chấm thay cho ->`); if (q.v === null) fail(`${X.tx || 'Con trỏ'} đang là NULL nên không lấy được ${n.n}`); const tx = X.tx; X = at(q.v, q.t.to, tx); X.tx = tx; if (X.b.dead) lost(X.b, tx); }
          else if (X.t.k === 'ptr') fail(`${X.tx} là con trỏ, phải viết ${X.tx}->${n.n}`); if (!X.b && X.vals) { const b = mkB(X.t, 'tmp', ''); b.vals = X.vals; b.tags = X.tags || []; X = { b, o: 0, t: X.t, tx: X.tx }; }
          const f = X.t.k === 'struct' && fld(X.t, n.n); if (!f) { const s = X.t.k === 'struct' && statM(X.t, n.n); if (s) return s; fail(X.t.k === 'struct' ? `struct ${X.t.name} không có thuộc tính “${n.n}”` : `${X.tx || 'Biến này'} không có “.${n.n}”`); } return { b: X.b, o: X.o + f.off, t: f.type, tx: `${X.tx || ''}${n.ar ? '->' : '.'}${n.n}` };
        }
        case 'call': return callE(n);
        case 'cast': { const R = val(n.x), t = rt(n.t); return t.k === 'void' ? R : { t, v: conv(R, t), tx: R.tx, tag: R.tag }; }
        case 'ctor': { if (n.a.k !== 'list' && !n.a.length || NUM.has(n.t.k) || n.t.k === 'str' && n.a.length === 1) { if (NUM.has(n.t.k)) return { t: n.t, v: n.a.length ? conv(val(n.a[0]), n.t) : 0 }; if (n.t.k === 'str' && n.a.length) return { t: STR, v: conv(val(n.a[0]), STR) }; } const b = mkB(n.t, 'tmp', ''); fill(b, 0, n.t); n.a.k === 'list' ? initAt(b, 0, n.t, n.a) : build(b, 0, n.t, n.a); return n.t.k === 'struct' ? load({ b, o: 0, t: n.t }) : { t: n.t, v: b.vals[0] }; }
        case 'new': {
          const t = rt(n.t); if (n.n) { const c = val(n.n).v; if (!(c >= 0)) fail('Số phần tử của new phải từ 0 trở lên'); if (c > 100000) fail('Mảng quá lớn để mô phỏng'); const A = { k: 'arr', of: t, n: c }, b = mkB(A, 'heap', ''); b.arr = 1; fill(b, 0, A, n.z); if (n.init) initAt(b, 0, A, n.init); else if (t.k === 'struct' && (t.ctors.length || t.fields.some(f => f.init))) for (let i = 0; i < c; i++) construct(b, i * sz(t), t, []); heap.add(b); return { t: ptr(t), v: { b, o: 0 }, nw: 1 }; }
          const b = mkB(t, 'heap', ''); fill(b, 0, t, n.a && !n.a.length); heap.add(b); if (n.a?.k === 'list') initAt(b, 0, t, n.a); else build(b, 0, t, n.a || []); return { t: ptr(t), v: { b, o: 0 }, nw: 1 };
        }
        case 'del': { const R = val(n.x); kill(R); return { t: VOID, del: R }; }
        case 'size': { if (n.t) return { t: UINT, v: bytes(rt(n.t)) }; peek++; try { const X = ev(n.x); return { t: UINT, v: X.t.k === 'lit' ? X.v.length + 1 : bytes(X.t) }; } finally { peek--; } }
      } fail('App chưa hiểu biểu thức này');
    }
    const kill = R => { if (R.v === null) return; if (!R.v?.b) fail('delete chỉ dùng cho con trỏ'); const b = R.v.b; if (b.dead) fail(`${R.tx || 'Vùng nhớ'} đã được giải phóng trước đó rồi`); if (b.kind !== 'heap') fail(`${R.tx || 'Con trỏ'} không trỏ tới vùng nhớ tạo bằng new hoặc malloc`); R.nm = nodeN(R.v); b.dead = 'free'; b.dirty = 1; heap.delete(b); };
    function un(n) {
      const op = n.op; if (op === '&') { const L = ev(n.x.k === 'idx' ? { ...n.x, adr: 1 } : n.x); if (L.t.k === 'fnp') return L; if (!L.b) fail('Dấu & chỉ lấy địa chỉ của biến'); return { t: ptr(L.t), v: { b: L.b, o: L.o }, tx: '&' + (L.tx || ''), adr: L }; }
      if (op === '++' || op === '--') { const L = ev(n.x), v = load(L); store(L, bin(op[0], v, { t: INT, v: 1 })); return { ...L, inc: op, L, nv: L.b.vals[L.o] }; }
      const R = val(n.x); line = n.line; if (op === '*') { if (R.t.k !== 'ptr') fail(`${R.tx || 'Biến này'} không phải con trỏ nên không dùng * được`); const L = at(R.v, R.t.to, R.tx); if (R.t.to.k !== 'arr') chk(L); return L; }
      if (op === '!') return { t: BOOL, v: +!truth(R), neg: R }; if (typeof R.v !== 'number') fail(`Phép ${op} chỉ dùng cho số`); const t = R.t.k === 'char' || R.t.k === 'bool' ? INT : R.t; return { t, v: op === '-' ? cvNum(-R.v, t.k) : op === '~' ? ~R.v : R.v, lit: R.lit };
    }
    const inA = R => R.lv?.b.arr, REL = new Set(['<', '>', '<=', '>=', '==', '!=']);
    function bin(op, a, b, pr) {
      const X = { op, l: a, r: b, pr }, rel = REL.has(op), C = c => ({ t: BOOL, v: +(op === '<' ? c < 0 : op === '>' ? c > 0 : op === '<=' ? c <= 0 : op === '>=' ? c >= 0 : op === '==' ? c === 0 : c !== 0), ...X });
      if (rel && !peek && (inA(a) || inA(b))) cmp++;
      const s = R => R.t.k === 'str' || R.t.k === 'lit'; if (a.t.k === 'str' || b.t.k === 'str') { const S1 = conv(a, STR), S2 = conv(b, STR); if (op === '+') return { t: STR, v: S1 + S2, ...X }; if (rel) return C(S1 < S2 ? -1 : S1 > S2 ? 1 : 0); }
      if (s(a)) a = { ...a, t: ptr(CHAR), v: conv(a, ptr(CHAR)) }; if (s(b)) b = { ...b, t: ptr(CHAR), v: conv(b, ptr(CHAR)) };
      const pa = a.t.k === 'ptr' || a.t.k === 'null', pb = b.t.k === 'ptr' || b.t.k === 'null';
      if (pa || pb) {
        if (rel) { const u = pa ? a.v : a.v === 0 ? null : fail('So sánh con trỏ với số'), v = pb ? b.v : b.v === 0 ? null : fail('So sánh con trỏ với số'); return C(u === null || v === null ? (u === v ? 0 : u ? 1 : -1) : u.b === v.b ? u.o - v.o : u.b.id - v.b.id); }
        if (op === '-' && pa && pb && a.v && b.v) return { t: LL, v: (a.v.o - b.v.o) / sz(a.t.to), ...X }; if ((op === '+' || op === '-') && (pa ? a : b).v) { const q = pa ? a : b, i = pa ? b.v : a.v; return { t: q.t, v: { b: q.v.b, o: q.v.o + (op === '-' ? -i : i) * sz(q.t.to) }, tx: `${q.tx} ${op} ${i}` }; } fail(`Phép ${op} không dùng được với con trỏ NULL`);
      }
      if (typeof a.v !== 'number' || typeof b.v !== 'number') fail(`Phép ${op} không dùng được cho ${TN[a.t.k] || a.t.k} và ${TN[b.t.k] || b.t.k}`);
      if (rel) return C(a.v - b.v); const ks = [a.t.k, b.t.k], t = ks.includes('double') ? DBL : ks.includes('float') ? FLT : ks.includes('ll') ? LL : ks.includes('uint') ? UINT : INT, fl = t === DBL || t === FLT; let v;
      switch (op) {
        case '+': v = a.v + b.v; break; case '-': v = a.v - b.v; break; case '*': v = t === INT ? Math.imul(a.v, b.v) : t === LL && !Number.isSafeInteger(a.v * b.v) ? Number(BigInt.asIntN(64, BigInt(a.v) * BigInt(b.v))) : a.v * b.v; break;
        case '/': if (!fl && b.v === 0) fail('Chia cho 0'); v = fl ? a.v / b.v : Math.trunc(a.v / b.v); break; case '%': if (fl) fail('Phép % chỉ dùng cho số nguyên'); if (b.v === 0) fail('Chia lấy dư cho 0'); v = a.v % b.v || 0; break;
        case '<<': v = t === LL ? a.v * 2 ** b.v : a.v << b.v; break; case '>>': v = t === LL ? Math.floor(a.v / 2 ** b.v) : t === UINT ? a.v >>> b.v : a.v >> b.v; break; case '&': v = a.v & b.v; break; case '|': v = a.v | b.v; break; case '^': v = a.v ^ b.v; break; default: fail(`App chưa hỗ trợ phép ${op}`);
      } return { t, v: cvNum(v, t.k), ...X };
    }
    /* Tạo biến */
    function initAt(b, o, t, L) { /* khởi tạo bằng { … } */
      if (t.k === 'arr') { const s = sz(t.of); if (L.L.length > t.n) fail(`Mảng chỉ có ${t.n} ô mà khởi tạo ${L.L.length} giá trị`); fill(b, o, t, 1); if (t.of.k === 'arr' && L.L.length && L.L[0].k !== 'list' && L.L[0].k !== 'str') { let f = t.of; while (f.of) f = f.of; L.L.forEach((x, i) => put(b, o + i * sz(f), f, val(x), 1)); return; } L.L.forEach((x, i) => initV(b, o + i * s, t.of, x)); }
      else if (t.k === 'struct') { if (t.ctors.length) return construct(b, o, t, L.L.map(ev)); const F = lay(t).fields; if (L.L.length > F.length) fail(`struct ${t.name} chỉ có ${F.length} thuộc tính`); fill(b, o, t, 1); L.L.forEach((x, i) => initV(b, o + F[i].off, F[i].type, x)); }
      else if (CON.has(t.k)) { const c = conB(t), s = sz(t.of); L.L.forEach((x, i) => { fill(c, i * s, t.of); initV(c, i * s, t.of, x); }); if (t.k === 'pq') heapify(c); b.vals[o] = c; b.dirty = 1; } else { if (L.L.length > 1) fail('Biến đơn chỉ nhận một giá trị'); if (L.L.length) put(b, o, t, val(L.L[0]), 1); else fill(b, o, t, 1); }
    }
    const initV = (b, o, t, x) => { if (x.k === 'list') return initAt(b, o, t, x); if (t.k === 'arr' && x.k === 'str') return text(b, o, t, x.v); put(b, o, t, val(x), 1); };
    const text = (b, o, t, s) => { if (s.length + 1 > t.n) fail(`Chuỗi dài ${s.length} ký tự, mảng cần ít nhất ${s.length + 1} ô (thêm ô cho '\\0')`); for (let i = 0; i < t.n; i++) { b.vals[o + i] = s.charCodeAt(i) || 0; b.tags[o + i] = ++tid; } b.dirty = 1; for (let i = 0; i <= s.length; i++) b.tc.add(o + i); };
    function build(b, o, t, A) { /* khởi tạo bằng ( … ) */
      if (t.k === 'struct') return construct(b, o, t, A.map(ev));
      if (t.k === 'vec') { if (!A.length) return; const R = A.map(val), c = conB(t), s = sz(t.of); if (R[0].t.k === 'ptr' && R.length === 2) { const n = (R[1].v.o - R[0].v.o) / s; for (let i = 0; i < n; i++) { fill(c, i * s, t.of); put(c, i * s, t.of, load({ b: R[0].v.b, o: R[0].v.o + i * s, t: t.of }), 1); } } else if (R[0].v instanceof Block) { b.vals[o] = copyV(R[0].v); return; } else { if (R[0].v < 0 || R[0].v > 100000) fail('Kích thước vector không hợp lệ'); for (let i = 0; i < R[0].v; i++) { fill(c, i * s, t.of, 1); if (R[1]) put(c, i * s, t.of, R[1], 1); c.tags[i * s] = ++tid; } } b.vals[o] = c; b.dirty = 1; return; }
      if (t.k === 'str' && A.length === 2) { b.vals[o] = String.fromCharCode(val(A[1]).v).repeat(val(A[0]).v); return; } if (A.length) put(b, o, t, val(A[0]), 1);
    }
    function construct(b, o, t, A) {
      if (t.pair && A.length === 2) { lay(t).fields.forEach((f, i) => put(b, o + f.off, f.type, load(A[i]), 1)); return; } const L = lay(t); for (const f of L.fields) if (f.init) initV(b, o + f.off, f.type, f.init);
      if (!t.ctors.length) { if (A.length === 1 && load(A[0]).vals) return put(b, o, t, load(A[0]), 1); if (A.length) fail(`struct ${t.name} không có hàm khởi tạo nhận ${A.length} giá trị`); return; } if (A.length === 1 && A[0].t.k === 'struct' && A[0].t === t) return put(b, o, t, load(A[0]), 1);
      const f = pick(t.ctors, A, t.name); call(f, A, { b, o, t, tx: '' }); b.dirty = 1;
    }
    function declare(d) {
      if (d.st) { const s = statics.get(d); if (s) { F.sc.at(-1).set(d.name, s); return null; } }
      if (F.sc.at(-1).has(d.name)) fail(`Biến “${d.name}” đã được khai báo ở trên rồi`, d.line);
      if (d.ref) { const L = ev(d.init || fail(`Tham chiếu ${d.name} phải được gán ngay lúc khai báo`)); F.sc.at(-1).set(d.name, L.b ? { ...L, tx: d.name, ref: 1 } : tmpV(d, L)); return L; }
      let t = rt(d.type), R = null; if (t.k === 'arr' && t.n == null) { if (!d.init) fail(`Mảng ${d.name} chưa có số phần tử`); t = { ...t, n: d.init.k === 'str' ? d.init.v.length + 1 : d.init.L.length }; } if (t.k === 'arr' && !(t.n >= 0)) fail(`Số phần tử của mảng ${d.name} không hợp lệ`); if (sz(t) > 200000) fail(`Mảng ${d.name} quá lớn để mô phỏng`); if (t.k === 'void') fail(`Biến ${d.name} không thể có kiểu void`);
      if (t.k === 'any' && d.init && d.init.k !== 'list') { R = val(d.init); t = R.t.k === 'lit' ? ptr(CHAR) : R.t; } const b = mkB(t, 'var', d.name); b.arr = t.k === 'arr'; const L = { b, o: 0, t, tx: d.name }; fill(b, 0, t, d.st || d.g);
      if (d.g) GL.set(d.name, L); /* biến toàn cục được thấy ngay để khởi tạo lẫn nhau */
      if (R) put(b, 0, t, R, 1); else if (d.init) { if (d.init.k === 'list') initAt(b, 0, t, d.init); else if (t.k === 'arr') { if (d.init.k !== 'str') fail(`Mảng ${d.name} phải khởi tạo bằng {…}`); text(b, 0, t, d.init.v); } else { R = val(d.init); put(b, 0, t, R, 1); } } else if (d.args) build(b, 0, t, d.args); else if (t.k === 'struct') construct(b, 0, t, []); else if (t.k === 'arr' && t.of.k === 'struct' && (t.of.ctors.length || lay(t.of).fields.some(f => f.init))) for (let i = 0; i < t.n; i++) construct(b, i * sz(t.of), t.of, []);
      if (d.st) statics.set(d, L); if (!d.g) F.sc.at(-1).set(d.name, L); return R || L;
    }
    const tmpV = (d, R) => { const t = R.t.k === 'lit' ? (d.type.k === 'str' ? STR : ptr(CHAR)) : d.type.k === 'any' ? R.t : rt(d.type), b = mkB(t, 'var', d.name); fill(b, 0, t); put(b, 0, t, R, 1); return { b, o: 0, t, tx: d.name }; };
    /* Gọi hàm */
    const same = (a, b) => a.k === b.k && (a.k !== 'ptr' || same(a.to, b.to)) && (a.k !== 'struct' || a === b);
    function pick(L, A, nm) {
      const M = L.filter(f => A.length <= f.params.length && A.length >= f.params.filter(p => !p.def).length); if (!M.length) fail(`Hàm ${nm} cần ${L.map(f => f.params.length).join(' hoặc ')} đối số, đang gọi với ${A.length}`);
      if (M.length === 1) return M[0]; const sc = f => A.reduce((s, a, i) => { const p = f.params[i].type, t = a.t.k === 'arr' ? ptr(a.t.of) : a.t.k === 'lit' ? (p.k === 'str' ? STR : ptr(CHAR)) : a.t; return s + (same(p, t) ? 3 : NUM.has(p.k) && NUM.has(t.k) ? 1 : p.k === 'any' ? 1 : p.k === 'ptr' && t.k === 'null' ? 1 : -5); }, 0); return M.reduce((a, b) => sc(b) > sc(a) ? b : a);
    }
    function call(f, A, self) {
      if (FS.length >= 400) fail('Đệ quy quá sâu (400 lần gọi lồng nhau), có thể thiếu trường hợp dừng'); const cl = line, sc = new Map(), NF = { fn: f, sc: [sc], self }, S = [];
      f.params.forEach((p, i) => {
        let a = A[i]; if (!a) { a = ev(p.def); } if (p.ref) { if (a.b) sc.set(p.name, { ...a, tx: p.name, ref: 1 }); else sc.set(p.name, tmpV(p, load(a))); S.push(short(a.b ? a : load(a), p)); return; }
        const R = load(a), t0 = rt(p.type), any = t0.k === 'any' || t0.k === 'ptr' && t0.to.k === 'any', t = any ? (R.t.k === 'lit' ? ptr(CHAR) : R.t) : t0, b = mkB(t, 'var', p.name); fill(b, 0, t); put(b, 0, t, R, 1); if (p.name) sc.set(p.name, { b, o: 0, t, tx: p.name }); S.push(short(R, p));
      });
      NF.sig = `${f.cls && f.name !== f.cls.name ? f.cls.name + '.' : ''}${f.name}(${S.join(', ')})`; NF.c = calls.length; calls.push({ sig: NF.sig, fn: f.name, up: FS.at(-1)?.c ?? -1, a: steps.length, z: -1, ret: null, S }); FS.push(NF); const old = F; F = NF; line = f.line;
      if (f.init.length) for (const [n, X] of f.init) { const g = fld(self.t, n) || fail(`Không có thuộc tính ${n}`); X.k === 'list' ? initAt(self.b, self.o + g.off, g.type, X) : build(self.b, self.o + g.off, g.type, X); }
      if (f.name !== 'main' || !f.mute && !o.ann) rec(f.line, 'f', () => f.name === 'main' && FS.length === 1 ? 'Chương trình bắt đầu từ hàm **main**.' : `Gọi **${NF.sig}**.`);
      let r; for (const s of f.body.body) if ((r = exec(s))) break; const R = r?.ret; if (f.ret.k !== 'void' && !R && f.name !== 'main' && !(f.cls && f.name === f.cls.name)) { if (r?.none) fail(`Hàm ${f.name} phải trả về giá trị`); NF.noret = 1; }
      if (f.name === 'main') rec(0, 'z', () => 'Chạy xong.'); else if (!R && (f.rec || P.notes[f.end]?.some(q => q.on === 'e'))) rec(r ? line : f.end, 'e', () => `**${NF.sig}** xong${FS.length > 1 && !FS.at(-2).fn.mute ? `, quay về ${FS.at(-2).sig}` : ''}.`);
      for (const m of F.sc) for (const x of m.values()) if (!x.ref && x.b.kind === 'var' && ![...statics.values()].includes(x)) x.b.dead = 'out'; calls[NF.c].z = steps.length; FS.pop(); F = old; line = cl; return R ? { ...R, tx: '' } : { t: f.ret.k === 'void' ? VOID : f.ret, v: undefined, sig: NF.sig, mute: f.mute };
    }
    const short = (R, p) => { if (R.b && R.t.k !== 'arr') { if (R.b.vals[R.o] === undefined && R.t.k !== 'struct') return R.tx || p.name; peek++; try { R = load(R); } finally { peek--; } } if (R.t.k === 'arr' || R.arr != null) return R.tx || p.name; if (R.t.k === 'ptr' && R.v && R.v.b.type.k !== 'struct') return R.tx || '&' + (R.v.b.name || p.name); return R.t.k === 'struct' || CON.has(R.t.k) ? R.tx || p.name : fmt(R); };
    function callE(n) {
      const f = n.f;
      if (f.k === 'mem') {
        let X = ev(f.x); if (f.ar) { const q = load(X); if (q.t.k !== 'ptr') fail(`${X.tx || 'Biến này'} không phải con trỏ, dùng dấu chấm`); if (q.v === null) fail(`${X.tx} đang là NULL nên không gọi được ${f.n}()`); const tx = X.tx; X = at(q.v, q.t.to, tx); X.tx = tx; }
        if (X.t.k === 'struct') { if (!X.b) { const b = mkB(X.t, 'tmp', ''); b.vals = X.vals; X = { b, o: 0, t: X.t, tx: X.tx }; } const L = X.t.methods[f.n]; if (!L) fail(`${X.t.name} không có hàm “${f.n}”`); const A = n.a.map(ev); line = n.line; return call(pick(L, A, f.n), A, X); }
        if (X.t.k === 'istream') { if (f.n === 'get') { const c = input[ip++]; return { t: INT, v: c ? c.charCodeAt(0) : -1 }; } if (f.n === 'ignore') { const j = input.indexOf('\n', ip); ip = j < 0 ? input.length : j + 1; return { t: VOID }; } } if (X.t.k === 'ostream') { n.a.forEach(val); return { t: VOID }; }
        return conM(X, f.n, n.a, n.line);
      }
      if (f.k !== 'id') fail('App chưa hiểu cách gọi hàm này'); const u = F.self && F.self.t.methods?.[f.n]; if (u) { const A = n.a.map(ev); line = n.line; return call(pick(u, A, f.n), A, F.self); }
      const v = look(f.n), nm = v && v.t.k === 'fnp' ? load(v).v : f.n; if (P.fns[nm]) { const A = n.a.map(a => a.k === 'list' ? { t: K('list'), list: a.L } : ev(a)); line = n.line; return call(pick(P.fns[nm], A, nm), A); }
      const g = Object.hasOwn(LIB, nm) && LIB[nm]; if (!g) fail(`Hàm “${nm}” chưa được khai báo, hoặc app chưa hỗ trợ`); const R = g(n.a, n.line); return R || { t: VOID };
    }
    /* vector, stack, queue, priority_queue, string */
    const less = (t, a, i, b, j) => { if (t.k === 'struct') { for (const f of lay(t).fields) { const x = a.vals[i + f.off], y = b.vals[j + f.off]; if (x !== y) return x < y; } return false; } return a.vals[i] < b.vals[j]; };
    const heapify = c => { const t = c.type.of, s = sz(t), n = c.vals.length / s, I = [...Array(n).keys()].sort((i, j) => (less(t, c, i * s, c, j * s) ? 1 : less(t, c, j * s, c, i * s) ? -1 : 0) * (c.type.min ? -1 : 1)); c.vals = I.flatMap(i => c.vals.slice(i * s, i * s + s)); c.tags = I.flatMap(i => c.tags.slice(i * s, i * s + s)); c.dirty = 1; };
    function conM(X, m, A, l) {
      const R = load(X), c = R.v, S = X.t.k === 'str' || R.t.k === 'lit'; line = l;
      if (S) {
        const s = R.v, V = A.map(val); const put1 = v => { X.b.vals[X.o] = v; X.b.dirty = 1; wd.push([X.b.id, X.o]); return { t: VOID }; };
        switch (m) { case 'size': case 'length': return { t: UINT, v: s.length }; case 'empty': return { t: BOOL, v: +!s }; case 'c_str': return { t: LIT, v: s }; case 'push_back': return put1(s + String.fromCharCode(V[0].v)); case 'pop_back': return put1(s.slice(0, -1)); case 'clear': return put1(''); case 'back': return { t: CHAR, v: s.charCodeAt(s.length - 1) }; case 'front': return { t: CHAR, v: s.charCodeAt(0) }; case 'at': return { b: X.b, o: X.o, t: CHAR, ci: V[0].v, tx: `${X.tx}[${V[0].v}]` }; case 'substr': return { t: STR, v: s.substr(V[0]?.v || 0, V[1]?.v) }; case 'append': return put1(s + conv(V[0], STR)); case 'compare': { const t = conv(V[0], STR); return { t: INT, v: s < t ? -1 : +(s > t) }; } case 'find': { const i = s.indexOf(conv(V[0], STR), V[1]?.v || 0); return { t: LL, v: i < 0 ? 18446744073709552000 : i }; } case 'insert': return put1(s.slice(0, V[0].v) + conv(V[1], STR) + s.slice(V[0].v)); case 'erase': return put1(s.slice(0, V[0].v) + (V[1] ? s.slice(V[0].v + V[1].v) : '')); } fail(`App chưa hỗ trợ string.${m}()`);
      }
      if (!CON.has(X.t.k)) fail(`${X.tx || 'Biến này'} không có hàm “${m}”`); const t = X.t.of, s = sz(t), n = c.vals.length / s, k = X.t.k, el = i => { if (!n) fail(`${X.tx} đang rỗng mà gọi ${m}()`); return { b: c, o: i * s, t, tx: `${X.tx}.${m}()` }; }, W = () => { c.dirty = 1; if (X.b) X.b.dirty = 1; }, ins = (i, a) => { const b = mkB(t, 'tmp', ''); fill(b, 0, t); if (a) initV(b, 0, t, a); c.vals.splice(i * s, 0, ...b.vals); c.tags.splice(i * s, 0, ...b.tags); wd = wd.filter(x => x[0] !== b.id); for (let q = 0; q < s; q++) wd.push([c.id, i * s + q]); W(); return { t: VOID }; }, del = i => { if (!n) fail(`${X.tx} đang rỗng mà gọi ${m}()`); c.vals.splice(i * s, s); c.tags.splice(i * s, s); W(); return { t: VOID }; };
      switch (m) {
        case 'size': return { t: UINT, v: n }; case 'empty': return { t: BOOL, v: +!n };
        case 'push': case 'push_back': case 'emplace_back': case 'emplace': { if (m[0] === 'e' && A.length > 1) A = [{ k: 'list', L: A, line: l }]; ins(n, A[0]); if (k === 'pq') heapify(c); return { t: VOID }; }
        case 'pop': if (k === 'vec') break; return k === 'stack' ? del(n - 1) : del(0); case 'top': return k === 'stack' ? el(n - 1) : el(0); case 'front': return el(0); case 'back': return el(n - 1);
        case 'pop_back': return del(n - 1); case 'push_front': return ins(0, A[0]); case 'pop_front': return del(0); case 'clear': c.vals = []; c.tags = []; W(); return { t: VOID }; case 'at': return ev({ k: 'idx', x: { k: 'raw' }, line: l });
        case 'begin': return { t: ptr(t), v: { b: c, o: 0 }, tx: X.tx + '.begin()' }; case 'end': return { t: ptr(t), v: { b: c, o: n * s }, tx: X.tx + '.end()' };
        case 'resize': { const z = val(A[0]).v; while (c.vals.length / s > z) { c.vals.splice(-s); c.tags.splice(-s); } for (let i = c.vals.length / s; i < z; i++) { fill(c, i * s, t, 1); if (A[1]) put(c, i * s, t, val(A[1]), 1); } W(); return { t: VOID }; }
        case 'insert': return ins(val(A[0]).v.o / s, A[1]); case 'erase': return del(val(A[0]).v.o / s); case 'reserve': return { t: VOID };
      } fail(`App chưa hỗ trợ ${X.tx || ''}.${m}()`);
    }
    /* In và đọc */
    const g6 = (v, p) => { if (!isFinite(v)) return isNaN(v) ? 'nan' : v < 0 ? '-inf' : 'inf'; if (!v) return '0'; const e = Math.floor(Math.log10(Math.abs(Number(v.toPrecision(p))))); if (e < -4 || e >= p) return v.toExponential(p - 1).replace(/\.?0+e/, 'e').replace(/e([+-])(\d)$/, 'e$10$2'); const s = v.toPrecision(p); return s.includes('.') ? s.replace(/\.?0+$/, '') : s; };
    const big = v => Number.isSafeInteger(v) ? String(v) : BigInt(v).toString(), addr = v => '0x' + (0x1000 + v.b.id * 64 + v.o * 4).toString(16); let bA = 0, W = 0, wf = ' ';
    function print(R) { if (R.t.k === 'manip') { if (R.v === 'f') fixed = 1; else if (R.v === 'b') bA = 1; else if (typeof R.v === 'object') { if (R.v.w != null) W = R.v.w; if (R.v.p != null) prec = R.v.p; if (R.v.f) wf = R.v.f; } return; } let s = R.t.k === 'struct' ? fail(`Không in thẳng được struct ${R.t.name} bằng cout`) : R.t.k === 'void' ? fail('Hàm kiểu void không trả về gì để in') : R.t.k === 'char' ? String.fromCharCode(R.v) : R.t.k === 'bool' ? (bA ? (R.v ? 'true' : 'false') : String(R.v)) : R.t.k === 'float' || R.t.k === 'double' ? (fixed ? R.v.toFixed(prec) : g6(R.v, prec)) : typeof R.v === 'string' ? R.v : R.t.k === 'ptr' && R.t.to.k === 'char' ? cstr(R) : R.v === null ? '0' : R.v?.b ? addr(R.v) : typeof R.v === 'number' ? big(R.v) : fail('Không in được giá trị này'); if (W) { s = s.padStart(W, wf); W = 0; } say2(s); }
    const say2 = s => { if (out.length > 20000) throw STOP; out += s; };
    function printf(A) {
      const R = A.map(val); let i = 1; const f = R[0].t.k === 'lit' ? R[0].v : cstr(R[0]);
      say2(f.replace(/%([-+ 0#]*)(\*|\d*)(?:\.(\d+))?(?:hh|h|ll|l|z|I64)?([diucsfFeEgGxXop%])/g, (_, fl, w, pr, c) => {
        if (c === '%') return '%'; if (w === '*') w = R[i++].v; const a = R[i++]; if (!a) fail(`printf có nhiều dấu % hơn số giá trị đưa vào`); let s; pr = pr == null ? null : +pr;
        if ('diuxXoc'.includes(c) && typeof a.v !== 'number') fail(`%${c} cần một số, đang đưa vào ${TN[a.t.k] || a.t.k}`); if ('di'.includes(c)) s = big(Math.trunc(a.v)); else if (c === 'u') s = String(a.v < 0 ? a.v >>> 0 : Math.trunc(a.v)); else if (c === 'c') s = String.fromCharCode(a.v); else if (c === 's') { s = typeof a.v === 'string' ? a.v : a.t.k === 'ptr' ? cstr(a) : fail('%s cần một chuỗi'); if (pr != null) s = s.slice(0, pr); } else if ('fF'.includes(c)) s = Number(a.v).toFixed(pr ?? 6); else if ('eE'.includes(c)) s = a.v.toExponential(pr ?? 6).replace(/e([+-])(\d)$/, 'e$10$2'); else if ('gG'.includes(c)) s = g6(a.v, pr ?? 6); else if (c === 'p') s = a.v?.b ? addr(a.v) : '0'; else s = (a.v >>> 0).toString(c === 'o' ? 8 : 16);
        if (c === 'X') s = s.toUpperCase(); if (fl.includes('+') && a.v >= 0 && 'dif'.includes(c)) s = '+' + s; w = +w || 0; return fl.includes('-') ? s.padEnd(w) : fl.includes('0') && c !== 's' ? (s[0] === '-' ? '-' + s.slice(1).padStart(w - 1, '0') : s.padStart(w, '0')) : s.padStart(w);
      })); return { t: INT, v: f.length };
    }
    const ws = () => { while (ip < input.length && /\s/.test(input[ip])) ip++; };
    function scan(L, raw) {
      if (!L.b) fail('Đọc dữ liệu thì phải đọc vào một biến'); if (!raw) ws(); if (ip >= input.length) return false; if (L.t.k === 'char' && !L.b.arr || L.t.k === 'char') { put(L.b, L.o, CHAR, { t: CHAR, v: input.charCodeAt(ip++) }); return true; }
      const m = (L.t.k === 'float' || L.t.k === 'double' ? /^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?/ : NUM.has(L.t.k) ? /^[+-]?\d+/ : /^\S+/).exec(input.slice(ip)); if (!m) return false; ip += m[0].length;
      if (L.t.k === 'arr' && L.t.of.k === 'char') text(L.b, L.o, L.t, m[0]); else if (L.t.k === 'str') store(L, { t: STR, v: m[0] }); else store(L, { t: DBL, v: Number(m[0]) }); return true;
    }
    const m1 = f => A => { const R = val(A[0]); return { t: DBL, v: f(R.v) }; }, chr = f => A => ({ t: INT, v: f(val(A[0]).v) }), isc = re => chr(v => +re.test(String.fromCharCode(v))), two = (A, f) => { const a = val(A[0]), b = val(A[1]); if (typeof a.v !== 'number') return a.v < b.v === f ? a : b; const t = a.t.k === b.t.k ? a.t : bin('+', a, b).t, r = (a.v < b.v) === f ? a : b; return { t, v: r.v, tag: r.tag }; };
    const range = (A, t) => { const a = val(A[0]), b = val(A[1]); if (!a.v?.b || !b.v?.b) fail('Cần con trỏ đầu và cuối'); const T = a.t.to, s = sz(T); return { b: a.v.b, o: a.v.o, n: (b.v.o - a.v.o) / s, t: T, s }; }, wAll = r => { r.b.dirty = 1; for (let i = 0; i < r.n * r.s; i++) wd.push([r.b.id, r.o + i]); };
    const skipL = () => ({ t: INT, v: 0 });
    const LIB = {
      printf, scanf(A) { const f = val(A[0]).v, V = A.slice(1).map(val); let n = 0; for (const m of f.matchAll(/(\s*)%(?:\d*)(?:l{1,2}|h)?([dicufsxg])/g)) { const q = V[n]; if (!q) fail('scanf thiếu biến để đọc vào'); if (q.t.k !== 'ptr') fail('scanf cần địa chỉ của biến, ví dụ scanf("%d", &n)'); let L = at(q.v, q.t.to, ''); if (m[2] === 's') L = { b: q.v.b, o: q.v.o, t: { k: 'arr', of: CHAR, n: q.v.b.vals.length - q.v.o } }; if (!scan(L, m[2] === 'c' && !m[1])) return { t: INT, v: n || -1, noin: 1 }; n++; } return { t: INT, v: n }; },
      puts(A) { const R = val(A[0]); say2((typeof R.v === 'string' ? R.v : cstr(R)) + '\n'); }, putchar(A) { say2(String.fromCharCode(val(A[0]).v)); }, getchar: () => ({ t: INT, v: ip < input.length ? input.charCodeAt(ip++) : -1 }),
      getline(A) { ev(A[0]); const L = ev(A[1]); if (ip >= input.length) return { t: IN, ok: false }; let j = input.indexOf('\n', ip); if (j < 0) j = input.length; store(L, { t: STR, v: input.slice(ip, j).replace(/\r$/, '') }); ip = j + 1; return { t: IN, ok: true, got: [L] }; },
      malloc(A) { const n = val(A[0]).v, b = mkB(VOID, 'heap', ''); b.raw = n; heap.add(b); return { t: ptr(VOID), v: { b, o: 0 }, nw: 1 }; }, calloc(A) { const n = val(A[0]).v * val(A[1]).v, b = mkB(VOID, 'heap', ''); b.raw = n; b.z = 1; heap.add(b); return { t: ptr(VOID), v: { b, o: 0 }, nw: 1 }; }, free(A) { const R = val(A[0]); kill(R); return { t: VOID, del: R }; },
      realloc(A) { const R = val(A[0]), n = val(A[1]).v; if (!R.v) return LIB.malloc([A[1]]); const o = R.v.b, T = o.type.of || o.type, c = Math.floor(n / bytes(T)), b = mkB({ k: 'arr', of: T, n: c }, 'heap', ''); b.arr = 1; fill(b, 0, b.type); for (let i = 0; i < Math.min(b.vals.length, o.vals.length); i++) { b.vals[i] = o.vals[i]; b.tags[i] = o.tags[i]; } kill(R); heap.add(b); return { t: ptr(T), v: { b, o: 0 }, nw: 1 }; },
      abs(A) { const R = val(A[0]); return { t: R.t, v: Math.abs(R.v) }; }, fabs: m1(Math.abs), sqrt: m1(Math.sqrt), floor: m1(Math.floor), ceil: m1(Math.ceil), round: m1(v => Math.sign(v) * Math.round(Math.abs(v))), log: m1(Math.log), log2: m1(Math.log2), log10: m1(Math.log10), exp: m1(Math.exp), sin: m1(Math.sin), cos: m1(Math.cos), tan: m1(Math.tan), pow: A => ({ t: DBL, v: val(A[0]).v ** val(A[1]).v }),
      max: A => two(A, false), min: A => two(A, true),
      swap(A) { const a = ev(A[0]), b = ev(A[1]), x = load(a), y = load(b); store(a, y); store(b, x); return { t: VOID, sw: [a, b, x, y] }; },
      strlen: A => { const R = val(A[0]); return { t: UINT, v: (typeof R.v === 'string' ? R.v : cstr(R)).length }; }, strcmp: A => { const [a, b] = A.map(x => { const R = val(x); return typeof R.v === 'string' ? R.v : cstr(R); }); return { t: INT, v: a < b ? -1 : +(a > b) }; }, strcpy: A => cat(A, 0), strcat: A => cat(A, 1),
      rand: () => { seed = (seed * 214013 + 2531011) % 4294967296; return { t: INT, v: Math.floor(seed / 65536) % 32768 }; }, srand(A) { seed = val(A[0]).v >>> 0; }, time: A => { A.forEach(ev); return { t: LL, v: 42 }; }, clock: () => ({ t: LL, v: ops }), exit() { throw EXIT; }, system: skipL, getch: skipL, clrscr: skipL, fflush: skipL, setw: A => ({ t: K('manip'), v: { w: val(A[0]).v } }), setprecision: A => ({ t: K('manip'), v: { p: val(A[0]).v } }), setfill: A => ({ t: K('manip'), v: { f: String.fromCharCode(val(A[0]).v) } }),
      isdigit: isc(/\d/), isalpha: isc(/[a-z]/i), isalnum: isc(/[a-z\d]/i), isupper: isc(/[A-Z]/), islower: isc(/[a-z]/), isspace: isc(/\s/), toupper: chr(v => String.fromCharCode(v).toUpperCase().charCodeAt(0)), tolower: chr(v => String.fromCharCode(v).toLowerCase().charCodeAt(0)), to_string: A => { const R = val(A[0]); return { t: STR, v: R.t.k === 'double' || R.t.k === 'float' ? R.v.toFixed(6) : big(R.v) }; }, stoi: A => ({ t: INT, v: parseInt(conv(val(A[0]), STR), 10) || 0 }), atoi: A => ({ t: INT, v: parseInt(conv(val(A[0]), STR), 10) || 0 }),
      make_pair(A) { const a = val(A[0]), b = val(A[1]); return { t: { k: 'struct', name: 'pair', pair: 1, fields: [{ name: 'first', type: a.t }, { name: 'second', type: b.t }], methods: {}, ctors: [], stat: {} }, vals: [a, b].flatMap(x => x.vals || [x.v]) }; },
      sort(A) { const r = range(A), I = [...Array(r.n).keys()], c = A[2] && val(A[2]).v, E = i => ({ b: r.b, o: r.o + i * r.s, t: r.t }); peek++; I.sort((i, j) => c ? (truth(call(P.fns[c][0], [E(i), E(j)])) ? -1 : truth(call(P.fns[c][0], [E(j), E(i)])) ? 1 : 0) : less(r.t, r.b, r.o + i * r.s, r.b, r.o + j * r.s) ? -1 : less(r.t, r.b, r.o + j * r.s, r.b, r.o + i * r.s) ? 1 : 0); peek--; const V = I.flatMap(i => r.b.vals.slice(r.o + i * r.s, r.o + i * r.s + r.s)), G = I.flatMap(i => r.b.tags.slice(r.o + i * r.s, r.o + i * r.s + r.s)); V.forEach((v, i) => { r.b.vals[r.o + i] = v; r.b.tags[r.o + i] = G[i]; }); wAll(r); },
      reverse(A) { const r = range(A), V = [], G = []; for (let i = r.n - 1; i >= 0; i--) { V.push(...r.b.vals.slice(r.o + i * r.s, r.o + i * r.s + r.s)); G.push(...r.b.tags.slice(r.o + i * r.s, r.o + i * r.s + r.s)); } V.forEach((v, i) => { r.b.vals[r.o + i] = v; r.b.tags[r.o + i] = G[i]; }); wAll(r); },
      memset(A) { const q = val(A[0]), v = val(A[1]).v, n = val(A[2]).v; let T = q.t.to; while (T.k === 'arr') T = T.of; const c = Math.floor(n / bytes(T)) * sz(T); for (let i = 0; i < c; i++) { if (q.v.o + i >= q.v.b.vals.length) fail('memset ghi ra ngoài mảng'); q.v.b.vals[q.v.o + i] = T.k === 'char' ? v : T.k === 'ptr' ? null : v ? -1 : 0; q.v.b.tags[q.v.o + i] = ++tid; } q.v.b.dirty = 1; },
    };
    const cat = (A, add) => { const d = val(A[0]), R = val(A[1]), s = (add ? cstr(d) : '') + (typeof R.v === 'string' ? R.v : cstr(R)), { b, o } = d.v; if (o + s.length + 1 > b.vals.length) fail(`${d.tx || 'Mảng ký tự'} không đủ chỗ cho chuỗi dài ${s.length} ký tự`); for (let i = 0; i <= s.length; i++) { b.vals[o + i] = s.charCodeAt(i) || 0; b.tags[o + i] = ++tid; wd.push([b.id, o + i]); } b.dirty = 1; return d; };
    /* Viết giá trị ra chữ */
    const KEY = /^(info|data|key|val|value|x|id|name|ten|ma|so|c|ch)$/i;
    const nodeN = v => { const t = v.b.type.k === 'arr' ? v.b.type.of : v.b.type; if (t.k !== 'struct') return null; const F = lay(t).fields.filter(f => NUM.has(f.type.k) || f.type.k === 'str'), f = F.find(f => KEY.test(f.name)) || F[0], x = f && v.b.vals[v.o + f.off]; return x === undefined ? 'nút mới' : 'nút ' + fmt({ t: f.type, v: x }); };
    const fmt = (R, raw) => { if (R.b) { peek++; try { R = load(R); } catch { return '?'; } finally { peek--; } } const k = R.t.k, v = R.v; if (k === 'struct') return R.tx || R.t.name; if (v === null) return 'NULL'; if (v === undefined) return '?'; if (k === 'char') return raw ? String.fromCharCode(v) : v === 0 ? "'\\0'" : `'${String.fromCharCode(v)}'`; if (k === 'bool') return v ? 'true' : 'false'; if (k === 'lit' || k === 'str') return raw ? v : `"${v.replace(/\n/g, '\\n')}"`; if (k === 'float' || k === 'double') return g6(v, 6); if (v?.b) return v.b.dead === 'free' ? 'nút đã xóa' : nodeN(v) || (v.b.kind === 'text' ? `"${cstr(R)}"` : v.b.type.k === 'arr' ? `${v.b.name || 'mảng'}${v.o ? `[${v.o}]` : ''}` : `&${v.b.name || 'ô nhớ'}`); if (v instanceof Block) return R.tx || v.type.k; return typeof v === 'number' ? big(v) : String(v); };
    const say = (R, up) => { if (R.neg) return `!${R.neg.op ? `(${say(R.neg)})` : say(R.neg)}`; if (!R.op || !R.l) return fmt(R); const s = `${say(R.l, R)} ${R.op} ${R.r ? say(R.r, R) : '…'}`; return up?.pr != null && R.pr < up.pr ? `(${s})` : s; };
    const deep = R => !!(R.op && R.l || R.neg);
    /* Ghi lại một bước */
    function freeze(b, H) { if (H.has(b.id)) return; if (b.dirty || !b.fz) { b.fz = { id: b.id, type: b.type, kind: b.kind, name: b.name, arr: b.arr, dyn: b.dyn, con: 0, vals: b.vals.map(v => v && v.b ? { id: v.b.id, o: v.o } : v instanceof Block ? { con: v.id } : v), tags: b.tags.slice() }; b.fz.con = b.vals.some(v => v instanceof Block) ? 1 : 0; b.dirty = 0; } H.set(b.id, b.fz); if (b.fz.con) b.vals.forEach(v => v instanceof Block && freeze(v, H)); b.vals.forEach(v => { if (v && v.b && v.b.kind === 'text') freeze(v.b, H); }); }
    function shot(l, msg, x = {}) {
      const H = new Map(), fr = [], from = Math.max(0, FS.length - 40); for (const v of GL.values()) freeze(v.b, H); for (const v of statics.values()) freeze(v.b, H);
      FS.forEach((f, i) => { if (i && i < from) return; const V = []; for (const m of f.sc) for (const [n, v] of m) { if (!n) continue; if (v.b.dead !== 'out') freeze(v.b, H); V.push({ n, id: v.b.id, o: v.o, t: v.t.k === 'any' ? v.b.dyn || ANY : v.t, ref: v.ref }); } fr.push({ fn: f.fn.name, sig: f.sig, mute: f.fn.mute, c: f.c, vars: V, self: f.self && { id: f.self.b.id, o: f.self.o, t: f.self.t } }); if (f.self) freeze(f.self.b, H); });
      for (const b of heap) freeze(b, H);
      steps.push({ line: l, msg, H, fr, gl: [...GL].map(([n, v]) => ({ n, id: v.b.id, o: v.o, t: v.t })), rd, wd, out: out.length, cmp, wr, marks: { ...marks }, now: marksNow, call: F?.c ?? 0, ...x }); rd = []; wd = []; marksNow = {};
    }
    const noteOf = (l, k) => P.notes[l]?.find(q => q.on === k) || P.notes[l]?.find(q => !q.on && k !== 'f' && k !== 'e');
    const quiet = f => { peek++; try { return f(); } catch { return '?'; } finally { peek--; } };
    const pre = (l, k) => { const q = noteOf(l, k); return q?.pre.length && F && !F.fn.mute ? q.pre.map(e => quiet(() => fmt(val(e), 1))) : null; };
    function rec(l, k, msg, yes, pv) {
      if (F.fn.mute && k !== 'z' || peek) return; if (P.quiet.has(l)) return; const q = noteOf(l, k); if (q?.skip) return; if (k === 'f') { rd = []; wd = []; }
      if (steps.length >= MAX) throw STOP; for (const [m, A] of q?.marks || []) { const a = A.map(e => quiet(() => { const R = val(e); return R.v?.b ? R.v.b.id : R.v; })); (marksNow[m] ||= []).push(a); marks[m] = [...(marks[m] || []), a]; }
      const tx = L => L.map(x => typeof x === 'string' ? x : x.auto ? msg() : x.yn ? tx(x.yn[yes ? 0 : 1] || []) : x.e ? quiet(() => fmt(val(x.e), 1)).replace?.(/^nút /, '') ?? '?' : pv?.[x.pre]?.replace?.(/^nút /, '') ?? '?').join(''), t = q && q.t.some(x => typeof x !== 'string' || x.trim()) ? tx(q.t) : msg(); if (t.trim() === '-') return; shot(l, t, k === 'c' ? { yes: +yes } : k === 'z' ? { end: 1 } : {});
    }
    const told = R => { /* kể lại một câu lệnh vừa chạy */
      if (R.sw) return `Đổi chỗ ${R.sw[0].tx} = ${fmt(R.sw[2])} và ${R.sw[1].tx} = ${fmt(R.sw[3])}.`;
      if (R.as) { const { L, r, op } = R.as; if (!r) return `Gán giá trị cho **${L.tx}**.`; const v = fmt({ ...L }); return op === '=' ? (r.nw ? `Tạo ${r.t.to.k === 'struct' ? 'nút mới' : 'mảng mới'}, cho **${L.tx}** trỏ tới nó.` : (r.t.k === 'ptr' || r.t.k === 'null') && v !== 'NULL' ? `Cho **${L.tx}** trỏ tới ${v}.` : `**${L.tx} = ${deep(r) ? `${say(r)} = ` : ''}${v}**.`) : `**${L.tx} ${op} ${say(r)}**, được ${L.tx} = ${v}.`; }
      if (R.inc) return `**${R.L.tx}** ${R.inc === '++' ? 'tăng' : 'giảm'} thành ${typeof R.nv === 'number' ? fmt({ t: R.L.t, v: R.nv }) : fmt(R.L)}.`; if (R.del) return R.del.v === null ? 'Con trỏ là NULL, không có gì để xóa.' : `Giải phóng ${R.del.nm || 'vùng nhớ'}.`;
      if (R.t.k === 'istream') return `Đọc ${(R.got || []).map(L => `**${L.tx} = ${fmt(L)}**`).join(', ')}.`; return '';
    };
    const show1 = s => s.replace(/\n/g, '↵').replace(/[*`]/g, ' $& ').trim();
    /* Chạy câu lệnh. Trả về BRK, CNT hoặc { ret } khi phải thoát ra. */
    const leave = () => { for (const x of F.sc.pop().values()) if (!x.ref && x.b.kind === 'var' && ![...statics.values()].includes(x)) x.b.dead = 'out'; };
    const test = (c, l, pf = '') => { const R = val(c), y = truth(R); rec(l, 'c', () => { const s = say(R); return `${pf}Kiểm tra \`${c.src}\`${s !== c.src && !R.lit && s !== 'true' && s !== 'false' ? `: ${s}` : ''}, **${y ? 'đúng' : 'sai'}**.`; }, y); return y; };
    function exec(n) {
      if (n.line) line = n.line; if (++ops > LIM) throw STOP;
      switch (n.k) {
        case 'none': return; case 'block': { F.sc.push(new Map()); let r; for (const s of n.body) if ((r = exec(s))) break; leave(); return r; }
        case 'decl': { const pv = pre(n.line, 's'), S = []; for (const d of n.list) { const has = d.init || d.args || d.type.k === 'struct', a = steps.length, R = declare(d); if (!has || !R) continue; const L = look(d.name), t = L.t; S.push(t.k === 'arr' ? `Tạo mảng **${d.name}** gồm ${t.n} phần tử.` : t.k === 'struct' || CON.has(t.k) ? (steps.length > a ? '' : `Tạo **${d.name}**.`) : d.ref ? `**${d.name}** là tên khác của ${R.tx || 'giá trị này'}.` : R.nw ? `Tạo ${t.to.k === 'struct' ? 'nút mới' : 'mảng mới'}, cho **${d.name}** trỏ tới nó.` : t.k === 'ptr' ? (R.v === null ? `Tạo con trỏ **${d.name} = NULL**.` : `Cho **${d.name}** trỏ tới ${fmt(L)}.`) : `Tạo biến **${d.name} = ${deep(R) ? `${say(R)} = ` : ''}${fmt(L)}**.`); } if (S.filter(Boolean).length) rec(n.line, 's', () => S.join(' '), 0, pv); return; }
        case 'expr': { const pv = pre(n.line, 's'), a = out.length, st = steps.length, R = ev(n.e); if (R.noin || R.t.k === 'istream' && R.ok === false) fail('Code cần thêm dữ liệu nhập. Gõ các giá trị vào ô Dữ liệu nhập rồi chạy lại', n.line); const pr = out.slice(a); if (n.e.k === 'call' && !R.mute && steps.length > st) return; rec(n.line, 's', () => told(R) || (pr ? `${R.sig ? `Gọi **${R.sig}**. ` : ''}In ra **${show1(pr) || 'khoảng trắng'}**.` : `Chạy \`${n.e.src}\`.`), 0, pv); return; }
        case 'if': return test(n.c, n.line) ? exec(n.a) : n.b ? exec(n.b) : undefined;
        case 'while': while (test(n.c, n.line)) { const r = exec(n.a); if (r === BRK) break; if (r && r !== CNT) return r; line = n.line; if (++ops > LIM) throw STOP; } return;
        case 'do': do { const r = exec(n.a); if (r === BRK) break; if (r && r !== CNT) return r; line = n.line; } while (test(n.c, n.line)); return;
        case 'for': {
          F.sc.push(new Map()); let pf = '', r; if (n.i) { if (n.i.k === 'decl') { n.i.list.forEach(declare); pf = n.i.list.map(d => `${d.name} = ${fmt(look(d.name))}`).join(', ') + '. '; } else pf = (told(ev(n.i.e)) || '').replace(/\*\*/g, '') + ' '; }
          for (;;) { line = n.line; if (n.c ? !test(n.c, n.line, pf) : (rec(n.line, 'c', () => `${pf}Vòng lặp không có điều kiện dừng.`, 1), false)) break; r = exec(n.a); if (r === BRK) { r = null; break; } if (r && r !== CNT) break; r = null; line = n.line; if (n.s) pf = many(n.s).map(e => told(ev(e))).filter(Boolean).join(' ').replace(/\*\*/g, '') + ' '; if (++ops > LIM) throw STOP; } leave(); return r || undefined;
        }
        case 'each': {
          const X = ev(n.e); let E = []; if (X.t.k === 'list') E = X.list.map(val); else if (X.t.k === 'arr') { const s = sz(X.t.of); E = [...Array(X.t.n).keys()].map(i => ({ b: X.b, o: X.o + i * s, t: X.t.of, tx: `${X.tx}[${i}]` })); } else if (X.t.k === 'vec') { const c = load(X).v, s = sz(X.t.of); E = [...Array(c.vals.length / s).keys()].map(i => ({ b: c, o: i * s, t: X.t.of, tx: `${X.tx}[${i}]` })); } else if (X.t.k === 'str') E = [...load(X).v].map((_, i) => ({ b: X.b, o: X.o, ci: i, t: CHAR, tx: `${X.tx}[${i}]` })); else fail('for (… : …) chỉ dùng cho mảng, vector và string');
          for (const e of E) { F.sc.push(new Map()); line = n.line; const m = F.sc.at(-1); m.set(n.d.name, n.d.ref && e.b && e.ci == null ? { ...e, tx: n.d.name, ref: 1 } : tmpV(n.d, load(e))); rec(n.line, 's', () => `**${n.d.name}** nhận ${e.tx ? e.tx + ' = ' : ''}${fmt(m.get(n.d.name))}.`); const r = exec(n.a); leave(); if (r === BRK) break; if (r && r !== CNT) return r; if (++ops > LIM) throw STOP; } return;
        }
        case 'switch': { const R = val(n.c), i = n.L.findIndex(c => c.v && val(c.v).v === R.v), k = i < 0 ? n.L.findIndex(c => !c.v) : i; rec(n.line, 's', () => `\`${n.c.src}\` = ${fmt(R)}${k < 0 ? ', không có case nào khớp' : i < 0 ? ', vào default' : `, vào case ${fmt(R)}`}.`); if (k < 0) return; F.sc.push(new Map()); let r; out: for (let j = k; j < n.L.length; j++) for (const s of n.L[j].b) if ((r = exec(s))) break out; leave(); return r === BRK ? undefined : r; }
        case 'break': rec(n.line, 's', () => 'Thoát khỏi vòng lặp.'); return BRK; case 'continue': rec(n.line, 's', () => 'Bỏ qua phần còn lại, sang lượt lặp sau.'); return CNT;
        case 'ret': {
          const f = F.fn; if (!n.e) { rec(n.line, 's', () => `**${F.sig}** dừng tại đây${FS.length > 1 && !FS.at(-2).fn.mute ? `, quay về ${FS.at(-2).sig}` : ''}.`); calls[F.c].z = steps.length; F.quit = 1; return { none: 1, ret: f.rec && f.ret.k === 'void' ? { t: VOID, sig: F.sig, mute: f.mute } : undefined }; }
          const pv = pre(n.line, 's'); let R; if (n.e.k === 'list') { const b = mkB(f.ret, 'tmp', ''); fill(b, 0, f.ret); initAt(b, 0, f.ret, n.e); R = f.ret.k === 'struct' ? load({ b, o: 0, t: f.ret }) : { t: f.ret, v: b.vals[0] }; } else if (f.ret.k === 'ref') { R = ev(n.e); return { ret: R }; } else R = val(n.e);
          const X = R; if (f.ret.k === 'void') fail(`Hàm void ${f.name} không được trả về giá trị`); if (f.ret.k !== 'struct' && f.ret.k !== 'any' && !(f.ret.k === 'ptr' && f.ret.to.k === 'any')) R = { t: f.ret, v: conv(R, f.ret), tag: R.tag }; if (f.name !== 'main') { calls[F.c].ret = fmt(R); rec(n.line, 's', () => `**${F.sig}** trả về ${deep(X) ? `${say(X)} = ` : ''}**${fmt(R)}**.`, 0, pv); } return { ret: R };
        }
      }
    }
    const many = e => e.k === 'comma' ? [...many(e.l), ...many(e.r)] : [e];
    let err = null;
    try {
      P = parse(code, o.ann); if (!P.fns.main) fail('Code cần có hàm main() để app biết chạy từ đâu', 1); if (o.mute) for (const L of Object.values(P.fns)) for (const f of L) if (o.mute.test(f.name)) f.mute = 1; if (o.mute) for (const t of P.types.values()) if (t.k === 'struct') for (const L of Object.values(t.methods)) for (const f of L) if (o.mute.test(f.name)) f.mute = 1;
      F = { fn: { name: '', mute: 1, params: [] }, sc: [new Map()], sig: '', c: -1 }; for (const g of P.globs) { line = g.line; declare({ ...g, g: 1 }); } rd = []; wd = []; cmp = wr = 0; const f = P.fns.main[0], A = f.params.length ? [{ t: INT, v: 1 }, { t: NUL, v: null }].slice(0, f.params.length) : []; if (f.params.length) f.params.forEach(p => { p.type = p.type.k === 'int' ? INT : ptr(ptr(CHAR)); }); call(f, A);
    } catch (e) {
      if (e === EXIT) shot(0, 'Chương trình gọi exit nên dừng.', { end: 1 });
      else if (e === STOP) err = { stop: 1, line, msg: steps.length >= MAX ? `Đã dừng sau ${MAX} bước. Thử dữ liệu nhỏ hơn, hoặc xem vòng lặp có điểm dừng chưa.` : 'Đã dừng vì chạy quá lâu, có thể vòng lặp không bao giờ kết thúc.' };
      else if (e instanceof CErr) err = { line: e.line, msg: e.message }; else if (e instanceof RangeError) err = { line, msg: 'Đệ quy quá sâu, có thể thiếu trường hợp dừng.' }; else { err = { line, msg: 'App chưa chạy được dòng này.', bug: e }; }
      if (err && F && P && FS.length) { peek = 0; try { shot(err.line, err.msg, { err: 1 }); } catch { } }
    }
    return { steps, calls, out, err, src: P?.src, P, tc: new Map(all.map(b => [b.id, b.tc])) };
  }
  /* Code mẫu bỏ chú thích riêng của app. */
  const strip = s => s.replace(/[ \t]*\/\/[!~-].*$/gm, '');
  return { run, strip, parse };
})();
