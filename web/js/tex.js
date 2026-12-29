/* ===== 2. Công thức: LaTeX -> MathML =====
   Trình duyệt tự vẽ MathML nên app không cần thư viện hay mạng. */
const TeX = (() => {
  const SYM = { alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ϵ', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ', vartheta: 'ϑ', iota: 'ι', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', rho: 'ρ', sigma: 'σ', tau: 'τ', upsilon: 'υ', phi: 'ϕ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω', Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω', infty: '∞', partial: '∂', nabla: '∇', ell: 'ℓ', hbar: 'ℏ', Re: 'ℜ', Im: 'ℑ', emptyset: '∅', varnothing: '∅', forall: '∀', exists: '∃', degree: '°', circ: '∘', dots: '…', ldots: '…', cdots: '⋯', vdots: '⋮', ddots: '⋱', angle: '∠', prime: '′', top: '⊤', bot: '⊥', checkmark: '✓' };
  const OP = { times: '×', cdot: '⋅', div: '÷', pm: '±', mp: '∓', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', approx: '≈', equiv: '≡', sim: '∼', simeq: '≃', propto: '∝', in: '∈', notin: '∉', ni: '∋', subset: '⊂', subseteq: '⊆', supset: '⊃', supseteq: '⊇', cup: '∪', cap: '∩', setminus: '∖', to: '→', rightarrow: '→', leftarrow: '←', Rightarrow: '⇒', Leftarrow: '⇐', implies: '⟹', iff: '⟺', Leftrightarrow: '⇔', leftrightarrow: '↔', longrightarrow: '⟶', mapsto: '↦', uparrow: '↑', downarrow: '↓', oplus: '⊕', ominus: '⊖', otimes: '⊗', odot: '⊙', ast: '∗', star: '⋆', wedge: '∧', land: '∧', vee: '∨', lor: '∨', neg: '¬', lnot: '¬', mid: '∣', parallel: '∥', perp: '⟂', ll: '≪', gg: '≫', bullet: '•', langle: '⟨', rangle: '⟩', lfloor: '⌊', rfloor: '⌋', lceil: '⌈', rceil: '⌉', lVert: '‖', rVert: '‖', Vert: '‖', vert: '|', colon: ':', gtrsim: '≳', lesssim: '≲', triangle: '△', square: '□' };
  const BIG = { sum: '∑', prod: '∏', bigcup: '⋃', bigcap: '⋂', bigoplus: '⨁' };
  const INT = { int: '∫', iint: '∬', iiint: '∭', oint: '∮' };
  const LIMF = ['lim', 'max', 'min', 'sup', 'inf', 'argmax', 'argmin'];
  const FN = ['sin', 'cos', 'tan', 'cot', 'sec', 'csc', 'arcsin', 'arccos', 'arctan', 'sinh', 'cosh', 'tanh', 'log', 'ln', 'lg', 'exp', 'det', 'dim', 'rank', 'ker', 'deg', 'gcd', 'arg', 'Pr'];
  const ACC = { hat: '^', widehat: '^', bar: '‾', overline: '‾', vec: '→', tilde: '~', widetilde: '~', dot: '˙', ddot: '¨' };
  const SP = { ',': .17, ':': .22, ';': .28, ' ': .3, '!': -.17, quad: 1, qquad: 2 };
  const DEL = { '\\{': '{', '\\}': '}', '\\|': '‖', '.': '' };
  const BBX = { C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' };
  const CALX = { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ' };
  const map = (s, up, lo, ex = {}) => [...s].map(c => ex[c] || (/[A-Z]/.test(c) ? String.fromCodePoint(up + c.charCodeAt(0) - 65) : lo && /[a-z]/.test(c) ? String.fromCodePoint(lo + c.charCodeAt(0) - 97) : c)).join('');
  const unknown = new Set();

  function render(src, display) {
    let i = 0, lim = false, fn = false, wasFn = false;
    const ws = () => { while (i < src.length && /\s/.test(src[i])) i++; };
    const cmdAt = () => { const m = /^\\([a-zA-Z]+|[^])/.exec(src.slice(i)); return m ? m[1] : ''; };
    const mo = (t, a = '') => `<mo${a}>${esc(t)}</mo>`;
    function raw() { // đọc nguyên văn {...}
      ws(); if (src[i] !== '{') return src[i++] || '';
      let d = 0; const s = i + 1;
      while (i < src.length) { if (src[i] === '{') d++; else if (src[i] === '}') { d--; if (!d) { i++; break; } } i++; }
      return src.slice(s, i - 1);
    }
    function arg() { ws(); if (src[i] === '{') { i++; const r = row('}'); i++; return r; } if (/\d/.test(src[i] || '')) return `<mn>${src[i++]}</mn>`; return atom(); } // \frac14 là 1/4, giống LaTeX
    function delim() { ws(); let t; if (src[i] === '\\') { const c = cmdAt(); i += c.length + 1; t = DEL['\\' + c] ?? OP[c] ?? c; } else { t = src[i++]; t = DEL[t] ?? t; } return t; }
    function row(stop) {
      const out = [];
      while (i < src.length) {
        ws(); if (i >= src.length) break;
        const c = src[i], k = c === '\\' ? cmdAt() : '';
        if (c === '}' && stop === '}') break;
        if (c === ']' && stop === ']') break;
        if (stop === 'cell' && (c === '&' || k === '\\' || k === 'end')) break;
        if (stop === 'right' && k === 'right') break;
        if (c === '}') { i++; continue; }
        const e = scripted(); if (wasFn && /<\/(mi|mn|msub|msup|msubsup|mfrac|msqrt)>$/.test(out.at(-1) || '')) out.push('<mspace width=".17em"></mspace>');
        out.push(e);
      }
      return `<mrow>${out.join('')}</mrow>`;
    }
    function scripted() {
      let b = atom(); const L = lim, F = fn; let sub, sup, pr = '';
      for (; ;) {
        ws();
        if (src[i] === '_') { i++; sub = arg(); }
        else if (src[i] === '^') { i++; sup = arg(); }
        else if (src[i] === "'") { i++; pr += '′'; }
        else break;
      }
      if (pr) sup = `<mrow>${mo(pr)}${sup || ''}</mrow>`;
      const u = L && display;
      if (sub && sup) b = u ? `<munderover>${b}${sub}${sup}</munderover>` : `<msubsup>${b}${sub}${sup}</msubsup>`;
      else if (sub) b = u ? `<munder>${b}${sub}</munder>` : `<msub>${b}${sub}</msub>`;
      else if (sup) b = u ? `<mover>${b}${sup}</mover>` : `<msup>${b}${sup}</msup>`;
      lim = fn = false; wasFn = F;
      return b + (F && src[i] !== '(' ? '<mspace width=".17em"></mspace>' : '');
    }
    function table(env) {
      if (env === 'array') raw();
      const rows = [[]];
      for (; ;) {
        rows.at(-1).push(row('cell'));
        if (src[i] === '&') { i++; continue; }
        const k = cmdAt();
        if (k === '\\') { i += 2; rows.push([]); continue; }
        if (k === 'end') { i += 4; raw(); }
        break;
      }
      if (rows.at(-1).join('') === '<mrow></mrow>') rows.pop();
      const al = /align/.test(env), body = rows.map(r => `<mtr>${r.map((c, j) => `<mtd style="text-align:${al ? (j % 2 ? 'left' : 'right') : env === 'cases' ? 'left' : 'center'}${al ? ';padding-inline:.1em' : ''}">${al ? `<mstyle displaystyle="true">${c}</mstyle>` : c}</mtd>`).join('')}</mtr>`).join('');
      const [l, r] = { pmatrix: '()', bmatrix: '[]', vmatrix: '||', cases: '{ ' }[env] || '  ';
      const f = c => c && c !== ' ' ? mo(c, ' fence="true" stretchy="true"') : '';
      return `<mrow>${f(l)}<mtable>${body}</mtable>${f(r)}</mrow>`;
    }
    function atom() {
      ws(); lim = fn = false;
      if (i >= src.length) return '<mrow></mrow>';
      const c = src[i];
      if (c === '{') { i++; const r = row('}'); i++; return r; }
      const n = /^\d+(?:(?:\.|\{,\})\d+)?/.exec(src.slice(i));
      if (n) { i += n[0].length; return `<mn>${n[0].replace('{,}', ',')}</mn>`; }
      if (c !== '\\') {
        const ch = String.fromCodePoint(src.codePointAt(i)); i += ch.length;
        if (/\p{L}/u.test(ch)) return `<mi>${ch}</mi>`;
        if (ch === '~') return '<mspace width=".3em"></mspace>';
        return mo({ '-': '−', '*': '∗' }[ch] || ch, ch === '|' ? ' stretchy="false" lspace="0" rspace="0"' : /[()[\]]/.test(ch) ? ' stretchy="false"' : '');
      }
      const k = cmdAt(); i += k.length + 1;
      if (k in SP) return `<mspace width="${SP[k]}em"></mspace>`;
      if (/^[{}%&#$_|]$/.test(k)) return mo(k === '|' ? '‖' : k, ' stretchy="false"');
      if (k in SYM) return `<mi>${SYM[k]}</mi>`;
      if (k in OP) return mo(OP[k], ' stretchy="false"');
      if (k in BIG) { lim = true; return mo(BIG[k], display ? ' largeop="true"' : ''); }
      if (k in INT) return mo(INT[k], display ? ' largeop="true"' : '');
      if (LIMF.includes(k)) { lim = fn = true; return `<mi>${k}</mi>`; }
      if (FN.includes(k)) { fn = true; return `<mi>${k}</mi>`; }
      if (k in ACC) { const a = arg(); return `<mover accent="true">${a}${mo(ACC[k], ` stretchy="${/over|wide|bar/.test(k)}"`)}</mover>`; }
      switch (k) {
        case 'frac': case 'dfrac': case 'tfrac': { const a = arg(), b = arg(); const f = `<mfrac>${a}${b}</mfrac>`; return k === 'dfrac' ? `<mstyle displaystyle="true">${f}</mstyle>` : f; }
        case 'binom': { const a = arg(), b = arg(); return `<mrow>${mo('(')}<mfrac linethickness="0">${a}${b}</mfrac>${mo(')')}</mrow>`; }
        case 'sqrt': { ws(); if (src[i] === '[') { i++; const d = row(']'); i++; const a = arg(); return `<mroot>${a}${d}</mroot>`; } return `<msqrt>${arg()}</msqrt>`; }
        case 'text': case 'textrm': case 'mbox': return `<mtext>${esc(raw()).replace(/ /g, '\u00a0')}</mtext>`;
        case 'textbf': return `<mtext style="font-weight:700">${esc(raw())}</mtext>`;
        case 'mathrm': return `<mi mathvariant="normal">${esc(raw())}</mi>`;
        case 'operatorname': fn = true; return `<mi mathvariant="normal">${esc(raw())}</mi>`;
        case 'mathbf': case 'boldsymbol': case 'bm': { const t = raw(); if (t[0] === '\\') return `<mrow style="font-weight:700">${render.inner(t)}</mrow>`; return `<mi>${esc(map(t, 0x1D400, 0x1D41A))}</mi>`; }
        case 'mathbb': return `<mi>${esc(map(raw(), 0x1D538, 0, BBX))}</mi>`;
        case 'mathcal': return `<mi>${esc(map(raw(), 0x1D49C, 0, CALX))}</mi>`;
        case 'underline': return `<mrow style="border-bottom:1.5px solid;padding-bottom:.06em">${arg()}</mrow>`;
        case 'underbrace': return `<munder>${arg()}${mo('⏟', ' stretchy="true"')}</munder>`;
        case 'overbrace': return `<mover>${arg()}${mo('⏞', ' stretchy="true"')}</mover>`;
        case 'boxed': return `<mrow style="border:1px solid;padding:.25em .4em">${arg()}</mrow>`;
        case 'pmod': return `<mrow><mspace width="1em"></mspace>${mo('(')}<mi>mod</mi><mspace width=".3em"></mspace>${arg()}${mo(')')}</mrow>`;
        case 'left': { const l = delim(), b = row('right'); let r = ''; if (cmdAt() === 'right') { i += 6; r = delim(); } const f = d => d ? mo(d, ' fence="true" stretchy="true"') : ''; return `<mrow>${f(l)}${b}${f(r)}</mrow>`; }
        case 'begin': return table(raw().replace('*', ''));
        case 'displaystyle': case 'limits': case 'nolimits': case 'big': case 'Big': case 'bigg': return '';
        case 'not': return mo('̸');
        case '\\': return '<mspace linebreak="newline"></mspace>';
      }
      unknown.add(k); return `<mtext style="color:#c8102e">\\${esc(k)}</mtext>`;
    }
    return row('');
  }
  render.inner = t => render(t, false);
  return { unknown, html: (s, d) => `<math${d ? ' display="block"' : ''}>${render(s.trim(), d)}</math>` };
})();
