/* Cấu trúc dữ liệu và thuật toán (Minh Nê): 13 bài học của tab Lộ trình và thẻ của tab Cần nhớ, giao diện ở js/lesson.js. Soạn từ bài giảng SoICT, r là trang xem lại.
   Hình mn_... ở mn-ctdl-hinh.js. Chỗ bài giảng in nhầm thì bài học dùng bản đúng và ghi rõ trang. ~~~ mở và đóng khối mã, ´mã´ là chữ kiểu mã. */
{
  const r = (s, ...v) => String.raw(s, ...v).replace(/´/g, '`');

  STUDY.lessons('MNCTDL', {
    cx: { hook: 'Hai chương trình cùng cho kết quả đúng, một cái chạy 1 giây, một cái chạy cả ngày. Bài này cho cách biết trước điều đó mà không cần chạy thử.', p: [
      { h: 'Đếm câu lệnh thay vì bấm giờ', f: 'mn_sum', r: [['L', 9, 10]], m: r`Bấm giờ thì phụ thuộc máy, và không thử hết được mọi dữ liệu. Vì vậy ta **đếm số câu lệnh cơ bản** theo kích thước dữ liệu $n$.

**Câu lệnh cơ bản**: thời gian chạy là hằng số, không phụ thuộc $n$. Ví dụ cộng, so sánh, gán.

Kéo hình để đếm hàm Sum. Chỗ hay sai: phép so sánh của ´while´ chạy **n + 1** lần, vì có một lần sai để thoát.` },
      { h: 'Tốt nhất, tồi nhất, trung bình', r: [['L', 10, 11]], m: r`Cùng $n$ phần tử mà dữ liệu khác nhau thì số lệnh khác nhau. Với sắp xếp chèn:

| Dãy vào | Số câu lệnh |
|---|---|
| Đã tăng dần | $6n-4$ |
| Giảm dần | $\frac32n^2+\frac92n-4$ |

- **Tồi nhất**: bộ dữ liệu chạy lâu nhất.
- **Tốt nhất**: bộ dữ liệu chạy nhanh nhất.
- **Trung bình**: trung bình cộng trên mọi bộ dữ liệu cùng kích thước.

Đề không nói gì thì thường hỏi tồi nhất.` },
      { h: 'Ký hiệu O, Ω, Θ', f: 'dscx', r: [['L', 11, 12]], m: r`Khi $n$ lớn, chỉ số hạng tăng nhanh nhất đáng kể. Bỏ các số hạng nhỏ và hằng số nhân.

- $f=O(g)$: f tăng **không nhanh hơn** g. Chặn trên.
- $f=\Omega(g)$: f tăng **không chậm hơn** g. Chặn dưới.
- $f=\Theta(g)$: tăng **như nhau**, vừa O vừa Ω.

Định nghĩa O: có $c>0$ và $n_0$ để $0\le f(n)\le c\,g(n)$ với mọi $n\ge n_0$.

**Ví dụ bài giảng**: $10^6n^3+10n^2-200n$ là $\Theta(n^3)$, cũng là $\Omega(n^2)$ và $O(n^3\log n)$.` },
      { h: 'Cách tính nhanh từ mã', r: [['L', 9, 12]], m: r`- Một vòng lặp $n$ lần: $O(n)$.
- Hai vòng lồng nhau, mỗi vòng cỡ $n$: $O(n^2)$.
- Mỗi lần dữ liệu còn một nửa: $O(\log n)$.
- Hai đoạn mã nối tiếp: lấy đoạn lớn hơn.

**Ví dụ tự soạn**

~~~
for i = 1 to n do
  for j = i to n do
    S = S + a[i] * a[j]
~~~

Thân chạy $n+(n-1)+\dots+1=\dfrac{n(n+1)}2$ lần, nên là $\Theta(n^2)$, dù vòng trong ngày càng ngắn.` },
    ] },
    dq: { hook: 'Hàm gọi lại chính nó, với bài toán nhỏ hơn một chút. Viết rất ngắn, nhưng nếu không cẩn thận thì tính đi tính lại cùng một thứ.', p: [
      { h: 'Hai phần bắt buộc', f: 'mn_f', r: [['L', 13, 14]], m: r`Mọi hàm đệ quy có:

1. **Trường hợp cơ sở**: đủ nhỏ để trả lời ngay, không gọi tiếp.
2. **Bước đệ quy**: gọi chính nó với bài toán **nhỏ hơn**, rồi dùng kết quả đó.

~~~
int f(int n) {
  if (n == 1) return 1;
  return f(n - 1) + n;
}
~~~

Kéo hình: các lời gọi đi xuống tới f(1), rồi kết quả quay ngược về. Thiếu trường hợp cơ sở thì gọi mãi, tràn bộ nhớ.` },
      { h: 'Tổ hợp và chuyện tính lặp', f: 'mn_ckn', r: [['L', 14, 16]], m: r`$C(k,n)$ là số cách chọn $k$ phần tử từ $n$. Xét phần tử cuối: có chọn hoặc không chọn, nên

$$C(k,n)=C(k-1,n-1)+C(k,n-1)$$

Cơ sở: $k=0$ hoặc $k=n$ thì bằng 1.

Cây lời gọi cho thấy $C(1,2)$ bị tính lại **3 lần** khi tính $C(3,5)$. Số càng lớn thì lặp càng nhiều.` },
      { h: 'Đệ quy có nhớ', r: [['L', 15, 16]], m: r`Tính xong cái gì thì **ghi vào bảng**, lần sau đọc ra.

~~~
int C(int k, int n) {
  if (k == 0 || k == n) M[k][n] = 1;
  else if (M[k][n] == 0)
    M[k][n] = C(k-1, n-1) + C(k, n-1);
  return M[k][n];
}
~~~

Bảng M khởi tạo toàn số 0, 0 nghĩa là chưa tính. Mỗi ô chỉ tính một lần, nên chỉ còn cỡ $k\cdot n$ phép tính.

Chọn 0 làm dấu "chưa tính" được vì C(k, n) luôn khác 0. Bài khác mà kết quả có thể bằng 0 thì dùng −1.` },
    ] },
    ql: { hook: 'Quay lui là thử có hệ thống: điền từng vị trí, thử từng giá trị, sai thì lùi lại thử giá trị khác. Nhánh và cận thêm một mẹo để khỏi thử những chỗ chắc chắn vô ích.', p: [
      { h: 'Khung Try(k) dùng cho mọi bài', f: 'mn_xaunp', r: [['L', 16, 19]], m: r`Lời giải là dãy $x[1],\dots,x[n]$. ´Try(k)´ lo vị trí thứ k:

~~~
Try(k):
  for v in các giá trị có thể của x[k]:
    if check(v, k):
      x[k] = v
      [cập nhật trạng thái]
      if k == n: solution()
      else: Try(k + 1)
      [khôi phục trạng thái]
~~~

Nhận đề mới chỉ cần trả lời ba câu: x[k] nhận những giá trị nào, check gì, phải nhớ trạng thái gì.

Xâu nhị phân là bài dễ nhất: v là 0 hoặc 1, luôn được chấp nhận.` },
      { h: 'Hoán vị và mảng đánh dấu', f: 'mn_hoanvi', r: [['L', 19, 20]], m: r`Mỗi số chỉ dùng một lần, nên thêm mảng ´mark´: ´mark[v] = 1´ là đã dùng.

~~~
if (mark[v] == 0) {
  x[k] = v;
  mark[v] = 1;
  if (k == n) solution(); else Try(k + 1);
  mark[v] = 0;      // bỏ đánh dấu khi quay lui
}
~~~

**Quên dòng cuối** là lỗi hay gặp nhất: chương trình chỉ in được một hoán vị.` },
      { h: 'Nghiệm nguyên dương của x₁ + … + xₙ = M', r: [['L', 20, 21]], m: r`Biến T giữ tổng các số đã điền. Tại vị trí $k$ còn $n-k$ số phía sau, mỗi số ít nhất 1, nên

$$1\le v\le M-T-(n-k)$$

Ở vị trí cuối phải có $T+v=M$. Sau khi thử xong nhớ trả lại $T=T-v$.

**Ví dụ tự soạn**: $n=3$, $M=5$. Với $x_1=1$ thì T = 1, $x_2$ chạy từ 1 tới $5-1-1=3$. Các nghiệm là 1 1 3, 1 2 2, 1 3 1, 2 1 2, 2 2 1, 3 1 1, tất cả 6 nghiệm.` },
      { h: 'Sudoku', r: [['L', 21, 24]], m: r`Điền các ô từ trái sang phải, trên xuống dưới. Ba mảng đánh dấu:

- ´markR[r][v]´: số v đã có ở hàng r.
- ´markC[c][v]´: số v đã có ở cột c.
- ´markS[i][j][v]´: số v đã có ở khối (i, j), với $i=\lfloor r/3\rfloor$, $j=\lfloor c/3\rfloor$.

Điền được khi cả ba bằng 0. Hết hàng ($c=8$) thì xuống hàng dưới.` },
      { h: 'Nhánh và cận', f: 'mn_nhanhcan', r: [['L', 24, 28]], m: r`Dùng cho bài **tìm tốt nhất**, ví dụ người du lịch: đi qua mọi điểm một lần rồi về chỗ cũ, tốn ít nhất.

Vẫn là quay lui, thêm một câu hỏi trước khi đi tiếp: *dù phần còn lại có rẻ nhất có thể, thì tổng có tốt hơn kỷ lục không?*

$$g=f+C_m\,(n-k+1)$$

- $f$: chi phí đã đi qua k điểm.
- $C_m$: khoảng cách nhỏ nhất giữa hai điểm.
- $n-k+1$: số chặng còn lại, kể cả chặng về.

Nếu $g\ge f_{min}$ thì **cắt**, không xét nhánh đó nữa. Kết quả vẫn đúng, chỉ bớt việc.` },
    ] },
    tt: { hook: 'Tham lam chọn cái có vẻ tốt nhất ngay lúc này và không hối hận. Chia để trị cắt bài toán thành các phần nhỏ, giải từng phần rồi ghép lại.', p: [
      { h: 'Khung của thuật toán tham lam', r: [['L', 29, 31]], m: r`~~~
S = {}
while C ≠ {}:
  chọn x tốt nhất trong C
  C = C \ {x}
  if S ∪ {x} không vi phạm ràng buộc:
    S = S ∪ {x}
return S
~~~

Nhanh và dễ viết, nhưng **không phải lúc nào cũng tối ưu**. Muốn chắc thì phải chứng minh.

Ví dụ chưa tối ưu: người du lịch theo lân cận gần nhất. Đứng ở đâu thì đi tới điểm gần nhất chưa tới, cuối cùng có thể phải trả giá đắt cho chặng về.` },
      { h: 'Chọn nhiều đoạn không giao nhau', f: 'mn_doan', r: [['L', 31, 32]], m: r`Bài này tham lam cho kết quả **tối ưu**:

1. Xếp các đoạn theo **mút phải** tăng dần.
2. Duyệt lần lượt, đoạn $(a_i,b_i)$ có $a_i>last$ thì lấy, đặt $last=b_i$.

Vì sao theo mút phải: đoạn kết thúc sớm nhất để lại nhiều chỗ trống nhất cho các đoạn sau.

Tốn $O(n\log n)$, chủ yếu ở bước sắp xếp.` },
      { h: 'Chia để trị', f: 'mn_maxseq', r: [['L', 32, 34]], m: r`Ba bước: **chia** thành các bài toán con độc lập, **trị** bằng đệ quy, **tổng hợp**.

Bài dãy con cực đại (tổng các số liên tiếp lớn nhất) chia đôi dãy. Dãy con lớn nhất rơi vào một trong ba trường hợp:

- nằm hẳn bên trái: $ML$,
- nằm hẳn bên phải: $MR$,
- vắt qua chỗ chia: $MLR=M2L+M2R$.

$M2L$ phải **kết thúc đúng ở chỗ chia**, $M2R$ phải **bắt đầu ngay sau chỗ chia**. Lấy số lớn nhất trong ba.` },
      { h: 'Tính độ phức tạp bằng định lý thợ', r: [['L', 34, 35]], m: r`$$T(n)=a\,T(n/b)+c\,n^k$$

$a$ là số bài toán con, mỗi bài nhỏ đi $b$ lần, $cn^k$ là công chia và tổng hợp. So $a$ với $b^k$:

| So sánh | Kết quả |
|---|---|
| $a>b^k$ | $\Theta(n^{\log_ba})$ |
| $a=b^k$ | $\Theta(n^k\log n)$ |
| $a<b^k$ | $\Theta(n^k)$ |

Dãy con cực đại: $T(n)=2T(n/2)+cn$, $a=2=2^1$, nên $\Theta(n\log n)$.

Tìm nhị phân: $T(n)=T(n/2)+c$, $a=1=2^0$, nên $\Theta(\log n)$.` },
    ] },
    qh: { hook: 'Quy hoạch động cũng chia thành bài toán con, nhưng các bài con dùng chung kết quả của nhau. Vì vậy ta giải từ nhỏ tới lớn và ghi hết vào bảng.', p: [
      { h: 'Ba việc phải làm', r: [['L', 36, 37]], m: r`1. **Định nghĩa bài toán con** thật rõ: S(i) là gì. Đây là bước quyết định.
2. **Công thức truy hồi**: S(i) tính từ các bài nhỏ hơn thế nào.
3. **Trường hợp cơ sở và thứ tự tính**: từ nhỏ tới lớn.

Muốn biết cả lời giải chứ không chỉ giá trị thì lưu thêm **vết** rồi lần ngược lại.` },
      { h: 'Dãy con cực đại trong O(n)', f: 'mn_smax', r: [['L', 36, 37]], m: r`$S(i)$ là tổng lớn nhất của dãy con **kết thúc đúng tại** $a_i$.

$$S(i)=\begin{cases}S(i-1)+a_i&S(i-1)>0\\a_i&S(i-1)\le0\end{cases}$$

Phần trước mà âm hoặc bằng 0 thì kéo theo chỉ thiệt, bỏ đi.

Đáp án là số **lớn nhất trong mọi S(i)**, không phải S(n). Cùng dãy ở bài trước, chia để trị cũng ra 9.` },
      { h: 'Dãy con chung dài nhất', f: 'mn_lcs', r: [['L', 38, 41]], m: r`Dãy con ở đây **không cần liên tiếp**, chỉ cần giữ thứ tự. $S[i,j]$ là độ dài dãy con chung dài nhất của $i$ ký tự đầu của X và $j$ ký tự đầu của Y.

- $X_i=Y_j$: $S[i,j]=S[i-1,j-1]+1$.
- Khác nhau: $S[i,j]=\max(S[i-1,j],S[i,j-1])$.
- Hàng 0 và cột 0 bằng 0.

Tốn $O(nm)$. Bảng trong hình điền đúng quy tắc của bài giảng: ô trên và ô trái **bằng nhau thì đi sang trái**.` },
      { h: 'Truy vết', r: [['L', 39, 41]], m: r`Đi từ ô cuối $(n,m)$:

- vết D (chéo): nhận ký tự này, đi tới $(i-1,j-1)$,
- vết U: đi lên $(i-1,j)$,
- vết L: đi sang trái $(i,j-1)$,

dừng khi $i=0$ hoặc $j=0$.

Các ký tự nhận được **theo thứ tự ngược**, nên bài giảng đẩy vào ngăn xếp rồi lấy ra.

Có thể có nhiều dãy con chung cùng dài nhất. Quy tắc khi bằng nhau quyết định in ra dãy nào.` },
    ] },
    ll: { hook: 'Mảng thì các phần tử đứng sát nhau. Danh sách liên kết thì mỗi phần tử nằm một nơi, và giữ địa chỉ của phần tử kế tiếp.', p: [
      { h: 'Một nút gồm gì', r: [['L', 42, 44]], m: r`~~~
struct Node {
  int id;
  Node* next;
};
~~~

Biến ´h´ trỏ tới nút đầu. Nút cuối có ´next = NULL´. Mất h là mất cả danh sách.

Duyệt:

~~~
p = h
while p ≠ NULL:
  print(p.id)
  p = p.next
~~~

| | Mảng | Danh sách liên kết |
|---|---|---|
| Lấy phần tử thứ i | $O(1)$ | $O(n)$ |
| Thêm vào đầu | $O(n)$ | $O(1)$ |` },
      { h: 'Thêm vào cuối và vào đầu', f: 'mn_themcuoi', r: [['L', 44, 45]], m: r`**Cuối**: danh sách rỗng thì nút mới là đầu. Không rỗng thì đi tới nút có ´next = NULL´, nối nút mới vào đó.

~~~
if h = NULL: return CreateNode(u)
p = h
while p.next ≠ NULL: p = p.next
p.next = CreateNode(u)
return h
~~~

**Đầu**: ´q.next = h´, rồi trả về q.

**Dễ nhầm**: vòng lặp thêm cuối kiểm tra ´p.next´, vòng lặp duyệt kiểm tra ´p´. Kiểm tra nhầm thì p thành NULL, không còn gì để nối.` },
      { h: 'Đảo ngược danh sách', f: 'mn_dao', r: [['L', 45, 45]], m: r`Quay ngược từng mũi tên. Quay xong thì mất đường tới phần sau, nên phải **nhớ trước** bằng np.

~~~
p = h; pp = NULL
while p ≠ NULL:
  np = p.next     // nhớ phần còn lại
  p.next = pp     // quay mũi tên
  pp = p          // tiến cả ba con trỏ
  p = np
return pp
~~~

Trả về ´pp´, không phải ´p´, vì lúc dừng p đã là NULL. Chỉ duyệt một lượt nên $O(n)$.` },
    ] },
    sq: { hook: 'Cùng là một hàng phần tử, chỉ khác quy định lấy ra ở đầu nào. Vậy mà mỗi loại lại hợp với những bài toán rất khác nhau.', p: [
      { h: 'Vào sau ra trước, vào trước ra trước', f: 'mn_sq', r: [['L', 46, 49]], m: r`- **Ngăn xếp** (stack), LIFO: thêm và lấy ở **cùng một đầu** gọi là đỉnh. Giống chồng đĩa.
- **Hàng đợi** (queue), FIFO: thêm ở cuối, lấy ở đầu. Giống xếp hàng mua vé.

Mỗi thao tác push, pop đều $O(1)$.

Đổi thanh Cấu trúc ở hình để thấy cùng chuỗi thao tác mà thứ tự lấy ra khác nhau: ngăn xếp C, D, B; hàng đợi A, B, C.` },
      { h: 'Kiểm tra dãy ngoặc', f: 'mn_ngoac', r: [['L', 46, 48]], m: r`Ngoặc mở **sau cùng** phải đóng **trước tiên**, đúng kiểu ngăn xếp.

- Gặp ngoặc mở: push.
- Gặp ngoặc đóng: ngăn xếp rỗng thì sai. Không rỗng thì pop ra so, không khớp loại thì sai.
- Hết dãy: ngăn xếp phải **rỗng**.

Ba kiểu sai ứng với ba dãy: ´([)]´ lệch loại, ´(()´ thừa ngoặc mở, ´())´ thừa ngoặc đóng. Bài làm tay hay quên kiểm tra cuối cùng.` },
      { h: 'Tìm đường ra mê cung', f: 'mn_mecung', r: [['L', 49, 51]], m: r`Loang từ chỗ đứng ra bốn phía. Hàng đợi bảo đảm ô cách 1 bước được xét hết rồi mới tới ô cách 2 bước. Vì vậy **lần đầu ra được là đường ngắn nhất**.

Mỗi phần tử trong Q gồm hàng, cột, số bước. Một ô được đưa vào khi:

- không phải tường,
- chưa đánh dấu.

Đánh dấu **ngay lúc đưa vào** hàng đợi, đừng đợi tới lúc lấy ra, nếu không một ô sẽ vào hàng nhiều lần.` },
    ] },
    cay: { hook: 'Thư mục trong máy tính, gia phả, mục lục sách đều là cây. Gần như mọi thứ trên cây đều viết được bằng đệ quy vài dòng.', p: [
      { h: 'Các từ phải thuộc', f: 'mn_luucay', r: [['L', 52, 53]], m: r`Trên cây ở hình (Hình 6.1 của bài giảng):

- **Gốc**: 4, không có cha.
- **Lá**: 5, 8, 1, 3, 6, 9, không có con.
- **Nút trong**: 4, 2, 7.
- **Anh em**: cùng cha, như 3, 6, 9.
- **Độ cao** của nút: số nút trên đường dài nhất từ nút đó xuống lá. Lá cao 1, gốc 4 cao 3.
- **Độ sâu** của nút: số nút trên đường từ gốc tới nó. Gốc sâu 1.

Một số sách đếm theo số **cạnh** nên kém 1. Làm bài môn này thì đếm theo số nút.

Mỗi nút lưu hai con trỏ: con trái nhất và em bên phải. Nhờ vậy nút có bao nhiêu con cũng được.` },
      { h: 'Ba cách duyệt', f: 'mn_duyet', r: [['L', 54, 55]], m: r`Khác nhau ở **lúc nào thăm nút r**:

- **Trước** (PreOrder): r, rồi các con từ trái sang.
- **Giữa** (InOrder): con trái nhất, r, rồi các con còn lại.
- **Sau** (PostOrder): mọi con, rồi r.

Kết quả với cây ở hình:

| Duyệt | Dãy |
|---|---|
| Trước | 4 2 5 8 1 7 3 6 9 |
| Giữa | 5 2 8 4 1 3 7 6 9 |
| Sau | 5 8 2 1 3 6 9 7 4 |

Mẹo kiểm tra: gốc đứng **đầu** ở duyệt trước, đứng **cuối** ở duyệt sau.` },
      { h: 'Tính toán trên cây', f: 'mn_dem', r: [['L', 55, 57]], m: r`Mẫu chung: cây rỗng trả về 0, duyệt các con, gộp kết quả.

~~~
CountNode(r):
  if r = NULL: return 0
  s = 1
  p = r.leftMostChild
  while p ≠ NULL:
    s = s + CountNode(p)
    p = p.rightSibling
  return s
~~~

- **CountNode**: 1 cộng tổng của các con.
- **CountLeafNode**: là lá thì 1, không thì tổng của các con, **không** cộng thêm 1.
- **Height**: 1 cộng số lớn nhất của các con.

Mỗi nút thăm một lần nên $O(n)$.` },
    ] },
    sx: { hook: 'Sáu thuật toán cùng xếp một dãy. Đề hay cho một dãy ngắn và bắt viết trạng thái sau từng bước, nên cứ làm quen với dãy 5, 3, 8, 4, 1, 9.', p: [
      { h: 'Lựa chọn, chèn, nổi bọt', f: 'mn_sapxep', r: [['L', 58, 60]], m: r`- **Lựa chọn**: lượt k tìm số nhỏ nhất từ vị trí k trở đi, đổi về vị trí k.
- **Chèn**: phần đầu đã xếp, cầm số tiếp theo, dời các số lớn hơn sang phải, đặt vào chỗ trống.
- **Nổi bọt**: đi từ trái sang, cặp kề nhau ngược thì đổi. Một lượt không đổi lần nào thì dừng.

Cả ba đều $O(n^2)$ ở trường hợp tồi nhất. Chèn và nổi bọt chỉ $O(n)$ khi dãy đã xếp sẵn, còn lựa chọn thì lúc nào cũng $O(n^2)$.

Bài giảng trang 58, mục sắp xếp lựa chọn có chỗ viết nhầm tên thành "sắp xếp chèn".` },
      { h: 'Sắp xếp trộn', f: 'mn_tron', r: [['L', 60, 62]], m: r`Chia đôi tới khi còn một số, rồi trộn hai nửa đã xếp.

**Trộn**: so hai số đứng đầu hai nửa, lấy số nhỏ hơn sang mảng phụ. Một nửa hết thì chép nốt nửa kia.

$T(n)=2T(n/2)+cn$ nên luôn $\Theta(n\log n)$, với mọi dãy. Cái giá là cần thêm **mảng phụ** cỡ n.

Chỗ chia là $M=\lfloor(L+R)/2\rfloor$, nên đoạn 1 đến 3 chia thành 1–2 và 3.` },
      { h: 'Sắp xếp nhanh', f: 'mn_nhanh', r: [['L', 62, 63]], m: r`Chọn một số làm **trụ**, dồn số nhỏ hơn trụ sang trái, còn lại sang phải, rồi xếp tiếp hai bên.

Phân đoạn theo bài giảng:

1. Trụ là phần tử ở **giữa** đoạn, đổi nó xuống cuối.
2. ´storeIndex´ bắt đầu ở đầu đoạn.
3. Duyệt từ trái: số **nhỏ hơn** trụ thì đổi về ´storeIndex´, tăng ´storeIndex´.
4. Đổi trụ từ cuối về ´storeIndex´.

Trung bình $O(n\log n)$. Tồi nhất $O(n^2)$ khi trụ luôn là số nhỏ nhất hoặc lớn nhất.

**Dễ nhầm**: sách khác lấy trụ ở đầu hoặc cuối. Đề bảo theo thuật toán nào thì dùng đúng thuật toán đó.` },
      { h: 'Sắp xếp vun đống', f: 'mn_dong', r: [['L', 63, 66]], m: r`**Max-heap**: cây gần đầy, cha không nhỏ hơn con. Lưu trong dãy đánh số từ 1:

- con của $i$ là $2i$ và $2i+1$,
- cha của $i$ là $\lfloor i/2\rfloor$.

Các bước:

1. **Vun đống ban đầu**: gọi Heapify từ $\lfloor n/2\rfloor$ về 1.
2. Đổi gốc (số lớn nhất) với số cuối, thu ngắn đống đi 1.
3. Heapify lại từ gốc. Lặp bước 2.

Heapify: đổi với con **lớn nhất** nếu con lớn hơn cha, rồi đi tiếp xuống.

Luôn $O(n\log n)$ và không cần mảng phụ.

Đầu trang 64 ghi con là 2i + 1 và 2i + 2. Đó là khi đánh số từ 0. Thuật toán 7.8 dùng 2i và 2i + 1.` },
      { h: 'So sánh', r: [['L', 58, 66]], m: r`| Thuật toán | Tốt nhất | Tồi nhất | Mảng phụ |
|---|---|---|---|
| Lựa chọn | $n^2$ | $n^2$ | không |
| Chèn | $n$ | $n^2$ | không |
| Nổi bọt | $n$ | $n^2$ | không |
| Trộn | $n\log n$ | $n\log n$ | có |
| Nhanh | $n\log n$ | $n^2$ | không |
| Vun đống | $n\log n$ | $n\log n$ | không |

Dãy gần như đã xếp: dùng chèn. Cần chắc chắn nhanh với mọi dãy: trộn hoặc vun đống.` },
    ] },
    bst: { hook: 'Dãy đã xếp thì tìm rất nhanh nhưng thêm bớt thì chậm. Cây nhị phân tìm kiếm giữ thứ tự mà vẫn thêm bớt được.', p: [
      { h: 'Tìm tuần tự và tìm nhị phân', f: 'mn_timnp', r: [['L', 67, 68]], m: r`**Tuần tự**: xem từng khóa, $O(N)$. Dãy thế nào cũng dùng được.

**Nhị phân**: dãy phải **tăng dần**. So với phần tử giữa $m=\lfloor(L+R)/2\rfloor$:

- bằng K: xong,
- nhỏ hơn K: tìm từ m + 1 đến R,
- lớn hơn K: tìm từ L đến m − 1.

$L>R$ thì không có, trả về −1.

Mỗi lần còn một nửa nên $O(\log N)$. Một triệu khóa chỉ cần khoảng 20 lần so.` },
      { h: 'Cây nhị phân tìm kiếm', f: 'mn_bstchen', r: [['L', 69, 71]], m: r`Với **mọi** nút r: mọi khóa ở cây con trái **nhỏ hơn** r, mọi khóa ở cây con phải **lớn hơn** r.

Tìm và chèn đi cùng một đường: nhỏ hơn sang trái, lớn hơn sang phải. Gặp NULL thì chèn vào đó. Khóa đã có thì không làm gì.

Tốn $O(h)$ với h là độ cao. Chèn các khóa đã tăng dần thì cây thành một đường thẳng, $h=n$.

Duyệt giữa cây này cho dãy **tăng dần**. Dùng nó để kiểm tra bài làm.` },
      { h: 'Xóa một nút', f: 'mn_bstxoa', r: [['L', 71, 73]], m: r`Tìm tới nút r cần xóa, rồi:

1. **Không có con phải**: thay r bằng con trái của nó.
2. **Có con phải**: tìm nút p nhỏ nhất bên phải (sang phải một bước, rồi đi trái hết cỡ). Chép khóa của p vào r, rồi bỏ nút p.

Khi bỏ p, con phải của p (nếu có) được nối vào cha pp của p. Nếu p là con phải trực tiếp của r thì ´r.rightChild = p.rightChild´.

Lá cũng là trường hợp 1: thay bằng NULL.

Trang 72 viết vòng lặp chạy "cho đến khi p.leftChild khác NULL". Đúng ra là **trong khi** p.leftChild khác NULL, như Thuật toán 8.5.` },
    ] },
    rb: { hook: 'Cây tìm kiếm có thể lệch thành đường thẳng. Cây đỏ đen tự sửa để không bao giờ lệch quá. Bảng băm thì bỏ hẳn thứ tự để đổi lấy tốc độ.', p: [
      { h: 'Năm quy tắc của cây đỏ đen', r: [['L', 73, 75]], m: r`1. Mỗi nút màu đỏ hoặc đen.
2. Gốc màu đen.
3. Mọi lá (NULL) coi là màu đen.
4. Nút **đỏ** thì hai con phải **đen**: không có hai nút đỏ liền nhau.
5. Từ một nút tới mọi lá bên dưới, số nút **đen** bằng nhau. Số này, không tính nút x, gọi là chiều cao đen $bh(x)$.

Hệ quả: đường dài nhất không quá gấp đôi đường ngắn nhất, nên độ cao là $O(\log n)$, và tìm, chèn, xóa đều $O(\log n)$.` },
      { h: 'Phép xoay', f: 'mn_xoay', r: [['L', 75, 77]], m: r`Xoay đổi hình dạng cây mà **không đổi thứ tự** trái sang phải.

- **Xoay trái quanh x**: con phải y lên làm cha của x. Con trái cũ của y thành con phải của x.
- **Xoay phải quanh y**: con trái x lên làm cha của y. Con phải cũ của x thành con trái của y.

Chỉ đổi vài con trỏ nên $O(1)$.

Trang 76 tả xoay phải là "con trái của y sẽ là con phải của x". Hiểu đúng: con trái **mới** của y là con phải **cũ** của x, như dòng 2 của Thuật toán 8.7.` },
      { h: 'Chèn vào cây đỏ đen', f: 'mn_doden', r: [['L', 75, 81]], m: r`Chèn như cây tìm kiếm thường, tô **đỏ**, rồi sửa nếu cha cũng đỏ. Gọi z nút mới, p cha, g ông, u chú.

| Trường hợp | Làm |
|---|---|
| 1. Cây rỗng | z là gốc, tô đen |
| 2. p đen | không làm gì |
| 3.1. p đỏ, u đỏ | p, u thành đen, g thành đỏ, xét tiếp g |
| 3.2. p đỏ, u đen, **thẳng hàng** | xoay quanh g, đổi màu p và g |
| 3.2. p đỏ, u đen, **gãy khúc** | xoay quanh p cho thẳng, rồi như trên |

"Thẳng hàng" là 3.2.1 (phải, phải) và 3.2.3 (trái, trái). "Gãy khúc" là 3.2.2 (phải, trái) và 3.2.4 (trái, phải). Không có chú thì coi chú là đen.

Gốc luôn tô lại thành đen ở cuối.` },
      { h: 'Bảng băm và cách tạo chuỗi', f: 'mn_chuoi', r: [['L', 82, 83]], m: r`Hàm băm $h(k)$ cho biết khóa k nằm ở slot nào. Tìm khóa chỉ cần tính h rồi tới thẳng đó, trung bình gần $O(1)$.

**Xung đột**: hai khóa khác nhau có cùng giá trị h. Cách một là **tạo chuỗi**: mỗi slot giữ một danh sách các khóa rơi vào nó.

Tồi nhất mọi khóa vào cùng một slot, tìm kiếm thành $O(n)$.` },
      { h: 'Địa chỉ mở', f: 'mn_diachimo', r: [['L', 83, 84]], m: r`Cách hai: khóa nằm ngay trong bảng. Slot đã có khóa thì **dò** sang slot khác theo thứ tự $h(k,0),h(k,1),\dots$

- Tuyến tính: $(h_1(k)+i)\;\mathrm{mod}\;m$. Dễ dồn thành cụm dài.
- Toàn phương: $(h_1(k)+c_1i+c_2i^2)\;\mathrm{mod}\;m$.
- Băm kép: $(h_1(k)+i\,h_2(k))\;\mathrm{mod}\;m$. Rải đều nhất.

Tìm thì dò **đúng thứ tự lúc chèn**, tới khi gặp khóa. Gặp slot trống nghĩa là khóa không có trong bảng (khi chưa từng xóa khóa nào). Thuật toán 8.11 không dừng ở slot trống mà dò đủ m lần, vẫn đúng nhưng chậm hơn.` },
    ] },
    dt: { hook: 'Đồ thị là các điểm và các đường nối. Hai cách đi qua hết các đỉnh, DFS và BFS, là nền của gần như mọi bài đồ thị.', p: [
      { h: 'Khái niệm cần nhớ', r: [['L', 85, 86]], m: r`- **Vô hướng**: cạnh đi được hai chiều. **Có hướng**: cung chỉ đi một chiều.
- **Bậc** của đỉnh: số cạnh nối với nó.
- **Đồ thị con**: lấy một phần đỉnh và một phần cạnh của đồ thị ban đầu.
- **Liên thông**: hai đỉnh bất kỳ đều có đường đi tới nhau.
- Đồ thị có hướng: **liên thông mạnh** nếu đi được theo đúng chiều cung giữa mọi cặp đỉnh. **Liên thông yếu** nếu bỏ chiều đi thì liên thông.` },
      { h: 'Lưu đồ thị bằng danh sách kề', f: 'mn_ke', r: [['L', 87, 89]], m: r`Mỗi đỉnh u giữ danh sách $A[u]$ các đỉnh kề với nó. Đồ thị vô hướng thì cạnh (u, v) phải ghi vào **cả** $A[u]$ và $A[v]$.

Tổng độ dài các danh sách là $2|E|$ với đồ thị vô hướng, $|E|$ với đồ thị có hướng.

Chú ý khi làm tay theo Mã nguồn 9.1: hàm ´addNode´ thêm vào **đầu** danh sách, nên đỉnh nhập sau được xét trước. Hình trong bài này xét đỉnh kề từ nhỏ tới lớn.` },
      { h: 'DFS và BFS', f: 'mn_dfsbfs', r: [['L', 87, 91]], m: r`**DFS**, theo chiều sâu: tới u thì đánh dấu, gặp đỉnh kề chưa thăm thì đi ngay vào đó, hết đường mới quay lại.

~~~
DFS(G, u):
  visited[u] = true
  for v in A[u]:
    if not visited[v]: DFS(G, v)
~~~

**BFS**, theo chiều rộng: dùng **hàng đợi**, thăm hết các đỉnh gần rồi mới tới đỉnh xa.

Cả hai tốn $O(|V|+|E|)$. BFS cho đường ít cạnh nhất từ đỉnh xuất phát.` },
      { h: 'Đếm thành phần liên thông', r: [['L', 86, 88]], m: r`Một lần gọi DFS(u) chỉ thăm các đỉnh **cùng thành phần** với u. Vì vậy duyệt cả đồ thị phải có vòng ngoài:

~~~
dem = 0
for u in V:
  if not visited[u]:
    dem = dem + 1
    DFS(G, u)
~~~

Số lần gọi từ vòng ngoài chính là số thành phần liên thông. Ở hình trên là 2: {1, 2, 3, 4, 5, 6} và {7}.` },
    ] },
    kd: { hook: 'Nối mọi thành phố với ít dây nhất, và tìm đường ngắn nhất giữa hai thành phố. Hai bài khác nhau, mỗi bài có một thuật toán tham lam chứng minh được là đúng.', p: [
      { h: 'Cây khung nhỏ nhất và Kruskal', f: 'mn_kruskal', r: [['L', 91, 93]], m: r`**Cây khung**: lấy một số cạnh sao cho mọi đỉnh nối được với nhau và không có chu trình. $|V|$ đỉnh thì có đúng $|V|-1$ cạnh.

**Kruskal**:

1. Xếp các cạnh theo trọng số tăng dần.
2. Xét từng cạnh: không tạo chu trình thì lấy.
3. Đủ $|V|-1$ cạnh thì dừng. Hết cạnh mà chưa đủ thì đồ thị không liên thông.

Hai đầu cạnh **đã cùng một tập** thì thêm vào sẽ thành chu trình.` },
      { h: 'Tập không giao nhau', f: 'mn_dsu', r: [['L', 93, 96]], m: r`Mỗi tập là một cây, gốc là đại diện. $p[x]$ là cha, $r[x]$ là hạng.

**FindSet(v)**: đi lên gốc, đồng thời gắn các nút trên đường thẳng vào gốc (nén đường).

~~~
FindSet(v):
  if v ≠ p[v]: p[v] = FindSet(p[v])
  return p[v]
~~~

**Link(x, y)**, x và y là hai **gốc**: gốc hạng thấp hơn làm con của gốc hạng cao hơn. Hạng bằng nhau thì x làm con của y và $r[y]$ tăng 1.

Dùng trong Kruskal: ´ru = FindSet(u)´, ´rv = FindSet(v)´. Khác nhau thì lấy cạnh và gọi ´Link(ru, rv)´.` },
      { h: 'Dijkstra', f: 'mn_dijkstra', r: [['L', 96, 98]], m: r`Đường ngắn nhất từ s tới t, trọng số **không âm**.

- $d[v]$: độ dài đường tốt nhất tới v **đã biết**. Lúc đầu $d[s]=0$, còn lại $\infty$.
- F: các đỉnh chưa chốt.

Lặp:

1. Lấy u trong F có $d[u]$ nhỏ nhất, bỏ khỏi F. u đã chốt. u = t thì dừng.
2. Với mỗi cung $u\to v$: nếu $d[v]>d[u]+c(u,v)$ thì cập nhật.

Khi làm bài, lập bảng mỗi dòng một bước như hình. Muốn biết đường đi thì ghi thêm đỉnh đứng trước.

**Ví dụ bài giảng** Hình 9.7: đường 1 → 4 → 5 dài $19+78=97$.` },
      { h: 'Hàng đợi ưu tiên bằng Min-Heap', f: 'mn_minheap', r: [['L', 98, 101]], m: r`Bước lấy đỉnh có d nhỏ nhất làm chậm Dijkstra. Min-Heap làm việc đó trong $O(\log n)$. Phần tử nhỏ nhất luôn ở gốc.

Đánh số từ **0**: cha của $i$ là $\lfloor(i-1)/2\rfloor$, con là $2i+1$ và $2i+2$. (Phần sắp xếp vun đống đánh số từ 1, đừng lẫn.)

- **push**: đặt vào cuối, nhỏ hơn cha thì đổi lên (UpHeap). Đỉnh đã có trong đống thì sửa khóa rồi đưa lên hoặc xuống.
- **deleteMin**: lấy gốc ra, đưa phần tử cuối lên gốc, đổi xuống với con **nhỏ nhất** (DownHeap).` },
      { h: 'Dijkstra dùng hàng đợi ưu tiên', r: [['L', 101, 102]], m: r`Thuật toán 9.10: lúc đầu hàng đợi chỉ có $(s,0)$. Mỗi bước ´deleteMin´ lấy ra đỉnh u, mỗi lần $d[v]$ giảm thì ´push(v, d[v])´: v chưa có thì thêm vào, có rồi thì sửa khóa.

Mỗi đỉnh lấy ra một lần, mỗi cung sửa khóa nhiều nhất một lần, mỗi thao tác $O(\log|V|)$. Bài giảng ghi độ phức tạp $O(|V|+|E|\log|V|)$.

Cách quét tìm nhỏ nhất ở phần trước tốn $O(|V|^2)$. Đồ thị thưa thì hàng đợi ưu tiên nhanh hơn nhiều.` },
    ] },
  });

  STUDY.formulas('MNCTDL', {
    cx: [
      ['cx1', 'Câu lệnh cơ bản', 'Thời gian chạy là hằng số, không phụ thuộc kích thước dữ liệu', '', 'Đếm thời gian tính', 1],
      ['cx2', 'O, Ω, Θ', r`O: chặn trên. $\Omega$: chặn dưới. $\Theta$: cả hai`, r`$f=O(g)$ khi $0\le f\le cg$ với mọi $n\ge n_0$`, 'So tốc độ tăng', 1],
      ['cx3', 'Thứ tự tăng', r`$1<\log n<n<n\log n<n^2<n^3<2^n<n!$`, '', 'Xếp các hàm theo độ tăng', 1],
      ['cx4', 'While chạy n lần', 'Thân n lần, phép so sánh n + 1 lần', '', 'Đếm chính xác'],
    ],
    dq: [
      ['dq1', 'Hai phần của đệ quy', 'Trường hợp cơ sở và bước gọi với bài toán nhỏ hơn', '', 'Viết hàm đệ quy', 1],
      ['dq2', 'Tổ hợp', r`$C(k,n)=C(k-1,n-1)+C(k,n-1)$`, r`$k=0$ hoặc $k=n$ thì bằng 1`, 'Viết hàm, vẽ cây lời gọi', 1],
      ['dq3', 'Đệ quy có nhớ', 'Ô chưa tính thì tính và ghi vào bảng, đã tính thì đọc ra', '', 'Khi lời gọi bị lặp', 1],
    ],
    ql: [
      ['ql1', 'Khung Try(k)', 'Thử từng v: check, gán, cập nhật, (k = n thì in, không thì Try(k + 1)), khôi phục', '', 'Mọi bài liệt kê', 1],
      ['ql2', 'Hoán vị', '`mark[v] = 1` trước khi gọi tiếp, `mark[v] = 0` sau khi gọi', '', 'Mỗi giá trị dùng một lần', 1],
      ['ql3', 'Tổng bằng M', r`$1\le v\le M-T-(n-k)$`, 'T là tổng đã điền', 'Nghiệm nguyên dương'],
      ['ql4', 'Cận dưới của người du lịch', r`$g=f+C_m(n-k+1)$, cắt khi $g\ge f_{min}$`, r`$C_m$ là khoảng cách nhỏ nhất`, 'Nhánh và cận', 1],
    ],
    tt: [
      ['tt1', 'Tham lam', 'Mỗi bước lấy cái tốt nhất lúc đó, không quay lại', 'Không phải lúc nào cũng tối ưu', 'Nhận dạng', 1],
      ['tt2', 'Chọn đoạn', r`Xếp theo **mút phải**, lấy đoạn có $a_i>last$`, r`$O(n\log n)$`, 'Nhiều đoạn không giao nhau nhất', 1],
      ['tt3', 'Dãy con cực đại, chia để trị', r`$\max(ML,MR,M2L+M2R)$`, 'M2L kết thúc ở chỗ chia, M2R bắt đầu ngay sau đó', r`$\Theta(n\log n)$`, 1],
      ['tt4', 'Định lý thợ', r`So a với $b^k$: lớn hơn $n^{\log_ba}$, bằng $n^k\log n$, nhỏ hơn $n^k$`, r`$T(n)=aT(n/b)+cn^k$`, 'Độ phức tạp chia để trị', 1],
    ],
    qh: [
      ['qh1', 'Dãy con cực đại', r`$S(i)=a_i+\max(S(i-1),0)$`, 'S(i) kết thúc đúng tại i. Đáp án là S lớn nhất', r`$O(n)$`, 1],
      ['qh2', 'Dãy con chung dài nhất', r`Bằng nhau: chéo + 1. Khác nhau: max(trên, trái)`, 'Hàng 0, cột 0 bằng 0', r`$O(nm)$`, 1],
      ['qh3', 'Truy vết', 'Từ ô cuối: D nhận ký tự và đi chéo, U đi lên, L sang trái', 'Trên và trái bằng nhau thì sang trái (theo bài giảng)', 'In ra dãy con chung', 1],
    ],
    ll: [
      ['ll1', 'Duyệt', '`p = h`, lặp khi `p ≠ NULL`: thăm p, `p = p.next`', '', r`$O(n)$`, 1],
      ['ll2', 'Thêm cuối', 'Lặp khi `p.next ≠ NULL`, rồi `p.next` = nút mới', 'Danh sách rỗng thì trả về nút mới', r`$O(n)$`, 1],
      ['ll3', 'Thêm đầu', '`q.next = h`, trả về q', '', r`$O(1)$`, 1],
      ['ll4', 'Đảo ngược', '`np = p.next`, `p.next = pp`, `pp = p`, `p = np`', 'Trả về pp', 'Bài viết mã', 1],
    ],
    sq: [
      ['sq1', 'Ngăn xếp', 'Vào sau ra trước (LIFO)', '', 'Ngoặc, truy vết, đệ quy', 1],
      ['sq2', 'Hàng đợi', 'Vào trước ra trước (FIFO)', '', 'Loang, BFS', 1],
      ['sq3', 'Kiểm tra ngoặc', 'Mở thì push, đóng thì pop và so. Cuối cùng ngăn xếp phải rỗng', '', 'Dãy ngoặc cân xứng', 1],
      ['sq4', 'Mê cung', 'Đánh dấu ngay khi đưa vào hàng đợi', 'Lần đầu ra được là ngắn nhất', 'Số bước ít nhất'],
    ],
    cay: [
      ['cay1', 'Duyệt trước, giữa, sau', 'Trước: r rồi các con. Giữa: con trái nhất, r, các con còn lại. Sau: các con rồi r', '', 'Viết dãy duyệt', 1],
      ['cay2', 'Độ cao', r`$1+\max$ độ cao các con, lá bằng 1`, 'Môn này đếm theo số nút', 'Viết hàm Height', 1],
      ['cay3', 'Đếm nút, đếm lá', r`Nút: $1+\sum$. Lá: là lá thì 1, không thì $\sum$`, r`$\sum$ là tổng của các con`, 'Viết hàm đệ quy', 1],
      ['cay4', 'Lưu cây', 'leftMostChild và rightSibling', '', 'Cây có số con tùy ý'],
    ],
    sx: [
      ['sx1', 'Lựa chọn', 'Lượt k: đổi số nhỏ nhất từ k trở đi về vị trí k', r`Luôn $O(n^2)$`, 'Viết từng lượt', 1],
      ['sx2', 'Chèn', 'Cầm a[k], dời số lớn hơn sang phải, đặt vào', r`Tốt nhất $O(n)$, tồi nhất $O(n^2)$`, 'Dãy gần đã xếp', 1],
      ['sx3', 'Trộn', 'Chia đôi, xếp hai nửa, trộn bằng mảng phụ', r`Luôn $\Theta(n\log n)$`, '', 1],
      ['sx4', 'Nhanh', 'Trụ giữa đoạn đổi xuống cuối, dồn số nhỏ hơn về storeIndex, đổi trụ về', r`Trung bình $n\log n$, tồi nhất $n^2$`, 'Viết từng bước phân đoạn', 1],
      ['sx5', 'Vun đống', r`Heapify từ $\lfloor n/2\rfloor$ về 1, rồi đổi gốc với cuối và vun lại`, r`Con của i: $2i$, $2i+1$ (đánh số từ 1)`, r`Luôn $O(n\log n)$`, 1],
    ],
    bst: [
      ['bst1', 'Tìm nhị phân', r`$m=\lfloor(L+R)/2\rfloor$, bỏ nửa không chứa K`, 'Dãy phải tăng dần', r`$O(\log N)$`, 1],
      ['bst2', 'Tính chất cây tìm kiếm', 'Trái nhỏ hơn r, phải lớn hơn r, đúng với mọi nút', 'Duyệt giữa ra dãy tăng', 'Kiểm tra bài làm', 1],
      ['bst3', 'Xóa nút', 'Không có con phải: kéo con trái lên. Có con phải: thay bằng nút nhỏ nhất bên phải', '', 'Vẽ cây sau khi xóa', 1],
    ],
    rb: [
      ['rb1', 'Quy tắc đỏ đen', 'Gốc đen. Không có hai nút đỏ liền nhau. Mọi đường xuống lá có cùng số nút đen', '', 'Kiểm tra cây', 1],
      ['rb2', 'Chú đỏ', 'Cha và chú thành đen, ông thành đỏ, xét tiếp ông', 'Trường hợp 3.1', 'Chèn vào cây đỏ đen', 1],
      ['rb3', 'Chú đen', 'Gãy khúc thì xoay quanh cha cho thẳng. Thẳng rồi thì xoay quanh ông, đổi màu cha và ông', 'Trường hợp 3.2', 'Chèn vào cây đỏ đen', 1],
      ['rb4', 'Dò trong bảng băm', r`Tuyến tính $+i$. Toàn phương $+c_1i+c_2i^2$. Băm kép $+i\,h_2(k)$`, r`Đều cộng vào $h_1(k)$ rồi mod m`, 'Địa chỉ mở', 1],
      ['rb5', 'Tạo chuỗi', 'Các khóa cùng giá trị h nằm chung một danh sách', '', 'Xử lý xung đột'],
    ],
    dt: [
      ['dt1', 'DFS', 'Đệ quy: đánh dấu u, gọi tiếp với đỉnh kề chưa thăm', r`$O(|V|+|E|)$`, 'Đi sâu', 1],
      ['dt2', 'BFS', 'Hàng đợi: lấy v ra, đưa đỉnh kề chưa thăm vào và đánh dấu', r`$O(|V|+|E|)$`, 'Đường ít cạnh nhất', 1],
      ['dt3', 'Số thành phần liên thông', 'Số lần gọi DFS từ vòng lặp ngoài', '', 'Đồ thị vô hướng', 1],
      ['dt4', 'Liên thông mạnh, yếu', 'Mạnh: đi được theo chiều cung giữa mọi cặp. Yếu: bỏ chiều thì liên thông', '', 'Đồ thị có hướng'],
    ],
    kd: [
      ['kd1', 'Kruskal', r`Xếp cạnh tăng dần, lấy cạnh có hai đầu khác tập, đủ $|V|-1$ cạnh thì dừng`, '', 'Cây khung nhỏ nhất', 1],
      ['kd2', 'FindSet và Link', 'FindSet: lên gốc và nén đường. Link: hạng thấp làm con hạng cao', 'Bằng hạng thì x làm con của y, r[y] tăng 1', 'Kiểm tra chu trình', 1],
      ['kd3', 'Dijkstra', r`Lấy u có d nhỏ nhất, cập nhật $d[v]=\min(d[v],\,d[u]+c(u,v))$`, 'Trọng số không âm', 'Đường ngắn nhất', 1],
      ['kd4', 'Min-Heap', 'push: đặt cuối rồi lên. deleteMin: cuối lên gốc rồi xuống theo con nhỏ nhất', r`Đánh số từ 0: cha $(i-1)/2$, con $2i+1$, $2i+2$`, 'Hàng đợi ưu tiên', 1],
    ],
  });
}
