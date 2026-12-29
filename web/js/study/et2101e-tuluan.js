/* Đề tự luận môn Cấu trúc dữ liệu và giải thuật. Đề lấy từ các đề cũ, lời giải do Claude soạn theo cách làm trong slide, trừ bốn bài của đề 20222 có đáp án chính thức. */
STUDY.essay('ET2101E', [
{id: 'e222-1', t: 'sort1', n: 'Đọc code: một lượt nổi bọt', min: 8, s: 'Đề cuối kỳ 20222, mã 946, phần đọc hiểu, bài 1', q: `Kẻ bảng mô tả trạng thái của i và A, rồi điền các giá trị của output.

'''
int N = 8;
int A[] = { 44,77,66,11,88,55,33,22 };
int step = 1;
int* output = A;
int main() {
    for (int i = 0; i < step; i++) {
        for (int k = N - 1; k > i; k--) {
            bool c = false;
            if (A[k] < A[k - 1]) {
                c = true;
                swap(A[k], A[k - 1]);
            }
        }
        if (c == false) break;
    }
}
'''`, a: `step = 1 nên chỉ chạy một lượt, k đi từ 7 về 1, cặp kề nhau sai thứ tự thì đổi chỗ.

| k | So sánh | A sau bước này |
|---|---|---|
| 7 | 22 < 33, đổi | 44 77 66 11 88 55 22 33 |
| 6 | 22 < 55, đổi | 44 77 66 11 88 22 55 33 |
| 5 | 22 < 88, đổi | 44 77 66 11 22 88 55 33 |
| 4 | 22 < 11, không | 44 77 66 11 22 88 55 33 |
| 3 | 11 < 66, đổi | 44 77 11 66 22 88 55 33 |
| 2 | 11 < 77, đổi | 44 11 77 66 22 88 55 33 |
| 1 | 11 < 44, đổi | 11 44 77 66 22 88 55 33 |

**output = 11, 44, 77, 66, 22, 88, 55, 33** (khớp đáp án chính thức).

Đoạn code trong đề khai báo c bên trong vòng for k, nên nếu biên dịch thật thì dòng "if (c == false)" báo lỗi. Đề chỉ yêu cầu đọc hiểu thuật toán.`},
{id: 'e222-2', t: 'sq', n: 'Đọc code: đổi sang nhị phân bằng ngăn xếp', min: 8, s: 'Đề cuối kỳ 20222, mã 946, phần đọc hiểu, bài 2', q: `Kẻ bảng mô tả trạng thái của x và S, rồi điền các giá trị của output.

'''
int N = 8;
int x = 133;
char* output = new char[N];
int len = 0;
// stack
int S[10];
int top = -1;
void push(int i) { S[++top] = i; }
int pop() { return S[top--]; }
int main() {
    for (int i = 0; i < N; i++) {
        push(x % 2);
        x /= 2;
    }
    while (top >= 0) {
        output[len++] = pop() | 0x30;
    }
}
'''`, a: `| i | x trước | Đẩy vào x % 2 | x sau | S (đáy → đỉnh) |
|---|---|---|---|---|
| 0 | 133 | 1 | 66 | 1 |
| 1 | 66 | 0 | 33 | 1 0 |
| 2 | 33 | 1 | 16 | 1 0 1 |
| 3 | 16 | 0 | 8 | 1 0 1 0 |
| 4 | 8 | 0 | 4 | 1 0 1 0 0 |
| 5 | 4 | 0 | 2 | 1 0 1 0 0 0 |
| 6 | 2 | 0 | 1 | 1 0 1 0 0 0 0 |
| 7 | 1 | 1 | 0 | 1 0 1 0 0 0 0 1 |

Lấy ra từ đỉnh nên thứ tự ngược lại. Phép | 0x30 đổi số 0, 1 thành ký tự '0', '1'.

**output = 1 0 0 0 0 1 0 1**, tức 133 viết ở hệ nhị phân (khớp đáp án chính thức).`},
{id: 'e222-3', t: 'll', n: 'Đọc code: chẵn vào cuối, lẻ vào đầu', min: 10, s: 'Đề cuối kỳ 20222, mã 946, phần đọc hiểu, bài 3', q: `Kẻ bảng mô tả trạng thái của A[i] và danh sách liên kết, rồi điền các giá trị của output.

'''
int N = 6;
int A[] = { 44,55,66,22,33,11 };
struct Node { int info; Node* next; };
int* output = new int[N];
int len = 0;
void visit(Node* node) { output[len++] = node->info; }
Node* head = NULL;
Node* tail = NULL;
int main() {
    Node* node;
    for (int i = 0; i < N; i++) {
        node = new Node(); node->info = A[i];
        if (A[i] % 2 == 0) {        // số chẵn
            node->next = NULL;
            if (tail == NULL) { head = tail = node; }
            else { tail->next = node; tail = node; }
        }
        else {                      // số lẻ
            node->next = head;
            if (head == NULL) tail = node;
            head = node;
        }
    }
    node = head;
    while (node != NULL) { visit(node); node = node->next; }
}
'''`, a: `| A[i] | Thao tác | Danh sách |
|---|---|---|
| 44 | chẵn, danh sách rỗng | 44 |
| 55 | lẻ, thêm vào đầu | 55 → 44 |
| 66 | chẵn, thêm vào cuối | 55 → 44 → 66 |
| 22 | chẵn, thêm vào cuối | 55 → 44 → 66 → 22 |
| 33 | lẻ, thêm vào đầu | 33 → 55 → 44 → 66 → 22 |
| 11 | lẻ, thêm vào đầu | 11 → 33 → 55 → 44 → 66 → 22 |

**output = 11, 33, 55, 44, 66, 22** (khớp đáp án chính thức).`},
{id: 'e222-4', t: 'sort2', n: 'Đọc code: chèn vào max-heap', min: 10, s: 'Đề cuối kỳ 20222, mã 946, phần đọc hiểu, bài 4', q: `Kẻ bảng mô tả trạng thái của A[i] và output, rồi điền các giá trị của output.

'''
int N = 6;
int A[] = { 44,66,22,33,11,55 };
int count = 0;
int* output = new int[N];
void add(int v) {
    int k = count++;
    output[k] = v;
    while (k != 0) {
        int i = (k - 1) / 2;
        if (output[i] >= v) break;
        output[k] = output[i];
        output[i] = v;
        k = i;
    }
}
int main() {
    for (int i = 0; i < N; i++) { add(A[i]); }
}
'''`, a: `Mỗi phần tử mới đặt ở cuối rồi so với cha ở vị trí (k − 1)/2. Lớn hơn cha thì đổi chỗ và đi lên tiếp.

| Thêm | Đổi chỗ | output |
|---|---|---|
| 44 | không | 44 |
| 66 | với 44 | 66 44 |
| 22 | không | 66 44 22 |
| 33 | không (cha 44) | 66 44 22 33 |
| 11 | không (cha 44) | 66 44 22 33 11 |
| 55 | với 22 | 66 44 55 33 11 22 |

**output = 66, 44, 55, 33, 11, 22** (khớp đáp án chính thức).`},
{id: 'e252a-1', t: 'sq', n: 'Ba bài dùng ngăn xếp', min: 12, s: 'Đề giữa kỳ 2025.2, đề 1, tự luận câu 1', q: `a) Dùng Stack để đảo ngược chuỗi "STACK". Lập bảng ghi trạng thái Stack sau mỗi bước push và pop. Kết quả là gì?

b) Kiểm tra chuỗi ngoặc "[{()}]" có hợp lệ không bằng Stack. Ghi trạng thái Stack sau từng ký tự.

c) Tính biểu thức hậu tố 3 4 2 × + 5 − bằng Stack. Lập bảng ghi ký tự đọc vào và trạng thái Stack sau mỗi bước.`, a: `Stack viết từ đáy tới đỉnh.

**a)** Push: S; S T; S T A; S T A C; S T A C K. Pop lần lượt K, C, A, T, S. Kết quả **KCATS**.

**b)** Gặp ngoặc mở thì push, gặp ngoặc đóng thì pop và so khớp.

| Ký tự | Thao tác | Stack |
|---|---|---|
| [ | push | [ |
| { | push | [ { |
| ( | push | [ { ( |
| ) | pop (, khớp | [ { |
| } | pop {, khớp | [ |
| ] | pop [, khớp | rỗng |

Đọc hết chuỗi, Stack rỗng nên chuỗi **hợp lệ**.

**c)** Gặp số thì push, gặp phép toán thì pop hai số, số lấy ra sau là toán hạng bên trái.

| Đọc | Thao tác | Stack |
|---|---|---|
| 3 | push | 3 |
| 4 | push | 3 4 |
| 2 | push | 3 4 2 |
| × | 4 × 2 = 8 | 3 8 |
| + | 3 + 8 = 11 | 11 |
| 5 | push | 11 5 |
| − | 11 − 5 = 6 | 6 |

Kết quả **6**.`},
{id: 'e252a-2', t: 'll', n: 'Chèn sau một nút và đếm nút lẻ bằng đệ quy', min: 12, s: 'Đề giữa kỳ 2025.2, đề 1, tự luận câu 2', q: `a) Cho danh sách liên kết đơn 10 → 30 → 50 → 70 → NULL. Mô tả và viết mã giả thao tác chèn nút mới có giá trị 40 vào sau nút P (P đang trỏ đến nút có giá trị 30). Vẽ danh sách trước và sau khi chèn.

b) Viết hàm đệ quy countOdd(Node* head) đếm số nút có giá trị lẻ trong danh sách liên kết đơn. Xác định điều kiện cơ sở và bước đệ quy.`, a: `**a)**

'''
Q = nút mới
Q->info = 40
Q->next = P->next      // Q trỏ tới 50
P->next = Q            // 30 trỏ tới Q
'''

Phải nối Q với 50 trước. Đổi thứ tự hai dòng cuối thì mất phần đuôi danh sách.

Trước: 10 → 30 → 50 → 70 → NULL. Sau: 10 → 30 → **40** → 50 → 70 → NULL.

**b)**

'''
int countOdd(Node* head) {
    if (head == NULL) return 0;                 // cơ sở
    int c = (head->info % 2 != 0) ? 1 : 0;
    return c + countOdd(head->next);            // đệ quy
}
'''

- Điều kiện cơ sở: danh sách rỗng có 0 nút lẻ.
- Bước đệ quy: số nút lẻ bằng phần của nút đầu cộng số nút lẻ của danh sách còn lại.`},
{id: 'e252a-3', t: 'bst', n: 'Dựng, duyệt, tìm và xóa trên BST', min: 12, s: 'Đề giữa kỳ 2025.2, đề 1, tự luận câu 3', q: `a) Bắt đầu từ BST rỗng, lần lượt chèn 15, 7, 20, 3, 10, 17, 25. Vẽ cây kết quả.

b) Liệt kê kết quả duyệt trước và duyệt sau. Mô tả quá trình tìm giá trị 17: các nút được so sánh và hướng rẽ ở mỗi bước.

c) Xóa nút 7 (có hai con). Xác định nút thay thế, mô tả các bước và vẽ cây sau khi xóa.`, a: `**a)**

'''
        15
      /    \\
     7      20
    / \\    /  \\
   3  10  17   25
'''

**b)** Duyệt trước: 15, 7, 3, 10, 20, 17, 25. Duyệt sau: 3, 10, 7, 17, 25, 20, 15.

Tìm 17: so với 15, lớn hơn nên rẽ phải; so với 20, nhỏ hơn nên rẽ trái; gặp 17. Ba lần so sánh.

**c)** Theo code trong slide, nút thay thế là nút lớn nhất của cây con trái: **3**. Chép 3 vào vị trí của 7, rồi xóa nút 3 cũ (là lá).

'''
        15
      /    \\
     3      20
      \\    /  \\
      10  17   25
'''

Lấy nút nhỏ nhất của cây con phải là 10 cũng đúng. Khi đó 10 đứng ở vị trí của 7, con trái là 3. Trong bài thi nên ghi rõ mình chọn cách nào.`},
{id: 'e252b-1', t: 'rec', n: 'Công suất tín hiệu qua nhiều chặng', min: 10, s: 'Đề giữa kỳ 2025.2, đề 3b, tự luận câu 1', q: `A signal passes through multiple nodes in a network (multi-hop). Each hop attenuates the signal by a factor aᵢ, where 0 < aᵢ < 1. The output power is Pout = Pin × a₁ × a₂ × … × aₙ.

a) Draw a recursive tree when Pin = 100, a = [0.8, 0.9, 0.5].

b) Write recursive code to calculate Pout.`, a: `Gọi P(n) là công suất sau n chặng: P(0) = Pin, P(n) = P(n − 1) × aₙ.

**a)** Mỗi lời gọi chỉ gọi tiếp một lời gọi con, nên cây là một nhánh thẳng:

'''
P(3) = P(2) × 0.5            → 72 × 0.5  = 36
  └ P(2) = P(1) × 0.9        → 80 × 0.9  = 72
      └ P(1) = P(0) × 0.8    → 100 × 0.8 = 80
          └ P(0) = Pin       → 100
'''

Gọi từ trên xuống, tính kết quả từ dưới lên. **Pout = 36.**

**b)**

'''
double pout(double pin, double a[], int n) {
    if (n == 0) return pin;                     // cơ sở
    return pout(pin, a, n - 1) * a[n - 1];      // đệ quy
}
// gọi: pout(100, a, 3)
'''`},
{id: 'e252b-2', t: 'tree', n: 'Cây quyết định chẩn đoán bệnh', min: 15, s: 'Đề giữa kỳ 2025.2, đề 3b, tự luận câu 2', q: `A hospital has patients with the following information: Fever, Cough, Age > 50 (Yes/No). The training data is summarized in the table:

| Fever | Cough | Age>50 | Diagnosis |
|---|---|---|---|
| Yes | Yes | Yes | Sick |
| Yes | Yes | No | Sick |
| Yes | No | Yes | Sick |
| Yes | No | No | Healthy |
| No | Yes | Yes | Healthy |
| No | Yes | No | Healthy |
| No | No | Yes | Sick |
| No | No | No | Healthy |

Draw a decision tree that correctly classifies all the data. Each node is an attribute. Then write a function to predict the status of the patient.`, a: `Fever = Yes và Cough = Yes thì luôn Sick. Fever = No và Cough = Yes thì luôn Healthy. Cough = No thì kết quả chỉ phụ thuộc Age. Đặt Cough ở gốc cho cây gọn nhất:

'''
             Cough?
          Yes /   \\ No
         Fever?    Age>50?
      Yes /  \\ No  Yes /  \\ No
      Sick Healthy  Sick Healthy
'''

'''
const char* predict(bool fever, bool cough, bool over50) {
    if (cough) return fever  ? "Sick" : "Healthy";
    else       return over50 ? "Sick" : "Healthy";
}
'''

Kiểm lại: với Cough = No, bốn hàng có Age > 50 là Yes, No, Yes, No ứng với Sick, Healthy, Sick, Healthy. Đúng cả 8 hàng. Đặt Fever ở gốc cũng được, miễn là phân loại đúng, nhưng cây nhiều nút hơn.`},
{id: 'e211-1', t: 'arr', n: 'Tìm cặp số có tổng cho trước', min: 10, s: 'Đề cuối kỳ 20211, đề 01, câu 1', q: `Cho chuỗi K = {71, 58, 74, 84, 70, 21}.

- Khai báo và khởi tạo mảng các số nguyên từ chuỗi K.
- Viết hàm tìm cặp số trong mảng có tổng bằng một số cho trước. In ra cặp số và trả về 1 nếu tìm thấy, trả về 0 nếu không tồn tại. Ví dụ tổng 95 có cặp (74, 21).`, a: `'''
int K[] = {71, 58, 74, 84, 70, 21};
int n = sizeof(K) / sizeof(K[0]);

int findPair(int a[], int n, int sum) {
    for (int i = 0; i < n - 1; i++)
        for (int j = i + 1; j < n; j++)
            if (a[i] + a[j] == sum) {
                printf("(%d, %d)\\n", a[i], a[j]);
                return 1;
            }
    return 0;
}
'''

j bắt đầu từ i + 1 để không ghép một số với chính nó và không xét lại cặp cũ. Độ phức tạp O(n²). findPair(K, n, 95) in ra (74, 21) và trả về 1.`},
{id: 'e211-2', t: 'll', n: 'Đa thức hai biến bằng danh sách liên kết', min: 20, s: 'Đề cuối kỳ 20211, đề 01, câu 2', q: `Cho f(x, y) = K[0]x³y² + K[1]x²y + K[2]xy + K[3]x + K[4]y + K[5], với K = {71, 58, 74, 84, 70, 21}.

- Vẽ danh sách liên kết biểu thị hàm số trên.
- Định nghĩa cấu trúc nút và cấu trúc danh sách liên kết đơn.
- Viết hàm chèn một phần tử vào cuối danh sách.
- Viết hàm hiển thị f(x, y).
- Viết hàm tính giá trị f(x, y) tại một điểm (x, y).`, a: `Mỗi nút lưu hệ số, số mũ của x và số mũ của y:

[71|3|2] → [58|2|1] → [74|1|1] → [84|1|0] → [70|0|1] → [21|0|0] → NULL

'''
struct Node { int coef, ex, ey; Node* next; };
struct List { Node* head; Node* tail; };      // ban đầu head = tail = NULL

void append(List& L, int c, int ex, int ey) {
    Node* p = new Node{c, ex, ey, NULL};
    if (L.head == NULL) L.head = L.tail = p;
    else { L.tail->next = p; L.tail = p; }
}

void show(const List& L) {
    for (Node* p = L.head; p != NULL; p = p->next) {
        printf("%d", p->coef);
        if (p->ex) printf("x^%d", p->ex);
        if (p->ey) printf("y^%d", p->ey);
        if (p->next) printf(" + ");
    }
}

double eval(const List& L, double x, double y) {
    double s = 0;
    for (Node* p = L.head; p != NULL; p = p->next)
        s += p->coef * pow(x, p->ex) * pow(y, p->ey);
    return s;
}
'''

Có con trỏ tail nên chèn cuối mất O(1). Thử nhanh: f(1, 1) là tổng các hệ số, bằng 378.`},
{id: 'e211-3', t: 'tree', n: 'Cây hoàn chỉnh, BST và MaxHeap', min: 15, s: 'Đề cuối kỳ 20211, đề 01, câu 3', q: `Cho K = {71, 58, 74, 84, 70, 21}.

- Vẽ cây nhị phân hoàn chỉnh từ K. Cho biết trật tự khi duyệt trước.
- Vẽ cây nhị phân tìm kiếm từ K và trật tự khi duyệt giữa.
- Chuyển cây tìm kiếm thành MaxHeap và cho biết trật tự khi duyệt đống theo thứ tự sau.`, a: `**Cây hoàn chỉnh** (điền theo từng mức): gốc 71; con 58, 74; con của 58 là 84, 70; con trái của 74 là 21. Duyệt trước: **71, 58, 84, 70, 74, 21**.

**BST** (chèn lần lượt):

'''
        71
      /    \\
    58      74
   /  \\       \\
  21   70      84
'''

Duyệt giữa: **21, 58, 70, 71, 74, 84**.

**MaxHeap:** đọc BST theo từng mức vào mảng: 71, 58, 74, 21, 70, 84, rồi vun đống từ nút trong cuối cùng.

- Nút 74 có con 84: đổi → 71, 58, 84, 21, 70, 74
- Nút 58 có con lớn 70: đổi → 71, 70, 84, 21, 58, 74
- Nút 71 có con lớn 84: đổi, rồi 71 đổi tiếp với 74 → **84, 70, 74, 21, 58, 71**

Duyệt sau: **21, 58, 70, 71, 74, 84**.

Có cách chuyển khác thì ra đống khác. Chỉ cần đống đúng tính chất và ghi rõ cách làm.`},
{id: 'e211-4', t: 'path', n: 'DFS, BFS và cây khung Kruskal', min: 20, s: 'Đề cuối kỳ 20211, đề 01, câu 4', q: `Đồ thị vô hướng có trọng số, các đỉnh có ID là K = {71, 58, 74, 84, 70, 21}. Dấu – nghĩa là không có cạnh.

| | 71 | 58 | 74 | 84 | 70 | 21 |
|---|---|---|---|---|---|---|
| **71** | – | 3 | – | – | – | 10 |
| **58** | 3 | – | 12 | – | 1 | 5 |
| **74** | – | 12 | – | 4 | 9 | 8 |
| **84** | – | – | 4 | – | 7 | – |
| **70** | – | 1 | 9 | 7 | – | 6 |
| **21** | 10 | 5 | 8 | – | 6 | – |

- Vẽ đồ thị.
- Trật tự các nút và trạng thái stack khi duyệt theo chiều sâu từ nút có ID nhỏ nhất.
- Trật tự các nút và trạng thái queue khi duyệt theo chiều rộng từ nút có ID lớn nhất.
- Tìm cây khung nhỏ nhất bằng Kruskal và tổng trọng số.`, a: `Có 10 cạnh: 58–70 (1), 71–58 (3), 74–84 (4), 58–21 (5), 70–21 (6), 84–70 (7), 74–21 (8), 74–70 (9), 71–21 (10), 58–74 (12).

Đỉnh kề được xét theo thứ tự cột của ma trận.

**DFS từ 21:** 21 → 71 → 58 → 74 → 84 → 70. Stack (đáy → đỉnh) là đường đang đi: 21; 21 71; 21 71 58; 21 71 58 74; 21 71 58 74 84; 21 71 58 74 84 70; rồi lấy ra dần tới khi rỗng.

**BFS từ 84:**

| Lấy ra | Thêm vào | Queue còn lại |
|---|---|---|
| | 84 | 84 |
| 84 | 74, 70 | 74 70 |
| 74 | 58, 21 | 70 58 21 |
| 70 | | 58 21 |
| 58 | 71 | 21 71 |
| 21 | | 71 |
| 71 | | rỗng |

Trật tự: **84, 74, 70, 58, 21, 71**.

**Kruskal:** xét cạnh theo trọng số tăng dần.

- 58–70 (1): nhận
- 71–58 (3): nhận
- 74–84 (4): nhận
- 58–21 (5): nhận
- 70–21 (6): bỏ, tạo chu trình 58–70–21
- 84–70 (7): nhận, đủ 5 cạnh

Tổng trọng số: 1 + 3 + 4 + 5 + 7 = **20**.`},
{id: 'e211-5', t: 'sort1', n: 'Chọn nhiều công việc nhất', min: 10, s: 'Đề cuối kỳ 20211, đề 01, câu 5', q: `Mỗi công việc là một cặp (thời gian bắt đầu, thời gian kết thúc). Xác định số công việc lớn nhất mà một người có thể làm, biết một người chỉ làm một việc tại một thời điểm. Nêu tư tưởng thuật toán và thực hiện với:

{1, 2}, {4, 6}, {0, 5}, {5, 8}, {2, 7}, {1, 9}, {6, 10}, {8, 9}, {8, 11}, {2, 10}, {12, 13}`, a: `**Tư tưởng:** sắp xếp công việc theo thời gian kết thúc tăng dần. Lần lượt xét từng việc, nhận nếu nó bắt đầu không sớm hơn lúc việc vừa nhận kết thúc. Chọn việc kết thúc sớm nhất thì còn nhiều thời gian nhất cho các việc sau.

Sau khi sắp xếp: {1,2}, {0,5}, {4,6}, {2,7}, {5,8}, {1,9}, {8,9}, {6,10}, {2,10}, {8,11}, {12,13}.

- {1,2}: nhận, rảnh từ 2
- {0,5}: bỏ
- {4,6}: nhận, rảnh từ 6
- {2,7}, {5,8}, {1,9}: bỏ
- {8,9}: nhận, rảnh từ 9
- {6,10}, {2,10}, {8,11}: bỏ
- {12,13}: nhận

Làm được nhiều nhất **4 công việc**: {1,2}, {4,6}, {8,9}, {12,13}. Độ phức tạp O(n log n) do bước sắp xếp.`},
{id: 'e202-1', t: 'sort2', n: 'Trace sắp xếp chèn, sắp xếp trộn và hàng đợi vòng', min: 15, s: 'Đề cuối kỳ 20202, câu 1 và 2. Đề gốc sinh K từ mã sinh viên, ở đây dùng K mẫu của đề 20211', q: `Cho K = {71, 58, 74, 84, 70, 21}.

1. Mô tả trạng thái của K khi áp dụng: a) sắp xếp chèn; b) sắp xếp trộn.

2. Hàng đợi Q cài bằng mảng, chứa tối đa N = 4 phần tử. Mô tả trạng thái của Q khi thực hiện dãy A = {1, 0, 1, 1, 1, 1, 1, 0}, trong đó 1 là thêm phần tử tiếp theo của K vào Q, 0 là lấy một phần tử ra.`, a: `**1a) Sắp xếp chèn**

- Đầu: 71 | 58 74 84 70 21
- Chèn 58: 58 71 | 74 84 70 21
- Chèn 74: 58 71 74 | 84 70 21
- Chèn 84: 58 71 74 84 | 70 21
- Chèn 70: 58 70 71 74 84 | 21
- Chèn 21: 21 58 70 71 74 84

**1b) Sắp xếp trộn** (m = (0 + 5)/2 = 2, nửa trái 3 phần tử)

- Trộn 71 và 58: 58 71 | 74 | 84 70 21
- Trộn với 74: 58 71 74 | 84 70 21
- Trộn 84 và 70: 58 71 74 | 70 84 | 21
- Trộn với 21: 58 71 74 | 21 70 84
- Trộn hai nửa: 21 58 70 71 74 84

**2) Hàng đợi vòng**, viết theo các ô 0, 1, 2, 3:

| Lệnh | Thao tác | Ô 0 1 2 3 | Số phần tử |
|---|---|---|---|
| 1 | thêm 71 | 71 – – – | 1 |
| 0 | lấy 71 | – – – – | 0 |
| 1 | thêm 58 | – 58 – – | 1 |
| 1 | thêm 74 | – 58 74 – | 2 |
| 1 | thêm 84 | – 58 74 84 | 3 |
| 1 | thêm 70, vòng về ô 0 | 70 58 74 84 | 4 |
| 1 | thêm 21: hàng đợi đầy, không thêm được | 70 58 74 84 | 4 |
| 0 | lấy 58 | 70 – 74 84 | 3 |

Cuối cùng từ đầu tới cuối: 74, 84, 70. Bảng này không đặt lại F và R về ô 0 khi hàng đợi rỗng. Nếu cài đặt có đặt lại thì vị trí ô khác đi, thứ tự phần tử vẫn vậy.`},
{id: 'e202-2', t: 'path', n: 'BFS, DFS và Dijkstra trên ma trận trọng số', min: 18, s: 'Đề cuối kỳ 20202, câu 4. Dùng K mẫu của đề 20211', q: `Các đỉnh có ID là K = {71, 58, 74, 84, 70, 21}. Dấu – nghĩa là không có cạnh.

| | 71 | 58 | 74 | 84 | 70 | 21 |
|---|---|---|---|---|---|---|
| **71** | – | 2 | 2 | – | – | – |
| **58** | 2 | – | 3 | 6 | 2 | – |
| **74** | 2 | 3 | – | 5 | – | 3 |
| **84** | – | 6 | 5 | – | 4 | 1 |
| **70** | – | 2 | – | 4 | – | – |
| **21** | – | – | 3 | 1 | – | – |

- Thứ tự thăm khi duyệt BFS từ đỉnh có ID nhỏ nhất.
- Thứ tự thăm khi duyệt DFS từ đỉnh có ID nhỏ nhất.
- Tìm đường đi ngắn nhất từ đỉnh có ID nhỏ nhất tới mọi đỉnh còn lại bằng Dijkstra, mô tả từng bước.`, a: `Đỉnh nhỏ nhất là 21. Đỉnh kề xét theo thứ tự cột.

**BFS:** 21, 74, 84, 71, 58, 70.

**DFS:** 21, 74, 71, 58, 84, 70.

**Dijkstra từ 21:**

| Đưa vào cụm | d(71) | d(58) | d(74) | d(84) | d(70) |
|---|---|---|---|---|---|
| 21 | ∞ | ∞ | 3 | 1 | ∞ |
| 84 (1) | ∞ | 7 | 3 | ✓ | 5 |
| 74 (3) | 5 | 6 | ✓ | | 5 |
| 71 (5) | ✓ | 6 | | | 5 |
| 70 (5) | | 6 | | | ✓ |
| 58 (6) | | ✓ | | | |

- Tới 84: 21 → 84, dài 1
- Tới 74: 21 → 74, dài 3
- Tới 71: 21 → 74 → 71, dài 5
- Tới 70: 21 → 84 → 70, dài 5
- Tới 58: 21 → 74 → 58, dài 6`},
{id: 'e221-1', t: 'll', n: 'Quản lý model máy tính trong cửa hàng', min: 35, s: 'Đề cuối kỳ 20221, đề 1, phần tự luận', q: `Cài đặt một danh sách liên kết đơn để quản lý các dòng (model) máy tính trong một cửa hàng. Mỗi model gồm: mComputer (mã số, long), date (ngày nhập, gồm day, month, year kiểu int), bQuantity (số lượng mua vào, int), sQuantity (số lượng bán ra, int), bPrice (đơn giá mua vào, float), sPrice (đơn giá bán ra, float).

a. Khởi tạo một danh sách rỗng
b. Bổ sung một model vào đầu danh sách
c. Xóa một model có mã số cho trước
d. Lấy ra tiền lãi của một model cho trước
e. Hiển thị thông tin của những model có lãi cao nhất
f. Hiển thị thông tin của những model có lãi lớn hơn mã số sinh viên
g. Lấy ra doanh thu của tất cả các model`, a: `Đề không định nghĩa tiền lãi. Ở đây lấy lãi = số bán ra × (giá bán − giá mua), doanh thu = số bán ra × giá bán. Nếu tính cả hàng tồn vào chi phí thì lãi = sQuantity·sPrice − bQuantity·bPrice. Trong bài thi nên ghi rõ cách hiểu.

'''
struct Date { int day, month, year; };
struct Model {
    long mComputer; Date date;
    int bQuantity, sQuantity;
    float bPrice, sPrice;
};
struct Node { Model info; Node* next; };
typedef Node* List;

void init(List& H) { H = NULL; }                              // a

void addHead(List& H, Model m) {                              // b
    Node* p = new Node{m, H};
    H = p;
}

int removeById(List& H, long id) {                            // c
    Node *p = H, *prev = NULL;
    while (p != NULL && p->info.mComputer != id) { prev = p; p = p->next; }
    if (p == NULL) return 0;
    if (prev == NULL) H = p->next;                            // xóa nút đầu
    else prev->next = p->next;
    delete p;
    return 1;
}

float profit(const Model& m) { return m.sQuantity * (m.sPrice - m.bPrice); }

int getProfit(List H, long id, float& out) {                  // d
    for (Node* p = H; p != NULL; p = p->next)
        if (p->info.mComputer == id) { out = profit(p->info); return 1; }
    return 0;                                                 // không có model này
}

void print(const Model& m) {
    printf("%ld %d/%d/%d mua %d ban %d gia %.0f %.0f\\n", m.mComputer,
           m.date.day, m.date.month, m.date.year,
           m.bQuantity, m.sQuantity, m.bPrice, m.sPrice);
}

void printBest(List H) {                                      // e
    if (H == NULL) return;
    float best = profit(H->info);
    for (Node* p = H->next; p != NULL; p = p->next)
        if (profit(p->info) > best) best = profit(p->info);
    for (Node* p = H; p != NULL; p = p->next)                 // có thể nhiều model bằng nhau
        if (profit(p->info) == best) print(p->info);
}

void printAbove(List H, float limit) {                        // f, limit là mã số sinh viên
    for (Node* p = H; p != NULL; p = p->next)
        if (profit(p->info) > limit) print(p->info);
}

float revenue(List H) {                                       // g
    float s = 0;
    for (Node* p = H; p != NULL; p = p->next) s += p->info.sQuantity * p->info.sPrice;
    return s;
}
'''

Chỗ hay mất điểm: quên trường hợp xóa nút đầu ở câu c, và ở câu e chỉ in một model trong khi đề hỏi "những model".`},
{id: 'es09', t: 'find', n: 'Bảng băm với hai cách xử lý đụng độ', min: 12, s: 'Bài tập trong slide S09, trang 64 (phần b thêm vào để so sánh)', q: `Chèn lần lượt các khóa 27, 72, 63, 42, 36, 18, 29, 101 vào bảng băm có 10 ô, h(k) = k mod 10. Vẽ bảng khi xử lý đụng độ bằng:

a) dò tuyến tính

b) móc nối (chaining)`, a: `**a) Dò tuyến tính**

- 27 → ô 7; 72 → ô 2; 63 → ô 3
- 42: ô 2, 3 đã có khóa → ô 4
- 36 → ô 6; 18 → ô 8; 29 → ô 9; 101 → ô 1

| Ô | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| Khóa | – | 101 | 72 | 63 | 42 | – | 36 | 27 | 18 | 29 |

**b) Móc nối**

- Ô 1: 101
- Ô 2: 72 → 42 (hoặc 42 → 72 nếu chèn vào đầu danh sách)
- Ô 3: 63
- Ô 6: 36
- Ô 7: 27
- Ô 8: 18
- Ô 9: 29`},
]);
