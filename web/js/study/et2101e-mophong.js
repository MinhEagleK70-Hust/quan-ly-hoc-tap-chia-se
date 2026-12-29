/* Bài mô phỏng code của ET2101E. Trang Mô phỏng (js/sim.js) đọc STUDY.c.ET2101E.sims, chạy code bằng js/cpp.js rồi vẽ bằng js/simve.js.
   Mỗi bài: { id, t: chủ đề, n: tên, d: ý tưởng, r: trang slide, src: ghi chú nguồn, code, in: ô nhập, cases: dữ liệu có sẵn, chk: kiểm tra thêm, view: cách vẽ, lg: chú thích màu, cmp: 1 để vào bảng so sánh sắp xếp }.
   Trong code, «K» là giá trị ô nhập có mã K, «K#» là số phần tử. Chú thích //! //~ //- chỉ để kể từng bước, app giấu đi khi hiện code. Cách viết xem đầu tệp js/cpp.js. */
{
  const r = String.raw, OWN = 'Code tự soạn.', FOLLOW = 'Code theo slide.';
  const arr = (v, x) => ({ k: 'A', n: 'Dãy số', t: 'arr', min: 2, max: 10, v, ...x }), num = (k, n, v, lo, hi) => ({ k, n, t: 'num', v: String(v), lo, hi }), sel = (k, n, o) => ({ k, n, t: 'sel', o, v: '0' });
  const A = (...L) => L.map(([n, a, x]) => [n, { A: a, ...x }]);

  /* ===== Mảng ===== */
  const arrays = [
    {
      id: 'cx-lap', t: 'cx', n: 'Đếm số lần lặp', d: 'Mỗi lần chạy thân vòng lặp là một chấm. Đổi n để thấy số chấm tăng nhanh hay chậm.', r: [['S02', 9, 10]], src: OWN, cnt: 0,
      in: [sel('V', 'Vòng lặp', [['Hai vòng đủ, n²', 'for (int i = 0; i < n; i++)    //~\n        for (int j = 0; j < n; j++)    //~'], ['Vòng trong chạy tới i', 'for (int i = 0; i < n; i++)    //~\n        for (int j = 0; j <= i; j++)    //~'], ['Vòng trong nhân đôi, n log n', 'for (int i = 0; i < n; i++)    //~\n        for (int j = 1; j < n; j *= 2)    //~'], ['Cả hai cùng nhân đôi', 'for (int i = 1; i < n; i *= 2)    //~\n        for (int j = 1; j < n; j *= 2)    //~']]), num('N', 'n', 5, 2, 12)],
      view: { hide: ['a'], views: [{ k: 'dots', l: 'i' }, { k: 'nums', a: [['dem', 'số lần chạy'], ['n', 'n']] }] }, lg: { ok: 'Đã chạy', wr: 'Vừa chạy', rd: '' },
      code: r`
int main() {
    int n = «N»;
    int dem = 0;
    «V»
            dem++;    //! Lần thứ **{dem}**: i = {i}, j = {j}. @dot(i, j)
    cout << dem;    //! Thân vòng lặp chạy tất cả **{dem}** lần với n = {n}.
    return 0;
}`,
    },
    {
      id: 'arr-chen', t: 'arr', n: 'Chèn vào giữa mảng', d: 'Dời các phần tử phía sau sang phải một ô, bắt đầu từ cuối, rồi mới ghi số mới.', r: [['S03', 22, 24]], src: OWN,
      in: [arr('10, 20, 30, 40, 50', { min: 1, max: 10 }), num('X', 'Số chèn', 25, -99, 999), num('K', 'Vào ô', 2, 0, 10)], chk: P => +P.K > P.A.split(',').length ? `Vào ô: chọn từ 0 đến ${P.A.split(',').length}.` : '',
      cases: A(['Ví dụ trong slide', '10, 20, 30, 40, 50', { X: '25', K: '2' }], ['Chèn vào đầu', '10, 20, 30, 40, 50', { X: '5', K: '0' }], ['Chèn vào cuối', '10, 20, 30, 40, 50', { X: '60', K: '5' }]),
      view: { bars: 0, size: { A: 'n' } },
      code: r`
void chen(int A[], int &n, int x, int k) {
    for (int i = n - 1; i >= k; i--)    //~
        A[i + 1] = A[i];    //! Dời {A[i]} từ ô {i} sang ô {i + 1}.
    A[k] = x;    //! Ô {k} đã trống chỗ, ghi **{x}** vào.
    n++;    //! Mảng có thêm một phần tử, n = {n}.
}

int main() {
    int A[12] = {«A»};
    int n = «A#»;
    chen(A, n, «X», «K»);
    return 0;
}`,
    },
    {
      id: 'arr-xoa', t: 'arr', n: 'Xóa một phần tử khỏi mảng', d: 'Dời các phần tử phía sau sang trái một ô để lấp chỗ trống.', r: [['S03', 22, 24]], src: OWN,
      in: [arr('10, 20, 25, 30, 40, 50'), num('K', 'Xóa ô', 2, 0, 9)], chk: P => +P.K >= P.A.split(',').length ? `Xóa ô: chọn từ 0 đến ${P.A.split(',').length - 1}.` : '',
      cases: A(['Xóa ở giữa', '10, 20, 25, 30, 40, 50', { K: '2' }], ['Xóa ô đầu, dời nhiều nhất', '10, 20, 25, 30, 40, 50', { K: '0' }], ['Xóa ô cuối, không phải dời', '10, 20, 25, 30, 40, 50', { K: '5' }]),
      view: { bars: 0, size: { A: 'n' } },
      code: r`
void xoa(int A[], int &n, int k) {
    for (int i = k; i < n - 1; i++)    //~
        A[i] = A[i + 1];    //! Dời {A[i]} từ ô {i + 1} về ô {i}.
    n--;    //! Bớt một phần tử, n = {n}. Ô cuối không còn thuộc mảng nữa.
}

int main() {
    int A[] = {«A»};
    int n = «A#»;
    xoa(A, n, «K»);
    return 0;
}`,
    },
  ];

  /* ===== Ngăn xếp, hàng đợi ===== */
  const hauTo = P => { const S = []; for (const c of P.S.replace(/ /g, '')) { if (/\d/.test(c)) S.push(+c); else { const b = S.pop(), a = S.pop(); if (a == null || b == null) return 'Biểu thức: chưa đủ hai số trước một phép toán.'; if (c === '/' && !b) return 'Biểu thức: có phép chia cho 0.'; S.push(c === '+' ? a + b : c === '-' ? a - b : c === '*' ? a * b : Math.trunc(a / b)); } } return S.length === 1 ? '' : 'Biểu thức: thừa số, hoặc thiếu phép toán.'; };
  const ops = (v, x) => arr(v, { n: 'Thao tác (số là thêm, 0 là lấy ra)', ops: 1, rn: 9, min: 1, max: 14, lo: 0, hi: 99, ...x });
  const queues = [
    {
      id: 'sq-stack', t: 'sq', n: 'Ngăn xếp bằng mảng', d: 'Thêm và lấy ra đều ở đỉnh: vào sau, ra trước.', r: [['S03', 33, 43]], src: 'Kiểu Stack và các hàm kiểm tra theo slide, Push và Pop tự soạn.', cnt: 0,
      in: [ops('5, 8, 3, 0, 7, 0, 0')], cases: A(['Thêm và lấy xen kẽ', '5, 8, 3, 0, 7, 0, 0'], ['Đảo ngược một dãy', '1, 2, 3, 4, 0, 0, 0, 0'], ['Thêm quá sức chứa', '1, 2, 3, 4, 5, 6, 7'], ['Lấy khi đang rỗng', '4, 0, 0']),
      view: { bars: 0, pile: ['S.info'], size: { 'S.info': 'S.n' }, title: { 'S.info': 'Ngăn xếp S', a: 'Thao tác' }, order: ['S.info'], hide: ['m'] },
      code: r`
const int MAX = 6;
typedef struct {
    int info[MAX];
    unsigned int n;
} Stack;

void Initialize(Stack &S) { S.n = 0; }    //-
bool IsEmpty(Stack S) { return S.n == 0; }    //-
bool IsFull(Stack S) { return S.n == MAX; }    //-

void Push(int K, Stack &S) {
    if (IsFull(S)) return;    //! {?Ngăn xếp đã đầy, không thêm được.|-} ;; s:- ;; e:-
    S.info[S.n] = K;    //! Đặt **{K}** lên đỉnh, ô {S.n}.
    S.n++;    //! Có {S.n} phần tử.
}

int Pop(Stack &S) {
    if (IsEmpty(S)) return 0;    //! {?Ngăn xếp rỗng, không có gì để lấy.|-} ;; s:- ;; e:-
    S.n--;    //~
    return S.info[S.n];    //! Lấy **{S.info[S.n]}** ở đỉnh ra. Còn {S.n} phần tử.
}

int main() {
    int a[] = {«A»}, m = «A#»;
    Stack S;    //~
    Initialize(S);    //! Ngăn xếp rỗng: S.n = 0.
    for (int i = 0; i < m; i++)    //~
        if (a[i] != 0) Push(a[i], S);    //~
        else cout << Pop(S) << " ";    //~
    return 0;
}`,
    },
    {
      id: 'sq-vong', t: 'sq', n: 'Hàng đợi vòng bằng mảng', d: 'Thêm ở cuối, lấy ở đầu. Hết mảng thì quay về ô 0 nhờ phép chia lấy dư.', r: [['S03', 37, 37]], src: 'Code tự soạn, dùng −1 để báo rỗng.', cnt: 0,
      in: [ops('10, 20, 30, 0, 45, 0, 55, 65, 75')], cases: A(['Quay vòng về ô 0', '10, 20, 30, 0, 45, 0, 55, 65, 75'], ['Đầy rồi vẫn thêm', '1, 2, 3, 4, 5, 6'], ['Lấy tới khi rỗng', '7, 8, 0, 0, 0']),
      view: { bars: 0, hide: ['x'], title: { a: 'Mảng a', b: 'Thao tác' }, empty: { a: 0 }, views: [{ k: 'ring', a: 'a', f: 'front', r: 'rear' }], lay: [['ring'], ['b', 'a']] }, lg: { ok: 'Đang trong hàng đợi' },
      code: r`
const int MAX = 5;
int a[MAX];
int front = -1, rear = -1;

void enqueue(int x) {
    if ((rear + 1) % MAX == front) return;    //! {?Ô kế tiếp của rear chính là front: hàng đợi đầy, không thêm được.|-} ;; s:- ;; e:-
    rear = (rear + 1) % MAX;    //! rear tiến một ô, tới ô **{rear}**.
    a[rear] = x;    //! Ghi **{x}** vào ô {rear}.
    if (front == -1) front = 0;    //! c:- ;; s:Đây là phần tử đầu tiên nên front = 0.
}

int dequeue() {
    if (front == -1) return 0;    //! {?front = −1: hàng đợi rỗng, không có gì để lấy.|-} ;; s:- ;; e:-
    int x = a[front];    //! Lấy **{x}** ở ô front = {front}.
    if (front == rear) front = rear = -1;    //! c:- ;; s:Đó là phần tử cuối cùng, đặt lại front = rear = −1.
    else front = (front + 1) % MAX;    //! front tiến một ô, tới ô **{front}**.
    return x;    //! -
}

int main() {
    int b[] = {«A»}, m = «A#»;
    for (int i = 0; i < m; i++)    //~
        if (b[i] != 0) enqueue(b[i]);    //~
        else cout << dequeue() << " ";    //~
    return 0;
}`,
    },
    {
      id: 'sq-hauto', t: 'sq', n: 'Tính biểu thức hậu tố', d: 'Gặp số thì đẩy vào. Gặp phép toán thì lấy hai số ra tính, rồi đẩy kết quả vào.', r: [['S03', 34, 36]], src: OWN, cnt: 0,
      in: [{ k: 'S', n: 'Biểu thức hậu tố, mỗi số một chữ số', t: 'str', max: 24, re: /^[\d+\-*\/ ]+$/, msg: 'chỉ gồm chữ số, + - * / và dấu cách.', v: '8 4 - 3 * 5 +' }], chk: hauTo,
      cases: [['(8 − 4) × 3 + 5', { S: '8 4 - 3 * 5 +' }], ['8 − 4 × 3 (thứ tự hai số)', { S: '8 4 3 * -' }], ['(2 + 3) × (9 − 5)', { S: '2 3 + 9 5 - *' }]],
      view: { bars: 0, pile: ['S'], size: { S: ['top', 1] }, title: { S: 'Ngăn xếp S', s: 'Biểu thức' }, order: ['s'], nohold: 1 },
      code: r`
int S[20], top = -1;
void push(int x) { S[++top] = x; }    //-
int pop() { return S[top--]; }    //-

int tinh(char s[]) {
    for (int i = 0; s[i] != '\0'; i++) {    //~
        char c = s[i];    //~
        if (c == ' ') continue;    //~
        if (c >= '0' && c <= '9')    //~
            push(c - '0');    //! Gặp số: đẩy **{c - '0'}** vào ngăn xếp.
        else {
            int b = pop();    //! Gặp phép toán **{(char)c}**: lấy ra **b = {b}** trước.
            int a = pop();    //! Rồi lấy ra **a = {a}**. Số lấy ra sau đứng bên trái phép toán.
            int kq = 0;    //~
            if (c == '+') kq = a + b;    //~
            if (c == '-') kq = a - b;    //~
            if (c == '*') kq = a * b;    //~
            if (c == '/') kq = a / b;    //~
            push(kq);    //! {a} {(char)c} {b} = **{kq}**, đẩy kết quả vào.
        }
    }
    return pop();    //! Hết biểu thức. Số còn lại trong ngăn xếp là đáp án: **{S[top + 1]}**.
}

int main() {
    char s[] = "«S»";
    cout << tinh(s);    //~
    return 0;
}`,
    },
    {
      id: 'sq-nhiphan', t: 'sq', n: 'Đổi sang nhị phân bằng ngăn xếp', d: 'Chia 2 lấy dư, đẩy số dư vào. Lấy ra thì được các chữ số theo thứ tự ngược lại.', src: 'Code theo đề cuối kỳ 20222, phần đọc hiểu, bài 2 (có chỉnh cách viết).', cnt: 0,
      in: [num('X', 'Số x', 133, 0, 255)], cases: [['Đề 20222: 133', { X: '133' }], ['Số 13', { X: '13' }], ['Số 255', { X: '255' }]],
      view: { bars: 0, pile: ['S'], size: { S: ['top', 1] }, title: { S: 'Ngăn xếp S' }, views: [{ k: 'nums', a: [['x', 'x']] }], order: ['nums', 'S'] },
      code: r`
const int N = 8;
int x = «X»;
int S[10], top = -1;
char output[N];
int len = 0;
void push(int i) { S[++top] = i; }    //-
int pop() { return S[top--]; }    //-

int main() {
    for (int i = 0; i < N; i++) {    //~
        push(x % 2);    //! {x} chia 2 dư **{x % 2}**, đẩy vào ngăn xếp.
        x /= 2;    //! x còn {x}.
    }
    while (top >= 0) {    //~
        output[len] = pop() + '0';    //! Lấy **{output[len]}** ở đỉnh, ghi vào output[{len}].
        cout << output[len];    //~
        len++;    //~
    }
    return 0;
}`,
    },
    {
      id: 'sq-dslk', t: 'sq', n: 'Hàng đợi bằng danh sách liên kết', d: 'Giữ hai con trỏ: F ở đầu để lấy ra, R ở cuối để thêm vào.', r: [['S04', 28, 32]], src: 'Theo slide, có sửa: new Node thay cho new PNode, và gán R = NULL khi lấy phần tử cuối cùng.', cnt: 0,
      in: [ops('1, 2, 3, 0, 4, 0, 0, 0', { max: 12 })], cases: A(['Thêm rồi lấy hết', '1, 2, 3, 0, 4, 0, 0, 0'], ['Lấy khi đang rỗng', '5, 0, 0, 6']),
      view: { bars: 0, title: { a: 'Thao tác' }, novar: ['P'] },
      code: r`
struct Node {
    int info;
    Node *next;
};
typedef Node *PNode;
struct Queue {
    PNode F, R;
};

bool IsEmpty(Queue Q) { return Q.F == NULL; }    //-

void Enqueue(int K, Queue &Q) {
    PNode P = new Node;    //~
    P->info = K;    //~
    P->next = NULL;    //! Tạo nút mới P chứa **{K}**, next = NULL.
    if (IsEmpty(Q)) {    //! {?Hàng đợi đang rỗng.|Hàng đợi đã có phần tử.}
        Q.F = Q.R = P;    //! P vừa là đầu vừa là cuối.
    } else {
        Q.R->next = P;    //! Nối P vào sau nút cuối.
        Q.R = P;    //! R chuyển sang P, nút cuối mới.
    }
}

int Dequeue(Queue &Q) {
    if (IsEmpty(Q)) return 0;    //! {?Hàng đợi rỗng, không có gì để lấy.|-} ;; s:- ;; e:-
    PNode P = Q.F;    //~
    int K = Q.F->info;    //! Lấy **{K}** ở nút đầu F.
    Q.F = Q.F->next;    //! F chuyển sang nút sau.
    if (Q.F == NULL) Q.R = NULL;    //! c:- ;; s:Hết phần tử nên R cũng phải là NULL.
    delete P;    //! Xóa nút cũ.
    return K;    //! -
}

int main() {
    int a[] = {«A»}, m = «A#»;
    Queue Q;    //~
    Q.F = Q.R = NULL;    //! Hàng đợi rỗng: F = R = NULL.
    for (int i = 0; i < m; i++)    //~
        if (a[i] != 0) Enqueue(a[i], Q);    //~
        else cout << Dequeue(Q) << " ";    //~
    return 0;
}`,
    },
  ];

  /* ===== Danh sách liên kết ===== */
  const LIST = r`struct Node {
    int info;
    Node *next;
};
typedef Node *PNode;
typedef Node *LinkedList;

LinkedList Tao(int a[], int n) {    //-
    LinkedList H = NULL;
    for (int i = n - 1; i >= 0; i--) {
        PNode P = new Node;
        P->info = a[i];
        P->next = H;
        H = P;
    }
    return H;
}
PNode Tim(LinkedList H, int x) {    //-
    PNode P = H;
    while (P != NULL && P->info != x) P = P->next;
    return P;
}
void Traverse(LinkedList H) {    //-
    for (PNode P = H; P != NULL; P = P->next) cout << P->info << " ";
}
`;
  const co = (P, k, n) => P.A.split(', ').includes(String(P[k])) ? '' : `${n}: số này không có trong danh sách.`, LV = { bars: 0, hide: ['a'] }, LA = { min: 1, max: 6, uniq: 1, hi: 999, rn: 5 };
  const lists = [
    {
      id: 'll-chen', t: 'll', n: 'Chèn sau một nút', d: 'Nối đuôi trước, nối đầu sau. Làm ngược là mất cả đoạn phía sau.', r: [['S04', 12, 13]], src: 'Hàm InsertAfter theo slide.', cnt: 0,
      in: [arr('10, 20, 30, 40', { n: 'Danh sách', ...LA }), num('P', 'Chèn sau nút', 20, -99, 999), num('K', 'Số mới', 25, -99, 999)], chk: P => co(P, 'P', 'Chèn sau nút'), cases: A(['Chèn vào giữa', '10, 20, 30, 40', { P: '20', K: '25' }], ['Chèn sau nút cuối', '10, 20, 30, 40', { P: '40', K: '50' }]), view: LV,
      code: LIST + r`
PNode InsertAfter(LinkedList &H, PNode P, int K) {
    PNode Q = new Node;    //~
    Q->info = K;    //! Tạo nút mới Q chứa **{K}**. Q chưa nối vào đâu.
    if (H == NULL) {    //~
        H = Q;    //~
        Q->next = NULL;    //! Danh sách rỗng nên Q là nút đầu.
    } else {
        if (P == NULL) return NULL;    //~
        Q->next = P->next;    //! **Nối đuôi:** Q->next trỏ tới nút đang đứng sau P.
        P->next = Q;    //! **Nối đầu:** P->next trỏ tới Q. Xong.
    }
    return Q;    //! -
}

int main() {
    int a[] = {«A»};    //~
    LinkedList H = Tao(a, «A#»);    //! Danh sách ban đầu, H trỏ tới nút đầu.
    PNode P = Tim(H, «P»);    //! P đang trỏ tới nút {P->info}.
    InsertAfter(H, P, «K»);
    Traverse(H);
    return 0;
}`,
    },
    {
      id: 'll-chanle', t: 'll', n: 'Chèn đầu và chèn cuối', d: 'Số chẵn chèn vào cuối, số lẻ chèn vào đầu. Có thêm con trỏ tail nên chèn cuối cũng nhanh.', src: 'Code theo đề cuối kỳ 20222, phần đọc hiểu, bài 3.', r: [['S04', 9, 15]], cnt: 0,
      in: [arr('44, 55, 66, 22, 33, 11', { min: 1, max: 7, rn: 6 })], cases: A(['Đề 20222', '44, 55, 66, 22, 33, 11'], ['Toàn số lẻ: bị đảo ngược', '1, 3, 5, 7'], ['Toàn số chẵn: giữ thứ tự', '2, 4, 6, 8']), view: { bars: 0 },
      code: r`struct Node {
    int info;
    Node *next;
};
Node *head = NULL;
Node *tail = NULL;

int main() {
    int A[] = {«A»}, N = «A#»;
    for (int i = 0; i < N; i++) {    //~
        Node *node = new Node;    //~
        node->info = A[i];    //! Tạo nút mới chứa **{A[i]}**.
        if (A[i] % 2 == 0) {    //! {A[i]} là số {?chẵn, chèn vào cuối.|lẻ, chèn vào đầu.}
            node->next = NULL;    //! Nút này sẽ đứng cuối nên next = NULL.
            if (tail == NULL) head = node;    //! c:- ;; s:Danh sách rỗng nên head cũng trỏ tới nó.
            else tail->next = node;    //! Nối vào sau nút cuối.
            tail = node;    //! tail chuyển sang nút mới.
        } else {
            node->next = head;    //! Nút mới trỏ tới nút đầu hiện tại.
            if (head == NULL) tail = node;    //! c:- ;; s:Danh sách rỗng nên tail cũng trỏ tới nó.
            head = node;    //! head chuyển sang nút mới.
        }
    }
    for (Node *p = head; p != NULL; p = p->next)    //~
        cout << p->info << " ";    //! Đi từ head, in ra **{p->info}**.
    return 0;
}`,
    },
    {
      id: 'll-xoa', t: 'll', n: 'Xóa một nút', d: 'Tìm nút đứng trước, cho nó nối qua đầu nút cần xóa, rồi mới xóa.', r: [['S04', 16, 17]], src: 'Hàm DeleteNode theo slide.', cnt: 0,
      in: [arr('10, 20, 30, 40', { n: 'Danh sách', ...LA }), num('P', 'Xóa nút', 30, -99, 999)], chk: P => co(P, 'P', 'Xóa nút'), cases: A(['Xóa nút ở giữa', '10, 20, 30, 40', { P: '30' }], ['Xóa nút đầu', '10, 20, 30, 40', { P: '10' }], ['Danh sách chỉ có một nút', '10', { P: '10' }]), view: LV,
      code: LIST + r`
PNode DeleteNode(LinkedList &H, PNode P) {
    if (P == NULL) return NULL;    //~
    if (H == P && P->next == NULL) {    //! Chỉ có một nút? {?Đúng.|Không.}
        H = NULL;    //! Danh sách thành rỗng.
        delete P;    //! Xóa nút P.
        return NULL;    //! -
    }
    if (H == P) {    //! P là nút đầu? {?Đúng, chỉ cần dời H.|Không, phải tìm nút đứng trước P.}
        H = P->next;    //! H chuyển sang nút thứ hai.
        delete P;    //! Xóa nút P.
        return H;    //! -
    }
    PNode R = H;    //! Cho R đi từ đầu danh sách.
    while (R->next != P)    //! Sau R {?chưa phải P, đi tiếp.|chính là P. R là nút đứng trước P.}
        R = R->next;    //~
    R->next = P->next;    //! **R->next** nối qua đầu P, tới nút đứng sau P.
    delete P;    //! Đã nối xong, giờ mới xóa P.
    return R->next;    //! -
}

int main() {
    int a[] = {«A»};    //~
    LinkedList H = Tao(a, «A#»);    //! Danh sách ban đầu, H trỏ tới nút đầu.
    PNode Q = Tim(H, «P»);    //! Q trỏ tới nút cần xóa: {Q->info}.
    DeleteNode(H, Q);
    Traverse(H);
    return 0;
}`,
    },
    {
      id: 'll-dao', t: 'll', n: 'Đảo ngược danh sách', d: 'Đi một lượt, đổi chiều từng mũi tên. Cần ba con trỏ: prev, cur, next.', r: [['S04', 18, 18]], src: 'Code tự soạn, dạng đề hay cho đọc.', cnt: 0,
      in: [arr('1, 2, 3, 4', { n: 'Danh sách', ...LA })], cases: A(['Bốn nút', '1, 2, 3, 4'], ['Một nút', '7'], ['Sáu nút', '10, 20, 30, 40, 50, 60']), view: LV,
      code: LIST + r`
void Reverse(LinkedList &H) {
    PNode prev = NULL, cur = H, next;    //! prev = NULL, cur ở nút đầu.
    while (cur != NULL) {    //! {?Còn nút chưa đổi chiều.|cur = NULL, đã đi hết danh sách.}
        next = cur->next;    //! Nhớ nút phía sau, vì sắp cắt mũi tên này.
        cur->next = prev;    //! **Đổi chiều:** {cur->info} trỏ ngược về trước.
        prev = cur;    //! prev tiến lên nút vừa đổi.
        cur = next;    //! cur tiến sang nút đã nhớ.
    }
    H = prev;    //! H chuyển sang nút cuối cũ, giờ là nút đầu.
}

int main() {
    int a[] = {«A»};    //~
    LinkedList H = Tao(a, «A#»);    //! Danh sách ban đầu.
    Reverse(H);
    Traverse(H);
    return 0;
}`,
    },
    {
      id: 'll-kep', t: 'll', n: 'Danh sách kép: chèn và xóa', d: 'Mỗi nút biết cả nút trước và nút sau, nên xóa không cần đi tìm nút đứng trước.', r: [['S04', 19, 22]], src: 'Kiểu dữ liệu theo slide, hai hàm tự soạn.', cnt: 0,
      in: [arr('10, 20, 30', { n: 'Danh sách', ...LA, min: 2, max: 4, rn: 3 }), num('P', 'Chèn sau nút', 10, -99, 999), num('K', 'Số mới', 15, -99, 999)], chk: P => co(P, 'P', 'Chèn sau nút'), cases: A(['Chèn giữa rồi xóa nút sau nó', '10, 20, 30', { P: '10', K: '15' }], ['Chèn vào cuối rồi xóa', '10, 20, 30', { P: '30', K: '40' }]), view: LV,
      code: r`struct DNode {
    int info;
    DNode *nextL, *nextR;
};
struct DoubleLinkedList {
    DNode *H, *T;
};

void Tao(DoubleLinkedList &L, int a[], int n) {    //-
    L.H = L.T = NULL;
    for (int i = 0; i < n; i++) {
        DNode *P = new DNode;
        P->info = a[i];
        P->nextL = L.T;
        P->nextR = NULL;
        if (L.T == NULL) L.H = P;
        else L.T->nextR = P;
        L.T = P;
    }
}
DNode *Tim(DoubleLinkedList L, int x) {    //-
    DNode *P = L.H;
    while (P != NULL && P->info != x) P = P->nextR;
    return P;
}

DNode *InsertAfter(DoubleLinkedList &L, DNode *P, int K) {
    DNode *Q = new DNode;    //~
    Q->info = K;    //! Tạo nút mới Q chứa **{K}**.
    Q->nextL = P;    //! Bên trái của Q là P.
    Q->nextR = P->nextR;    //! Bên phải của Q là nút đang đứng sau P.
    if (P->nextR == NULL) L.T = Q;    //! c:- ;; s:P là nút cuối nên T chuyển sang Q.
    else P->nextR->nextL = Q;    //! Nút đứng sau P trỏ ngược lại Q.
    P->nextR = Q;    //! P trỏ tới Q. Đủ bốn mũi tên.
    return Q;    //! -
}

void DeleteNode(DoubleLinkedList &L, DNode *P) {
    if (P->nextL == NULL) L.H = P->nextR;    //! c:- ;; s:P là nút đầu nên H chuyển sang nút sau.
    else P->nextL->nextR = P->nextR;    //! Nút bên trái nối thẳng sang nút bên phải P.
    if (P->nextR == NULL) L.T = P->nextL;    //! c:- ;; s:P là nút cuối nên T lùi về nút trước.
    else P->nextR->nextL = P->nextL;    //! Nút bên phải nối ngược về nút bên trái P.
    delete P;    //! Xóa P.
}

int main() {
    int a[] = {«A»};    //~
    DoubleLinkedList L;    //~
    Tao(L, a, «A#»);    //! Danh sách kép ban đầu. H ở đầu, T ở cuối.
    DNode *M = Tim(L, «P»);    //! M trỏ tới nút {M->info}.
    DNode *Q = InsertAfter(L, M, «K»);    //~
    if (Q->nextR != NULL) DeleteNode(L, Q->nextR);    //! c:Giờ xóa một nút: {?nút đứng sau nút vừa chèn.|không có nút nào sau nó nên xóa chính nó.}
    else DeleteNode(L, Q);    //~
    return 0;
}`,
    },
  ];

  /* ===== Đệ quy ===== */
  const recs = [
    {
      id: 'rec-fact', t: 'rec', n: 'Giai thừa', d: 'Gọi dần xuống tới trường hợp cơ sở, rồi nhân ngược lên.', r: [['S05', 11, 21]], src: FOLLOW, cnt: 0, in: [num('N', 'n', 5, 0, 10)], view: { views: [{ k: 'calls', fn: /^Fact$/ }] }, lg: { rd: 'Đang chạy', wait: 'Đang chờ', ok: 'Đã xong', wr: '' },
      code: r`
int Fact(int n) {
    if (n <= 1) return 1;    //! c:n = {n}: {?trường hợp cơ sở, trả về 1 luôn.|chưa tới trường hợp cơ sở, phải gọi tiếp.}
    else return n * Fact(n - 1);
}

int main() {
    cout << Fact(«N»);
    return 0;
}`,
    },
    {
      id: 'rec-fib', t: 'rec', n: 'Dãy Fibonacci', d: 'Mỗi lần gọi đẻ ra hai lần gọi nữa, nên nhiều giá trị bị tính lại nhiều lần.', r: [['S05', 7, 7], ['S05', 20, 22]], src: FOLLOW, cnt: 0, in: [num('N', 'n', 5, 1, 8)], view: { views: [{ k: 'calls', fn: /^Fibo$/ }] }, lg: { rd: 'Đang chạy', wait: 'Đang chờ', ok: 'Đã xong', wr: '' },
      code: r`
int Fibo(int n) {
    if (n <= 2) return 1;    //! c:n = {n}: {?trường hợp cơ sở, trả về 1.|gọi tiếp hai lần, với n − 1 và n − 2.}
    return Fibo(n - 1) + Fibo(n - 2);
}

int main() {
    cout << Fibo(«N»);
    return 0;
}`,
    },
    {
      id: 'rec-hanoi', t: 'rec', n: 'Tháp Hà Nội', d: 'Chuyển n − 1 đĩa sang cọc phụ, chuyển đĩa lớn nhất, rồi chuyển n − 1 đĩa về đích.', r: [['S05', 23, 27]], src: 'Theo slide: chuyển từ A sang B, dùng C làm trung gian.', cnt: 0, in: [num('N', 'Số đĩa', 3, 1, 5)],
      view: V => ({ views: [{ k: 'hanoi', n: +V.N }, { k: 'calls', fn: /^TowerHN$/, short: 1, sep: ' ', max: 24, t: 'Các lần gọi TowerHN(n, từ, tới, trung gian)' }] }), lg: { rd: 'Đang chạy', wait: 'Đang chờ', ok: 'Đã xong', wr: '' },
      code: r`
void Transfer(char A, char B) {    //-
    cout << A << "->" << B << " ";
}

void TowerHN(int n, char A, char B, char C) {    //! f:Cần chuyển **{n}** đĩa từ {A} sang {B}, dùng {C} làm trung gian.
    if (n == 1) Transfer(A, B);    //! c:- ;; s:Chuyển một đĩa từ **{A}** sang **{B}**. @move(A, B)
    else {
        TowerHN(n - 1, A, C, B);
        TowerHN(1, A, B, C);
        TowerHN(n - 1, C, B, A);
    }
}    //! e:-

int main() {
    TowerHN(«N», 'A', 'B', 'C');
    return 0;
}`,
    },
    {
      id: 'rec-hau', t: 'rec', n: 'Xếp hậu bằng quay lui', d: 'Mỗi hàng đặt một quân. Hàng sau không còn chỗ thì quay lại nhấc quân hàng trước.', r: [['S05', 29, 36]], src: 'Theo ý tưởng trong slide, code tự soạn, dừng ở nghiệm đầu tiên.', cnt: 0, in: [sel('N', 'Số quân', [['4 quân', '4'], ['5 quân', '5'], ['6 quân', '6'], ['8 quân', '8']])],
      view: { hide: ['x'], views: [{ k: 'board', x: 'x', n: 'N', i: 'i', j: 'j', base: 1 }] }, lg: { rd: 'Ô đang thử', atk: 'Bị quân phía trên chiếu', bad: 'Thử mà bị chiếu', wr: '' },
      code: r`
const int N = «N»;
int x[N + 1];          // x[i] là cột của quân hậu ở hàng i
bool xong = false;

bool DatDuoc(int i, int j) {    //-
    for (int k = 1; k < i; k++)
        if (x[k] == j || abs(x[k] - j) == i - k) return false;
    return true;
}

void Try(int i) {    //! f:-
    for (int j = 1; j <= N && !xong; j++) {    //~
        if (DatDuoc(i, j)) {    //! Hàng {i}, cột {j}: {?không bị chiếu, đặt hậu vào đây.|bị chiếu, thử cột sau.}
            x[i] = j;    //~
            if (i == N) xong = true;    //! c:- ;; s:Đặt đủ {N} quân, không quân nào chiếu nhau. **Tìm được một nghiệm.**
            else Try(i + 1);    //~
            if (!xong) x[i] = 0;    //! c:- ;; s:Hàng {i + 1} không còn cột nào hợp lệ. **Quay lui:** nhấc quân ở hàng {i} ra.
        }
    }
}    //! e:-

int main() {
    Try(1);
    for (int i = 1; i <= N; i++) cout << x[i] << " ";    //~
    return 0;
}`,
    },
  ];

  /* ===== Cây ===== */
  const TREE = r`struct Node {
    char Info;
    Node *LP, *RP;
};
typedef Node *PNode;

PNode Tao(char s[], int n, int i) {    //-
    if (i >= n || s[i] == '.') return NULL;
    PNode P = new Node;
    P->Info = s[i];
    P->LP = Tao(s, n, 2 * i + 1);
    P->RP = Tao(s, n, 2 * i + 2);
    return P;
}
`;
  const mocoi = P => { const s = P.S; if (s[0] === '.') return 'Cây: ô đầu tiên là gốc, không được để trống.'; for (let i = 1; i < s.length; i++) if (s[i] !== '.' && s[i - 1 >> 1] === '.') return `Cây: “${s[i]}” ở vị trí ${i + 1} không có nút cha.`; return ''; };
  const cay = v => ({ k: 'S', n: 'Cây theo mức, dấu chấm là chỗ trống', t: 'str', max: 15, re: /^[A-Za-z0-9.]+$/, msg: 'chỉ gồm chữ, số và dấu chấm, viết liền nhau.', v }), TC = [['Bảy nút', { S: 'ABCDEFG' }], ['Có chỗ trống', { S: 'ABCD..EFG' }], ['Lệch hẳn một bên', { S: 'A.B...C' }], ['Cây 1 đến 6 của slide', { S: '12345.6' }]], TV = { bars: 0, hide: ['s'], novar: ['s'] }, TL = { rd: '', wr: '', ok: 'Đã thăm', wait: 'Đang chờ quay lại' };
  const duyet = (id, n, f, d, L, r1) => ({
    id, t: 'tree', n, d, r: [r1], src: FOLLOW, cnt: 0, in: [cay('ABCDEFG')], chk: mocoi, cases: TC, view: TV, lg: TL,
    code: TREE + `\nvoid ${f}(PNode T) {    //! f:-\n    if (T == NULL) return;    //! c:{?T = NULL: không có nút nào ở đây, quay lại.|Tới một nút, làm lần lượt các dòng dưới.} ;; s:- ;; e:-\n${L.map(x => x === 'V' ? '    cout << T->Info << " ";    //! Thăm **{T->Info}**. @seen(T)' : `    ${f}(T->${x});`).join('\n')}\n}    //! e:Xong cả cây con gốc {T->Info}, quay lại.\n\nint main() {\n    char s[] = "«S»";    //~\n    PNode T = Tao(s, «S#», 0);    //! Cây ban đầu, T trỏ tới gốc.\n    ${f}(T);\n    return 0;\n}`,
  });
  const BST = r`struct Node {
    int Key;
    Node *LP, *RP;
};
typedef Node *PNode;
typedef Node *BSearchTree;
`, INS = quiet => r`
void InsertT(BSearchTree &Root, int x) {    ${quiet ? '//-' : '//! f:-'}
    if (Root == NULL) {    ${quiet ? '' : '//~'}
        PNode Q = new Node;    ${quiet ? '' : '//~'}
        Q->Key = x;    ${quiet ? '' : '//~'}
        Q->LP = Q->RP = NULL;    ${quiet ? '' : '//~'}
        Root = Q;    ${quiet ? '' : '//! Tới chỗ trống: gắn nút mới **{x}** vào đây. @seen(Root)'}
    } else {
        if (x < Root->Key) InsertT(Root->LP, x);    ${quiet ? '' : '//! c:{x} so với {Root->Key}: {?nhỏ hơn, sang trái.|không nhỏ hơn, xét sang phải.}'}
        else if (x > Root->Key) InsertT(Root->RP, x);    ${quiet ? '' : '//! c:{x} so với {Root->Key}: {?lớn hơn, sang phải.|bằng nhau, đã có trong cây nên không chèn.}'}
    }
}    ${quiet ? '' : '//! e:-'}
`.replace(/ +$/gm, ''), KEYS = (v, x) => arr(v, { n: 'Chèn lần lượt', min: 1, max: 10, uniq: 1, ...x });
  const trees = [
    duyet('tree-truoc', 'Duyệt cây: trước', 'PreOrder', 'Gốc, trái, phải. Thăm nút ngay khi tới.', ['V', 'LP', 'RP'], ['S06', 47, 47]),
    duyet('tree-giua', 'Duyệt cây: giữa', 'InOrder', 'Trái, gốc, phải. Đi hết bên trái rồi mới thăm nút.', ['LP', 'V', 'RP'], ['S06', 48, 48]),
    duyet('tree-sau', 'Duyệt cây: sau', 'PostOrder', 'Trái, phải, gốc. Xong cả hai bên rồi mới thăm nút.', ['LP', 'RP', 'V'], ['S06', 49, 49]),
    {
      id: 'tree-muc', t: 'tree', n: 'Duyệt cây: theo mức', d: 'Dùng hàng đợi: lấy một nút ra thăm, rồi cho hai con của nó vào cuối.', r: [['S06', 37, 49]], src: OWN, cnt: 0, in: [cay('ABCDEFG')], chk: mocoi, cases: TC, view: { ...TV, title: { Q: 'Hàng đợi Q' } }, lg: { ...TL, wait: '' },
      code: '#include <queue>\n' + TREE + r`
void LevelOrder(PNode T) {
    queue<PNode> Q;    //~
    if (T != NULL) Q.push(T);    //! c:- ;; s:Cho gốc vào hàng đợi.
    while (!Q.empty()) {    //! {?Hàng đợi còn nút, làm tiếp.|Hàng đợi rỗng, xong.}
        PNode P = Q.front();    //~
        Q.pop();    //~
        cout << P->Info << " ";    //! Lấy **{P->Info}** ở đầu hàng đợi ra và thăm. @seen(P)
        if (P->LP != NULL) Q.push(P->LP);    //! c:- ;; s:Cho con trái vào cuối hàng đợi.
        if (P->RP != NULL) Q.push(P->RP);    //! c:- ;; s:Cho con phải vào cuối hàng đợi.
    }
}

int main() {
    char s[] = "«S»";    //~
    PNode T = Tao(s, «S#», 0);    //! Cây ban đầu, T trỏ tới gốc.
    LevelOrder(T);
    return 0;
}`,
    },
    {
      id: 'tree-cao', t: 'tree', n: 'Chiều cao và số nút', d: 'Hỏi con trái, hỏi con phải, rồi ghép hai câu trả lời lại.', r: [['S06', 14, 17]], src: 'Code tự soạn. Chiều cao ở đây đếm số nút trên đường dài nhất, như trang 17 của slide.', cnt: 0, in: [sel('K', 'Tính', [['Chiều cao', '1 + max(a, b)'], ['Số nút', '1 + a + b']]), cay('ABCD..EF')], chk: mocoi, cases: TC.map(c => [c[0], { K: '0', ...c[1] }]), view: TV, lg: TL,
      code: TREE + r`
int Tinh(PNode T) {    //! f:-
    if (T == NULL) return 0;    //! c:{?Không có nút, trả về 0.|Tới một nút, hỏi bên trái trước.} ;; s:- ;; e:-
    int a = Tinh(T->LP);    //! Nút {T->Info}: bên trái trả về **a = {a}**.
    int b = Tinh(T->RP);    //! Nút {T->Info}: bên phải trả về **b = {b}**.
    return «K»;    //! Nút {T->Info} trả về **{«K»}**. @seen(T)
}

int main() {
    char s[] = "«S»";    //~
    PNode T = Tao(s, «S#», 0);    //! Cây ban đầu, T trỏ tới gốc.
    cout << Tinh(T);
    return 0;
}`,
    },
    {
      id: 'tree-bieuthuc', t: 'tree', n: 'Tính cây biểu thức', d: 'Lá là số, nút trong là phép toán. Tính xong hai bên rồi mới làm phép ở nút.', r: [['S06', 73, 74]], src: OWN, cnt: 0, in: [{ k: 'S', n: 'Cây theo mức, dấu chấm là chỗ trống', t: 'str', max: 15, re: /^[\d+\-*.]+$/, msg: 'chỉ gồm chữ số, + - * và dấu chấm.', v: '+*5-3..84' }],
      chk: P => { const e = mocoi(P), s = P.S; if (e) return e; for (let i = 0; i < s.length; i++) { const k = [s[2 * i + 1], s[2 * i + 2]].filter(c => c && c !== '.').length; if (/[+*-]/.test(s[i]) && k < 2) return `Cây: phép ${s[i]} ở vị trí ${i + 1} cần đủ hai con.`; if (/\d/.test(s[i]) && k) return `Cây: số ${s[i]} ở vị trí ${i + 1} phải là lá.`; } return ''; },
      cases: [['(8 − 4) × 3 + 5', { S: '+*5-3..84' }], ['(2 + 3) × (9 − 5)', { S: '*+-2395' }], ['8 − 4 × 3', { S: '-8*..43' }]], view: TV, lg: TL,
      code: TREE + r`
int Tinh(PNode T) {    //! f:-
    if (T->LP == NULL) return T->Info - '0';    //! c:{T->Info} {?là lá, trả về chính số đó.|là phép toán, tính bên trái trước.} @seen(T->LP == NULL ? T : T->LP->LP) ;; s:- ;; e:-
    int a = Tinh(T->LP);    //! Phép {T->Info}: bên trái được **a = {a}**.
    int b = Tinh(T->RP);    //! Phép {T->Info}: bên phải được **b = {b}**.
    if (T->Info == '+') return a + b;    //! c:- ;; s:Trả về {a} + {b} = **{a + b}**. @seen(T)
    if (T->Info == '-') return a - b;    //! c:- ;; s:Trả về {a} − {b} = **{a - b}**. @seen(T)
    return a * b;    //! Trả về {a} × {b} = **{a * b}**. @seen(T)
}

int main() {
    char s[] = "«S»";    //~
    PNode T = Tao(s, «S#», 0);    //! Cây biểu thức, T trỏ tới gốc.
    cout << Tinh(T);
    return 0;
}`,
    },
    {
      id: 'bst-chen', t: 'bst', n: 'Chèn vào cây tìm kiếm', d: 'Nhỏ hơn thì sang trái, lớn hơn thì sang phải, tới chỗ trống thì gắn vào.', r: [['S06', 50, 57]], src: 'Hàm InsertT theo slide.', cnt: 0, in: [KEYS('40, 60, 20, 50, 90, 80, 70, 10, 30')], cases: A(['Đề 20241', '40, 60, 20, 50, 90, 80, 70, 10, 30'], ['Dãy đã xếp sẵn: cây suy biến', '1, 2, 3, 4, 5, 6'], ['Cây trong slide', '4, 2, 9, 8, 11, 6, 10, 5, 7']), view: { bars: 0, title: { a: 'Dãy cần chèn' }, lay: [['a'], ['Node']] }, lg: { ok: 'Vừa gắn vào' },
      code: BST + INS(0) + r`
int main() {
    int a[] = {«A»}, n = «A#»;
    BSearchTree T = NULL;    //~
    for (int i = 0; i < n; i++) {    //~
        int x = a[i];    //! Chèn **{x}**, bắt đầu từ gốc.
        InsertT(T, x);
    }
    return 0;
}`,
    },
    {
      id: 'bst-tim', t: 'bst', n: 'Tìm trong cây tìm kiếm', d: 'Mỗi lần so sánh bỏ được cả một bên cây.', r: [['S06', 55, 55]], src: 'Hàm Search theo slide.', cnt: 0, in: [KEYS('40, 60, 20, 50, 90, 80, 70, 10, 30', { n: 'Cây tạo từ dãy' }), num('X', 'Tìm số', 70, -99, 999)], cases: A(['Có trong cây', '40, 60, 20, 50, 90, 80, 70, 10, 30', { X: '70' }], ['Không có trong cây', '40, 60, 20, 50, 90, 80, 70, 10, 30', { X: '55' }]), view: { bars: 0, hide: ['a'] }, lg: { ok: 'Tìm thấy', wait: 'Đã đi qua', wr: '' },
      code: BST + INS(1) + r`
PNode Search(BSearchTree T, int x) {    //! f:-
    if (T == NULL) return NULL;    //! c:{?Đã đi hết đường mà không gặp: không có trong cây.|-} ;; s:- ;; e:-
    if (x == T->Key) return T;    //! c:{x} so với {T->Key}: {?bằng nhau, tìm thấy.|khác nhau, đi tiếp.} ;; s:Trả về con trỏ tới nút **{T->Key}**. @seen(T) ;; e:-
    if (x < T->Key) return Search(T->LP, x);    //! c:{x} so với {T->Key}: {?nhỏ hơn, sang trái.|lớn hơn, sang phải.} ;; s:- ;; e:-
    else return Search(T->RP, x);    //! -
}

int main() {
    int a[] = {«A»};    //~
    BSearchTree T = NULL;    //~
    for (int i = 0; i < «A#»; i++) InsertT(T, a[i]);    //~
    PNode P = NULL;    //! Cây đã dựng xong. Tìm số **«X»**.
    P = Search(T, «X»);    //! -
    if (P != NULL) cout << "Tim thay";    //! c:- ;; s:**Tìm thấy** {P->Key}.
    else cout << "Khong co";    //! **Không có** «X» trong cây.
    return 0;
}`,
    },
    {
      id: 'bst-xoa', t: 'bst', n: 'Xóa khỏi cây tìm kiếm', d: 'Nút có hai con thì thay bằng nút lớn nhất của cây con trái, rồi xóa nút đó.', r: [['S06', 56, 61]], src: 'Theo slide, đã sửa lỗi gõ P->RP = NULL ở trang 60 thành ==.', cnt: 0, in: [KEYS('4, 2, 9, 8, 11, 6, 10, 5, 7', { n: 'Cây tạo từ dãy' }), num('X', 'Xóa số', 9, -99, 999)], cases: A(['Nút có hai con', '4, 2, 9, 8, 11, 6, 10, 5, 7', { X: '9' }], ['Nút có một con', '4, 2, 9, 8, 11, 6, 10, 5, 7', { X: '8' }], ['Nút lá', '4, 2, 9, 8, 11, 6, 10, 5, 7', { X: '10' }], ['Hai con, phải đi sâu', '40, 20, 60, 10, 30, 25, 35, 50', { X: '40' }]), view: { bars: 0, hide: ['a'] }, lg: { wait: 'Đã đi qua' },
      code: BST + INS(1) + r`
void DelNode(PNode &P) {
    PNode Q, R;    //~
    if (P->LP == NULL) {    //! Bên trái của {P->Key} {?trống.|có nút.}
        Q = P;    //! Cho Q giữ nút cần xóa.
        P = P->RP;    //! Đưa cây con phải lên thế chỗ (có thể là NULL).
    } else if (P->RP == NULL) {    //! Bên phải của {P->Key} {?trống.|cũng có nút: đây là nút có hai con.}
        Q = P;    //! Cho Q giữ nút cần xóa.
        P = P->LP;    //! Đưa cây con trái lên thế chỗ.
    } else {
        Q = P->LP;    //! Tìm nút lớn nhất của cây con trái: xuống trái một bước, tới {Q->Key}.
        if (Q->RP == NULL) {    //! {Q->Key} {?không có con phải nên là lớn nhất.|có con phải, còn số lớn hơn.}
            P->Key = Q->Key;    //! Chép **{Q->Key}** lên chỗ cần xóa.
            P->LP = Q->LP;    //! Nối cây con trái của Q lên thay Q.
        } else {
            do {    //~
                R = Q;    //~
                Q = Q->RP;    //! Đi sang phải, tới {Q->Key}. R là cha của Q.
            } while (Q->RP != NULL);    //~
            P->Key = Q->Key;    //! {Q->Key} là lớn nhất bên trái. Chép **{Q->Key}** lên chỗ cần xóa.
            R->RP = Q->LP;    //! Nối cây con trái của Q lên thay Q.
        }
    }
    delete Q;    //! Xóa nút Q.
}

void DeleteT(BSearchTree &Root, int x) {    //! f:-
    if (Root != NULL) {    //! {?-|Đi hết đường mà không gặp số cần xóa. Cây giữ nguyên.}
        if (x < Root->Key) DeleteT(Root->LP, x);    //! c:{x} so với {Root->Key}: {?nhỏ hơn, sang trái.|không nhỏ hơn.}
        else if (x > Root->Key) DeleteT(Root->RP, x);    //! c:{x} so với {Root->Key}: {?lớn hơn, sang phải.|bằng nhau, đây là nút cần xóa.}
        else DelNode(Root);
    }
}    //! e:-

int main() {
    int a[] = {«A»};    //~
    BSearchTree T = NULL;    //~
    for (int i = 0; i < «A#»; i++) InsertT(T, a[i]);    //~
    int x = «X»;    //! Cây đã dựng xong. Xóa **{x}**.
    DeleteT(T, x);
    return 0;
}`,
    },
    {
      id: 'bst-avl', t: 'bst', n: 'Cây AVL', d: 'Chèn như cây tìm kiếm, rồi đi ngược lên. Nút nào lệch 2 thì quay.', r: [['S09', 21, 21]], src: 'Slide chỉ nêu khái niệm, code tự soạn.', cnt: 0, in: [KEYS('19, 30, 35, 15, 25, 17')], cases: A(['Đề 20242', '19, 30, 35, 15, 25, 17'], ['Đề 20241', '40, 60, 20, 50, 80, 90, 70, 10, 30'], ['Đề 20222', '55, 66, 11, 44, 77, 99, 88, 22, 33'], ['Dãy đã xếp sẵn', '1, 2, 3, 4, 5, 6, 7']), view: { bars: 0, title: { a: 'Dãy cần chèn' }, lay: [['a'], ['Node']] }, lg: { ok: 'Vừa gắn vào' },
      code: BST + r`
int Cao(PNode T) {    //-
    if (T == NULL) return 0;
    return 1 + max(Cao(T->LP), Cao(T->RP));
}
void QuayPhai(PNode &T) {    //-
    PNode Q = T->LP;
    T->LP = Q->RP;
    Q->RP = T;
    T = Q;
}
void QuayTrai(PNode &T) {    //-
    PNode Q = T->RP;
    T->RP = Q->LP;
    Q->LP = T;
    T = Q;
}

void InsertAVL(PNode &Root, int x) {    //! f:-
    if (Root == NULL) {    //~
        Root = new Node;    //~
        Root->Key = x;    //~
        Root->LP = Root->RP = NULL;    //! Tới chỗ trống: gắn nút mới **{x}** vào đây. @seen(Root)
        return;    //! -
    }
    if (x < Root->Key) InsertAVL(Root->LP, x);    //! c:{x} so với {Root->Key}: {?nhỏ hơn, sang trái.|lớn hơn, sang phải.}
    else InsertAVL(Root->RP, x);    //~
    int b = Cao(Root->LP) - Cao(Root->RP);    //! Đi ngược về {Root->Key}: cao trái trừ cao phải = **{b}**, {b > 1 || b < -1 ? "lệch quá 1 nên phải quay." : "vẫn cân bằng."}
    if (b > 1) {    //! c:-
        if (x > Root->LP->Key) QuayTrai(Root->LP);    //! c:- ;; s:Kiểu trái phải: quay trái ở nút con trước, **{Root->LP->Key}** lên thay.
        QuayPhai(Root);    //! Quay phải tại {-Root->Key}: **{Root->Key}** lên làm gốc.
    }
    if (b < -1) {    //! c:-
        if (x < Root->RP->Key) QuayPhai(Root->RP);    //! c:- ;; s:Kiểu phải trái: quay phải ở nút con trước, **{Root->RP->Key}** lên thay.
        QuayTrai(Root);    //! Quay trái tại {-Root->Key}: **{Root->Key}** lên làm gốc.
    }
}    //! e:-

void PreOrder(PNode T) {    //-
    if (T == NULL) return;
    cout << T->Key << " ";
    PreOrder(T->LP);
    PreOrder(T->RP);
}

int main() {
    int a[] = {«A»}, n = «A#»;
    PNode T = NULL;    //~
    for (int i = 0; i < n; i++) {    //~
        int x = a[i];    //! Chèn **{x}**, bắt đầu từ gốc.
        InsertAVL(T, x);
    }
    PreOrder(T);    //! Xong. Duyệt trước để đối chiếu với đáp án.
    return 0;
}`,
    },
  ];

  /* ===== Sắp xếp ===== */
  const SV = (x = {}) => ({ title: { A: 'Mảng A' }, ...x }), D20242 = '44, 55, 33, 22, 11, 66, 88, 77', RUN = f => `
int main() {
    int A[] = {«A»};
    int N = «A#»;    //~
    ${f}
    for (int i = 0; i < N; i++) cout << A[i] << " ";    //~
    return 0;
}`, DONE = { ok: 'Đã đúng chỗ' };
  const sorts = [
    {
      id: 'sort-chon', t: 'sort1', cmp: 1, n: 'Sắp xếp chọn', d: 'Mỗi lượt tìm số nhỏ nhất trong đoạn chưa xếp, đổi nó về đầu đoạn.', r: [['S07', 10, 14]], src: FOLLOW, in: [arr('3, 2, 4, 5, 1, 7, 6')], cases: A(['Ví dụ trong bài học', '3, 2, 4, 5, 1, 7, 6'], ['Tám số bất kỳ', '64, 25, 12, 22, 11, 90, 34, 5'], ['Đã xếp sẵn', '1, 2, 3, 4, 5, 6'], ['Xếp ngược', '6, 5, 4, 3, 2, 1']), view: SV(), lg: DONE,
      code: r`
void selectionSort(int A[], int N) {
    int m;
    for (int i = 0; i < N - 1; i++) {    //~
        m = i;    //! Lượt {i + 1}: tạm coi A[{i}] = {A[i]} là nhỏ nhất. @done(0, i - 1)
        for (int k = i + 1; k < N; k++)    //~
            if (A[k] < A[m]) m = k;    //! s:Số nhỏ nhất mới là **{A[m]}**, ở ô {m}.
        if (m != i) swap(A[i], A[m]);    //! c:- ;; s:Hết đoạn. Đổi số nhỏ nhất **{A[i]}** về ô {i}. @done(0, i)
    }
}    //! e:Đã xếp xong. @done(0, N - 1)
` + RUN('selectionSort(A, N);'),
    },
    {
      id: 'sort-noibot', t: 'sort1', cmp: 1, n: 'Sắp xếp nổi bọt', d: 'So từng cặp cạnh nhau từ cuối về đầu, ngược thứ tự thì đổi. Số nhỏ nổi dần lên đầu.', r: [['S07', 15, 20]], src: FOLLOW, in: [arr('3, 2, 4, 5, 1, 7, 6')], cases: A(['Ví dụ trong bài học', '3, 2, 4, 5, 1, 7, 6'], ['Đề 20242', '33, 22, 44, 66, 11, 55, 88, 77'], ['Đã xếp sẵn: dừng sau một lượt', '1, 2, 3, 4, 5, 6'], ['Xếp ngược', '6, 5, 4, 3, 2, 1']), view: SV(), lg: DONE,
      code: r`
void bubbleSort(int A[], int N) {
    int i = 0;    //~
    bool sorted = false;    //~
    while (!sorted && i < N - 1) {    //! {?Bắt đầu một lượt mới, đi từ cuối dãy về đầu.|Lượt vừa rồi không phải đổi gì, hoặc đã đủ số lượt. Dừng.}
        sorted = true;    //~
        for (int k = N - 2; k >= i; k--)    //~
            if (A[k] > A[k + 1]) {
                swap(A[k], A[k + 1]);
                sorted = false;    //~
            }
        i++;    //! Hết lượt {i}: **{A[i - 1]}** đã về ô {i - 1}. @done(0, i - 1)
    }
}    //! e:Đã xếp xong. @done(0, N - 1)
` + RUN('bubbleSort(A, N);'),
    },
    {
      id: 'sort-chen', t: 'sort1', cmp: 1, n: 'Sắp xếp chèn', d: 'Cầm từng số lên, dời các số lớn hơn sang phải, rồi đặt nó vào chỗ trống. Giống xếp bài trên tay.', r: [['S07', 21, 25]], src: FOLLOW, in: [arr('3, 2, 4, 5, 1, 7, 6')], cases: A(['Ví dụ trong bài học', '3, 2, 4, 5, 1, 7, 6'], ['Tám số bất kỳ', '64, 25, 12, 22, 11, 90, 34, 5'], ['Đã xếp sẵn: nhanh nhất', '1, 2, 3, 4, 5, 6'], ['Xếp ngược: chậm nhất', '6, 5, 4, 3, 2, 1']), view: SV(), lg: { ok: 'Đoạn đã có thứ tự' },
      code: r`
void insertionSort(int A[], int N) {
    int i, k, b;
    for (i = 0; i < N - 1; i++) {    //~
        k = i;    //~
        b = A[i + 1];    //! Cầm **b = {b}** ở ô {i + 1} lên. @done(0, i)
        while (k >= 0 && b < A[k]) {
            A[k + 1] = A[k];    //! Dời {A[k]} sang phải một ô.
            k--;    //~
        }
        A[k + 1] = b;    //! Đặt **{b}** vào ô {k + 1}. @done(0, i + 1)
    }
}    //! e:Đã xếp xong. @done(0, N - 1)
` + RUN('insertionSort(A, N);'),
    },
    {
      id: 'sort-nhanh', t: 'sort2', cmp: 1, n: 'Sắp xếp nhanh', d: 'Lấy số đầu làm chốt, dồn số nhỏ sang trái, số lớn sang phải, rồi làm tiếp với từng bên.', r: [['S07', 27, 36]], src: 'Theo slide, có đổi chỗ hai điều kiện trong while để không đọc ra ngoài mảng.', in: [arr('13, 12, 14, 15, 11, 17, 16')], cases: A(['Ví dụ trong slide', '13, 12, 14, 15, 11, 17, 16'], ['Đề 20242', D20242], ['Đề 20222', '55, 11, 66, 22, 99, 88, 33, 44, 77'], ['Đã xếp sẵn: chậm nhất', '1, 2, 3, 4, 5, 6']), view: SV({ rng: { A: ['first', 'last'] }, pin: { A: ['first', 'c'] } }), lg: { ok: 'Đã đúng chỗ', pin: 'Chốt' },
      code: r`
void Partition(int A[], int first, int last) {    //! f:-
    if (first >= last) return;    //! c:Đoạn từ ô {first} đến ô {last}: {?không quá một số, không cần xếp.|cần phân đoạn.} @done(first >= last ? last : -1) ;; s:- ;; e:-
    int c = A[first];    //! Chốt là số đầu đoạn: **c = {c}**.
    int i = first + 1, j = last;    //! i đi từ trái sang tìm số lớn hơn chốt, j đi từ phải về tìm số không lớn hơn chốt.
    while (i <= j) {    //~
        while (i <= j && A[i] <= c) i++;    //! s:-
        while (i <= j && A[j] > c) j--;    //! s:-
        if (i < j) swap(A[i], A[j]);    //! c:- ;; s:Hai số đứng sai bên, đổi chỗ **{A[j]}** và **{A[i]}**.
    }
    swap(A[first], A[j]);    //! i đã vượt qua j. Đưa chốt **{A[j]}** về ô {j}: bên trái không lớn hơn, bên phải lớn hơn. @done(j)
    Partition(A, first, j - 1);
    Partition(A, j + 1, last);
}    //! e:-

void QuickSort(int A[], int N) {
    Partition(A, 0, N - 1);
}    //! e:Đã xếp xong. @done(0, N - 1)
` + RUN('QuickSort(A, N);'),
    },
    {
      id: 'sort-tron', t: 'sort2', cmp: 1, n: 'Sắp xếp trộn', d: 'Chia đôi mãi tới khi còn một số, rồi trộn từng cặp đoạn đã xếp.', r: [['S07', 38, 43]], src: 'Theo slide: trộn bằng cách chèn tại chỗ, không cần mảng phụ nhưng phải dời nhiều số. Cách dùng mảng phụ thì mỗi lần trộn chỉ tốn O(n).', in: [arr('14, 12, 13, 15, 17, 11, 16')], cases: A(['Ví dụ trong slide', '14, 12, 13, 15, 17, 11, 16'], ['Tám số bất kỳ', '64, 25, 12, 22, 11, 90, 34, 5'], ['Xếp ngược', '6, 5, 4, 3, 2, 1']), view: SV({ rng: { A: ['first', 'last'] }, views: [{ k: 'calls', fn: /^Merge$/, short: 1, sep: '–', t: 'Các đoạn đã chia (ô đầu–ô cuối)' }], lay: [['A'], ['calls']] }), lg: { ok: 'Đã đúng chỗ', wait: 'Đoạn đang chờ' },
      code: r`
void MergeArrays(int A[], int m, int n, int p) {    //! f:Trộn hai đoạn đã xếp: ô {m} đến {n}, và ô {n + 1} đến {p}.
    int i = m, j = n + 1;    //~
    while (i < j && j <= p) {    //~
        if (A[i] <= A[j]) i++;    //! s:-
        else {
            int x = A[j];    //! **{x}** phải đứng trước {A[i]}. Cầm {x} lên.
            for (int k = j - 1; k >= i; k--)    //~
                A[k + 1] = A[k];    //! Dời {A[k]} sang phải một ô.
            A[i] = x;    //! Đặt **{x}** vào ô {i}.
            i++;    //~
            j++;    //~
        }
    }
}    //! e:Đoạn từ ô {m} đến ô {p} đã tăng dần.

void Merge(int A[], int first, int last) {    //! f:-
    if (first >= last) return;    //! c:Đoạn từ ô {first} đến ô {last}: {?chỉ có một số, coi như đã xếp.|còn nhiều số, chia đôi.} ;; s:- ;; e:-
    int m = (first + last) / 2;    //! Chia thành ô {first} đến {m}, và ô {m + 1} đến {last}.
    Merge(A, first, m);
    Merge(A, m + 1, last);
    MergeArrays(A, first, m, last);
}    //! e:-

void MergeSort(int A[], int N) {
    if (N < 2) return;    //~
    Merge(A, 0, N - 1);
}    //! e:Đã xếp xong. @done(0, N - 1)
` + RUN('MergeSort(A, N);'),
    },
    {
      id: 'sort-dong', t: 'sort2', cmp: 1, n: 'Sắp xếp vun đống', d: 'Vun mảng thành đống để số lớn nhất ở gốc, đổi nó xuống cuối, rồi vun lại phần còn lại.', r: [['S07', 44, 57]], src: FOLLOW, in: [arr('5, 9, 13, 15, 3, 11, 19, 7, 17')], cases: A(['Ví dụ trong slide', '5, 9, 13, 15, 3, 11, 19, 7, 17'], ['Đề 20242', '33, 44, 55, 22, 11, 88, 66, 77'], ['Đề 20241', '95, 35, 15, 45, 65, 25']), view: SV({ bars: 0, views: [{ k: 'heap', a: 'A', n: 'N', r: 'r', t: 'Mảng A vẽ thành cây' }], lay: [['A'], ['heap']] }), lg: { ok: 'Đã khóa ở cuối dãy' },
      code: r`
void MakeSubHeap(int A[], int r, int N) {    //! f:-
    if (2 * r + 1 >= N) return;    //! c:Vun tại ô {r}, số {A[r]}: {?không còn con trong đống, dừng.|so với con lớn hơn.} ;; s:- ;; e:-
    int maxChild = A[2 * r + 1];    //~
    int c = 2 * r + 1;    //! Con trái là {A[c]}, ở ô {c}.
    if (2 * r + 2 < N)    //~
        if (A[2 * r + 2] > A[2 * r + 1]) {
            maxChild = A[2 * r + 2];    //~
            c = 2 * r + 2;    //! Con phải lớn hơn, chọn {A[c]}, ở ô {c}.
        }
    if (A[r] < A[c]) {
        swap(A[r], A[c]);    //! Cha nhỏ hơn con: đổi chỗ **{A[c]}** và **{A[r]}**, rồi đi tiếp xuống ô {c}.
        MakeSubHeap(A, c, N);
    }
}    //! e:-

void MakeHeap(int A[], int N) {
    if (N < 2) return;    //~
    int m = N / 2 - 1;    //! Nút trong cuối cùng ở ô {m}. Vun từ đây ngược về ô 0.
    for (int i = m; i >= 0; i--)    //~
        MakeSubHeap(A, i, N);
}    //! e:Đã thành đống, số lớn nhất **{A[0]}** nằm ở gốc.

void HeapSort(int A[], int N) {
    if (N < 2) return;    //~
    MakeHeap(A, N);
    for (int i = 1; i < N; i++) {    //~
        swap(A[0], A[N - i]);    //! Đổi gốc **{A[N - i]}** xuống ô {N - i} và khóa ô đó. Vun lại từ gốc. @done(N - i)
        MakeSubHeap(A, 0, N - i);
    }
}    //! e:Đã xếp xong. @done(0, N - 1)
` + RUN('HeapSort(A, N);'),
    },
    {
      id: 'sort-chendong', t: 'sort2', n: 'Chèn từng số vào đống', d: 'Đặt số mới vào cuối đống, rồi đổi dần lên chừng nào còn lớn hơn cha.', src: 'Code theo đề cuối kỳ 20222, phần đọc hiểu, bài 4.', r: [['S07', 44, 52]], in: [arr('44, 66, 22, 33, 11, 55')], cases: A(['Đề 20222', '44, 66, 22, 33, 11, 55'], ['Dãy tăng dần', '1, 2, 3, 4, 5, 6, 7'], ['Dãy giảm dần', '7, 6, 5, 4, 3, 2, 1']), view: { bars: 0, title: { A: 'Dãy cần chèn', output: 'Mảng output' }, size: { output: 'dem' }, lay: [['A', 'output'], ['heap']], views: [{ k: 'heap', a: 'output', n: 'dem', t: 'Mảng output vẽ thành cây' }], nohold: 1 },
      code: r`
const int N = «A#»;
int A[] = {«A»};
int dem = 0;
int output[N];

void add(int v) {
    int k = dem++;    //~
    output[k] = v;    //! Đặt **{v}** vào cuối đống, ô {k}.
    while (k != 0) {    //! Đang ở ô {k}: {?chưa tới gốc, so với cha.|đã tới gốc, dừng.}
        int i = (k - 1) / 2;    //~
        if (output[i] >= v) break;    //! So {v} với cha là {output[i]}, ở ô {i}: {?cha không nhỏ hơn, dừng.|cha nhỏ hơn, phải đổi.}
        output[k] = output[i];    //~
        output[i] = v;    //! Đổi chỗ: {output[k]} xuống ô {k}, **{v}** lên ô {i}.
        k = i;    //~
    }
}

int main() {
    for (int i = 0; i < N; i++)    //~
        add(A[i]);
    for (int i = 0; i < N; i++) cout << output[i] << " ";    //~
    return 0;
}`,
    },
  ];

  /* ===== Đồ thị ===== */
  const G = {}, idx = (g, x) => g.nm.indexOf(x), g1 = (n, nm, P, E, x = {}) => { const g = { n, nm: Array.isArray(nm) ? nm : [...nm], P, ...x }; g.E = E.split(' ').map(s => { const [, a, b, w] = /^(\d\d|\w)-?(\d\d|\w)(?::(\d+))?$/.exec(s); return [idx(g, a), idx(g, b), +(w || 1)]; }); return g; };
  const P6 = [[40, 30], [170, 30], [300, 30], [40, 140], [170, 190], [300, 140]], ten = g => `const int n = ${g.nm.length};\nstring ten[] = {${g.nm.map(x => `"${x}"`).join(', ')}};`;
  const mat = g => { const M = g.nm.map(() => g.nm.map(() => 0)); for (const [a, b, w] of g.E) { M[a][b] = w; if (!g.dir) M[b][a] = w; } return `${ten(g)}\nint a[n][n] = {\n${M.map(L => `    {${L.join(', ')}}`).join(',\n')}\n};`; };
  G.slide = g1('Đồ thị trong slide', 'ABCDEFGHI', [[160, 24], [30, 84], [160, 84], [290, 84], [30, 150], [160, 150], [290, 150], [30, 214], [290, 214]], 'AB AC AD BE CB CG DC DG EC EF FC FH GF GH GI HE HI IF', { dir: 1 });
  G.d42 = g1('Đề 20242, câu 24', 'ABCDEF', [[30, 100], [140, 30], [140, 170], [260, 30], [260, 105], [370, 130]], 'AB AC BD BE CF DF EF', { dir: 1 });
  G.d11 = g1('Đề 20211, câu 4', ['71', '58', '74', '84', '70', '21'], [[30, 100], [150, 30], [290, 30], [390, 115], [290, 195], [130, 195]], '71-58:3 71-21:10 58-74:12 58-70:1 58-21:5 74-84:4 74-70:9 74-21:8 84-70:7 70-21:6', { wp: { '1-4': .3, '2-5': .3 } });
  G.adj = g1('Đồ thị vô hướng năm đỉnh', 'ABCDE', [[40, 30], [160, 30], [280, 30], [40, 150], [160, 150]], 'AB AD BC BD CE DE');
  G.kr = g1('Đồ thị trong slide', 'ABCDEF', [[170, 24], [40, 100], [170, 100], [300, 100], [170, 196], [300, 196]], 'AD:1 EF:2 CE:3 ED:4 CD:5 DF:5 AC:6 AB:7 BC:8', { wp: { '2-3': .35, '4-3': .55 } });
  G.k42 = g1('Đề 20242, câu 26', 'ABCDEF', P6, 'CF:1 AB:2 AD:3 BC:4 CD:5 BE:6 DE:7 EF:8', { wp: { '2-3': .3 } });
  G.k41 = g1('Đề 20241, câu 7', 'ABCDEF', P6, 'AB:3 AD:4 BD:4 DE:4 BF:5 BC:6 BE:7 CF:7 EF:8');
  G.k22 = g1('Đề 20222, câu 12', 'ABCDEF', P6, 'CE:1 AB:2 BD:2 BE:2 AD:3 AE:3 DF:3 BC:4 CF:4', { wp: { '0-4': .3, '1-3': .35, '3-5': .3, '1-4': .45, '2-4': .3 } });
  G.dj = g1('Đồ thị trong slide', '12345678', [[30, 80], [130, 24], [400, 24], [350, 140], [240, 168], [160, 112], [120, 236], [430, 236]], '1-2:9 1-6:14 1-7:15 2-3:24 6-3:18 6-5:30 6-7:5 7-5:20 7-8:44 3-5:2 3-8:19 5-4:11 5-8:16 4-3:6 4-8:6', { dir: 1, wp: { '5-2': .55, '2-4': .4 } });
  G.j42 = g1('Đề 20242, câu 23', 'ABCDEF', P6, 'AB:2 AD:1 BC:4 BD:2 BE:3 CF:1 DE:5 EF:2');
  G.j41 = { ...G.k41, n: 'Đề 20241, câu 10' };
  const pick = (L, f) => sel('G', 'Đồ thị', L.map(k => [G[k].n, f(G[k])])), from = v => ({ k: 'S', n: 'Từ đỉnh', t: 'str', max: 2, re: /^[A-Za-z0-9]+$/, msg: 'gõ tên một đỉnh.', v }), start = L => (P, V) => { const g = G[L[+V.G]], i = idx(g, P.S.toUpperCase()); if (i < 0) return `Từ đỉnh: đồ thị này có các đỉnh ${g.nm.join(', ')}.`; P.I = i; return ''; };
  const gv = (L, f) => V => { const g = G[L[+V.G] || L[0]], nm = v => g.nm[v] ?? '–', x = f(g, nm); return { bars: 0, nohold: 1, vas: { u: nm, v: nm, s: nm }, novar: ['k'], ...x, hide: ['a', 'ten', ...(x.hide || [])], sig: s => s.replace(/\((\d)\)/, (_, d) => `(${nm(d)})`), views: x.views.map(v => ({ P: g.P, names: g.nm, dir: g.dir, wp: g.wp, ...v })) }; };
  const LB = ['slide', 'd42', 'd11', 'adj'], LK = ['kr', 'k42', 'k41', 'k22', 'd11'], LJ = ['dj', 'j42', 'j41'], GC = [['Slide, từ A', { G: '0', S: 'A' }], ['Đề 20242, từ A', { G: '1', S: 'A' }], ['Đề 20211, từ 21', { G: '2', S: '21' }], ['Đề 20211, từ 84', { G: '2', S: '84' }], ['Năm đỉnh, từ A', { G: '3', S: 'A' }]];
  const VIS = '\nbool daTham[n];\n';
  const graphs = [
    {
      id: 'gr-bfs', t: 'graph', n: 'Duyệt theo chiều rộng (BFS)', d: 'Dùng hàng đợi: thăm hết các đỉnh gần trước, rồi mới tới đỉnh xa.', r: [['S08a', 24, 29]], src: OWN, cnt: 0, in: [pick(LB, mat), from('A')], chk: start(LB), cases: GC, lg: { ok: 'Đã thăm', wait: 'Đang trong hàng đợi', wr: '' },
      view: gv(LB, (g, nm) => ({ main: 'daTham', names: { daTham: g.nm }, as: { Q: nm }, title: { Q: 'Hàng đợi Q', daTham: 'Đã gặp chưa' }, lay: [['graph'], ['Q', 'daTham']], views: [{ k: 'graph', adj: 'a', cur: 'u', to: 'v', que: 'Q' }] })),
      code: '#include <string>\n«G»' + VIS + r`
void BFS(int s) {    //! f:Duyệt theo chiều rộng từ đỉnh {ten[s]}.
    int Q[n], front = 0, rear = 0;    //~
    daTham[s] = true;    //~
    Q[rear++] = s;    //! Đánh dấu {ten[s]} và cho vào hàng đợi.
    while (front < rear) {    //! {?Hàng đợi còn đỉnh, làm tiếp.|Hàng đợi rỗng, duyệt xong.}
        int u = Q[front++];    //! Lấy **{ten[u]}** ở đầu hàng đợi ra và thăm. @done(u)
        cout << ten[u] << " ";    //~
        for (int v = 0; v < n; v++) {    //~
            if (a[u][v] == 0) continue;    //~
            if (!daTham[v]) {    //! {ten[v]} kề {ten[u]}: {?chưa gặp.|đã gặp rồi, bỏ qua.}
                daTham[v] = true;    //~
                Q[rear++] = v;    //! Đánh dấu {ten[v]} và cho vào cuối hàng đợi. @edge(u, v)
            }
        }
    }
}

int main() {
    BFS(«I»);    // bắt đầu từ đỉnh «S»
    return 0;
}`,
    },
    {
      id: 'gr-dfs', t: 'graph', n: 'Duyệt theo chiều sâu (DFS)', d: 'Đi một mạch tới khi hết đường rồi quay lui. Đề cũ dùng cách này.', r: [['S08a', 30, 34]], src: OWN, cnt: 0, in: [pick(LB, mat), from('A')], chk: start(LB), cases: GC, lg: { ok: 'Đã thăm', rd: 'Đang đứng ở đây', wr: '' },
      view: gv(LB, (g, nm) => ({ main: 'daTham', names: { daTham: g.nm }, title: { daTham: 'Đã thăm chưa' }, lay: [['graph'], ['daTham']], views: [{ k: 'graph', adj: 'a', cur: 'u', to: 'v' }] })),
      code: '#include <string>\n«G»' + VIS + r`
void DFS(int u) {    //! f:Tới **{ten[u]}**, thăm và đánh dấu. @done(u)
    daTham[u] = true;    //~
    cout << ten[u] << " ";    //~
    for (int v = 0; v < n; v++) {    //~
        if (a[u][v] == 0) continue;    //~
        if (!daTham[v]) DFS(v);    //! c:{ten[v]} kề {ten[u]}: {?chưa thăm, đi tới đó.|đã thăm, bỏ qua.} @edge(u, daTham[v] ? u : v)
    }
}    //! e:Hết đường ở {ten[u]}, **quay lui**.

int main() {
    DFS(«I»);    // bắt đầu từ đỉnh «S»
    return 0;
}`,
    },
    {
      id: 'gr-dfsnx', t: 'graph', n: 'DFS dùng ngăn xếp', d: 'Thay đệ quy bằng ngăn xếp. Thứ tự có thể khác, vì đỉnh đẩy vào sau được lấy ra trước.', r: [['S08a', 31, 34]], src: 'Theo thuật toán ở trang 31 của slide, code tự soạn.', cnt: 0, in: [pick(LB, mat), from('H')], chk: start(LB), cases: [['Slide, từ H', { G: '0', S: 'H' }], ...GC], lg: { ok: 'Đã thăm', wr: '' },
      view: gv(LB, (g, nm) => ({ main: 'daTham', names: { daTham: g.nm }, as: { S: nm }, pile: ['S'], size: { S: ['top', 1] }, title: { S: 'Ngăn xếp S', daTham: 'Đã gặp chưa' }, lay: [['graph'], ['S'], ['daTham']], views: [{ k: 'graph', adj: 'a', cur: 'u', to: 'v' }] })),
      code: '#include <string>\n«G»' + VIS + r`
void DFS(int s) {    //! f:Duyệt theo chiều sâu từ đỉnh {ten[s]}, dùng ngăn xếp.
    int S[n], top = -1;    //~
    daTham[s] = true;    //~
    S[++top] = s;    //! Đánh dấu {ten[s]} và đẩy vào ngăn xếp.
    while (top >= 0) {    //! {?Ngăn xếp còn đỉnh, làm tiếp.|Ngăn xếp rỗng, duyệt xong.}
        int u = S[top--];    //! Lấy **{ten[u]}** ở đỉnh ngăn xếp ra và thăm. @done(u)
        cout << ten[u] << " ";    //~
        for (int v = 0; v < n; v++) {    //~
            if (a[u][v] == 0) continue;    //~
            if (!daTham[v]) {    //! {ten[v]} kề {ten[u]}: {?chưa gặp.|đã gặp rồi, bỏ qua.}
                daTham[v] = true;    //~
                S[++top] = v;    //! Đánh dấu {ten[v]} và đẩy vào ngăn xếp. @edge(u, v)
            }
        }
    }
}

int main() {
    DFS(«I»);    // bắt đầu từ đỉnh «S»
    return 0;
}`,
    },
    {
      id: 'gr-kruskal', t: 'path', n: 'Cây khung nhỏ nhất (Kruskal)', d: 'Xét cạnh từ nhẹ tới nặng. Hai đầu khác cụm thì lấy, cùng cụm thì bỏ.', r: [['S08b', 6, 12]], src: 'Theo các bước trong slide, code tự soạn.', cnt: 0, in: [pick(LK, g => `${ten(g)}\nconst int m = ${g.E.length};\nstruct Edge {\n    int u, v, w;\n};\nEdge E[m] = {${g.E.map(e => `{${e.join(', ')}}`).join(', ')}};`)], lg: { wr: 'Vừa ghi, cạnh đã lấy', ok: 'Cạnh đã lấy' },
      view: gv(LK, (g, nm) => ({ hide: ['C'], main: 'E', names: { cum: g.nm }, as: { cum: nm }, title: { E: 'Các cạnh', cum: 'Mỗi đỉnh thuộc cụm nào' }, cell: { E: { u: nm, v: nm } }, cols: { E: ['đầu', 'cuối', 'nặng'] }, views: [{ k: 'graph', E: g.E, w: 1, nd: 1, pair: X => { const i = X.num('i'), e = X.arr('E'); return i == null || !e || i >= e.n ? null : [X.at(e, i), X.st.H.get(e.id).vals[e.o + i * e.s + 1]]; } }], lay: [['graph', 'cum'], ['E']] })),
      code: '#include <string>\n«G»' + r`
int cum[n];

void SapXep(Edge C[], int m) {    //-
    for (int i = 0; i < m - 1; i++)
        for (int k = m - 2; k >= i; k--)
            if (C[k].w > C[k + 1].w) swap(C[k], C[k + 1]);
}

void Kruskal() {    //! f:-
    int dem = 0, tong = 0;    //~
    for (int k = 0; k < n; k++) cum[k] = k;    //~
    SapXep(E, m);    //! Lúc đầu mỗi đỉnh là một cụm riêng. Xếp các cạnh theo trọng số tăng dần.
    for (int i = 0; i < m && dem < n - 1; i++) {    //~
        int u = E[i].u, v = E[i].v;    //! Xét cạnh **{ten[u]}–{ten[v]}**, nặng {E[i].w}.
        if (cum[u] == cum[v]) continue;    //! c:{ten[u]} ở cụm {ten[cum[u]]}, {ten[v]} ở cụm {ten[cum[v]]}: {?cùng cụm, thêm vào sẽ tạo chu trình nên **bỏ**.|khác cụm nên **lấy**.} @drop(u, cum[u] == cum[v] ? v : u) ;; s:-
        int cu = cum[v];    //~
        for (int k = 0; k < n; k++)    //~
            if (cum[k] == cu) cum[k] = cum[u];    //~
        dem++;    //~
        tong += E[i].w;    //! Lấy {ten[u]}–{ten[v]}, gộp hai cụm. Đã có {dem} cạnh, tổng **{tong}**. @edge(u, v) @done(i)
        cout << ten[u] << ten[v] << " ";    //~
    }
    cout << "Tong " << tong;    //! Đủ n − 1 = {dem} cạnh. Cây khung nhỏ nhất nặng **{tong}**.
}

int main() {
    Kruskal();
    return 0;
}`,
    },
    {
      id: 'gr-dijkstra', t: 'path', n: 'Đường đi ngắn nhất (Dijkstra)', d: 'Luôn chốt đỉnh có D nhỏ nhất, rồi thử đi qua nó để tới các đỉnh kề.', r: [['S08b', 13, 27]], src: 'Theo các bước trong slide, code tự soạn.', cnt: 0, in: [pick(LJ, mat), from('1')], chk: start(LJ), cases: [['Slide, từ 1', { G: '0', S: '1' }], ['Đề 20242, từ A', { G: '1', S: 'A' }], ['Đề 20241, từ A', { G: '2', S: 'A' }]], lg: { ok: 'Đã chốt', wr: 'Vừa ghi, cạnh đang giữ' },
      view: gv(LJ, (g, nm) => ({ inf: 1e9, main: 'chot', names: { D: g.nm, P: g.nm, chot: g.nm }, as: { P: v => v < 0 ? '–' : nm(v) }, title: { D: 'D: khoảng cách tốt nhất đang biết', P: 'P: đỉnh đứng trước', chot: 'Đã chốt chưa' }, novar: ['k', 'INF', 'n'], lay: [['graph'], ['D', 'P', 'chot']], views: [{ k: 'graph', adj: 'a', cur: 'u', to: 'v', w: 1, d: 'D', par: 'P', dp: g === G.dj ? { 1: [-34, 5], 2: [34, 5], 7: [0, 34] } : { 0: [-30, -14], 1: [0, -24], 2: [30, -14] } }] })),
      code: '#include <string>\n«G»' + r`
const int INF = 1000000000;
int D[n], P[n];
bool chot[n];

void Dijkstra(int s) {    //! f:-
    for (int i = 0; i < n; i++) {    //~
        D[i] = INF;    //~
        P[i] = -1;    //~
    }
    D[s] = 0;    //! Tìm đường ngắn nhất từ **{ten[s]}** tới mọi đỉnh. Đầu tiên D[{ten[s]}] = 0, các đỉnh khác là ∞.
    for (int k = 0; k < n; k++) {    //~
        int u = -1;    //~
        for (int i = 0; i < n; i++)    //~
            if (!chot[i] && (u == -1 || D[i] < D[u])) u = i;    //~
        if (D[u] == INF) break;    //! c:- ;; s:Các đỉnh còn lại đều có D = ∞, tức là không tới được. Dừng.
        chot[u] = true;    //! Chọn **{ten[u]}** vì D = {D[u]} nhỏ nhất trong các đỉnh chưa chốt. Chốt lại. @done(u)
        cout << ten[u] << " ";    //~
        for (int v = 0; v < n; v++) {    //~
            if (a[u][v] == 0 || chot[v]) continue;    //~
            if (D[u] + a[u][v] < D[v]) {    //! Tới {ten[v]} qua {ten[u]}: {D[u]} + {a[u][v]} = {D[u] + a[u][v]}, {?ngắn hơn|không ngắn hơn} D[{ten[v]}] = {D[v]}.
                D[v] = D[u] + a[u][v];    //~
                P[v] = u;    //! Ghi **D[{ten[v]}] = {D[v]}**, đỉnh đứng trước là {ten[u]}.
            }
        }
    }
}    //! e:Đã chốt hết. Muốn biết đường đi thì lần ngược theo P.

int main() {
    Dijkstra(«I»);    // bắt đầu từ đỉnh «S»
    return 0;
}`,
    },
  ];

  /* ===== Tìm kiếm, bảng băm ===== */
  const finds = [
    {
      id: 'find-tuantu', t: 'find', n: 'Tìm tuần tự', d: 'Xem lần lượt từng số. Dãy nào cũng dùng được.', r: [['S09', 6, 6]], src: FOLLOW, in: [arr('35, 12, 47, 8, 22, 41'), num('X', 'Tìm số', 22, -99, 999)], cases: A(['Tìm thấy', '35, 12, 47, 8, 22, 41', { X: '22' }], ['Không có: phải xem hết', '35, 12, 47, 8, 22, 41', { X: '99' }], ['Ở ngay ô đầu', '35, 12, 47, 8, 22, 41', { X: '35' }]), view: { bars: 0 }, lg: { ok: 'Tìm thấy', wr: '' },
      code: r`
int SequentialSearch(int K, int A[], int N) {
    for (int i = 0; i < N; i++)    //~
        if (A[i] == K) return i;    //! c:Ô {i}: {A[i]} {?bằng|khác} {K}. ;; s:Tìm thấy {K} ở ô **{i}**. @done(i)
    return -1;    //! Hết dãy mà không gặp. Trả về **−1**.
}

int main() {
    int A[] = {«A»};
    cout << SequentialSearch(«X», A, «A#»);
    return 0;
}`,
    },
    {
      id: 'find-nhiphan', t: 'find', n: 'Tìm nhị phân', d: 'Dãy đã xếp. So với số ở giữa, mỗi lần bỏ được một nửa.', r: [['S09', 7, 9]], src: 'Theo ý tưởng trong slide, viết bằng vòng lặp.', in: [arr('11, 13, 16, 22, 28, 35, 41, 47, 49', { n: 'Dãy (app tự xếp tăng dần)', max: 14, sort: 1, uniq: 1, rn: 10 }), num('X', 'Tìm số', 22, -99, 999)], cases: A(['Đề 20241', '11, 13, 16, 22, 28, 35, 41, 47, 49', { X: '22' }], ['Không có trong dãy', '11, 13, 16, 22, 28, 35, 41, 47, 49', { X: '30' }]), view: { bars: 0, rng: { A: ['l', 'r'] }, ix: { A: ['l', 'r'] }, nohold: 1 }, lg: { ok: 'Tìm thấy', wr: '' },
      code: r`
int BinarySearch(int K, int A[], int N) {
    int l = 0, r = N - 1;    //! Cần tìm **{K}** trong đoạn từ ô {l} đến ô {r}.
    while (l <= r) {    //! c:{?Đoạn còn số, tìm tiếp.|l đã vượt qua r, không còn chỗ nào để tìm.}
        int m = (l + r) / 2;    //! Ô giữa là m = ({l} + {r}) / 2 = **{m}**.
        if (A[m] == K) return m;    //! c:A[{m}] = {A[m]} {?bằng|khác} {K}. ;; s:Tìm thấy {K} ở ô **{m}**. @done(m)
        if (A[m] < K) l = m + 1;    //! c:{A[m]} {?nhỏ hơn|lớn hơn} {K}. ;; s:Bỏ nửa trái, l = {l}.
        else r = m - 1;    //! Bỏ nửa phải, r = {r}.
    }
    return -1;    //! Không có {K}. Trả về **−1**.
}

int main() {
    int A[] = {«A»};
    cout << BinarySearch(«X», A, «A#»);
    return 0;
}`,
    },
    {
      id: 'find-bamdo', t: 'find', n: 'Băm dò tuyến tính', d: 'Ô đã có người thì thử ô kế tiếp. Tìm cũng dò theo đúng đường đó.', r: [['S09', 40, 47]], src: 'Dữ liệu theo slide, code tự soạn.', cnt: 0, in: [arr('72, 27, 36, 24, 63, 81, 92, 101', { n: 'Chèn lần lượt', min: 1, max: 10, lo: 0, uniq: 1 }), num('X', 'Rồi tìm số', 101, 0, 999)], cases: A(['Ví dụ trong slide', '72, 27, 36, 24, 63, 81, 92, 101', { X: '101' }], ['Tìm số không có', '72, 27, 36, 24, 63, 81, 92, 101', { X: '44' }], ['Toàn trùng ô', '5, 15, 25, 35, 45', { X: '45' }]), view: { bars: 0, empty: { T: -1 }, main: 'T', title: { T: 'Bảng băm T', a: 'Dãy cần chèn' }, nohold: 1 }, lg: { ok: 'Tìm thấy' },
      code: r`
const int M = 10;
int T[M];              // −1 là ô trống

void Chen(int k) {
    int i = k % M;    //! h({k}) = {k} mod {M} = **{i}**.
    while (T[i] != -1)    //! Ô {i} {?đã có số khác: đụng độ, thử ô kế tiếp.|còn trống.}
        i = (i + 1) % M;    //~
    T[i] = k;    //! Đặt **{k}** vào ô {i}.
}

int Tim(int k) {
    int i = k % M;    //! h({k}) = {k} mod {M} = **{i}**. Bắt đầu dò từ ô này.
    for (int d = 0; d < M && T[i] != -1; d++) {    //! c:Ô {i}: {?có số, xem thử.|ô trống, hoặc đã dò hết bảng. Dừng.} ;; s:-
        if (T[i] == k) return i;    //! c:Ô {i} chứa {T[i]}, {?đúng số cần tìm.|không phải, dò tiếp.} ;; s:Tìm thấy ở ô **{i}**. @done(i)
        i = (i + 1) % M;    //~
    }
    return -1;    //! Không có {k} trong bảng. Trả về **−1**.
}

int main() {
    int a[] = {«A»}, n = «A#»;    //~
    for (int j = 0; j < M; j++) T[j] = -1;    //~
    for (int i = 0; i < n; i++)    //~
        Chen(a[i]);
    cout << Tim(«X»);
    return 0;
}`,
    },
    {
      id: 'find-bamnoi', t: 'find', n: 'Băm móc nối', d: 'Mỗi ô giữ một danh sách liên kết, các số trùng ô nối đuôi nhau.', r: [['S09', 48, 52]], src: 'Dữ liệu theo slide, code tự soạn.', cnt: 0, in: [arr('7, 24, 18, 52, 36, 54, 11, 23', { n: 'Chèn lần lượt', min: 1, max: 9, lo: 0, uniq: 1 })], cases: A(['Ví dụ trong slide', '7, 24, 18, 52, 36, 54, 11, 23'], ['Dồn hết vào một ô', '9, 18, 27, 36']), view: { bars: 0, hide: ['a'] },
      code: r`
struct Node {
    int info;
    Node *next;
};
const int M = 9;
Node *T[M];            // mỗi ô là đầu một danh sách

void Chen(int k) {
    int i = k % M;    //! h({k}) = {k} mod {M} = **{i}**.
    Node *P = new Node;    //~
    P->info = k;    //~
    P->next = NULL;    //! Tạo nút mới chứa **{k}**.
    if (T[i] == NULL) T[i] = P;    //! c:Ô {i} {?còn trống.|đã có danh sách, đi tới nút cuối.} ;; s:Ô {i} trỏ thẳng tới nút {k}.
    else {
        Node *Q = T[i];    //~
        while (Q->next != NULL) Q = Q->next;    //~
        Q->next = P;    //! Nối {k} vào sau nút cuối {Q->info}.
    }
}

int main() {
    int a[] = {«A»}, n = «A#»;
    for (int i = 0; i < n; i++)    //~
        Chen(a[i]);
    return 0;
}`,
    },
  ];

  /* ===== Tìm mẫu ===== */
  const txt = (k, n, v, max) => ({ k, n, t: 'str', max, re: /^[A-Za-z0-9 ]+$/, msg: 'chỉ gồm chữ không dấu, số và dấu cách.', v }), ngan = P => P.P.length > P.V.length ? 'Mẫu dài hơn văn bản.' : '', SC = [['Ví dụ trong slide', { V: 'abacaabaccabacabaabb', P: 'abacab' }], ['Trường hợp xấu', { V: 'aaaaaaaaaaab', P: 'aaab' }], ['Tìm “ain”', { V: 'the rain in spain', P: 'ain' }], ['Không có', { V: 'abcabcabd', P: 'abcd' }]];
  const strs = [
    {
      id: 'str-vetcan', t: 'str', n: 'Tìm mẫu: vét cạn', d: 'Đặt mẫu vào từng vị trí, so từ trái sang. Sai thì trượt một ô và so lại từ đầu.', r: [['S09', 56, 57]], src: 'Theo slide trang 57, viết lại bằng vòng for cho gọn.', in: [txt('V', 'Văn bản', 'abacaabaccabacabaabb', 24), txt('P', 'Mẫu', 'abacab', 10)], chk: ngan, cases: SC, view: { hide: ['V', 'P'], views: [{ k: 'match', v: 'V', p: 'P', i: 'i', j: 'j' }] }, lg: { rd: '', wr: '', ok: 'Khớp', bad: 'Không khớp' },
      code: r`
int BFSearch(char V[], int N, char P[], int M) {
    for (int i = 0; i <= N - M; i++) {    //~
        int j = 0;    //! Đặt mẫu ở vị trí **{i}**.
        while (j < M && V[i + j] == P[j])
            j++;    //~
        if (j == M) return i;    //! c:- ;; s:Khớp đủ {M} ký tự. Tìm thấy ở vị trí **{i}**. @found(i)
    }
    return -1;    //! Thử hết các vị trí mà không khớp. Trả về **−1**.
}

int main() {
    char V[] = "«V»";    //~
    char P[] = "«P»";    //~
    cout << BFSearch(V, «V#», P, «P#»);
    return 0;
}`,
    },
    {
      id: 'str-p', t: 'str', n: 'Tính bảng p của KMP', d: 'p[i] là độ dài phần đầu dài nhất của mẫu cũng là phần cuối của đoạn tới i.', r: [['S09', 58, 61]], src: 'Theo slide, đã sửa p[j] thành p[j − 1] vì đánh số từ 0.', in: [txt('P', 'Mẫu', 'abaaba', 14)], cases: [['Ví dụ trong slide', { P: 'abaaba' }], ['Mẫu abacab', { P: 'abacab' }], ['Lặp lại nhiều', { P: 'aabaaab' }]], view: { bars: 0, title: { P: 'Mẫu P', p: 'Bảng p' }, ix: { p: ['i', 'j'] }, size: { P: 'M' }, empty: { P: 0 }, lay: [['P', 'p']] },
      code: r`
void TinhP(char P[], int M, int p[]) {
    p[0] = 0;    //! Đoạn một ký tự thì p[0] = 0.
    int j = 0;    //! j là số ký tự đầu mẫu đang khớp.
    for (int i = 1; i < M; i++) {    //~
        while (j > 0 && P[i] != P[j])    //! c:So P[{i}] = {P[i]} với P[{j}] = {P[j]}: {?khác nhau, lùi j.|không phải lùi j.}
            j = p[j - 1];    //! Lùi về phần đầu ngắn hơn: **j = {j}**.
        if (P[i] == P[j]) j++;    //! c:P[{i}] = {P[i]} {?giống|khác} P[{j}] = {P[j]}. ;; s:Khớp thêm một ký tự, j = {j}.
        p[i] = j;    //! Ghi **p[{i}] = {j}**.
    }
}

int main() {
    char P[] = "«P»";
    int p[«P#»];    //~
    TinhP(P, «P#», p);
    for (int i = 0; i < «P#»; i++) cout << p[i] << " ";    //~
    return 0;
}`,
    },
    {
      id: 'str-kmp', t: 'str', n: 'Tìm mẫu: KMP', d: 'Sai giữa chừng thì tận dụng phần đã khớp, không bao giờ phải lùi trong văn bản.', r: [['S09', 58, 63]], src: 'Theo ý tưởng trong slide. Code trong slide có lỗi nên đã viết lại.', in: [txt('V', 'Văn bản', 'abacaabaccabacabaabb', 24), txt('P', 'Mẫu', 'abacab', 10)], chk: ngan, cases: SC, view: { hide: ['V', 'P'], bars: 0, title: { p: 'Bảng p' }, ix: { p: ['j'] }, views: [{ k: 'match', v: 'V', p: 'P', i: 'i', j: 'j', kmp: 1 }], order: ['match'] }, lg: { rd: '', wr: '', ok: 'Khớp', bad: 'Không khớp' },
      code: r`
void TinhP(char P[], int M, int p[]) {    //-
    p[0] = 0;
    int j = 0;
    for (int i = 1; i < M; i++) {
        while (j > 0 && P[i] != P[j]) j = p[j - 1];
        if (P[i] == P[j]) j++;
        p[i] = j;
    }
}

int KMPSearch(char V[], int N, char P[], int M, int p[]) {
    int i = 0, j = 0;    //! i chạy trên văn bản, j chạy trên mẫu.
    while (i < N) {    //~
        if (V[i] == P[j]) {
            i++;    //~
            j++;    //~
            if (j == M) return i - M;    //! c:- ;; s:Khớp đủ {M} ký tự. Tìm thấy ở vị trí **{i - M}**. @found(i)
        } else if (j > 0) j = p[j - 1];    //! c:- ;; s:Đã khớp được một phần. Trượt mẫu, giữ lại **j = {j}** ký tự, i đứng yên.
        else i++;    //! Chưa khớp ký tự nào, i tiến tới {i}.
    }
    return -1;    //! Hết văn bản mà không khớp. Trả về **−1**.
}

int main() {
    char V[] = "«V»";    //~
    char P[] = "«P»";    //~
    int p[«P#»];    //~
    TinhP(P, «P#», p);    //! Tính trước bảng p của mẫu.
    cout << KMPSearch(V, «V#», P, «P#», p);
    return 0;
}`,
    },
  ];

  const plain = c => { const m = /^((?:#include[^\n]*\n)*)([\s\S]*)$/.exec(c.replace(/^\n/, '')); return `#include <iostream>\n${m[1]}using namespace std;\n\n${m[2].replace(/^\n/, '')}`; };
  STUDY.c.ET2101E.sims = [...arrays, ...queues, ...lists, ...recs, ...trees, ...sorts, ...graphs, ...finds, ...strs].map(x => ({ ...x, code: plain(x.code) }));
}
