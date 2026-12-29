/* Kho notebook: PDF, chữ từng trang và nội dung đã tạo đều nằm trong IndexedDB của trình duyệt. */
const PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/';
let dbp; const db = () => dbp ||= new Promise((ok, no) => { const q = indexedDB.open('e16-notebooks', 1); q.onupgradeneeded = () => ['nb', 'pdf', 'txt'].forEach(s => q.result.createObjectStore(s, { keyPath: 'id' })); q.onsuccess = () => ok(q.result); q.onerror = () => { dbp = null; no(q.error); }; });
const tx = async (store, mode, f) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction(store, mode), r = f(t.objectStore(store)); t.oncomplete = () => ok(r?.result); t.onerror = t.onabort = () => no(t.error); }); };
const dbAll = s => tx(s, 'readonly', o => o.getAll()), dbGet = (s, k) => tx(s, 'readonly', o => o.get(k)), dbPut = (s, v) => tx(s, 'readwrite', o => o.put(v)), dbDel = (s, k) => tx(s, 'readwrite', o => o.delete(k));

let NB = [], nbReady = false; const textOf = new Map(), pdfOf = new Map();
const nbGet = id => NB.find(n => n.id === id);
const nbSave = n => { n.at = Date.now(); return dbPut('nb', n).catch(e => toast(e?.name === 'QuotaExceededError' ? 'Ổ đĩa hoặc trình duyệt đã hết chỗ lưu.' : 'Chưa lưu được notebook vào trình duyệt.')); };
async function pagesOf(id) { if (!textOf.has(id)) textOf.set(id, (await dbGet('txt', id))?.pages || []); return textOf.get(id); }

/* Tự tạo luồng đọc PDF qua blob, vì khi mở thẳng từ ổ đĩa trình duyệt không cho tạo luồng từ địa chỉ khác.
   Không tạo được thì pdf.js tự đọc ở luồng chính, chậm hơn nhưng vẫn chạy. */
const pdfWorker = () => new Promise(ok => {
  let w; const end = v => { clearTimeout(t); if (w) w.onmessage = w.onerror = null; if (!v) w?.terminate(); ok(v); }, t = setTimeout(() => end(null), 10000);
  try { w = new Worker(URL.createObjectURL(new Blob([`import('${PDFJS}build/pdf.worker.min.mjs').then(() => postMessage('e16'), () => postMessage('loi'))`], { type: 'text/javascript' }))); w.onmessage = e => { if (e.data === 'e16') end(w); else if (e.data === 'loi') end(null); }; w.onerror = () => end(null); } catch { end(null); }
});
let pdfp; const pdfLib = () => pdfp ||= import(PDFJS + 'build/pdf.min.mjs').then(async m => { m.GlobalWorkerOptions.workerSrc = PDFJS + 'build/pdf.worker.min.mjs'; const w = await pdfWorker(); if (w) m.GlobalWorkerOptions.workerPort = w; return m; }).catch(() => { pdfp = null; throw new Error('Cần mạng để tải bộ đọc PDF. Kiểm tra mạng rồi thử lại.'); });
async function openPdf(id, data) {
  if (pdfOf.has(id)) return pdfOf.get(id);
  const lib = await pdfLib(); data ||= await (await dbGet('pdf', id))?.blob.arrayBuffer(); if (!data) throw new Error('Không thấy tệp PDF này trong trình duyệt.');
  const task = lib.getDocument({ data, cMapUrl: PDFJS + 'cmaps/', cMapPacked: true, standardFontDataUrl: PDFJS + 'standard_fonts/', wasmUrl: PDFJS + 'wasm/', iccUrl: PDFJS + 'iccs/', enableXfa: false });
  let doc; try { doc = await task.promise; } catch (e) { throw new Error(e.name === 'PasswordException' ? 'PDF này có mật khẩu. Hãy bỏ mật khẩu rồi tải lại.' : 'Không đọc được tệp này. Tệp có thể bị hỏng.'); }
  if (pdfOf.size > 2) { const [k, v] = pdfOf.entries().next().value; pdfOf.delete(k); v.loadingTask?.destroy(); }
  pdfOf.set(id, doc); return doc;
}
/* Thêm PDF: kiểm tra, đọc chữ từng trang, rồi mới lưu. */
async function addPdf(n, file, onStep) {
  const data = await file.arrayBuffer(); if (!/%PDF-/.test(new TextDecoder('latin1').decode(data.slice(0, 1024)))) throw new Error('Đây không phải tệp PDF.');
  const id = uid() + uid(), doc = await openPdf(id, data.slice(0)), pages = [];
  for (let i = 1; i <= doc.numPages; i++) {
    const p = await doc.getPage(i), c = await p.getTextContent(); let s = '';
    for (const x of c.items) if ('str' in x) s += x.str + (x.hasEOL ? '\n' : '');
    pages.push(s.normalize('NFC').replace(/[ \t\u00a0]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{3,}/g, '\n\n').trim()); p.cleanup(); if (i % 5 === 0 || i === doc.numPages) onStep?.(i, doc.numPages);
  }
  const d = { id, name: file.name.replace(/\.pdf$/i, '').slice(0, 120), pages: doc.numPages, size: file.size, on: true, blank: pages.filter(s => s.length < 25).length };
  await dbPut('pdf', { id, blob: new Blob([data], { type: 'application/pdf' }) }); await dbPut('txt', { id, pages }); textOf.set(id, pages);
  n.docs.push(d); await nbSave(n); navigator.storage?.persist?.(); return d;
}
async function dropDoc(n, id) { n.docs = n.docs.filter(d => d.id !== id); await nbSave(n); await dbDel('pdf', id); await dbDel('txt', id); textOf.delete(id); pdfOf.get(id)?.loadingTask?.destroy(); pdfOf.delete(id); }
async function dropNb(n) { for (const d of [...n.docs]) await dropDoc(n, d.id); await dbDel('nb', n.id); NB = NB.filter(x => x !== n); }

