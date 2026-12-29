/* Kho nội dung ôn thi. Mỗi môn là một tệp gọi STUDY.add, rồi thêm câu hỏi bằng STUDY.exam, STUDY.quiz, STUDY.essay.
   Mã câu hỏi được tính từ vị trí trong danh sách. Kết quả làm bài lưu theo mã đó, nên câu mới luôn thêm vào CUỐI danh sách. */
/* Người học trên trang Luyện tập. Kế hoạch và các trang khác chỉ dùng môn của nhóm tm.
   SHARE: môn của tm hiện thêm dưới tên người khác. Vẫn là một môn, chung nội dung, mã câu và kết quả trong trình duyệt đó, nên sửa một chỗ là cả hai cùng đổi. */
const WHO = { tm: 'Tiến Minh', mn: 'Minh Nê', bd: 'Bắp Thùy Dung' }, SHARE = { bd: ['PH1026', 'SSH1111'] }, whoOf = id => STUDY.c[id].who || 'tm', codeOf = id => STUDY.c[id].code || id;
const STUDY = {
  c: {},
  /* o: name, who (mã nhóm trong WHO, không ghi là tm), code (mã hiện trên thẻ), files {mã: [tên tệp, số trang, thư mục]}, topics [{id, n, read: [buổi đọc: [[mã tệp, từ trang, đến trang]]]}] */
  add(id, o) { this.c[id] = { id, exams: [], qs: [], essays: [], ...o }; },
  /* Cả một đề cũ. m: id, name, min (phút), file, final (1 nếu là đề cuối kỳ), note. Mỗi câu: n, t (chủ đề), q, c (đoạn mã), a (lựa chọn), k (vị trí đáp án), e (giải thích), r [tệp, từ, đến]. */
  exam(id, m, list) { const C = this.c[id]; C.exams.push({ ...m, qs: list.map(q => `${m.id}-${q.n}`) }); for (const q of list) C.qs.push({ ...q, id: `${m.id}-${q.n}`, x: m.id }); },
  /* Câu lẻ của một chủ đề. s: ghi nguồn nếu câu lấy từ đề cũ hoặc bài tập, không ghi thì hiểu là soạn từ slide r. */
  quiz(id, t, list) { list.forEach((q, i) => this.c[id].qs.push({ ...q, t, id: `${t}-${i + 1}` })); },
  /* Môn học thuộc: q các câu hỏi, b các khối ý, w tên gọi của chủ đề (không ghi là vấn đề). Câu có m thì hiện điểm, không có m thì hiện số câu no. Xem ssh1111.js và mn-ktct.js. */
  memo(id, m) { this.c[id].mem = m; },
  /* Bài tự luận. id, t, n (tên), min, s (nguồn), q (đề, viết markdown), g (hình cần xem [tệp, trang]), a (lời giải, markdown). Khối code mở và đóng bằng ''' để khỏi vướng dấu ` của JavaScript. */
  /* Môn có bài học trong app (Vật lý): bài học, công thức, khung lý thuyết, đề thử. Giao diện ở lesson.js, mẫu dữ liệu ở ph1026.js và ph1026-bai.js. */
  /* Môn đã có trắc nghiệm, tự luận, đề cũ mà thêm bài học thì ghi rd: 1 trong STUDY.add, mặt sau thẻ cần nhớ viết markdown. Mẫu: ac2040e-lythuyet.js, et2101e-lythuyet.js. */
  lessons(id, o) { this.c[id].les = o; },
  formulas(id, o) { this.c[id].fml = Object.entries(o).flatMap(([t, L]) => L.map(([i, n, f, v, w, k]) => ({ id: i, t, n, f, v, w, k: k ? 1 : 0, ...(this.c[id].rd && { md: 1 }) }))); },
  /* Ý nghĩa và đơn vị của ký hiệu. d: {khóa: [ký hiệu, nghĩa, đơn vị]}. use: {mã công thức hoặc 'chủ đề/tên mục bài học': 'các khóa'}. Gọi sau lessons và formulas. Mẫu: bd-chvl-kyhieu.js. */
  syms(id, d, use) { const C = this.c[id]; C.sy = d; for (const [k, L] of Object.entries(use)) { const [t, h] = k.split('/'), o = h ? C.les[t]?.p.find(p => p.h === h) : C.fml.find(f => f.id === k); if (o) o.sy = L.split(' ').map(x => d[x]).filter(Boolean); else console.error('Ký hiệu: không tìm thấy', k); } },
  /* Mỗi chủ đề ba ý: a, b thuộc phần A, c thuộc phần B. Cả ba ghép thành một bài tự luận. */
  theory(id, o) { const C = this.c[id]; C.thy = o; for (const [t, L] of Object.entries(o)) { const T = C.topics.find(x => x.id === t); this.essay(id, [{ id: `ly-${t}`, t, th: 1, n: `Câu lý thuyết: ${T.n}`, min: 15, s: `Chủ đề ${T.no} trong tệp lý thuyết của thầy`, g: ['ct', T.no < 2 ? 1 : T.no < 4 ? 2 : T.no < 6 ? 3 : T.no < 8 ? 4 : 5], q: L.map((x, i) => `${i === 0 ? '### Phần A. Kiến thức nền\n\n' : i === 2 ? '### Phần B. Ứng dụng kỹ thuật\n\n' : ''}**${'abc'[i]})** ${x.q.replace(/([^?])$/, '$1.')}\n\n*${x.en}*`).join('\n\n'), a: '' }]); } },
  /* Đáp án câu lý thuyết theo hai phần A, B. */
  answers(id, o) { this.c[id].ans = o; },
  /* Lời giải chi tiết câu lý thuyết, hai thứ tiếng, và hình đi kèm. */
  detail(id, o, fig) { this.c[id].det = o; this.c[id].dfig = fig; },
  /* Bài chạy từng bước và điền số vào bảng, cách viết ở đầu js/dienbang.js. */
  fills(id, L) { this.c[id].fill = L; },
  papers(id, L) { this.c[id].papers = L; },
  essay(id, list) { for (const x of list) this.c[id].essays.push({ ...x, q: x.q.replace(/'''/g, '```'), a: x.a.replace(/'''/g, '```') }); },
};
