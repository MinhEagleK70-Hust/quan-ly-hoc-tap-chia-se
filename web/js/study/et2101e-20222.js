// Đề cuối kỳ 20222, chính quy, mã đề 946 (60 phút). Đáp án lấy theo bảng đáp án in ở trang 35, 36 của file đề.
STUDY.exam('ET2101E', {id: '20222', name: 'Đề cuối kỳ 20222, mã 946', min: 35, final: 1, file: 'Đề_cuối_kỳ_20222_CTDLGT_Chinhquy.pdf', note: 'Đề gốc 60 phút, gồm 15 câu trắc nghiệm và 4 bài đọc hiểu. Bốn bài đọc hiểu nằm ở mục Tự luận.'}, [
{n: 1, t: 'sort2', q: `Cho mảng A = {11, 66, 22, 33, 44, 55}. Trạng thái của mảng sau khi vun đống cây ban đầu là:`,
 a: ['66, 33, 55, 11, 44, 22', '66, 11, 55, 22, 33, 44', '55, 66, 22, 11, 33, 44', '66, 44, 55, 33, 11, 22'], k: 3,
 e: `Chỉ số 2: 22↔55. Chỉ số 1: 66 đã lớn hơn 33 và 44. Chỉ số 0: 11↔66, rồi 11↔44. Kết quả: 66, 44, 55, 33, 11, 22.`, r: ['S07', 45, 53]},
{n: 2, t: 'sort1', q: `Cho mảng A = {55, 11, 66, 44, 99, 88, 33, 22, 77}. Trạng thái của mảng sau 2 vòng lặp đầu tiên của sắp xếp lựa chọn (Selection Sort) là:`,
 a: ['11, 22, 33, 44, 99, 88, 66, 55, 77', '11, 55, 66, 44, 99, 88, 33, 22, 77', '11, 55, 22, 66, 44, 99, 88, 33, 77', '11, 22, 66, 44, 99, 88, 33, 55, 77'], k: 3,
 e: `Vòng 1: 55↔11. Vòng 2: phần tử nhỏ nhất còn lại là 22, đổi chỗ với 55.`, r: ['S07', 9, 12]},
{n: 3, t: 'bst', q: `Đưa lần lượt các phần tử của A = {55, 66, 11, 44, 77, 99, 88, 22, 33} vào cây AVL. Duyệt cây theo thứ tự trước (preOrder) cho kết quả nào?`,
 a: ['33, 22, 44, 11, 88, 99, 77, 66, 55', '55, 11, 44, 22, 33, 66, 77, 99, 88', '11, 33, 44, 22, 66, 88, 99, 77, 55', '55, 22, 11, 44, 33, 77, 66, 99, 88'], k: 3,
 e: `Chèn 99: nút 66 lệch phải, quay trái, 77 lên thay với con 66 và 99. Chèn 22: nút 11 lệch kiểu phải-trái, quay kép, 22 lên thay với con 11 và 44. Chèn 88, 33 không mất cân bằng.`, r: ['S09', 14, 14]},
{n: 4, t: 'bst', q: `Đưa lần lượt các phần tử của A = {55, 66, 11, 44, 77, 99, 88, 22, 33} vào cây nhị phân tìm kiếm. Duyệt cây theo thứ tự sau (postOrder) cho kết quả nào?`,
 a: ['55, 11, 44, 22, 33, 66, 77, 99, 88', '11, 33, 44, 22, 66, 88, 99, 77, 55', '33, 22, 44, 11, 88, 99, 77, 66, 55', '55, 22, 11, 44, 33, 77, 66, 99, 88'], k: 2,
 e: `Nhánh trái: 11 có con phải 44, 44 có con trái 22, 22 có con phải 33, cho 33, 22, 44, 11. Nhánh phải: 66 → 77 → 99 → 88, cho 88, 99, 77, 66. Cuối cùng là 55.`, r: ['S06', 39, 57]},
{n: 5, t: 'sort2', q: `Cho mảng A = {55, 11, 66, 22, 99, 88, 33, 44, 77}. Trạng thái của mảng sau khi phân đoạn (Partition) lần đầu với chốt là A[0] là:`,
 a: ['33, 11, 44, 22, 55, 88, 99, 66, 77', '44, 33, 22, 11, 55, 88, 99, 66, 77', '66, 99, 88, 77, 55, 44, 33, 22, 11', '33, 11, 44, 22, 55, 99, 88, 66, 77'], k: 0,
 e: `66↔44, rồi 99↔33: 55, 11, 44, 22, 33, 88, 99, 66, 77. j dừng ở 33, đổi với chốt: 33, 11, 44, 22, 55, 88, 99, 66, 77.`, r: ['S07', 33, 35]},
{n: 6, t: 'find', q: `Biến middle được tính bao nhiêu lần khi gọi Search()?`, c: `int A[] = {11, 22, 33, 44, 55, 66, 77, 88, 99};
int x = 66;
int Search() {
  int first = 0, last = 8;
  while (last >= first) {
    int middle = (first + last) / 2;
    int comp = A[middle] - x;
    if (comp == 0) return middle;
    if (comp < 0) first = middle + 1;
    else last = middle - 1;
  }
  return -1;
}`,
 a: ['3', '2', '4', '1'], k: 0,
 e: `middle = 4 (55 < 66), middle = (5 + 8)/2 = 6 (77 > 66), middle = 5 (66). Tính 3 lần.`, r: ['S09', 7, 9]},
{n: 7, t: 'tree', q: `Cây nhị phân được lưu bằng mảng A = {55, 66, 11, 33, 44, 22}. Duyệt cây theo thứ tự giữa (inOrder) cho kết quả nào?`,
 a: ['66, 55, 22, 33, 44, 11', '55, 66, 33, 44, 11, 22', '33, 66, 44, 55, 22, 11', '33, 44, 66, 22, 11, 55'], k: 2,
 e: `Gốc 55, con 66 và 11; con của 66 là 33, 44; con trái của 11 là 22. Duyệt giữa: 33 66 44, 55, 22 11.`, r: ['S06', 34, 38]},
{n: 8, t: 'graph', q: `Đồ thị được lưu trong ma trận kề dưới đây. Thứ tự các nút khi duyệt theo chiều rộng, bắt đầu từ E, là:`, c: `     A  B  C  D  E  F
A    0  0  0  0  0  1
B    0  0  1  0  0  0
C    0  0  0  0  1  0
D    1  1  0  0  0  0
E    1  0  0  1  0  0
F    0  1  0  1  0  0`,
 a: ['E D A F C B', 'E A F B C D', 'B E D A F C', 'E A D F B C'], k: 3,
 e: `E thêm A, D; A thêm F; D thêm B; F không thêm gì; B thêm C. Thứ tự: E A D F B C.`, r: ['S08a', 22, 26]},
{n: 9, t: 'find', q: `Tác dụng của hàm Search dưới đây là gì?`, c: `int Search(int x, int A[], int N) {
  for (int i = 0; i < N; i++) {
    if (x == A[i]) return i;
  }
  return -1;
}`,
 a: ['Tìm vị trí đầu tiên của x trong A', 'Tìm tất cả các vị trí có giá trị bằng x trong A', 'Tìm tất cả các vị trí có giá trị khác x trong A', 'Tìm vị trí cuối cùng của x trong A'], k: 0,
 e: `Hàm duyệt từ đầu mảng và trả về ngay khi gặp x lần đầu.`, r: ['S09', 5, 6]},
{n: 10, t: 'graph', q: `Đồ thị được lưu trong ma trận kề dưới đây. Thứ tự các nút khi duyệt theo chiều sâu, bắt đầu từ B, là:`, c: `     A  B  C  D  E  F
A    0  1  1  0  0  0
B    1  0  0  0  1  0
C    0  0  0  0  0  1
D    0  0  1  0  1  0
E    0  1  0  1  0  0
F    1  0  0  1  0  0`,
 a: ['B A C F D E', 'B D A F C E', 'A E D E F B', 'B C A F D E'], k: 0,
 e: `B → A → C → F → D → E, mỗi bước chọn đỉnh kề chưa thăm đầu tiên theo thứ tự chữ cái.`, r: ['S08a', 30, 34]},
{n: 11, t: 'sq', q: `Dùng cấu trúc dữ liệu nào là tối ưu để kiểm tra các cặp đóng mở ngoặc trong biểu thức?`,
 a: ['Ngăn xếp', 'Đồ thị', 'Cây', 'Hàng đợi'], k: 0,
 e: `Dấu mở gần nhất phải được đóng trước, đúng tính chất vào sau ra trước.`, r: ['S03', 38, 38]},
{n: 12, t: 'path', q: `Đồ thị được lưu trong ma trận trọng số dưới đây (0 là không có cạnh). Thứ tự các cạnh của cây khung nhỏ nhất khi dùng Kruskal là:`, c: `     A  B  C  D  E  F
A    0  2  0  3  3  0
B    2  0  4  2  2  0
C    0  4  0  0  1  4
D    3  2  0  0  0  3
E    3  2  1  0  0  0
F    0  0  4  3  0  0`,
 a: ['CE, AB, BD, BE, DF', 'CE, AB, BD, BE, BC', 'CE, AB, BD, BE, AE', 'CE, AB, BD, BE, AD'], k: 0,
 e: `CE 1, AB 2, BD 2, BE 2 đều nhận. AD 3 và AE 3 tạo chu trình nên bỏ. DF 3 nối được F. Tổng 10.`, r: ['S08b', 6, 11]},
{n: 13, t: 'rec', q: `Tính Fn(8) với hàm sau:`, c: `int Fn(int t) {
  return t < 3 ? 1 : Fn(t - 1) + Fn(t - 2);
}`,
 a: ['13', '34', '55', '21'], k: 3,
 e: `Dãy Fibonacci với hai số đầu bằng 1: 1, 1, 2, 3, 5, 8, 13, 21.`, r: ['S05', 7, 11]},
{n: 14, t: 'cx', q: `Độ phức tạp của đoạn code sau là:`, c: `for (int i = 1; i < N; i *= 2) { }`,
 a: ['O(logN)', 'O(NlogN)', 'O(N)', 'O(N^2)'], k: 0,
 e: `Biến lặp nhân đôi sau mỗi vòng nên số vòng khoảng log₂N.`, r: ['S02', 9, 9]},
{n: 15, t: 'tree', q: `Dùng cấu trúc dữ liệu nào là tối ưu để lưu trữ cơ cấu tổ chức các đơn vị trong ĐHBK Hà Nội?`,
 a: ['Cây', 'Ngăn xếp', 'Đồ thị', 'Hàng đợi'], k: 0,
 e: `Cơ cấu tổ chức có quan hệ cha con phân cấp: trường, khoa/viện, bộ môn.`, r: ['S06', 6, 7]},
]);
