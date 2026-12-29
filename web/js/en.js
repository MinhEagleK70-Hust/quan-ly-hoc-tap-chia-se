/* Nút Tiếng Anh ở trang Luyện tập, cho các môn của Tiến Minh và Thùy Dung (trừ Triết). Tiếng Việt là bản gốc, tiếng Anh nằm riêng ở study/en-*.js.
   Nội dung môn: mỗi chuỗi được tách thành từng dòng, công thức và đoạn mã thay bằng §1, §2..., rồi tra bản dịch theo mã băm của dòng (enKey). Sửa công thức không phải dịch lại, sửa chữ thì mã đổi và dòng đó hiện tiếng Việt cho tới khi dịch lại.
   Chữ của giao diện và chữ trong hình: tra theo chữ hiện trên trang, số thay bằng §, trong study/en-chung.js.
   Tìm chữ chưa dịch: mở F12, gõ enMiss('BDCHVL'), được danh sách [mã, câu tiếng Việt]. */
const EN = { h: {}, u: {}, re: [], on: 0, log: null, raw: new Map(), back: new Map(), fwd: new Map() }, ENKEY = 'e16-lang', ENOFF = ['SSH1111'];
const VNRE = /[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
STUDY.en = o => Object.assign(EN.h, o); STUDY.enUi = (o, re = []) => { Object.assign(EN.u, o); EN.re.push(...re); };
const enKey = s => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(36); };
const enHas = id => !!STUDY.c[id] && ['tm', 'bd'].includes(whoOf(id)) && !ENOFF.includes(id), enIds = () => Object.keys(STUDY.c).filter(enHas);

/* ===== Dịch một chuỗi. get(dòng) trả về bản dịch hoặc undefined ===== */
const enGet = u => EN.h[enKey(u)];
function enLine(l, get) {
  const m = /^(\s*(?:[-*+]\s+|\d+[.)]\s+|#{1,6}\s+|>\s?)?)([\s\S]*?)(\s*)$/.exec(l); if (!/[a-zà-ỹđ]/i.test(m[2].replace(/§\d+/g, ''))) return l; const t = get(m[2]); return t == null ? /^-?\d+,\d+(\s*[^\d,;]{0,12})?$/.test(m[2]) ? l.replace(',', '.') : l : m[1] + t + m[3];
}
/* Thay các mẩu khớp re bằng §1, §2... theo từng dòng, dịch dòng, rồi trả mẩu về chỗ cũ (đã qua f). */
function enTpl(s, re, f, get) {
  const P = []; return s.replace(re, x => `\u0001${P.push(x) - 1}\u0002`).split('\n').map(l => {
    const L = []; l = l.replace(/\u0001(\d+)\u0002/g, (_, n) => `§${L.push(f(P[n]))}`); return enLine(l, get).replace(/§(\d+)/g, (_, n) => L[n - 1] ?? '');
  }).join('\n');
}
const enMath = (s, get) => s.replace(/(\d)\{,\}(\d)/g, '$1.$2').replace(/(\\text\{)(\s*)([^{}]*?)(\s*)\}/g, (h, a, b, x, c) => { const t = /[a-zà-ỹđ]/i.test(x) ? get(x) : null; return t == null ? h : a + b + t + c + '}'; });
/* Trong mã nguồn chỉ dịch chú thích và chữ trong ngoặc kép. */
const enSay = (x, get) => enTpl(x, /\{[^{}]*\}|@\w+\([^)]*\)/g, y => y, get);
const enCode = (s, get) => s.split('\n').map(l => {
  const m = /^(.*?)(\/\/[!~-]?|--|\/\*)(\s*)(.*?)(\s*(?:\*\/)?\s*)$/.exec(l); if (m && !/^.*https?:$/.test(m[1]) && /[a-zà-ỹđ]/i.test(m[4])) return enCode1(m[1], get) + m[2] + m[3] + enSay(m[4], get) + m[5]; return enCode1(l, get);
}).join('\n');
const enCode1 = (l, get) => !VNRE.test(l) ? l : /["']/.test(l) ? l.replace(/(["'])([^"']*)\1/g, (h, q, x) => VNRE.test(x) ? q + (get(x) ?? x) + q : h) : enLine(l, get);
const ENPART = /```[\s\S]*?```|\$\$[^$]+\$\$|\$(?!\s)[^$]*?[^\s$]\$|`[^`\n]+`|\{\{fig:\w+\}\}/g;
function enStr(s, k, get = enGet) {
  if (k === 'code' || k === 'c' || /\/\/[!~]/.test(s)) return enCode(s, get); if (!s.includes('$') && /\\[a-zA-Z]{2,}/.test(s)) return enMath(s, get);
  return enTpl(s, ENPART, p => p[0] === '$' ? enMath(p, get) : p[0] === '`' ? enCode(p, get) : p, get);
}

