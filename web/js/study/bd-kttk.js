/* Môn Kỹ thuật thủy khí của Bắp Thùy Dung (mã học phần TE2601E). Soạn từ 5 tệp slide của thầy, tệp Bài tập KTTK.pdf, ảnh bài thầy chữa trên lớp và ảnh một đề thi cũ.
   Ảnh đề cũ chỉ chụp được từ ý 5 của câu 1, nên bảng mx ghi rõ phần nào nhìn thấy. Mã bài: s40 là slide 40 của tệp bài tập, p là Problem chương 2, x là Ex chương 3, v là Example chương 4, d2 d3 là đề thật, ly là lý thuyết. */
STUDY.add('BDKTTK', {
  name: 'Kỹ thuật thủy khí', who: 'bd', code: 'TE2601E', wr: 1, thy: {},
  un: 'γ (H₂O) = 9810 N/m³. 1 at = 98100 Pa = 10 mH₂O. 1 atm = 101300 Pa = 760 mmHg.', // dòng đơn vị ở đầu trang Công thức, viết sao cho đọc được cả hai tiếng
  tip: `- Đề cũ có 5 điểm lý thuyết. Học các câu lý thuyết trước, vì chỉ cần thuộc là có điểm.
- Đề ra bằng tiếng Anh. Bấm nút Tiếng Anh để học câu trả lời bằng tiếng Anh.
- Hai bài tập của đề cũ là áp lực lên cửa cong và tia nước đẩy xe. Làm thành thạo hai dạng này.
- Bài áp lực phải vẽ vật thể áp lực. Bài tia nước phải vẽ khối nước và các lực.
- App chỉ có ảnh một đề, thiếu bốn ý đầu của câu 1. Nên hỏi thầy đề năm nay có giống không.`,
  mx: {
    m: `| Câu | Nội dung trong đề cũ | Điểm |
|---|---|---|
| 1, ý 1 đến 4 | Ảnh chụp bị khuất, app không biết | khoảng 2 |
| 1, ý 5 | Đường đo áp HGL, đường năng EGL, vẽ cho dòng thực | **1** |
| 1, ý 6 | Hai định lý Euler và phương trình | **1** |
| 1, ý 7 | Nguyên nhân tổn thất, công thức tổn thất dọc đường và cục bộ | **1** |
| 2 | Áp lực lên cửa cong, điểm đặt, vẽ vật thể áp lực | **2,5** |
| 3 | Tia nước đẩy xe: lực lên bánh xe, độ nén lò xo | **2,5** |

App chỉ có **một ảnh đề cũ**. Dòng "khoảng 2" là suy ra: tổng 10 điểm trừ các phần nhìn thấy. Các chủ đề còn lại xếp theo thứ tự slide và số bài thầy đã chữa.`,
    t: { tc: 'Có thể nằm ở câu 1', ap: 'Thầy chữa 2 bài', pl: 'Thầy chữa 3 bài', cg: 'Đề cũ: 2,5 điểm', tt: 'Thầy chữa 4 bài', dh: 'Thầy chữa 7 bài', be: 'Đề cũ: 1 điểm lý thuyết', eu: 'Đề cũ: 3,5 điểm', ms: 'Đề cũ: 1 điểm lý thuyết', kn: 'Có thể nằm ở câu 1', do: 'Có bài trong tệp bài tập', tn: 'Có thể nằm ở câu 1' },
  },
  files: { c1: ['Chapters 1-2.pdf', 70], c3: ['Chapter 3.pdf', 36], c4: ['Chapter 4.pdf', 42], c5: ['Chapter 5.pdf', 37], c6: ['Chapter 6-8.pdf', 60], bt: ['Bài tập KTTK.pdf', 38], d1: ['đề thủy khí.jpg', 1] },
  topics: [
    { id: 'tc', min: 20, n: 'Chương 1: Tính chất của chất lỏng, chất khí', read: [[['c1', 5, 29]]] },
    { id: 'ap', min: 40, n: 'Chương 2: Áp suất và ống đo áp', read: [[['c1', 31, 46]]] },
    { id: 'pl', min: 45, n: 'Chương 2: Áp lực lên mặt phẳng', read: [[['c1', 47, 53], ['c1', 58, 59]]] },
    { id: 'cg', min: 45, n: 'Chương 2: Áp lực lên mặt cong', read: [[['c1', 54, 57]]] },
    { id: 'tt', min: 35, n: 'Chương 2: Pascal, vật nổi, chất lỏng chuyển động cùng bình', read: [[['c1', 60, 70]]] },
    { id: 'dh', min: 40, n: 'Chương 3: Động học chất lỏng', read: [[['c3', 5, 36]]] },
    { id: 'be', min: 50, n: 'Chương 4: Phương trình Bernoulli', read: [[['c4', 3, 36]]] },
    { id: 'eu', min: 45, n: 'Chương 4: Hai định lý Euler', read: [[['c4', 37, 42]]] },
    { id: 'ms', min: 45, n: 'Chương 5: Tổn thất, chảy tầng, chảy rối', read: [[['c5', 3, 37]]] },
    { id: 'kn', min: 25, n: 'Chương 6: Dòng khí nén được', read: [[['c6', 3, 21]]] },
    { id: 'do', min: 35, n: 'Chương 7: Đường ống, bơm, va đập thủy lực', read: [[['c6', 22, 40]]] },
    { id: 'tn', min: 25, n: 'Chương 8: Thứ nguyên và đồng dạng', read: [[['c6', 41, 60]]] },
  ],
});
