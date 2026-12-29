/* ET2101E Cấu trúc dữ liệu và giải thuật: 13 bài học của tab Lộ trình và thẻ của tab Cần nhớ, giao diện ở js/lesson.js.
   Soạn từ slide môn học S02 đến S09. r là chỗ xem lại trong slide [[mã tệp, từ trang, đến trang]].
   "Ví dụ slide" lấy đề từ slide, "Ví dụ đề thi" lấy từ đề cũ đã có trong app, lời giải do app soạn. "Ví dụ tự soạn" là app soạn cả đề lẫn lời giải.
   Mỗi bài: hook, p các phần {h, m (markdown), f (mã hình trong et2101e-hinh.js), r, x: 1 nếu là phần học thêm}.
   Trong m và thẻ: ´mã´ là chữ kiểu mã, ~~~ mở và đóng khối mã. */
{
  const r = (s, ...v) => String.raw(s, ...v).replace(/´/g, '`');

  STUDY.lessons('ET2101E', {
    cx: { hook: 'Cùng một việc có nhiều cách làm. Độ phức tạp cho biết cách nào chịu nổi khi dữ liệu lớn lên.', p: [
      { h: 'O lớn đo cái gì', f: 'dscx', r: [['S02', 3, 8], ['S02', 15, 17]], m: r`Ta không đo giây, vì mỗi máy một khác. Ta **đếm số phép tính** theo kích thước dữ liệu n.

$f(n)=O(g(n))$ nghĩa là có hằng số $C>0$ và $n_0$ sao cho $f(n)\le C\,g(n)$ với mọi $n\ge n_0$. Nói gọn: khi n đủ lớn, f không vượt quá g nhân một hằng số.

Thứ tự từ nhanh tới chậm, nên thuộc lòng:

$$O(1)<O(\log n)<O(n)<O(n\log n)<O(n^2)<O(n^3)<O(2^n)$$

Mỗi thuật toán có ba trường hợp: **tốt nhất**, **trung bình** và **xấu nhất**. Không nói gì thêm thì thường hiểu là xấu nhất.` },
      { h: 'Rút gọn một biểu thức', r: [['S02', 8, 8], ['S02', 19, 19]], m: r`Chỉ hai việc: **giữ số hạng tăng nhanh nhất**, rồi **bỏ hằng số nhân**.

- $7n-2$ là $O(n)$.
- $20n^3+10n\log n+5$ là $O(n^3)$.
- $2000\log n+7n\log n+5$ là $O(n\log n)$. Số 2000 to nhưng không đổi được kết quả.

Cơ số của logarit cũng bỏ được, vì $\log_2 n$ và $\log_3 n$ chỉ hơn kém nhau một hằng số.` },
      { h: 'Đọc độ phức tạp của vòng lặp', f: 'dsloop', r: [['S02', 9, 10]], m: r`Nhìn biến đếm đổi thế nào:

| Biến đổi mỗi vòng | Số vòng | Độ phức tạp |
|---|---|---|
| ´i++´ hoặc ´i += 2´ | tỉ lệ với n | O(n) |
| ´i *= 2´ hoặc ´i /= 2´ | cỡ log₂n | O(log n) |

Vòng lặp **lồng nhau** thì nhân số vòng:

~~~
for (i = 1; i <= n; i++)        // n vòng
  for (j = 1; j <= n; j *= 2)   // log n vòng
    sum++;                      // O(n log n)
~~~

Vòng trong chạy tới ´j <= i´ thì tổng số lần là $1+2+\dots+n=\frac{n(n+1)}{2}$, vẫn là **O(n²)**.` },
      { h: 'Quy tắc cộng và quy tắc nhân', r: [['S02', 20, 21]], m: r`- Hai đoạn chạy **nối tiếp**: lấy cái lớn hơn. O(n²) rồi tới O(n log n) thì cả hai là O(n²).
- Đoạn này **nằm trong** đoạn kia: nhân. Lặp n lần, mỗi lần O(log n) thì được O(n log n).

**Ví dụ tự soạn.** Đoạn mã sau có độ phức tạp bao nhiêu?

~~~
for (i = 0; i < n; i++) a[i] = 0;      // O(n)
for (i = 0; i < n; i++)
  for (j = n; j > 0; j /= 2) s += j;   // O(n log n)
~~~

Hai khối nối tiếp nên lấy max: **O(n log n)**.` },
      { h: 'Tìm tuần tự: ba trường hợp', r: [['S02', 13, 13]], m: r`Tìm một giá trị trong mảng n phần tử bằng cách xem lần lượt:

- Tốt nhất: thấy ngay ở đầu, 1 lần so sánh, O(1).
- Xấu nhất: ở cuối hoặc không có, n lần, O(n).
- Trung bình, khi mỗi vị trí có xác suất như nhau: $\frac{1+2+\dots+n}{n}=\frac{n+1}{2}$ lần, vẫn là O(n).` },
    ] },

    arr: { hook: 'Mảng là một dãy ô nhớ liền nhau. Biết ô đầu là tính ra ngay mọi ô khác, nên lấy phần tử rất nhanh.', p: [
      { h: 'Địa chỉ trong mảng 1 chiều', r: [['S03', 3, 6], ['S03', 13, 16]], m: r`Các phần tử cùng kiểu, mỗi phần tử chiếm $c$ byte, nằm sát nhau từ địa chỉ $A_0$.

- Đánh số từ **1** (slide lý thuyết): $\mathrm{Loc}(a_i)=A_0+c(i-1)$
- Đánh số từ **0** (C, C++): $\mathrm{Loc}(a[i])=A_0+c\,i$

Chỉ một phép nhân và một phép cộng, nên truy cập phần tử bất kỳ là **O(1)**.

**Ví dụ tự soạn.** ´int a[10]´ đặt tại 2000, mỗi ´int´ 4 byte. Địa chỉ của ´a[7]´ là $2000+4\cdot7=2028$.` },
      { h: 'Mảng 2 chiều trải thành một dãy', f: 'dsaddr', r: [['S03', 7, 11]], m: r`Bộ nhớ chỉ có một chiều, nên mảng M hàng, N cột phải trải ra. Với chỉ số từ 1:

- **Theo hàng**: $z=N(i-1)+j$. Phải đi qua $i-1$ hàng đầy đủ, mỗi hàng N phần tử.
- **Theo cột**: $z=M(j-1)+i$.

Tính ngược khi xếp theo hàng: $i=(z-1)\ \mathrm{DIV}\ N+1$ và $j=(z-1)\ \mathrm{MOD}\ N+1$.` },
      { h: 'Trong C: đếm từ 0, xếp theo hàng', r: [['S03', 17, 21]], m: r`Với ´a[M][N]´ thì

$$\mathrm{Loc}(a[i][j])=A_0+c\,(i\cdot N+j)$$

**Ví dụ tự soạn.** ´int a[4][5]´ đặt tại 2000. Địa chỉ của ´a[2][3]´:

$2000+4\,(2\cdot5+3)=2000+52=\mathbf{2052}$

Hay sai: nhân với số **hàng** M thay vì số **cột** N. Công thức theo hàng không cần biết M, vì vậy hàm C nhận mảng 2 chiều chỉ bắt buộc khai báo số cột.` },
      { h: 'Chèn và xóa: điểm yếu của mảng', f: 'dsins', r: [['S03', 22, 24]], m: r`Muốn chèn vào giữa thì mọi phần tử đứng sau phải dịch sang phải. Muốn xóa thì chúng dịch sang trái. Trường hợp xấu nhất dịch cả n phần tử: **O(n)**.

~~~
for (k = n - 1; k >= pos; k--)   // dịch từ cuối về
  a[k + 1] = a[k];
a[pos] = x;
n++;
~~~

Mảng còn một nhược điểm: kích thước cố định. Khai báo dư thì phí bộ nhớ, thiếu thì tràn. Danh sách liên kết sinh ra để sửa hai điểm này.` },
    ] },

    sq: { hook: 'Chồng đĩa và hàng người mua vé. Hai cấu trúc này chỉ khác nhau ở chỗ lấy ai ra trước.', p: [
      { h: 'Ngăn xếp: vào sau ra trước', f: 'dsstk', r: [['S03', 33, 36], ['S03', 38, 43]], m: r`Ngăn xếp (stack) chỉ cho làm việc ở **đỉnh**: LIFO, last in first out.

- ´push(x)´: đặt x lên đỉnh.
- ´pop()´: lấy phần tử ở đỉnh ra.
- ´peek()´: xem đỉnh, không lấy ra.

Cài bằng mảng ´info[MAX]´ với ´n´ là số phần tử: đỉnh là ´info[n - 1]´, **rỗng** khi ´n == 0´, **đầy** khi ´n == MAX´. Mọi thao tác đều O(1).` },
      { h: 'Tính biểu thức hậu tố', f: 'dspost', r: [['S03', 34, 36]], m: r`Hậu tố viết phép toán **sau** hai số, nên không cần ngoặc: $(8-4)\times3+5$ thành ´8 4 - 3 * 5 +´.

Đọc từ trái sang phải: gặp số thì push, gặp phép toán thì pop hai số, tính, push kết quả. Số lấy ra **sau** đứng **trước** phép toán. Nhầm thứ tự này thì sai ở phép trừ và phép chia.` },
      { h: 'Hàng đợi: vào trước ra trước', r: [['S03', 37, 37], ['S04', 28, 32]], m: r`Hàng đợi (queue) thêm ở **cuối** (rear), lấy ở **đầu** (front): FIFO, first in first out.

Nếu cài bằng mảng thường, mỗi lần lấy ra thì ´front´ tiến lên và ô phía trước bỏ phí. Sau vài lần sẽ báo đầy dù mảng còn trống. Cách sửa là coi mảng như một **vòng tròn**.` },
      { h: 'Hàng đợi vòng', f: 'dsring', r: [['S03', 37, 37]], m: r`Chạy tới cuối mảng thì quay về ô 0, nhờ phép mod:

- Thêm: ´rear = (rear + 1) % MAX´ rồi ghi vào ´a[rear]´.
- Lấy: đọc ´a[front]´ rồi ´front = (front + 1) % MAX´.
- Đầy: ´(rear + 1) % MAX == front´, với cách cài dùng một giá trị riêng như −1 để báo rỗng.
- Số phần tử đang có: ´(rear - front + MAX) % MAX + 1´.

**Ví dụ tự soạn.** MAX = 8, front = 6, rear = 2. Số phần tử là $(2-6+8)\ \mathrm{mod}\ 8+1=5$, nằm ở các ô 6, 7, 0, 1, 2.` },
      { h: 'Ngăn xếp và hàng đợi bằng danh sách liên kết', r: [['S04', 25, 32]], m: r`- Ngăn xếp: đầu danh sách chính là đỉnh. Push là chèn đầu, pop là xóa đầu.
- Hàng đợi: giữ hai con trỏ F (đầu) và R (cuối). Thêm vào sau R, lấy ở F.

Tất cả đều O(1) và không lo đầy.

**Lưu ý khi đọc slide.** Trang 26 và 31 viết ´new PNode´, đúng ra phải là ´new Node´, vì PNode là kiểu con trỏ. Khi lấy phần tử cuối cùng khỏi hàng đợi, nhớ gán cả ´R = NULL´.` },
    ] },

    ll: { hook: 'Mỗi nút giữ dữ liệu và địa chỉ của nút kế tiếp. Muốn chèn hay xóa chỉ cần đổi vài mũi tên.', p: [
      { h: 'Nút và con trỏ', r: [['S04', 3, 7]], m: r`~~~
struct Node { int info; Node* next; };
typedef Node* PNode;
PNode H;     // trỏ vào nút đầu, H == NULL là rỗng
~~~

Các nút nằm rải rác trong bộ nhớ. Muốn tới nút thứ k phải đi từ đầu qua từng nút, nên truy cập là **O(n)**, không nhảy thẳng như mảng.

Duyệt cả danh sách:

~~~
for (PNode P = H; P != NULL; P = P->next)
  cout << P->info;
~~~` },
      { h: 'Chèn sau một nút', f: 'dsllins', r: [['S04', 12, 13]], m: r`Quy tắc: **nối đuôi trước, nối đầu sau**.

~~~
Q = new Node;  Q->info = K;
Q->next = P->next;   // 1
P->next = Q;         // 2
~~~

Đổi chỗ dòng 1 và 2 thì ´Q->next´ trỏ vào chính nó, phần đuôi bị mất.` },
      { h: 'Chèn đầu và chèn cuối', r: [['S04', 9, 15]], m: r`Chèn **đầu** là O(1): ´Q->next = H; H = Q;´

Chèn **cuối** phải đi tới nút cuối, O(n), trừ khi giữ sẵn con trỏ cuối.

**Hay thi:** đọc lần lượt 1, 2, 3, 4 rồi luôn chèn đầu thì in ra **4 3 2 1**, tức là bị đảo ngược. Luôn chèn cuối thì giữ nguyên thứ tự.

Chèn **trước** nút P mà không biết nút đứng trước: tạo nút mới sau P, chép dữ liệu của P sang đó, rồi ghi dữ liệu mới vào P.` },
      { h: 'Xóa một nút', f: 'dslldel', r: [['S04', 16, 17]], m: r`Muốn bỏ P phải cho nút đứng trước nó nối qua đầu P. Danh sách đơn không biết nút trước nên phải đi tìm từ H. P là nút đầu thì khác: ´H = H->next´.

Luôn ´delete P´ sau khi đã nối lại, đừng làm trước.` },
      { h: 'Đảo ngược danh sách', f: 'dsrev', r: [['S04', 18, 18]], m: r`Đề hay cho đoạn mã ba con trỏ và hỏi kết quả:

~~~
prev = NULL; cur = H;
while (cur != NULL) {
  next = cur->next;    // nhớ nút sau
  cur->next = prev;    // đổi chiều
  prev = cur;
  cur = next;
}
H = prev;
~~~

Mẹo đọc mã con trỏ: vẽ các ô ra giấy và sửa mũi tên sau từng dòng.` },
      { h: 'Danh sách vòng, danh sách kép, so với mảng', r: [['S04', 8, 8], ['S04', 19, 22], ['S04', 33, 34]], m: r`- **Vòng**: nút cuối trỏ về nút đầu, không có NULL.
- **Kép**: mỗi nút có hai con trỏ, tới nút trước và nút sau. Đi được hai chiều và xóa nút đang trỏ tới chỉ O(1), đổi lại tốn thêm bộ nhớ.

| | Mảng | Danh sách liên kết |
|---|---|---|
| Lấy phần tử thứ k | O(1) | O(n) |
| Chèn, xóa khi đã có vị trí | O(n) vì phải dịch | O(1) |
| Kích thước | cố định | tăng giảm tùy ý |
| Bộ nhớ thêm | không | mỗi nút thêm con trỏ |` },
    ] },

    rec: { hook: 'Hàm tự gọi chính nó với bài toán nhỏ hơn. Quan trọng nhất là biết lúc nào dừng.', p: [
      { h: 'Hai phần của một định nghĩa đệ quy', r: [['S05', 4, 7], ['S05', 11, 14]], m: r`- **Trường hợp cơ sở**: đủ nhỏ để trả lời ngay.
- **Bước đệ quy**: đưa về bài toán cùng loại nhưng nhỏ hơn.

~~~
int Fact(int n) {
  if (n <= 1) return 1;       // cơ sở
  return n * Fact(n - 1);     // đệ quy
}
~~~

Thiếu trường hợp cơ sở, hoặc bước đệ quy không tiến về cơ sở, thì hàm gọi mãi tới khi tràn ngăn xếp.` },
      { h: 'Máy chạy đệ quy thế nào', f: 'dsfact', r: [['S05', 16, 19]], m: r`Mỗi lần gọi, máy cất biến cục bộ và chỗ quay về vào **ngăn xếp**. Lời gọi sau cùng xong trước, đúng kiểu vào sau ra trước.

Khi làm bài "hàm trả về bao nhiêu", viết xuống lần lượt các lời gọi, tới cơ sở thì thay ngược lên.

**Ví dụ tự soạn.** ´f(n) = 0´ nếu ´n == 0´, ngược lại ´f(n) = n % 10 + f(n / 10)´. Tính ´f(253)´:

f(253) = 3 + f(25) = 3 + 5 + f(2) = 3 + 5 + 2 + f(0) = **10**. Hàm này cộng các chữ số.` },
      { h: 'Đệ quy có thể rất chậm', f: 'dsfib', r: [['S05', 7, 7], ['S05', 20, 22]], m: r`Fibonacci viết đệ quy tính đi tính lại cùng một giá trị. Tính F(6) đã cần **15 lời gọi**, trong đó F(3) bị tính 3 lần. Số lời gọi tăng theo hàm mũ.

- **Ưu**: ngắn, sát với định nghĩa, hợp với cây và chia để trị.
- **Nhược**: tốn ngăn xếp, có thể tính lặp.

Khử đệ quy: thay bằng vòng lặp, hoặc tự quản lý một ngăn xếp.` },
      { h: 'Chia để trị và Tháp Hà Nội', f: 'dshanoi', r: [['S05', 9, 9], ['S05', 23, 27]], m: r`Chuyển n đĩa từ A sang B, dùng C làm trung gian:

1. Chuyển n − 1 đĩa trên từ A sang C.
2. Chuyển đĩa to nhất từ A sang B.
3. Chuyển n − 1 đĩa từ C sang B.

Số bước $T(n)=2T(n-1)+1$ với $T(1)=1$, giải ra $T(n)=2^n-1$. Ba đĩa mất 7 bước, mười đĩa mất 1023 bước.` },
      { h: 'Quay lui', f: 'dsqueen', r: [['S05', 29, 36]], m: r`Quay lui (backtracking) xây lời giải từng bước. Mỗi bước thử lần lượt các lựa chọn:

~~~
void Try(int i) {
  for (mỗi lựa chọn j)
    if (chấp nhận được j) {
      ghi nhận j;
      if (i là bước cuối) in kết quả;
      else Try(i + 1);
      bỏ ghi nhận j;            // quay lui
    }
}
~~~

Với bài xếp hậu, hai quân ở (i₁, j₁) và (i₂, j₂) chiếu nhau khi cùng cột, hoặc cùng đường chéo: $|i_1-i_2|=|j_1-j_2|$.` },
    ] },

    tree: { hook: 'Cây dùng để tả dữ liệu có cấp trên cấp dưới. Phần chắc chắn có trong đề là các cách duyệt cây.', p: [
      { h: 'Các từ phải biết', r: [['S06', 4, 20]], m: r`- **Gốc** (root): nút không có cha. **Lá** (leaf): nút không có con. Nút còn lại là **nút trong**.
- **Bậc của nút**: số con của nó. **Bậc của cây**: bậc lớn nhất trong các nút.
- **Mức** của nút: khoảng cách từ gốc.
- Cây có n nút thì có đúng **n − 1** cạnh.

**Cẩn thận với chiều cao.** Slide dùng hai cách đếm: trang 17 lấy đường dài nhất cộng 1 (đếm số nút), trang 31 đến 33 coi gốc ở mức 0 (đếm số cạnh). Khi làm bài hãy đọc đề quy ước thế nào, và ghi rõ mình đang đếm kiểu nào.` },
      { h: 'Cây nhị phân', r: [['S06', 27, 34]], m: r`Mỗi nút có nhiều nhất hai con, phân biệt trái và phải. Tính với gốc ở mức 0:

- Mức i có tối đa $2^i$ nút.
- Cây cao h có tối đa $2^{h+1}-1$ nút. Đạt mức này là cây **đầy đủ**.
- Cây **hoàn chỉnh**: chỉ thiếu ở mức cuối, và các nút mức cuối dồn hết về bên trái.
- Cây **suy biến**: mỗi nút chỉ có một con, chẳng khác gì danh sách.

Cây hoàn chỉnh cất được trong mảng. Đánh số từ 1: con của nút i là $2i$ và $2i+1$, cha là $i\ \mathrm{DIV}\ 2$. Đánh số từ 0 thì con là $2i+1$ và $2i+2$.` },
      { h: 'Bốn cách duyệt cây', f: 'dstrav', r: [['S06', 37, 49]], m: r`Tên gọi cho biết **gốc** được thăm lúc nào:

- **Trước** (preorder): gốc, trái, phải.
- **Giữa** (inorder): trái, gốc, phải.
- **Sau** (postorder): trái, phải, gốc.
- **Theo mức** (level order): dùng **hàng đợi**. Lấy một nút ra, thăm, rồi cho hai con vào.

~~~
void PreOrder(PNode T) {
  if (T == NULL) return;
  cout << T->info;
  PreOrder(T->left);
  PreOrder(T->right);
}
~~~

Đổi chỗ dòng in là thành duyệt giữa hoặc duyệt sau. Cả bốn cách đều O(n).` },
      { h: 'Cây biểu thức', f: 'dsexp', r: [['S06', 73, 74]], m: r`Phép toán làm **sau cùng** nằm ở gốc. Lá là số hoặc biến.

- Duyệt trước cho dạng **tiền tố**.
- Duyệt sau cho dạng **hậu tố**.
- Duyệt giữa cho dạng thường, nhớ thêm ngoặc.` },
      { h: 'Cây tổng quát thành cây nhị phân', f: 'dsgen', r: [['S06', 62, 71]], m: r`Với mỗi nút: **con cả** (con trái nhất) thành con trái, **em kế** thành con phải. Gốc không có em nên gốc của cây nhị phân luôn không có con phải.

Lý do nên đổi: cây có N nút, mỗi nút dành sẵn d con trỏ thì có $N(d-1)+1$ con trỏ bỏ trống. Cây nhị phân chỉ còn $N+1$ con trỏ trống.` },
      { h: 'Dựng lại cây từ hai dãy duyệt', x: 1, r: [['S06', 37, 41]], m: r`**Ví dụ tự soạn.** Duyệt trước: A B D E C F. Duyệt giữa: D B E A C F. Tìm dãy duyệt sau.

1. Phần tử đầu của duyệt trước là gốc: **A**.
2. Trong duyệt giữa, bên trái A là {D, B, E}, bên phải là {C, F}.
3. Làm lại với từng nửa. Nửa trái có gốc B, con D và E. Nửa phải có gốc C, và F đứng sau C trong duyệt giữa nên là con **phải**.

Duyệt sau: **D E B F C A**. Bắt buộc phải có duyệt giữa. Chỉ có trước và sau thì chưa chắc dựng được đúng một cây.` },
    ] },

    bst: { hook: 'Nhỏ hơn rẽ trái, lớn hơn rẽ phải. Mỗi bước bỏ đi cả một nhánh nên tìm rất nhanh, miễn là cây không bị lệch.', p: [
      { h: 'Cây tìm kiếm là gì, dựng thế nào', f: 'dsbst', r: [['S06', 50, 55], ['S09', 10, 13]], m: r`Với **mọi** nút: tất cả khóa bên trái nhỏ hơn nó, tất cả khóa bên phải lớn hơn nó. Phải đúng với cả nhánh, không chỉ với hai con trực tiếp.

Tìm và chèn đều đi từ gốc: nhỏ hơn sang trái, lớn hơn sang phải. Chèn thì nút mới luôn thành **lá**.

**Duyệt giữa** cây tìm kiếm luôn ra dãy tăng dần. Dùng điều này để tự kiểm tra bài làm.` },
      { h: 'Xóa một nút', f: 'dsdel', r: [['S06', 56, 61], ['S09', 15, 20]], m: r`1. **Nút lá**: bỏ luôn.
2. **Một con**: nối con đó lên cha.
3. **Hai con**: thay bằng nút **lớn nhất của cây con trái** hoặc **nhỏ nhất của cây con phải**, rồi xóa nút vừa lấy (nút này chỉ có nhiều nhất một con).

Hai cách thay ở trường hợp 3 cho hai cây khác nhau, đều đúng. Đề nói cách nào thì theo cách đó.

**Lưu ý khi đọc slide.** S06 trang 60 có ´if (P->RP = NULL)´, đúng ra phải là ´==´.` },
      { h: 'Nhanh hay chậm tùy chiều cao', r: [['S09', 14, 14]], m: r`Tìm, chèn, xóa đều tốn O(h), h là chiều cao.

- Cây cân bằng: h cỡ log₂n, tức **O(log n)**.
- Chèn dãy đã sắp sẵn 1, 2, 3, 4…: cây suy biến thành một đường thẳng, **O(n)**.

Cây AVL giữ cho cây không bao giờ bị như trường hợp hai.` },
      { h: 'Cây AVL và bốn kiểu quay', f: 'dsavl', r: [['S09', 21, 21]], m: r`AVL là cây tìm kiếm mà ở mọi nút, chiều cao hai bên **lệch nhau nhiều nhất 1**.

Chèn như cây tìm kiếm, rồi đi ngược từ nút mới lên, tìm **nút đầu tiên** bị lệch 2. Xem hai bước đi từ nút đó về phía nút mới:

| Hai bước đi | Cách sửa |
|---|---|
| trái, trái | quay phải một lần |
| phải, phải | quay trái một lần |
| trái, phải | quay trái ở con, rồi quay phải |
| phải, trái | quay phải ở con, rồi quay trái |

Mẹo: lấy ba nút trên đường đi, nút có giá trị **ở giữa** lên làm gốc, nhỏ bên trái, lớn bên phải. Các nhánh còn lại gắn vào chỗ hợp lệ theo thứ tự lớn nhỏ.` },
    ] },

    sort1: { hook: 'Ba thuật toán dễ nhất. Đề hay hỏi mảng trông thế nào sau k lượt, nên cần nhớ mỗi lượt làm gì.', p: [
      { h: 'Xem cả ba chạy trên một dãy', f: 'dssort', r: [['S07', 4, 25]], m: r`Kéo để so ba cách trên cùng dãy 3, 2, 4, 5, 1, 7, 6.

- **Chọn**: tìm số nhỏ nhất của phần còn lại, đổi về đầu.
- **Nổi bọt**: đổi các cặp kề nhau ngược thứ tự, số nhỏ nổi dần lên đầu.
- **Chèn**: lấy số tiếp theo, chèn vào phần đã sắp phía trước.` },
      { h: 'Sắp xếp chọn (selection sort)', r: [['S07', 10, 14]], m: r`~~~
for (i = 0; i < n - 1; i++) {
  m = i;
  for (j = i + 1; j < n; j++)
    if (a[j] < a[m]) m = j;
  swap(a[i], a[m]);
}
~~~

Luôn so sánh $\frac{n(n-1)}{2}$ lần, dù dãy đã sắp hay chưa. Bù lại chỉ đổi chỗ nhiều nhất **n − 1** lần. Sau k lượt, k số nhỏ nhất đã nằm đúng chỗ.` },
      { h: 'Sắp xếp nổi bọt (bubble sort)', r: [['S07', 15, 20]], m: r`~~~
for (i = 0; i < n - 1; i++) {
  doi = false;
  for (j = n - 1; j > i; j--)
    if (a[j] < a[j - 1]) { swap(a[j], a[j - 1]); doi = true; }
  if (!doi) break;         // dừng sớm
}
~~~

Slide đi **từ cuối lên**, nên sau mỗi lượt số nhỏ nhất về đầu. Nhiều đề đi từ đầu xuống, khi đó số **lớn nhất** về cuối. Đọc kỹ vòng lặp trước khi trả lời.

Có dừng sớm thì dãy đã sắp sẵn chỉ tốn n − 1 phép so sánh.` },
      { h: 'Sắp xếp chèn (insertion sort)', r: [['S07', 21, 25]], m: r`~~~
for (i = 1; i < n; i++) {
  v = a[i];  j = i - 1;
  while (j >= 0 && a[j] > v) { a[j + 1] = a[j]; j--; }
  a[j + 1] = v;
}
~~~

Tốt nhất khi dãy đã sắp sẵn: n − 1 phép so sánh, **O(n)**. Rất hợp với dãy gần như đã sắp.

Sau k lượt, k + 1 số đầu đã theo thứ tự, nhưng **chưa chắc** ở vị trí cuối cùng. Đây là điểm khác với sắp xếp chọn.` },
      { h: 'So ba thuật toán', r: [['S07', 26, 26], ['S07', 58, 59]], m: r`| | Tốt nhất | Trung bình | Xấu nhất | Đổi chỗ |
|---|---|---|---|---|
| Chọn | O(n²) | O(n²) | O(n²) | ít nhất, tối đa n − 1 |
| Nổi bọt, có dừng sớm | O(n) | O(n²) | O(n²) | nhiều |
| Chèn | O(n) | O(n²) | O(n²) | dịch dần từng ô |

**Đoán thuật toán từ trạng thái mảng:** các số nhỏ nhất đã đứng đúng ở đầu, phần sau gần như nguyên vẹn thì là chọn. Đoạn đầu có thứ tự nhưng chưa phải các số nhỏ nhất, phần sau nguyên vẹn thì là chèn.` },
    ] },

    sort2: { hook: 'Ba thuật toán nhanh cỡ n log n. Hai cái chia để trị, một cái mượn hình cái cây.', p: [
      { h: 'Sắp xếp nhanh: phân đoạn quanh chốt', f: 'dspart', r: [['S07', 27, 34]], m: r`Chọn một phần tử làm **chốt** (pivot). Đưa số không lớn hơn chốt sang trái, số lớn hơn sang phải. Chốt về đúng chỗ, rồi làm lại với từng bên.

~~~
int Partition(int a[], int L, int R) {
  int c = a[L], i = L + 1, j = R;
  while (i <= j) {
    while (i <= j && a[i] <= c) i++;
    while (i <= j && a[j] > c)  j--;
    if (i < j) swap(a[i], a[j]);
  }
  swap(a[L], a[j]);
  return j;
}
~~~

Đề hỏi mảng sau lần phân đoạn đầu tiên. Có nhiều kiểu phân đoạn cho kết quả khác nhau, nên làm đúng theo đoạn mã trong đề.` },
      { h: 'Sắp xếp nhanh: khi nào chậm', r: [['S07', 35, 37]], m: r`- Chốt chia đôi đều: sâu log₂n tầng, mỗi tầng O(n), tổng **O(n log n)**.
- Chốt luôn là số nhỏ nhất hoặc lớn nhất: một bên rỗng, **O(n²)**. Xảy ra khi chốt là phần tử đầu mà dãy đã sắp sẵn.

Cách tránh: chọn chốt ở giữa hoặc ngẫu nhiên.` },
      { h: 'Sắp xếp trộn (merge sort)', f: 'dsmerge', r: [['S07', 38, 43]], m: r`Chia đôi, sắp từng nửa, rồi **trộn** hai nửa đã sắp: so hai số đầu, số nhỏ hơn ra trước.

Luôn là **O(n log n)**, kể cả xấu nhất. Đổi lại cần thêm mảng phụ cỡ n.` },
      { h: 'Đống và cách vun đống', f: 'dsheap', r: [['S07', 44, 52]], m: r`**Đống** (max heap) là cây hoàn chỉnh, mỗi nút không nhỏ hơn hai con. Cất trong mảng từ 0: con của ô i là ô $2i+1$ và $2i+2$, cha là ô $(i-1)/2$ lấy phần nguyên.

Vun đống ban đầu:

1. Bắt đầu từ nút trong cuối cùng, ô $\lfloor N/2\rfloor-1$, đi ngược về ô 0.
2. Ở mỗi nút, so với con **lớn hơn**. Nhỏ hơn con đó thì đổi chỗ và đi tiếp xuống.

Hay sai: vun từ gốc xuống, hoặc đổi chỗ xong thì dừng mà không đi tiếp xuống dưới.` },
      { h: 'Sắp xếp vun đống (heap sort)', f: 'dshsort', r: [['S07', 53, 57]], m: r`1. Vun đống ban đầu, số lớn nhất nằm ở gốc.
2. Đổi gốc với ô cuối của đống. Ô cuối coi như đã xong.
3. Vun lại từ gốc cho phần còn lại, rồi lặp lại bước 2.

Luôn **O(n log n)** và không cần mảng phụ.` },
      { h: 'So ba thuật toán', r: [['S07', 58, 59]], m: r`| | Trung bình | Xấu nhất | Bộ nhớ thêm |
|---|---|---|---|
| Nhanh | O(n log n) | **O(n²)** | ngăn xếp đệ quy |
| Trộn | O(n log n) | O(n log n) | **O(n)** |
| Vun đống | O(n log n) | O(n log n) | O(1) |` },
    ] },

    graph: { hook: 'Đồ thị là các điểm và các đường nối. Có hai cách cất vào máy và hai cách đi hết các đỉnh.', p: [
      { h: 'Các từ phải biết', r: [['S08a', 4, 16]], m: r`- Đồ thị gồm tập **đỉnh** V và tập **cạnh** E. Cạnh có thể **có hướng** hoặc **vô hướng**, có thể có **trọng số**.
- **Bậc** của đỉnh: số cạnh nối vào nó. Đồ thị có hướng tách thành bậc vào và bậc ra.
- **Chu trình**: đường đi quay về chỗ bắt đầu.
- **Liên thông**: từ đỉnh nào cũng đi được tới đỉnh khác.
- Đồ thị vô hướng **đầy đủ** n đỉnh có $\frac{n(n-1)}{2}$ cạnh.

Trong đồ thị vô hướng, tổng bậc các đỉnh bằng hai lần số cạnh, vì mỗi cạnh được đếm ở cả hai đầu.` },
      { h: 'Ma trận kề và danh sách kề', f: 'dsadj', r: [['S08a', 17, 21]], m: r`| | Ma trận kề | Danh sách kề |
|---|---|---|
| Bộ nhớ | O(n²) | O(n + số cạnh) |
| Hỏi u có nối v không | O(1) | phải dò danh sách của u |
| Liệt kê hàng xóm của u | O(n) | đúng bằng bậc của u |
| Hợp với đồ thị | nhiều cạnh | ít cạnh |

Ma trận kề của đồ thị vô hướng **đối xứng** qua đường chéo. Tổng các số 1 bằng hai lần số cạnh.` },
      { h: 'Duyệt đồ thị: theo rộng và theo sâu', f: 'dstrv', r: [['S08a', 22, 34]], m: r`- **BFS** (theo chiều rộng) dùng **hàng đợi**: thăm hết hàng xóm gần rồi mới ra xa, như gợn nước.
- **DFS** (theo chiều sâu) dùng **ngăn xếp** hoặc đệ quy: đi một mạch tới khi hết đường rồi quay lui.

Cả hai phải **đánh dấu** đỉnh đã gặp để không đi vòng mãi. Dùng danh sách kề thì tốn O(V + E).

**Quy ước trong đề:** nhiều hàng xóm thì chọn theo thứ tự chữ cái. Với DFS, đề cũ dùng kiểu đi sâu rồi quay lui. Thuật toán dùng ngăn xếp ở trang 31 của slide có thể ra thứ tự khác, vì nó lấy hàng xóm được đẩy vào sau cùng. Kéo hình để so hai kiểu.` },
      { h: 'Làm bài khi đề cho ma trận kề', r: [['S08a', 17, 17], ['S08a', 24, 34]], m: r`1. Đổi ma trận thành danh sách kề: đọc từng **hàng**, ghi các cột có số 1.
2. BFS: viết hàng đợi ra giấy. Lấy một đỉnh ở đầu, thêm hàng xóm chưa gặp vào cuối.
3. DFS: luôn đi tới hàng xóm chưa thăm đầu tiên. Hết đường thì lùi lại một bước.

**Ví dụ tự soạn**, dùng đồ thị ở hình ma trận kề bên trên, bắt đầu từ A:

- BFS: A, rồi B và D, rồi C và E. Kết quả **A B D C E**.
- DFS: A tới B, tới C, tới E, tới D. Kết quả **A B C E D**.` },
      { h: 'Dùng vào việc gì', r: [['S08a', 29, 29], ['S08a', 35, 35]], m: r`- BFS tìm đường đi **ít cạnh nhất** trong đồ thị không trọng số.
- DFS tìm chu trình, kiểm tra liên thông, giải mê cung.
- Cả hai đều tạo ra một cây khung của phần đồ thị đi tới được.` },
    ] },

    path: { hook: 'Hai câu hỏi về đồ thị có trọng số: nối tất cả sao cho rẻ nhất, và đi từ một điểm sao cho gần nhất.', p: [
      { h: 'Cây khung nhỏ nhất', r: [['S08b', 3, 5]], m: r`**Cây khung** của đồ thị liên thông n đỉnh: giữ lại đủ mọi đỉnh, đúng **n − 1** cạnh, không có chu trình.

**Cây khung nhỏ nhất** là cây có tổng trọng số bé nhất. Hình dung như kéo dây điện nối hết các nhà mà tốn ít dây nhất.` },
      { h: 'Thuật toán Kruskal', f: 'dskr', r: [['S08b', 6, 12]], m: r`1. Xếp các cạnh theo trọng số tăng dần.
2. Xét từng cạnh: hai đầu ở **hai cụm khác nhau** thì lấy, ở cùng một cụm thì bỏ vì sẽ tạo chu trình.
3. Đủ n − 1 cạnh thì dừng.

Khi trình bày, kẻ bảng cạnh, trọng số, lấy hay bỏ, lý do. Cuối cùng cộng tổng trọng số.` },
      { h: 'Thuật toán Dijkstra', f: 'dsdij', r: [['S08b', 13, 27]], m: r`Tìm đường ngắn nhất từ một đỉnh nguồn tới **mọi** đỉnh khác. Giữ hai mảng: D là khoảng cách tốt nhất đang biết, P là đỉnh đứng trước.

1. D[nguồn] = 0, các đỉnh khác là ∞.
2. Chọn đỉnh u chưa chốt có D **nhỏ nhất**, chốt nó.
3. Với mỗi đỉnh v kề u: nếu $D[u]+w(u,v)<D[v]$ thì cập nhật D[v], và đặt P[v] = u.
4. Lặp lại tới khi chốt hết.

Muốn biết đường đi thì lần ngược theo P từ đích về nguồn.` },
      { h: 'Những chỗ hay sai', r: [['S08b', 13, 28]], m: r`- Dijkstra **chỉ đúng khi trọng số không âm**. Đỉnh đã chốt không xét lại nữa, nên một cạnh âm phía sau sẽ làm kết quả sai.
- Chọn đỉnh tiếp theo là đỉnh có D nhỏ nhất trong **mọi** đỉnh chưa chốt, không phải chỉ trong hàng xóm của đỉnh vừa xét.
- Đề hay hỏi **thứ tự chọn đỉnh**, đọc theo thứ tự được chốt.
- Đường ngắn nhất và cây khung nhỏ nhất là hai chuyện khác nhau. Cây khung nhỏ nhất không bảo đảm đường giữa hai đỉnh là ngắn nhất.

Tìm đỉnh nhỏ nhất bằng cách dò cả mảng D thì Dijkstra tốn O(n²).` },
    ] },

    find: { hook: 'Ba cách tìm một khóa: xem từng cái, chia đôi, hoặc tính thẳng ra chỗ cất.', p: [
      { h: 'Tìm tuần tự và tìm nhị phân', f: 'dsbs', r: [['S09', 3, 9]], m: r`- **Tuần tự**: xem từng phần tử, O(n), dãy nào cũng dùng được.
- **Nhị phân**: so với phần tử **giữa** rồi bỏ một nửa, O(log n), nhưng dãy phải **đã sắp xếp** và truy cập được bằng chỉ số.

~~~
while (l <= r) {
  m = (l + r) / 2;             // lấy phần nguyên
  if (a[m] == K) return m;
  if (K < a[m]) r = m - 1;
  else          l = m + 1;
}
return -1;
~~~

Số lần so sánh nhiều nhất là $\lfloor\log_2 n\rfloor+1$. Với 9 phần tử là 4 lần, với 1000 phần tử là 10 lần.` },
      { h: 'Ý tưởng băm', r: [['S09', 22, 31]], m: r`Dùng một **hàm băm** h để tính thẳng vị trí cất khóa: khóa k nằm ở ô h(k). Tìm, chèn, xóa trung bình là **O(1)**.

Hàm băm tốt: tính nhanh, và rải đều các khóa.

**Đụng độ** (collision): hai khóa khác nhau cho cùng một ô. Số khóa có thể có nhiều hơn số ô nên không tránh hẳn được, phải có cách xử lý.

Hệ số tải $\alpha=\frac{n}{M}$, với n khóa và M ô. $\alpha$ càng gần 1 thì càng hay đụng độ.` },
      { h: 'Bốn hàm băm trong slide', r: [['S09', 32, 39]], m: r`- **Chia**: $h(k)=k\ \mathrm{mod}\ M$, nên chọn M nguyên tố. $1234\ \mathrm{mod}\ 97=70$, $5462\ \mathrm{mod}\ 97=30$.
- **Nhân**: lấy phần lẻ của $k\cdot A$, nhân M, bỏ phần thập phân. Với $A=0{,}618033$, $M=1000$, $k=12345$ thì ra **617**.
- **Giữa bình phương**: bình phương khóa rồi lấy vài chữ số ở giữa. $1234^2=1522756$, lấy 27.
- **Gấp**: cắt khóa thành từng khúc rồi cộng. 5678 thành $56+78=134$, giữ 34.

**Lưu ý khi đọc slide.** Trang 33 ghi kết quả của 5462 là 16, tính lại thì $5462=56\cdot97+30$, tức là 30.` },
      { h: 'Đụng độ: dò ô khác', f: 'dshash', r: [['S09', 40, 47]], m: r`Mỗi ô giữ một khóa. Ô đã có người thì thử ô thứ i tiếp theo:

- **Dò tuyến tính**: $(h(k)+i)\ \mathrm{mod}\ M$. Dễ, nhưng khóa dồn thành cụm dài.
- **Dò bậc hai**: $(h(k)+i^2)\ \mathrm{mod}\ M$. Nhảy xa dần nên bớt dồn cụm.
- **Băm kép**: $(h_1(k)+i\cdot h_2(k))\ \mathrm{mod}\ M$. Bước nhảy tùy theo khóa.

Tìm kiếm cũng dò theo đúng thứ tự đó, gặp ô **trống** thì kết luận không có. Bảng quá đầy thì **băm lại** (rehash) sang bảng lớn hơn.` },
      { h: 'Đụng độ: móc nối', f: 'dschain', r: [['S09', 48, 52]], m: r`Mỗi ô giữ một danh sách liên kết các khóa có cùng giá trị băm. Bảng không bao giờ đầy, xóa dễ, nhưng tốn thêm con trỏ. Mọi khóa rơi vào một ô thì tìm thành O(n).

Slide thêm khóa mới vào **cuối** danh sách. Có sách thêm vào đầu, khi đó thứ tự trong mỗi ô ngược lại.` },
    ] },

    str: { hook: 'Tìm một từ trong văn bản. Cách thô thì sai là làm lại từ đầu, cách khôn thì tận dụng phần đã khớp.', p: [
      { h: 'Vét cạn', r: [['S09', 53, 57]], m: r`Cho văn bản T dài n và mẫu P dài m. Đặt P vào từng vị trí của T, so từ trái sang phải, sai thì trượt một ô và so lại từ đầu.

~~~
for (i = 0; i <= n - m; i++) {
  j = 0;
  while (j < m && T[i + j] == P[j]) j++;
  if (j == m) return i;       // tìm thấy
}
return -1;
~~~

Xấu nhất **O(m·n)**, ví dụ tìm "aaab" trong "aaaaaaaa".

**Ví dụ slide.** Tìm "ain" trong "the rain in spain": đếm từ 0 thì thấy ở vị trí **5**.` },
      { h: 'Hàm p của KMP', f: 'dspre', r: [['S09', 58, 61]], m: r`Khi sai ở giữa chừng, ta đã biết các ký tự vừa khớp. **p(i)** là độ dài phần **đầu** dài nhất của P[0..i] cũng là phần **cuối** của nó, không tính cả đoạn.

Tính bằng tay: với mỗi i, thử từ dài xuống ngắn xem phần đầu và phần cuối có giống nhau không.

- abaaba: p = 0 0 1 1 2 3
- abacab: p = 0 0 1 0 1 2` },
      { h: 'Chạy KMP', f: 'dskmp', r: [['S09', 62, 63]], m: r`Đang khớp được j ký tự thì gặp chỗ sai:

- j > 0: đặt ´j = p[j - 1]´, **giữ nguyên i**. Mẫu trượt đi j − p(j − 1) ô.
- j = 0: tăng i.

~~~
i = j = 0;
while (i < n) {
  if (T[i] == P[j]) {
    i++; j++;
    if (j == m) return i - m;   // tìm thấy
  }
  else if (j > 0) j = p[j - 1];
  else i++;
}
return -1;
~~~

Con trỏ i không bao giờ lùi, nên tốn **O(n)**, cộng O(m) để tính p, tổng **O(m + n)**. Trong hình, KMP cần 19 phép so sánh, vét cạn cần 28.` },
      { h: 'Code tính p, và lỗi trong slide', x: 1, r: [['S09', 60, 63]], m: r`~~~
p[0] = 0;  j = 0;
for (i = 1; i < m; i++) {
  while (j > 0 && P[i] != P[j]) j = p[j - 1];
  if (P[i] == P[j]) j++;
  p[i] = j;
}
~~~

**Lưu ý khi đọc slide.** Trang 60 và 61 viết ´j = p[j]´. Khi đánh số từ 0 thì phải là ´p[j - 1]´, viết như slide có thể lặp mãi không dừng. Hàm tìm ở trang 63 cũng thiếu bước dời vị trí đặt mẫu sau khi dùng phần đã khớp. Hai đoạn mã trong bài này do app viết lại.` },
    ] },
  });

  STUDY.formulas('ET2101E', {
    cx: [
      ['cx1', 'Thứ tự các lớp độ phức tạp', r`$1<\log n<n<n\log n$ $<n^2<n^3<2^n$`, 'Từ nhanh tới chậm', 'So hai thuật toán, rút gọn biểu thức.', 1],
      ['cx2', 'Định nghĩa O lớn', r`$f(n)\le C\,g(n)$ với mọi $n\ge n_0$`, r`$C>0$ và $n_0$ là hằng số`, 'Đề hỏi O lớn nghĩa là gì.', 1],
      ['cx3', 'Quy tắc cộng và nhân', r`- Nối tiếp: lấy **max**
- Lồng nhau: **nhân**`, 'Bỏ hằng số và số hạng nhỏ hơn', 'Tính độ phức tạp của cả đoạn mã.', 1],
      ['cx4', 'Vòng lặp nhân hoặc chia', r`´i *= 2´ hoặc ´i /= 2´ là **O(log n)**`, 'Cộng, trừ một hằng số thì là O(n)', 'Nhìn cách biến đếm thay đổi.', 1],
      ['cx5', 'Vòng trong chạy tới i', r`$1+2+\dots+n=\frac{n(n+1)}{2}$, tức **O(n²)**`, 'Số lần lặp phụ thuộc biến ngoài', 'Hai vòng lặp lồng nhau, vòng trong dừng ở i.', 0],
    ],
    arr: [
      ['arr1', 'Địa chỉ mảng 1 chiều', r`- Đếm từ 0: $A_0+c\,i$
- Đếm từ 1: $A_0+c\,(i-1)$`, r`$c$ là số byte mỗi phần tử`, 'Đề hỏi địa chỉ một phần tử.', 1],
      ['arr2', 'Mảng 2 chiều theo hàng', r`- Đếm từ 0: $A_0+c\,(iN+j)$
- Đếm từ 1: $A_0+c\,(N(i-1)+j-1)$`, r`$N$ là số **cột**`, 'Mảng trong C, hoặc đề ghi xếp theo hàng.', 1],
      ['arr3', 'Mảng 2 chiều theo cột', r`Đếm từ 1: $z=M(j-1)+i$`, r`$M$ là số **hàng**`, 'Đề ghi xếp theo cột.', 0],
      ['arr4', 'Chi phí của mảng', r`- Lấy phần tử: **O(1)**
- Chèn, xóa: **O(n)**`, 'Chèn và xóa phải dịch các phần tử sau', 'So mảng với danh sách liên kết.', 1],
    ],
    sq: [
      ['sq1', 'Ngăn xếp và hàng đợi', r`- Ngăn xếp: **LIFO**, vào sau ra trước
- Hàng đợi: **FIFO**, vào trước ra trước`, 'Ngăn xếp làm việc ở một đầu, hàng đợi ở hai đầu', 'Chọn cấu trúc cho bài toán.', 1],
      ['sq2', 'Tính hậu tố', r`Gặp số thì push. Gặp phép toán thì pop **b**, pop **a**, push **a ∘ b**`, 'Số lấy ra sau đứng trước phép toán', 'Đề cho biểu thức hậu tố.', 1],
      ['sq3', 'Hàng đợi vòng đầy', r`´(rear + 1) % MAX == front´`, 'Thêm và lấy đều tiến một ô rồi mod MAX', 'Cài hàng đợi bằng mảng.', 1],
      ['sq4', 'Số phần tử hàng đợi vòng', r`$(rear-front+MAX)\ \mathrm{mod}\ MAX+1$`, 'Đúng khi hàng đợi không rỗng', 'Đề cho front và rear.', 0],
    ],
    ll: [
      ['ll1', 'Chèn Q sau P', r`~~~
Q->next = P->next;
P->next = Q;
~~~`, 'Nối đuôi trước, nối đầu sau', 'Chèn vào giữa danh sách.', 1],
      ['ll2', 'Chèn đầu', r`~~~
Q->next = H;
H = Q;
~~~`, 'Chèn đầu liên tiếp thì thứ tự bị đảo ngược', 'Đọc mã tạo danh sách.', 1],
      ['ll3', 'Xóa nút P', r`~~~
R->next = P->next;
delete P;
~~~`, 'R là nút đứng ngay trước P', 'Xóa trong danh sách đơn.', 1],
      ['ll4', 'Đảo danh sách', r`~~~
next = cur->next;
cur->next = prev;
prev = cur;
cur = next;
~~~`, 'Kết thúc thì H = prev', 'Đoạn mã có ba con trỏ.', 1],
      ['ll5', 'Mảng hay danh sách liên kết', r`- Lấy phần tử thứ k: mảng O(1), danh sách O(n)
- Chèn khi có vị trí: mảng O(n), danh sách O(1)`, 'Danh sách tốn thêm con trỏ', 'Câu so sánh hai cấu trúc.', 1],
    ],
    rec: [
      ['rec1', 'Hai phần của đệ quy', r`**Trường hợp cơ sở** và **bước đệ quy** tiến về cơ sở`, 'Thiếu cơ sở thì gọi mãi', 'Viết hoặc kiểm tra hàm đệ quy.', 1],
      ['rec2', 'Tháp Hà Nội', r`$T(n)=2T(n-1)+1$, giải ra $2^n-1$`, 'n là số đĩa', 'Đề hỏi số bước chuyển.', 1],
      ['rec3', 'Đệ quy dùng cấu trúc gì', r`**Ngăn xếp**`, 'Lời gọi sau cùng xong trước', 'Đề hỏi máy cất lời gọi ở đâu.', 1],
      ['rec4', 'Hai quân hậu chiếu nhau', r`Cùng cột, hoặc $|i_1-i_2|=|j_1-j_2|$`, 'Vế sau là cùng đường chéo', 'Bài quay lui xếp hậu.', 0],
    ],
    tree: [
      ['tr1', 'Ba cách duyệt', r`- **Trước**: gốc, trái, phải
- **Giữa**: trái, gốc, phải
- **Sau**: trái, phải, gốc`, 'Tên gọi cho biết lúc thăm gốc', 'Câu duyệt cây, năm nào cũng có.', 1],
      ['tr2', 'Duyệt theo mức', r`Dùng **hàng đợi**: lấy ra, thăm, cho hai con vào`, 'Từ trên xuống, từ trái sang phải', 'Đề hỏi duyệt theo chiều rộng của cây.', 1],
      ['tr3', 'Số nút tối đa', r`- Mức i: $2^i$
- Cây cao h: $2^{h+1}-1$`, 'Gốc ở mức 0, h đếm số cạnh', 'Đề hỏi số nút hoặc chiều cao.', 1],
      ['tr4', 'Con và cha trong mảng', r`- Từ 1: con $2i$, $2i+1$, cha $\lfloor i/2\rfloor$
- Từ 0: con $2i+1$, $2i+2$, cha $\lfloor(i-1)/2\rfloor$`, 'Dùng cho cây hoàn chỉnh', 'Cất cây trong mảng, đống.', 1],
      ['tr5', 'Tổng quát sang nhị phân', r`- Con cả thành **con trái**
- Em kế thành **con phải**`, 'Gốc không có con phải', 'Đổi cây nhiều con thành cây nhị phân.', 0],
      ['tr6', 'Số cạnh và con trỏ trống', r`n nút: **n − 1** cạnh, cây nhị phân có **n + 1** con trỏ NULL`, 'Mỗi nút trừ gốc có đúng một cạnh lên cha', 'Câu trắc nghiệm đếm.', 0],
    ],
    bst: [
      ['bs1', 'Tính chất cây tìm kiếm', r`Trái **<** gốc **<** phải, đúng với mọi nút. Duyệt **giữa** ra dãy tăng`, 'Đúng với cả nhánh, không chỉ hai con', 'Kiểm tra cây dựng có đúng không.', 1],
      ['bs2', 'Xóa nút có hai con', r`Thay bằng **lớn nhất bên trái** hoặc **nhỏ nhất bên phải**`, 'Đề nói cách nào thì theo cách đó', 'Xóa trong cây tìm kiếm.', 1],
      ['bs3', 'Chi phí', r`O(h): cân bằng thì **O(log n)**, suy biến thì **O(n)**`, 'h là chiều cao của cây', 'Đề hỏi tốt nhất, xấu nhất.', 1],
      ['bs4', 'Bốn kiểu quay AVL', r`- trái trái: quay phải
- phải phải: quay trái
- trái phải: quay trái rồi quay phải
- phải trái: quay phải rồi quay trái`, 'Nút ở giữa về giá trị lên làm gốc', 'Có nút lệch 2 sau khi chèn.', 1],
    ],
    sort1: [
      ['s11', 'Sắp xếp chọn', r`Tìm **nhỏ nhất** phần còn lại, đổi về đầu. Luôn O(n²)`, 'Đổi chỗ nhiều nhất n − 1 lần', 'Đề hỏi thuật toán ít đổi chỗ.', 1],
      ['s12', 'Sắp xếp nổi bọt', r`Đổi các **cặp kề nhau** ngược thứ tự. Xấu nhất O(n²)`, 'Có dừng sớm thì tốt nhất O(n)', 'Đề hỏi mảng sau k lượt.', 1],
      ['s13', 'Sắp xếp chèn', r`Lấy số kế tiếp **chèn** vào phần đã sắp. Tốt nhất **O(n)**, xấu nhất O(n²)`, 'Sau k lượt thì k + 1 số đầu có thứ tự', 'Dãy gần như đã sắp.', 1],
      ['s14', 'Số phép so sánh của chọn', r`$\frac{n(n-1)}{2}$`, 'Không phụ thuộc dãy ban đầu', 'Đề hỏi đúng số lần so sánh.', 0],
    ],
    sort2: [
      ['s21', 'Sắp xếp nhanh', r`Phân đoạn quanh **chốt**, rồi làm lại hai bên. Trung bình O(n log n), xấu nhất **O(n²)**`, 'Xấu nhất khi chốt luôn là số nhỏ nhất hoặc lớn nhất', 'Đề hỏi phân đoạn hoặc trường hợp xấu.', 1],
      ['s22', 'Sắp xếp trộn', r`Chia đôi rồi **trộn**. Luôn O(n log n)`, 'Cần thêm bộ nhớ O(n)', 'Cần bảo đảm xấu nhất vẫn nhanh.', 1],
      ['s23', 'Vun đống ban đầu', r`Vun từ ô $\lfloor N/2\rfloor-1$ **ngược về 0**, so với con **lớn hơn**`, r`Con của ô $i$ là $2i+1$ và $2i+2$`, 'Đề cho dãy và hỏi đống.', 1],
      ['s24', 'Sắp xếp vun đống', r`Đổi gốc với ô cuối, bớt một ô, vun lại từ gốc. Luôn O(n log n)`, 'Không cần mảng phụ', 'Đề hỏi mảng giữa chừng.', 1],
    ],
    graph: [
      ['gr1', 'BFS và DFS', r`- **BFS**: hàng đợi, đi rộng
- **DFS**: ngăn xếp hoặc đệ quy, đi sâu`, 'Nhiều hàng xóm thì theo thứ tự chữ cái', 'Câu duyệt đồ thị.', 1],
      ['gr2', 'Hai cách cất đồ thị', r`- Ma trận kề: O(n²) bộ nhớ, hỏi cạnh O(1)
- Danh sách kề: O(V + E), hợp đồ thị ít cạnh`, 'V là số đỉnh, E là số cạnh', 'Chọn cách lưu đồ thị.', 1],
      ['gr3', 'Đồ thị đầy đủ', r`$\frac{n(n-1)}{2}$ cạnh`, 'Vô hướng, n đỉnh', 'Đề hỏi số cạnh tối đa.', 1],
      ['gr4', 'Tổng bậc', r`Tổng bậc các đỉnh $=2\times$ số cạnh`, 'Đồ thị vô hướng', 'Đếm cạnh từ ma trận kề.', 0],
    ],
    path: [
      ['pa1', 'Kruskal', r`Xếp cạnh **tăng dần**, lấy cạnh nối hai cụm khác nhau, dừng khi đủ **n − 1** cạnh`, 'Cạnh tạo chu trình thì bỏ', 'Tìm cây khung nhỏ nhất.', 1],
      ['pa2', 'Dijkstra: chọn đỉnh', r`Chọn đỉnh chưa chốt có **D nhỏ nhất** trong tất cả`, 'Bắt đầu với D của nguồn bằng 0', 'Đề hỏi thứ tự chọn đỉnh.', 1],
      ['pa3', 'Dijkstra: cập nhật', r`Nếu $D[u]+w(u,v)<D[v]$ thì $D[v]=D[u]+w(u,v)$, $P[v]=u$`, 'P dùng để lần ngược đường đi', 'Điền bảng từng bước.', 1],
      ['pa4', 'Khi nào Dijkstra sai', r`Khi có trọng số **âm**`, 'Vì đỉnh đã chốt không xét lại', 'Câu hỏi điều kiện áp dụng.', 1],
    ],
    find: [
      ['fi1', 'Tìm nhị phân', r`$m=\lfloor\frac{l+r}{2}\rfloor$, nhiều nhất $\lfloor\log_2n\rfloor+1$ lần so sánh`, 'Dãy phải đã sắp xếp', 'Đề hỏi các phần tử đã so sánh.', 1],
      ['fi2', 'Ba cách dò ô trống', r`- Tuyến tính: $(h+i)\ \mathrm{mod}\ M$
- Bậc hai: $(h+i^2)\ \mathrm{mod}\ M$
- Băm kép: $(h_1+i\,h_2)\ \mathrm{mod}\ M$`, r`$i=0,1,2,\dots$ là lần thử`, 'Bảng băm bị đụng độ.', 1],
      ['fi3', 'Móc nối', r`Mỗi ô giữ một **danh sách liên kết**`, 'Bảng không bao giờ đầy', 'So với cách dò ô khác.', 1],
      ['fi4', 'Hệ số tải', r`$\alpha=\frac{n}{M}$`, r`$n$ khóa, $M$ ô`, 'Đánh giá bảng băm đầy tới đâu.', 0],
    ],
    str: [
      ['st1', 'Hai cách tìm mẫu', r`- Vét cạn: **O(m·n)**
- KMP: **O(m + n)**`, 'm là độ dài mẫu, n là độ dài văn bản', 'Câu so sánh độ phức tạp.', 1],
      ['st2', 'Hàm p của KMP', r`p(i) là độ dài phần **đầu** dài nhất trùng phần **cuối** của P[0..i]`, 'Không tính cả đoạn', 'Lập bảng p bằng tay.', 1],
      ['st3', 'KMP khi gặp chỗ sai', r`- j > 0: ´j = p[j - 1]´, giữ nguyên i
- j = 0: tăng i`, 'i không bao giờ lùi', 'Chạy tay KMP.', 1],
    ],
  });
}