/* ===== Đổi nội dung môn tại chỗ, nhớ bản gốc để đổi lại ===== */
const ENSKIP = { PH1026: ['papers', 'ans', 'det', 'dfig'] }, enFigs = id => { const s = new Set(); (JSON.stringify(STUDY.c[id]).match(/\{\{fig:\w+\}\}|"[fg]":"\w+"/g) || []).forEach(x => s.add(x.replace(/\{\{fig:|\}\}|"[fg]":"|"/g, ''))); for (const L of Object.values(STUDY.c[id].les || {})) (L.p || []).forEach(p => p.f && [].concat(p.f).forEach(f => s.add(f))); return [...s].filter(k => STUDY.fig?.[k]); };
function enWalk(o, f, seen = new Set()) { if (!o || typeof o !== 'object' || seen.has(o)) return; seen.add(o); for (const k of Object.keys(o)) { if (k === 'id' || k === 'files') continue; const v = o[k]; if (typeof v === 'string') f(o, k, v); else enWalk(v, f, seen); } }
function enEach(id, f) { const C = STUDY.c[id], skip = ENSKIP[id] || [], seen = new Set(); f(C, 'name', C.name); for (const k of Object.keys(C)) if (typeof C[k] === 'object' && !skip.includes(k)) enWalk(k === 'files' ? null : C[k], f, seen); for (const k of enFigs(id)) enWalk({ a: STUDY.fig[k] }, f, seen); }
function enSet(on) {
  on = +!!on; if (EN.on === on) return; EN.on = on;
  if (!EN.log) { EN.log = []; for (const id of enIds()) enEach(id, (o, k, v) => { const t = enStr(v, k); if (t !== v) { EN.log.push([o, k, v, t]); if (!EN.raw.has(o)) EN.raw.set(o, {}); EN.raw.get(o)[k] = v; EN.back.set(t, v); EN.fwd.set(v, t); } }); }
  for (const [o, k, v, t] of EN.log) o[k] = on ? t : v;
}
/* Chữ gốc tiếng Việt, cho chỗ mã phải dò theo chữ. */
const enRaw = (o, k) => EN.on ? EN.raw.get(o)?.[k] ?? o[k] : o[k];
/* Tên bài đang làm được chép sẵn ra ngoài, đổi nó sang thứ tiếng đang xem. */
const enNow = s => EN.on ? EN.fwd.get(s) ?? s : EN.back.get(s) ?? s;
/* Bản sao có dịch của một đối tượng vừa tạo ra (cách vẽ bài mô phỏng). */
const enObj = o => { if (!EN.on) return o; const f = (v, k) => typeof v === 'string' ? enStr(v, k) : Array.isArray(v) ? v.map(x => f(x)) : v && typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, f(x, k)])) : v; return f(o); };
/* Mọi dòng của một môn chưa có bản dịch: [mã, câu]. all: kể cả dòng đã dịch. */
function enMiss(id, all) { const was = EN.on, M = new Map(); enSet(0); enEach(id, (o, k, v) => { if (id === 'ET2060E' && o.t && Array.isArray(STUDY.c[id].qs) && (o.k != null || o.q) && STUDY.c[id].qs.includes(o)) return; enStr(v, k, u => { const h = enKey(u); if (all || EN.h[h] == null && VNRE.test(u)) M.set(h, u); }); }); enSet(was); return [...M]; }