/* intent 'print' không chờ khung hình của màn hình, nên vẫn vẽ được khi thẻ trình duyệt đang ẩn. */
async function draw(id, page, canvas, width) {
  const doc = await openPdf(id), p = await doc.getPage(page), v = p.getViewport({ scale: width / p.getViewport({ scale: 1 }).width });
  canvas.width = v.width; canvas.height = v.height; await p.render({ canvas, viewport: v, intent: 'print' }).promise; return canvas;
}
async function pageImage(id, page, width = 1100) { const c = await draw(id, page, document.createElement('canvas'), width); return { type: 'image', mime_type: 'image/jpeg', data: c.toDataURL('image/jpeg', .82).split(',')[1] }; }

/* Tìm trang liên quan bằng BM25 trên chữ đã bỏ dấu, có tính cả cặp từ liền nhau. */
const STOP = new Set('la va cua co cho cac nhung mot trong duoc voi nay khi thi tu den ve o gi nao the nhu hay hoac toi ban hoi hay giai thich tai lieu trang bai the is of and to in a an for what how'.split(' '));
const words = s => { const a = fold(s).match(/[a-z0-9]+/g) || [], o = []; a.forEach((w, i) => { if (!STOP.has(w) && (w.length > 1 || /\d/.test(w))) o.push(w); if (a[i + 1] && !(STOP.has(w) && STOP.has(a[i + 1]))) o.push(w + '_' + a[i + 1]); }); return o; };
const idx = new Map();
async function rank(docs, query) {
  const all = []; for (const d of docs) { const P = await pagesOf(d.id); if (idx.get(d.id)?.src !== P) idx.set(d.id, { src: P, tf: P.map(s => { const m = new Map(), w = words(s); w.forEach(x => m.set(x, (m.get(x) || 0) + 1)); return { m, n: w.length }; }) }); idx.get(d.id).tf.forEach((t, i) => all.push({ d: d.id, p: i + 1, ...t })); }
  const q = [...new Set(words(query))], avg = all.reduce((s, x) => s + x.n, 0) / (all.length || 1) || 1, df = Object.fromEntries(q.map(w => [w, all.filter(x => x.m.has(w)).length]));
  return all.map(x => ({ d: x.d, p: x.p, s: q.reduce((s, w) => { const f = x.m.get(w); return f ? s + (w.includes('_') ? 1.6 : 1) * Math.log(1 + (all.length - df[w] + .5) / (df[w] + .5)) * f * 2.2 / (f + 1.2 * (.25 + .75 * x.n / avg)) : s; }, 0) })).sort((a, b) => b.s - a.s);
}
/* Chọn trang gửi cho Gemini: vừa sức thì gửi cả tài liệu, dài quá thì chỉ gửi trang liên quan và trang kề. */
async function pick(docs, query, full = 120000, part = 70000) {
  const all = []; for (const d of docs) (await pagesOf(d.id)).forEach((s, i) => all.push({ d: d.id, p: i + 1, n: s.length }));
  const R = await rank(docs, query), top = R.filter(x => x.s > 0).slice(0, 5);
  if (all.reduce((s, x) => s + x.n, 0) <= full) return { list: all, whole: true, top };
  const size = new Map(all.map(x => [x.d + x.p, x.n])), take = new Set(); let left = part;
  const put = (d, p) => { const k = d + p; if (!size.has(k) || take.has(k) || size.get(k) > left) return; take.add(k); left -= size.get(k); };
  const src = R.some(x => x.s > 0) ? R.filter(x => x.s > 0) : R.sort((a, b) => a.p - b.p); // câu hỏi chung chung: lấy các trang đầu
  src.forEach((x, i) => { put(x.d, x.p); if (i < 6) { put(x.d, x.p + 1); put(x.d, x.p - 1); } });
  return { list: all.filter(x => take.has(x.d + x.p)), whole: false, top };
}
/* Tệp chia sẻ: phần đầu JSON, sau đó là các PDF nối tiếp nhau. Không có hội thoại hay khóa. */
async function packNb(n) {
  const blobs = [], docs = []; for (const d of n.docs) { const b = (await dbGet('pdf', d.id)).blob; blobs.push(b); docs.push({ ...d, size: b.size, text: await pagesOf(d.id) }); }
  const h = new TextEncoder().encode(JSON.stringify({ name: n.name, course: n.course, docs, sum: n.sum, quiz: n.quiz, cards: n.cards.map(({ box, due, ...c }) => c), map: n.map })), len = new Uint8Array(4); new DataView(len.buffer).setUint32(0, h.length);
  return new Blob(['E16NB1\n', len, h, ...blobs]);
}
async function unpackNb(file) {
  const bad = () => { throw new Error('Đây không phải tệp notebook của app.'); };
  if (await file.slice(0, 7).text() !== 'E16NB1\n') bad();
  const len = new DataView(await file.slice(7, 11).arrayBuffer()).getUint32(0); let h; try { h = JSON.parse(await file.slice(11, 11 + len).text()); } catch { bad(); } if (!Array.isArray(h.docs)) bad();
  const n = newNb(String(h.name || 'Notebook').slice(0, 90), /^[A-Z0-9]{3,12}$/.test(h.course) ? h.course : ''), ids = {}; let at = 11 + len;
  for (const d of h.docs) {
    const id = uid() + uid(), blob = file.slice(at, at += +d.size, 'application/pdf'), pages = (Array.isArray(d.text) ? d.text : []).map(String); if (blob.size !== +d.size) bad(); ids[d.id] = id;
    await dbPut('pdf', { id, blob: new Blob([await blob.arrayBuffer()], { type: 'application/pdf' }) }); await dbPut('txt', { id, pages });
    n.docs.push({ id, name: String(d.name).slice(0, 120), pages: pages.length, size: blob.size, on: true, blank: pages.filter(s => s.length < 25).length });
  }
  const ref = r => r && ids[r.d] ? { d: ids[r.d], p: +r.p || 1 } : null, T = (x, k = 4000) => String(x ?? '').slice(0, k);
  if (h.sum?.text) n.sum = { text: T(h.sum.text, 6e4), map: (h.sum.map || []).map(x => ids[x] || ''), cover: T(h.sum.cover, 200) };
  n.quiz = (h.quiz || []).filter(q => Array.isArray(q.o) && q.o.length > 1 && q.a in q.o).map(q => ({ id: uid(), q: T(q.q), o: q.o.map(x => T(x, 800)), a: +q.a, why: T(q.why), ref: ref(q.ref) }));
  n.cards = (h.cards || []).map(c => ({ id: uid(), f: T(c.f), b: T(c.b), ref: ref(c.ref) }));
  if (Array.isArray(h.map)) { const m = Object.fromEntries(h.map.map(x => [x.id, uid()])); n.map = h.map.map(x => ({ id: m[x.id], up: m[x.up] || '', t: T(x.t, 300), ref: ref(x.ref) })); }
  NB.push(n); await nbSave(n); return n;
}
const newNb = (name, course) => ({ id: uid() + uid(), name, course, made: Date.now(), at: Date.now(), docs: [], chat: [], sum: null, quiz: [], cards: [], map: null });
