/* Bài mô phỏng code của MNCTDL (Minh Nê). Trang Mô phỏng (js/sim.js) đọc STUDY.c.MNCTDL.sims. Cách viết một bài giống et2101e-mophong.js.
   Code viết lại bằng C++ từ mã giả và mã nguồn trong bài giảng SoICT, giữ tên hàm và tên biến. Mảng đánh số từ 1 như bài giảng, ô 0 bỏ trống (view.lo). */
{
  const r = String.raw, L = (a, b = a) => [['L', a, b]], TT = (s, x = '') => `Theo ${s}, viết lại bằng C++${x}.`;
  const arr = (v, x) => ({ k: 'A', n: 'Dãy số', t: 'arr', min: 2, max: 10, v, ...x }), num = (k, n, v, lo, hi) => ({ k, n, t: 'num', v: String(v), lo, hi }), sel = (k, n, o) => ({ k, n, t: 'sel', o, v: '0' });
  const A = (...L) => L.map(([n, a, x]) => [n, { A: a, ...x }]), GOI = { rd: 'Đang chạy', wait: 'Đang chờ', ok: 'Đã xong', wr: '' };
  const main1 = goi => `\nint main() {\n    // a[0] bỏ trống, dùng từ a[1]\n    int a[] = {0, «A»};    //~\n    int n = «A#»;    //! Dãy có **{n}** số, đánh số từ 1 đến {n}.\n${goi}\n    return 0;\n}`;

  /* ===== Thuật toán và độ phức tạp ===== */
  const dem = [
    {
      id: 'mn-tong', t: 'cx', n: 'Đếm câu lệnh cơ bản: tính tổng', d: 'Chạy hàm Sum và đếm từng câu lệnh, để thấy vì sao T(n) = 3n + 4.', r: L(10), src: TT('Thuật toán 1.3', '. Biến dem do app thêm vào để đếm'), cnt: 0,
      in: [arr('4, 7, 1, 5')], cases: A(['Bốn số', '4, 7, 1, 5'], ['Tám số', '4, 7, 1, 5, 2, 9, 3, 6']),
      view: { bars: 0, lo: { a: 1 }, views: [{ k: 'nums', a: [['dem', 'câu lệnh đã đếm'], ['S', 'S'], ['i', 'i']] }] },
      code: r`
int dem = 0;    // số câu lệnh cơ bản đã chạy

int Sum(int a[], int n) {
    int S = 0;    //~
    int i = 1;    //~
    dem += 2;    //! Hai lệnh gán S = 0 và i = 1. Đã đếm **{dem}**.
    while (dem++, i <= n) {    //! So sánh i ≤ n với i = {i}: {?đúng, vào vòng lặp.|sai, ra khỏi vòng lặp.} Phép so sánh cũng là một lệnh, đã đếm **{dem}**.
        S = S + a[i];    //~
        i = i + 1;    //~
        dem += 2;    //! Cộng {a[i - 1]} vào S được **{S}**, tăng i lên {i}. Thêm hai lệnh, đã đếm **{dem}**.
    }
    dem++;    //! Lệnh return là một lệnh nữa. Tổng cộng **{dem}** = 3 × {n} + 4.
    return S;    //! -
}
` + main1('    cout << Sum(a, n);'),
    },
    {
      id: 'mn-demchen', t: 'cx', n: 'Đếm câu lệnh cơ bản: sắp xếp chèn', d: 'Cùng n phần tử nhưng dãy tăng dần chạy nhanh nhất, dãy giảm dần chạy chậm nhất.', r: L(10, 11), src: TT('Thuật toán 1.4', '. Biến dem do app thêm vào để đếm'), cnt: 0,
      in: [arr('5, 4, 3, 2, 1', { max: 8 })], cases: A(['Giảm dần: chậm nhất', '5, 4, 3, 2, 1'], ['Tăng dần: nhanh nhất', '1, 2, 3, 4, 5'], ['Dãy bất kỳ', '3, 5, 1, 4, 2']),
      view: { bars: 1, lo: { a: 1 }, ix: { a: ['i'] }, views: [{ k: 'nums', a: [['dem', 'câu lệnh đã đếm']] }] }, lg: { ok: 'Đoạn đã có thứ tự' },
      code: r`
int dem = 0;    // số câu lệnh cơ bản đã chạy

void InsertionSort(int a[], int n) {
    int i = 2;    //~
    dem++;    //! Lệnh gán i = 2. Đã đếm **{dem}**.
    while (dem++, i <= n) {    //! So sánh i ≤ n với i = {i}: {?đúng, xếp tiếp.|sai, đã xếp xong.} Đã đếm **{dem}**.
        int last = a[i];    //~
        int j = i - 1;    //~
        dem += 2;    //! Cầm **last = {last}** lên, j = {j}. Hai lệnh, đã đếm **{dem}**. @done(1, i - 1)
        while (dem++, j >= 1 && a[j] > last) {    //! c:Một lần so sánh, đã đếm **{dem}**: {?số bên trái lớn hơn last nên phải dời.|không còn số nào lớn hơn last ở bên trái.}
            a[j + 1] = a[j];    //~
            j = j - 1;    //~
            dem += 2;    //! Dời {a[j + 2]} sang phải, j = {j}. Hai lệnh, đã đếm **{dem}**.
        }
        a[j + 1] = last;    //~
        i = i + 1;    //~
        dem += 2;    //! Đặt {last} vào ô {j + 1}, tăng i. Hai lệnh, đã đếm **{dem}**. @done(1, i - 1)
    }
}    //! e:Tổng cộng **{dem}** lệnh. Với n = {n}, dãy tăng dần cần 6n − 4 = {6 * n - 4} lệnh, dãy giảm dần cần 3n²/2 + 9n/2 − 4 = {(3 * n * n + 9 * n) / 2 - 4} lệnh. @done(1, n)
` + main1('    InsertionSort(a, n);\n    cout << dem;    //~'),
    },
  ];

  /* ===== Đệ quy ===== */
  const recs = [
    {
      id: 'mn-f', t: 'dq', n: 'Tổng 1 + 2 + … + n', d: 'f(n) = f(n − 1) + n. Gọi dần xuống f(1), rồi cộng ngược lên.', r: L(13, 14), src: TT('Thuật toán 2.1'), cnt: 0, in: [num('N', 'n', 5, 1, 9)], view: { views: [{ k: 'calls', fn: /^f$/ }] }, lg: GOI,
      code: r`
int f(int n) {
    if (n == 1) return 1;    //! c:n = {n}: {?trường hợp cơ sở, trả về 1.|chưa tới trường hợp cơ sở, phải gọi f({n - 1}) trước.}
    return f(n - 1) + n;
}

int main() {
    cout << f(«N»);
    return 0;
}`,
    },
    {
      id: 'mn-ckn', t: 'dq', n: 'C(k, n) không có nhớ', d: 'Một lời gọi đẻ ra hai lời gọi. Nhìn cây sẽ thấy nhiều lời gọi giống hệt nhau.', r: L(14, 15), src: TT('Thuật toán 2.2 và Hình 2.1'), cnt: 0, in: [num('K', 'k', 3, 0, 6), num('N', 'n', 5, 1, 6)], chk: P => +P.K > +P.N ? 'k không được lớn hơn n.' : '', cases: [['C(3, 5) như Hình 2.1', { K: '3', N: '5' }], ['C(2, 4)', { K: '2', N: '4' }], ['C(1, 4)', { K: '1', N: '4' }]], view: { views: [{ k: 'calls', fn: /^C$/ }] }, lg: GOI,
      code: r`
int C(int k, int n) {
    if (k == 0 || k == n) return 1;    //! c:C({k}, {n}): {?trường hợp cơ sở, trả về 1.|gọi tiếp C({k - 1}, {n - 1}) rồi C({k}, {n - 1}).}
    return C(k - 1, n - 1) + C(k, n - 1);
}

int main() {
    cout << C(«K», «N»);
    return 0;
}`,
    },
    {
      id: 'mn-nho', t: 'dq', n: 'C(k, n) có nhớ', d: 'Tính xong thì ghi vào bảng M. Gặp lại thì đọc bảng, không gọi đệ quy nữa. Ô trống là chưa tính.', r: L(15, 16), src: TT('Thuật toán 2.3'), cnt: 0, in: [num('K', 'k', 3, 0, 7), num('N', 'n', 5, 1, 8)], chk: P => +P.K > +P.N ? 'k không được lớn hơn n.' : '', cases: [['C(3, 5) như Hình 2.1', { K: '3', N: '5' }], ['C(4, 8)', { K: '4', N: '8' }]], view: { empty: { M: 0 }, title: { M: 'Bảng M[k][n]' }, views: [{ k: 'calls', fn: /^C$/ }], lay: [['calls'], ['M']] }, lg: { ...GOI, rd: 'Đang xem', wr: 'Vừa ghi' },
      code: r`
const int N = 10;
int M[N][N];    // ban đầu toàn 0, nghĩa là chưa tính

int C(int k, int n) {    //! f:-
    if (k == 0 || k == n) M[k][n] = 1;    //! c:C({k}, {n}): {?trường hợp cơ sở.|không phải trường hợp cơ sở, xem bảng.} ;; s:Ghi **M[{k}][{n}] = 1**.
    if (M[k][n] == 0)    //! c:M[{k}][{n}] = {M[k][n]}: {?chưa tính lần nào, phải gọi đệ quy.|đã có sẵn, không phải gọi nữa.}
        M[k][n] = C(k - 1, n - 1) + C(k, n - 1);    //! Ghi kết quả vào bảng: **M[{k}][{n}] = {M[k][n]}**.
    return M[k][n];    //! Trả về **{M[k][n]}**.
}

int main() {
    cout << C(«K», «N»);
    return 0;
}`,
    },
  ];

  /* ===== Quay lui, nhánh và cận ===== */
  const CAY = 'Các giá trị đã chọn', QL = { rd: 'Đang ở đây', wait: 'Đang chờ', ok: 'Đã thử xong', wr: 'Vừa ghi' }, IN = r`
void solution() {    //-
    for (int i = 1; i <= n; i++) printf("%d ", x[i]);
    printf("\n");
}
`;
  const M4 = 'const int n = 4;\nint c[n + 1][n + 1] = {{0}, {0, 0, 2, 9, 10}, {0, 1, 0, 6, 4}, {0, 15, 7, 0, 8}, {0, 6, 3, 12, 0}};', M5 = 'const int n = 5;\nint c[n + 1][n + 1] = {{0}, {0, 0, 3, 4, 2, 7}, {0, 3, 0, 4, 6, 3}, {0, 4, 4, 0, 5, 8}, {0, 2, 6, 5, 0, 6}, {0, 7, 3, 8, 6, 0}};', MB = 'const int n = 4;\nint c[n + 1][n + 1] = {{0}, {0, 0, 1, 3, 9}, {0, 1, 0, 2, 5}, {0, 3, 2, 0, 9}, {0, 9, 5, 9, 0}};';
  const TSP = () => sel('G', 'Ma trận chi phí', [['4 địa điểm (bài tự luận)', M4], ['5 địa điểm, đi về bằng nhau', M5], ['4 địa điểm, có đường đắt', MB]]), tspv = (V, path, x) => { const n = V.G === '1' ? 5 : 4, P = n === 5 ? [[140, 28], [246, 104], [206, 224], [74, 224], [34, 104]] : [[40, 34], [220, 34], [220, 190], [40, 190]], E = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) E.push([i, j, 1]); return { bars: 0, lo: { c: 1, x: 1, visited: 1, route: 1, cand: 1 }, title: { c: 'Chi phí c[i][j]' }, views: [{ k: 'graph', P, E, off: 1, base: 1, path, id0: 1 }], ...x }; };
  const lui = [
    {
      id: 'mn-xaunp', t: 'ql', n: 'Liệt kê xâu nhị phân', d: 'Mỗi vị trí thử lần lượt 0 và 1. Đủ n vị trí thì in ra, rồi quay lại thử giá trị khác.', r: L(18, 19), src: TT('Mã nguồn 2.1'), cnt: 0, in: [num('N', 'n', 3, 1, 4)], view: { lo: { x: 1 }, size: { x: ['n', 1] }, title: { x: 'Mảng x' }, views: [{ k: 'calls', fn: /^Try$/, lb: 'x', t: CAY }], lay: [['calls', 'x']] }, lg: QL,
      code: r`
const int n = «N»;
int x[n + 1];

int check(int v, int k) {    //-
    return 1;    // giá trị nào cũng được
}
` + IN + r`
void Try(int k) {    //! f:Chọn giá trị cho x[{k}].
    for (int v = 0; v <= 1; v++) {    //~
        if (check(v, k)) {    //~
            x[k] = v;    //! Thử **x[{k}] = {v}**.
            if (k == n) solution();    //! c:- ;; s:Đã đủ {n} vị trí: **in ra một xâu**.
            else Try(k + 1);    //~
        }
    }
}    //! e:Đã thử hết giá trị cho x[{k}], **quay lui**.

int main() {
    Try(1);
    return 0;
}`,
    },
    {
      id: 'mn-hoanvi', t: 'ql', n: 'Liệt kê hoán vị', d: 'Mảng mark nhớ số nào đã dùng. Khi quay lui phải bỏ đánh dấu.', r: L(19, 20), src: TT('Mã nguồn 2.2'), cnt: 0, in: [num('N', 'n', 3, 1, 4)], view: { lo: { x: 1, mark: 1 }, title: { x: 'Mảng x', mark: 'Mảng mark' }, views: [{ k: 'calls', fn: /^Try$/, lb: 'x', t: CAY }], lay: [['calls'], ['x', 'mark']] }, lg: QL,
      code: r`
const int n = «N»;
int x[n + 1];
int mark[n + 1];

int check(int v, int k) {    //-
    return mark[v] == 0;
}
` + IN + r`
void Try(int k) {    //! f:Chọn giá trị cho x[{k}].
    for (int v = 1; v <= n; v++) {    //~
        if (check(v, k)) {    //! c:Thử v = {v} cho x[{k}]: {?chưa dùng, được.|đã dùng rồi, bỏ qua.}
            x[k] = v;    //~
            mark[v] = 1;    //! Gán **x[{k}] = {v}** và đánh dấu {v} đã dùng.
            if (k == n) solution();    //! c:- ;; s:Đã đủ {n} số: **in ra một hoán vị**.
            else Try(k + 1);    //~
            mark[v] = 0;    //! Quay lại vị trí {k}: **bỏ đánh dấu {v}** để số này dùng được ở chỗ khác.
        }
    }
}    //! e:-

int main() {
    for (int v = 1; v <= n; v++) mark[v] = 0;    //~
    Try(1);
    return 0;
}`,
    },
    {
      id: 'mn-nghiem', t: 'ql', n: 'Nghiệm nguyên dương của x₁ + … + xₙ = M', d: 'Biến T giữ tổng đã chọn. Vị trí cuối chỉ nhận đúng số còn thiếu.', r: L(20, 21), src: TT('Mã nguồn 2.3'), cnt: 0, in: [num('N', 'n', 3, 1, 4), num('M', 'M', 5, 1, 7)], chk: P => +P.M < +P.N ? 'M phải lớn hơn hoặc bằng n, vì mỗi số ít nhất là 1.' : '', cases: [['x₁ + x₂ + x₃ = 5', { N: '3', M: '5' }], ['x₁ + x₂ = 4', { N: '2', M: '4' }], ['x₁ + … + x₄ = 6', { N: '4', M: '6' }]], view: { lo: { x: 1 }, title: { x: 'Mảng x' }, views: [{ k: 'calls', fn: /^Try$/, lb: 'x', t: CAY }, { k: 'nums', a: [['T', 'T, tổng đã chọn'], ['M', 'M']] }], lay: [['calls'], ['x', 'nums']] }, lg: QL,
      code: r`
const int n = «N», M = «M»;
int x[n + 1];
int T = 0;    // tổng các giá trị đã chọn

int check(int v, int k) {    //-
    if (k < n) return 1;
    return T + v == M;
}
` + IN + r`
void Try(int k) {    //! f:Chọn x[{k}]. Còn {n - k} số phía sau, mỗi số ít nhất là 1, nên x[{k}] chỉ thử từ 1 đến M − T − n + k = {M - T - n + k}.
    for (int v = 1; v <= M - T - n + k; v++) {    //~
        if (check(v, k)) {    //! c:{?-|Vị trí cuối: T + {v} = {T + v}, khác M = {M}, bỏ qua.}
            x[k] = v;    //~
            T = T + v;    //! Gán **x[{k}] = {v}**, tổng T = {T}.
            if (k == n) solution();    //! c:- ;; s:Tổng đúng bằng {M}: **in ra một nghiệm**.
            else Try(k + 1);    //~
            T = T - v;    //! Quay lui: trừ {v} khỏi T, còn T = {T}.
        }
    }
}    //! e:-

int main() {
    Try(1);
    return 0;
}`,
    },
    {
      id: 'mn-sudoku', t: 'ql', n: 'Sudoku thu nhỏ 4 × 4', d: 'Điền từng ô từ trái sang, trên xuống. Mỗi hàng, cột, khối 2 × 2 không được trùng số.', r: L(21, 24), src: 'Theo Mã nguồn 2.4, thu nhỏ từ bảng 9 × 9 xuống 4 × 4 và dừng khi đủ số lời giải muốn xem.', cnt: 0, in: [num('K', 'Số lời giải', 2, 1, 4)],
      view: { hide: ['x', 'markR', 'markC', 'markS'], views: [{ k: 'grid', a: 'x', R: 4, C: 4, box: 2, num: 1, i: 'r', j: 'c' }, { k: 'nums', a: [['dem', 'lời giải đã có']] }] }, lg: { rd: 'Ô đang thử', wr: 'Vừa ghi' },
      code: r`
int x[4][4];         // 0 là ô trống
int markR[4][5];     // markR[r][v] = 1: hàng r đã có v
int markC[4][5];     // markC[c][v] = 1: cột c đã có v
int markS[2][2][5];  // markS[i][j][v] = 1: khối (i, j) đã có v
int dem = 0;

int check(int v, int r, int c) {    //-
    if (markR[r][v] == 1) return 0;
    if (markC[c][v] == 1) return 0;
    if (markS[r / 2][c / 2][v] == 1) return 0;
    return 1;
}
void danhDau(int v, int r, int c, int m) {    //-
    markR[r][v] = m;
    markC[c][v] = m;
    markS[r / 2][c / 2][v] = m;
}
void solution() {    //-
    dem++;
    for (int i = 0; i < 4; i++)
        for (int j = 0; j < 4; j++) printf("%d%s", x[i][j], j == 3 ? "\n" : " ");
    printf("-------\n");
}

void Try(int r, int c) {    //! f:-
    for (int v = 1; v <= 4 && dem < «K»; v++) {    //~
        if (check(v, r, c)) {    //! c:Ô ({r}, {c}), thử số {v}: {?hàng, cột và khối đều chưa có, điền được.|đã có trong hàng, cột hoặc khối.}
            x[r][c] = v;    //~
            danhDau(v, r, c, 1);    //! Điền **{v}** vào ô ({r}, {c}) và đánh dấu ở hàng, cột, khối.
            if (r == 3 && c == 3) solution();    //! c:- ;; s:Đã điền ô cuối cùng: **được lời giải thứ {dem}**.
            else if (c == 3) Try(r + 1, 0);    //~
            else Try(r, c + 1);    //~
            danhDau(v, r, c, 0);    //~
            x[r][c] = 0;    //! Quay lui: xóa {v} khỏi ô ({r}, {c}) và bỏ đánh dấu.
        }
    }
}    //! e:-

int main() {
    Try(0, 0);
    return 0;
}`,
    },
    {
      id: 'mn-tspnc', t: 'ql', n: 'Người du lịch bằng nhánh và cận', d: 'Nếu chi phí đã đi cộng phần còn lại ít nhất đã không rẻ hơn kỷ lục thì bỏ nhánh đó.', r: L(24, 28), src: TT('Mã nguồn 2.5'), cnt: 0, in: [TSP()],
      view: V => tspv(V, ['x', 'visited'], { hide: ['visited'], views: [...tspv(V, ['x', 'visited']).views, { k: 'nums', a: [['f', 'f, đã đi'], ['f_min', 'kỷ lục'], ['Cm', 'Cm']] }], inf: 1e7, lay: [['graph'], ['nums', 'c', 'x']] }), lg: { rd: 'Đang xem', wr: 'Vừa ghi, đường đang đi' },
      code: r`
const int INF = 10000000;
«G»
int x[n + 1];
int visited[n + 1];
int f = 0;           // chi phí đã đi
int f_min = INF;     // chi phí của lộ trình tốt nhất đã thấy
int Cm = INF;        // chi phí nhỏ nhất giữa hai địa điểm

int check(int v, int k) {    //-
    return visited[v] == 0;
}
void solution() {    //! f:-
    if (f + c[x[n]][x[1]] < f_min)    //! c:Đi đủ {n} điểm. Cộng đường về 1: {f} + {c[x[n]][x[1]]} = **{f + c[x[n]][x[1]]}**, {?rẻ hơn kỷ lục.|không rẻ hơn kỷ lục {f_min}.}
        f_min = f + c[x[n]][x[1]];    //! Kỷ lục mới: **f_min = {f_min}**.
}    //! e:-

void Try(int k) {    //! f:-
    for (int v = 1; v <= n; v++) {    //~
        if (check(v, k)) {    //~
            x[k] = v;    //~
            f = f + c[x[k - 1]][x[k]];    //~
            visited[v] = 1;    //! Đi từ {x[k - 1]} tới **{v}**, tốn {c[x[k - 1]][v]}. Tổng đã đi f = {f}.
            if (k == n) solution();    //~
            else {
                int g = f + Cm * (n - k + 1);    //! Còn {n - k + 1} chặng, mỗi chặng ít nhất Cm = {Cm}. Cận dưới g = {f} + {Cm} × {n - k + 1} = **{g}**.
                if (g < f_min) Try(k + 1);    //! c:g = {g} so với kỷ lục {f_min == INF ? "∞" : f_min}: {?còn hy vọng, đi tiếp.|không thể rẻ hơn, **cắt nhánh này**.}
            }
            visited[v] = 0;    //~
            f = f - c[x[k - 1]][x[k]];    //! Quay lui khỏi {v}, f trở về {f}.
        }
    }
}    //! e:-

int main() {
    for (int i = 1; i <= n; i++)    //~
        for (int j = 1; j <= n; j++)    //~
            if (i != j && c[i][j] < Cm) Cm = c[i][j];    //~
    x[1] = 1;    //~
    visited[1] = 1;    //! Xuất phát từ địa điểm 1. Chặng rẻ nhất trong bảng là **Cm = {Cm}**.
    Try(2);
    printf("%d", f_min);    //! Lộ trình rẻ nhất tốn **{f_min}**.
    return 0;
}`,
    },
  ];

  /* ===== Tham lam, chia để trị ===== */
  const tham = [
    {
      id: 'mn-tsptl', t: 'tt', n: 'Người du lịch bằng tham lam', d: 'Đứng ở đâu thì đi tới điểm gần nhất chưa qua. Nhanh, nhưng không chắc rẻ nhất.', r: L(29, 30), src: TT('Thuật toán 3.1'), cnt: 0, in: [TSP()],
      view: V => tspv(V, ['route', 'daDi', 'xong'], { size: { route: ['m', 1] }, title: { c: 'Chi phí c[i][j]', route: 'Hành trình route', daDi: 'Đã loại khỏi cand' }, lo: { c: 1, route: 1, daDi: 1 }, ix: { c: ['cur'] }, empty: { route: 0 }, lay: [['graph'], ['c', 'route', 'daDi']] }), lg: { wr: 'Vừa ghi, đường đã chọn' },
      code: r`
«G»
int route[n + 1], m = 0;
int daDi[n + 1];     // daDi[i] = 1: i không còn trong tập ứng viên cand
int xong = 0;

int main() {
    route[++m] = 1;    //~
    daDi[1] = 1;    //~
    int cur = 1, tong = 0;    //! Hành trình bắt đầu từ địa điểm **1**.
    while (m < n) {    //~
        int nextPoint = 0;    //~
        for (int i = 1; i <= n; i++) {    //~
            if (daDi[i]) continue;    //~
            if (nextPoint == 0 || c[cur][i] < c[cur][nextPoint])    //! c:Từ {cur} tới {i} tốn {c[cur][i]}: {?rẻ nhất tới lúc này.|không rẻ hơn điểm {nextPoint}.}
                nextPoint = i;    //~
        }
        daDi[nextPoint] = 1;    //~
        route[++m] = nextPoint;    //~
        tong += c[cur][nextPoint];    //~
        cur = nextPoint;    //! Gần nhất là **{nextPoint}**: thêm vào hành trình và không đổi lại nữa. Đã đi hết {tong}.
    }
    tong += c[cur][1];    //~
    xong = 1;    //! Quay về 1 tốn {c[cur][1]}. Tổng cộng **{tong}**. So với kết quả của bài nhánh và cận để biết đã rẻ nhất chưa.
    printf("%d", tong);    //~
    return 0;
}`,
    },
    {
      id: 'mn-doan', t: 'tt', n: 'Chọn nhiều đoạn không giao nhau nhất', d: 'Xếp các đoạn theo mút phải, rồi lấy lần lượt đoạn nào không chạm đoạn vừa lấy.', r: L(31, 32), src: TT('Thuật toán 3.3', '. Bộ số tự soạn'), cnt: 0,
      in: [arr('1 4, 3 5, 0 6, 5 7, 3 9, 6 10, 8 11', { n: 'Các đoạn (mút trái, mút phải)', min: 2, max: 18, lo: 0, hi: 30, rn: 1 })], nr: 1,
      chk: P => { const v = P.A.split(', ').map(Number), D = []; if (v.length % 2) return 'Các đoạn: cần số chẵn, mỗi đoạn hai số.'; for (let i = 0; i < v.length; i += 2) { if (v[i] >= v[i + 1]) return `Các đoạn: mút trái ${v[i]} phải nhỏ hơn mút phải ${v[i + 1]}.`; D.push(`{${v[i]}, ${v[i + 1]}}`); } P.D = D.join(', '); P.M = D.length; return ''; },
      cases: [['Bảy đoạn', { A: '1 4, 3 5, 0 6, 5 7, 3 9, 6 10, 8 11' }], ['Chạm đầu mút cũng là giao', { A: '1 3, 3 5, 5 8, 9 10' }], ['Một đoạn dài phủ hết', { A: '0 12, 1 3, 4 6, 7 9, 10 11' }]],
      view: { bars: 0, hide: ['L', 'S'], views: [{ k: 'segs', a: 'L', last: 'last' }] }, lg: { ok: 'Đã chọn' },
      code: r`
struct Doan {
    int a, b;    // mút trái, mút phải
};

void SapXep(Doan L[], int n) {    //-
    for (int i = 1; i < n; i++)
        for (int j = i; j > 0 && L[j].b < L[j - 1].b; j--) swap(L[j], L[j - 1]);
}

int main() {
    Doan L[] = {«D»};
    int n = «M»;
    SapXep(L, n);    //! Xếp các đoạn theo mút phải tăng dần.
    // −1 thay cho âm vô cùng, vì mọi mút đều từ 0 trở lên
    int last = -1;    //~
    int dem = 0;    //~
    for (int i = 0; i < n; i++) {    //~
        if (L[i].a > last) {    //! c:Đoạn ({L[i].a}, {L[i].b}): mút trái {L[i].a} so với last = {last}. {?Lớn hơn, không giao đoạn nào đã chọn.|Không lớn hơn, có điểm chung với đoạn vừa chọn nên **bỏ**.} @drop(L[i].a > last ? -1 : i)
            dem++;    //~
            last = L[i].b;    //! **Chọn ({L[i].a}, {L[i].b})**, last = {last}. @done(i)
            printf("(%d,%d) ", L[i].a, L[i].b);    //~
        }
    }
    printf("%d", dem);    //! Chọn được nhiều nhất **{dem}** đoạn.
    return 0;
}`,
    },
    {
      id: 'mn-maxseq', t: 'tt', n: 'Dãy con cực đại bằng chia để trị', d: 'Dãy con lớn nhất nằm hẳn bên trái, hẳn bên phải, hoặc vắt qua giữa. Lấy số lớn nhất trong ba.', r: L(32, 35), src: TT('Mã nguồn 3.1'), cnt: 0, in: [arr('-2, 5, -1, 3, -4, 6, 2, -7')], cases: A(['Tám số (bài tự luận)', '-2, 5, -1, 3, -4, 6, 2, -7'], ['Toàn số âm', '-5, -2, -8, -3'], ['Toàn số dương', '3, 1, 4, 2']),
      view: { bars: 0, lo: { a: 1 }, rng: { a: ['L', 'R'] }, views: [{ k: 'calls', fn: /^maxSeq$/, short: 1, sep: '–', t: 'maxSeq(L, R): đoạn L–R, bên dưới là kết quả' }], lay: [['a', 'calls']] }, lg: GOI,
      code: r`
int a[] = {0, «A»};    // a[0] bỏ trống, dùng từ a[1]
int n = «A#»;

int M2L(int L, int R) {    //-
    int res = a[R], S = 0;
    for (int i = R; i >= L; i--) {
        S += a[i];
        res = S > res ? S : res;
    }
    return res;
}
int M2R(int L, int R) {    //-
    int res = a[L], S = 0;
    for (int i = L; i <= R; i++) {
        S += a[i];
        res = S > res ? S : res;
    }
    return res;
}

int maxSeq(int L, int R) {    //! f:-
    if (L == R) return a[L];    //! c:Đoạn từ {L} đến {R}: {?chỉ có một số, trả về {a[L]}.|còn nhiều số, chia đôi.} ;; s:- ;; e:-
    int J = (L + R) / 2;    //! Chia thành đoạn {L} đến {J} và đoạn {J + 1} đến {R}.
    int ML = maxSeq(L, J);    //! Nửa trái ({L} đến {J}): **ML = {ML}**.
    int MR = maxSeq(J + 1, R);    //! Nửa phải ({J + 1} đến {R}): **MR = {MR}**.
    int MLR = M2L(L, J) + M2R(J + 1, R);    //! Vắt qua giữa: tổng lớn nhất kết thúc ở {J} cộng tổng lớn nhất bắt đầu từ {J + 1}, **MLR = {MLR}**.
    int res = ML > MR ? ML : MR;    //~
    res = MLR > res ? MLR : res;    //! Lớn nhất trong {ML}, {MR}, {MLR} là **{res}**.
    return res;    //! -
}

int main() {
    printf("%d", maxSeq(1, n));
    return 0;
}`,
    },
  ];

  /* ===== Quy hoạch động ===== */
  const kt = s => s.split('').map(c => `'${c}'`).join(', '), XY = (k, v) => ({ k, n: 'Dãy ' + k, t: 'str', max: 7, re: /^[A-Za-z0-9]+$/, msg: 'chỉ gồm chữ và số, viết liền nhau.', v });
  const LCS = truy => ({
    code: r`
const int N = 10;
char X[] = {' ', «XC»};    // dùng từ X[1]
char Y[] = {' ', «YC»};    // dùng từ Y[1]
int n = «X#», m = «Y#»;

int main() {
    int S[N][N];
    char T[N][N];    // vết: D chéo, U lên trên, L sang trái
    for (int i = 0; i <= n; i++) S[i][0] = 0;    //~
    for (int j = 0; j <= m; j++) S[0][j] = 0;    //! c:{?-|Một dãy rỗng thì không có gì chung: hàng 0 và cột 0 đều bằng 0.} ;; s:-
    for (int i = 1; i <= n; i++) {    //~
        for (int j = 1; j <= m; j++) {    //~
            if (X[i] == Y[j]) {    //! X[{i}] = {X[i]}, Y[{j}] = {Y[j]}: {?giống nhau, lấy ô chéo cộng 1.|khác nhau, lấy số lớn hơn giữa ô trên và ô trái.}
                S[i][j] = S[i - 1][j - 1] + 1;    //~
                T[i][j] = 'D';    //! **S[{i}][{j}] = {S[i][j]}**, vết D (từ ô chéo).
            } else if (S[i - 1][j] > S[i][j - 1]) {    //! c:-
                S[i][j] = S[i - 1][j];    //~
                T[i][j] = 'U';    //! Ô trên lớn hơn: **S[{i}][{j}] = {S[i][j]}**, vết U.
            } else {
                S[i][j] = S[i][j - 1];    //~
                T[i][j] = 'L';    //! Ô trên không lớn hơn ô trái: lấy ô trái, **S[{i}][{j}] = {S[i][j]}**, vết L.
            }
        }
    }
    char Stack[N];    //~
    int top = 0;    //~
    int i = n, j = m;    //! Độ dài lớn nhất là **S[{n}][{m}] = {S[n][m]}**. Truy vết từ ô cuối này để biết đó là dãy nào.
    while (i > 0 && j > 0) {    //~
        if (T[i][j] == 'D') {    //! c:Ô ({i}, {j}) có vết {T[i][j]}: {?X và Y giống nhau ở đây.|chỉ đi tiếp, không lấy ký tự.}
            Stack[top++] = X[i];    //~
            i--;    //~
            j--;    //! Đẩy **{Stack[top - 1]}** vào ngăn xếp, đi chéo tới ô ({i}, {j}).
        } else if (T[i][j] == 'U') {    //! c:-
            i--;    //! Đi lên ô ({i}, {j}).
        } else {
            j--;    //! Đi sang trái, tới ô ({i}, {j}).
        }
    }
    while (top > 0) cout << Stack[--top];    //~
    return 0;    //! Lấy ngăn xếp ra thì được dãy con chung theo đúng thứ tự.
}`,
  });
  const quyhoach = [
    {
      id: 'mn-qhmax', t: 'qh', n: 'Dãy con cực đại bằng quy hoạch động', d: 'S[i] là tổng lớn nhất của dãy con kết thúc đúng ở a[i]. Chỉ cần một lượt đi từ trái sang.', r: L(36, 37), src: TT('Mã nguồn 3.2'), cnt: 0, in: [arr('-2, 5, -1, 3, -4, 6, 2, -7')], cases: A(['Tám số (bài tự luận)', '-2, 5, -1, 3, -4, 6, 2, -7'], ['Toàn số âm', '-5, -2, -8, -3'], ['Toàn số dương', '3, 1, 4, 2']),
      view: { bars: 0, lo: { a: 1, S: 1 }, title: { a: 'Dãy a', S: 'S[i]: tổng lớn nhất kết thúc ở i' }, views: [{ k: 'nums', a: [['res', 'res, lớn nhất']] }], lay: [['a', 'S', 'nums']] },
      code: r`
int main() {
    // a[0] bỏ trống, dùng từ a[1]
    int a[] = {0, «A»};    //~
    int n = «A#»;    //! Dãy có **{n}** số, đánh số từ 1 đến {n}.
    int S[«A#» + 1];    //~
    S[1] = a[1];    //~
    int res = S[1];    //! Bài toán nhỏ nhất: **S[1] = a[1] = {S[1]}**.
    for (int i = 2; i <= n; i++) {    //~
        if (S[i - 1] > 0)    //! c:S[{i - 1}] = {S[i - 1]}: {?lớn hơn 0, nối thêm a[{i}] vào thì có lợi.|không lớn hơn 0, bỏ đi và bắt đầu lại từ a[{i}].}
            S[i] = S[i - 1] + a[i];    //! **S[{i}]** = {S[i - 1]} + {a[i] < 0 ? "(" : ""}{a[i]}{a[i] < 0 ? ")" : ""} = **{S[i]}**.
        else
            S[i] = a[i];    //! **S[{i}] = {S[i]}**.
        res = S[i] > res ? S[i] : res;    //! Lớn nhất tới giờ là res = **{res}**.
    }
    printf("%d", res);    //! Tổng lớn nhất là **{res}**.
    return 0;
}`,
    },
    {
      id: 'mn-lcs', t: 'qh', n: 'Dãy con chung dài nhất và truy vết', d: 'Điền bảng S từng ô, ghi lại vết đã đi. Sau đó lần ngược theo vết để lấy ra dãy.', r: L(38, 41), src: TT('Thuật toán 3.6'), cnt: 0, in: [XY('X', 'ACBDA'), XY('Y', 'CABDA')], chk: P => { P.XC = kt(P.X); P.YC = kt(P.Y); return ''; }, cases: [['ACBDA và CABDA (bài tự luận)', { X: 'ACBDA', Y: 'CABDA' }], ['Dãy số', { X: '3725', Y: '7532' }], ['Không có gì chung', { X: 'ABC', Y: 'DEF' }]],
      view: { bars: 0, lo: { X: 1, Y: 1 }, title: { S: 'Bảng S (hàng i theo X, cột j theo Y)', T: 'Bảng vết T', Stack: 'Ngăn xếp' }, ix: { X: ['i'], Y: ['j'] }, pile: ['Stack'], size: { Stack: 'top' }, lay: [['X', 'S'], ['Y', 'T'], ['Stack']], nohold: 1 }, ...LCS(1),
    },
  ];

  /* ===== Danh sách liên kết ===== */
  const NODE = r`struct Node {
    int id;
    Node *next;
};

Node *CreateNode(int u) {    //-
    Node *p = new Node;
    p->id = u;
    p->next = NULL;
    return p;
}
Node *Tao(int a[], int n) {    //-
    Node *h = NULL;
    for (int i = n - 1; i >= 0; i--) {
        Node *p = CreateNode(a[i]);
        p->next = h;
        h = p;
    }
    return h;
}
`, dsm = goi => `\nint main() {\n    int a[] = {«A»};    //~\n    Node *h = Tao(a, «A#»);    //! Danh sách ban đầu, h trỏ tới phần tử đầu tiên.\n${goi}\n    return 0;\n}`, DS = { bars: 0, hide: ['a'] }, dsn = { n: 'Danh sách ban đầu', min: 1, max: 7 }, TAO = 'Mã giả trong bài giảng, phần tạo danh sách ban đầu do app thêm.';
  const lists = [
    {
      id: 'mn-duyet', t: 'll', n: 'Duyệt danh sách', d: 'Con trỏ p bắt đầu ở h, in xong thì nhảy sang phần tử sau, tới NULL thì dừng.', r: L(43, 44), src: 'Theo Thuật toán 4.1. ' + TAO, cnt: 0, in: [arr('12, 5, 8, 20', dsn)], view: DS, lg: { wr: '' },
      code: NODE + r`
void PrintList(Node *h) {
    Node *p = h;    //! p trỏ vào đầu danh sách.
    while (p != NULL) {    //! c:{?p đang trỏ vào một phần tử.|p = NULL, đã hết danh sách.}
        printf("%d ", p->id);    //! In **{p->id}**.
        p = p->next;    //! Cho p sang phần tử tiếp theo.
    }
}
` + dsm('    PrintList(h);'),
    },
    {
      id: 'mn-cuoi', t: 'll', n: 'Thêm vào cuối danh sách', d: 'Đi tới phần tử cuối cùng rồi nối phần tử mới vào sau nó.', r: L(44), src: 'Theo Thuật toán 4.2. ' + TAO, cnt: 0, in: [arr('12, 5, 8', { ...dsn, min: 1 }), num('U', 'Thêm u', 30, -99, 999)], view: { ...DS, title: {} },
      code: NODE + r`
Node *AddLast(Node *h, int u) {
    if (h == NULL)    //! c:{?Danh sách rỗng, phần tử mới là phần tử duy nhất.|Danh sách không rỗng, phải đi tới cuối.}
        return CreateNode(u);
    Node *p = h;    //! p bắt đầu từ đầu danh sách.
    while (p->next != NULL)    //! c:{?Sau {p->id} vẫn còn phần tử, đi tiếp.|{p->id} là phần tử cuối cùng, dừng.}
        p = p->next;    //~
    p->next = CreateNode(u);    //! Tạo phần tử **{u}** và nối vào sau {p->id}.
    return h;    //! Đầu danh sách không đổi, trả về h.
}
` + dsm('    h = AddLast(h, «U»);    //! s:-'),
    },
    {
      id: 'mn-dau', t: 'll', n: 'Thêm vào đầu danh sách', d: 'Chỉ hai lần nối, không phải duyệt.', r: L(44, 45), src: 'Theo Thuật toán 4.3. ' + TAO, cnt: 0, in: [arr('12, 5, 8', dsn), num('U', 'Thêm u', 30, -99, 999)], view: DS,
      code: NODE + r`
Node *AddFirst(Node *h, int u) {
    Node *p = CreateNode(u);    //! Tạo phần tử mới **{u}**, p trỏ vào nó.
    p->next = h;    //! Cho p.next trỏ vào phần tử đầu cũ.
    return p;    //! Trả về p: phần tử mới thành đầu danh sách.
}
` + dsm('    h = AddFirst(h, «U»);    //! s:Gán lại h. Nếu quên bước này thì h vẫn trỏ vào phần tử cũ.'),
    },
    {
      id: 'mn-dao', t: 'll', n: 'Đảo ngược danh sách', d: 'Ba con trỏ pp, p, np đi cùng nhau. Mỗi bước quay một mũi tên ngược lại.', r: L(45), src: 'Theo Thuật toán 4.4. ' + TAO, cnt: 0, in: [arr('1, 2, 3, 4', dsn)], view: DS,
      code: NODE + r`
Node *reverse(Node *h) {
    Node *p = h;    //~
    Node *pp = NULL;    //~
    Node *np = NULL;    //! p ở phần tử đầu. pp (phía trước) và np (phía sau) đang là NULL.
    while (p != NULL) {    //! c:{?Còn phần tử {p->id} chưa đảo.|p = NULL, đã đảo hết.}
        np = p->next;    //! Giữ phần còn lại bằng np, để không bị mất.
        p->next = pp;    //! **Quay mũi tên** của {p->id} về phía trước.
        pp = p;    //~
        p = np;    //! Cho pp và p cùng tiến một phần tử.
    }
    return pp;    //! pp đang ở phần tử cuối cũ, giờ là đầu danh sách mới.
}
` + dsm('    h = reverse(h);    //! s:h trỏ vào đầu danh sách mới.'),
    },
  ];

  /* ===== Ngăn xếp, hàng đợi ===== */
  const MC = ['110000100001', '100011010011', '001000000000', '100000100101', '100100000100', '101010001010', '000010100000', '101101110101'], MN = ['11111', '10001', '10101', '10100', '11111'], ME = [MC, MN], mc = (M, n) => `const int R = ${M.length}, C = ${M[0].length};\nint A[R + 1][C + 1] = {\n    {0},\n${M.map(h => '    {0, ' + [...h].join(', ') + '}').join(',\n')}\n};`;
  const NGOAC = /^[()[\]{}]+$/;
  const stacks = [
    {
      id: 'mn-sq', t: 'sq', n: 'Ngăn xếp và hàng đợi cạnh nhau', d: 'Cùng một chuỗi thao tác: ngăn xếp trả ra số vào sau cùng, hàng đợi trả ra số vào đầu tiên.', r: [['L', 46, 46], ['L', 48, 48]], src: 'Bài giảng chỉ mô tả PUSH và POP, code tự soạn, dùng stack và queue có sẵn của C++.', cnt: 0,
      in: [arr('5, 8, 3, 0, 7, 0, 0', { n: 'Thao tác (số là PUSH, 0 là POP)', ops: 1, rn: 8, min: 1, max: 12, lo: 0, hi: 99 })], cases: A(['Thêm và lấy xen kẽ', '5, 8, 3, 0, 7, 0, 0'], ['Thêm hết rồi lấy hết', '1, 2, 3, 4, 0, 0, 0, 0'], ['Lấy khi đang rỗng', '6, 0, 0, 9']),
      view: { bars: 0, title: { a: 'Thao tác', S: 'Ngăn xếp S', Q: 'Hàng đợi Q' }, lay: [['a', 'Q'], ['S']], nohold: 1 },
      code: r`
#include <stack>
#include <queue>

int main() {
    int a[] = {«A»}, m = «A#»;
    stack<int> S;    //~
    queue<int> Q;    //! Ngăn xếp S và hàng đợi Q đều rỗng.
    for (int i = 0; i < m; i++) {    //~
        if (a[i] != 0) {    //~
            S.push(a[i]);    //~
            Q.push(a[i]);    //! PUSH **{a[i]}**: lên đỉnh của S, và vào cuối của Q.
        } else if (!S.empty()) {    //! c:{?-|POP khi đang rỗng: không có gì để lấy.}
            cout << "S:" << S.top() << " Q:" << Q.front() << "  ";    //! POP: S trả ra **{S.top()}** (vào sau cùng), Q trả ra **{Q.front()}** (vào đầu tiên).
            S.pop();    //~
            Q.pop();    //! Lấy hai số đó ra. Mỗi bên còn {S.size()} số.
        }
    }
    return 0;
}`,
    },
    {
      id: 'mn-ngoac', t: 'sq', n: 'Kiểm tra dãy ngoặc cân xứng', d: 'Ngoặc mở thì cất vào ngăn xếp. Gặp ngoặc đóng thì lấy ra một ngoặc mở và xem có cùng loại không.', r: L(47, 48), src: TT('Thuật toán 5.1 và 5.2'), cnt: 0, in: [{ k: 'E', n: 'Dãy ngoặc', t: 'str', max: 14, re: NGOAC, msg: 'chỉ gồm ( ) [ ] { }, viết liền nhau.', v: '{[()]()}' }], cases: [['Cân xứng', { E: '{[()]()}' }], ['Sai loại', { E: '([)]' }], ['Thừa ngoặc mở', { E: '(()' }], ['Thừa ngoặc đóng', { E: '())' }]],
      view: { bars: 0, pile: ['S'], size: { S: 'top', E: 'n' }, title: { S: 'Ngăn xếp S', E: 'Dãy ngoặc E' }, empty: { E: 0 }, order: ['E'], nohold: 1 }, lg: { wr: '' },
      code: r`
char S[20];
int top = 0;
void PUSH(char c) { S[top++] = c; }    //-
char POP() { return S[--top]; }    //-

bool match(char O, char C) {    //-
    if (O == '(' && C == ')') return true;
    if (O == '[' && C == ']') return true;
    if (O == '{' && C == '}') return true;
    return false;
}

bool Balance(char E[], int n) {
    for (int i = 0; i < n; i++) {    //~
        if (E[i] == '(' || E[i] == '[' || E[i] == '{')    //~
            PUSH(E[i]);    //! Ngoặc mở **{E[i]}**: đẩy vào ngăn xếp.
        else {
            if (top == 0) return false;    //! c:Ngoặc đóng **{E[i]}**: {?ngăn xếp rỗng, không có ngoặc mở nào để ghép. **Không cân xứng.**|lấy một ngoặc mở ra để ghép.} ;; s:- ;; e:-
            char B = POP();    //~
            if (!match(B, E[i])) return false;    //! c:Ghép {B} với {E[i]}: {?khác loại. **Không cân xứng.**|cùng loại, đi tiếp.} ;; s:- ;; e:-
        }
    }
    return top == 0;    //! Hết dãy, trong ngăn xếp còn {top} ngoặc mở: **{top == 0 ? "cân xứng" : "không cân xứng"}**.
}

int main() {
    char E[] = "«E»";    //~
    cout << (Balance(E, «E#») ? "true" : "false");
    return 0;
}`,
    },
    {
      id: 'mn-mecung', t: 'sq', n: 'Tìm đường thoát mê cung', d: 'Loang dần từ chỗ đứng bằng hàng đợi. Ô nào tới trước thì có số bước ít nhất.', r: L(49, 51), src: TT('Thuật toán 5.3 và 5.4'), cnt: 0, in: [sel('G', 'Mê cung', ME.map((M, i) => [i ? 'Nhỏ 5 × 5' : 'Hình 5.3', mc(M)])), num('X', 'Hàng xuất phát', 5, 1, 8), num('Y', 'Cột xuất phát', 6, 1, 12)],
      chk: (P, V) => { const M = ME[+V.G] || MC; return +P.X > M.length || +P.Y > M[0].length ? `Mê cung này có ${M.length} hàng và ${M[0].length} cột.` : M[P.X - 1][P.Y - 1] === '1' ? `Ô (${P.X}, ${P.Y}) là tường, chọn ô khác.` : ''; }, cases: [['Hình 5.3, từ ô (5, 6)', { G: '0', X: '5', Y: '6' }], ['Hình 5.3, từ ô (4, 5)', { G: '0', X: '4', Y: '5' }], ['Mê cung nhỏ, từ ô (2, 2)', { G: '1', X: '2', Y: '2' }]],
      view: V => { const M = ME[+V.G] || MC; return { bars: 0, hide: ['A', 'mark', 'D'], title: { Q: 'Hàng đợi Q, lấy ở trên' }, cols: { Q: ['hàng', 'cột', 'bước'] }, views: [{ k: 'grid', a: 'A', lo: 1, R: M.length, C: M[0].length, wall: 1, i: 'p.row', j: 'p.column' }], lay: [['grid'], ['Q']] }; }, lg: { rd: 'Vừa lấy ra khỏi Q', ok: 'Đã tới, ghi số bước', wr: '' },
      code: r`
#include <queue>
«G»
int mark[R + 1][C + 1];
struct State {
    int row, column, step;
};
int D[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};    // xuống, lên, phải, trái

bool Check(int r, int c) {    //-
    if (A[r][c] == 1) return false;        // tường
    if (mark[r][c] == 1) return false;     // đã vào hàng đợi rồi
    return true;
}

int FindPath(int R0, int C0) {    //! f:-
    queue<State> Q;    //~
    State s = {R0, C0, 0};    //~
    Q.push(s);    //~
    mark[R0][C0] = 1;    //! Cho ô xuất phát ({R0}, {C0}) vào hàng đợi, số bước là 0. @buoc(R0, C0, 0)
    while (!Q.empty()) {    //! c:{?-|Hàng đợi rỗng: **không có đường thoát**.}
        State p = Q.front();    //~
        Q.pop();    //! Lấy ô **({p.row}, {p.column})** ra, đã đi {p.step} bước. Xét bốn ô bên cạnh.
        for (int k = 0; k < 4; k++) {    //~
            int r = p.row + D[k][0], c = p.column + D[k][1];    //~
            if (r < 1 || r > R || c < 1 || c > C) return p.step + 1;    //! c:- ;; s:Bước tiếp theo ra khỏi mê cung. **Thoát sau {p.step + 1} bước.** ;; e:-
            if (Check(r, c)) {    //~
                State t = {r, c, p.step + 1};    //~
                Q.push(t);    //~
                mark[r][c] = 1;    //! Ô ({r}, {c}) là ô trống chưa tới: cho vào cuối hàng đợi với {t.step} bước. @buoc(r, c, p.step + 1)
            }
        }
    }
    return -1;    //! -
}

int main() {
    cout << FindPath(«X», «Y»);
    return 0;
}`,
    },
  ];

  /* ===== Cây ===== */
  const TREE = r`struct Node {
    char id;
    Node *leftMostChild;    // con trái nhất
    Node *rightSibling;     // anh em bên phải
};

char s[] = "«S»";    // cách viết cây: nút(các con từ trái sang phải)
int vt = 0;
Node *Tao() {    //-
    Node *r = new Node;
    r->id = s[vt++];
    r->leftMostChild = r->rightSibling = NULL;
    if (s[vt] != '(') return r;
    vt++;
    Node *cuoi = NULL;
    while (s[vt] != ')') {
        Node *c = Tao();
        if (cuoi == NULL) r->leftMostChild = c;
        else cuoi->rightSibling = c;
        cuoi = c;
    }
    vt++;
    return r;
}
`;
  const cayOk = P => { const s = P.S; let i = 0, n = 0; const go = () => { if (!/[A-Za-z0-9]/.test(s[i] || '')) return 0; i++; n++; if (s[i] === '(') { i++; if (s[i] === ')') return 0; while (s[i] !== ')') if (!go()) return 0; i++; } return 1; }; return !go() || i < s.length ? 'Cây: viết nút cha rồi mở ngoặc ghi các con, ví dụ 4(2(58)17). Mỗi nút một ký tự.' : n > 14 ? 'Cây: tối đa 14 nút.' : ''; };
  const cayIn = { k: 'S', n: 'Cây, viết nút(các con)', t: 'str', max: 40, re: /^[A-Za-z0-9()]+$/, msg: 'chỉ gồm chữ, số và ngoặc tròn, viết liền nhau.', v: '4(2(58)17(369))' }, CC = [['Hình 6.1', { S: '4(2(58)17(369))' }], ['Mỗi nút một con', { S: 'A(B(C(D)))' }], ['Gốc có nhiều con', { S: 'A(BCDEF)' }]], CV = { bars: 0, gen: 1, hide: ['s'], novar: ['s', 'vt'] }, CL = { wr: '', wait: 'Đang chờ' };
  const cay = (id, n, d, r1, src, code, goi, x) => ({ id, t: 'cay', n, d, r: r1, src: `${src} Mũi tên đậm là leftMostChild, mũi tên nhạt là rightSibling, nét đứt chỉ để thấy các con còn lại.`, cnt: 0, in: [cayIn], chk: cayOk, cases: CC, view: CV, lg: { ...CL, ok: 'Đã thăm', ...x }, code: TREE + code + `\nint main() {\n    Node *r = Tao();    //! Cây ban đầu, r trỏ tới gốc.\n    ${goi}\n    return 0;\n}` });
  const THAM = 'printf("%c ", r->id);    //! Thăm **{r->id}**. @seen(r)', CON = (f, a = 'r->leftMostChild') => `Node *p = ${a};    //~\n    while (p != NULL) {    //~\n        ${f}(p);\n        p = p->rightSibling;    //~\n    }`;
  const trees = [
    cay('mn-truoc', 'Duyệt cây theo thứ tự trước', 'Thăm gốc trước, rồi tới từng cây con từ trái sang phải.', L(54), 'Theo mã giả PreOrder, viết lại bằng C++.', `\nvoid PreOrder(Node *r) {    //! f:Tới nút {r->id}: thăm gốc trước.\n    ${THAM}\n    ${CON('PreOrder')}\n}    //! e:Xong cây con gốc {r->id}.\n`, 'PreOrder(r);'),
    cay('mn-giua', 'Duyệt cây theo thứ tự giữa', 'Duyệt cây con thứ nhất, thăm gốc, rồi duyệt các cây con còn lại.', L(54), 'Theo mã giả InOrder, viết lại bằng C++.', `\nvoid InOrder(Node *r) {    //! f:Tới nút {r->id}: {r->leftMostChild != NULL ? "duyệt cây con thứ nhất trước." : "không có con, thăm luôn."}\n    if (r->leftMostChild != NULL)    //~\n        InOrder(r->leftMostChild);\n    ${THAM}\n    if (r->leftMostChild == NULL) return;    //! c:- ;; s:- ;; e:-\n    ${CON('InOrder', 'r->leftMostChild->rightSibling')}\n}    //! e:Xong cây con gốc {r->id}.\n`, 'InOrder(r);'),
    cay('mn-sau', 'Duyệt cây theo thứ tự sau', 'Duyệt hết các cây con rồi mới thăm gốc.', L(54, 55), 'Theo mã giả PostOrder, viết lại bằng C++.', `\nvoid PostOrder(Node *r) {    //! f:Tới nút {r->id}: {r->leftMostChild != NULL ? "duyệt các cây con trước." : "không có con, thăm luôn."}\n    ${CON('PostOrder')}\n    ${THAM}\n}    //! e:-\n`, 'PostOrder(r);'),
    cay('mn-demnut', 'Đếm số nút của cây', 'Số nút bằng 1 (chính nó) cộng số nút của từng cây con.', L(55), 'Theo Thuật toán 6.1, viết lại bằng C++.', r`
int CountNode(Node *r) {    //! f:-
    if (r == NULL) return 0;    //! c:- ;; s:Cây rỗng, trả về 0. ;; e:-
    Node *p = r->leftMostChild;    //~
    int cnt = 1;    //! Nút **{r->id}**: đếm chính nó trước, cnt = 1.
    while (p != NULL) {    //~
        cnt = cnt + CountNode(p);    //! Nút {r->id}: cộng cây con {p->id}, cnt = **{cnt}**.
        p = p->rightSibling;    //~
    }
    return cnt;    //! Cây con gốc {r->id} có **{cnt}** nút. @seen(r)
}
`, 'printf("%d", CountNode(r));', { ok: 'Đã đếm xong' }),
    cay('mn-demla', 'Đếm số nút lá', 'Không có con thì là lá, trả về 1. Có con thì cộng số lá của các cây con.', L(56), 'Theo Thuật toán 6.2, viết lại bằng C++.', r`
int CountLeafNode(Node *r) {    //! f:-
    if (r == NULL) return 0;    //! c:- ;; s:Cây rỗng, trả về 0. ;; e:-
    if (r->leftMostChild == NULL) return 1;    //! c:Nút {r->id}: {?không có con nên **là lá**.|có con, không phải lá.} ;; s:Trả về 1. @seen(r) ;; e:-
    Node *p = r->leftMostChild;    //~
    int cnt = 0;    //~
    while (p != NULL) {    //~
        cnt = cnt + CountLeafNode(p);    //! Nút {r->id}: cộng số lá của cây con {p->id}, cnt = **{cnt}**.
        p = p->rightSibling;    //~
    }
    return cnt;    //! Cây con gốc {r->id} có **{cnt}** lá.
}
`, 'printf("%d", CountLeafNode(r));', { ok: 'Nút lá' }),
    cay('mn-docao', 'Tính độ cao của một nút', 'Độ cao bằng độ cao lớn nhất của các con cộng 1. Lá có độ cao 1.', L(56, 57), 'Theo Thuật toán 6.3, viết lại bằng C++.', r`
int Height(Node *r) {    //! f:-
    if (r == NULL) return 0;    //! c:- ;; s:Cây rỗng, trả về 0. ;; e:-
    int maxH = 0;    //! Tới nút **{r->id}**, maxH = 0.
    Node *p = r->leftMostChild;    //~
    while (p != NULL) {    //~
        int h = Height(p);    //~
        if (h > maxH) maxH = h;    //! c:Nút {r->id}: con {p->id} cao {h}, {?lớn hơn maxH.|không lớn hơn maxH = {maxH}.} ;; s:Ghi maxH = **{maxH}**.
        p = p->rightSibling;    //~
    }
    return maxH + 1;    //! Độ cao của {r->id} là {maxH} + 1 = **{maxH + 1}**. @seen(r)
}
`, 'printf("%d", Height(r));', { ok: 'Đã tính xong' }),
  ];

  /* ===== Sắp xếp ===== */
  const SV = (x = {}) => ({ title: { a: 'Dãy a' }, lo: { a: 1, ta: 1 }, ...x }), XC = { ok: 'Đã đúng chỗ' }, IN1 = '\n    for (int i = 1; i <= n; i++) printf("%d ", a[i]);    //~', DAY = [['Tám số bất kỳ', '64, 25, 12, 22, 11, 90, 34, 5'], ['Đã xếp sẵn', '1, 2, 3, 4, 5, 6'], ['Xếp ngược', '6, 5, 4, 3, 2, 1']];
  const sorts = [
    {
      id: 'mn-chon', t: 'sx', cmp: 1, n: 'Sắp xếp lựa chọn', d: 'Bước k tìm phần tử nhỏ nhất từ a[k] trở đi rồi đổi chỗ về vị trí k.', r: L(58, 59), src: TT('Thuật toán 7.1'), in: [arr('5, 3, 8, 4, 1, 9')], cases: A(['Sáu số (bài tự luận)', '5, 3, 8, 4, 1, 9'], ...DAY), view: SV(), lg: XC,
      code: r`
void SelectionSort(int a[], int n) {
    for (int k = 1; k <= n - 1; k++) {    //~
        int minIdx = k;    //! Bước {k}: tạm coi a[{k}] = {a[k]} là nhỏ nhất. @done(0, k - 1)
        for (int j = k + 1; j <= n; j++)    //~
            if (a[minIdx] > a[j])
                minIdx = j;    //! Nhỏ nhất mới là **{a[minIdx]}**, ở vị trí {minIdx}.
        int tmp = a[minIdx];    //~
        a[minIdx] = a[k];    //~
        a[k] = tmp;    //! Đổi chỗ: **{a[k]}** về vị trí {k}. @done(1, k)
    }
}    //! e:Đã xếp xong. @done(1, n)
` + main1('    SelectionSort(a, n);' + IN1),
    },
    {
      id: 'mn-chen', t: 'sx', cmp: 1, n: 'Sắp xếp chèn', d: 'Cầm a[k] lên, dời các số lớn hơn sang phải, rồi đặt nó vào chỗ trống.', r: L(59, 60), src: TT('Thuật toán 7.2'), in: [arr('5, 3, 8, 4, 1, 9')], cases: A(['Sáu số (bài tự luận)', '5, 3, 8, 4, 1, 9'], ...DAY), view: SV(), lg: { ok: 'Đoạn đã có thứ tự' },
      code: r`
void InsertionSort(int a[], int n) {
    for (int k = 2; k <= n; k++) {    //~
        int last = a[k];    //! Cầm **last = {last}** ở vị trí {k} lên. @done(1, k - 1)
        int j = k;    //~
        while (j > 1 && a[j - 1] > last) {
            a[j] = a[j - 1];    //! Dời {a[j]} sang phải một ô.
            j--;    //~
        }
        a[j] = last;    //! Đặt **{last}** vào vị trí {j}. @done(1, k)
    }
}    //! e:Đã xếp xong. @done(1, n)
` + main1('    InsertionSort(a, n);' + IN1),
    },
    {
      id: 'mn-noibot', t: 'sx', cmp: 1, n: 'Sắp xếp nổi bọt', d: 'Đi từ trái sang phải, cặp nào ngược thì đổi. Lượt nào không đổi gì thì dừng.', r: L(60, 61), src: TT('Thuật toán 7.3'), in: [arr('5, 3, 8, 4, 1, 9')], cases: A(['Sáu số (bài tự luận)', '5, 3, 8, 4, 1, 9'], ...DAY), view: SV(), lg: { ok: 'Đã xếp xong' },
      code: r`
void BubbleSort(int a[], int n) {
    bool swapped = false;    //~
    do {    //~
        swapped = false;    //! Bắt đầu một lượt đi từ trái sang phải, swapped = false.
        for (int i = 1; i <= n - 1; i++)    //~
            if (a[i] > a[i + 1]) {
                int tmp = a[i];    //~
                a[i] = a[i + 1];    //~
                a[i + 1] = tmp;    //~
                swapped = true;    //! Ngược thứ tự: đổi chỗ **{a[i + 1]}** và **{a[i]}**, swapped = true.
            }
    } while (swapped);    //! c:Hết lượt: {?có đổi chỗ, phải đi thêm một lượt.|không đổi chỗ lần nào, dãy đã đúng thứ tự.}
}    //! e:Đã xếp xong. @done(1, n)
` + main1('    BubbleSort(a, n);' + IN1),
    },
    {
      id: 'mn-tron', t: 'sx', cmp: 1, n: 'Sắp xếp trộn', d: 'Chia đôi tới khi còn một số, rồi trộn hai nửa đã xếp vào mảng phụ ta.', r: L(60, 62), src: TT('Thuật toán 7.4 và 7.5'), in: [arr('5, 3, 8, 4, 1, 9')], cases: A(['Sáu số (bài tự luận)', '5, 3, 8, 4, 1, 9'], ...DAY), view: SV({ bars: 0, title: { a: 'Dãy a', ta: 'Mảng phụ ta' }, rng: { a: ['L', 'R'], ta: ['L', 'R'] }, empty: { ta: 0 }, views: [{ k: 'calls', fn: /^MergeSort$/, short: 1, sep: '–', t: 'Các đoạn đã chia (đầu–cuối)' }], lay: [['a', 'ta'], ['calls']] }), lg: { ok: 'Đã xong', wait: 'Đoạn đang chờ' },
      code: r`
int ta[«A#» + 1];    // mảng trung gian

void Merge(int a[], int L, int M, int R) {    //! f:Trộn hai đoạn đã xếp: vị trí {L} đến {M}, và {M + 1} đến {R}.
    int i = L, j = M + 1;    //~
    for (int k = L; k <= R; k++) {    //~
        if (i > M) ta[k] = a[j++];    //! c:- ;; s:Đoạn trái đã hết, lấy **{ta[k]}** ở đoạn phải.
        else if (j > R) ta[k] = a[i++];    //! c:- ;; s:Đoạn phải đã hết, lấy **{ta[k]}** ở đoạn trái.
        else if (a[i] < a[j]) ta[k] = a[i++];    //! s:Lấy **{ta[k]}** ở đoạn trái.
        else ta[k] = a[j++];    //! Lấy **{ta[k]}** ở đoạn phải.
    }
    for (int k = L; k <= R; k++) a[k] = ta[k];    //~
}    //! e:Chép ta về a. Đoạn từ {L} đến {R} đã tăng dần.

void MergeSort(int a[], int L, int R) {    //! f:-
    if (L < R) {    //! c:Đoạn từ {L} đến {R}: {?còn nhiều số, chia đôi.|chỉ có một số, coi như đã xếp.}
        int M = (L + R) / 2;    //! Chia thành {L} đến {M}, và {M + 1} đến {R}.
        MergeSort(a, L, M);
        MergeSort(a, M + 1, R);
        Merge(a, L, M, R);
    }
}    //! e:-
` + main1('    MergeSort(a, 1, n);' + IN1),
    },
    {
      id: 'mn-nhanh', t: 'sx', cmp: 1, n: 'Sắp xếp nhanh', d: 'Lấy số ở giữa làm phần tử trụ, dồn các số nhỏ hơn trụ về trước, rồi xếp tiếp hai bên.', r: L(62, 63), src: TT('Thuật toán 7.6 và 7.7'), in: [arr('5, 3, 8, 4, 1, 9')], cases: A(['Sáu số (bài tự luận)', '5, 3, 8, 4, 1, 9'], ...DAY), view: SV({ rng: { a: ['L', 'R'] }, ix: { a: ['L', 'R'] } }), lg: XC,
      code: r`
int Partition(int a[], int L, int R, int index) {    //! f:-
    int pivot = a[index];    //! Trụ là số ở giữa đoạn: **pivot = {pivot}**.
    swap(a[index], a[R]);    //! Tạm đưa trụ về cuối đoạn.
    int storeIndex = L;    //! storeIndex là chỗ để đặt số nhỏ hơn trụ tiếp theo.
    for (int i = L; i <= R - 1; i++) {    //~
        if (a[i] < pivot) {    //! c:a[{i}] = {a[i]} so với trụ {pivot}: {?nhỏ hơn, dồn về trước.|không nhỏ hơn, để yên.}
            swap(a[storeIndex], a[i]);    //~
            storeIndex++;    //! Đưa **{a[storeIndex - 1]}** về vị trí {storeIndex - 1}, storeIndex = {storeIndex}.
        }
    }
    swap(a[storeIndex], a[R]);    //! Đưa trụ **{a[storeIndex]}** về vị trí {storeIndex}: bên trái nhỏ hơn, bên phải không nhỏ hơn. @done(storeIndex)
    return storeIndex;    //! -
}

void QuickSort(int a[], int L, int R) {    //! f:-
    if (L < R) {    //! c:Đoạn từ {L} đến {R}: {?còn nhiều số, phân đoạn.|chỉ có một số, đã đúng chỗ.} @done(L < R ? 0 : L)
        int index = (L + R) / 2;    //~
        index = Partition(a, L, R, index);    //~
        if (index > L) QuickSort(a, L, index - 1);    //~
        if (index < R) QuickSort(a, index + 1, R);    //~
    }
}    //! e:-
` + main1('    QuickSort(a, 1, n);' + IN1),
    },
    {
      id: 'mn-dong', t: 'sx', cmp: 1, n: 'Sắp xếp vun đống', d: 'Vun dãy thành max-heap, đổi gốc với phần tử cuối rồi vun lại phần còn lại.', r: L(63, 66), src: TT('Thuật toán 7.8 đến 7.10', '. Dãy đánh số từ 1 nên con của i là 2i và 2i + 1 như Thuật toán 7.8, không phải 2i + 1 và 2i + 2 như dòng đầu trang 64'), in: [arr('5, 3, 8, 4, 1, 9')], cases: A(['Sáu số (bài tự luận)', '5, 3, 8, 4, 1, 9'], ...DAY), view: SV({ bars: 0, views: [{ k: 'heap', a: 'a', n: 'n', r: 'i', t: 'Dãy a vẽ thành cây nhị phân' }], lay: [['a'], ['heap']] }), lg: XC,
      code: r`
void Heapify(int a[], int i, int n) {    //! f:-
    int L = 2 * i;    //~
    int R = 2 * i + 1;    //~
    int maxIdx = i;    //! Vun tại vị trí {i}, số **{a[i]}**. Hai con (nếu có) ở vị trí {L} và {R}.
    if (L <= n && a[L] > a[maxIdx]) maxIdx = L;    //~
    if (R <= n && a[R] > a[maxIdx]) maxIdx = R;    //~
    if (maxIdx != i) {    //! c:{?Con lớn nhất là {a[maxIdx]}, lớn hơn cha {a[i]}.|Không có con nào lớn hơn, dừng.}
        swap(a[i], a[maxIdx]);    //! Đổi chỗ **{a[maxIdx]}** và **{a[i]}**, rồi vun tiếp ở vị trí {maxIdx}.
        Heapify(a, maxIdx, n);
    }
}    //! e:-

void BuildHeap(int a[], int n) {
    for (int i = n / 2; i >= 1; i--)    //~
        Heapify(a, i, n);
}    //! e:Đã thành max-heap, số lớn nhất **{a[1]}** ở gốc.

void HeapSort(int a[], int n) {
    BuildHeap(a, n);
    for (int k = n; k >= 2; k--) {    //~
        swap(a[1], a[k]);    //! Đổi gốc **{a[k]}** xuống vị trí {k} và cố định ở đó. Vun lại từ gốc. @done(k)
        Heapify(a, 1, k - 1);
    }
}    //! e:Đã xếp xong. @done(1, n)
` + main1('    HeapSort(a, n);' + IN1),
    },
  ];

  /* ===== Tìm kiếm ===== */
  const BST = r`struct Node {
    int key;
    Node *leftChild, *rightChild;
};
Node *makeNode(int K) {    //-
    Node *p = new Node;
    p->key = K;
    p->leftChild = p->rightChild = NULL;
    return p;
}
`, INS = r`Node *Insert(Node *r, int K) {    //-
    if (r == NULL) return makeNode(K);
    if (r->key == K) return r;
    if (r->key < K) r->rightChild = Insert(r->rightChild, K);
    else r->leftChild = Insert(r->leftChild, K);
    return r;
}
`, KEYS = (v, x) => arr(v, { n: 'Chèn lần lượt', min: 1, max: 11, rn: 8, uniq: 1, ...x }), H81 = '12, 6, 25, 2, 10, 20, 30, 8, 11, 22, 42', BL = '50, 30, 70, 20, 40, 60, 80, 35', TAOBST = '    int a[] = {«A»};    //~\n    Node *r = NULL;    //~\n    for (int i = 0; i < «A#»; i++) r = Insert(r, a[i]);    //~';
  const finds = [
    {
      id: 'mn-tuantu', t: 'bst', n: 'Tìm kiếm tuần tự', d: 'Xem lần lượt từng khóa. Dãy không cần có thứ tự.', r: L(67), src: 'Bài giảng mô tả bằng lời, code tự soạn.', in: [arr('35, 12, 47, 8, 22, 41'), num('K', 'Tìm khóa', 22, -99, 999)], cases: A(['Tìm thấy', '35, 12, 47, 8, 22, 41', { K: '22' }], ['Không có: phải xem hết', '35, 12, 47, 8, 22, 41', { K: '99' }]), view: { bars: 0, lo: { X: 1 }, title: { X: 'Dãy X' } }, lg: { ok: 'Tìm thấy', wr: '' },
      code: r`
int Search(int X[], int N, int K) {
    for (int i = 1; i <= N; i++)    //~
        if (X[i] == K) return i;    //! c:X[{i}] = {X[i]} {?bằng|khác} {K}. ;; s:Tìm thấy {K} ở vị trí **{i}**. @done(i)
    return -1;    //! Hết dãy mà không gặp {K}. Trả về **−1**.
}

int main() {
    // X[0] bỏ trống, dùng từ X[1]
    int X[] = {0, «A»};    //~
    printf("%d", Search(X, «A#», «K»));
    return 0;
}`,
    },
    {
      id: 'mn-nhiphan', t: 'bst', n: 'Tìm kiếm nhị phân', d: 'Dãy đã tăng dần. So với phần tử ở giữa, mỗi lần bỏ được một nửa.', r: L(67, 68), src: TT('Thuật toán 8.1'), in: [arr('2, 6, 8, 10, 11, 12, 20, 22, 25, 30, 42', { n: 'Dãy (app tự xếp tăng dần)', max: 14, sort: 1, uniq: 1, rn: 11 }), num('K', 'Tìm khóa', 22, -99, 999)], cases: A(['Có trong dãy', '2, 6, 8, 10, 11, 12, 20, 22, 25, 30, 42', { K: '22' }], ['Không có trong dãy', '2, 6, 8, 10, 11, 12, 20, 22, 25, 30, 42', { K: '9' }]), view: { bars: 0, lo: { X: 1 }, title: { X: 'Dãy X' }, rng: { X: ['L', 'R'] }, ix: { X: ['L', 'R'] } }, lg: { ok: 'Tìm thấy', wr: '' },
      code: r`
int BinarySearch(int X[], int L, int R, int K) {    //! f:Tìm **{K}** trong đoạn từ {L} đến {R}.
    if (L > R) return -1;    //! c:{?Đoạn rỗng: không có {K}, trả về −1.|-} ;; s:- ;; e:-
    if (L == R) {    //! c:{?Đoạn chỉ còn một phần tử.|-}
        if (X[L] == K) return L;    //! c:X[{L}] = {X[L]} {?bằng|khác} {K}. ;; s:Tìm thấy ở vị trí **{L}**. @done(L) ;; e:-
        else return -1;    //! Không có {K} trong dãy, trả về **−1**.
    }
    int m = (L + R) / 2;    //! Vị trí giữa: m = ({L} + {R}) / 2 = **{m}**.
    if (X[m] == K) return m;    //! c:X[{m}] = {X[m]} {?bằng|khác} {K}. ;; s:Tìm thấy ở vị trí **{m}**. @done(m) ;; e:-
    if (X[m] < K) return BinarySearch(X, m + 1, R, K);    //! c:{X[m]} {?nhỏ hơn {K}: tìm ở nửa bên phải.|lớn hơn {K}: tìm ở nửa bên trái.} ;; s:- ;; e:-
    else return BinarySearch(X, L, m - 1, K);    //! - ;; e:-
}

int main() {
    // X[0] bỏ trống, dùng từ X[1]
    int X[] = {0, «A»};    //~
    printf("%d", BinarySearch(X, 1, «A#», «K»));
    return 0;
}`,
    },
    {
      id: 'mn-find', t: 'bst', n: 'Tìm trên cây nhị phân tìm kiếm', d: 'Khóa của nút nhỏ hơn K thì sang phải, lớn hơn K thì sang trái.', r: L(69, 70), src: TT('Thuật toán 8.2'), cnt: 0, in: [KEYS(H81, { n: 'Cây tạo từ dãy' }), num('K', 'Tìm khóa', 22, -99, 999)], cases: A(['Hình 8.1, tìm 22', H81, { K: '22' }], ['Hình 8.1, tìm 9 (không có)', H81, { K: '9' }]), view: { bars: 0, hide: ['a'] }, lg: { ok: 'Tìm thấy', wait: 'Đã đi qua', wr: '' },
      code: BST + INS + r`
Node *Find(Node *r, int K) {    //! f:-
    if (r == NULL) return NULL;    //! c:{?Đi hết đường mà không gặp: trả về NULL.|-} ;; s:- ;; e:-
    if (r->key == K) return r;    //! c:Khóa {r->key} {?bằng|khác} {K}. ;; s:Trả về con trỏ tới nút **{r->key}**. @seen(r) ;; e:-
    if (r->key < K) return Find(r->rightChild, K);    //! c:{r->key} {?nhỏ hơn {K}: tìm ở cây con phải.|lớn hơn {K}: tìm ở cây con trái.} ;; s:- ;; e:-
    else return Find(r->leftChild, K);    //! -
}

int main() {
` + TAOBST + r`
    Node *p = NULL;    //! Cây đã dựng xong. Tìm khóa **«K»**.
    p = Find(r, «K»);    //! -
    printf(p != NULL ? "Tim thay" : "NULL");    //! {p != NULL ? "**Tìm thấy**" : "**Không có**"} khóa «K».
    return 0;
}`,
    },
    {
      id: 'mn-insert', t: 'bst', n: 'Chèn vào cây nhị phân tìm kiếm', d: 'Đi như khi tìm, tới NULL thì tạo nút mới ở đó. Khóa đã có thì không chèn.', r: L(70, 71), src: TT('Thuật toán 8.3'), cnt: 0, in: [KEYS(BL)], cases: A(['Tám khóa (bài tự luận)', BL], ['Hình 8.1', H81], ['Dãy tăng dần: cây lệch một bên', '1, 2, 3, 4, 5, 6']), view: { bars: 0, title: { a: 'Dãy cần chèn' }, novar: ['p'], lay: [['a'], ['Node']] }, lg: { ok: 'Vừa chèn', wait: 'Đang chờ', wr: '' },
      code: BST + r`
Node *Insert(Node *r, int K) {    //! f:-
    if (r == NULL) return makeNode(K);    //! c:{?Tới NULL: tạo nút **{K}** ở đây.|-} ;; s:- ;; e:-
    if (r->key == K) return r;    //! c:{?Khóa {K} đã có trong cây, không chèn.|-} ;; s:- ;; e:-
    if (r->key < K)    //! c:{r->key} {?nhỏ hơn {K}: chèn vào cây con phải.|lớn hơn {K}: chèn vào cây con trái.}
        r->rightChild = Insert(r->rightChild, K);    //! Gán con phải của {r->key} là **{r->rightChild->key}**.
    else
        r->leftChild = Insert(r->leftChild, K);    //! Gán con trái của {r->key} là **{r->leftChild->key}**.
    return r;    //! -
}

int main() {
    int a[] = {«A»}, n = «A#»;
    Node *r = NULL;    //~
    for (int i = 0; i < n; i++) {    //~
        int K = a[i];    //! Chèn khóa **{K}**, bắt đầu từ gốc.
        r = Insert(r, K);    //! {i == 0 ? "Nút đầu tiên là gốc của cây." : "Gốc vẫn như cũ."}
    }
    return 0;
}`,
    },
    {
      id: 'mn-remove', t: 'bst', n: 'Xóa khỏi cây nhị phân tìm kiếm', d: 'Có con phải thì thay bằng nút nhỏ nhất của cây con phải. Không có con phải thì đưa con trái lên.', r: L(71, 73), src: TT('Thuật toán 8.4 và 8.5'), cnt: 0, in: [KEYS(BL, { n: 'Cây tạo từ dãy' }), num('K', 'Xóa khóa', 30, -99, 999)], cases: A(['Xóa 30 (bài tự luận)', BL, { K: '30' }], ['Xóa gốc 50', BL, { K: '50' }], ['Không có con phải', BL, { K: '40' }], ['Con phải không có con trái', '50, 30, 70, 80', { K: '50' }], ['Khóa không có', BL, { K: '55' }]), view: { bars: 0, hide: ['a'] }, lg: { wait: 'Đã đi qua' },
      code: BST + INS + r`
Node *RemoveRoot(Node *r) {    //! f:-
    if (r == NULL) return NULL;    //~
    Node *tmp = r;    //~
    if (r->rightChild == NULL) {    //! c:Cần xóa nút **{r->key}**: {?không có con phải.|có con phải, tìm nút nhỏ nhất bên phải.}
        r = r->leftChild;    //~
        free(tmp);    //! Thu hồi nút cũ, đưa cây con trái lên thế chỗ (có thể là NULL).
        return r;    //! -
    }
    Node *p = r->rightChild, *pp = r;    //! p sang con phải {p->key}, pp là cha của p.
    if (p->leftChild == NULL) {    //! c:{p->key} {?không có con trái nên là nhỏ nhất.|còn con trái, đi tiếp sang trái.}
        r->key = p->key;    //! Chép khóa **{p->key}** vào nút r.
        tmp = p;    //~
        r->rightChild = p->rightChild;    //! Cho con phải của r trỏ sang con phải của p.
        free(tmp);    //! Thu hồi nút p.
        return r;    //! -
    }
    while (p->leftChild != NULL) {    //~
        pp = p;    //~
        p = p->leftChild;    //! Sang trái: p tới {p->key}, pp ở {pp->key}.
    }
    pp->leftChild = p->rightChild;    //! {p->key} là nhỏ nhất bên phải. Nối con phải của p vào chỗ của p, dưới {pp->key}.
    r->key = p->key;    //! Chép khóa **{p->key}** vào nút r.
    free(p);    //! Thu hồi nút p.
    return r;    //! -
}

Node *Remove(Node *r, int K) {    //! f:-
    if (r == NULL) return NULL;    //! c:{?Đi hết đường mà không gặp {K}. Cây giữ nguyên.|-} ;; s:- ;; e:-
    if (K > r->key) {    //! c:{K} so với {r->key}: {?lớn hơn, xóa ở cây con phải.|không lớn hơn.}
        r->rightChild = Remove(r->rightChild, K);    //~
        return r;    //! -
    }
    if (K < r->key) {    //! c:{K} so với {r->key}: {?nhỏ hơn, xóa ở cây con trái.|bằng nhau, đây là nút cần xóa.}
        r->leftChild = Remove(r->leftChild, K);    //~
        return r;    //! -
    }
    return RemoveRoot(r);    //! -
}

int main() {
` + TAOBST + r`
    int K = «K»;    //! Cây đã dựng xong. Xóa khóa **{K}**.
    r = Remove(r, K);    //! Xong.
    return 0;
}`,
    },
  ];

  /* ===== Cây đỏ đen, bảng băm ===== */
  const RB = r`struct Node {
    int key;
    char color;             // 'R' đỏ, 'B' đen
    Node *p;                // nút cha
    Node *left, *right;
};
`, quay = (ten, x, y, tr, ph, noi) => { const c = s => noi ? '    //! ' + s : ''; return `
void ${ten}(Node *&r, Node *${x}) {    ${noi ? '//! f:-' : '//-'}
    Node *${y} = ${x}->${ph};${c(`${y} là con ${ph === 'right' ? 'phải' : 'trái'} của ${x}, tức nút **{${y}->key}**.`)}
    ${x}->${ph} = ${y}->${tr};${c(`Con ${tr === 'left' ? 'trái' : 'phải'} của ${y} chuyển sang làm con ${ph === 'right' ? 'phải' : 'trái'} của ${x}.`)}
    if (${y}->${tr} != NULL) ${y}->${tr}->p = ${x};${noi ? '    //~' : ''}
    ${y}->p = ${x}->p;${noi ? '    //~' : ''}
    if (${x}->p == NULL) r = ${y};${noi ? `    //! c:- ;; s:${x} đang là gốc nên giờ ${y} = **{${y}->key}** là gốc của cây.` : ''}
    else if (${x} == ${x}->p->left) ${x}->p->left = ${y};${noi ? `    //! c:- ;; s:Cha của ${x} trỏ con trái sang ${y}.` : ''}
    else ${x}->p->right = ${y};${c(`Cha của ${x} trỏ con phải sang ${y}.`)}
    ${y}->${tr} = ${x};${c(`${x} = {${x}->key} thành con ${tr === 'left' ? 'trái' : 'phải'} của ${y}.`)}
    ${x}->p = ${y};${c(`Ghi lại cha của ${x}. **Xoay xong**, thứ tự khóa từ trái sang phải không đổi.`)}
}${noi ? '    //! e:-' : ''}
`; }, XT = n => quay('leftRotate', 'x', 'y', 'left', 'right', n), XP = n => quay('rightRotate', 'y', 'x', 'right', 'left', n);
  const nua = (a, b, tr, ph, xa, xb, th1, th2, doi) => r`            Node *u = z->p->p->${b};    //! Cha {z->p->key} là con ${tr} của ông {z->p->p->key}. Xem nút cô chú u ở bên ${ph}.
            if (u != NULL && u->color == 'R') {    //! c:{?Cô chú u màu đỏ: trường hợp 3.1.|Cô chú u không có hoặc màu đen: trường hợp 3.2, phải xoay.}
                z->p->color = 'B';    //~
                u->color = 'B';    //~
                z->p->p->color = 'R';    //! Đổi màu: cha và cô chú thành **đen**, ông thành **đỏ**.
                z = z->p->p;    //! Cho z lên ông **{z->key}** rồi kiểm tra lại từ đó.
            } else {
                if (z == z->p->${b}) {    //! c:{?z là con ${ph} của cha: trường hợp ${th2}, xoay ${tr} quanh cha trước.|z là con ${tr} của cha: trường hợp ${th1}.}
                    z = z->p;    //~
                    ${xa}(r, z);    //! Xoay ${tr} quanh {z->key}, đưa về trường hợp ${th1}.
                }
                z->p->color = 'B';    //~
                z->p->p->color = 'R';    //! Đổi màu: cha {z->p->key} thành **đen**, ông {z->p->p->key} thành **đỏ**.
                ${xb}(r, z->p->p);    //! Xoay ${ph} quanh ông. **{z->p->key}** lên thay chỗ ông.
            }`;
  const CHEN = quiet => r`
