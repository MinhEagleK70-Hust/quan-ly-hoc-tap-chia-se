/* Tính toán khoa học (Minh Nê): 14 bài học của tab Lộ trình và thẻ của tab Cần nhớ, giao diện ở js/lesson.js. Soạn từ slide, r là chỗ xem lại trong slide.
   "Ví dụ slide" lấy số liệu từ slide, "Ví dụ tự soạn" do app soạn. Hình fb_... là bài chạy từng bước trong mn-ttkh-dienbang.js, hình tk_... ở mn-ttkh-hinh.js.
   Chỗ slide in nhầm thì bài học dùng số đúng và ghi rõ trang. ~~~ mở và đóng khối mã, ´mã´ là chữ kiểu mã. */
{
  const r = (s, ...v) => String.raw(s, ...v).replace(/´/g, '`');

  STUDY.lessons('MNTTKH', {
    ss: { hook: 'Máy tính chỉ giữ được hữu hạn chữ số, nên gần như kết quả nào cũng có sai số. Bài này trả lời hai câu: sai số từ đâu ra, và sai bao nhiêu thì chấp nhận được.', p: [
      { h: 'Bốn nguồn sai số', f: 'tk_nguon', r: [['c0', 8, 9]], m: r`Cứ hỏi "sai ở khâu nào" là phân loại được:

- **Dữ liệu đầu vào**: số đo hoặc kết quả của phép tính trước đã sai sẵn.
- **Mô hình**: ta lý tưởng hóa bài toán, ví dụ coi Trái Đất tròn đều.
- **Rút gọn**: phải ngắt một quá trình vô hạn, ví dụ chỉ cộng 10 số hạng của một chuỗi.
- **Làm tròn**: máy chỉ lưu được hữu hạn chữ số.` },
      { h: 'Sai số tuyệt đối, tương đối và số chữ số đúng', f: 'fb_sai_so', r: [['c0', 10, 11]], m: r`Gọi $x$ là số đúng, $\hat x$ là xấp xỉ.

- Sai số tuyệt đối: $|\hat x-x|$.
- Sai số tương đối: $\delta=\dfrac{|\hat x-x|}{|x|}$ với $x\ne0$.

Lệch 1 cm khi đo cây bút là nhiều, khi đo con đường thì chẳng đáng kể. Vì vậy thường so bằng sai số tương đối.

Xấp xỉ đúng tương đối đến **r chữ số** khi

$$0{,}5\cdot10^{-r}<\delta\le5\cdot10^{-r}$$

Hình bên dưới là ví dụ slide với $\pi$: cả ba số 3,1419; 3,1421; 3,143 đều cho $r=4$.` },
      { h: 'Điều kiện của bài toán', f: 'tk_dk', r: [['c0', 12, 12]], m: r`Điều kiện là chuyện của **bài toán**, chưa nói tới cách giải.

- **Điều kiện tốt**: dữ liệu sai ít thì lời giải sai ít.
- **Điều kiện tồi**: dữ liệu sai ít mà lời giải sai nhiều.

Gặp bài toán điều kiện tồi thì thuật toán hay tới đâu cũng khó cứu. Bài 3 sẽ đo điều kiện bằng một con số.` },
      { h: 'Độ chính xác của máy và ổn định số', r: [['c0', 13, 17]], m: r`Máy lưu $x$ thành $fl(x)$, một số gần đó, với

$$\frac{|fl(x)-x|}{|x|}\le\varepsilon_M$$

$\varepsilon_M$ là **độ chính xác của máy**, khoảng $2\cdot10^{-16}$ với số thực 8 byte.

**Ổn định số** là chuyện của **thuật toán**: thuật toán không ổn định thì sai số làm tròn nhỏ có thể phình thành sai số lớn trong kết quả.

| Khái niệm | Nói về | Hỏi câu gì |
|---|---|---|
| Điều kiện | bài toán | Dữ liệu lệch ít thì lời giải lệch bao nhiêu? |
| Ổn định | thuật toán | Làm tròn dọc đường có bị phóng to không? |

Slide kể ba sự cố thật: tên lửa Patriot, tên lửa Ariane 5 và lỗi chia của chip Pentium.` },
    ] },
    ge: { hook: 'Hệ phương trình lớn vẫn giải theo đúng cách học ở phổ thông: khử dần từng ẩn. Điều mới là chọn dòng nào để khử, và ghi lại các bước để dùng lại.', p: [
      { h: 'Khử xuôi rồi thế ngược', f: 'fb_gauss', r: [['c2', 20, 24]], m: r`**Khử xuôi**: ở cột $k$, lấy dòng trụ $k$ để làm mọi hệ số bên dưới bằng 0.

$$m=\frac{a_{ik}}{a_{kk}},\qquad \text{dòng } i \leftarrow \text{dòng } i-m\cdot\text{dòng } k$$

$a_{kk}$ gọi là **phần tử trụ**, $m$ gọi là **nhân tử**. Nhớ trừ cả vế phải.

**Thế ngược**: phương trình cuối còn một ẩn, tính ngay, rồi thay dần lên trên.

Kéo thanh ở hình để xem ví dụ slide chạy từng bước. Nghiệm là $(0;-1;1)$.` },
      { h: 'Vì sao phải đổi dòng', r: [['c2', 41, 46]], m: r`Trước khi khử cột $k$, tìm trong cột đó (từ dòng $k$ trở xuống) số có **trị tuyệt đối lớn nhất**, đổi dòng đó lên làm dòng trụ. Slide gọi là **phép xoay**.

**Ví dụ slide.** Hệ có nghiệm đúng $(0;-1;1)$. Máy giả định chỉ giữ 5 chữ số. Sau bước khử đầu, phần tử trụ là $-0{,}001$. Nếu cứ khử tiếp mà không đổi dòng:

- nhân tử là $2{,}5/(-0{,}001)=-2500$, rất lớn,
- $x_3$ ra $0{,}99993$, mới sai chút xíu,
- $x_2$ ra $-1{,}5$, $x_1$ ra $-0{,}35$, sai hẳn.

Trụ lớn nhất thì mọi nhân tử có $|m|\le1$, sai số không bị phóng to.

Slide trang 45 in $x_1=-3{,}5$. Tính lại từ $10x_1-7\cdot(-1{,}5)=7$ được $-0{,}35$, đúng như trang 46.` },
      { h: 'Ma trận hoán vị và ma trận tam giác', f: 'fb_the_nguoc', r: [['c2', 28, 32]], m: r`**Ma trận hoán vị P** là ma trận đơn vị bị đổi thứ tự các dòng. $PX$ đổi **dòng** của X, $XP$ đổi **cột** của X, và $P^{-1}=P^T$.

Viết gọn bằng vectơ: $p=[2\;4\;3\;1]$ nghĩa là dòng 1 của $PX$ lấy từ dòng 2 của X, dòng 2 lấy từ dòng 4, và cứ thế.

**Tam giác trên**: mọi phần tử **dưới** đường chéo chính bằng 0, tức $x_{ij}=0$ khi $i>j$. (Slide trang 30 in $i<j$, đó là điều kiện của tam giác dưới.) Hệ tam giác trên giải bằng thế ngược như hình.` },
      { h: 'Phân tích LU', f: 'fb_lu', r: [['c2', 25, 25], ['c2', 34, 39], ['c2', 57, 57]], m: r`Ghi lại quá trình khử thành ba ma trận:

$$LU=PA$$

- **U**: ma trận tam giác trên thu được sau khi khử.
- **L**: đường chéo bằng 1, phía dưới là các **nhân tử**.
- **P**: các lần đổi dòng.

Giải $Ax=b$ khi đã có L, U, P:

1. $Ly=Pb$, tính từ trên xuống.
2. $Ux=y$, tính từ dưới lên.

Đổi vế phải $b$ thì chỉ làm lại hai bước này, không phải khử lại từ đầu.

**Dễ nhầm:** khi đổi dòng ở bước sau, phải đổi luôn các nhân tử đã ghi ở những dòng đó.` },
      { h: 'Sai số và độ lệch', r: [['c2', 48, 56]], m: r`Có nghiệm tính được $x^*$, đo xem nó tốt không bằng hai cách:

- **Sai số** $e=x-x^*$: lệch bao xa so với nghiệm đúng.
- **Độ lệch** $r=b-Ax^*$: thay vào phương trình thì lệch bao nhiêu.

**Ví dụ slide.** Hệ $0{,}780x_1+0{,}563x_2=0{,}217$ và $0{,}913x_1+0{,}659x_2=0{,}254$ có nghiệm đúng $(1;-1)$. Làm tròn 3 chữ số thì khử Gauss ra $(-0{,}443;\,1{,}000)$.

- Độ lệch chỉ khoảng $0{,}0005$.
- Sai số lại là $(1{,}443;\,-2)$, lớn hơn cả nghiệm. (Slide trang 52 in 1,433.)

Khử Gauss có chọn trụ bảo đảm độ lệch nhỏ. Còn sai số có nhỏ hay không thì tùy **số điều kiện**, học ở bài sau.` },
    ] },
    ch: { hook: 'Hai hệ trông na ná nhau, một hệ giải ra rất tin được, hệ kia chỉ cần vế phải lệch 0,01 là nghiệm đổi hẳn. Số điều kiện cho biết đang gặp hệ nào.', p: [
      { h: 'Chuẩn của vectơ', r: [['c2', 62, 63]], m: r`Chuẩn đo "độ dài" của vectơ. Ba loại hay dùng:

$$\|x\|_1=\sum|x_i|,\quad \|x\|_2=\sqrt{\sum x_i^2},\quad \|x\|_\infty=\max|x_i|$$

Ví dụ $x=(3;-4;0)$: $\|x\|_1=7$, $\|x\|_2=5$, $\|x\|_\infty=4$.

Hàm nào cũng gọi là chuẩn được nếu thỏa ba điều: không âm và chỉ bằng 0 khi $x=0$; $\|\alpha x\|=|\alpha|\,\|x\|$; $\|x+y\|\le\|x\|+\|y\|$.` },
      { h: 'Chuẩn của ma trận', f: 'fb_chuan', r: [['c2', 64, 66]], m: r`Chuẩn ma trận cho biết A kéo dài vectơ **nhiều nhất** bao nhiêu lần: $\|A\|=\max\dfrac{\|Ax\|}{\|x\|}$. Từ đó có $\|Ax\|\le\|A\|\,\|x\|$.

Tính tay thì dùng:

- $\|A\|_\infty$: cộng trị tuyệt đối theo từng **dòng**, lấy tổng lớn nhất.
- $\|A\|_1$: cộng trị tuyệt đối theo từng **cột**, lấy tổng lớn nhất.
- $\|A\|_F=\sqrt{\sum a_{ij}^2}$: chuẩn Frobenius.

Mẹo nhớ: số 1 đứng thẳng như cột, dấu $\infty$ nằm ngang như dòng.` },
      { h: 'Số điều kiện', f: 'tk_dk', r: [['c2', 67, 70]], m: r`$$\mathrm{cond}(A)=\|A\|\cdot\|A^{-1}\|$$

Quy ước bằng $\infty$ khi A suy biến. Số này càng lớn thì A càng gần suy biến, hệ càng khó tin. (Slide trang 68 viết "ma trận càng lớn", ý đúng là **số điều kiện** càng lớn.)

Các tính chất hay hỏi:

- $\mathrm{cond}(A)\ge1$, $\mathrm{cond}(I)=1$, $\mathrm{cond}(P)=1$ với P hoán vị.
- $\mathrm{cond}(\alpha A)=\mathrm{cond}(A)$ với $\alpha\ne0$.
- Ma trận đường chéo: $\dfrac{\max|d_i|}{\min|d_i|}$.

**Định thức nhỏ không có nghĩa là gần suy biến.** $0{,}01I$ có định thức rất nhỏ mà số điều kiện vẫn bằng 1.` },
      { h: 'Ước lượng sai số của nghiệm', f: 'fb_cond', r: [['c2', 71, 76]], m: r`Vế phải $b$ lệch đi $\Delta b$ thì nghiệm lệch $\Delta x$ với

$$\frac{\|\Delta x\|}{\|x\|}\le\mathrm{cond}(A)\,\frac{\|\Delta b\|}{\|b\|}$$

Cách chứng minh ngắn: $b=Ax$ cho $\|b\|\le\|A\|\|x\|$; $\Delta x=A^{-1}\Delta b$ cho $\|\Delta x\|\le\|A^{-1}\|\|\Delta b\|$. Nhân hai vế với nhau.

Dữ liệu đúng tới độ chính xác máy thì nghiệm mất khoảng $\log_{10}\mathrm{cond}(A)$ chữ số.

**Ví dụ slide 16.** $A=\begin{pmatrix}4{,}1&2{,}8\\9{,}7&6{,}6\end{pmatrix}$. Vế phải đổi từ 4,1 sang 4,11 mà nghiệm nhảy từ $(1;0)$ sang $(0{,}34;\,0{,}97)$. Slide in $\mathrm{cond}_1=2494{,}4$; tính lại là $13{,}8\times163=2249{,}4$.` },
      { h: 'Ứng dụng: mạng điện', x: 1, r: [['c2', 79, 80], ['c2', 82, 82]], m: r`Viết định luật Kirchhoff cho từng mạch vòng thì được một hệ tuyến tính với ẩn là các dòng $i_1,i_2,i_3$. Ma trận hệ số đối xứng: trên đường chéo là tổng điện trở của vòng, ngoài đường chéo là điện trở chung với dấu trừ.

Ngoài LU còn có phân tích **Cholesky** cho ma trận đối xứng xác định dương và phân tích **QR**. Slide chỉ nêu tên để đọc thêm.` },
    ] },
    nh: { hook: 'Có vài điểm đo, muốn biết giá trị ở giữa. Nội suy dựng một đường cong đi qua đúng mọi điểm đó.', p: [
      { h: 'Đa thức nội suy có duy nhất', r: [['c3', 7, 14]], m: r`Cho $N+1$ điểm có hoành độ khác nhau. Có **đúng một** đa thức bậc không quá $N$ đi qua tất cả.

Cách thẳng thừng nhất là đặt ẩn cho các hệ số rồi giải hệ. Ma trận của hệ gọi là ma trận **Vandermonde**, định thức bằng tích các $(x_i-x_j)$ nên khác 0.

**Ví dụ slide.** Ba điểm $(-1;0),(0;1),(1;3)$, đặt $p=a_0+a_1x+a_2x^2$:

- $x=0$: $a_0=1$.
- $x=1$: $a_0+a_1+a_2=3$.
- $x=-1$: $a_0-a_1+a_2=0$.

Ra $a_1=1{,}5$, $a_2=0{,}5$, tức $p_2(x)=1+1{,}5x+0{,}5x^2$.

Cách này tốn cỡ $N^3$ phép tính và dễ sai số khi bậc cao.` },
      { h: 'Hàm cơ sở Lagrange', f: 'tk_co_so', r: [['c3', 16, 18]], m: r`Ý hay của Lagrange: với mỗi nút $i$, dựng sẵn một đa thức $V_i$ **bằng 1 tại $x_i$ và bằng 0 tại các nút khác**.

$$V_i(x)=\prod_{j\ne i}\frac{x-x_j}{x_i-x_j}$$

Khi đó chỉ việc nhân với các giá trị rồi cộng lại:

$$p_N(x)=f_0V_0(x)+f_1V_1(x)+\dots+f_NV_N(x)$$

Mẹo viết nhanh: tử số là tích các $(x-x_j)$ của **nút khác**. Mẫu số chép lại tử số nhưng thay $x$ bằng $x_i$.` },
      { h: 'Tính bằng bảng', f: 'fb_lagrange', r: [['c3', 19, 21]], m: r`Làm tay thì lập bảng: mỗi nút một dòng, tính $V_i(x)$, nhân với $f_i$, cộng cột cuối.

Có một phép thử miễn phí: tổng các $V_i(x)$ luôn bằng 1.

Hàm ´polyinterp´ trong slide làm đúng như vậy: vòng ngoài chạy theo nút $k$, vòng trong nhân dần các thừa số để được $V_k$.` },
      { h: 'Sai số nội suy', r: [['c3', 23, 24]], m: r`$$f(x)-p_N(x)=\frac{(x-x_0)\cdots(x-x_N)}{(N+1)!}f^{(N+1)}(\xi)$$

Rút ra ba điều:

- f là đa thức bậc không quá N thì sai số bằng 0.
- Với lưới cách đều, sai số nhỏ ở giữa và **tăng dần ra hai đầu**.
- Miền càng rộng thì sai số càng lớn. Tính ở ngoài miền (ngoại suy) thì càng khó tin.` },
      { h: 'Spline tuyến tính', f: 'fb_spline', r: [['c3', 26, 33]], m: r`Thay vì một đa thức bậc cao cho cả miền, dùng nhiều đa thức **bậc thấp**, mỗi khoảng một cái. Đơn giản nhất là nối thẳng:

$$S(x)=f_{i-1}+\frac{f_i-f_{i-1}}{x_i-x_{i-1}}(x-x_{i-1}),\quad x\in[x_{i-1},x_i]$$

Sai số không vượt quá $\dfrac{h^2}8\max|f''|$, với $h$ là khoảng dài nhất. Chia đôi $h$ thì sai số giảm 4 lần.

**Dễ nhầm:** phải tìm đúng khoảng chứa $x$ trước khi thay số.` },
      { h: 'Spline bậc ba', f: 'tk_spline', r: [['c3', 34, 46]], m: r`Mỗi khoảng là một đa thức bậc ba, và ở mỗi nút bên trong hai đa thức kề nhau phải khớp **giá trị, đạo hàm cấp một, đạo hàm cấp hai**. Nhờ vậy đường cong trơn.

Đếm thử: $N$ khoảng có $4N$ ẩn. Đi qua các điểm cho $2N$ phương trình, khớp hai đạo hàm cho $2(N-1)$ phương trình. Còn thiếu **2**, lấy từ điều kiện biên:

- **Tự nhiên**: $p_1''(x_0)=0$, $p_N''(x_N)=0$.
- **Đạo hàm cấp hai**: cho sẵn $f''$ ở hai đầu.
- **Sát biên** (not-a-knot): đạo hàm cấp ba liên tục ở nút thứ hai và nút áp chót.

Bấm các nút ở hình để so ba cách nối cùng một bộ dữ liệu trong slide.` },
    ] },
    hq: { hook: 'Số đo ngoài đời luôn có nhiễu. Ép đường cong đi qua mọi điểm là chạy theo nhiễu. Hồi quy tìm một đường đơn giản đi gần tất cả.', p: [
      { h: 'Đo xem khớp tới đâu', r: [['c3', 47, 47]], m: r`Gọi độ lệch ở điểm $k$ là $f(x_k)-y_k$. Ba cách gộp lại thành một số:

- Cực đại: $E_\infty=\max|f(x_k)-y_k|$.
- Trung bình: $E_1=\dfrac1n\sum|f(x_k)-y_k|$.
- Căn trung bình bình phương: $E_2=\sqrt{\dfrac1n\sum(f(x_k)-y_k)^2}$.

Hồi quy thường dùng $E_2$, vì bình phương lấy đạo hàm được dễ dàng. Nó phạt nặng những điểm lệch xa.` },
      { h: 'Hồi quy tuyến tính', f: 'fb_hoi_quy', r: [['c3', 48, 51]], m: r`Tìm $m$, $b$ để $L=\sum(f_i-mx_i-b)^2$ nhỏ nhất. Cho hai đạo hàm riêng bằng 0 được hệ:

$$\begin{cases}m\sum x_i^2+b\sum x_i=\sum x_if_i\\m\sum x_i+bN=\sum f_i\end{cases}$$

Làm bài theo bảng: bốn cột $x_i$, $f_i$, $x_i^2$, $x_if_i$, cộng từng cột, thay vào hệ, giải.

**Ví dụ slide** ra $m=-6/35$, $b=107/35$. Hình cho xem từng bước.

Phép thử nhanh: đường tìm được luôn đi qua điểm trung bình $(\bar x;\bar f)$.` },
      { h: 'Đường cong bậc cao', r: [['c3', 52, 55]], m: r`Khớp $p=a_0+a_1x+\dots+a_Mx^M$ cũng vậy, chỉ có nhiều ẩn hơn. Với $M=2$:

$$\begin{pmatrix}N&\sum x&\sum x^2\\\sum x&\sum x^2&\sum x^3\\\sum x^2&\sum x^3&\sum x^4\end{pmatrix}\begin{pmatrix}a_0\\a_1\\a_2\end{pmatrix}=\begin{pmatrix}\sum f\\\sum xf\\\sum x^2f\end{pmatrix}$$

Quy luật: phần tử dòng $i$ cột $j$ (đếm từ 0) là $\sum x^{i+j}$. Ma trận đối xứng xác định dương nên khử Gauss không cần đổi dòng.

Trong Matlab: ´polyfit(x,y,2)´ trả hệ số từ bậc cao xuống bậc thấp.` },
      { h: 'Đường cong khớp tổng quát', x: 1, r: [['c3', 57, 58]], m: r`Không nhất thiết là đa thức. Chọn trước các hàm $\varphi_1,\dots,\varphi_m$ độc lập tuyến tính, ví dụ $\sin(jx)$, rồi tìm $f(x)=\sum c_j\varphi_j(x)$. Vẫn cho các đạo hàm riêng theo $c_j$ bằng 0, vẫn ra một hệ **tuyến tính** theo $c$.` },
      { h: 'Chọn nội suy hay hồi quy', r: [['c3', 47, 60]], m: r`| | Nội suy | Hồi quy |
|---|---|---|
| Đi qua mọi điểm | Có | Không cần |
| Dùng khi | Số liệu chính xác, cần giá trị ở giữa | Số liệu có nhiễu, cần xu hướng |
| Số ẩn | Bằng số điểm | Ít hơn số điểm nhiều |

Nếu số ẩn bằng số điểm thì hồi quy trở thành nội suy, tổng bình phương bằng 0.` },
    ] },
    cd: { hook: 'Phương trình như eˣ = 2 − x không có công thức nghiệm. Ta tìm nghiệm bằng cách khoanh vùng rồi thu hẹp dần.', p: [
      { h: 'Khoảng phân ly nghiệm và điều kiện dừng', r: [['c4', 6, 10]], m: r`Hàm $f$ liên tục mà $f(a)f(b)<0$ thì trong $[a,b]$ có ít nhất một nghiệm. Đoạn đó gọi là **khoảng phân ly nghiệm**.

Các phương pháp ở đây đều lặp. Dừng khi $|f(x_k)|<\varepsilon$ hoặc khi khoảng chứa nghiệm ngắn hơn $\varepsilon$.

**Tốc độ hội tụ bậc r**: sai số bước sau tỉ lệ với sai số bước trước mũ $r$.

- $r=1$: tuyến tính.
- $1<r<2$: trên tuyến tính.
- $r=2$: bình phương.` },
      { h: 'Phương pháp chia đôi', f: 'fb_chia_doi', r: [['c4', 13, 15]], m: r`Có khoảng $[a,c]$:

1. $b=\dfrac{a+c}2$.
2. Nếu $f(a)f(b)<0$ thì nghiệm ở bên trái, khoảng mới là $[a,b]$. Ngược lại là $[b,c]$.
3. Lặp tới khi $c-a<\varepsilon$.

Mỗi lần khoảng ngắn đi một nửa, nên số lần cần chia là

$$n\ge\log_2\frac{c-a}\varepsilon$$

**Ví dụ slide**: $e^x-2=0$ trên $[0,2]$ với $\varepsilon=0{,}01$ thì $\log_2200\approx7{,}64$, cần 8 lần chia.

Khi điền bảng chỉ cần **dấu** của f để chọn khoảng, nhưng thầy thường bắt ghi cả giá trị.` },
      { h: 'Khi nào chia đôi không dùng được', r: [['c4', 17, 18]], m: r`**Mạnh**: chỉ cần tính được giá trị $f$, không cần công thức hay đạo hàm. Chắc chắn hội tụ.

**Yếu**:

- Phải biết trước khoảng phân ly nghiệm.
- Khoảng có nhiều nghiệm thì chỉ tìm ra một.
- **Nghiệm kép** (đồ thị chạm trục rồi quay lại) không đổi dấu nên không tìm được.
- Hàm có **điểm kỳ dị**, ví dụ $1/(x-1)$, đổi dấu ở đó, phương pháp tưởng nhầm là nghiệm.` },
      { h: 'Phương pháp dây cung', f: 'fb_day_cung', r: [['c4', 21, 23]], m: r`Chia đôi bỏ phí thông tin: nếu $f(a)$ gần 0 hơn $f(c)$ thì nghiệm chắc gần $a$ hơn. Dây cung nối hai điểm đầu bằng đường thẳng, lấy chỗ nó cắt trục hoành:

$$b=\frac{a\,f(c)-c\,f(a)}{f(c)-f(a)}$$

Chọn khoảng mới y như chia đôi.

**Nhược điểm**: hay hội tụ **một phía**. Trong hình, đầu $c$ đứng yên, chỉ đầu $a$ nhích dần. Vì vậy không dùng độ dài khoảng để dừng, mà nhìn $|f(b)|$.` },
    ] },
    nt: { hook: 'Có thêm thông tin về độ dốc thì đi tới nghiệm nhanh hơn nhiều. Đổi lại, các phương pháp này có thể chạy lạc.', p: [
      { h: 'Phương pháp Newton', f: 'fb_newton', r: [['c4', 26, 33]], m: r`Tại $x_k$, thay đường cong bằng **tiếp tuyến**, lấy chỗ tiếp tuyến cắt trục hoành làm điểm mới:

$$x_{k+1}=x_k-\frac{f(x_k)}{f'(x_k)}$$

Dừng khi $|f(x_k)|<\varepsilon$.

- **Ưu**: gần nghiệm thì hội tụ bình phương ($r=2$). Chỉ cần một điểm xuất phát, không cần khoảng phân ly.
- **Nhược**: phải có đạo hàm, và không phải lúc nào cũng hội tụ. Không tính được đạo hàm thì thay bằng $\dfrac{f(x+h)-f(x-h)}{2h}$ với $h$ nhỏ.` },
      { h: 'Khi Newton chạy mãi không tới', r: [['c4', 34, 35]], m: r`**Ví dụ slide**: $f(x)=\mathrm{sign}(x-a)\sqrt{|x-a|}$.

Hàm này có $\dfrac{f(x)}{f'(x)}=2(x-a)$, nên

$$x_{k+1}=x_k-2(x_k-a)=2a-x_k$$

Điểm mới là điểm đối xứng qua $a$. Bước sau lại nhảy về chỗ cũ. Dãy lặp vô hạn, không hội tụ cũng không phân kỳ.` },
      { h: 'Phương pháp cát tuyến', f: 'fb_cat_tuyen', r: [['c4', 38, 45]], m: r`Thay đạo hàm bằng độ dốc của đường thẳng qua hai điểm gần nhất:

$$s_k=\frac{f(x_k)-f(x_{k-1})}{x_k-x_{k-1}},\qquad x_{k+1}=x_k-\frac{f(x_k)}{s_k}$$

- Cần **hai** điểm xuất phát, không cần đạo hàm, không cần khoảng phân ly.
- Hội tụ bậc $r=\dfrac{1+\sqrt5}2\approx1{,}618$, chậm hơn Newton một chút.

Khác dây cung: cát tuyến luôn dùng **hai điểm mới nhất**, không quan tâm chúng có kẹp nghiệm hay không.` },
      { h: 'Phương pháp lặp điểm bất động', f: 'fb_lap', r: [['c4', 47, 56]], m: r`Viết lại $f(x)=0$ thành $x=g(x)$ rồi lặp $x_{k+1}=g(x_k)$. Điểm có $x^*=g(x^*)$ gọi là **điểm bất động**.

**Hội tụ** khi $|g'(x)|<1$ trong một khoảng quanh $x^*$ và xuất phát từ trong khoảng đó.

**Ví dụ slide**, cùng phương trình $x^2-x-2=0$, nghiệm 2:

| Chọn g | $g'(2)$ | Kết quả |
|---|---|---|
| $\sqrt{x+2}$ | 0,25 | hội tụ, từ $x_1=-1$ |
| $x^2-2$ | 4 | chạy xa, dù $x_1=2{,}02$ |

Newton cũng là phép lặp điểm bất động với $g(x)=x-f(x)/f'(x)$.` },
      { h: 'Phương pháp Bairstow', x: 1, r: [['c4', 59, 62]], m: r`Chỉ dùng cho **đa thức**. Chia đa thức cho $x^2+px+q$ được phần dư $b_0+b_1x$. Tìm $p,q$ để $b_0=b_1=0$, bằng cách lặp chỉnh $p\leftarrow p+\Delta p$, $q\leftarrow q+\Delta q$.

Có nhân tử bậc hai rồi thì giải phương trình bậc hai là được hai nghiệm, **kể cả nghiệm phức**. Độ chính xác không cao, nên thường chỉnh lại bằng Newton.` },
      { h: 'So sánh các phương pháp', r: [['c4', 63, 63]], m: r`| Phương pháp | Cần khoảng phân ly | Phải tính đạo hàm | Tốc độ |
|---|---|---|---|
| Chia đôi | Có | Không | tuyến tính, chắc chắn |
| Dây cung | Có | Không | chậm khi khoảng lớn |
| Newton | Không | Có | bình phương |
| Cát tuyến | Không | Không | khoảng 1,618 |
| Lặp | Không | Không | có thể không hội tụ |
| Bairstow | Không | Không | chỉ cho đa thức |

Trong thực tế: dùng chia đôi vài bước để tới gần, rồi chuyển sang Newton.` },
    ] },
    dh: { hook: 'Chỉ có bảng số liệu, không có công thức, vẫn tính được đạo hàm. Cái khó là chọn bước h vừa phải.', p: [
      { h: 'Ba công thức cho đạo hàm cấp một', f: 'fb_sai_phan', r: [['c5', 5, 5], ['c5', 9, 10]], m: r`Đạo hàm là độ dốc của tiếp tuyến. Thay tiếp tuyến bằng đường thẳng qua hai điểm gần nhau:

- **Thuận**: $f'(x)\approx\dfrac{f(x+h)-f(x)}h$
- **Ngược**: $f'(x)\approx\dfrac{f(x)-f(x-h)}h$
- **Trung tâm**: $f'(x)\approx\dfrac{f(x+h)-f(x-h)}{2h}$

Trung tâm chia cho **2h** vì hai điểm cách nhau 2h.` },
      { h: 'Sai số rút gọn', r: [['c5', 5, 6], ['c5', 10, 12]], m: r`Khai triển Taylor $f(x+h)=f(x)+hf'(x)+\dfrac{h^2}2f''(\xi)$ rồi rút $f'$:

- Thuận và ngược: sai số $\dfrac h2f''$, bậc $O(h)$. Giảm $h$ 10 lần thì sai số giảm 10 lần.
- Trung tâm: các số hạng $h^2$ triệt tiêu, còn $-\dfrac{h^2}6f'''$, bậc $O(h^2)$. Giảm $h$ 10 lần thì sai số giảm **100** lần.

Bảng trang 12 cho $\sin x$ tại $\pi/3$ thể hiện đúng như vậy: với $h=10^{-3}$, thuận còn sai cỡ $10^{-4}$, trung tâm chỉ cỡ $10^{-8}$.` },
      { h: 'Vì sao h quá nhỏ lại hỏng', r: [['c5', 6, 8], ['c5', 11, 12]], m: r`$f(x+h)$ và $f(x)$ gần bằng nhau, trừ đi thì mất chữ số đúng, rồi còn chia cho $h$ rất nhỏ. Sai số làm tròn vì thế cỡ $\varepsilon/h$.

Tổng sai số $\approx$ rút gọn (tăng theo $h$) + làm tròn (tăng khi $h$ giảm), nên có một $h$ tốt nhất:

| Công thức | h tốt nhất |
|---|---|
| Thuận, ngược | cỡ $\sqrt\varepsilon\approx10^{-8}$ |
| Trung tâm | cỡ $\varepsilon^{1/3}\approx10^{-5}$ |
| Cấp hai | cỡ $\varepsilon^{1/4}\approx10^{-4}$ |` },
      { h: 'Đạo hàm cấp hai và đạo hàm riêng', r: [['c5', 13, 14]], m: r`Cộng hai khai triển Taylor tại $x+h$ và $x-h$, các số hạng lẻ mất hết:

$$f''(x)\approx\frac{f(x+h)-2f(x)+f(x-h)}{h^2}$$

Đạo hàm riêng thì chỉ cho một biến thay đổi, biến kia giữ nguyên:

$$\frac{\partial f}{\partial x}\approx\frac{f(x+h,y)-f(x-h,y)}{2h},\qquad\frac{\partial f}{\partial y}\approx\frac{f(x,y+h)-f(x,y-h)}{2h}$$` },
    ] },
    tp: { hook: 'Nhiều hàm như e mũ −x² không có nguyên hàm viết được. Ta cắt diện tích thành các mảnh dễ tính rồi cộng lại.', p: [
      { h: 'Từ tổng Riemann tới Newton-Cotes', r: [['c5', 15, 23]], m: r`**Tổng Riemann**: chia $[a,b]$ thành các khoảng, mỗi khoảng thay bằng một hình chữ nhật.

**Newton-Cotes** làm tốt hơn: thay $f$ bằng **đa thức nội suy** trên các điểm cách đều, rồi tích phân đa thức đó.

| Bậc đa thức | Công thức | Bậc sai số |
|---|---|---|
| 1 | Hình thang | $O(h^2)$ |
| 2 | Simpson 1/3 | $O(h^4)$ |
| 3 | Simpson 3/8 | $O(h^4)$ |` },
      { h: 'Công thức hình thang', f: 'fb_hinh_thang', r: [['c5', 24, 27]], m: r`Một khoảng: $I\approx\dfrac{b-a}2[f(a)+f(b)]$, đúng công thức diện tích hình thang.

Chia thành $n$ khoảng, $h=\dfrac{b-a}n$:

$$I\approx\frac h2\Big[f(x_0)+2\sum_{i=1}^{n-1}f(x_i)+f(x_n)\Big]$$

Sai số $-\dfrac{b-a}{12}h^2f''(\xi)$. Hàm lõm lên ($f''>0$) thì hình thang cho kết quả **lớn hơn** giá trị đúng.` },
      { h: 'Công thức Simpson 1/3', f: 'fb_simpson', r: [['c5', 28, 29]], m: r`Cứ **hai khoảng** thì thay đường cong bằng một parabol qua ba điểm: $I\approx\dfrac h3[f(x_0)+4f(x_1)+f(x_2)]$.

Mở rộng, với $n$ **chẵn**:

$$I\approx\frac h3\Big[f(x_0)+4\sum_{\text{lẻ}}f(x_i)+2\sum_{\text{chẵn}}f(x_i)+f(x_n)\Big]$$

Hệ số chạy $1,4,2,4,2,\dots,4,1$. Lập bảng có cột Hệ số thì khó nhầm.

Simpson đúng tuyệt đối với đa thức bậc không quá **3**.` },
      { h: 'Công thức Simpson 3/8', r: [['c5', 30, 30]], m: r`Ba khoảng, bốn điểm, đa thức bậc ba:

$$I\approx\frac{3h}8[f(x_0)+3f(x_1)+3f(x_2)+f(x_3)]$$

Hữu ích khi $n$ lẻ: dùng 3/8 cho ba khoảng cuối, 1/3 cho phần còn lại.

**Ví dụ tự soạn**: $\int_0^3x^3dx$ với $h=1$: $\dfrac38(0+3\cdot1+3\cdot8+27)=\dfrac38\cdot54=20{,}25$, đúng bằng $\dfrac{81}4$.` },
    ] },
    vp: { hook: 'Biết đang ở đâu và biết tốc độ thay đổi tại mọi điểm, ta đi từng bước nhỏ để vẽ ra cả quỹ đạo.', p: [
      { h: 'Bài toán giá trị ban đầu', r: [['c6', 5, 9]], m: r`$$y'(t)=f(y,t),\qquad y(t_0)=y_0$$

Cho biết điểm xuất phát và **độ dốc** tại mọi điểm. Phương pháp số không ra công thức, mà ra dãy giá trị $y_0,y_1,y_2,\dots$ tại $t_n=t_0+nh$.

$f$ và $\partial f/\partial y$ liên tục quanh điểm ban đầu thì nghiệm tồn tại và duy nhất trên một khoảng quanh $t_0$.

Ví dụ trong slide: tăng dân số $y'=ky$, thú săn và mồi Lotka-Volterra.` },
      { h: 'Euler thuận', f: 'fb_euler', r: [['c6', 10, 12]], m: r`$$y_{n+1}=y_n+h\,f(y_n,t_n)$$

Đứng ở đâu thì đo độ dốc ở đó, đi thẳng một bước $h$.

- Sai số mỗi bước cỡ $h^2$, sai số toàn cục cỡ $h$.
- Muốn đúng thêm một chữ số thì phải giảm $h$ 10 lần.

Lập bảng gồm $t_n$, $y_n$, $f(y_n,t_n)$, $y_{n+1}$. Ô $y_{n+1}$ của dòng này là $y_n$ của dòng sau.

Bảng slide trang 12 ghi 1,87087 ở dòng $t=0{,}04$ của cột $h=0{,}01$. Số đó là giá trị tại $t=0{,}05$, còn tại $t=0{,}04$ là 2,2528. Cột sai số của $h=0{,}001$ và $0{,}0001$ cũng in lệch 10 lần: đúng ra cỡ 0,0077 và 0,00076.` },
      { h: 'Tính ổn định', f: 'tk_ondinh', r: [['c6', 13, 13]], m: r`Thử với $y'=-\alpha y$, $\alpha>0$. Nghiệm đúng giảm về 0. Euler thuận cho $y_{n+1}=(1-\alpha h)y_n$:

- $\alpha h<1$: giảm dần, giống nghiệm đúng.
- $1<\alpha h<2$: đổi dấu qua lại nhưng vẫn tắt dần.
- $\alpha h>2$: dao động và phình to, **mất ổn định**.

Kéo thanh ở hình để thấy ba trường hợp. Vậy $h$ phải nhỏ không chỉ để chính xác mà còn để khỏi hỏng.` },
      { h: 'Hệ phương trình và phương trình bậc cao', r: [['c6', 14, 15]], m: r`**Hệ**: làm Euler cho từng hàm, cùng dùng giá trị cũ ở vế phải.

**Bậc cao**: đặt thêm ẩn để hạ bậc.

**Ví dụ slide**: $y''-0{,}05y'+0{,}15y=0$, $y(0)=1$, $y'(0)=0$. Đặt $z=y'$:

$$\begin{cases}y'=z,&y(0)=1\\z'=0{,}05z-0{,}15y,&z(0)=0\end{cases}$$

Một bước với $h=0{,}1$ (app tính): $y_1=1+0{,}1\cdot0=1$; $z_1=0+0{,}1(0{,}05\cdot0-0{,}15\cdot1)=-0{,}015$.

**Dễ nhầm:** khi tính $z_1$ phải dùng $y_0$, không dùng $y_1$ vừa tìm.` },
      { h: 'Euler cải biên và Euler ngược', r: [['c6', 16, 20]], m: r`**Cải biên** (quy tắc hình thang): lấy trung bình độ dốc hai đầu.

$$y_{n+1}=y_n+\frac h2[f(y_n,t_n)+f(y_{n+1},t_{n+1})]$$

**Ngược**: dùng độ dốc ở điểm cuối.

$$y_{n+1}=y_n+h\,f(y_{n+1},t_{n+1})$$

Cả hai đều có $y_{n+1}$ ở **hai vế** (công thức ẩn), phải giải phương trình ở mỗi bước, thường bằng lặp hoặc Newton. Bù lại ổn định hơn Euler thuận.

| | Sai số mỗi bước | Sai số toàn cục |
|---|---|---|
| Thuận, ngược | $h^2$ | $h$ |
| Cải biên | $h^3$ | $h^2$ |` },
      { h: 'Runge-Kutta bậc 2', f: 'fb_rk2', r: [['c6', 21, 26]], m: r`Muốn dùng độ dốc cuối đoạn mà không phải giải phương trình: **đi thử** bằng Euler để đoán điểm cuối.

$$k_1=hf(y_n,t_n),\quad k_2=hf(y_n+k_1,t_{n+1}),\quad y_{n+1}=y_n+\tfrac12(k_1+k_2)$$

Sai số toàn cục cỡ $h^2$. Trong hình, nét đứt là bước đi thử, nét liền là bước thật.` },
      { h: 'Runge-Kutta bậc 3 và bậc 4', f: 'fb_rk4', r: [['c6', 27, 31]], m: r`**Bậc 4 loại 1/3**, dùng nhiều nhất:

- $k_1=hf(y_n,t_n)$
- $k_2=hf(y_n+\frac12k_1,\;t_n+\frac h2)$
- $k_3=hf(y_n+\frac12k_2,\;t_n+\frac h2)$
- $k_4=hf(y_n+k_3,\;t_n+h)$

$$y_{n+1}=y_n+\tfrac16(k_1+2k_2+2k_3+k_4)$$

**Bậc 4 loại 3/8**: $y_{n+1}=y_n+\frac18(k_1+3k_2+3k_3+k_4)$, các điểm trung gian ở 1/3 và 2/3 bước.

**Bậc 3**: $y_{n+1}=y_n+\frac16(k_1+4k_2+k_3)$ với $k_3=hf(y_n-k_1+2k_2,\,t_n+h)$.

Sai số toàn cục của bậc 4 cỡ $h^4$, mỗi bước cỡ $h^5$. (Slide trang 29 ghi sai số địa phương $h^3$.)

**Ví dụ slide** trong hình: $y'=-1/(1+y^2)$, $y(0)=1$, một bước $h=1$ đã được 0,3239, đúng là 0,3222.` },
    ] },
    ct: { hook: 'Tìm chỗ thấp nhất của một hàm một biến mà không cần đạo hàm: thử hai điểm, bỏ phần chắc chắn không chứa đáy, lặp lại.', p: [
      { h: 'Gradient, Hessian và điểm dừng', r: [['c7', 10, 26]], m: r`**Gradient** $\nabla f$ là vectơ các đạo hàm riêng cấp một. **Hessian** $H$ là ma trận các đạo hàm riêng cấp hai.

- **Điều kiện cần**: cực tiểu thì $\nabla f=0$. Điểm như vậy gọi là **điểm dừng**.
- **Điều kiện đủ**: điểm dừng có $H$ **xác định dương** thì là cực tiểu địa phương.

Kiểm tra xác định dương bằng **tiêu chuẩn Silvestra**: mọi định thức con chính (góc trên bên trái) đều dương. Với ma trận 2×2: $h_{11}>0$ và $\det H>0$.

**Ví dụ slide**: $f=-x_1^2+x_2^2-2x_1x_2-x_1$ có điểm dừng $(-\frac14;-\frac14)$, $H=\begin{pmatrix}-2&-2\\-2&2\end{pmatrix}$, $\det H=-8<0$ nên không phải cực tiểu.

Trang 23 in $f=x_1^2+x_2^2-2x_1x_2+x_1$ nhưng gradient và kết luận bên dưới không khớp với hàm đó. Làm bài thì tự tính lại gradient từ hàm.` },
      { h: 'Hàm đơn cực tiểu', f: 'tk_dcuc', r: [['c7', 28, 29]], m: r`Hàm **đơn cực tiểu** trên $[a,b]$: giảm tới $x^*$ rồi tăng, chỉ có một đáy.

Lấy $x_1<x_2$ trong đoạn, so $f_1$ và $f_2$:

- $f_1<f_2$: bỏ phần bên **phải** $x_2$, đoạn mới $[a,x_2]$.
- $f_1>f_2$: bỏ phần bên **trái** $x_1$, đoạn mới $[x_1,b]$.
- $f_1=f_2$: đoạn mới $[x_1,x_2]$.

Mẹo nhớ: **bỏ phía có giá trị lớn hơn**. Ba phương pháp sau chỉ khác nhau ở cách chọn $x_1,x_2$.` },
      { h: 'Sơ đồ chia đôi', f: 'fb_ct_chia_doi', r: [['c7', 30, 32]], m: r`Hai điểm thử nằm sát hai bên trung điểm, cách nhau $e$:

$$x_{1,2}=a+\frac{b-a}2\mp\frac e2$$

Dừng khi $|b-a|<2e$. Mỗi lần khoảng còn khoảng một nửa nhưng phải tính **hai** giá trị hàm.

**Ví dụ slide**: $x(x-1{,}5)$ trên $(0,1)$ với $e=0{,}01$ mất 7 lần, còn đoạn dài 0,0177. Hình dùng $e=0{,}1$ cho ngắn.` },
      { h: 'Phương pháp Fibonacci', f: 'fb_fibonacci', r: [['c7', 33, 33]], m: r`Dãy $F_0=1,F_1=1,F_2=2,F_3=3,F_4=5,F_5=8,F_6=13,\dots$ Chọn trước số bước $N$. Ở bước $k$:

$$x_1=a+\frac{F_{N-1-k}}{F_{N+1-k}}(b-a),\qquad x_2=a+\frac{F_{N-k}}{F_{N+1-k}}(b-a)$$

Nhờ tính chất $F_k=F_{k-1}+F_{k-2}$, một trong hai điểm mới **trùng** điểm cũ, nên từ bước 2 chỉ phải tính thêm một giá trị hàm.

**Dễ nhầm**: slide bắt đầu từ $F_0=1$, không phải 0. Mỗi bước $k$ tăng thì các chỉ số giảm.` },
      { h: 'Phương pháp lát cắt vàng', f: 'fb_lat_cat', r: [['c7', 34, 36]], m: r`Khi $N$ lớn, tỉ số Fibonacci tiến tới hai số cố định:

$$x_1=a+0{,}382(b-a),\qquad x_2=a+0{,}618(b-a)$$

Không cần biết trước số bước. Mỗi lần khoảng còn 61,8%.

Cập nhật theo slide:

- $f_1>f_2$: $a=x_1$, $x_1=x_2$, tính $x_2$ mới.
- ngược lại: $b=x_2$, $x_2=x_1$, tính $x_1$ mới.

| | Khoảng còn lại mỗi bước | Số lần tính hàm mỗi bước |
|---|---|---|
| Chia đôi | khoảng 50% | 2 |
| Lát cắt vàng | 61,8% | 1 |

Hai lần lát cắt vàng còn $0{,}618^2\approx38\%$, nên với cùng số lần tính hàm nó lợi hơn chia đôi.` },
    ] },
    gd: { hook: 'Nhiều biến thì không còn trái với phải. Ta chọn một hướng đi xuống, đi một đoạn, rồi chọn lại hướng.', p: [
      { h: 'Khung chung: hướng và bước', r: [['c7', 38, 42]], m: r`Mọi phương pháp ở đây đều lặp

$$x^{k+1}=x^k+\alpha_kp^k$$

$p^k$ là **hướng đi**, $\alpha_k$ là **độ dài bước**. Hướng đi xuống là hướng có $\langle\nabla f(x^k),p^k\rangle<0$.

Chọn $p^k=-\nabla f(x^k)$ thì được **phương pháp gradient**: đi ngược hướng dốc lên nhanh nhất.` },
      { h: 'Gradient với bước tối ưu', f: 'fb_gradient', r: [['c7', 43, 46], ['c7', 64, 64]], m: r`**Thủ tục 1**: chọn $\alpha_k$ làm nhỏ nhất hàm một biến $\varphi(\alpha)=f(x^k-\alpha\nabla f(x^k))$, với $\alpha\ge0$. Làm tay thì khai triển $\varphi$ rồi cho $\varphi'(\alpha)=0$.

Với hàm bậc hai có Hessian $H$, đặt $g=\nabla f(x^k)$ thì ra luôn

$$\alpha_k=\frac{g^Tg}{g^THg}$$

Đường đi gãy khúc, đoạn sau vuông góc đoạn trước. Đường mức càng dẹt thì càng zigzag. **Ví dụ slide** $\frac12(x_1^2+\gamma x_2^2)$ hội tụ chậm khi $\gamma$ rất lớn hoặc rất nhỏ.` },
      { h: 'Chọn bước bằng cách chia đôi α', f: 'fb_chon_buoc', r: [['c7', 43, 45]], m: r`**Thủ tục 2**, khi khó giải bài toán cực tiểu một biến:

1. Bắt đầu với $\alpha=\bar\alpha$.
2. Tính $u=x^k-\alpha\nabla f(x^k)$.
3. Nếu $f(u)-f(x^k)\le-\varepsilon\alpha\|\nabla f(x^k)\|^2$ thì nhận $\alpha$.
4. Không thì thay $\alpha$ bằng $\alpha/2$, quay lại bước 2.

Ý nghĩa: không chỉ cần f giảm, mà phải giảm **đủ nhiều** so với độ dốc và độ dài bước.` },
      { h: 'Phương pháp Newton', f: 'fb_newton_nd', r: [['c7', 48, 55]], m: r`Thay $f$ bằng khai triển Taylor **bậc hai**, đi thẳng tới đáy của parabol đó:

$$x^{k+1}=x^k-[H(x^k)]^{-1}\nabla f(x^k)$$

Làm tay thì đừng nghịch đảo ma trận. Giải hệ $H\,d=-\nabla f$ rồi cộng $d$.

- Hàm bậc hai có H xác định dương: **một bước** là tới.
- Hàm khác: hội tụ bình phương khi đã gần nghiệm.
- Cái giá: phải tính Hessian, và H phải khả nghịch.

Ví dụ Rosenbrock ở slide trang 52 kết hợp cả hai ý: hướng Newton, còn $\alpha$ thì chia đôi. Trang đó in $(1-x_1)^1$, đúng ra là $(1-x_1)^2$.` },
      { h: 'Tìm kiếm theo tọa độ', r: [['c7', 56, 60]], m: r`Không cần đạo hàm. Lần lượt thử từng trục $e_1,e_2,\dots,e_n$ rồi quay vòng:

1. Tính $f(x^k+\alpha e_i)$. Nhỏ hơn thì đi tới đó.
2. Không thì thử $f(x^k-\alpha e_i)$. Nhỏ hơn thì đi tới đó.
3. Cả hai đều không được thì đứng yên, sang trục sau.
4. Hết một vòng mà không nhích được thì giảm bước: $\alpha\leftarrow\lambda\alpha$ với $0<\lambda<1$.

**Ví dụ tự soạn**: $f=x_1^2+x_2^2$ từ $(2;1)$, $\alpha=1$. Trục 1: $f(3;1)=10$ không được, $f(1;1)=2<5$ nên đi. Trục 2: $f(1;2)=5$ không được, $f(1;0)=1$ nên đi. Vòng sau tới $(0;0)$.` },
      { h: 'Chọn phương pháp nào', r: [['c7', 41, 60]], m: r`| | Cần gì | Tốc độ |
|---|---|---|
| Tọa độ | chỉ giá trị f | chậm |
| Gradient | gradient | tuyến tính, chậm khi đường mức dẹt |
| Newton | gradient và Hessian | bình phương khi gần nghiệm |

Đề hay cho hàm bậc hai hai biến. Đọc kỹ xem bắt dùng gradient (có $\alpha$) hay Newton (có Hessian).` },
    ] },
    dh1: { hook: 'Hàm mục tiêu thẳng, ràng buộc cũng thẳng, nên đáp án luôn nằm ở một góc của miền. Đơn hình là cách đi từ góc này sang góc tốt hơn.', p: [
      { h: 'Đưa về dạng chính tắc', r: [['c8', 7, 18]], m: r`**Dạng chính tắc** của slide: hàm mục tiêu **min**, ràng buộc dấu **bằng**, mọi biến $\ge0$.

| Gặp | Làm |
|---|---|
| max f | min (−f), nhớ đổi dấu kết quả |
| $\dots\le b$ | **cộng** biến bù $\ge0$ |
| $\dots\ge b$ | **trừ** biến bù $\ge0$ |
| $x_j$ dấu tùy ý | thay bằng $x_j^+-x_j^-$, cả hai $\ge0$ |

**Ví dụ slide**: max $x_1+2x_2-3x_3+4x_4$ với $x_1+5x_2+4x_3+6x_4\le15$, $x_1+2x_2-3x_3+3x_4=9$, $x_3$ dấu tùy ý, trở thành

min $-x_1-2x_2+3(x_3^+-x_3^-)-4x_4$, với $x_1+5x_2+4(x_3^+-x_3^-)+6x_4+x_5=15$ và $x_1+2x_2-3(x_3^+-x_3^-)+3x_4=9$.` },
      { h: 'Giải bằng hình khi có hai biến', f: 'tk_hinhhoc', r: [['c8', 19, 38]], m: r`1. Vẽ từng ràng buộc, lấy phần chung làm **miền ràng buộc**.
2. Vẽ đường mức của hàm mục tiêu, tịnh tiến nó theo hướng tốt lên.
3. Chỗ cuối cùng nó còn chạm miền là phương án tối ưu, luôn có một **đỉnh**.

Vậy khi làm tay có thể tính f tại các đỉnh rồi so. **Ví dụ slide** trang 29: các đỉnh cho 736, 800, 660, 442, 0 nên lớn nhất là 800 tại $(12;28)$.

Miền không bị chặn thì có thể không có tối ưu. Miền rỗng thì bài toán không có phương án.` },
      { h: 'Phương án cơ sở', r: [['c8', 40, 52]], m: r`Có $m$ phương trình, $n$ ẩn. Chọn $m$ cột độc lập tuyến tính của A làm **cơ sở**, cho mọi biến ngoài cơ sở bằng 0, giải ra các biến cơ sở. Kết quả gọi là **phương án cơ sở**. Nếu mọi thành phần $\ge0$ thì nó **chấp nhận được**, và ứng với một đỉnh của miền.

**Ví dụ slide** trang 46: cơ sở $A_4,A_5,A_6,A_7$ cho $x=(0;0;0;4;2;3;6)$, chấp nhận được. Cơ sở $A_2,A_5,A_6,A_7$ cho $(0;4;0;0;2;3;-6)$, có số âm nên không được.

Số cơ sở không quá $C_n^m$ nên hữu hạn.` },
      { h: 'Tiêu chuẩn tối ưu', r: [['c8', 53, 62]], m: r`Với mỗi cột tính **ước lượng**

$$\Delta_j=\sum_ic_ix_{ij}-c_j$$

(lấy $c$ của các biến cơ sở nhân với cột $j$ trong bảng, cộng lại, trừ $c_j$).

- Mọi $\Delta_j\le0$: phương án hiện tại **tối ưu**.
- Có $\Delta_j>0$: đưa $x_j$ vào cơ sở thì f giảm, mỗi đơn vị giảm $\Delta_j$.
- Có $\Delta_j>0$ mà cả cột $j$ không có số dương: f **không bị chặn dưới**, không có tối ưu.

Đây là quy ước của slide cho bài **min**. Tài liệu khác có thể định nghĩa ngược dấu, đừng trộn hai cách.` },
      { h: 'Đơn hình dạng bảng', f: 'fb_don_hinh', r: [['c8', 74, 91]], m: r`Mỗi bước của bảng:

1. Tính dòng $\Delta$. Mọi $\Delta_j\le0$ thì dừng.
2. **Cột xoay**: $\Delta$ dương **lớn nhất**.
3. **Dòng xoay**: chia cột phương án cho các số **dương** của cột xoay, chọn $\theta$ **nhỏ nhất**.
4. **Biến đổi**: dòng xoay chia cho phần tử xoay. Các ô khác theo quy tắc hình chữ nhật: ô cũ − (ô cùng dòng ở cột xoay) × (ô cùng cột ở dòng xoay mới).
5. Đổi tên cơ sở và hệ số $c$ của dòng xoay, quay lại bước 1.

**Tự kiểm tra**: cột của biến cơ sở phải là cột đơn vị và có $\Delta=0$; cột phương án không được có số âm; f phải giảm sau mỗi bước.

Hình là bài nhỏ hai biến, có vẽ miền để thấy mỗi bước là đi sang một đỉnh kề. Ví dụ 7 biến của slide nằm ở tab Điền bảng.` },
      { h: 'Dạng ma trận nghịch đảo', x: 1, r: [['c8', 63, 72]], m: r`Cùng thuật toán nhưng không giữ cả bảng, chỉ giữ $B^{-1}$ (B là ma trận cơ sở):

- Thế vị $u=c_B^TB^{-1}$, rồi $\Delta_j=uA_j-c_j$.
- Cột xoay tính khi cần: $B^{-1}A_{j_0}$.
- Phương án: $x_B=B^{-1}b$.

Lợi khi số cột nhiều hơn số dòng rất nhiều, vì mỗi bước chỉ cập nhật ma trận $m\times m$.` },
    ] },
    hp: { hook: 'Đơn hình cần một góc để xuất phát. Hai pha giúp tìm góc đó. Đối ngẫu thì cho một cách kiểm tra đáp án rất nhanh.', p: [
      { h: 'Vì sao cần hai pha', r: [['c8', 95, 101]], m: r`Ràng buộc toàn dấu $\le$ với vế phải không âm thì các biến bù cho sẵn cột đơn vị. Ràng buộc $=$ hoặc $\ge$ thì không có sẵn.

**Pha 1**: làm cho mọi $b_i\ge0$, cộng vào mỗi ràng buộc một **biến giả**, rồi giải bài toán phụ

$$\text{min (tổng các biến giả)}$$

Cơ sở xuất phát là các cột biến giả.

- Tối ưu **lớn hơn 0**: bài gốc không có phương án chấp nhận được. Dừng.
- Tối ưu **bằng 0**: có phương án cơ sở cho bài gốc, sang pha 2.` },
      { h: 'Chuyển sang pha 2', f: 'fb_hai_pha', r: [['c8', 101, 116]], m: r`Từ bảng cuối của pha 1:

1. Xóa các cột biến giả.
2. Thay hệ số $c$ bằng hệ số của bài **gốc**.
3. **Tính lại dòng Δ**, rồi chạy đơn hình bình thường.

Nếu còn biến giả nằm trong cơ sở với giá trị 0 thì đổi nó ra: tìm trong dòng đó một số khác 0 ở cột biến gốc để xoay. Cả dòng đều bằng 0 thì ràng buộc đó thừa, xóa dòng.

**Ví dụ slide** trang 109: min $2x_1+x_2+x_3$ với bốn ràng buộc. Sau pha 1, hai biến giả $x_7,x_8$ còn trong cơ sở với giá trị 0. Hai dòng đó toàn số 0 ở các biến gốc nên bị xóa. Kết quả $x^*=(0;2;0;3;0)$, $f^*=2$.` },
      { h: 'Ba tình huống kết thúc và hiệu quả', r: [['c8', 105, 108], ['c8', 117, 120]], m: r`Đơn hình hai pha luôn dừng ở một trong ba kết luận: không có phương án chấp nhận được; hàm mục tiêu không bị chặn; có phương án cơ sở tối ưu.

Hai hệ quả lý thuyết: có phương án chấp nhận được thì có phương án **cơ sở** chấp nhận được; có tối ưu thì có tối ưu ở một phương án **cơ sở**.

Về tốc độ, ví dụ **Klee-Minty** bắt đơn hình đi qua số đỉnh tăng theo hàm mũ. Thực tế thì nó chạy rất nhanh. Thuật toán ellipsoid và điểm trong có thời gian đa thức.` },
      { h: 'Viết bài toán đối ngẫu', r: [['c8', 121, 134]], m: r`Mỗi **ràng buộc** của bài gốc sinh ra một **biến** đối ngẫu, mỗi **biến** của bài gốc sinh ra một **ràng buộc** đối ngẫu.

| Gốc (min $c^Tx$) | Đối ngẫu (max $b^Ty$) |
|---|---|
| ràng buộc $i$ là $=$ | $y_i$ dấu tùy ý |
| ràng buộc $i$ là $\ge$ | $y_i\ge0$ |
| $x_j\ge0$ | $\sum_ia_{ij}y_i\le c_j$ |
| $x_j$ dấu tùy ý | $\sum_ia_{ij}y_i=c_j$ |

**Ví dụ tự soạn**: min $2x_1+3x_2$, $x_1+x_2\ge4$, $x_1+3x_2\ge6$, $x\ge0$. Đối ngẫu: max $4y_1+6y_2$, $y_1+y_2\le2$, $y_1+3y_2\le3$, $y\ge0$.

Lấy đối ngẫu hai lần thì về lại bài gốc.` },
      { h: 'Định lý đối ngẫu', r: [['c8', 135, 145]], m: r`**Yếu**: x và y đều chấp nhận được thì $c^Tx\ge b^Ty$. Nếu bằng nhau thì cả hai cùng tối ưu.

**Mạnh**: bài gốc có tối ưu thì đối ngẫu cũng có, và hai giá trị tối ưu **bằng nhau**.

Một bài không bị chặn thì bài kia không có phương án. Cũng có thể cả hai cùng không có phương án.

Tiếp ví dụ trên: $x=(3;1)$ cho 9. $y=(1{,}5;\,0{,}5)$ thỏa ràng buộc và cho $4\cdot1{,}5+6\cdot0{,}5=9$. Bằng nhau, nên cả hai tối ưu.` },
      { h: 'Độ lệch bù: kiểm tra nhanh một phương án', r: [['c8', 146, 153]], m: r`Cặp x, y chấp nhận được là tối ưu khi và chỉ khi

$$y_i\Big(\sum_ja_{ij}x_j-b_i\Big)=0,\qquad x_j\Big(c_j-\sum_ia_{ij}y_i\Big)=0$$

Nói gọn: **$x_j>0$ thì ràng buộc đối ngẫu $j$ xảy ra dấu bằng**.

Cách kiểm tra $x^*$ có tối ưu không:

1. Kiểm tra $x^*$ chấp nhận được.
2. Với mỗi $x_j^*>0$, viết ràng buộc đối ngẫu $j$ thành phương trình.
3. Giải ra $y$, rồi thử các ràng buộc đối ngẫu còn lại. Thỏa hết thì $x^*$ tối ưu.

**Ví dụ slide** trang 150: $x^*=(0;0;16;31;14)$ dẫn tới ba phương trình, giải ra $y=(-1;1;-10)$, thỏa hai ràng buộc còn lại nên $x^*$ tối ưu.` },
      { h: 'Giải bằng Matlab', x: 1, r: [['c8', 154, 162]], m: r`~~~
x = linprog(c, A, b, Aeq, beq, lb)
~~~

Hàm ´linprog´ giải bài **min** $c^Tx$ với $Ax\le b$, $A_{eq}x=b_{eq}$, $x\ge lb$. Ràng buộc $\ge$ thì nhân −1 hai vế trước khi đưa vào. Bài max thì đổi dấu $c$.` },
    ] },
  });

  STUDY.formulas('MNTTKH', {
    ss: [
      ['ss1', 'Sai số tương đối', r`$\delta=\dfrac{|\hat x-x|}{|x|}$`, r`$x$ là số đúng, $\hat x$ là xấp xỉ, $x\ne0$`, 'So các xấp xỉ có độ lớn khác nhau', 1],
      ['ss2', 'Đúng tương đối đến r chữ số', r`$0{,}5\cdot10^{-r}<\delta\le5\cdot10^{-r}$`, r`$\delta$ là sai số tương đối`, 'Đề hỏi xấp xỉ đúng tới mấy chữ số', 1],
      ['ss3', 'Bốn nguồn sai số', 'Dữ liệu đầu vào, mô hình, rút gọn, làm tròn', 'Rút gọn là ngắt quá trình vô hạn', 'Câu hỏi phân loại', 1],
      ['ss4', 'Điều kiện và ổn định', 'Điều kiện: của **bài toán**. Ổn định: của **thuật toán**', '', 'Phân biệt hai khái niệm'],
      ['ss5', 'Độ chính xác máy', r`$\dfrac{|fl(x)-x|}{|x|}\le\varepsilon_M$`, r`$fl(x)$ là số máy lưu`, 'Giới hạn dưới của mọi sai số'],
    ],
    ge: [
      ['ge1', 'Nhân tử và phép khử', r`$m=\dfrac{a_{ik}}{a_{kk}}$, dòng i − m × dòng k`, r`$a_{kk}$ là phần tử trụ`, 'Khử ẩn thứ k', 1],
      ['ge2', 'Chọn phần tử trụ', 'Số có trị tuyệt đối lớn nhất trong cột k, từ dòng k trở xuống', 'Khi đó mọi nhân tử có |m| ≤ 1', 'Trước mỗi bước khử', 1],
      ['ge3', 'Thế ngược', r`$x_k=\dfrac{b_k-\sum_{j>k}u_{kj}x_j}{u_{kk}}$`, 'Tính từ ẩn cuối về ẩn đầu', 'Hệ tam giác trên', 1],
      ['ge4', 'Phân tích LU', r`$LU=PA$`, 'L chứa nhân tử, U tam giác trên, P là các lần đổi dòng', 'Giải nhiều hệ cùng ma trận A', 1],
      ['ge5', 'Giải hệ bằng LU', r`$Ly=Pb$ rồi $Ux=y$`, '', 'Đã có L, U, P'],
      ['ge6', 'Sai số và độ lệch', r`$e=x-x^*$, $\;r=b-Ax^*$`, r`$x^*$ là nghiệm tính được`, 'Độ lệch nhỏ chưa chắc sai số nhỏ'],
    ],
    ch: [
      ['ch1', 'Chuẩn vectơ', r`$\|x\|_1=\sum|x_i|$, $\;\|x\|_2=\sqrt{\sum x_i^2}$, $\;\|x\|_\infty=\max|x_i|$`, '', 'Đo độ lớn của vectơ', 1],
      ['ch2', 'Chuẩn ma trận', r`$\|A\|_1$: tổng **cột** lớn nhất. $\|A\|_\infty$: tổng **dòng** lớn nhất`, 'Cộng trị tuyệt đối', 'Tính tay số điều kiện', 1],
      ['ch3', 'Số điều kiện', r`$\mathrm{cond}(A)=\|A\|\cdot\|A^{-1}\|\ge1$`, r`Bằng $\infty$ khi A suy biến`, 'Xem hệ tốt hay tồi', 1],
      ['ch4', 'Sai số của nghiệm', r`$\dfrac{\|\Delta x\|}{\|x\|}\le\mathrm{cond}(A)\dfrac{\|\Delta b\|}{\|b\|}$`, r`$\Delta b$ là độ lệch của vế phải`, 'Vế phải có sai số', 1],
      ['ch5', 'Nghịch đảo 2×2', r`$\dfrac1{ad-bc}\begin{pmatrix}d&-b\\-c&a\end{pmatrix}$`, 'Đổi chỗ đường chéo chính, đổi dấu hai số kia', 'Tính cond của ma trận 2×2'],
      ['ch6', 'Cond của ma trận đường chéo', r`$\dfrac{\max|d_i|}{\min|d_i|}$`, '', 'Ma trận đường chéo'],
    ],
    nh: [
      ['nh1', 'Hàm cơ sở Lagrange', r`$V_i(x)=\prod_{j\ne i}\dfrac{x-x_j}{x_i-x_j}$`, 'Bằng 1 tại nút i, bằng 0 tại nút khác', 'Viết đa thức nội suy', 1],
      ['nh2', 'Công thức Lagrange', r`$p_N(x)=\sum_{i=0}^Nf_iV_i(x)$`, 'Thử: tổng các Vᵢ(x) bằng 1', 'Tính giá trị nội suy', 1],
      ['nh3', 'Sai số nội suy', r`$\dfrac{(x-x_0)\cdots(x-x_N)}{(N+1)!}f^{(N+1)}(\xi)$`, 'Lớn dần ra hai đầu', 'Đánh giá sai số'],
      ['nh4', 'Spline tuyến tính', r`$S(x)=f_{i-1}+\dfrac{f_i-f_{i-1}}{x_i-x_{i-1}}(x-x_{i-1})$`, r`$x\in[x_{i-1},x_i]$`, 'Nối thẳng từng khoảng', 1],
      ['nh5', 'Sai số spline tuyến tính', r`$\le\dfrac{h^2}8\max|f''|$`, 'h là khoảng dài nhất', 'Chọn số điểm cần chia'],
      ['nh6', 'Spline bậc ba', r`Khớp giá trị, $p'$, $p''$ ở nút trong. Tự nhiên: $p''=0$ ở hai đầu`, 'Thiếu 2 phương trình nên cần điều kiện biên', 'Câu hỏi lý thuyết', 1],
    ],
    hq: [
      ['hq1', 'Hệ phương trình hồi quy', r`$m\sum x^2+b\sum x=\sum xf$, $\;m\sum x+bN=\sum f$`, 'N là số điểm', 'Hồi quy tuyến tính y = mx + b', 1],
      ['hq2', 'Hệ số góc', r`$m=\dfrac{N\sum xf-\sum x\sum f}{N\sum x^2-(\sum x)^2}$`, '', 'Tính nhanh, không giải hệ', 1],
      ['hq3', 'Hệ số tự do', r`$b=\dfrac{\sum f-m\sum x}N=\bar f-m\bar x$`, '', 'Sau khi có m', 1],
      ['hq4', 'Ba cách đo sai số', r`$E_\infty=\max|\cdot|$, $\;E_1=\frac1n\sum|\cdot|$, $\;E_2=\sqrt{\frac1n\sum(\cdot)^2}$`, 'Trong ngoặc là độ lệch f(xₖ) − yₖ', 'So các đường cong khớp'],
      ['hq5', 'Hồi quy bậc cao', r`Phần tử dòng i, cột j của ma trận là $\sum x^{i+j}$, vế phải là $\sum x^if$`, 'i, j đếm từ 0', 'Khớp parabol'],
    ],
    cd: [
      ['cd1', 'Khoảng phân ly nghiệm', r`f liên tục và $f(a)f(b)<0$`, '', 'Trước khi chia đôi hoặc dây cung', 1],
      ['cd2', 'Chia đôi', r`$b=\dfrac{a+c}2$; $f(a)f(b)<0$ thì giữ $[a,b]$, không thì $[b,c]$`, '', 'Có khoảng phân ly', 1],
      ['cd3', 'Số lần chia đôi', r`$n\ge\log_2\dfrac{c-a}\varepsilon$`, r`$\varepsilon$ là độ chính xác`, 'Đề hỏi cần mấy bước', 1],
      ['cd4', 'Dây cung', r`$b=\dfrac{a\,f(c)-c\,f(a)}{f(c)-f(a)}$`, 'Chọn khoảng mới như chia đôi', 'Hay hội tụ một phía', 1],
      ['cd5', 'Khi chia đôi hỏng', 'Nghiệm kép, điểm kỳ dị, khoảng có nhiều nghiệm', '', 'Câu hỏi nhận xét'],
    ],
    nt: [
      ['nt1', 'Newton', r`$x_{k+1}=x_k-\dfrac{f(x_k)}{f'(x_k)}$`, 'Hội tụ bậc 2 khi gần nghiệm', 'Có đạo hàm', 1],
      ['nt2', 'Cát tuyến', r`$x_{k+1}=x_k-f(x_k)\dfrac{x_k-x_{k-1}}{f(x_k)-f(x_{k-1})}$`, 'Bậc khoảng 1,618, cần 2 điểm đầu', 'Không có đạo hàm', 1],
      ['nt3', 'Lặp điểm bất động', r`$x_{k+1}=g(x_k)$`, r`Hội tụ khi $|g'(x)|<1$ quanh $x^*$`, 'Viết được x = g(x)', 1],
      ['nt4', 'Bairstow', r`Tìm $x^2+px+q$ sao cho phần dư $b_0+b_1x=0$`, 'Chỉ cho đa thức, ra cả nghiệm phức', 'Câu hỏi lý thuyết'],
      ['nt5', 'Cần khoảng phân ly không', 'Có: chia đôi, dây cung. Không: Newton, cát tuyến, lặp, Bairstow', '', 'So sánh phương pháp', 1],
    ],
    dh: [
      ['dh1', 'Sai phân thuận, ngược', r`$\dfrac{f(x+h)-f(x)}h$, $\;\dfrac{f(x)-f(x-h)}h$`, r`Sai số $O(h)$`, 'Điểm ở đầu hoặc cuối bảng', 1],
      ['dh2', 'Sai phân trung tâm', r`$\dfrac{f(x+h)-f(x-h)}{2h}$`, r`Sai số $O(h^2)$`, 'Điểm ở giữa, chính xác hơn', 1],
      ['dh3', 'Đạo hàm cấp hai', r`$\dfrac{f(x+h)-2f(x)+f(x-h)}{h^2}$`, '', r`Tính gần đúng $f''$`, 1],
      ['dh4', 'Bước h tốt nhất', r`Thuận: $\sqrt\varepsilon$. Trung tâm: $\varepsilon^{1/3}$. Cấp hai: $\varepsilon^{1/4}$`, r`$\varepsilon$ là độ chính xác máy`, 'Giải thích vì sao h quá nhỏ lại sai'],
    ],
    tp: [
      ['tp1', 'Hình thang mở rộng', r`$\dfrac h2[f_0+2f_1+\dots+2f_{n-1}+f_n]$`, r`$h=\dfrac{b-a}n$, sai số $O(h^2)$`, 'n bất kỳ', 1],
      ['tp2', 'Simpson 1/3 mở rộng', r`$\dfrac h3[f_0+4f_1+2f_2+4f_3+\dots+f_n]$`, r`n **chẵn**, sai số $O(h^4)$`, 'Cần chính xác hơn', 1],
      ['tp3', 'Simpson 3/8', r`$\dfrac{3h}8[f_0+3f_1+3f_2+f_3]$`, 'Ba khoảng', 'n chia hết cho 3', 1],
      ['tp4', 'Newton-Cotes', 'Thay f bằng đa thức nội suy trên lưới cách đều rồi tích phân', 'Bậc 1, 2, 3 cho hình thang, Simpson 1/3, 3/8', 'Câu hỏi lý thuyết'],
    ],
    vp: [
      ['vp1', 'Euler thuận', r`$y_{n+1}=y_n+hf(y_n,t_n)$`, r`Sai số toàn cục $O(h)$`, 'Đơn giản nhất', 1],
      ['vp2', 'Euler ngược', r`$y_{n+1}=y_n+hf(y_{n+1},t_{n+1})$`, 'Công thức ẩn, ổn định', 'Phải giải phương trình mỗi bước'],
      ['vp3', 'Euler cải biên', r`$y_{n+1}=y_n+\dfrac h2[f(y_n,t_n)+f(y_{n+1},t_{n+1})]$`, r`Sai số toàn cục $O(h^2)$`, 'Quy tắc hình thang'],
      ['vp4', 'Runge-Kutta bậc 2', r`$k_1=hf(y_n,t_n)$, $k_2=hf(y_n+k_1,t_{n+1})$, $y_{n+1}=y_n+\frac12(k_1+k_2)$`, r`Sai số toàn cục $O(h^2)$`, 'Đề bắt dùng RK2', 1],
      ['vp5', 'Runge-Kutta bậc 4', r`$y_{n+1}=y_n+\frac16(k_1+2k_2+2k_3+k_4)$`, r`$k_2,k_3$ ở giữa bước, $k_4$ ở cuối bước, tiến theo $k_3$`, 'Đề bắt dùng RK4', 1],
      ['vp6', 'Ổn định của Euler thuận', r`$y'=-\alpha y$: ổn định khi $\alpha h<2$, không dao động khi $\alpha h<1$`, '', 'Chọn bước h', 1],
      ['vp7', 'Hạ bậc', r`$y''=F$: đặt $z=y'$ rồi giải hệ $y'=z$, $z'=F$`, '', 'Phương trình bậc hai', 1],
    ],
    ct: [
      ['ct1', 'Điều kiện cần và đủ', r`Cần: $\nabla f=0$. Đủ: thêm H xác định dương`, r`Ma trận 2×2: $h_{11}>0$ và $\det H>0$`, 'Tìm cực tiểu bằng giải tích', 1],
      ['ct2', 'Bỏ đoạn nào', r`$f_1<f_2$: $b=x_2$. $\;f_1>f_2$: $a=x_1$`, 'Bỏ phía có giá trị lớn hơn', 'Mọi phương pháp một biến', 1],
      ['ct3', 'Sơ đồ chia đôi', r`$x_{1,2}=a+\dfrac{b-a}2\mp\dfrac e2$, dừng khi $b-a<2e$`, '', 'Đề cho sai số e', 1],
      ['ct4', 'Lát cắt vàng', r`$x_1=a+0{,}382(b-a)$, $\;x_2=a+0{,}618(b-a)$`, 'Khoảng còn 61,8% mỗi bước', 'Không cần biết trước số bước', 1],
      ['ct5', 'Fibonacci', r`$x_1=a+\dfrac{F_{N-1-k}}{F_{N+1-k}}(b-a)$, $\;x_2=a+\dfrac{F_{N-k}}{F_{N+1-k}}(b-a)$`, r`$F_0=F_1=1$, k đếm từ 0`, 'Đề cho trước N', 1],
    ],
    gd: [
      ['gd1', 'Phương pháp gradient', r`$x^{k+1}=x^k-\alpha_k\nabla f(x^k)$`, '', 'Chỉ cần đạo hàm cấp một', 1],
      ['gd2', 'Bước tối ưu cho hàm bậc hai', r`$\alpha=\dfrac{g^Tg}{g^THg}$`, r`$g=\nabla f(x^k)$, H là Hessian`, 'Thủ tục 1, làm tay nhanh', 1],
      ['gd3', 'Điều kiện nhận bước', r`$f(u)-f(x^k)\le-\varepsilon\alpha\|\nabla f(x^k)\|^2$`, r`$u=x^k-\alpha\nabla f(x^k)$, không đạt thì $\alpha/2$`, 'Thủ tục 2', 1],
      ['gd4', 'Newton nhiều biến', r`Giải $H\,d=-\nabla f$ rồi $x^{k+1}=x^k+d$`, 'Hàm bậc hai: một bước là tới', 'Có Hessian', 1],
      ['gd5', 'Tìm theo tọa độ', r`Thử $x\pm\alpha e_i$ lần lượt từng trục. Hết vòng không nhích thì $\alpha\leftarrow\lambda\alpha$`, r`$0<\lambda<1$`, 'Không có đạo hàm'],
    ],
    dh1: [
      ['dx1', 'Đưa về chính tắc', r`max → min (−f). $\le$: cộng biến bù. $\ge$: trừ biến bù`, r`Biến tự do: $x^+-x^-$`, 'Bước đầu của mọi bài', 1],
      ['dx2', 'Ước lượng', r`$\Delta_j=\sum c_ix_{ij}-c_j$`, 'Cột cơ sở luôn có Δ = 0', 'Dòng cuối của bảng', 1],
      ['dx3', 'Tối ưu của bài min', r`Mọi $\Delta_j\le0$`, 'Theo quy ước của slide', 'Khi nào dừng', 1],
      ['dx4', 'Cột xoay, dòng xoay', r`Cột: $\Delta$ dương lớn nhất. Dòng: $\theta=\dfrac{x_i}{x_{ij_0}}$ nhỏ nhất`, r`Chỉ xét $x_{ij_0}>0$`, 'Mỗi bước lặp', 1],
      ['dx5', 'Quy tắc hình chữ nhật', 'Ô mới = ô cũ − (cùng dòng, cột xoay) × (cùng cột, dòng xoay mới)', 'Dòng xoay mới = dòng cũ chia phần tử xoay', 'Biến đổi bảng', 1],
      ['dx6', 'Không bị chặn', r`Có $\Delta_j>0$ mà cả cột j không có số dương`, '', 'Kết luận không có tối ưu', 1],
    ],
    hp: [
      ['hp1', 'Pha 1', 'Min tổng biến giả. Bằng 0: sang pha 2. Lớn hơn 0: bài gốc không có phương án', '', 'Không có sẵn cột đơn vị', 1],
      ['hp2', 'Pha 2', 'Bỏ cột biến giả, trả lại c gốc, tính lại Δ', '', 'Sau pha 1', 1],
      ['hp3', 'Lập đối ngẫu', r`$=$ ↔ y tùy ý. $\ge$ ↔ $y\ge0$. $x_j\ge0$ ↔ $\sum a_{ij}y_i\le c_j$. $x_j$ tùy ý ↔ dấu bằng`, 'Gốc là bài min, đối ngẫu là bài max', 'Viết bài đối ngẫu', 1],
      ['hp4', 'Đối ngẫu yếu và mạnh', r`Yếu: $c^Tx\ge b^Ty$. Mạnh: $c^Tx^*=b^Ty^*$`, '', 'Chứng tỏ một phương án tối ưu', 1],
      ['hp5', 'Độ lệch bù', r`$x_j>0$ thì ràng buộc đối ngẫu j có dấu bằng`, r`$x_j(c_j-\sum a_{ij}y_i)=0$, $\;y_i(\sum a_{ij}x_j-b_i)=0$`, 'Kiểm tra phương án cho trước', 1],
    ],
  });
}
