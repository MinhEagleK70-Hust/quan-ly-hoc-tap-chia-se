/* Môn Cơ học vật liệu của Bắp Thùy Dung (mã học phần TE2050E). Soạn từ slide của thầy Phạm Hữu Tuyên đề giữa kỳ làm tại nhà và 2 đề cuối kỳ năm học 2024–2025.
   Mã trong app bắt đầu bằng BD để không trùng môn của người khác. Thi tự luận hoàn toàn nên có wr: 1, không có trắc nghiệm.
   mx: ma trận đề. m là bảng Phần nào hay vào ở đầu Lộ trình (markdown), t là dòng ghi dưới tên từng chủ đề. Có thêm đề thật thì sửa ở đây. */
STUDY.add('BDCHVL', {
  name: 'Cơ học vật liệu', who: 'bd', code: 'TE2050E', wr: 1, thy: {},
  tip: `- Giữa kỳ làm tại nhà có 10 câu. Có thể luyện từng câu ở Tự luận hoặc làm trọn đề ở Đề cũ.
- Hai đề cuối kỳ đều có 2 câu tự luận bằng tiếng Anh, làm trong 90 phút và nộp lại đề.
- Hỏi thầy trước về việc dùng tài liệu. Khi tính ứng suất theo MPa, đổi lực ra N và chiều dài ra mm.`,
  mx: {
    m: `| Phần | Giữa kỳ tại nhà | Cuối kỳ 1 (2024–2025) | Cuối kỳ 2 (2024–2025) |
|---|---|---|---|
| Kéo, nén và cắt chốt | Câu 1 · Khung treo | — | — |
| Biến dạng nhiệt | Câu 2 · Khe hở | — | — |
| Xoắn | Câu 3 · Trục bánh răng | — | — |
| **Biểu đồ V, M** | **Câu 4–6** | Câu 1 · Tìm mô men lớn nhất | Câu 1 · Viết và vẽ V, M |
| Ứng suất trong dầm | Câu 7 · Cắt ở chữ T | Câu 1 · Uốn chữ I | Câu 1 · Uốn và cắt |
| **Độ võng, góc xoay** | **Câu 8–10** | Câu 2 · Võng C, xoay B | Câu 2 · Tính võng để xét khe |
| Dầm siêu tĩnh | — | Câu 2 · Gối giữa dầm | Câu 2 · Khe 10 mm |

**Giữa kỳ** có 6/10 câu tập trung vào chương 4 và 6. Chỉ có một đề giữa kỳ để đối chiếu.

**Cuối kỳ** có cùng cấu trúc ở cả hai đề. Câu 1 về dầm tĩnh định chiếm 6 và 7 điểm. Câu 2 về dầm siêu tĩnh chiếm 4 và 3 điểm. Mỗi câu dùng kiến thức của nhiều chương, chỉ tính điểm một lần.

Dấu — nghĩa là đề không hỏi riêng phần đó. Chưa đề nào hỏi trực tiếp thuyết bền ở chương 8.`,
    t: {
      keo: 'Giữa kỳ câu 1 hỏi kéo, nén và cắt kép. Cả hai đề cuối kỳ đều cần cân bằng lực',
      hk: 'Giữa kỳ câu 2 hỏi giãn nở nhiệt khi có khe hở',
      xo: 'Giữa kỳ câu 3 hỏi đường kính trục theo ứng suất và góc xoắn',
      nl: 'Giữa kỳ câu 4–6 và cuối kỳ câu 1 đều cần xác định nội lực',
      uon: 'Giữa kỳ câu 7 hỏi cắt chữ T. Câu 1 cả hai đề cuối kỳ hỏi uốn, kỳ 2 hỏi thêm cắt',
      tp: 'Giữa kỳ câu 8–10 hỏi độ võng hoặc góc xoay. Câu 2 cả hai đề cuối kỳ đều cần độ võng',
      st: 'Câu 2 cả hai đề cuối kỳ, 3–4 điểm. Giữa kỳ câu 6 là dầm ghép có khớp',
      tb: 'Chưa có câu riêng trong một đề giữa kỳ và hai đề cuối kỳ',
    },
  },
  files: {
    c1: ['Introduction and Chapter 1.pdf', 17], c2: ['Chapter 2. Strain_printed.pdf', 18], c3: ['Chapter 3. Torsion.pdf', 8], c4: ['Chapter 4.Shear and Moment in Beams.pdf', 5],
    c5: ['Chapter 5. Stresses in Beams.pptx.pdf', 21], c6: ['Chapter 6. Deflection of Beams.pdf', 7], c7: ['Chapter 7. Statically Indeterminate Beams.pdf', 5], c8: ['Chapter 8_Theory of Failure_new.pdf', 9],
    gk: ['Midterm_Take-Home_Exam_Mechanics_Materials_ TE2050E.pdf', 3, 'gk'],
    d1: ['đề cơ học3.jpg', 1], d2: ['đề cơ học2.jpg', 1],
  },
  /* 8 chủ đề đúng theo 8 file chapter của thầy. Mã chủ đề không đổi, vì kết quả học lưu theo mã. */
  topics: [
    { id: 'keo', min: 35, n: 'Chương 1: Phản lực, ứng suất kéo, nén, cắt', read: [[['c1', 2, 17]]] },
    { id: 'hk', min: 20, n: 'Chương 2: Biến dạng và định luật Hooke', read: [[['c2', 2, 18]]] },
    { id: 'xo', min: 15, n: 'Chương 3: Xoắn', read: [[['c3', 2, 8]]] },
    { id: 'nl', min: 35, n: 'Chương 4: Biểu đồ lực cắt V và mô men uốn M', read: [[['c4', 1, 5]]] },
    { id: 'uon', min: 65, n: 'Chương 5: Ứng suất trong dầm', read: [[['c5', 3, 18]]] },
    { id: 'tp', min: 55, n: 'Chương 6: Độ võng của dầm', read: [[['c6', 1, 7]]] },
    { id: 'st', min: 35, n: 'Chương 7: Dầm siêu tĩnh, dầm có khe hở', read: [[['c7', 1, 5]]] },
    { id: 'tb', min: 20, n: 'Chương 8: Ứng suất chính và thuyết bền', read: [[['c8', 1, 9]]] },
  ],
});