void insert(Node *&r, int k) {    ${quiet ? '//-' : '//! f:-'}
    Node *x = r, *y = NULL;${quiet ? '' : '    //~'}
    while (x != NULL) {${quiet ? '' : '    //~'}
        y = x;${quiet ? '' : '    //~'}
        if (k < x->key) x = x->left;${quiet ? '' : '    //! c:{k} so với {x->key}: {?nhỏ hơn, sang trái.|không nhỏ hơn, sang phải.} ;; s:-'}
        else x = x->right;${quiet ? '' : '    //~'}
    }
    Node *z = new Node;${quiet ? '' : '    //~'}
    z->key = k;${quiet ? '' : '    //~'}
    z->color = 'R';${quiet ? '' : '    //~'}
    z->left = z->right = NULL;${quiet ? '' : '    //~'}
    z->p = y;${quiet ? '' : '    //! Tạo nút mới **{k}** màu đỏ.'}
`;
  const RL = { rd: 'Đang xem', wr: 'Vừa đổi', pin: '' }, HV = (n, h2) => `int h(int k, int i) {    //-\n    ${h2}\n}`;
  const rbs = [
    {
      id: 'mn-xoay', t: 'rb', n: 'Phép xoay trái và xoay phải', d: 'Đưa nút con lên làm cha mà cây vẫn đúng thứ tự tìm kiếm.', r: L(75, 77), src: TT('Thuật toán 8.6 và 8.7', '. Dùng tham chiếu Node *&r thay cho return r'), cnt: 0,
      in: [sel('X', 'Phép xoay', [['Xoay trái', 'leftRotate(r, q)'], ['Xoay phải', 'rightRotate(r, q)']]), KEYS('30, 20, 60, 50, 70, 45, 55', { n: 'Cây tạo từ dãy', max: 9 }), num('K', 'Quanh nút', 30, -99, 999)],
      chk: (P, V) => { const K = P.A.split(', ').map(Number), k = +P.K; if (!K.includes(k)) return `Quanh nút: cây không có khóa ${k}.`; const T = new Map(); let g = null; for (const x of K) { const n = { x, l: null, r: null }; T.set(x, n); if (!g) { g = n; continue; } let q = g; for (; ;) { const s = x < q.x ? 'l' : 'r'; if (q[s]) q = q[s]; else { q[s] = n; break; } } } return T.get(k)[V.X === '1' ? 'l' : 'r'] ? '' : `Nút ${k} không có con ${V.X === '1' ? 'trái' : 'phải'} nên không xoay ${V.X === '1' ? 'phải' : 'trái'} được.`; },
      cases: [['Xoay trái quanh gốc 30', { X: '0', A: '30, 20, 60, 50, 70, 45, 55', K: '30' }], ['Xoay phải quanh 60', { X: '1', A: '30, 20, 60, 50, 70, 45, 55', K: '60' }], ['Xoay phải quanh gốc 60', { X: '1', A: '60, 30, 70, 20, 50', K: '60' }]],
      view: { bars: 0, hide: ['a'], novar: ['r'] },
      code: r`struct Node {
    int key;
    Node *p;                // nút cha
    Node *left, *right;
};
` + XT(1) + XP(1) + r`
void Them(Node *&r, int k) {    //-
    Node *z = new Node, *y = NULL;
    z->key = k;
    z->left = z->right = NULL;
    for (Node *x = r; x != NULL; x = k < x->key ? x->left : x->right) y = x;
    z->p = y;
    if (y == NULL) r = z;
    else if (k < y->key) y->left = z;
    else y->right = z;
}

int main() {
    int a[] = {«A»};    //~
    Node *r = NULL;    //~
    for (int i = 0; i < «A#»; i++) Them(r, a[i]);    //~
    Node *q = r;    //! Cây ban đầu. Cần xoay quanh nút **«K»**.
    while (q->key != «K») q = «K» < q->key ? q->left : q->right;    //! s:- ;; c:-
    «X»;    //~
    return 0;
}`,
    },
    {
      id: 'mn-dodenchen', t: 'rb', n: 'Chèn vào cây đỏ đen', d: 'Chèn như cây tìm kiếm và tô đỏ. Nếu cha cũng đỏ thì đổi màu hoặc xoay cho đúng lại.', r: L(75, 81), src: TT('Thuật toán 8.8 và 8.9', '. Dùng tham chiếu Node *&r thay cho return r') + ' Hình không vẽ các lá NULL màu đen.', cnt: 0,
      in: [KEYS('10, 20, 30, 15, 18, 5', { max: 12 })], cases: A(['Sáu khóa (bài tự luận)', '10, 20, 30, 15, 18, 5'], ['Dãy tăng dần', '1, 2, 3, 4, 5, 6, 7, 8'], ['Đủ bốn kiểu xoay', '50, 30, 40, 60, 55, 20, 10, 70, 80']), view: { bars: 0, red: ['color', 'R'], title: { a: 'Dãy cần chèn' }, novar: ['x', 'y', 'g'], lay: [['a'], ['Node']] }, lg: RL,
      code: RB + XT(0) + XP(0) + r`
void insertFixUp(Node *&r, Node *z) {    //! f:-
    while (z->p != NULL && z->p->color == 'R') {    //! c:{?Cha của z = {z->key} cũng màu đỏ: hai nút đỏ liền nhau, phải sửa.|z = {z->key} {z->p == NULL ? "là gốc" : "có cha màu đen"} nên không phải sửa gì thêm.}
        if (z->p == z->p->p->left) {    //~
` + nua('left', 'right', 'trái', 'phải', 'leftRotate', 'rightRotate', '3.2.3', '3.2.4') + r`
        } else {
` + nua('right', 'left', 'phải', 'trái', 'rightRotate', 'leftRotate', '3.2.1', '3.2.2') + r`
        }
    }
    r->color = 'B';    //! Tô gốc **{r->key}** màu đen.
}    //! e:-
` + CHEN(0) + r`    if (y == NULL) {    //! c:-
        z->color = 'B';    //~
        r = z;    //! Cây rỗng (trường hợp 1): **{k}** là gốc, tô đen.
        return;    //! - ;; e:-
    }
    if (z->key < y->key) y->left = z;    //! c:- ;; s:Gắn **{k}** vào bên trái {y->key}.
    else y->right = z;    //! Gắn **{k}** vào bên phải {y->key}.
    insertFixUp(r, z);    //~
}    //! e:-

int main() {
    int a[] = {«A»}, n = «A#»;
    Node *r = NULL;    //~
    for (int i = 0; i < n; i++) {    //~
        int k = a[i];    //! Chèn khóa **{k}**, bắt đầu từ gốc.
        insert(r, k);    //~
    }
    return 0;    //! Xong. Không có hai nút đỏ liền nhau, và đường nào từ gốc xuống cũng qua cùng số nút đen.
}`,
    },
    {
      id: 'mn-chuoi', t: 'rb', n: 'Bảng băm tạo chuỗi', d: 'Các khóa có cùng giá trị hàm băm nằm chung một danh sách liên kết.', r: L(82, 83), src: 'Theo Hình 8.11, code tự soạn, chỉ lưu khóa cho gọn.', cnt: 0, in: [arr('0, 5, 20, 1, 11, 7, 17, 3, 33, 9, 14, 54', { n: 'Chèn các khóa', min: 1, max: 12, rn: 9, lo: 0, uniq: 1 }), num('K', 'Rồi tìm khóa', 14, 0, 999)], cases: A(['Hình 8.11, tìm 14', '0, 5, 20, 1, 11, 7, 17, 3, 33, 9, 14, 54', { K: '14' }], ['Hình 8.11, tìm 21 (không có)', '0, 5, 20, 1, 11, 7, 17, 3, 33, 9, 14, 54', { K: '21' }], ['Dồn hết vào một slot', '5, 10, 15, 20', { K: '20' }]), view: { bars: 0, hide: ['a'] }, lg: { ok: 'Tìm thấy' },
      code: r`
struct Node {
    int key;
    Node *next;
};
const int m = 5;
Node *T[m];    // T[i] trỏ tới phần tử đầu của chuỗi thứ i

int h(int k) { return k % m; }    //-

void Insert(int k) {
    int i = h(k);    //! h({k}) = {k} mod {m} = **{i}**.
    Node *z = new Node;    //~
    z->key = k;    //~
    z->next = NULL;    //! Tạo phần tử mới chứa khóa **{k}**.
    if (T[i] == NULL) T[i] = z;    //! c:Slot {i} {?còn trống.|đã có khóa: **xung đột**, nối vào cuối chuỗi.} ;; s:Slot {i} trỏ tới {k}.
    else {
        Node *q = T[i];    //~
        while (q->next != NULL) q = q->next;    //~
        q->next = z;    //! Nối {k} vào sau {q->key}.
    }
}

Node *Search(int k) {
    int i = h(k);    //! Tìm {k}: h({k}) = **{i}**, chỉ cần xem chuỗi ở slot {i}.
    Node *q = T[i];    //~
    while (q != NULL) {    //! c:{?-|Hết chuỗi mà không gặp: **không có {k}**.}
        if (q->key == k) return q;    //! c:Khóa {q->key} {?bằng|khác} {k}. ;; s:**Tìm thấy {k}.** @seen(q) ;; e:-
        q = q->next;    //~
    }
    return NULL;    //! -
}

int main() {
    int a[] = {«A»};    //~
    for (int i = 0; i < «A#»; i++)    //~
        Insert(a[i]);
    printf(Search(«K») != NULL ? "Tim thay" : "NULL");    //~
    return 0;
}`,
    },
    {
      id: 'mn-diachimo', t: 'rb', n: 'Bảng băm địa chỉ mở', d: 'Slot đã có khóa thì dò sang slot khác. Ba cách dò cho ba dãy slot khác nhau.', r: L(83, 84), src: TT('Thuật toán 8.10 và 8.11', '. m = 11, chỉ lưu khóa cho gọn. Dò toàn phương lấy c₁ = 0, c₂ = 1, băm kép lấy h₂(k) = 1 + (k mod 10)'), cnt: 0,
      in: [sel('H', 'Cách dò', [['Tuyến tính', 'return (k % m + i) % m;'], ['Toàn phương', 'return (k % m + i * i) % m;'], ['Băm kép', 'return (k % m + i * (1 + k % 10)) % m;']]), arr('22, 1, 13, 11, 24, 33, 18, 42, 31', { n: 'Chèn các khóa', min: 1, max: 11, rn: 8, lo: 0, uniq: 1 }), num('K', 'Rồi tìm khóa', 33, 0, 999)], cases: [['Tuyến tính (bài tự luận)', { H: '0', A: '22, 1, 13, 11, 24, 33, 18, 42, 31', K: '33' }], ['Băm kép (bài tự luận)', { H: '2', A: '22, 1, 13, 11, 24, 33, 18, 42, 31', K: '33' }], ['Toàn phương', { H: '1', A: '22, 1, 13, 11, 24, 33, 18', K: '33' }], ['Tìm khóa không có', { H: '0', A: '22, 1, 13, 11', K: '44' }]],
      view: { bars: 0, empty: { T: -1 }, main: 'T', title: { T: 'Bảng T', a: 'Các khóa cần chèn' }, nohold: 1 }, lg: { ok: 'Tìm thấy' },
      code: r`
const int m = 11;
int T[m];    // −1 là slot trống

int h(int k, int i) {    //-
    «H»
}

bool Put(int k) {
    int i = 0;    //~
    while (i < m) {    //~
        int j = h(k, i);    //! Khóa {k}, lần dò i = {i}: slot **{j}**.
        if (T[j] == -1) {    //! c:Slot {j} {?còn trống.|đã có khóa {T[j]}, dò tiếp.}
            T[j] = k;    //! Đặt **{k}** vào slot {j}.
            return true;    //! -
        }
        i = i + 1;    //~
    }
    return false;    //! Đã dò {m} lần mà không gặp slot trống, không chèn được {k}.
}

int Get(int k) {
    int i = 0;    //~
    while (i < m) {    //~
        int j = h(k, i);    //! Tìm {k}, lần dò i = {i}: slot **{j}**.
        if (T[j] == k) return j;    //! c:Slot {j} {?chứa đúng {k}.|không chứa {k}, dò tiếp.} ;; s:**Tìm thấy** sau {i + 1} lần dò. @done(j) ;; e:-
        i = i + 1;    //~
    }
    return -1;    //! Dò đủ {m} lần mà không gặp: **không có {k}**. Mã giả này không dừng sớm khi gặp slot trống.
}

int main() {
    int a[] = {«A»}, n = «A#»;    //~
    for (int j = 0; j < m; j++) T[j] = -1;    //~
    for (int i = 0; i < n; i++) Put(a[i]);    //~
    printf("%d", Get(«K»));    //~
    return 0;
}`,
    },
  ];

  /* ===== Đồ thị ===== */
  const g1 = (n, P, E, x = {}) => ({ n, P, E: E.split(' ').map(s => { const [, a, b, w] = /^(\d+)-(\d+)(?::(\d+))?$/.exec(s); return [a - 1, b - 1, +(w || 1)]; }), ...x }), eds = (g, w) => g.E.map(e => `{${e[0] + 1}, ${e[1] + 1}${w ? ', ' + e[2] : ''}}`).join(', ');
  const G = {
    h91: g1('Hình 9.1, vô hướng', [[34, 100], [250, 34], [142, 166], [250, 166], [142, 34]], '1-3 1-5 2-4 2-5 3-4 3-5'),
    dt1: g1('Tám đỉnh, ba thành phần (bài tự luận)', [[34, 34], [142, 34], [34, 142], [142, 142], [240, 34], [330, 34], [330, 142], [240, 142]], '1-2 1-3 2-4 3-4 5-6 6-7'),
    h94: g1('Hình 9.4', [[150, 26], [34, 96], [80, 206], [266, 96], [220, 206]], '1-2:1 1-3:4 1-5:1 2-4:2 2-5:1 3-4:3 3-5:3 4-5:2', { wp: { '0-2': .3, '0-4': .3, '1-3': .3, '1-4': .25, '2-3': .78 } }),
    kd1: g1('Năm đỉnh (bài tự luận)', [[34, 116], [130, 34], [130, 198], [250, 34], [250, 198]], '1-2:4 1-3:8 2-3:3 2-4:5 3-4:2 4-5:6 3-5:7', { wp: { '2-3': .3 } }),
    h97: g1('Hình 9.7', [[34, 116], [120, 26], [270, 26], [120, 206], [270, 206]], '1-2:97 2-3:63 3-1:72 2-5:87 5-1:18 1-4:19 4-5:78', { dir: 1, wp: { '1-4': .7, '2-0': .3 } }),
    kd2: g1('Sáu đỉnh (bài tự luận, s a b c d t là 1 đến 6)', [[34, 116], [140, 26], [140, 206], [270, 26], [270, 206], [370, 116]], '1-2:7 1-3:2 3-2:3 3-4:8 3-5:5 2-4:1 5-4:2 4-6:4 5-6:7', { dir: 1, wp: { '2-3': .4 } }),
  };
  const KE = (g, w) => `const int n = ${g.P.length}, m = ${g.E.length};\nint E[m][${w ? 3 : 2}] = {${eds(g, w)}};`, gsel = (K, f) => sel('G', 'Đồ thị', K.map(k => [G[k].n, f(G[k])]));
  const ADJ = r`
struct Node {
    int id;
    Node *next;
};
Node *A[n + 1];    // A[v]: danh sách các đỉnh kề với v
int visited[n + 1];

void addNode(int u, int v) {    //-
    Node *p = new Node;
    p->id = v;
    p->next = A[u];    // thêm vào đầu danh sách
    A[u] = p;
}
`, KD = ['h91', 'dt1'], KK = ['h94', 'kd1'], KJ = ['h97', 'kd2'], gv = (K, f) => V => { const g = G[K[+V.G] || K[0]], x = f(g); return { bars: 0, nohold: 1, novar: ['n', 'm', 'k'], ...x, hide: ['E', ...(x.hide || [])], views: x.views.map(v => v.k === 'graph' ? { P: g.P, E: g.E, off: 1, base: 1, dir: g.dir, wp: g.wp, ...v } : { ...v, n: v.k === 'forest' ? g.P.length : v.n }) }; };
  const duyetG = (x, ham) => ({
    t: 'dt', cnt: 0, in: [gsel(KD, g => KE(g))], lg: { ok: 'Đã thăm', wr: '' }, ...x,
    view: gv(KD, () => ({ main: 'visited', lo: { A: 1, visited: 1 }, title: { visited: 'visited: đã thăm chưa', Q: 'Hàng đợi Q' }, lay: [['graph', ...(x.q ? ['Q'] : []), 'visited'], ['Node']], views: [{ k: 'graph', cur: 'u', to: 'v', vis: 'visited', ...x.gv }] })),
    code: (x.q ? '#include <queue>\n' : '') + '«G»' + ADJ + ham + r`
int main() {
    for (int k = 0; k < m; k++) {    //~
        addNode(E[k][0], E[k][1]);    //~
        addNode(E[k][1], E[k][0]);    //~
    }
    for (int u = 1; u <= n; u++) visited[u] = 0;    //! c:{?-|Đã dựng danh sách kề. Đỉnh thêm sau nằm ở đầu danh sách.} ;; s:-
    for (int u = 1; u <= n; u++)    //~
        if (visited[u] == 0)    //! c:Vòng ngoài, đỉnh {u}: {?chưa thăm, duyệt một thành phần liên thông mới từ đây.|đã thăm, bỏ qua.}
            ${x.goi}(u);
    return 0;
}`,
  });
  const graphs = [
    duyetG({ id: 'mn-dfs', n: 'Duyệt theo chiều sâu (DFS)', d: 'Tới đỉnh kề chưa thăm là đi sâu vào luôn, hết đường mới quay lại.', r: L(87, 90), src: TT('Mã nguồn 9.1'), goi: 'dfs' }, r`
void dfs(int u) {    //! f:-
    visited[u] = 1;    //~
    printf("%d ", u);    //! Thăm đỉnh **{u}** và đánh dấu.
    for (Node *p = A[u]; p != NULL; p = p->next) {    //~
        int v = p->id;    //~
        if (visited[v] == 0)    //! c:{v} kề {u}: {?chưa thăm, đi sâu vào.|đã thăm, bỏ qua.}
            dfs(v);
    }
}    //! e:Hết đỉnh kề của {u}, quay lại.
`),
    duyetG({ id: 'mn-bfs', n: 'Duyệt theo chiều rộng (BFS)', d: 'Dùng hàng đợi. Thăm hết các đỉnh kề rồi mới tới các đỉnh xa hơn.', r: L(90, 91), src: TT('Thuật toán 9.3 và 9.4'), goi: 'BFS', q: 1, gv: { cur: 'v', to: 'x' }, lg: { ok: 'Đã đánh dấu', wr: '' } }, r`
void BFS(int u) {    //! f:-
    queue<int> Q;    //~
    Q.push(u);    //~
    visited[u] = 1;    //! Cho đỉnh **{u}** vào hàng đợi và đánh dấu.
    while (!Q.empty()) {    //! c:{?-|Hàng đợi rỗng, xong thành phần này.}
        int v = Q.front();    //~
        Q.pop();    //~
        printf("%d ", v);    //! Lấy **{v}** ra khỏi đầu hàng đợi, xét các đỉnh kề.
        for (Node *p = A[v]; p != NULL; p = p->next) {    //~
            int x = p->id;    //~
            if (visited[x] == 0) {    //! c:{x} kề {v}: {?chưa đánh dấu.|đã đánh dấu, bỏ qua.}
                Q.push(x);    //~
                visited[x] = 1;    //! Cho **{x}** vào cuối hàng đợi và đánh dấu.
            }
        }
    }
}    //! e:-
`),
  ];

  /* ===== Kruskal, Dijkstra ===== */
  const TAP = noi => { const c = s => noi ? '    //! ' + s : ''; return r`
int FindSet(int v) {    ${noi ? '//! f:-' : '//-'}
    if (v != p[v])${c('c:{v} {?không phải gốc, cha là {p[v]}: tìm gốc của cha.|là gốc của cây.}')}
        p[v] = FindSet(p[v]);${c('Gắn thẳng **{v}** vào gốc {p[v]}.')}
    return p[v];${c('-')}
}

void Link(int x, int y) {    ${noi ? '//! f:-' : '//-'}
    if (r[x] > r[y]) p[y] = x;${c('c:So hạng: r[{x}] = {r[x]}, r[{y}] = {r[y]}. {?Cây {x} cao hơn, cho {y} làm con của {x}.|Cho {x} làm con của {y}.} ;; s:**p[{y}] = {x}**.')}
    else {
        p[x] = y;${c('**p[{x}] = {y}**.')}
        if (r[x] == r[y]) r[y]++;${c('c:- ;; s:Hai cây cao bằng nhau nên cây gộp cao thêm một: r[{y}] = **{r[y]}**.')}
    }
}${noi ? '    //! e:-' : ''}
`; };
  const QH = noi => { const c = s => noi ? '    //! ' + s : ''; return r`
void UpHeap(int i) {    ${noi ? '//! f:-' : '//-'}
    while (i > 0) {${noi ? '    //~' : ''}
        int cha = (i - 1) / 2;${noi ? '    //~' : ''}
        if (H[cha].d <= H[i].d) break;${c('c:Khóa {H[i].d} so với cha là {H[cha].d}: {?cha không lớn hơn, dừng.|nhỏ hơn cha, phải đổi chỗ.} ;; s:-')}
        swap(H[cha], H[i]);${noi ? '    //~' : ''}
        i = cha;${c('Đổi chỗ với cha: ({H[i].v}, {H[i].d}) lên vị trí {i}.')}
    }
}${noi ? '    //! e:-' : ''}
void DownHeap(int i) {    ${noi ? '//! f:-' : '//-'}
    while (2 * i + 1 < sz) {${c('c:{?-|Vị trí {i} không còn con, dừng.}')}
        int con = 2 * i + 1;${noi ? '    //~' : ''}
        if (con + 1 < sz && H[con + 1].d < H[con].d) con++;${noi ? '    //~' : ''}
        if (H[i].d <= H[con].d) break;${c('c:Khóa {H[i].d} so với con nhỏ hơn là {H[con].d}: {?không lớn hơn con, dừng.|lớn hơn con, phải đổi chỗ.} ;; s:-')}
        swap(H[i], H[con]);${noi ? '    //~' : ''}
        i = con;${c('Đổi chỗ với con: ({H[i].v}, {H[i].d}) xuống vị trí {i}.')}
    }
}${noi ? '    //! e:-' : ''}
`; };
  const MIN = 'struct Cap {\n    int v, d;    // định danh, khóa\n};\n', DJV = x => gv(KJ, g => ({ inf: 1e9, main: 'chot', lo: { d: 1, chot: 1 }, title: { d: 'd: độ dài tốt nhất đang biết', chot: 'Đã ra khỏi F', H: 'Hàng đợi ưu tiên pq' }, novar: ['INF', 'n', 'm', 'k', 'sz'], views: [{ k: 'graph', cur: 'u', to: 'v', w: 1, vis: 'chot' }, ...(x.views || [])], hide: ['Node', 'A', ...(x.hide || [])], lay: x.lay })), KEW = r`
struct Node {
    int id, w;       // đầu mút còn lại và trọng số của cung
    Node *next;
};
Node *A[n + 1];      // A[u]: các cung đi ra khỏi u
void addArc(int u, int v, int w) {    //-
    Node *p = new Node;
    p->id = v;
    p->w = w;
    p->next = A[u];
    A[u] = p;
}
`, DTU = [num('S', 'Từ s', 1, 1, 6), num('T', 'Đến t', 5, 1, 6)], DCH = (P, V) => { const n = G[KJ[+V.G] || KJ[0]].P.length; return +P.S > n || +P.T > n ? `Đồ thị này có các đỉnh từ 1 đến ${n}.` : ''; }, DCA = [['Hình 9.7, từ 1 đến 5', { G: '0', S: '1', T: '5' }], ['Bài tự luận, từ 1 đến 6', { G: '1', S: '1', T: '6' }], ['Hình 9.7, từ 4 đến 3', { G: '0', S: '4', T: '3' }]], DMAIN = r`
int main() {
    for (int k = 0; k < m; k++) addArc(E[k][0], E[k][1], E[k][2]);    //~
    printf("%d", Dijkstra(«S», «T»));
    return 0;
}`;
  const paths = [
    {
      id: 'mn-tap', t: 'kd', n: 'Tập không giao nhau: FindSet và Link', d: 'FindSet đi lên gốc và gắn thẳng các nút vào gốc. Link cho cây thấp hơn làm con của cây cao hơn.', r: L(93, 95), src: TT('Thuật toán 9.6 và 9.7 và Hình 9.6'), cnt: 0, in: [num('X', 'Phần tử x', 10, 1, 10), num('Y', 'Phần tử y', 9, 1, 10)], cases: [['Hình 9.6: 10 và 9', { X: '10', Y: '9' }], ['Đã cùng một tập: 8 và 4', { X: '8', Y: '4' }]], view: { bars: 0, lo: { p: 1, r: 1 }, title: { p: 'p: nút cha', r: 'r: hạng' }, views: [{ k: 'forest', p: 'p', r: 'r', n: 10, cur: ['v', 'x', 'y'] }], lay: [['forest'], ['p', 'r']] },
      code: r`
const int n = 10;
int p[n + 1] = {0, 1, 1, 5, 1, 5, 5, 1, 7, 6, 8};    // hai cây trong Hình 9.6
int r[n + 1] = {0, 3, 0, 0, 0, 2, 1, 2, 1, 0, 0};
` + TAP(1) + r`
int main() {
    int a = «X», b = «Y»;    //! Hai cây biểu diễn hai tập. Cần gộp tập chứa **{a}** với tập chứa **{b}**.
    int ra = FindSet(a);    //! FindSet({a}) = **{ra}**.
    int rb = FindSet(b);    //! FindSet({b}) = **{rb}**.
    if (ra != rb) Link(ra, rb);    //! c:{?Hai gốc khác nhau: hai tập khác nhau, gộp lại.|Cùng một gốc: đã chung một tập, không phải làm gì.}
    return 0;
}`,
    },
    {
      id: 'mn-kruskal', t: 'kd', n: 'Kruskal với Disjoint Set', d: 'Xét cạnh từ nhẹ tới nặng. Hai đầu khác gốc thì lấy, cùng gốc thì bỏ vì tạo chu trình.', r: L(91, 96), src: TT('Thuật toán 9.8'), cnt: 0, in: [gsel(KK, g => `const int n = ${g.P.length}, m = ${g.E.length};\nstruct Edge {\n    int u, v, w;\n};\nEdge L[m] = {${eds(g, 1)}};`)], lg: { ok: 'Cạnh đã chọn', wr: 'Vừa ghi, cạnh đã chọn' },
      view: gv(KK, g => ({ main: 'L', lo: { p: 1, r: 1 }, title: { L: 'Các cạnh L', p: 'p: nút cha', r: 'r: hạng' }, cols: { L: ['u', 'v', 'nặng'] }, hide: ['r'], views: [{ k: 'graph', w: 1, nd: 1, pair: X => { const i = X.num('i'), e = X.arr('L'); return i == null || !e || i >= e.n ? null : [X.at(e, i), X.st.H.get(e.id).vals[e.o + i * e.s + 1]]; } }, { k: 'forest', p: 'p', r: 'r', cur: ['ru', 'rv'], t: 'Rừng Disjoint Set' }], lay: [['graph'], ['forest', 'p'], ['L']] })),
      code: r`«G»
int p[n + 1], r[n + 1];
` + TAP(0) + r`
void SapXep() {    //-
    for (int i = 1; i < m; i++)
        for (int k = i; k > 0 && L[k].w < L[k - 1].w; k--) swap(L[k], L[k - 1]);
}

int main() {
    int dem = 0, tong = 0;    //~
    for (int v = 1; v <= n; v++) {    //~
        p[v] = v;    //~
        r[v] = 0;    //~
    }
    SapXep();    //! Mỗi đỉnh là một tập riêng. Xếp các cạnh theo trọng số không giảm.
    for (int i = 0; i < m; i++) {    //~
        int u = L[i].u, v = L[i].v;    //! Xét cạnh **{u}–{v}**, trọng số {L[i].w}.
        int ru = FindSet(u);    //~
        int rv = FindSet(v);    //~
        if (ru != rv) {    //! c:Gốc của {u} là {ru}, gốc của {v} là {rv}: {?khác nhau, **chọn** cạnh này.|giống nhau, thêm vào sẽ tạo chu trình nên **bỏ**.} @drop(u, ru == rv ? v : u)
            Link(ru, rv);    //~
            dem++;    //~
            tong += L[i].w;    //! Gộp hai tập. Đã chọn {dem} cạnh, tổng trọng số **{tong}**. @edge(u, v) @done(i)
            printf("%d-%d ", u, v);    //~
            if (dem == n - 1) break;    //! c:- ;; s:Đủ n − 1 = {dem} cạnh, dừng.
        }
    }
    printf("%d", tong);    //! Cây khung nhỏ nhất có tổng trọng số **{tong}**.
    return 0;
}`,
    },
    {
      id: 'mn-dijkstra', t: 'kd', n: 'Dijkstra', d: 'Mỗi lần lấy đỉnh có d nhỏ nhất ra khỏi F, rồi thử làm ngắn đường tới các đỉnh kề.', r: L(96, 98), src: TT('Thuật toán 9.9', '. F là các đỉnh có chot = 0'), cnt: 0, in: [gsel(KJ, g => KE(g, 1)), ...DTU], chk: DCH, cases: DCA, lg: { ok: 'Đã tìm xong đường ngắn nhất' }, view: DJV({ lay: [['graph'], ['d', 'chot']] }),
      code: r`
const int INF = 1000000000;
«G»` + KEW + r`
int d[n + 1];
int chot[n + 1];     // chot[v] = 1: v đã ra khỏi F

int Dijkstra(int s, int t) {    //! f:-
    for (int v = 1; v <= n; v++) d[v] = INF;    //~
    d[s] = 0;    //! Đi từ **{s}** đến **{t}**. d[{s}] = 0, các đỉnh khác là ∞.
    for (int k = 1; k <= n; k++) {    //~
        int u = 0;    //~
        for (int v = 1; v <= n; v++)    //~
            if (!chot[v] && (u == 0 || d[v] < d[u])) u = v;    //~
        if (u == t || d[u] == INF) break;    //! c:Trong F, đỉnh **{u}** có d nhỏ nhất, d[{u}] = {d[u] == INF ? "∞" : d[u]}. {?Dừng ở đây.|Đường ngắn nhất tới {u} đã tìm xong.} ;; s:-
        chot[u] = 1;    //! Lấy {u} ra khỏi F, xét các cung đi ra.
        for (Node *e = A[u]; e != NULL; e = e->next) {    //~
            int v = e->id, w = e->w;    //~
            if (d[v] > d[u] + w)    //! c:Cung {u} → {v}: d[{u}] + {w} = {d[u] + w}, {?ngắn hơn|không ngắn hơn} d[{v}] = {d[v] == INF ? "∞" : d[v]}.
                d[v] = d[u] + w;    //! Ghi **d[{v}] = {d[v]}**.
        }
    }
    return d[t];    //! {d[t] == INF ? "Không có đường đi tới đỉnh cần đến." : "Độ dài đường đi ngắn nhất là"} **{d[t] == INF ? "∞" : d[t]}**.
}
` + DMAIN,
    },
    {
      id: 'mn-minheap', t: 'kd', n: 'Hàng đợi ưu tiên bằng Min-Heap', d: 'push đặt vào cuối rồi đưa lên. deleteMin đổi gốc với phần tử cuối rồi đưa xuống.', r: L(98, 101), src: 'Theo mô tả ở trang 98, 99 và Hình 9.8 đến 9.10, code tự soạn.', cnt: 0,
      in: [sel('O', 'Thao tác', [['push(5, 6)', 'push(5, 6);'], ['deleteMin()', 'deleteMin();'], ['Sửa khóa: push(8, 1)', 'push(8, 1);']]), sel('G', 'Min-Heap ban đầu', [['Hình 9.9', '{1, 5}, {9, 7}, {3, 8}, {8, 10}, {7, 9}, {4, 10}, {2, 12}, {6, 11}'], ['Hình 9.8', '{5, 2}, {1, 5}, {3, 8}, {9, 7}, {7, 9}, {4, 10}, {2, 12}, {8, 10}, {6, 11}']])], chk: (P, V) => { P.N = V.G === '1' ? 9 : 8; return V.O === '0' && V.G === '1' ? 'Hình 9.8 đã có định danh 5. Chọn Hình 9.9 để thử push(5, 6).' : ''; },
      cases: [['push(5, 6), Hình 9.9', { O: '0', G: '0' }], ['deleteMin(), Hình 9.10', { O: '1', G: '1' }], ['Sửa khóa của 8, Hình 9.9', { O: '2', G: '0' }]], view: { bars: 0, hide: ['H'], views: [{ k: 'heap', a: 'H', n: 'sz', r: 'i', t: 'Min-Heap, mỗi nút ghi: định danh, khóa' }] },
      code: MIN + r`Cap H[20] = {«G»};
int sz = «N»;
` + QH(1) + r`
void push(int v, int d) {    //! f:-
    for (int i = 0; i < sz; i++)    //~
        if (H[i].v == v) {    //! c:-
            int cu = H[i].d;    //~
            H[i].d = d;    //! Định danh {v} đã có sẵn ở vị trí {i}: chỉ đổi khóa {cu} thành **{d}**.
            if (d < cu) UpHeap(i);    //~
            else DownHeap(i);    //~
            return;    //! -
        }
    H[sz].v = v;    //~
    H[sz].d = d;    //~
    sz++;    //! Đặt **({v}, {d})** vào cuối, vị trí {sz - 1}.
    UpHeap(sz - 1);    //~
}    //! e:Xong: gốc vẫn có khóa nhỏ nhất.

int deleteMin() {    //! f:-
    int v = H[0].v;    //! Phần tử có khóa nhỏ nhất ở gốc: **({H[0].v}, {H[0].d})**.
    swap(H[0], H[sz - 1]);    //! Đổi chỗ gốc với phần tử cuối.
    sz--;    //! Bỏ phần tử cuối ra. Giờ đưa ({H[0].v}, {H[0].d}) ở gốc xuống đúng chỗ.
    DownHeap(0);    //~
    return v;    //! Trả về **{v}**. Gốc mới là ({H[0].v}, {H[0].d}).
}

int main() {
    «O»    //~
    return 0;
}`,
    },
    {
      id: 'mn-dijkstrapq', t: 'kd', n: 'Dijkstra dùng hàng đợi ưu tiên', d: 'Không phải quét tìm đỉnh nhỏ nhất nữa: lấy thẳng ở gốc của Min-Heap.', r: L(102), src: TT('Thuật toán 9.10', '. Các hàm của Min-Heap xem ở bài trước'), cnt: 0, in: [gsel(KJ, g => KE(g, 1)), ...DTU], chk: DCH, cases: DCA, lg: { ok: 'Đã lấy ra khỏi pq' }, view: DJV({ views: [{ k: 'heap', a: 'H', n: 'sz', t: 'Hàng đợi ưu tiên pq: đỉnh, khóa d' }], hide: ['H'], lay: [['graph'], ['d', 'heap']] }),
      code: r`
const int INF = 1000000000;
«G»` + KEW + MIN + r`Cap H[n];
int sz = 0;
` + QH(0) + r`void push(int v, int d) {    //-
    for (int i = 0; i < sz; i++)
        if (H[i].v == v) {
            H[i].d = d;
            UpHeap(i);
            return;
        }
    H[sz].v = v;
    H[sz].d = d;
    sz++;
    UpHeap(sz - 1);
}
int deleteMin() {    //-
    int v = H[0].v;
    sz--;
    H[0] = H[sz];
    DownHeap(0);
    return v;
}
int d[n + 1];

int Dijkstra(int s, int t) {    //! f:-
    for (int v = 1; v <= n; v++) d[v] = INF;    //~
    d[s] = 0;    //~
    push(s, 0);    //! Đi từ **{s}** đến **{t}**. Đưa ({s}, 0) vào hàng đợi ưu tiên.
    while (sz > 0) {    //! c:{?-|Hàng đợi ưu tiên rỗng, xong.}
        int u = deleteMin();    //! Lấy đỉnh **{u}** ra, d[{u}] = {d[u]} là nhỏ nhất. Xét các cung đi ra khỏi {u}. @done(u)
        for (Node *e = A[u]; e != NULL; e = e->next) {    //~
            int v = e->id, w = e->w;    //~
            if (d[v] > d[u] + w) {    //! c:Cung {u} → {v}: d[{u}] + {w} = {d[u] + w}, {?ngắn hơn|không ngắn hơn} d[{v}] = {d[v] == INF ? "∞" : d[v]}.
                d[v] = d[u] + w;    //~
                push(v, d[v]);    //! Ghi **d[{v}] = {d[v]}** và đưa ({v}, {d[v]}) vào pq.
            }
        }
    }
    return d[t];    //! {d[t] == INF ? "Không có đường đi tới đỉnh cần đến." : "Độ dài đường đi ngắn nhất là"} **{d[t] == INF ? "∞" : d[t]}**.
}
` + DMAIN,
    },
  ];

  /* Thêm phần đầu tệp để code chép ra chạy được ngay bằng trình dịch thật. */
  const plain = c => { const s = c.replace(/^\n/, ''), io = /\bcout\b/.test(s), pf = /\bprintf\b/.test(s), inc = [], own = [...s.matchAll(/^#include.*$/gm)].map(m => m[0]); if (io || !pf) inc.push('#include <iostream>'); if (pf) inc.push('#include <cstdio>'); if (/\bfree\(/.test(s)) inc.push('#include <cstdlib>'); if (/\bswap\(/.test(s)) inc.push('#include <utility>'); inc.push(...own); return `${inc.join('\n')}\nusing namespace std;\n\n${s.replace(/^#include.*\n/gm, '').replace(/^\n+/, '')}`; };
  STUDY.c.MNCTDL.simr = 'Bài giảng';
  STUDY.c.MNCTDL.sims = [...dem, ...recs, ...lui, ...tham, ...quyhoach, ...lists, ...stacks, ...trees, ...sorts, ...finds, ...rbs, ...graphs, ...paths].map(x => ({ ...x, code: plain(x.code) }));
}
