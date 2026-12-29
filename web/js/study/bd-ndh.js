/* Môn Nhiệt động học và truyền nhiệt của Bắp Thùy Dung (mã học phần TE3050E). Soạn từ slide của thầy Lương Minh Báu, bài tập thầy giao và 2 đề cuối kỳ.
   Hai tệp "sách" (Cengel, Borgnakke) chỉ là các trang bảng tra ở cuối sách. Không quyển nào có bảng R-22.
   Mã trong app bắt đầu bằng BD để không trùng môn của người khác. Thi tự luận hoàn toàn nên có wr: 1, không có trắc nghiệm.
   mx: ma trận đề. m là bảng Phần nào hay vào ở đầu Lộ trình (markdown), t là dòng ghi dưới tên từng chủ đề. Có thêm đề thật thì sửa ở đây. */
STUDY.add('BDNDH', {
  name: 'Nhiệt động học', who: 'bd', code: 'TE3050E', wr: 1, thy: {},
  un: '1 bar = 100 kPa = 10⁵ Pa, 1 kJ = 1000 J, 1 kW = 1 kJ/s, T (K) = t (°C) + 273.', // dòng đổi đơn vị ở đầu trang Công thức
  tip: `- 90 phút, 4 câu tự luận, mỗi câu 2,5 điểm. Đề có thể bằng tiếng Anh hoặc tiếng Việt, nộp lại cả đề.
- Được mang tài liệu giấy. In sẵn bảng nước, bảng R-134a, bảng không khí ở 1 atm và bảng R-22. Đề kỳ 1 hỏi R-22 mà hai tệp sách đều không có bảng này.
- Mang máy tính. Nhiệt độ trong công thức khí lý tưởng, chu trình và bức xạ phải đổi ra K.
- Viết đủ các bước: vẽ hình hay đồ thị, công thức, thay số, rồi đơn vị.`,
  mx: {
    m: `| Phần | Đề kỳ 1 | Đề kỳ 2 (2025–2026) | Cộng 2 đề |
|---|---|---|---|
| **Chu trình động cơ** (Otto, Diesel, hỗn hợp) | Câu 1, 2,5 điểm | Câu 3, 2,5 điểm | **5 trên 20** |
| **Máy lạnh nén hơi** (R-22, R-134a) | Câu 2, 2,5 điểm | Câu 2, 2,5 điểm | **5 trên 20** |
| **Dẫn nhiệt nhiều lớp** (ống, tường) | Câu 3, 2,5 điểm | Câu 4, 2,5 điểm | **5 trên 20** |
| Định luật I cho khí trong xi lanh | Không hỏi | Câu 1, 2,5 điểm | 2,5 trên 20 |
| Đối lưu trong khe không khí hẹp | Câu 4, 2,5 điểm | Không hỏi | 2,5 trên 20 |
| Bức xạ, thiết bị trao đổi nhiệt, định luật II, Rankine | Không hỏi | Không hỏi | 0 |

**Ba dạng đầu có trong cả hai đề và chiếm 7,5 trên 10 điểm mỗi đề.** Nếu còn ít thời gian thì học: tra bảng (chương 2), định luật I, chu trình động cơ, máy lạnh, dẫn nhiệt. App mới có 2 đề nên các phần chưa hỏi vẫn có thể ra, để học sau cùng.`,
    t: {
      nk: 'Hai đề không hỏi riêng, nhưng cần để tính thể tích và khối lượng khí', bt: 'Cần cho câu máy lạnh ở cả 2 đề',
      d1: 'Câu 1 đề kỳ 2, và là nền của mọi chu trình', d2: '2 đề đều không hỏi riêng',
      ct: 'Câu 1 đề kỳ 1 và câu 3 đề kỳ 2, 2,5 điểm mỗi đề', ml: 'Câu 2 của cả 2 đề, 2,5 điểm',
      dn: 'Câu 3 đề kỳ 1 và câu 4 đề kỳ 2, 2,5 điểm mỗi đề', dl: 'Câu 4 đề kỳ 1 hỏi khe không khí hẹp',
      bx: '2 đề đều không hỏi', td: '2 đề đều không hỏi',
    },
  },
  files: {
    c1: ['TE3050E-Ch1-Basic concepts of thermodynamics.pdf', 64], c2: ['TE3050E-Ch2-Pure substance.pdf', 58], c3: ['TE3050E-Ch3-5-First_Law-EnergyConservation_rev.pdf', 84], c4: ['TE3050-Ch7_8-Second_Law-Entropy_W7-9.pdf', 75],
    c5: ['TE3050-Ch9-Power and Refrigeration Cycles_W10-11.pdf', 35], c6: ['TE3050-Heat_Conduction_W12-13.pdf', 114], c7: ['TE3050_Heat_Transfer_by_Convection_W14_15.pdf', 67], c8: ['TE3050_Heat_Transfer_by_Radiation_W15-16.pdf', 45], c9: ['TE3050_Heat_Exchanger_W16_16.5.pdf', 29],
    vd: ['TE3050E-Examples_MinhBauLuong.pdf', 18], b1: ['Assignments-HW_Thermodynamics.pdf', 31], b2: ['Assignments-HW_HeatTransfer.pdf', 14],
    sc: ['Pages from Yunus A. Cengel - Introduction To Thermodynamics and Heat Transfer_2007.pdf', 81], sb: ['Pages from Borgnakke and Sonntag - 2012 - Fundamentals of Thermodynamics.pdf', 82],
    d1: ['đề nhiệt 1.jpg', 1], d1b: ['đề nhiệt.jpg', 1], d2: ['62931a3d-94d5-4517-b7c2-8b9c07375d67.jpg', 1],
  },
  /* 10 chủ đề theo thứ tự file slide của thầy. Mã chủ đề không đổi, vì kết quả học lưu theo mã. */
  topics: [
    { id: 'nk', min: 20, n: 'Phần 1: Khí lý tưởng', read: [[['c1', 48, 61]]] },
    { id: 'bt', min: 40, n: 'Phần 2: Chất thuần khiết, cách tra bảng', read: [[['c2', 25, 43]]] },
    { id: 'd1', min: 60, n: 'Phần 3: Định luật I, công và nhiệt', read: [[['c3', 42, 83], ['vd', 3, 18]]] },
    { id: 'd2', min: 30, n: 'Phần 4: Định luật II và entropy', read: [[['c4', 1, 75]]] },
    { id: 'ct', min: 70, n: 'Phần 5: Chu trình động cơ và tua bin', read: [[['c5', 9, 23]]] },
    { id: 'ml', min: 60, n: 'Phần 6: Máy lạnh và bơm nhiệt', read: [[['c5', 30, 34]]] },
    { id: 'dn', min: 75, n: 'Phần 7: Dẫn nhiệt', read: [[['c6', 54, 113]]] },
    { id: 'dl', min: 60, n: 'Phần 8: Đối lưu', read: [[['c7', 15, 67]]] },
    { id: 'bx', min: 25, n: 'Phần 9: Bức xạ', read: [[['c8', 25, 45]]] },
    { id: 'td', min: 25, n: 'Phần 10: Thiết bị trao đổi nhiệt', read: [[['c9', 16, 29]]] },
  ],
});
