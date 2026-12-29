// Đề cuối kỳ 20241, học phần ET2100, mã đề 169 (75 phút, 30 câu).
// Bỏ câu 21 vì đề không cho đáp án và có nhiều cách hiểu.
STUDY.exam('ET2101E', {id: '20241', name: 'Đề cuối kỳ 20241, mã 169', min: 75, final: 1, file: 'ET2100-169-20241-signed.pdf'}, [
{n: 1, t: 'sq', q: `Hàng đợi có kích thước N = 6, đang chứa <11, 22, 33, 44, 55>. Thêm (enQueue) lần lượt 66 và 77, sau đó lấy ra (deQueue) 3 phần tử. Hàng đợi còn lại những phần tử nào?`,
 a: ['44, 55, 66', '11, 22, 33, 44', '44, 55, 66, 77', '11, 22, 33'], k: 0,
 e: `Thêm 66 thì hàng đợi đủ 6 phần tử, nên không thêm được 77. Lấy ra theo thứ tự vào trước ra trước: 11, 22, 33. Còn 44, 55, 66.`, r: ['S04', 28, 32]},
{n: 2, t: 'find', q: `Cho dãy khóa A = [11, 13, 16, 22, 28, 35, 41, 47, 49]. Tìm kiếm nhị phân phải so sánh với bao nhiêu phần tử thì thấy 22?`,
 a: ['4', '6', '1', '5'], k: 0,
 e: `Chỉ số giữa lần lượt: m = 4 (28), m = 1 (13), m = 2 (16), m = 3 (22). Tổng cộng 4 phần tử.`, r: ['S09', 7, 9]},
{n: 3, t: 'tree', q: `Cho cây tổng quát A(B, C(E(J, K), F), D(G, H, I)). Ký hiệu X(Y, Z, T) nghĩa là nút X có 3 con lần lượt là Y, Z, T. Duyệt cây theo thứ tự sau cho kết quả nào?`,
 a: ['BJKEFCGHIDA', 'BJKFCEGHIDA', 'BJKIECGHFDA', 'BJKEFCHIDAG'], k: 0,
 e: `Thứ tự sau: thăm hết các con từ trái sang phải rồi mới thăm cha. B; rồi J K E, F, C; rồi G H I, D; cuối cùng là A.`, r: ['S06', 24, 25]},
{n: 4, t: 'rec', q: `Tính func(10) với hàm sau:`, c: `int func(int n) { return (n <= 2) ? 1 : func(n/2) + func(n/3); }`,
 a: ['4', '3', '2', '5'], k: 0,
 e: `func(10) = func(5) + func(3). func(5) = func(2) + func(1) = 2. func(3) = func(1) + func(1) = 2. Tổng bằng 4.`, r: ['S05', 11, 19]},
{n: 5, t: 'bst', q: `Đưa lần lượt các phần tử của A = {40, 60, 20, 50, 90, 80, 70, 10, 30} vào cây nhị phân tìm kiếm. Duyệt cây theo thứ tự sau (postOrder) cho kết quả nào?`,
 a: ['10, 20, 30, 40, 50, 60, 70, 80, 90', '10, 30, 20, 40, 50, 60, 70, 80, 90', '10, 30, 20, 70, 80, 90, 50, 60, 40', '10, 30, 20, 50, 70, 80, 90, 60, 40'], k: 3,
 e: `Gốc 40. Cây con trái 20(10, 30) cho 10, 30, 20. Cây con phải 60 có con trái 50 và con phải 90(80(70)), cho 50, 70, 80, 90, 60. Cuối cùng là 40.`, r: ['S06', 39, 57]},
{n: 6, t: 'bst', q: `Đoạn chương trình dưới đây in ra gì?`, c: `void hienThi(Node* root) {
  if (root == NULL) return;
  cout << root->key << "\\t";
  hienThi(root->LP); hienThi(root->RP);
}
void DelNode(Node*& P) {
  Node *Q, *R;
  if (P->LP == NULL)      { Q = P; P = P->RP; }
  else if (P->RP == NULL) { Q = P; P = P->LP; }
  else {
    Q = P->RP;
    if (Q->LP == NULL) { P->key = Q->key; P->RP = Q->RP; }
    else {
      do { R = Q; Q = Q->LP; } while (Q->LP != NULL);
      P->key = Q->key; R->LP = Q->RP;
    }
  }
  delete Q;
}
// insertT: chèn vào BST; DeleteT: tìm nút có khóa x rồi gọi DelNode
int a[] = {56, 99, 23, 48, 34, 11, 65, 19, 4};
for (int i = 0; i < 9; i++) insertT(T, a[i]);
DeleteT(T, 23); hienThi(T);`,
 a: ['56, 19, 99, 11, 48, 65, 4, 34', '56, 19, 11, 4, 48, 34, 99, 65', '56, 34, 11, 4, 19, 48, 99, 65', '56, 34, 99, 11, 48, 65, 4, 19'], k: 2,
 e: `Nút 23 có hai con. Hàm lấy nút trái nhất của cây con phải (34) thay cho 23. hienThi duyệt theo thứ tự trước: 56, 34, 11, 4, 19, 48, 99, 65. Lưu ý slide thay bằng nút phải nhất của cây con trái, còn đề này thay bằng nút trái nhất của cây con phải.`, r: ['S06', 58, 61]},
{n: 7, t: 'path', q: `Đồ thị được lưu bằng ma trận trọng số dưới đây. Thứ tự các cạnh của cây khung nhỏ nhất khi dùng Kruskal là:`, c: `     A  B  C  D  E  F
A    -  3  -  4  -  -
B    3  -  6  4  7  5
C    -  6  -  -  -  7
D    4  4  -  -  4  -
E    -  7  -  4  -  8
F    -  5  7  -  8  -`,
 a: ['AB, AD, DB, BC, BF', 'AB, AD, BF, DE, BC', 'AB, AD, DE, BF, BC', 'AB, AD, BD, DE, BF'], k: 2,
 e: `Xếp cạnh tăng dần: AB 3, AD 4, BD 4, DE 4, BF 5, BC 6. Bỏ BD vì tạo chu trình A-B-D. Lấy AB, AD, DE, BF, BC, tổng 22.`, r: ['S08b', 6, 11]},
{n: 8, t: 'bst', q: `Đưa lần lượt các phần tử của A = {40, 60, 20, 50, 80, 90, 70, 10, 30} vào cây AVL. Duyệt cây theo thứ tự trước (preOrder) cho kết quả nào?`,
 a: ['40, 20, 10, 30, 60, 50, 80, 70, 90', '10, 20, 30, 40, 50, 60, 70, 80, 90', '10, 30, 20, 50, 40, 70, 90, 80, 60', '60, 40, 20, 10, 30, 50, 80, 70, 90'], k: 3,
 e: `Sau khi chèn 90, nút 40 lệch phải 2 mức nên quay trái: 60 lên làm gốc, 50 chuyển sang làm con phải của 40. Chèn tiếp 70, 10, 30 không mất cân bằng. Duyệt trước: 60, 40, 20, 10, 30, 50, 80, 70, 90.`, r: ['S09', 14, 14]},
{n: 9, t: 'arr', q: `Đoạn chương trình dưới đây in ra gì?`, c: `typedef struct { int elements[100]; int size; } ArrayList;
void func1(ArrayList* list, int index, int element) {
  for (int i = list->size; i > index; i--)
    list->elements[i] = list->elements[i - 1];
  list->elements[index] = element; list->size++;
}
void func2(ArrayList* list, int index) {
  for (int i = index; i < list->size - 1; i++)
    list->elements[i] = list->elements[i + 1];
  list->size--;
}
int main() {
  ArrayList list; list.size = 0;
  func1(&list, 0, 11); func1(&list, 1, 22);
  func1(&list, 2, 33); func1(&list, 1, 44);
  func1(&list, 2, 55); func2(&list, 1);
  display(&list);
}`,
 a: ['22, 33, 44, 55', '11, 55, 22, 33', '11, 33, 44, 55', '11, 22, 33, 44'], k: 1,
 e: `func1 chèn vào vị trí index, func2 xóa tại index. [11, 22, 33] → chèn 44 vào vị trí 1: [11, 44, 22, 33] → chèn 55 vào vị trí 2: [11, 44, 55, 22, 33] → xóa vị trí 1: [11, 55, 22, 33].`, r: ['S03', 28, 31]},
{n: 10, t: 'path', q: `Với đồ thị dưới đây, thứ tự các đỉnh lần lượt được chọn khi tìm đường đi ngắn nhất từ A tới tất cả các đỉnh còn lại là:`, c: `     A  B  C  D  E  F
A    -  3  -  4  -  -
B    3  -  6  4  7  5
C    -  6  -  -  -  7
D    4  4  -  -  4  -
E    -  7  -  4  -  8
F    -  5  7  -  8  -`,
 a: ['A, B, C, D, E, F', 'A, B, D, C, E, F', 'A, B, D, E, F, C', 'A, B, D, E, C, F'], k: 2,
 e: `Dijkstra: d(B) = 3, d(D) = 4, d(E) = 4 + 4 = 8, d(F) = 3 + 5 = 8, d(C) = 3 + 6 = 9. Chọn theo d tăng dần; E và F bằng nhau thì lấy E trước.`, r: ['S08b', 13, 26]},
{n: 11, t: 'tree', q: `Biểu thức 6*x + (3*y – 2/z)*4 được biểu diễn bằng cây nhị phân có gốc là +. Ký pháp hậu tố của biểu thức là:`,
 a: ['6 x * 3 y * 2 z / - 4 + *', '6 x * 3 y / 2 z * 4 - * +', '6 x * 3 y * 2 z / - 4 * +', '6 x 3 y * * 2 z / - 4 * +'], k: 2,
 e: `Duyệt cây biểu thức theo thứ tự sau: vế trái 6 x *; vế phải là (3 y * 2 z / -) rồi 4 *; gốc + đứng cuối.`, r: ['S06', 73, 74]},
{n: 12, t: 'graph', q: `Đồ thị có hướng được lưu trong ma trận kề dưới đây. Thứ tự các nút khi duyệt theo chiều sâu, bắt đầu từ A, là:`, c: `     A  B  C  D  E  F
A    0  1  0  0  1  0
B    0  0  1  0  1  1
C    0  0  0  0  0  1
D    1  0  0  0  0  0
E    0  0  0  1  0  1
F    0  0  0  0  0  0`,
 a: ['A, B, C, F, D, E hoặc A, E, F, B, C, D', 'A, B, C, F, E, D hoặc A, E, F, D, B, C', 'A, E, D, B, C, F hoặc A, B, C, F, D, E'], k: 1,
 e: `Đi A → B → C → F rồi hết đường, quay lui về B, sang E → D. Nếu chọn E trước: A → E → F, quay lui về E, sang D, quay về A, sang B → C.`, r: ['S08a', 30, 34]},
{n: 13, t: 'll', q: `Cho một con trỏ trỏ tới nút X trong danh sách liên kết đơn. Chỉ có con trỏ đó, không có con trỏ tới nút đầu, có thể xóa nút X không?`,
 a: ['Có thể, nếu X không phải là nút đầu tiên', 'Có thể, nếu X không phải là nút cuối', 'Có thể, nếu kích thước danh sách là số chẵn', 'Có thể, nếu kích thước danh sách là số lẻ'], k: 1,
 e: `Chép dữ liệu của nút đứng sau vào X rồi xóa nút đứng sau. Cách này cần có nút đứng sau, nên X không được là nút cuối.`, r: ['S04', 16, 17]},
{n: 14, t: 'arr', q: `Cho mảng char a[] = {1, 2, 3, 4, 5, 6}. Biết &a[4] = 0x1118. Địa chỉ của a[1] là:`,
 a: ['0x1112', '0x1113', '0x1114', '0x1115'], k: 3,
 e: `Mỗi phần tử kiểu char chiếm 1 byte. a[1] đứng trước a[4] ba phần tử: 0x1118 − 3 = 0x1115.`, r: ['S03', 5, 7]},
{n: 15, t: 'sort2', q: `Trạng thái của mảng A = {55, 66, 11, 77, 22, 99, 88} sau khi thực hiện giải thuật phân đoạn lần đầu tiên (chốt là phần tử đầu) là:`,
 a: ['11, 22, 55, 66, 77, 88, 99', '11, 22, 55, 77, 66, 99, 88', '55, 22, 11, 77, 66, 99, 88', '22, 11, 55, 77, 66, 99, 88'], k: 1,
 e: `Chốt 55. i dừng ở 66, j dừng ở 22, đổi chỗ: 55, 22, 11, 77, 66, 99, 88. i dừng ở 77, j dừng ở 11 thì i > j. Đổi chốt với 11: 11, 22, 55, 77, 66, 99, 88.`, r: ['S07', 33, 35]},
{n: 16, t: 'sort1', q: `Trạng thái của mảng A = {95, 65, 15, 45, 35, 25} sau bước lặp thứ nhất của sắp xếp nổi bọt (Bubble Sort) là:`,
 a: ['15, 95, 65, 25, 45, 35', '95, 65, 15, 25, 45, 35', '15, 95, 65, 45, 35, 25', '95, 65, 15, 45, 25, 35'], k: 0,
 e: `Theo slide, mỗi lượt so sánh từ cuối dãy lên đầu. 25 vượt 35 và 45, rồi 15 vượt 65 và 95. Kết quả: 15, 95, 65, 25, 45, 35.`, r: ['S07', 14, 18]},
{n: 17, t: 'll', q: `Trong danh sách liên kết kép (Doubly Linked List), độ phức tạp để xóa một phần tử giữa danh sách khi đã biết con trỏ tới phần tử đó là:`,
 a: ['O(n)', 'O(1)', 'O(n^2)', 'O(log(n))'], k: 1,
 e: `Nút có sẵn con trỏ tới nút trước và nút sau, chỉ cần nối hai nút đó với nhau, không phải duyệt danh sách.`, r: ['S04', 19, 21]},
{n: 18, t: 'sort2', q: `Cho mảng A = {95, 35, 15, 45, 65, 25}. Trạng thái của mảng sau khi vun đống cây ban đầu (max heap) là:`,
 a: ['95, 65, 45, 35, 25, 15', '95, 35, 25, 45, 65, 15', '95, 65, 25, 45, 35, 15', '15, 25, 35, 45, 65, 95'], k: 2,
 e: `Vun từ nút trong ngoài cùng. Chỉ số 2: 15 đổi với 25. Chỉ số 1: 35 đổi với con lớn nhất 65. Chỉ số 0: 95 đã lớn nhất. Kết quả: 95, 65, 25, 45, 35, 15.`, r: ['S07', 45, 53]},
{n: 19, t: 'sq', q: `Ngăn xếp có kích thước N = 6, các phần tử được thêm theo thứ tự <11, 22, 33, 44, 55>. Push lần lượt 66, 77 rồi Pop 3 phần tử. Ngăn xếp còn lại:`,
 a: ['11, 22, 33, 44', '44, 55, 66, 77', '44, 55, 66', '11, 22, 33'], k: 3,
 e: `Push 66 thì ngăn xếp đầy, không Push được 77. Pop lần lượt 66, 55, 44. Còn 11, 22, 33.`, r: ['S03', 38, 43]},
{n: 20, t: 'sort1', q: `Trạng thái của mảng A = {95, 65, 15, 45, 35, 25} sau bước lặp thứ hai của sắp xếp chọn (Selection Sort) là:`,
 a: ['15, 25, 95, 45, 35, 65', '15, 95, 65, 45, 35, 25', '15, 25, 35, 45, 65, 95', '15, 65, 95, 45, 35, 25'], k: 0,
 e: `Bước 1: 15 đổi chỗ với 95, được 15, 65, 95, 45, 35, 25. Bước 2: nhỏ nhất phần còn lại là 25, đổi chỗ với 65, được 15, 25, 95, 45, 35, 65.`, r: ['S07', 9, 12]},
{n: 22, t: 'll', q: `Chèn lần lượt vào đầu danh sách các phần tử [1, 6, 3, 7], sau đó gọi func. Duyệt danh sách trả về từ đầu đến cuối thì được thứ tự nào?`, c: `struct Node* func(struct Node* head) {
  struct Node *prev = NULL, *current = head, *next = NULL;
  while (current != NULL) {
    next = current->next;
    current->next = prev;
    prev = current;
    current = next;
  }
  return prev;
}`,
 a: ['7 1 3 6', '1 6 3 7', '7 3 6 1', '3 7 1 6'], k: 1,
 e: `Chèn vào đầu nên danh sách là 7 → 3 → 6 → 1. func đảo ngược danh sách, được 1 → 6 → 3 → 7.`, r: ['S04', 9, 18]},
{n: 23, t: 'graph', q: `Khi dùng danh sách kề (Adjacency List) để lưu đồ thị G = (V, E), độ phức tạp để kiểm tra có cạnh nối giữa hai đỉnh hay không là:`,
 a: ['O(log(V))', 'O(V)', 'O(1)', 'O(E)'], k: 1,
 e: `Phải duyệt danh sách kề của một đỉnh, danh sách này dài nhất là V − 1 nút. Với ma trận kề thì chỉ cần O(1).`, r: ['S08a', 19, 21]},
{n: 24, t: 'find', q: `Khi nào tìm kiếm nhị phân không hiệu quả hơn tìm kiếm tuần tự (linear search)?`,
 a: ['Khi mảng có số lượng phần tử rất ít', 'Khi mảng đã được sắp xếp', 'Khi số lượng phần tử trong mảng rất lớn', 'Tất cả đều sai'], k: 0,
 e: `Với rất ít phần tử, tìm tuần tự chỉ mất vài phép so sánh và không cần sắp xếp trước, nên tìm nhị phân không có lợi hơn.`, r: ['S09', 5, 9]},
{n: 25, t: 'sort1', q: `Trạng thái của mảng A = {95, 65, 15, 45, 35, 25} sau bước lặp thứ nhất của sắp xếp chèn (Insertion Sort) là:`,
 a: ['15, 95, 65, 45, 35, 25', '15, 65, 95, 45, 35, 25', '65, 95, 15, 45, 35, 25', '15, 25, 35, 45, 65, 95'], k: 2,
 e: `Phần đã sắp ban đầu là {95}. Bước 1 chèn 65 vào trước 95, các phần tử còn lại giữ nguyên.`, r: ['S07', 20, 24]},
{n: 26, t: 'tree', q: `Chèn các phần tử [6 1 2 5 7 9 3] vào cây nhị phân (lần lượt theo từng mức), rồi duyệt theo thứ tự giữa. Trật tự thăm các nút là:`,
 a: ['5 1 7 9 6 2 3', '5 1 7 6 9 2 3', '1 5 7 6 2 9 3', '5 1 7 6 2 9 3'], k: 1,
 e: `Cây theo mức: gốc 6, con 1 và 2; con của 1 là 5, 7; con của 2 là 9, 3. Duyệt giữa: 5 1 7, 6, 9 2 3. Đây là cây nhị phân thường, không phải cây tìm kiếm.`, r: ['S06', 32, 38]},
{n: 27, t: 'll', q: `Đoạn chương trình dưới đây in ra gì?`, c: `void insertList(LinkedList& H, int K) {
  Pnode newNode = new Node;
  newNode->info = K; newNode->next = NULL;
  if (H == NULL) H = newNode;
  else { newNode->next = H; H = newNode; }
}
void deleteList(LinkedList& H) {
  if (H == NULL) return;
  if (H->next == NULL) { delete H; H = NULL; return; }
  Pnode ptr = H;
  while (ptr->next->next != NULL) ptr = ptr->next;
  delete ptr->next; ptr->next = NULL;
}
int main() {
  LinkedList h = NULL;
  insertList(h, 11); insertList(h, 22); insertList(h, 33);
  insertList(h, 44); insertList(h, 55);
  deleteList(h); displayList(h);
}`,
 a: ['22->33->44->55->NULL', '11->22->33->44->NULL', '55->44->33->22->NULL', '44->33->22->11->NULL'], k: 2,
 e: `insertList chèn vào đầu nên danh sách là 55, 44, 33, 22, 11. deleteList xóa nút cuối (11). Còn 55, 44, 33, 22.`, r: ['S04', 12, 17]},
{n: 28, t: 'graph', q: `Đồ thị có hướng được lưu trong ma trận kề dưới đây. Thứ tự các nút khi duyệt theo chiều rộng, bắt đầu từ A, là:`, c: `     A  B  C  D  E  F
A    0  1  0  0  1  0
B    0  0  1  0  1  1
C    0  0  0  0  0  1
D    1  0  0  0  0  0
E    0  0  0  1  0  1
F    0  0  0  0  0  0`,
 a: ['A, B, E, D, C, F', 'A, B, E, C, F, D', 'A, B, C, F, E, D', 'A, B, E, C, D, F'], k: 1,
 e: `Hàng đợi: A; lấy A, thêm B, E; lấy B, thêm C, F; lấy E, thêm D. Thứ tự ra: A, B, E, C, F, D.`, r: ['S08a', 22, 26]},
{n: 29, t: 'cx', q: `Độ phức tạp của đoạn code sau là:`, c: `for (int i = N; i > 1; i /= 3) { }`,
 a: ['O(N/3)', 'O(N)', 'O(NlogN)', 'O(logN)'], k: 3,
 e: `Biến lặp bị chia cho 3 sau mỗi vòng nên số vòng lặp là log cơ số 3 của N, tức O(logN).`, r: ['S02', 9, 10]},
{n: 30, t: 'arr', q: `Dùng mảng động, chèn một phần tử vào vị trí bất kỳ của mảng có n phần tử thì độ phức tạp là:`,
 a: ['O(log(n))', 'O(1)', 'O(n^2)', 'O(n)'], k: 3,
 e: `Phải dịch các phần tử đứng sau vị trí chèn, nhiều nhất là n phần tử.`, r: ['S03', 22, 25]},
]);