/* ===== Chữ trên trang: giao diện, hình vẽ, lời kể của bài mô phỏng ===== */
const ENNUM = /\d+(?:[.,:]\d+)*/g, enDec = x => x.replace(/^([-−+]?\d+),(\d+)$/, '$1.$2');
/* Mẫu [câu Việt, câu Anh] trong en-chung.js: § là một con số, {} là một đoạn bất kỳ, đoạn đó được dịch tiếp. */
const enRe = p => p.re || (p.re = new RegExp('^' + p[0].replace(/[\\^$.*+?()[\]|]/g, '\\$&').replace(/\{\}/g, '((?:(?![.?!]\\s).)+?)').replace(/§/g, `(${ENNUM.source})`) + '$'));
const enKnow = s => VNRE.test(s) || EN.u[s] != null || /, trang \d/.test(s) || EN.u[s.replace(ENNUM, '§').replace(/^[.,:;]\s+|[.,:]$/g, '')] != null;
function enUi1(s) {
  if (EN.u[s] != null) return EN.u[s]; const N = [], k = s.replace(ENNUM, x => { N.push(enDec(x)); return '§'; }), t = EN.u[k]; if (t != null) { let i = 0; return t.replace(/§/g, () => N[i++] ?? ''); }
  const c = enStr(s); if (c !== s) return c;
  const m = /^([.,:;]\s+|\()?([\s\S]*?)([.,:)])?$/.exec(s); if ((m[1] || m[3]) && m[2]) { const r = enUi1(m[2]); if (r != null) return (m[1] || '') + r + (m[3] || ''); }
  for (const p of EN.re) { const m = enRe(p).exec(s); if (!m) continue; const A = [], B = []; (p[0].match(/\{\}|§/g) || []).forEach((x, i) => (x === '§' ? B : A).push(m[i + 1])); return p[1].replace(/\{\}|§/g, x => x === '§' ? enDec(B.shift()) : enText(A.shift())); }
}
function enText(s) {
  if (!enKnow(s)) return /^\s*[-−]?\d+,\d+(\s*[^\d,;]{0,12})?$/.test(s) ? s.replace(',', '.') : s; const t = enUi1(s); if (t != null) return t;
  for (const re of [/(?<=[.?!])\s+/, /(; )/, /(: )/, /(, )/, /( \/ |\. )/]) { const P = s.split(re); if (P.length > 1) { const Q = P.map(p => enKnow(p) ? enText(p) : p); if (Q.some((q, i) => q !== P[i])) return Q.join(re.source[1] === '?' ? ' ' : ''); } }
  return s;
}
const enNode = n => { const v = n.nodeValue, m = /^(\s*)([\s\S]*?)(\s*)$/.exec(v); if (!m[2] || !n.parentElement || n.parentElement.closest('script,style,textarea,.simcd,[data-vi]')) return; const t = n.parentElement.closest('svg') && EN.u['svg:' + m[2]] || enText(m[2]); if (t !== m[2]) n.nodeValue = m[1] + t + m[3]; };
function enDom(r) {
  if (r.nodeType === 3) return enNode(r); if (r.nodeType !== 1) return; const w = document.createTreeWalker(r, NodeFilter.SHOW_TEXT); while (w.nextNode()) enNode(w.currentNode);
  for (const e of [r, ...r.querySelectorAll('[aria-label],[title],[placeholder]')]) for (const a of ['aria-label', 'title', 'placeholder']) { const v = e.getAttribute(a), t = v && enText(v); if (t && t !== v) e.setAttribute(a, t); }
}
const enBox = () => [$('#main'), $('#dlg'), $('#toast'), document.querySelector('header [role=tablist]')].filter(Boolean);
const enMo = new MutationObserver(L => { for (const m of L) m.type === 'characterData' ? enNode(m.target) : m.type === 'attributes' ? 0 : m.addedNodes.forEach(enDom); });

