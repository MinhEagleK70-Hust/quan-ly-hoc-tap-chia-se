/* Danh mục học phần ET-E16 từ K69: mã, tên, tín chỉ, kỳ gợi ý, học phần học trước, khối. */
const CUR = [
  ['MI1016', 'Giải tích I', 4, 1, '', 'toan'], ['MI1026', 'Giải tích II', 4, 2, '', 'toan'], ['MI1036', 'Đại số', 4, 1, '', 'toan'],
  ['MI1046', 'Phương trình vi phân và chuỗi', 3, 2, '', 'toan'], ['MI2036', 'Xác suất thống kê và tín hiệu ngẫu nhiên', 3, 1, '', 'toan'],
  ['PH1016', 'Vật lý đại cương I', 4, 2, '', 'toan'], ['PH1026', 'Vật lý đại cương II', 4, 3, '', 'toan'],
  ['ET2072E', 'Lý thuyết thông tin', 2, 2, 'MI2036', 'toan'], ['ET2060E', 'Tín hiệu và hệ thống', 3, 3, 'MI1036', 'toan'],
  ['ET2001E', 'Nhập môn truyền thông số và KT đa phương tiện', 2, 1, '', 'nganh'], ['ET2031E', 'Kỹ thuật lập trình C/C++', 2, 2, '', 'nganh'],
  ['ET2101E', 'Cấu trúc dữ liệu và giải thuật', 2, 3, '', 'nganh'], ['ET3221E', 'Điện tử số', 3, 3, '', 'nganh'],
  ['ET4020E', 'Xử lý số tín hiệu', 3, 4, 'ET2060E', 'nganh'], ['ET4262E', 'Nén và mã hóa dữ liệu đa phương tiện', 2, 4, 'ET2031E', 'nganh'],
  ['ET4430E', 'Lập trình nâng cao', 2, 6, 'ET2031E', 'nganh'], ['ET4071E', 'Cơ sở truyền số liệu', 3, 5, 'ET2072E', 'nganh'],
  ['ET4730E', 'Đồ họa máy tính', 2, 4, '', 'nganh'], ['ET3302E', 'Kỹ thuật vi xử lý', 3, 4, 'ET3221E', 'nganh'],
  ['AC2040E', 'Cơ sở dữ liệu', 2, 4, '', 'nganh'], ['AC3010E', 'Phân tích và thiết kế hệ thống', 2, 4, '', 'nganh'],
  ['ET4591E', 'Xử lý ảnh số', 2, 5, 'ET4020E', 'nganh'], ['AC3110E', 'Xử lý ngôn ngữ tự nhiên', 2, 5, 'ET4020E', 'nganh'],
  ['ET4720E', 'Xử lý tín hiệu âm thanh', 2, 5, 'ET4020E', 'nganh'], ['AC3120E', 'Học máy cơ bản', 3, 5, 'MI2036', 'nganh'],
  ['ET4291E', 'Hệ điều hành', 3, 5, 'ET3302E', 'nganh'], ['ET4041E', 'Kiến trúc máy tính', 2, 6, 'ET3302E', 'nganh'],
  ['ET4230E', 'Mạng máy tính', 3, 6, 'ET4071E', 'nganh'],
  ['ET3291E', 'Đồ án thiết kế I', 2, 7, '', 'doan'], ['ET4011E', 'Đồ án thiết kế II', 2, 8, '', 'doan'], ['ET3270E', 'Thực tập kỹ thuật', 2, 8, '', 'doan'],
  ['SSH1111', 'Triết học Mác - Lênin', 3, 1, '', 'chinhtri'], ['SSH1121', 'Kinh tế chính trị Mác - Lênin', 2, 4, '', 'chinhtri'],
  ['SSH1131', 'Chủ nghĩa xã hội khoa học', 2, 3, '', 'chinhtri'], ['SSH1141', 'Lịch sử Đảng cộng sản Việt Nam', 2, 5, '', 'chinhtri'],
  ['SSH1151', 'Tư tưởng Hồ Chí Minh', 2, 2, '', 'chinhtri'], ['EM1170', 'Pháp luật đại cương', 2, 3, '', 'chinhtri'],
  ['ET2022', 'Technical Writing and Presentation', 3, 7, '', 'botro'], ['CH2021', 'Đổi mới sáng tạo và khởi nghiệp', 2, 0, '', 'botro'],
  ['ME3123', 'Thiết kế mỹ thuật công nghiệp', 2, 6, '', 'botro'], ['ME3124', 'Thiết kế quảng bá sản phẩm', 2, 0, '', 'botro'],
  ['EM1010', 'Quản trị học đại cương', 2, 0, '', 'botro'], ['EM1180', 'Văn hóa kinh doanh và tinh thần khởi nghiệp', 2, 0, '', 'botro'],
  ['ED3280', 'Tâm lý học ứng dụng', 2, 4, '', 'botro'], ['ED3220', 'Kỹ năng mềm', 2, 3, '', 'botro'],
  ['ET3262', 'Tư duy công nghệ và thiết kế kỹ thuật', 2, 0, '', 'botro'], ['TEX3123', 'Thiết kế mỹ thuật công nghiệp', 2, 0, '', 'botro'],
  ['AC4150E', 'Tương tác người - máy', 2, 7, '', 'tuchon'], ['ET4370E', 'Kỹ thuật truyền hình', 2, 0, '', 'tuchon'],
  ['ET4750E', 'Kỹ thuật lập trình nội dung số', 2, 7, '', 'tuchon'], ['AC4110E', 'Phân tích và trực quan hóa dữ liệu', 2, 6, 'AC3120E', 'tuchon'],
  ['ET4362E', 'Hệ thống nhúng đa phương tiện', 3, 7, 'ET3302E', 'tuchon'], ['AC4120E', 'Kỹ xảo điện ảnh', 2, 6, 'ET4730E', 'tuchon'],
  ['AC4130E', 'Lập trình game', 2, 6, 'ET4730E', 'tuchon'], ['AC4140E', 'Lập trình web và ứng dụng di động', 3, 7, '', 'tuchon'],
  ['ET4760E', 'Truyền thông đa phương tiện', 2, 6, 'ET4071E', 'tuchon'], ['ET4740E', 'Thực tại ảo và thực tại tăng cường', 2, 7, 'ET4591E', 'tuchon'],
  ['ET3292E', 'Đồ án nghiên cứu Đa phương tiện', 2, 7, '', 'doan'], ['ET4900E', 'Đồ án tốt nghiệp cử nhân', 6, 8, '', 'doan'], ['ET4923E', 'Đồ án nghiên cứu Cử nhân', 8, 8, '', 'doan']
];
/* Môn năm nhất ET-E16 mà bản cũ xếp sẵn cho người mới. Nay chỉ dùng để dọn các môn đó khỏi máy người khác (unseed trong store.js). */
const YEAR1 = {
  20251: ['MI1016', 'MI1036', 'ET2001E', 'EM1170'],
  20252: ['MI1026', 'PH1016', 'MI2036', 'ET2031E', 'SSH1151', 'PE1014'],
  20253: ['MIL1210', 'MIL1220', 'MIL1230', 'MIL1240'],
};
