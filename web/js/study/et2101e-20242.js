// Đề cuối kỳ 20242, học phần ET2100, mã đề 168 (75 phút, 30 câu).
STUDY.exam('ET2101E', {id: '20242', name: 'Đề cuối kỳ 20242, mã 168', min: 75, final: 1, file: 'ET2100-168-20242 1.pdf'}, [
{n: 1, t: 'graph', q: `Khi biểu diễn đồ thị thưa (số cạnh nhỏ hơn nhiều lần bình phương số đỉnh), giữa ma trận đỉnh kề và danh sách đỉnh kề, biểu diễn nào thường hiệu quả hơn về không gian lưu trữ?`,
 a: ['Hiệu quả tương đương', 'Ma trận đỉnh kề', 'Danh sách đỉnh kề', 'Tùy thuộc vào số lượng đỉnh'], k: 2,
 e: `Ma trận luôn tốn n² ô dù có ít cạnh. Danh sách kề chỉ lưu các cạnh có thật.`, r: ['S08a', 18, 21]},
{n: 2, t: 'bst', q: `Đưa lần lượt các phần tử của A = {19, 30, 35, 15, 25, 17} vào cây cân bằng AVL. Duyệt cây theo thứ tự sau (postOrder) cho kết quả nào?`,
 a: ['15, 17, 25, 30, 35, 19', '19, 15, 17, 30, 25, 35', '17, 15, 25, 35, 30, 19', '15, 17, 19, 25, 30, 35'], k: 2,
 e: `Chèn 35 thì quay trái, gốc là 30. Chèn 17 làm nút 30 lệch trái 2 mức nên quay phải: 19 làm gốc, con trái 15(–, 17), con phải 30(25, 35). Duyệt sau: 17, 15, 25, 35, 30, 19.`, r: ['S09', 14, 14]},
{n: 3, t: 'graph', q: `Đoạn code dưới đây in ra gì?`, c: `#define MAX 7
int nodeValue[MAX] = {1, 2, 3, 4, 5, 6, 7};
int adj[MAX][MAX] = {{0, 1, 1, 0, 0, 0, 0},
                     {0, 0, 0, 1, 1, 0, 0},
                     {0, 0, 0, 0, 0, 1, 0},
                     {0, 0, 0, 0, 0, 0, 0},
                     {0, 0, 0, 0, 0, 1, 0},
                     {0, 0, 0, 0, 0, 0, 0},
                     {0, 0, 0, 0, 0, 0, 0}};
int visited[MAX], count = 0, sum = 0;
void func(int v) {
  visited[v] = 1; sum += nodeValue[v]; count++;
  for (int i = 0; i < MAX; i++)
    if (adj[v][i] && !visited[i]) func(i);
}
int main() { func(0); printf("%.1f", (float)sum/count); return 0; }`,
 a: ['3.5', '4.0', '5.0', '4.5'], k: 0,
 e: `func duyệt theo chiều sâu từ đỉnh 0. Đỉnh 6 không tới được. Các giá trị thăm: 1, 2, 4, 5, 6, 3, tổng 21, 6 đỉnh, trung bình 3.5.`, r: ['S08a', 30, 38]},
{n: 4, t: 'bst', q: `Đưa lần lượt các phần tử của A = {19, 30, 35, 15, 25, 17, 16} vào cây nhị phân tìm kiếm. Duyệt cây theo thứ tự giữa (inOrder) cho kết quả nào?`,
 a: ['15, 16, 17, 19, 25, 30, 35', '19, 15, 17, 16, 30, 25, 35', '16, 17, 15, 25, 35, 30, 19', '15, 17, 16, 19, 25, 30, 35'], k: 0,
 e: `Duyệt giữa cây nhị phân tìm kiếm luôn cho dãy tăng dần, không cần vẽ cây.`, r: ['S06', 52, 52]},
{n: 5, t: 'sort1', q: `Cho dãy A = 33, 22, 44, 66, 11, 55, 88, 77. Áp dụng sắp xếp chọn, sau khi đưa được 33 về đúng vị trí của nó thì dãy là:`,
 a: ['11, 22, 33, 66, 44, 55, 88, 77', '22, 44, 33, 55, 11, 66, 88, 77', '11, 22, 33, 55, 66, 44, 88, 77', '11, 22, 33, 44, 66, 55, 88, 77'], k: 0,
 e: `Bước 1: đổi 33 với 11 → 11, 22, 44, 66, 33, ... Bước 2: 22 đã đúng chỗ. Bước 3: đổi 44 với 33 → 11, 22, 33, 66, 44, 55, 88, 77.`, r: ['S07', 9, 12]},
{n: 6, t: 'tree', q: `Đưa lần lượt các phần tử của A = {19, 30, 35, 15, 25, 17, 16} vào cây nhị phân hoàn chỉnh. Duyệt cây theo thứ tự trước (preOrder) cho kết quả nào?`,
 a: ['19, 30, 35, 15, 25, 17, 16', '15, 30, 25, 19, 17, 35, 16', '19, 30, 15, 25, 35, 17, 16', '15, 25, 30, 17, 16, 35, 19'], k: 2,
 e: `Cây hoàn chỉnh điền theo từng mức: 19; 30, 35; 15, 25, 17, 16. Duyệt trước: 19, 30, 15, 25, 35, 17, 16.`, r: ['S06', 32, 37]},
{n: 7, t: 'sq', q: `Cấu trúc nào thường được dùng để lưu các bệnh nhân cấp cứu?`,
 a: ['danh sách liên kết 2 chiều', 'danh sách liên kết 1 chiều', 'queue có ưu tiên', 'stack có ưu tiên'], k: 2,
 e: `Bệnh nhân nặng hơn được khám trước, nên cần hàng đợi lấy ra theo mức ưu tiên.`, r: ['S03', 33, 33]},
{n: 8, t: 'tree', q: `Cho biểu thức 2*x + 3*y - 5/z - 4. Dựng cây biểu thức rồi duyệt theo thứ tự sau thì được:`,
 a: ['x 2 * y 3 * + z 5 / – 4 –', '2 x * 3 y * + 5 z / - 4 -', '2 x * + 3 y * - 5 z / 4 -', '2 * x + 3 * y - 5 / z – 4'], k: 1,
 e: `Biểu thức là ((2*x + 3*y) − 5/z) − 4. Duyệt sau: 2 x * 3 y * + 5 z / - 4 -.`, r: ['S06', 73, 74]},
{n: 9, t: 'graph', q: `Đồ thị được lưu trong ma trận đỉnh kề dưới đây. Thứ tự các nút khi duyệt theo chiều rộng, bắt đầu từ A, là:`, c: `     A  B  C  D  E  F
A    0  1  1  0  0  0
B    0  0  0  0  1  0
C    0  0  0  1  0  0
D    0  0  0  0  0  1
E    0  0  0  0  0  1
F    0  0  0  0  0  0`,
 a: ['A, C, D, F, B, E', 'A, B, E, C, D, F', 'A, C, B, D, E, F', 'A, B, C, E, D, F'], k: 3,
 e: `Lấy A thêm B, C; lấy B thêm E; lấy C thêm D; lấy E thêm F. Thứ tự: A, B, C, E, D, F. (Xét C trước B thì được A, C, B, D, E, F, cũng là một phương án của đề; đề ngầm hiểu xét theo thứ tự chữ cái.)`, r: ['S08a', 22, 26]},
{n: 10, t: 'cx', q: `Độ phức tạp tính toán của hàm dưới đây là:`, c: `int func(int n) {
  if (n <= 1) return 1;
  return func(n / 2) + 1;
}`,
 a: ['O(nlog(n))', 'O(1)', 'O(log(n))', 'O(n)'], k: 2,
 e: `Mỗi lần gọi, n giảm một nửa và chỉ gọi đệ quy một lần, nên có khoảng log₂n lần gọi.`, r: ['S02', 9, 10]},
{n: 11, t: 'find', q: `Cho dãy khóa A = [7, 12, 18, 23, 29, 34, 40, 46, 53]. Tìm kiếm nhị phân phải so sánh với bao nhiêu phần tử thì thấy 18?`,
 a: ['1', '2', '4', '3'], k: 3,
 e: `m = 4 (29), m = 1 (12), m = 2 (18). Tổng cộng 3 phần tử.`, r: ['S09', 7, 9]},
{n: 12, t: 'sort2', q: `Cho dãy A = 44, 55, 33, 22, 11, 66, 88, 77. Áp dụng vun đống ban đầu cho dãy này thì được:`,
 a: ['88, 77, 66, 55, 11, 44, 33, 22', '88, 77, 66, 55, 44, 33, 22, 11', '88, 66, 77, 55, 11, 44, 33, 22', '88, 77, 66, 55, 44, 11, 33, 22'], k: 0,
 e: `Vun từ chỉ số 3 về 0. 22↔77; 33↔88; 55↔77; rồi 44↔88 và 44↔66. Kết quả: 88, 77, 66, 55, 11, 44, 33, 22.`, r: ['S07', 45, 53]},
{n: 13, t: 'bst', q: `Đoạn code dưới đây in ra gì? (insertTree chèn một khóa vào cây nhị phân tìm kiếm.)`, c: `int checkTree(Node* Root) {
  if (Root == NULL || (Root->LP == NULL && Root->RP == NULL)) return 1;
  if (Root->LP && Root->RP) return 0;
  if (Root->RP) return checkTree(Root->RP);
  return 0;
}
int main() {
  Node* root; initialBST(root);
  insertTree(root, 31); insertTree(root, 15);
  insertTree(root, 10); insertTree(root, 8);
  printf("%d", checkTree(root));
}`,
 a: ['false', '1', '0', 'true'], k: 2,
 e: `Nút 31 chỉ có con trái. Hàm chỉ đi tiếp khi nút có con phải, nên rơi xuống return 0. Hàm này kiểm tra cây có suy biến về bên phải hay không.`, r: ['S06', 30, 30]},
{n: 14, t: 'bst', q: `Trong trường hợp trung bình, độ phức tạp của thao tác chèn một phần tử vào cây nhị phân tìm kiếm đã có n phần tử là:`,
 a: ['O(n)', 'O(n^2)', 'O(1)', 'O(log(n))'], k: 3,
 e: `Chèn phải đi từ gốc xuống lá, trung bình dài khoảng log₂n. Trường hợp xấu nhất (cây suy biến) mới là O(n).`, r: ['S09', 12, 14]},
{n: 15, t: 'arr', q: `Cấu trúc nào không thuộc nhóm danh sách tuyến tính?`,
 a: ['queue', 'danh sách liên kết', 'cây nhị phân', 'stack'], k: 2,
 e: `Cây là cấu trúc phi tuyến, phân cấp. Ba cấu trúc còn lại đều là danh sách tuyến tính.`, r: ['S06', 2, 4]},
{n: 16, t: 'll', q: `Đoạn code dưới đây được dùng trong cấu trúc dữ liệu nào?`, c: `Node *p = new Node(v);
if (tail == null)
  head = p;
else
  tail->Next = p;
tail = p;`,
 a: ['danh sách liên kết 1 chiều', 'queue lưu trữ bằng mảng', 'stack lưu trữ bằng mảng', 'danh sách liên kết 2 chiều'], k: 0,
 e: `Nút mới chỉ được nối qua một con trỏ Next, không có con trỏ về nút trước, nên là danh sách liên kết một chiều (thao tác thêm vào cuối).`, r: ['S04', 9, 13]},
{n: 17, t: 'll', q: `Đoạn code dưới đây in ra gì?`, c: `int V[] = {3, 2, 9, 1, 8, 5, 7, 4, 6};
list<int> lst;
for (int i = 0; i < 9; i++) {
  if (V[i] % 2 != 0) lst.push_back(V[i]);
  else               lst.push_front(V[i]);
}
for (int x : lst) cout << x;`,
 a: ['751932846', '648239157', '6482', '75193'], k: 1,
 e: `Số lẻ thêm vào cuối theo thứ tự 3 9 1 5 7. Số chẵn thêm vào đầu nên bị đảo thứ tự: 6 4 8 2. Kết quả 648239157.`, r: ['S04', 10, 14]},
{n: 18, t: 'arr', q: `Cho mảng char c[] = {9, 8, 7, 6, 5, 4, 3, 2}. Biết địa chỉ của c[6] là 0x7FAB. Địa chỉ của c[3] là:`,
 a: ['0x7FA7', '0x7FAA', '0x7FA8', '0x7FA5'], k: 2,
 e: `Mỗi phần tử char chiếm 1 byte: 0x7FAB − 3 = 0x7FA8.`, r: ['S03', 5, 7]},
{n: 19, t: 'sq', q: `Cấu trúc nào thường được dùng trong cơ chế back-forward của trình duyệt web?`,
 a: ['đồ thị', 'stack', 'cây nhị phân', 'queue'], k: 1,
 e: `Trang vừa rời đi sau cùng là trang được quay lại đầu tiên: vào sau ra trước.`, r: ['S03', 38, 38]},
{n: 20, t: 'sort1', q: `Cho dãy A = 11, 22, 44, 33. Thuật toán nào chạy nhanh nhất khi sắp xếp dãy này tăng dần?`,
 a: ['Sắp xếp chèn', 'Sắp xếp nổi bọt', 'Sắp xếp nhanh', 'Sắp xếp lựa chọn'], k: 0,
 e: `Dãy gần như đã sắp xếp là trường hợp tốt của sắp xếp chèn: chỉ khoảng n − 1 phép so sánh và một lần dịch.`, r: ['S07', 25, 25]},
{n: 21, t: 'rec', q: `Tính func(9) với hàm sau:`, c: `int func(int n) {
  if (n <= 1) return 1;
  if (n % 2 == 0) return func(n / 2) + 1;
  return func(n / 2) + func(n / 3);
}`,
 a: ['5', '4', '6', '3'], k: 0,
 e: `func(9) = func(4) + func(3). func(4) = func(2) + 1 = 3. func(3) = func(1) + func(1) = 2. Tổng bằng 5.`, r: ['S05', 11, 19]},
{n: 22, t: 'sort1', q: `Cho dãy A = 44, 55, 33, 22, 11, 66, 88, 77. Áp dụng sắp xếp chèn, sau khi đưa được 33 về đúng vị trí của nó trong dãy đã sắp thì dãy là:`,
 a: ['44, 22, 33, 55, 11, 66, 88, 77', '11, 22, 33, 55, 44, 66, 88, 77', '44, 55, 33, 22, 11, 66, 88, 77', '11, 22, 33, 44, 55, 66, 88, 77'], k: 3,
 e: `Vị trí cuối cùng của 33 là thứ 3. Nó chỉ tới đó khi đã chèn xong cả 22 và 11: 11, 22, 33, 44, 55, 66, 88, 77.`, r: ['S07', 20, 24]},
{n: 23, t: 'path', q: `Đồ thị được lưu bởi ma trận trọng số dưới đây. Thứ tự các đỉnh lần lượt được chọn khi tìm đường đi ngắn nhất từ A tới các đỉnh còn lại bằng Dijkstra là:`, c: `     A  B  C  D  E  F
A    -  2  -  1  -  -
B    2  -  4  2  3  -
C    -  4  -  -  -  1
D    1  2  -  -  5  -
E    -  3  -  5  -  2
F    -  -  1  -  2  -`,
 a: ['A, D, B, C, F, E', 'A, B, D, C, E, F', 'A, D, B, C, E, F', 'A, D, B, E, C, F'], k: 3,
 e: `d(D) = 1, d(B) = 2, d(E) = 2 + 3 = 5, d(C) = 2 + 4 = 6, d(F) = 7. Chọn theo d tăng dần: A, D, B, E, C, F.`, r: ['S08b', 13, 26]},
{n: 24, t: 'graph', q: `Đồ thị được lưu trong ma trận đỉnh kề dưới đây. Thứ tự các nút khi duyệt theo chiều sâu, bắt đầu từ A (xét đỉnh kề theo thứ tự chữ cái), là:`, c: `     A  B  C  D  E  F
A    0  1  1  0  0  0
B    0  0  0  1  1  0
C    0  0  0  0  0  1
D    0  0  0  0  0  1
E    0  0  0  0  0  1
F    0  0  0  0  0  0`,
 a: ['A, B, D, F, E, C', 'A, B, C, F, E, D', 'A, B, E, F, D, C', 'A, C, B, D, E, F'], k: 0,
 e: `A → B → D → F, quay lui về B sang E, quay lui về A sang C.`, r: ['S08a', 30, 34]},
{n: 25, t: 'sort2', q: `Cho dãy A = 44, 55, 33, 22, 11, 66, 88, 77. Áp dụng phân đoạn lần đầu tiên (chốt là phần tử đầu) cho dãy này thì được:`,
 a: ['22, 11, 33, 44, 55, 88, 66, 77', '11, 22, 33, 44, 55, 66, 88, 77', '22, 11, 33, 44, 55, 66, 88, 77', '11, 22, 33, 44, 55, 66, 77, 88'], k: 2,
 e: `i dừng ở 55, j dừng ở 11, đổi chỗ: 44, 11, 33, 22, 55, ... i dừng ở 55, j dừng ở 22 thì i > j. Đổi chốt với 22: 22, 11, 33, 44, 55, 66, 88, 77.`, r: ['S07', 33, 35]},
{n: 26, t: 'path', q: `Đồ thị được lưu bởi ma trận trọng số dưới đây. Thứ tự các cạnh của cây khung nhỏ nhất khi dùng Kruskal là:`, c: `     A  B  C  D  E  F
A    -  2  -  3  -  -
B    2  -  4  -  6  -
C    -  4  -  5  -  1
D    3  -  5  -  7  -
E    -  6  -  7  -  8
F    -  -  1  -  8  -`,
 a: ['FC, AB, AD, BC, CD', 'FC, AB, AD, CB, BE', 'FC, AD, BC, BE, EF', 'AB, BC, AD, FC, EF'], k: 1,
 e: `Cạnh tăng dần: CF 1, AB 2, AD 3, BC 4, CD 5 (tạo chu trình, bỏ), BE 6. Tổng 16.`, r: ['S08b', 6, 11]},
{n: 27, t: 'sort1', q: `Cho dãy A = 33, 22, 44, 66, 11, 55, 88, 77. Áp dụng sắp xếp nổi bọt, sau khi đưa được 33 về đúng vị trí của nó thì dãy là:`,
 a: ['11, 22, 33, 44, 66, 55, 88, 77', '11, 22, 33, 44, 55, 66, 77, 88', '22, 11, 33, 66, 44, 55, 88, 77', '11, 22, 33, 66, 11, 55, 88, 77'], k: 1,
 e: `Lượt 1 (từ cuối lên): 11, 33, 22, 44, 66, 55, 77, 88. Lượt 2: 66↔55 rồi 33↔22, được 11, 22, 33, 44, 55, 66, 77, 88.`, r: ['S07', 14, 18]},
{n: 28, t: 'sort2', q: `Cho dãy A = 33, 44, 55, 22, 11, 88, 66, 77. Áp dụng sắp xếp vun đống, ngay sau khi đưa 66 về đúng vị trí thì được dãy:`,
 a: ['33, 55, 22, 44, 11, 66, 77, 88', '11, 44, 55, 22, 33, 66, 77, 88', '11, 22, 33, 44, 55, 66, 77, 88', '33, 44, 55, 22, 11, 66, 77, 88'], k: 3,
 e: `Đống ban đầu: 88, 77, 66, 44, 11, 55, 33, 22. Đưa 88 rồi 77 về cuối và vun lại, được 66, 44, 55, 22, 11, 33 | 77, 88. Đổi 66 với 33: 33, 44, 55, 22, 11, 66, 77, 88.`, r: ['S07', 54, 57]},
{n: 29, t: 'rec', q: `Hàm count được gọi bao nhiêu lần khi n = 4?`, c: `int count(int n) {
  if (n <= 1) return 1;
  return count(n - 1) + count(n - 1);
}`,
 a: ['15', '8', '16', '7'], k: 0,
 e: `Mỗi lần gọi sinh ra 2 lần gọi mới cho đến khi n = 1: 1 + 2 + 4 + 8 = 15.`, r: ['S05', 11, 19]},
{n: 30, t: 'sq', q: `Đoạn code dưới đây in ra gì?`, c: `stack<int> s;
char txt[] = "(1+2)*(6-4)";
int main() {
  for (int i = 0; char c = txt[i]; i++) {
    if (c == '(') s.push(i);
    else if (c == ')') {
      if (s.empty()) { cout << "error"; break; }
      cout << s.top() << i;
      s.pop();
    }
  }
  if (!s.empty()) cout << "error";
}`,
 a: ['06410', '15010', '04610', '04error'], k: 2,
 e: `Dấu ngoặc mở ở vị trí 0 khớp với đóng ở 4, mở ở 6 khớp với đóng ở 10. In liền nhau: 0 4 6 10.`, r: ['S03', 38, 43]},
]);
