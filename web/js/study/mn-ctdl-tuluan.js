/* Bài làm tay môn Cấu trúc dữ liệu và thuật toán. Bài giảng không có phần bài tập, nên đề và lời giải do Claude soạn theo đúng mã giả trong bài giảng, kết quả đã kiểm bằng chương trình. */
STUDY.essay('MNCTDL', [
{id: 'cx1', t: 'cx', n: 'Đếm câu lệnh cơ bản của sắp xếp chèn', min: 12, s: 'Câu do app soạn theo Thuật toán 1.4', q: `Với InsertionSort viết bằng hai vòng while:

1. Tính số câu lệnh cơ bản khi dãy vào đã tăng dần.
2. Tính số câu lệnh cơ bản khi dãy vào giảm dần.
3. Kết luận độ phức tạp trong hai tình huống.`, g: ['L', 10], a: `**Câu 1.** Lệnh gán i = 2 chạy 1 lần. So sánh i ≤ n chạy n lần. Với mỗi i từ 2 đến n: 4 lệnh ở dòng 3, 4, 9, 10 và 1 lần so sánh ở dòng 5 (sai ngay).

T₁(n) = 1 + n + 5(n − 1) = 6n − 4

**Câu 2.** Với mỗi i, phép so sánh ở dòng 5 chạy i lần, thân vòng lặp trong chạy i − 1 lần, mỗi lần 2 lệnh.

T₂(n) = 1 + n + 4(n − 1) + Σ(i + 2(i − 1)), i từ 2 đến n

T₂(n) = 3n²/2 + 9n/2 − 4

**Câu 3.** Tốt nhất là Θ(n), tồi nhất là Θ(n²).

Tự kiểm với n = 2: T₁ = 8, T₂ = 6 + 9 − 4 = 11.`},
{id: 'dq1', t: 'dq', n: 'Cây lời gọi C(3, 5) và bảng nhớ', min: 12, s: 'Câu do app soạn theo Thuật toán 2.2, 2.3 và Hình 2.1', q: `1. Vẽ cây lời gọi đệ quy của C(3, 5) khi không có nhớ. Đếm tổng số lời gọi.
2. Với đệ quy có nhớ, hàm được tính thật (không phải đọc từ bảng) ở những cặp (k, n) nào?
3. Viết hàm C có nhớ bằng ngôn ngữ C.`, g: ['L', 14], a: `**Câu 1**

'''
C(3,5)
├─ C(2,4)
│  ├─ C(1,3)
│  │  ├─ C(0,2)
│  │  └─ C(1,2)
│  │     ├─ C(0,1)
│  │     └─ C(1,1)
│  └─ C(2,3)
│     ├─ C(1,2)
│     │  ├─ C(0,1)
│     │  └─ C(1,1)
│     └─ C(2,2)
└─ C(3,4)
   ├─ C(2,3)
   │  ├─ C(1,2)
   │  │  ├─ C(0,1)
   │  │  └─ C(1,1)
   │  └─ C(2,2)
   └─ C(3,3)
'''

Tổng cộng 19 lời gọi, kết quả bằng 10.

**Câu 2.** Các cặp không phải trường hợp cơ sở, mỗi cặp tính đúng một lần: (3,5), (2,4), (1,3), (1,2), (2,3), (3,4).

**Câu 3**

'''
int M[100][100];            /* khoi tao bang 0 */
int C(int k, int n) {
  if (k == 0 || k == n) return M[k][n] = 1;
  if (M[k][n] == 0)
    M[k][n] = C(k - 1, n - 1) + C(k, n - 1);
  return M[k][n];
}
'''`},
{id: 'ql1', t: 'ql', n: 'Viết chương trình liệt kê hoán vị', min: 15, s: 'Câu do app soạn theo Ví dụ 2.3.2', q: `Viết chương trình C liệt kê các hoán vị của 1, 2, …, n theo thứ tự từ điển bằng quay lui. Sau đó ghi lại x và mark với n = 3 từ lúc in hoán vị đầu tiên đến lúc in hoán vị thứ hai.`, g: ['L', 19], a: `'''
#include <stdio.h>
int x[100], mark[100], n;

void solution() {
  for (int i = 1; i <= n; i++) printf("%d ", x[i]);
  printf("\\n");
}
void Try(int k) {
  for (int v = 1; v <= n; v++)
    if (mark[v] == 0) {
      x[k] = v;
      mark[v] = 1;
      if (k == n) solution();
      else Try(k + 1);
      mark[v] = 0;          /* khoi phuc */
    }
}
int main() {
  scanf("%d", &n);
  Try(1);
  return 0;
}
'''

**Lần vết với n = 3**

- In 1 2 3, lúc đó mark = 1 1 1.
- Try(3) bỏ dấu 3: mark = 1 1 0. Hết giá trị, về Try(2).
- Try(2) bỏ dấu 2: mark = 1 0 0. Thử v = 3: x[2] = 3, mark = 1 0 1, gọi Try(3).
- Try(3) thử v = 2: x[3] = 2, mark = 1 1 1, in 1 3 2.

Lỗi hay gặp: quên dòng mark[v] = 0, khi đó chỉ in được một hoán vị.`},
{id: 'ql2', t: 'ql', n: 'Nhánh và cận cho bài toán người du lịch', min: 20, s: 'Câu do app soạn theo Mã nguồn 2.5', q: `Ma trận chi phí của 4 địa điểm:

'''
     1   2   3   4
1    0   2   9  10
2    1   0   6   4
3   15   7   0   8
4    6   3  12   0
'''

Chạy hàm Try với cận dưới g = f + Cm·(n − k + 1). Ghi f, g ở mỗi nút, chỉ rõ nút bị cắt và hành trình tối ưu.`, g: ['L', 25], a: `Cm = 1. Khi vừa gán x[k] thì g = f + 1·(4 − k + 1).

| Hành trình | f | g hoặc tổng | Xử lý |
|---|---|---|---|
| 1-2 | 2 | g = 5 | đi tiếp |
| 1-2-3 | 8 | g = 10 | đi tiếp |
| 1-2-3-4-1 | 16 | tổng 22 | kỷ lục 22 |
| 1-2-4 | 6 | g = 8 | đi tiếp |
| 1-2-4-3-1 | 18 | tổng 33 | không cải thiện |
| 1-3 | 9 | g = 12 | đi tiếp |
| 1-3-2 | 16 | g = 18 | đi tiếp |
| 1-3-2-4-1 | 20 | tổng 26 | không cải thiện |
| 1-3-4 | 17 | g = 19 | đi tiếp |
| 1-3-4-2-1 | 20 | tổng 21 | kỷ lục 21 |
| 1-4 | 10 | g = 13 | đi tiếp |
| 1-4-2 | 13 | g = 15 | đi tiếp |
| 1-4-2-3-1 | 19 | tổng 34 | không cải thiện |
| 1-4-3 | 22 | g = 24 | **cắt**, vì 24 ≥ 21 |

Hành trình tối ưu là **1 → 3 → 4 → 2 → 1**, chi phí **21**.`},
{id: 'tt1', t: 'tt', n: 'Tham lam lân cận gần nhất có tối ưu không', min: 8, s: 'Câu do app soạn theo Thuật toán 3.1', q: `Dùng lại ma trận chi phí:

'''
     1   2   3   4
1    0   2   9  10
2    1   0   6   4
3   15   7   0   8
4    6   3  12   0
'''

Chạy thuật toán lân cận gần nhất từ địa điểm 1. So sánh với chi phí tối ưu 21.`, g: ['L', 30], a: `- Từ 1: gần nhất là 2 (chi phí 2).
- Từ 2: còn 3 (6) và 4 (4), chọn 4.
- Từ 4: chỉ còn 3 (12).
- Từ 3 về 1: 15.

Hành trình 1 → 2 → 4 → 3 → 1, tổng 2 + 4 + 12 + 15 = **33**.

Lớn hơn tối ưu (21) khá nhiều. Tham lam chọn nhanh ở các bước đầu nhưng bị buộc phải đi các chặng đắt ở cuối, nên không đảm bảo tối ưu.`},
{id: 'tt2', t: 'tt', n: 'Dãy con cực đại bằng chia để trị', min: 15, s: 'Câu do app soạn theo Mã nguồn 3.1', q: `Cho a = −2, 5, −1, 3, −4, 6, 2, −7 (chỉ số từ 1).

1. Chạy maxSeq(1, 8), ghi ML, MR, MLR ở mỗi lời gọi có từ 2 phần tử trở lên.
2. Viết công thức truy hồi và suy ra độ phức tạp bằng định lý thợ.`, g: ['L', 33], a: `**Câu 1**

| Đoạn | ML | MR | MLR = M2L + M2R | Kết quả |
|---|---|---|---|---|
| 1..2 | −2 | 5 | −2 + 5 = 3 | 5 |
| 3..4 | −1 | 3 | −1 + 3 = 2 | 3 |
| 1..4 | 5 | 3 | 5 + 2 = 7 | 7 |
| 5..6 | −4 | 6 | −4 + 6 = 2 | 6 |
| 7..8 | 2 | −7 | 2 − 7 = −5 | 2 |
| 5..8 | 6 | 2 | 6 + 2 = 8 | 8 |
| 1..8 | 7 | 8 | 7 + 4 = 11 | **11** |

Đoạn 1..4: M2L kết thúc tại phần tử 2 là max(5, 5 − 2) = 5. M2R bắt đầu từ phần tử 3 là max(−1, −1 + 3) = 2. MLR = 7.

Dãy con cực đại là 5, −1, 3, −4, 6, 2, tổng 11.

**Câu 2.** T(n) = 2T(n/2) + Θ(n). Ở đây a = 2, b = 2, k = 1, a = bᵏ nên T(n) = Θ(n log n).`},
{id: 'qh1', t: 'qh', n: 'Dãy con cực đại bằng quy hoạch động', min: 10, s: 'Câu do app soạn theo Mã nguồn 3.2', q: `Cho a = −2, 5, −1, 3, −4, 6, 2, −7.

1. Lập bảng S(i).
2. Nêu cách tìm ra chính dãy con đó, không chỉ tổng.
3. So sánh độ phức tạp với cách chia để trị.`, g: ['L', 37], a: `**Câu 1**

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| aᵢ | −2 | 5 | −1 | 3 | −4 | 6 | 2 | −7 |
| S(i) | −2 | 5 | 4 | 7 | 3 | 9 | 11 | 4 |

S(2) = 5 vì S(1) ≤ 0. Kết quả là max S(i) = **11** tại i = 7.

**Câu 2.** Từ i = 7 đi ngược: còn S(i − 1) > 0 thì lùi tiếp. S(1) = −2 ≤ 0 nên dừng ở i = 2. Dãy con là a₂..a₇.

**Câu 3.** Quy hoạch động O(n), chia để trị Θ(n log n).`},
{id: 'qh2', t: 'qh', n: 'Dãy con chung dài nhất và truy vết', min: 18, s: 'Câu do app soạn theo Thuật toán 3.6', q: `Cho X = A, C, B, D, A và Y = C, A, B, D, A.

1. Lập bảng S và bảng vết T theo đúng Thuật toán 3.6 (khi hai giá trị bằng nhau thì ghi ‘L’).
2. Truy vết để tìm dãy con chung dài nhất.`, g: ['L', 40], a: `**Câu 1.** Mỗi ô ghi S và T.

| | C | A | B | D | A |
|---|---|---|---|---|---|
| **A** | 0 L | 1 D | 1 L | 1 L | 1 D |
| **C** | 1 D | 1 L | 1 L | 1 L | 1 L |
| **B** | 1 U | 1 L | 2 D | 2 L | 2 L |
| **D** | 1 U | 1 L | 2 U | 3 D | 3 L |
| **A** | 1 U | 2 D | 2 L | 3 U | 4 D |

Độ dài lớn nhất S[5, 5] = **4**.

**Câu 2.** (5,5) D → (4,4) D → (3,3) D → (2,2) L → (2,1) D → dừng.

Đưa vào ngăn xếp lần lượt A, D, B, C. Lấy ra được **C, B, D, A**.

Dãy A, B, D, A cũng dài 4. Thuật toán chỉ trả về một dãy.`},
{id: 'll1', t: 'll', n: 'Cài đặt danh sách liên kết đơn', min: 20, s: 'Câu do app soạn theo Thuật toán 4.1 đến 4.4', q: `Viết bằng C: kiểu Node, makeNode, addLast, addFirst, reverse. Sau đó thêm hàm removeAll(h, u) xóa mọi nút có id bằng u.`, g: ['L', 43], a: `'''
typedef struct Node { int id; struct Node *next; } Node;

Node *makeNode(int u) {
  Node *p = (Node *)malloc(sizeof(Node));
  p->id = u; p->next = NULL;
  return p;
}
Node *addLast(Node *h, int u) {
  if (h == NULL) return makeNode(u);
  Node *p = h;
  while (p->next != NULL) p = p->next;
  p->next = makeNode(u);
  return h;
}
Node *addFirst(Node *h, int u) {
  Node *p = makeNode(u);
  p->next = h;
  return p;
}
Node *reverse(Node *h) {
  Node *p = h, *pp = NULL, *np = NULL;
  while (p != NULL) {
    np = p->next;
    p->next = pp;
    pp = p;
    p = np;
  }
  return pp;
}
Node *removeAll(Node *h, int u) {      /* khong co trong bai giang */
  if (h == NULL) return NULL;
  h->next = removeAll(h->next, u);
  if (h->id == u) { Node *t = h->next; free(h); return t; }
  return h;
}
'''

Tự kiểm: chạy với danh sách rỗng, danh sách một nút, và khi nút đầu bị xóa.`},
{id: 'sq1', t: 'sq', n: 'Kiểm tra dãy ngoặc', min: 15, s: 'Câu do app soạn theo Thuật toán 5.1', q: `1. Ghi lại ngăn xếp sau mỗi ký tự khi chạy Balance với { [ ( ) ] ( ) }.
2. Chỉ ra bước dừng với ( [ ) ] và với ( ( ) .
3. Viết hàm Balance bằng C cho chuỗi ký tự.`, g: ['L', 47], a: `**Câu 1.** Đỉnh ngăn xếp ở bên phải.

| Ký tự | { | [ | ( | ) | ] | ( | ) | } |
|---|---|---|---|---|---|---|---|---|
| Ngăn xếp | { | { [ | { [ ( | { [ | { | { ( | { | rỗng |

Kết thúc ngăn xếp rỗng nên cân xứng.

**Câu 2**

- ( [ ) ]: gặp ) thì lấy ra [, không cùng loại, trả về false.
- ( ( ): hết chuỗi mà ngăn xếp còn một (, trả về false.

**Câu 3**

'''
int match(char o, char c) {
  return (o == '(' && c == ')') || (o == '[' && c == ']') || (o == '{' && c == '}');
}
int balance(const char *e) {
  char s[1000]; int top = 0;
  for (int i = 0; e[i]; i++) {
    if (e[i] == '(' || e[i] == '[' || e[i] == '{') s[top++] = e[i];
    else {
      if (top == 0) return 0;
      if (!match(s[--top], e[i])) return 0;
    }
  }
  return top == 0;
}
'''`},
{id: 'cay1', t: 'cay', n: 'Duyệt cây, đếm lá và tính độ cao', min: 15, s: 'Câu do app soạn theo Hình 6.1 và Thuật toán 6.1 đến 6.3', q: `Cây có gốc 4; con của 4 là 2, 1, 7; con của 2 là 5, 8; con của 7 là 3, 6, 9.

1. Viết ba thứ tự duyệt.
2. Số nút, số lá, độ cao của gốc theo định nghĩa trong bài giảng.
3. Viết hàm C đếm lá và tính độ cao với cấu trúc leftMostChild, rightSibling.`, g: ['L', 52], a: `**Câu 1**

- Thứ tự trước: 4 2 5 8 1 7 3 6 9
- Thứ tự giữa: 5 2 8 4 1 3 7 6 9
- Thứ tự sau: 5 8 2 1 3 6 9 7 4

**Câu 2.** 9 nút, 6 lá (5, 8, 1, 3, 6, 9), độ cao 3. Bài giảng tính độ cao theo số nút, không phải số cạnh.

**Câu 3**

'''
int countLeaf(Node *r) {
  if (r == NULL) return 0;
  if (r->leftMostChild == NULL) return 1;
  int cnt = 0;
  for (Node *p = r->leftMostChild; p != NULL; p = p->rightSibling)
    cnt += countLeaf(p);
  return cnt;
}
int height(Node *r) {
  if (r == NULL) return 0;
  int maxH = 0;
  for (Node *p = r->leftMostChild; p != NULL; p = p->rightSibling) {
    int h = height(p);
    if (h > maxH) maxH = h;
  }
  return maxH + 1;
}
'''`},
{id: 'sx1', t: 'sx', n: 'Sắp xếp vun đống từng bước', min: 15, s: 'Câu do app soạn theo Thuật toán 7.8 đến 7.10', q: `Cho dãy 5, 3, 8, 4, 1, 9 (chỉ số từ 1).

1. Ghi dãy sau mỗi lần gọi Heapify trong BuildHeap.
2. Ghi dãy sau mỗi vòng lặp của HeapSort.`, g: ['L', 65], a: `**Câu 1.** n = 6 nên i chạy từ 3 về 1.

- i = 3: 8 và 9 đổi chỗ: 5 3 9 4 1 8
- i = 2: 3 và 4 đổi chỗ: 5 4 9 3 1 8
- i = 1: 5 đổi với 9, rồi đổi tiếp với 8: 9 4 8 3 1 5

**Câu 2.** Dấu ▪ ngăn phần còn vun và phần đã xong.

| i | Dãy sau khi đổi chỗ và vun lại |
|---|---|
| 6 | 8 4 5 3 1 ▪ 9 |
| 5 | 5 4 1 3 ▪ 8 9 |
| 4 | 4 3 1 ▪ 5 8 9 |
| 3 | 3 1 ▪ 4 5 8 9 |
| 2 | 1 ▪ 3 4 5 8 9 |

Kết quả 1 3 4 5 8 9. Con của a[i] là a[2i] và a[2i + 1] vì dãy đánh số từ 1.`},
{id: 'bst1', t: 'bst', n: 'Chèn và xóa trên cây nhị phân tìm kiếm', min: 15, s: 'Câu do app soạn theo Thuật toán 8.3 đến 8.5', q: `1. Chèn lần lượt 50, 30, 70, 20, 40, 60, 80, 35 vào cây rỗng. Vẽ cây.
2. Xóa 30, vẽ cây.
3. Từ cây ở câu 2, xóa 50, vẽ cây.`, g: ['L', 72], a: `**Câu 1**

'''
         50
       /    \\
     30      70
    /  \\    /  \\
  20   40  60   80
       /
     35
'''

**Câu 2.** Khóa nhỏ nhất bên phải của 30 là 35, chép 35 lên rồi bỏ nút 35 cũ.

'''
         50
       /    \\
     35      70
    /  \\    /  \\
  20   40  60   80
'''

**Câu 3.** Khóa nhỏ nhất bên phải của 50 là 60.

'''
         60
       /    \\
     35      70
    /  \\       \\
  20   40       80
'''

Tự kiểm: duyệt theo thứ tự giữa phải ra dãy tăng dần 20 35 40 60 70 80.`},
{id: 'rb1', t: 'rb', n: 'Chèn vào cây đỏ đen', min: 20, s: 'Câu do app soạn theo Thuật toán 8.8 và 8.9', q: `Chèn lần lượt 10, 20, 30, 15, 18, 5 vào cây đỏ đen rỗng. Sau mỗi lần chèn, nêu trường hợp xảy ra và vẽ lại cây (Đ là đỏ, B là đen).`, g: ['L', 77], a: `- **10**: cây rỗng, trường hợp 1. 10B.
- **20**: cha đen, trường hợp 2. 10B có con phải 20Đ.
- **30**: cha 20 đỏ, cô chú không có, p và z đều là con phải: trường hợp 3.2.1. Xoay trái quanh 10, đổi màu: 20B(10Đ, 30Đ).
- **15**: vào bên phải 10. Cha 10 đỏ, cô chú 30 đỏ: trường hợp 3.1. 10, 30 thành đen, gốc 20 tô đen lại: 20B(10B(–, 15Đ), 30B).
- **18**: vào bên phải 15. Cha 15 đỏ, cô chú không có: trường hợp 3.2.1. Xoay trái quanh 10: 20B(15B(10Đ, 18Đ), 30B).
- **5**: vào bên trái 10. Cha 10 đỏ, cô chú 18 đỏ: trường hợp 3.1. 10, 18 thành đen, 15 thành đỏ. Cha của 15 là 20, đen, nên dừng.

'''
            20 B
          /      \\
       15 Đ       30 B
      /    \\
   10 B    18 B
   /
 5 Đ
'''

Tự kiểm: không có hai nút đỏ liền nhau, mọi đường từ gốc xuống NULL đều qua 2 nút đen, tính cả gốc và không tính NULL.`},
{id: 'rb2', t: 'rb', n: 'Bảng băm địa chỉ mở', min: 15, s: 'Câu do app soạn theo Thuật toán 8.10', q: `Bảng có m = 11 slot. Chèn lần lượt 22, 1, 13, 11, 24, 33, 18, 42, 31.

1. Dùng dò tuyến tính, h₁(k) = k mod 11.
2. Dùng băm kép, h₂(k) = 1 + (k mod 10).
3. Với bảng ở câu 1, tìm khóa 33 phải dò mấy slot?`, g: ['L', 83], a: `**Câu 1**

| Slot | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Khóa | 22 | 1 | 13 | 11 | 24 | 33 | | 18 | | 42 | 31 |

**Câu 2**

| Slot | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Khóa | 22 | 1 | 13 | | 11 | 18 | 31 | 24 | 33 | 42 | |

Các khóa bị xung đột:

- 11: h₁ = 0, h₂ = 2, thử 0, 2, 4.
- 24: h₁ = 2, h₂ = 5, thử 2, 7.
- 33: h₁ = 0, h₂ = 4, thử 0, 4, 8.
- 18: h₁ = 7, h₂ = 9, thử 7, 5.
- 31: h₁ = 9, h₂ = 2, thử 9, 0, 2, 4, 6.

**Câu 3.** Dò các slot 0, 1, 2, 3, 4, 5: 6 slot. Các khóa dồn thành cụm nên dò tuyến tính chậm dần.`},
{id: 'dt1', t: 'dt', n: 'Viết DFS và đếm thành phần liên thông', min: 20, s: 'Câu do app soạn theo Mã nguồn 9.1 và Thuật toán 9.3', q: `Đồ thị vô hướng có 8 đỉnh và các cạnh 1-2, 1-3, 2-4, 3-4, 5-6, 6-7. Danh sách kề xếp tăng dần.

1. Viết thứ tự thăm của DFS và BFS trên toàn đồ thị.
2. Có mấy thành phần liên thông?
3. Viết hàm C đếm thành phần liên thông, dùng danh sách kề như bài giảng.`, g: ['L', 87], a: `**Câu 1**

- DFS: 1 2 4 3, rồi 5 6 7, rồi 8
- BFS: 1 2 3 4, rồi 5 6 7, rồi 8

**Câu 2.** 3 thành phần: {1, 2, 3, 4}, {5, 6, 7}, {8}.

**Câu 3**

'''
void dfs(int u) {
  visited[u] = 1;
  for (Node *p = A[u]; p != NULL; p = p->next)
    if (visited[p->id] == 0) dfs(p->id);
}
int countCC() {
  int cnt = 0;
  for (int u = 1; u <= n; u++) visited[u] = 0;
  for (int u = 1; u <= n; u++)
    if (visited[u] == 0) { cnt++; dfs(u); }
  return cnt;
}
'''

Nếu thêm nút kề vào đầu danh sách như chương trình trong bài giảng thì thứ tự thăm sẽ khác.`},
{id: 'kd1', t: 'kd', n: 'Kruskal với Disjoint Set', min: 18, s: 'Câu do app soạn theo Thuật toán 9.6 đến 9.8', q: `Đồ thị 5 đỉnh có các cạnh: 1-2 (4), 1-3 (8), 2-3 (3), 2-4 (5), 3-4 (2), 4-5 (6), 3-5 (7).

Chạy Kruskal, ghi gốc của hai đầu cạnh, quyết định, và mảng p, r sau mỗi bước.`, g: ['L', 96], a: `| Cạnh | Trọng số | Gốc hai đầu | Quyết định | p[1..5] | r[1..5] |
|---|---|---|---|---|---|
| ban đầu | | | | 1 2 3 4 5 | 0 0 0 0 0 |
| 3-4 | 2 | 3, 4 | chọn | 1 2 4 4 5 | 0 0 0 1 0 |
| 2-3 | 3 | 2, 4 | chọn | 1 4 4 4 5 | 0 0 0 1 0 |
| 1-2 | 4 | 1, 4 | chọn | 4 4 4 4 5 | 0 0 0 1 0 |
| 2-4 | 5 | 4, 4 | bỏ, tạo chu trình | | |
| 4-5 | 6 | 4, 5 | chọn | 4 4 4 4 4 | 0 0 0 1 0 |

Đủ 4 cạnh nên dừng, không xét 3-5 và 1-3. Tổng trọng số 2 + 3 + 4 + 6 = **15**.

Link(3, 4): r bằng nhau nên p[3] = 4 và r[4] tăng lên 1. Link(4, 5): r[4] > r[5] nên p[5] = 4.`},
{id: 'kd2', t: 'kd', n: 'Dijkstra lập bảng', min: 15, s: 'Câu do app soạn theo Thuật toán 9.9', q: `Đồ thị có hướng: s→a (7), s→b (2), b→a (3), b→c (8), b→d (5), a→c (1), d→c (2), c→t (4), d→t (7).

Lập bảng d sau mỗi lần lấy đỉnh ra khỏi F, rồi tìm đường đi ngắn nhất từ s đến t.`, g: ['L', 98], a: `| Đỉnh lấy ra | s | a | b | c | d | t |
|---|---|---|---|---|---|---|
| s | 0 | 7 | 2 | ∞ | ∞ | ∞ |
| b | 0 | 5 | 2 | 10 | 7 | ∞ |
| a | 0 | 5 | 2 | 6 | 7 | ∞ |
| c | 0 | 5 | 2 | 6 | 7 | 10 |
| d | 0 | 5 | 2 | 6 | 7 | 10 |
| t | dừng | | | | | |

d[t] = **10**. Đi ngược: t ← c (6 + 4), c ← a (5 + 1), a ← b (2 + 3), b ← s.

Đường đi: **s → b → a → c → t**.

Muốn in được đường đi thì lưu thêm mảng cha, cập nhật cùng lúc với d.`},
]);
