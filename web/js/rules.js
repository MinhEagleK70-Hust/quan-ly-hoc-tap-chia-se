/* Quy tắc điểm và tín chỉ. Muốn cập nhật theo quy chế mới, chỉ cần sửa tệp này.
   Nguồn: Quy chế đào tạo ĐHBK Hà Nội, QĐ 4600/QĐ-ĐHBK ngày 09/6/2023, Điều 5, 7, 10, 12, 19.
   Trường đã có bản 2025 (QĐ 5445/QĐ-ĐHBK), chưa đối chiếu được toàn văn. */
const SCALE = [['A+', 9.5, 4], ['A', 8.5, 4], ['B+', 8, 3.5], ['B', 7, 3], ['C+', 6.5, 2.5], ['C', 5.5, 2], ['D+', 5, 1.5], ['D', 4, 1], ['F', 0, 0]];
const PT = Object.fromEntries(SCALE.map(([l, , p]) => [l, p]));
const NOPT = { R: 'được miễn, công nhận tín chỉ', P: 'chỉ yêu cầu đạt', I: 'hoãn thi', X: 'thiếu dữ liệu điểm', W: 'đã rút học phần', K: 'nghỉ học tạm thời' };
const LIMIT = { min: 12, max: 24, summer: 8 };
const YEARS = [[128, 'Năm thứ năm'], [96, 'Năm thứ tư'], [64, 'Năm thứ ba'], [32, 'Năm thứ hai'], [0, 'Năm thứ nhất']];
const BANDS = [[3.6, 'Xuất sắc'], [3.2, 'Giỏi'], [2.5, 'Khá'], [2, 'Trung bình'], [1, 'Yếu'], [0, 'Kém']];
const WEIGHTS = [.5, .55, .6, .65, .7, .75, .8]; // trọng số cuối kỳ nằm trong khoảng 0,5 đến 0,8
const THESIS = ['ET4900E', 'ET4923E'];

const r1 = x => Math.round(x * 10 + 1e-9) / 10, r2 = x => Math.round(x * 100 + 1e-9) / 100;
const band = (T, x) => T.find(([m]) => x >= m)[1];
const letterOf = x => SCALE.find(([, m]) => r1(x) >= m)[0];
/* Các điểm chữ có thể có. Một điểm thành phần dưới 3 (đồ án tốt nghiệp: dưới 5) là điểm liệt. */
function possible(code, qt, ck, w) {
  if (ck == null) return [];
  const low = THESIS.includes(code) ? 5 : 3;
  if (ck < low || (qt != null && qt < low)) return ['F'];
  if (qt == null) return [letterOf(ck)];
  return [...new Set((w ? [w] : WEIGHTS).map(k => letterOf(qt * (1 - k) + ck * k)))];
}
const passed = (code, l) => l === 'R' || l === 'P' || (l in PT && PT[l] >= (THESIS.includes(code) ? 2 : 1));

/* Khối kiến thức và số tín chỉ cần có, theo file danh mục học phần ET-E16 (từ K69). */
const BLOCKS = { toan: ['Toán và khoa học cơ bản', 31], nganh: ['Cơ sở và cốt lõi ngành', 49], chinhtri: ['Lý luận chính trị, pháp luật', 13], botro: ['Kỹ năng bổ trợ', 9], tuchon: ['Tự chọn cử nhân', 22], tt: ['Thực tập kỹ thuật', 2], tn: ['Đồ án tốt nghiệp', 6] };
const BLOCK_OF = { ET3291E: 'nganh', ET4011E: 'nganh', ET3270E: 'tt', ET3292E: 'tuchon', ET4900E: 'tn', ET4923E: 'tn' };
