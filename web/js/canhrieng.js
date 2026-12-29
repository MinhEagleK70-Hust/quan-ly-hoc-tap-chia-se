/* Cảnh riêng: mỗi người tự nạp một cảnh phim từ tệp vào trình duyệt của mình, ở hộp Đổi cảnh. Tệp được đọc ngay trong trình duyệt, không gửi đi đâu, người khác không thấy.
   Tệp là JSON: { app: 'e16-canh', id, name, glow, codec, w, h, fps, sizes, data, jpg, nho }. data là phim VP9 dạng base64, sizes là số byte từng khung như ở js/canh/, jpg và nho là ảnh nền tĩnh và ảnh nhỏ dạng data:image/jpeg.
   Phim và ảnh lớn nằm trong IndexedDB OWNKEY, tên và ảnh nhỏ nằm ở localStorage OWNKEY để có ngay lúc mở trang. */
const OWNKEY = 'e16-canh';
const OWN = (() => {
  let dbp; const db = () => dbp ||= new Promise((ok, no) => { const q = indexedDB.open(OWNKEY, 1); q.onupgradeneeded = () => q.result.createObjectStore('c', { keyPath: 'id' }); q.onsuccess = () => ok(q.result); q.onerror = () => { dbp = null; no(q.error); }; });
  const ask = (mode, f) => db().then(d => new Promise((ok, no) => { const t = d.transaction('c', mode), q = f(t.objectStore('c')); t.oncomplete = () => ok(q.result); t.onerror = t.onabort = () => no(t.error); }));
  const bytes = b64 => { const b = atob(b64), a = new Uint8Array(b.length); for (let i = 0; i < a.length; i++) a[i] = b.charCodeAt(i); return a; };
  const JPG = /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/, int = (v, a, b) => Number.isInteger(v) && v >= a && v <= b;
  const list = () => { try { return JSON.parse(localStorage.getItem(OWNKEY) || '[]').filter(x => /^[a-z0-9]{2,24}$/.test(x.id) && typeof x.name === 'string' && JPG.test(x.nho)); } catch { return []; } };
  const keepList = L => localStorage.setItem(OWNKEY, JSON.stringify(L));
  /* Đưa cảnh vào danh sách, ảnh nền lớn lấy sau từ IndexedDB. */
  function show({ id, name, nho, glow }) {
    if (SCENES.some(s => s.id === id)) return; const s = { id, name: esc(name), nho, own: () => ask('readonly', c => c.get(id)).then(r => r || Promise.reject(Error('Không thấy tệp cảnh riêng, bạn nạp lại nhé'))), kind: 'film', film: id, mode: 'night', at: glow ? { glow } : {} };
    SKY.add(s);
    ask('readonly', c => c.get(id)).then(r => { if (r) { s.jpg = URL.createObjectURL(r.jpg); if (scene() === s) paint(); } else { keepList(list().filter(x => x.id !== id)); hide(id); if (S.scene === id) pick(SCENES[0].id); } }).catch(() => { });   // còn tên mà mất phim thì bỏ luôn tên
  }
  function hide(id) { const i = SCENES.findIndex(s => s.id === id && s.own); if (i < 0) return; const [s] = SCENES.splice(i, 1); if (s.jpg) setTimeout(() => URL.revokeObjectURL(s.jpg), 2000); }
  const pick = id => { S.scene = id; BG.at = Date.now(); bgSave(); save(); paint(); shell(); };
  async function put(r, m) { await ask('readwrite', c => c.put(r)); keepList([...list().filter(x => x.id !== m.id), m]); hide(m.id); show(m); pick(m.id); }
  async function take(f) {
    $('#dlg').close(); let r, m;
    try {
      if (f.size > 8e7) throw 0; const j = JSON.parse(await f.text()); if (j.app !== OWNKEY || !/^[a-z0-9]{2,24}$/.test(j.id) || typeof j.name !== 'string' || !/^vp09\.[0-9.]{5,12}$/.test(j.codec) || !int(j.w, 16, 4096) || !int(j.h, 16, 4096) || !(j.fps >= 1 && j.fps <= 60) || !Array.isArray(j.sizes) || !int(j.sizes.length, 2, 5000) || !j.sizes.every(n => int(n, 1, 2e7)) || !JPG.test(j.jpg) || !JPG.test(j.nho) || j.nho.length > 2e5) throw 0;
      const bin = bytes(j.data); if (bin.length !== j.sizes.reduce((a, b) => a + b, 0)) throw 0;
      r = { id: j.id, codec: j.codec, w: j.w, h: j.h, fps: j.fps, sizes: j.sizes, bin, jpg: new Blob([bytes(j.jpg.split(',')[1])], { type: 'image/jpeg' }) }; m = { id: j.id, name: cut(j.name.trim(), 40) || 'Cảnh riêng', nho: j.nho, ...(j.glow >= .2 && j.glow <= 1 ? { glow: j.glow } : {}) };
    } catch { return toast('Tệp này không phải tệp cảnh riêng.'); }
    if (SCENES.some(s => s.id === m.id && !s.own)) { pick(m.id); return toast('Cảnh này đã có sẵn trên máy rồi.'); }
    try { await put(r, m); toast(`Đã nạp cảnh ${m.name} vào trình duyệt này.`); } catch { toast('Trình duyệt không lưu được cảnh, có thể do hết chỗ hoặc đang mở cửa sổ ẩn danh.'); }
  }
  async function drop(id) {
    $('#dlg').close();
    const m = list().find(x => x.id === id), r = await ask('readonly', c => c.get(id)).catch(() => null); if (!m) return;
    await ask('readwrite', c => c.delete(id)).catch(() => { }); keepList(list().filter(x => x.id !== id)); hide(id); if (S.scene === id) pick(SCENES[0].id);
    toast('Đã gỡ cảnh riêng khỏi trình duyệt này.', r ? () => put(r, m).catch(() => { }) : undefined);
  }
  const row = () => `<p class="note">Có tệp cảnh riêng thì ${btn('canhin', 'nạp cảnh từ tệp', 'link')}. Cảnh chỉ lưu trong trình duyệt này, người khác không thấy.${SCENES.filter(s => s.own).map(s => ` ${btn('canhoff', `Gỡ cảnh ${s.name}`, 'link', s.id)}.`).join('')}</p>`;
  return { start: () => list().forEach(show), take, drop, row };
})();
const AOWN = {
  canhin() { const f = document.createElement('input'); f.type = 'file'; f.accept = '.json,application/json'; f.onchange = () => f.files[0] && OWN.take(f.files[0]); f.click(); },
  canhoff(id) { OWN.drop(id); },
};
