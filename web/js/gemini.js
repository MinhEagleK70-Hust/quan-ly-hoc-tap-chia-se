/* Nối thẳng từ trình duyệt tới Gemini (Interactions API) bằng khóa của người dùng.
   Khóa nằm riêng ở localStorage "e16-gemini", không đi theo tệp sao lưu hay tệp chia sẻ. */
const AIKEY = 'e16-gemini', GEM = 'https://generativelanguage.googleapis.com/v1beta/';
const MODELS = [['gemini-helium', 'Helium, nên dùng'], ['gemini-4-hydrogen', 'Hydrogen'], ['gemini-3.8-flash', 'Flash 3.8'], ['gemini-4-neon', 'Neon, cần khóa trả phí'], ['', 'Model khác, tự nhập mã']];
let AI = { key: '', model: 'gemini-helium', think: 'low' };
try { AI = { ...AI, ...JSON.parse(localStorage.getItem(AIKEY) || '{}') }; } catch { }
const saveAI = () => localStorage.setItem(AIKEY, JSON.stringify(AI));

class AiError extends Error { }
async function explain(r) {
  let m = '', why = ''; try { let j = JSON.parse(await r.text()); if (Array.isArray(j)) j = j[0]; m = j.error?.message || ''; why = JSON.stringify(j.error?.details || ''); } catch { }
  const s = r.status;
  if (/API_KEY_INVALID/.test(why) || s === 401) return 'Khóa Gemini chưa đúng. Nếu vừa tạo khóa, đợi khoảng một phút rồi thử lại.';
  if (s === 403) return 'Khóa này không được phép gọi Gemini. Kiểm tra lại khóa và dự án trong Google AI Studio.';
  if (s === 404) return `Không có model "${AI.model}", hoặc khóa này không dùng được. Chọn model khác trong phần cài đặt Gemini.`;
  if (s === 429) return 'Đã chạm giới hạn lượt dùng của khóa. Đợi một phút rồi thử lại. Nếu vẫn báo thì hạn mức hôm nay đã hết, hoặc model này cần khóa trả phí.';
  if (s >= 500) return 'Gemini đang quá tải. Thử lại sau ít phút.';
  return `Gemini từ chối yêu cầu (${s}). ${m.slice(0, 220)}`;
}
async function post(o, signal) {
  if (!AI.key) throw new AiError('Chưa có khóa Gemini.');
  const body = JSON.stringify({ model: AI.model, store: false, ...o });
  for (let k = 0; ; k++) {
    let r; try { r = await fetch(GEM + 'interactions' + (o.stream ? '?alt=sse' : ''), { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': AI.key }, body, signal }); }
    catch (e) { if (e.name === 'AbortError') throw e; throw new AiError('Không nối được tới Gemini. Kiểm tra mạng rồi thử lại.'); }
    if (r.ok) return r;
    if (r.status >= 500 && k < 1) { await new Promise(f => setTimeout(f, 1500)); continue; }
    throw new AiError(await explain(r));
  }
}
/* Một lượt có công cụ. Nhận nguyên các bước của Gemini để gửi lại ở lượt sau, kể cả bước suy nghĩ có chữ ký. */
async function turn({ system, steps, tools, signal }) {
  const j = await (await post({ system_instruction: system, input: steps, tools, generation_config: { thinking_level: AI.think } }, signal)).json(), out = (j.steps || []).filter(s => s.type !== 'user_input');
  return { steps: out, calls: out.filter(s => s.type === 'function_call'), text: out.filter(s => s.type === 'model_output').flatMap(s => s.content || []).filter(c => c.type === 'text').map(c => c.text).join(''), cut: j.status === 'incomplete' };
}
/* parts: mảng khối chữ và ảnh. schema: có thì trả về JSON. onText nhận toàn bộ chữ đã có. */
async function gemini({ system, parts, schema, onText, signal, think }) {
  const r = await post({ system_instruction: system, input: parts, stream: true, generation_config: { thinking_level: think || AI.think }, ...(schema ? { response_format: { type: 'text', mime_type: 'application/json', schema } } : {}) }, signal);
  const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '', text = '', status = '', usage = null;
  const eat = block => {
    const d = block.split('\n').filter(l => l.startsWith('data:')).map(l => l.slice(5).trim()).join(''); if (!d || d === '[DONE]') return;
    let j; try { j = JSON.parse(d); } catch { return; }
    if (j.event_type === 'step.delta' && j.delta?.type === 'text') { text += j.delta.text; onText?.(text); }
    else if (j.event_type === 'interaction.completed') { status = j.interaction?.status || ''; usage = j.interaction?.usage || null; }
    else if (j.event_type === 'error' || j.error) throw new AiError(`Gemini dừng giữa chừng. ${String(j.error?.message || '').slice(0, 200)}`);
  };
  for (; ;) { const { value, done } = await rd.read(); buf += dec.decode(value || new Uint8Array(), { stream: !done }).replace(/\r/g, ''); const a = buf.split('\n\n'); buf = done ? '' : a.pop(); a.forEach(eat); if (done) break; }
  if (!text.trim()) throw new AiError(status === 'incomplete' ? 'Câu trả lời bị cắt trước khi có chữ. Thử mức suy nghĩ thấp hơn.' : 'Gemini không trả lời câu này. Thử diễn đạt khác.');
  return { text, usage, cut: status === 'incomplete' || (status && status !== 'completed') };
}
async function tryKey(key, model) {
  let r; try { r = await fetch(GEM + 'models/' + encodeURIComponent(model), { headers: { 'x-goog-api-key': key } }); } catch { return 'Không nối được tới Gemini. Kiểm tra mạng.'; }
  return r.ok ? '' : r.status === 404 ? `Khóa đúng nhưng không thấy model "${model}".` : explain(r);
}
