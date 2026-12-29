/* Môn Hóa học đại cương của Bắp Thùy Dung (mã học phần CH1019E). Soạn từ 5 tệp slide của thầy (Lecture 1 đến 7) và tệp bài tập exercises-2020-hust.
   Slide chỉ đi tới lai hóa. Thuyết MO và cả Part II (nhiệt hóa, entropy, cân bằng, axit–bazơ, tích số tan) không có slide, bài học soạn theo sách Chemistry 14e của Chang (tệp ch). Bài tập lấy từ sách nằm ở bd-hhdc-sach.js, mã bắt đầu bằng c.
   Đề ảnh ở bd-hhdc-de.js. Bảng mx đếm số bài thầy giao. Mã bài: a là Part 1, b là Part II, sl là ví dụ trong slide, ly là lý thuyết. */
STUDY.add('BDHHDC', {
  name: 'Hóa học đại cương', who: 'bd', code: 'CH1019E', wr: 1, thy: {},
  un: '1 nm = 10⁻⁹ m. 1 kcal = 4184 J. 0 °C = 273 K. 1 L = 1000 mL.', // dòng đơn vị ở đầu trang Công thức, viết sao cho đọc được cả hai tiếng
  tip: `- Có 20 câu từ ảnh đề thi. Xem Đề cũ để luyện cả bộ hoặc theo nhóm 4 câu.
- Slide chỉ tới lai hóa. Thuyết MO và Part II không có slide, bài học ở đó soạn theo sách Chemistry của Chang.
- Ít nhất 10 bài Part II thầy giao lấy từ sách Chang. Làm xong bài thầy giao thì làm tiếp các bài ghi nguồn Chang, vì chúng nằm ngay cạnh trong sách.
- Bài tính phải đổi đơn vị trước: nm ra m, g ra mol, J ra kJ.
- Câu giải thích thì viết cấu hình electron trước, rồi mới lập luận.`,
  mx: {
    m: `| Phần | Tài liệu | Số bài thầy giao |
|---|---|---|
| **Liên kết hóa học**: VB, Lewis, lai hóa, thuyết MO | Lecture 5 đến 7, phần MO ở sách Chang, chương 10 | **21** |
| **Cấu tạo nguyên tử**, bảng tuần hoàn | Lecture 1 đến 4 | **23** |
| **Nhiệt hóa học** | sách Chang, chương 6 | **15** |
| **Axit, bazơ, tích số tan** | sách Chang, chương 15, 16 | **12** |
| Cân bằng hóa học | sách Chang, chương 14 | 6 |
| Entropy, năng lượng Gibbs | sách Chang, chương 17 | 4 |

Bảng này đếm **81 bài thầy giao** trong tệp bài tập. Bộ 20 câu thi tính riêng, có thêm động học và điện hóa.`,
    t: { nt: 'Thầy giao 6 bài', lt: 'Thầy giao 9 bài', ce: 'Thầy giao 5 bài', bt: 'Thầy giao 3 bài', lk: 'Thầy giao 4 bài', lh: 'Thầy giao 8 bài', mo: 'Thầy giao 9 bài', nh: 'Thầy giao 15 bài', en: 'Thầy giao 4 bài', cb: 'Thầy giao 6 bài', ab: 'Thầy giao 9 bài', kt: 'Thầy giao 3 bài' },
  },
  files: { l1: ['Lecture 1.pdf', 25], l2: ['Lecture 2.pdf', 41], l3: ['Lecture 3_4.pdf', 58], l5: ['Lecture 5_6.pdf', 52], l7: ['Lectures 7.pdf', 25], bt: ['exercises-2020-hust_.6m.pdf', 7], ch: ['Chemistry 14e by Raymond Chang Jason Overby.pdf', 1895] },
  topics: [
    { id: 'nt', min: 30, n: 'Chương 1: Nguyên tử và mô hình Bohr', read: [[['l1', 1, 25]]] },
    { id: 'lt', min: 45, n: 'Chương 1: Cơ học lượng tử và bốn số lượng tử', read: [[['l2', 1, 37]]] },
    { id: 'ce', min: 35, n: 'Chương 2: Cấu hình electron', read: [[['l3', 12, 23]]] },
    { id: 'bt', min: 35, n: 'Chương 2: Bảng tuần hoàn và tính chất', read: [[['l3', 24, 58]]] },
    { id: 'lk', min: 45, n: 'Chương 3: Liên kết cộng hóa trị, thuyết VB, Lewis', read: [[['l5', 1, 52]]] },
    { id: 'lh', min: 40, n: 'Chương 3: Lai hóa và hình học phân tử', read: [[['l7', 1, 25]]] },
    { id: 'mo', min: 40, n: 'Chương 3: Thuyết orbital phân tử (MO)', read: [[['bt', 3, 3], ['ch', 736, 749]]] },
    { id: 'nh', min: 45, n: 'Part II: Nhiệt hóa học', read: [[['bt', 3, 5], ['ch', 421, 456]]] },
    { id: 'en', min: 25, n: 'Part II: Entropy và năng lượng Gibbs', read: [[['bt', 6, 6], ['ch', 1240, 1274]]] },
    { id: 'cb', min: 35, n: 'Part II: Cân bằng hóa học', read: [[['bt', 6, 7], ['ch', 1011, 1050]]] },
    { id: 'ab', min: 45, n: 'Part II: Axit, bazơ và pH', read: [[['bt', 7, 7], ['ch', 1078, 1130]]] },
    { id: 'kt', min: 20, n: 'Part II: Tích số tan', read: [[['bt', 7, 7], ['ch', 1185, 1204]]] },
  ],
});
