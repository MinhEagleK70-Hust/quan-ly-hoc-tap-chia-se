/* Môn Động lực học phân tích của Bắp Thùy Dung (mã học phần TE2010E). Soạn từ hai quyển Engineering Mechanics (Hibbeler, bản 14): Statics và Dynamics.
   Phạm vi là 64 bài thầy giao (bảng Bài tập 2010E học kỳ 20261, Dung gửi ngày 27/12/2026). Chưa có đề cũ nên bảng mx đếm số bài thầy giao, không phải đếm đề thi. */
STUDY.add('BDDLH', {
  name: 'Động lực học phân tích', who: 'bd', code: 'TE2010E', wr: 1, thy: {},
  un: 'SI: W (N) = 9,81 m (kg). US: m (slug) = W (lb) / 32,2.', // dòng đổi đơn vị ở đầu trang Công thức, viết sao cho đọc được cả hai tiếng
  tip: `- Bài nào có lực thì vẽ sơ đồ lực (free-body diagram) trước, rồi mới viết phương trình.
- Đề cho lb là trọng lượng. Trong F = ma phải dùng khối lượng m = W/32,2.
- Đạo hàm và tích phân theo góc thì góc phải tính bằng radian.
- App chưa có đề cũ. Dung nên hỏi thầy đề mấy câu và có được mang tài liệu không.`,
  mx: {
    m: `| Phần | Chương trong sách | Số bài thầy giao |
|---|---|---|
| **Cân bằng**: vòng, dây, lò xo, vật rắn phẳng và không gian | Statics 3, 5 | **21** |
| **Chuyển động của chất điểm**: thẳng, cong, ròng rọc | Dynamics 12 | **18** |
| **Chuyển động của vật rắn phẳng** | Dynamics 16 | **9** |
| Lực và gia tốc | Dynamics 13 | 5 |
| Công, năng lượng, công suất | Dynamics 14 | 4 |
| Xung lượng, động lượng | Dynamics 15 | 3 |
| Đổi đơn vị | Statics 1 | 2 |
| Mômen quán tính khối lượng | Dynamics 17 | 2 |

Bảng này đếm **64 bài thầy giao**, vì chưa có đề cũ. Phần nhiều bài chưa chắc là phần nhiều điểm. Các chương thầy không giao bài thì app không soạn.`,
    t: { dv: 'Thầy giao 2 bài', cb: 'Thầy giao 12 bài', vr: 'Thầy giao 9 bài', dh: 'Thầy giao 6 bài', cg: 'Thầy giao 10 bài', rr: 'Thầy giao 2 bài', lg: 'Thầy giao 5 bài', cn: 'Thầy giao 4 bài', xl: 'Thầy giao 3 bài', vp: 'Thầy giao 9 bài', qt: 'Thầy giao 2 bài' },
  },
  files: { st: ['ENGINEERING_MECHANICS statics Hibble ver14.pdf', 706], dy: ['ENGINEERING_MECHANICS.pdf', 790] },
  topics: [
    { id: 'dv', min: 10, n: 'Statics 1: Đơn vị, khối lượng, trọng lượng', read: [[['st', 29, 34]]] },
    { id: 'cb', min: 45, n: 'Statics 3: Cân bằng của một điểm', read: [[['st', 109, 118]]] },
    { id: 'vr', min: 50, n: 'Statics 5: Cân bằng của vật rắn', read: [[['st', 229, 254], ['st', 267, 281]]] },
    { id: 'dh', min: 30, n: 'Dynamics 12: Chuyển động thẳng', read: [[['dy', 30, 40], ['dy', 45, 52]]] },
    { id: 'cg', min: 50, n: 'Dynamics 12: Chuyển động cong', read: [[['dy', 59, 72], ['dy', 81, 88], ['dy', 96, 103]]] },
    { id: 'rr', min: 20, n: 'Dynamics 12: Ròng rọc và chuyển động tương đối', read: [[['dy', 110, 121]]] },
    { id: 'lg', min: 35, n: 'Dynamics 13: Lực và gia tốc', read: [[['dy', 138, 152], ['dy', 163, 169]]] },
    { id: 'cn', min: 30, n: 'Dynamics 14: Công, năng lượng, công suất', read: [[['dy', 204, 218], ['dy', 229, 232]]] },
    { id: 'xl', min: 25, n: 'Dynamics 15: Xung lượng và động lượng', read: [[['dy', 262, 271], ['dy', 279, 285]]] },
    { id: 'vp', min: 55, n: 'Dynamics 16: Chuyển động của vật rắn phẳng', read: [[['dy', 347, 354], ['dy', 363, 367], ['dy', 371, 379], ['dy', 385, 392]]] },
    { id: 'qt', min: 15, n: 'Dynamics 17: Mômen quán tính khối lượng', read: [[['dy', 434, 442]]] },
  ],
});