/* ===== Nối vào trang ===== */
const enPref = () => { try { return localStorage.getItem(ENKEY) === 'en'; } catch { return false; } };
/* Đang làm đề Vật lý: mặc định tiếng Anh như đề thật, nút chỉ đổi riêng đề này. */
const enTest = () => { const [v, c, x] = location.hash.slice(1).split('/'); return v === 'practice' && x === 'papers' && !!PX && PX.c === c && !PX.ph && !PX.w; };
/* Trang đang mở có nút Tiếng Anh không. */
const enPage = () => { const [v, c] = location.hash.slice(1).split('/'); return v === 'practice' && (enHas(c) || c === 'tm' || c === 'bd'); };
/* Gọi trước khi vẽ trang. */
const enPre = () => { enMo.disconnect(); lEn = enTest() ? PX.en ?? true : enPref(); enSet(lEn && enPage()); };
/* Gọi sau khi vẽ trang: đặt nút ở góc, dịch chữ giao diện, rồi theo dõi chữ mới hiện ra. */
function enPost() {
  document.documentElement.lang = EN.on ? 'en' : 'vi'; if (!enPage()) return;
  const h = $('#main header.ph'); if (h) { let d = [...h.children].filter(x => x.tagName === 'DIV').at(-1); if (!d) h.append(d = document.createElement('div')); if (!$('.lenb', d)) d.insertAdjacentHTML('afterbegin', btn('len', lEn ? 'Tiếng Việt' : 'Tiếng Anh', 'pill thin lenb', '', 'data-vi="1"')); h.classList.add('hasen'); }
  if (EN.on) { for (const b of enBox()) { enDom(b); enMo.observe(b, { childList: true, subtree: true, characterData: true }); } }
}
/* Bấm nút: vẽ lại trang bằng thứ tiếng kia, giữ chỗ đang đọc, mục đang mở và chữ đang gõ. */
function enFlip(b) {
  const main = $('#main'), all = () => $$('p,li,h1,h2,h3,h4,figure,tr,pre,.eq,summary,button', main), box = e => { let s = e?.parentElement; while (s && s !== document.body && !(s.scrollHeight > s.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(s).overflowY))) s = s.parentElement; return s && s !== document.body ? s : null; };
  const L = all(), at = $$('.lenb').indexOf(b), mid = innerHeight * .3; let i = b && box(b) ? L.indexOf(b) : L.findIndex(e => { const r = e.getBoundingClientRect(); return e.offsetParent && box(e) && r.height && r.bottom > mid; }), y = L[i]?.getBoundingClientRect().top;
  const op = $$('details', main).map(d => d.open), vals = $$('input,textarea,select', main).map(e => e.type === 'checkbox' || e.type === 'radio' ? e.checked : e.value);
  if (enTest()) { PX.en = !lEn; keepPx(); } else try { localStorage.setItem(ENKEY, lEn ? 'vi' : 'en'); } catch { }
  keep(); $$('details', main).forEach((d, k) => { if (op[k] != null) d.open = op[k]; }); $$('input,textarea,select', main).forEach((e, k) => { if (vals[k] == null || e.type === 'range') return; if (typeof vals[k] === 'boolean') e.checked = vals[k]; else if (e.value !== vals[k]) e.value = vals[k]; });
  $$('.lenb')[Math.max(at, 0)]?.focus({ preventScroll: true }); const fix = () => { const e = all()[i], s = e && box(e); if (s) s.scrollTop += e.getBoundingClientRect().top - y; }; fix(); requestAnimationFrame(fix);
}
