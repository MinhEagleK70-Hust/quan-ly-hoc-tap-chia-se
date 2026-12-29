/* Tính toán khoa học (Minh Nê): bài làm tay. s ghi rõ đề lấy từ slide hay do app soạn. Lời giải đều do app soạn, số đã tính lại bằng máy. Bài mới thêm vào cuối, giữ nguyên id. */
{
  const T = String.raw, SL = 'Đề từ slide, lời giải do app soạn', TS = 'Đề và lời giải do app soạn theo slide';
  STUDY.essay('MNTTKH', [
    { id: 'ss-1', t: 'ss', min: 8, n: 'Bốn nguồn sai số khi tính diện tích Trái Đất', s: SL, g: ['c0', 9], q: T`Diện tích bề mặt Trái Đất tính bởi $S=4\pi r^2$ với $r=6370$ km.

**a)** Chỉ ra bốn nguồn sai số trong phép tính này.

**b)** Nếu lấy $\pi\approx3{,}14$ và coi $r$ đúng tuyệt đối thì S đúng tương đối đến mấy chữ số?`, a: T`**a)**

- Dữ liệu đầu vào: $r=6370$ km là số đo thực nghiệm.
- Mô hình: Trái Đất không phải hình cầu tròn đều.
- Rút gọn: xuất hiện khi phải ngắt quá trình vô hạn trong lúc thực hiện phép toán.
- Làm tròn: $\pi$ là số vô tỉ, chỉ viết được hữu hạn chữ số.

**b)** S tỉ lệ với $\pi$ nên sai số tương đối của S bằng sai số tương đối của $\pi$:

$$\delta=\frac{|3{,}14-3{,}141593|}{3{,}141593}\approx5{,}07\cdot10^{-4}$$

$0{,}5\cdot10^{-3}<5{,}07\cdot10^{-4}\le5\cdot10^{-3}$ nên **r = 3**.` },
    { id: 'ss-2', t: 'ss', min: 10, n: 'Cùng một biểu thức, hai cách tính', s: TS, g: ['c0', 14], q: T`Cần tính $y=\sqrt{x+1}-\sqrt x$ với $x=10000$. Mọi kết quả trung gian chỉ giữ 4 chữ số sau dấu phẩy, riêng kết quả cuối giữ 8 chữ số.

**a)** Tính trực tiếp.

**b)** Tính theo $y=\dfrac1{\sqrt{x+1}+\sqrt x}$.

**c)** Giá trị đúng là 0,00499988. Cách nào ổn định số hơn, vì sao?`, a: T`**a)** $\sqrt{10001}\approx100{,}0050$, $\sqrt{10000}=100$. Hiệu là **0,0050**. Chỉ còn 2 chữ số có nghĩa.

**b)** Mẫu số $100{,}0050+100=200{,}0050$, $y=1/200{,}0050=$ **0,00499988**.

**c)** Cách b ổn định hơn. Cách a trừ hai số gần bằng nhau: các chữ số đầu triệt tiêu, chỉ còn lại phần đã bị làm tròn, nên sai số tương đối phình to. Bài toán thì vẫn là một, chỉ có **thuật toán** khác nhau. Đây đúng là ý của khái niệm ổn định số.` },
    { id: 'ge-1', t: 'ge', min: 15, n: 'Dùng lại L, U cho vế phải mới', s: 'Ma trận từ slide, vế phải và lời giải do app soạn', g: ['c2', 25], q: T`Slide đã phân tích

$$A=\begin{pmatrix}10&-7&0\\-3&2&6\\5&-1&5\end{pmatrix},\;L=\begin{pmatrix}1&0&0\\0{,}5&1&0\\-0{,}3&-0{,}04&1\end{pmatrix},\;U=\begin{pmatrix}10&-7&0\\0&2{,}5&5\\0&0&6{,}2\end{pmatrix},\;P=\begin{pmatrix}1&0&0\\0&0&1\\0&1&0\end{pmatrix}$$

**a)** Kiểm tra $LU=PA$.

**b)** Giải $Ax=b$ với $b=(3;5;9)^T$ mà không khử lại.`, a: T`**a)** P đổi chỗ dòng 2 và dòng 3 của A, nên $PA$ có các dòng $(10;-7;0)$, $(5;-1;5)$, $(-3;2;6)$.

- Dòng 1 của LU: $(10;-7;0)$.
- Dòng 2: $0{,}5(10;-7;0)+(0;2{,}5;5)=(5;-1;5)$.
- Dòng 3: $-0{,}3(10;-7;0)-0{,}04(0;2{,}5;5)+(0;0;6{,}2)=(-3;\,2{,}1-0{,}1;\,-0{,}2+6{,}2)=(-3;2;6)$.

Khớp.

**b)** $Pb=(3;9;5)$.

Giải $Ly=Pb$: $y_1=3$; $y_2=9-0{,}5\cdot3=7{,}5$; $y_3=5+0{,}3\cdot3+0{,}04\cdot7{,}5=6{,}2$.

Giải $Ux=y$: $x_3=6{,}2/6{,}2=1$; $x_2=(7{,}5-5\cdot1)/2{,}5=1$; $x_1=(3+7\cdot1)/10=1$.

**x = (1; 1; 1)**. Thử lại: $10-7=3$, $-3+2+6=5$, $5-1+5=9$.` },
    { id: 'ge-2', t: 'ge', min: 15, n: 'Phần tử trụ quá nhỏ', s: SL, g: ['c2', 42], q: T`Hệ sau có nghiệm đúng $(0;-1;1)$:

$$10x_1-7x_2=7,\quad-3x_1+2{,}099x_2+6x_3=3{,}901,\quad5x_1-x_2+5x_3=6$$

Máy giả định chỉ giữ 5 chữ số có nghĩa.

**a)** Khử $x_1$, rồi khử $x_2$ **không** đổi dòng. Tìm nghiệm.

**b)** Làm lại với việc chọn trụ lớn nhất. Nhận xét.`, a: T`**Khử $x_1$** (nhân tử $-0{,}3$ và $0{,}5$):

- $-0{,}001x_2+6x_3=6{,}001$
- $2{,}5x_2+5x_3=2{,}5$

**a)** Nhân tử $2{,}5/(-0{,}001)=-2500$. Dòng 3 trừ $(-2500)$ × dòng 2:

- hệ số $x_3$: $5+2500\cdot6=15005$
- vế phải: $2500\cdot6{,}001=15002{,}5$, làm tròn 5 chữ số thành $15002$; cộng $2{,}5$ được $15004{,}5$, làm tròn thành $15004$

$x_3=15004/15005=0{,}99993$.

$x_2=\dfrac{6{,}001-6\cdot0{,}99993}{-0{,}001}$. Tính $6\cdot0{,}99993=5{,}9996$, hiệu $0{,}0014$. Slide giữ hiệu là $0{,}0015$ nên được $x_2=-1{,}5$, từ đó $x_1=(7+7\cdot(-1{,}5))/10=-0{,}35$. (Trang 45 in $-3{,}5$, trang 46 in $-0{,}35$; số đúng là $-0{,}35$.)

Dù làm tròn kiểu nào thì $x_1,x_2$ cũng **sai hẳn** so với $(0;-1)$.

**b)** Đổi hai dòng để trụ là 2,5. Nhân tử $-0{,}001/2{,}5=-0{,}0004$:

$(6+0{,}0004\cdot5)x_3=6{,}001+0{,}0004\cdot2{,}5$, tức $6{,}002x_3=6{,}002$, $x_3=1$.

$x_2=(2{,}5-5)/2{,}5=-1$, $x_1=(7-7)/10=0$. **Đúng nghiệm.**

Nhân tử lớn làm sai số làm tròn ở dòng 2 bị nhân lên 2500 lần. Chọn trụ lớn nhất giữ mọi nhân tử có trị tuyệt đối không quá 1.` },
    { id: 'ch-1', t: 'ch', min: 15, n: 'Vì sao độ lệch nhỏ mà sai số lớn', s: SL, g: ['c2', 49], q: T`Cho $A=\begin{pmatrix}0{,}780&0{,}563\\0{,}913&0{,}659\end{pmatrix}$, $b=(0{,}217;0{,}254)^T$. Nghiệm đúng $x=(1;-1)$, nghiệm tính với 3 chữ số là $x^*=(-0{,}443;1)$.

**a)** Tính sai số $e=x-x^*$ và độ lệch $r=b-Ax^*$.

**b)** Tính $\mathrm{cond}_1(A)$, biết $\det A=10^{-6}$.

**c)** Dùng kết quả b giải thích câu a.`, a: T`**a)** $e=(1+0{,}443;\,-1-1)=$ **(1,443; −2)**.

$r_1=0{,}217-(0{,}780\cdot(-0{,}443)+0{,}563)=-0{,}00046$; $r_2=0{,}254-(0{,}913\cdot(-0{,}443)+0{,}659)=-0{,}000541$.

(Slide trang 52 in $e_1=1{,}433$, tính lại là 1,443.)

**b)** $A^{-1}=10^6\begin{pmatrix}0{,}659&-0{,}563\\-0{,}913&0{,}780\end{pmatrix}$.

- $\|A\|_1=\max(0{,}780+0{,}913;\,0{,}563+0{,}659)=1{,}693$.
- $\|A^{-1}\|_1=10^6\max(0{,}659+0{,}913;\,0{,}563+0{,}780)=1{,}572\cdot10^6$.

$\mathrm{cond}_1(A)=1{,}693\cdot1{,}572\cdot10^6\approx$ **2,66·10⁶**.

**c)** $x^*$ là nghiệm đúng của hệ có vế phải $b-r$. Vế phải chỉ lệch cỡ $10^{-3}$ lần, nhưng nghiệm có thể lệch gấp tới $2{,}66\cdot10^6$ lần mức đó. Hệ này có điều kiện tồi nên độ lệch nhỏ không bảo đảm sai số nhỏ. Tính với 3 chữ số thì mất khoảng 6 chữ số, tức là mất sạch.` },
    { id: 'ch-2', t: 'ch', min: 12, n: 'Chứng minh bất đẳng thức sai số', s: SL, g: ['c2', 71], q: T`Cho $Ax=b$ và $A(x+\Delta x)=b+\Delta b$, A không suy biến, $b\ne0$.

**a)** Chứng minh $\dfrac{\|\Delta x\|}{\|x\|}\le\mathrm{cond}(A)\dfrac{\|\Delta b\|}{\|b\|}$.

**b)** Biết $\mathrm{cond}(A)=200$ và vế phải đo được với sai số tương đối 0,05%. Nghiệm sai tương đối nhiều nhất bao nhiêu?`, a: T`**a)** Trừ hai hệ: $A\Delta x=\Delta b$, nên $\Delta x=A^{-1}\Delta b$ và

$$\|\Delta x\|\le\|A^{-1}\|\,\|\Delta b\|\qquad(1)$$

Từ $b=Ax$ có $\|b\|\le\|A\|\,\|x\|$, tức

$$\frac1{\|x\|}\le\frac{\|A\|}{\|b\|}\qquad(2)$$

Nhân (1) với (2), hai vế đều không âm:

$$\frac{\|\Delta x\|}{\|x\|}\le\|A\|\,\|A^{-1}\|\frac{\|\Delta b\|}{\|b\|}=\mathrm{cond}(A)\frac{\|\Delta b\|}{\|b\|}$$

**b)** Nhiều nhất $200\cdot0{,}05\%=$ **10%**.` },
    { id: 'nh-1', t: 'nh', min: 12, n: 'Viết đa thức Lagrange qua ba điểm', s: 'Bộ điểm từ slide, lời giải do app soạn', g: ['c3', 14], q: T`Cho ba điểm $(-1;0),(0;1),(1;3)$.

**a)** Viết các hàm cơ sở $V_0,V_1,V_2$.

**b)** Viết đa thức nội suy, rút gọn về dạng $a_0+a_1x+a_2x^2$.

**c)** Tính giá trị tại $x=0{,}5$ và so với spline tuyến tính.`, a: T`**a)**

- $V_0=\dfrac{(x-0)(x-1)}{(-1-0)(-1-1)}=\dfrac{x^2-x}2$
- $V_1=\dfrac{(x+1)(x-1)}{(0+1)(0-1)}=1-x^2$
- $V_2=\dfrac{(x+1)(x-0)}{(1+1)(1-0)}=\dfrac{x^2+x}2$

**b)** $p_2=0\cdot V_0+1\cdot V_1+3\cdot V_2=1-x^2+\dfrac32x^2+\dfrac32x=$ **1 + 1,5x + 0,5x²**, đúng kết quả giải hệ trong slide.

**c)** $p_2(0{,}5)=1+0{,}75+0{,}125=1{,}875$.

Spline tuyến tính trên $[0,1]$ là $2x+1$, tại 0,5 được 2. Hai cách nội suy cho hai số khác nhau vì chúng giả thiết khác nhau về hình dạng đường cong giữa các điểm.` },
    { id: 'nh-2', t: 'nh', min: 20, n: 'Spline bậc ba tự nhiên qua ba điểm', s: TS, g: ['c3', 36], q: T`Tìm spline bậc ba với điều kiện biên tự nhiên đi qua $(0;0),(1;1),(2;0)$.

Gợi ý: bộ điểm đối xứng qua $x=1$, nên chỉ cần tìm đa thức trên $[0,1]$.`, a: T`Trên $[0,1]$ đặt $p_1(x)=a+bx+cx^2+dx^3$.

- $p_1(0)=0$ cho $a=0$.
- Tự nhiên: $p_1''(0)=2c=0$ cho $c=0$.
- $p_1(1)=1$ cho $b+d=1$.
- Đối xứng qua $x=1$ và đạo hàm cấp một liên tục nên $p_1'(1)=0$: $b+3d=0$.

Giải ra $d=-0{,}5$, $b=1{,}5$.

$$S(x)=\begin{cases}1{,}5x-0{,}5x^3,&0\le x\le1\\1{,}5(2-x)-0{,}5(2-x)^3,&1\le x\le2\end{cases}$$

**Kiểm tra tại $x=1$:** hai bên cùng bằng 1; đạo hàm cấp một $1{,}5-1{,}5=0$ và $-(1{,}5-1{,}5)=0$; đạo hàm cấp hai cùng bằng $-3$. Hai đầu mút đạo hàm cấp hai bằng 0. Thỏa mọi điều kiện.` },
    { id: 'hq-1', t: 'hq', min: 15, n: 'Đường thẳng hồi quy và ba loại sai số', s: 'Số liệu từ slide, câu b do app thêm', g: ['c3', 51], q: T`Cho $x$: 1, 3, 4, 5 và $f$: 2, 4, 3, 1.

**a)** Lập bảng tổng, tìm đường thẳng $y=mx+b$ theo bình phương tối thiểu.

**b)** Tính $E_\infty$, $E_1$, $E_2$.`, a: T`**a)**

| x | f | x² | xf |
|---|---|---|---|
| 1 | 2 | 1 | 2 |
| 3 | 4 | 9 | 12 |
| 4 | 3 | 16 | 12 |
| 5 | 1 | 25 | 5 |
| **13** | **10** | **51** | **31** |

Hệ: $51m+13b=31$, $13m+4b=10$.

$m=\dfrac{4\cdot31-13\cdot10}{4\cdot51-13^2}=\dfrac{-6}{35}$, $b=\dfrac{10+13\cdot6/35}4=\dfrac{107}{35}$.

**y = −(6/35)x + 107/35 ≈ −0,1714x + 3,0571**

**b)** Giá trị trên đường thẳng: $2{,}8857;\,2{,}5429;\,2{,}3714;\,2{,}2$. Độ lệch $f-y$: $-0{,}8857;\,1{,}4571;\,0{,}6286;\,-1{,}2$.

- $E_\infty=$ **1,4571**
- $E_1=(0{,}8857+1{,}4571+0{,}6286+1{,}2)/4=$ **1,0429**
- $E_2=\sqrt{4{,}7429/4}=$ **1,0889**

Phép thử: tổng các độ lệch bằng 0.` },
    { id: 'hq-2', t: 'hq', min: 20, n: 'Khớp parabol', s: SL, g: ['c3', 54], q: T`Tìm $y=ax^2+bx+c$ khớp với dữ liệu theo bình phương tối thiểu:

| x | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| y | 1 | 8 | 27 | 64 | 125 | 216 | 350 | 560 |

Cho sẵn: $\sum x=36$, $\sum x^2=204$, $\sum x^3=1296$, $\sum x^4=8772$.`, a: T`Vế phải: $\sum y=1351$, $\sum xy=9205$, $\sum x^2y=65191$.

Hệ phương trình chuẩn:

$$\begin{cases}8772a+1296b+204c=65191\\1296a+204b+36c=9205\\204a+36b+8c=1351\end{cases}$$

**Khử c.** Từ phương trình ba: $c=(1351-204a-36b)/8$. Thay vào:

- phương trình hai: $378a+42b=3125{,}5$
- phương trình một: $3570a+378b=30740{,}5$

Lấy phương trình một trừ 9 lần phương trình hai: $168a=2611$, $a=15{,}5417$.

$b=(3125{,}5-378\cdot15{,}5417)/42=-65{,}4583$.

$c=(1351-204\cdot15{,}5417+36\cdot65{,}4583)/8=67{,}125$.

**y = 15,5417x² − 65,4583x + 67,125**

Dữ liệu thật ra gần với $x^3$, nên parabol khớp chưa tốt, nhất là ở hai đầu.` },
    { id: 'cd-1', t: 'cd', min: 12, n: 'Đếm số bước rồi chia đôi', s: TS, g: ['c4', 13], q: T`Cho $f(x)=x^3-x-2$.

**a)** Chứng tỏ $[1;2]$ là khoảng phân ly nghiệm và nghiệm trong đó là duy nhất.

**b)** Cần mấy lần chia đôi để khoảng chứa nghiệm ngắn hơn 0,01?

**c)** Làm 3 lần đầu.`, a: T`**a)** f liên tục, $f(1)=-2<0$, $f(2)=4>0$ nên có nghiệm. $f'(x)=3x^2-1>0$ trên $[1;2]$ nên f tăng, nghiệm duy nhất.

**b)** $n\ge\log_2\dfrac{2-1}{0{,}01}=\log_2100\approx6{,}64$. Cần **7 lần**.

**c)**

| Lần | a | b | c | f(b) | Khoảng mới |
|---|---|---|---|---|---|
| 1 | 1 | 1,5 | 2 | −0,125 | [1,5; 2] |
| 2 | 1,5 | 1,75 | 2 | 1,6094 | [1,5; 1,75] |
| 3 | 1,5 | 1,625 | 1,75 | 0,666 | [1,5; 1,625] |

Nghiệm đúng khoảng 1,5214, nằm trong khoảng cuối.` },
    { id: 'cd-2', t: 'cd', min: 10, n: 'Chia đôi gặp điểm kỳ dị', s: TS, g: ['c4', 18], q: T`Áp dụng phương pháp chia đôi cho $f(x)=\dfrac1{x-1}$ trên $[0;3]$.

**a)** $f(0)f(3)<0$ có bảo đảm có nghiệm không?

**b)** Làm 4 bước. Dãy đi tới đâu?

**c)** Muốn phát hiện tình huống này thì kiểm tra gì?`, a: T`**a)** Không. Định lý cần f **liên tục** trên cả đoạn, mà f gián đoạn tại $x=1$. Thực ra phương trình $1/(x-1)=0$ vô nghiệm.

**b)** $f(0)=-1$, $f(3)=0{,}5$.

| Bước | a | b | c | f(b) | Khoảng mới |
|---|---|---|---|---|---|
| 1 | 0 | 1,5 | 3 | 2 | [0; 1,5] |
| 2 | 0 | 0,75 | 1,5 | −4 | [0,75; 1,5] |
| 3 | 0,75 | 1,125 | 1,5 | 8 | [0,75; 1,125] |
| 4 | 0,75 | 0,9375 | 1,125 | −16 | [0,9375; 1,125] |

Khoảng co về **x = 1**, là điểm kỳ dị chứ không phải nghiệm.

**c)** Nhìn $|f(b)|$: nghiệm thật thì $|f(b)|$ giảm về 0, còn ở đây nó tăng gấp đôi mỗi bước. Vì vậy nên dùng thêm điều kiện dừng $|f(x_k)|<\varepsilon$.` },
    { id: 'nt-1', t: 'nt', min: 12, n: 'Newton tính căn bậc hai', s: TS, g: ['c4', 33], q: T`**a)** Dùng phương pháp Newton cho $f(x)=x^2-a$, chứng minh $x_{k+1}=\dfrac12\left(x_k+\dfrac a{x_k}\right)$.

**b)** Tính $\sqrt5$ từ $x_0=2$, làm 3 bước, giữ 6 chữ số.

**c)** Chuyện gì xảy ra nếu $x_0=0$? Nếu $x_0=-2$?`, a: T`**a)** $f'(x)=2x$:

$$x_{k+1}=x_k-\frac{x_k^2-a}{2x_k}=\frac{2x_k^2-x_k^2+a}{2x_k}=\frac12\Big(x_k+\frac a{x_k}\Big)$$

**b)**

- $x_1=\frac12(2+2{,}5)=2{,}25$
- $x_2=\frac12(2{,}25+5/2{,}25)=2{,}236111$
- $x_3=\frac12(2{,}236111+5/2{,}236111)=$ **2,236068**

Giá trị đúng 2,236068. Hai bước đầu đã đúng 4 chữ số, thấy rõ hội tụ bình phương.

**c)** $x_0=0$ thì $f'(0)=0$, phải chia cho 0, không chạy được. $x_0=-2$ thì mọi số trong dãy đều âm, hội tụ về $-\sqrt5$.` },
    { id: 'nt-2', t: 'nt', min: 15, n: 'Chọn g thế nào để lặp hội tụ', s: 'Phương trình từ slide, câu hỏi và lời giải do app soạn', g: ['c4', 52], q: T`Phương trình $x^2-x-2=0$ có nghiệm $x=2$ và $x=-1$.

**a)** Với $g_1=\sqrt{x+2}$ và $g_2=x^2-2$, tính $|g'|$ tại $x=2$ rồi kết luận.

**b)** Xét $g_3=1+\dfrac2x$. Kiểm tra nó tương đương với phương trình và có hội tụ về 2 không.

**c)** Lặp $g_3$ bốn bước từ $x_1=1{,}5$.`, a: T`**a)** $g_1'=\dfrac1{2\sqrt{x+2}}$, $|g_1'(2)|=0{,}25<1$: **hội tụ**. $g_2'=2x$, $|g_2'(2)|=4>1$: **không hội tụ**.

**b)** $x=1+\dfrac2x\Leftrightarrow x^2=x+2$ (với $x\ne0$), đúng phương trình. $g_3'=-\dfrac2{x^2}$, $|g_3'(2)|=0{,}5<1$: **hội tụ** nếu xuất phát đủ gần 2. Vì $g_3'<0$ nên dãy nhảy hai phía nghiệm.

**c)**

- $x_2=1+2/1{,}5=2{,}3333$
- $x_3=1+2/2{,}3333=1{,}8571$
- $x_4=1+2/1{,}8571=2{,}0769$
- $x_5=1+2/2{,}0769=1{,}9630$

Sai số lần lượt $0{,}3333;\,0{,}1429;\,0{,}0769;\,0{,}0370$, mỗi bước còn khoảng một nửa, đúng với $|g_3'(2)|=0{,}5$.` },
    { id: 'dh-1', t: 'dh', min: 15, n: 'So sánh ba công thức sai phân', s: SL, g: ['c5', 11], q: T`Cho $f(x)=\sin x$, tính gần đúng $f'(\pi/3)$. Giá trị đúng là 0,5.

**a)** Dùng ba công thức với $h=0{,}1$ và $h=0{,}01$.

**b)** Khi h giảm 10 lần, sai số của mỗi công thức giảm mấy lần? Giải thích.`, a: T`Các giá trị (radian): $\sin(\pi/3)=0{,}866025$.

| h | f(x − h) | f(x + h) |
|---|---|---|
| 0,1 | 0,811782 | 0,911616 |
| 0,01 | 0,860982 | 0,870982 |

**a)**

| h | Thuận | Ngược | Trung tâm |
|---|---|---|---|
| 0,1 | 0,45590 (lệch −0,04410) | 0,54243 (lệch 0,04243) | 0,49917 (lệch −0,00083) |
| 0,01 | 0,49566 (lệch −0,00434) | 0,50432 (lệch 0,00432) | 0,49999 (lệch −0,0000083) |

**b)** Thuận và ngược giảm khoảng **10 lần** vì sai số $O(h)$. Trung tâm giảm khoảng **100 lần** vì sai số $O(h^2)$.

Thuận lệch xuống, ngược lệch lên gần bằng nhau. Trung tâm là trung bình của hai cái nên phần lớn sai số triệt tiêu.` },
    { id: 'dh-2', t: 'dh', min: 12, n: 'Dựng công thức đạo hàm cấp hai', s: SL, g: ['c5', 13], q: T`**a)** Từ khai triển Taylor của $f(x+h)$ và $f(x-h)$, dựng công thức gần đúng của $f''(x)$ và cho biết bậc sai số.

**b)** Một vật có quãng đường $s(1{,}9)=7{,}22$; $s(2)=8$; $s(2{,}1)=8{,}82$ (mét, giây). Tính gần đúng vận tốc và gia tốc tại $t=2$.`, a: T`**a)**

$$f(x\pm h)=f\pm hf'+\frac{h^2}2f''\pm\frac{h^3}6f'''+\frac{h^4}{24}f^{(4)}\pm\dots$$

Cộng hai khai triển, các số hạng lẻ mất: $f(x+h)+f(x-h)=2f+h^2f''+\dfrac{h^4}{12}f^{(4)}+\dots$

$$f''(x)=\frac{f(x+h)-2f(x)+f(x-h)}{h^2}-\frac{h^2}{12}f^{(4)}(x)-\dots$$

Bậc sai số **O(h²)**.

**b)** Vận tốc, sai phân trung tâm: $\dfrac{8{,}82-7{,}22}{0{,}2}=$ **8 m/s**.

Gia tốc: $\dfrac{8{,}82-2\cdot8+7{,}22}{0{,}01}=\dfrac{0{,}04}{0{,}01}=$ **4 m/s²**.` },
    { id: 'tp-1', t: 'tp', min: 18, n: 'Ba công thức cho cùng một tích phân', s: TS, g: ['c5', 27], q: T`Tính gần đúng $I=\int_1^2\dfrac{dx}x$ với $n=6$ bằng hình thang, Simpson 1/3 và Simpson 3/8 (áp dụng hai lần). So với $\ln2=0{,}693147$.`, a: T`$h=1/6$.

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| x | 1 | 7/6 | 4/3 | 3/2 | 5/3 | 11/6 | 2 |
| f | 1 | 0,857143 | 0,75 | 0,666667 | 0,6 | 0,545455 | 0,5 |

**Hình thang**, hệ số 1, 2, 2, 2, 2, 2, 1: tổng $1{,}5+2\cdot3{,}419264=8{,}338528$. $I\approx\dfrac1{12}\cdot8{,}338528=$ **0,694877**.

**Simpson 1/3**, hệ số 1, 4, 2, 4, 2, 4, 1: tổng $1{,}5+4\cdot2{,}069264+2\cdot1{,}35=12{,}477056$. $I\approx\dfrac1{18}\cdot12{,}477056=$ **0,693170**.

**Simpson 3/8** hai lần, hệ số 1, 3, 3, 2, 3, 3, 1: tổng $1{,}5+3\cdot2{,}752597+2\cdot0{,}666667=11{,}091126$. $I\approx\dfrac1{16}\cdot11{,}091126=$ **0,693195**.

Sai số lần lượt khoảng $1{,}7\cdot10^{-3}$; $2{,}3\cdot10^{-5}$; $4{,}8\cdot10^{-5}$. Hai công thức Simpson cùng bậc $h^4$ nên hơn hẳn hình thang.` },
    { id: 'tp-2', t: 'tp', min: 10, n: 'Cần chia mấy khoảng', s: TS, g: ['c5', 25], q: T`Muốn tính $\int_0^1e^{-x^2}dx$ bằng công thức hình thang mở rộng với sai số không quá $10^{-4}$. Cần n ít nhất bao nhiêu? Biết $|f''(x)|\le2$ trên $[0;1]$.`, a: T`Sai số của công thức mở rộng: $\left|\dfrac{b-a}{12}h^2f''(\xi)\right|\le\dfrac{h^2}{12}\cdot2=\dfrac{h^2}6$ với $h=\dfrac1n$.

Cần $\dfrac1{6n^2}\le10^{-4}$, tức $n^2\ge\dfrac{10^4}6\approx1666{,}7$, $n\ge40{,}8$.

**n = 41**.

Đây là chặn an toàn cho trường hợp xấu nhất, thực tế có thể cần ít hơn.` },
    { id: 'vp-1', t: 'vp', min: 18, n: 'Phương trình bậc hai bằng Euler thuận', s: 'Phương trình từ slide, bước h và lời giải do app soạn', g: ['c6', 15], q: T`Cho $y''-0{,}05y'+0{,}15y=0$, $y(0)=1$, $y'(0)=0$.

**a)** Đưa về hệ phương trình bậc nhất.

**b)** Dùng Euler thuận với $h=0{,}1$, làm 3 bước.`, a: T`**a)** Đặt $z=y'$: $y'=z$, $z'=0{,}05z-0{,}15y$, với $y(0)=1$, $z(0)=0$.

**b)** $y_{n+1}=y_n+0{,}1z_n$, $z_{n+1}=z_n+0{,}1(0{,}05z_n-0{,}15y_n)$.

| n | t | y | z | z′ = 0,05z − 0,15y |
|---|---|---|---|---|
| 0 | 0 | 1 | 0 | −0,15 |
| 1 | 0,1 | 1 | −0,015 | −0,15075 |
| 2 | 0,2 | 0,9985 | −0,030075 | −0,151279 |
| 3 | 0,3 | 0,995493 | −0,045203 | |

**y(0,3) ≈ 0,9955.**

Cả hai công thức đều dùng giá trị **cũ** ở vế phải. Bước đầu $y_1=y_0$ vì $z_0=0$.` },
    { id: 'vp-2', t: 'vp', min: 15, n: 'Euler ngược và phương pháp Newton', s: 'Đề từ slide có sửa dấu, lời giải do app soạn', g: ['c6', 19], q: T`Cho $y'=-y^3$, $y(0)=1$. Dùng Euler ngược với $h=0{,}5$ để tính $y_1$.

**a)** Viết phương trình của $y_1$.

**b)** Giải bằng phương pháp Newton, xuất phát từ $y_0=1$, làm 3 bước.

**c)** Nghiệm đúng là $y=\dfrac1{\sqrt{1+2t}}$. So sánh.

Ghi chú: slide in $y'=y^3$, nhưng lệnh Matlab cùng trang lại giải $x+0{,}5x^3-1=0$, ứng với $y'=-y^3$. Bài này dùng bản có dấu trừ.`, a: T`**a)** $y_1=y_0+hf(y_1)=1-0{,}5y_1^3$, tức $\varphi(y)=y+0{,}5y^3-1=0$.

**b)** $\varphi'(y)=1+1{,}5y^2$.

- Từ 1: $\varphi=0{,}5$, $\varphi'=2{,}5$, được $0{,}8$.
- Từ 0,8: $\varphi=0{,}056$, $\varphi'=1{,}96$, được $0{,}771429$.
- Từ 0,771429: $\varphi=0{,}000968$, $\varphi'=1{,}892653$, được **0,770917**.

$y_1\approx0{,}7709$.

**c)** $y(0{,}5)=\dfrac1{\sqrt2}=0{,}7071$. Lệch khoảng 0,064, hợp với phương pháp bậc nhất và bước h lớn.

Nếu dùng Euler thuận: $y_1=1-0{,}5=0{,}5$, lệch 0,207, tệ hơn nhiều.` },
    { id: 'ct-1', t: 'ct', min: 12, n: 'Điểm dừng và tiêu chuẩn Silvestra', s: TS, g: ['c7', 24], q: T`Tìm điểm dừng và xét cực trị:

**a)** $f=x_1^2+x_1x_2+x_2^2-3x_1$

**b)** $f=-x_1^2+x_2^2-2x_1x_2-x_1$ (ví dụ trong slide trang 26)`, a: T`**a)** $\nabla f=(2x_1+x_2-3;\;x_1+2x_2)=0$. Từ phương trình hai $x_1=-2x_2$, thay vào: $-3x_2=3$, $x_2=-1$, $x_1=2$.

$H=\begin{pmatrix}2&1\\1&2\end{pmatrix}$: định thức con chính là $2>0$ và $4-1=3>0$, xác định dương. **(2; −1) là cực tiểu**, $f=4-2+1-6=-3$. H không đổi nên đó cũng là cực tiểu toàn cục.

**b)** $\nabla f=(-2x_1-2x_2-1;\;-2x_1+2x_2)=0$ cho $x_1=x_2=-\dfrac14$.

$H=\begin{pmatrix}-2&-2\\-2&2\end{pmatrix}$, $\det H=-4-4=-8<0$: H không xác định dương cũng không xác định âm. **Không phải cực tiểu**, là điểm yên ngựa.` },
    { id: 'ct-2', t: 'ct', min: 12, n: 'Lát cắt vàng hay chia đôi tiết kiệm hơn', s: TS, g: ['c7', 34], q: T`Cần thu đoạn $[0;1]$ chứa cực tiểu xuống độ dài không quá 0,01.

**a)** Lát cắt vàng cần mấy bước, mấy lần tính giá trị hàm?

**b)** Sơ đồ chia đôi với $e=0{,}002$ cần mấy bước, mấy lần tính giá trị hàm? Biết sau k bước độ dài là $\dfrac{1-e}{2^k}+e$.

**c)** Nhận xét.`, a: T`**a)** Sau k bước độ dài $0{,}618^k\le0{,}01$, $k\ge\dfrac{\ln100}{-\ln0{,}618}=\dfrac{4{,}6052}{0{,}4813}\approx9{,}57$. Cần **10 bước**.

Tính hàm: bước đầu 2 lần, mỗi bước sau 1 lần, tổng cộng $2+9=$ **11 lần**.

**b)** $\dfrac{0{,}998}{2^k}+0{,}002\le0{,}01$, tức $2^k\ge124{,}75$, $k\ge6{,}97$. Cần **7 bước**, mỗi bước 2 lần, tổng **14 lần**.

**c)** Lát cắt vàng nhiều bước hơn nhưng ít lần tính hàm hơn. Khi mỗi lần tính f tốn kém thì lát cắt vàng có lợi.` },
    { id: 'gd-1', t: 'gd', min: 18, n: 'Một bước gradient với bước tối ưu', s: SL, g: ['c7', 64], q: T`$f(x_1,x_2)=(3x_1-9)^2+(4x_2-10)^2\to\min$, xuất phát $x^0=(1;2)$. Thực hiện một bước của phương pháp gradient, độ dài bước chọn theo thủ tục 1.`, a: T`$\nabla f=(6(3x_1-9);\;8(4x_2-10))$. Tại $(1;2)$: $\nabla f=(-36;-16)$, $f=36+4=40$.

Điểm mới $x(\alpha)=(1+36\alpha;\;2+16\alpha)$.

$$\varphi(\alpha)=(3+108\alpha-9)^2+(8+64\alpha-10)^2=(108\alpha-6)^2+(64\alpha-2)^2$$

$\varphi'(\alpha)=216(108\alpha-6)+128(64\alpha-2)=0$, chia hai vế cho 2:

$11664\alpha-648+4096\alpha-128=0$, $\alpha_0=\dfrac{776}{15760}\approx$ **0,04924**.

$x^1=(1+36\cdot0{,}04924;\;2+16\cdot0{,}04924)=$ **(2,7726; 2,7878)**.

$f(x^1)=(-0{,}6822)^2+(1{,}1513)^2\approx1{,}7909$, giảm từ 40. Cực tiểu đúng tại $(3;2{,}5)$.

Thử bằng công thức: $\alpha=\dfrac{36^2+16^2}{18\cdot36^2+32\cdot16^2}=\dfrac{1552}{31520}=0{,}04924$.` },
    { id: 'gd-2', t: 'gd', min: 20, n: 'Hàm có thừa số mũ', s: 'Hàm và điểm xuất phát từ slide, câu hỏi và lời giải do app soạn', g: ['c7', 63], q: T`$f(x)=e^{x_1}(4x_1^2+2x_2^2+4x_1x_2+2x_2+1)$, $x^0=(-1;1)$.

**a)** Tính gradient. Hướng gradient đi từ $x^0$ là hướng nào?

**b)** Tìm mọi điểm dừng.

**c)** Điểm nào là cực tiểu địa phương?`, a: T`Đặt $P=4x_1^2+2x_2^2+4x_1x_2+2x_2+1$.

**a)** $\dfrac{\partial f}{\partial x_1}=e^{x_1}(P+8x_1+4x_2)$, $\dfrac{\partial f}{\partial x_2}=e^{x_1}(4x_1+4x_2+2)$.

Tại $(-1;1)$: $P=4+2-4+2+1=5$. $\nabla f=e^{-1}(5-8+4;\;-4+4+2)=e^{-1}(1;2)\approx(0{,}3679;\,0{,}7358)$.

Hướng đi là **$-\nabla f$, cùng hướng với (−1; −2)**.

**b)** Từ phương trình hai: $x_2=-x_1-\dfrac12$. Thay vào P:

$P=4x_1^2+2(x_1+\frac12)^2-4x_1(x_1+\frac12)-2x_1-1+1=2x_1^2-2x_1+\frac12$.

Phương trình một: $2x_1^2-2x_1+\frac12+8x_1-4x_1-2=0$, tức $2x_1^2+2x_1-\frac32=0$, $x_1=\dfrac12$ hoặc $x_1=-\dfrac32$.

Hai điểm dừng: **(0,5; −1)** và **(−1,5; 1)**.

**c)** Các đạo hàm cấp hai: $f_{11}=e^{x_1}(P+16x_1+8x_2+8)$, $f_{12}=e^{x_1}(4x_1+4x_2+6)$, $f_{22}=4e^{x_1}$.

- Tại $(0{,}5;-1)$: $P=0$, $H=e^{0{,}5}\begin{pmatrix}8&4\\4&4\end{pmatrix}$, $8>0$ và $32-16>0$. **Cực tiểu**, $f=0$.
- Tại $(-1{,}5;1)$: $P=8$, $H=e^{-1{,}5}\begin{pmatrix}0&4\\4&4\end{pmatrix}$, định thức âm. **Điểm yên ngựa**.` },
    { id: 'dh1-1', t: 'dh1', min: 15, n: 'Giải bằng hình học', s: SL, g: ['c8', 29], q: T`Max $13x_1+23x_2$ với

$$5x_1+15x_2\le480,\quad4x_1+4x_2\le160,\quad35x_1+20x_2\le1190,\quad x_1,x_2\ge0$$

**a)** Tìm các đỉnh của miền ràng buộc.

**b)** Tìm phương án tối ưu.

**c)** Viết bài toán ở dạng chính tắc.`, a: T`**a)** Rút gọn: (1) $x_1+3x_2\le96$; (2) $x_1+x_2\le40$; (3) $7x_1+4x_2\le238$.

- Gốc: $(0;0)$.
- Trục $x_2$: (1) cho $x_2\le32$, (2) cho 40, (3) cho 59,5. Đỉnh $(0;32)$.
- (1) và (2): $2x_2=56$, $x_2=28$, $x_1=12$. Thử (3): $84+112=196\le238$. Đỉnh $(12;28)$.
- (2) và (3): $3x_1=78$, $x_1=26$, $x_2=14$. Thử (1): $26+42=68\le96$. Đỉnh $(26;14)$.
- Trục $x_1$: (3) cho $x_1\le34$. Đỉnh $(34;0)$.

**b)**

| Đỉnh | 13x₁ + 23x₂ |
|---|---|
| (0; 0) | 0 |
| (0; 32) | 736 |
| **(12; 28)** | **800** |
| (26; 14) | 660 |
| (34; 0) | 442 |

Tối ưu tại **(12; 28)**, giá trị **800**.

**c)** min $-13x_1-23x_2$, với $5x_1+15x_2+x_3=480$, $4x_1+4x_2+x_4=160$, $35x_1+20x_2+x_5=1190$, mọi biến $\ge0$.` },
    { id: 'dh1-2', t: 'dh1', min: 30, n: 'Đơn hình dạng bảng, 7 biến', s: SL, g: ['c8', 84], q: T`min $x_1-6x_2+32x_3+x_4+x_5+10x_6+100x_7$ với

$$x_1+x_4+6x_6=9$$

$$3x_1+x_2-4x_3+2x_6+x_7=2$$

$$x_1+2x_2+x_5+2x_6=6$$

và mọi $x_j\ge0$. Giải bằng thuật toán đơn hình dạng bảng.`, a: T`Các cột $A_4,A_7,A_5$ là cột đơn vị nên chọn làm cơ sở. Ô in đậm là phần tử xoay.

**Bảng 1**

| c | Cơ sở | PA | A₁ | A₂ | A₃ | A₄ | A₅ | A₆ | A₇ | θ |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | A₄ | 9 | 1 | 0 | 0 | 1 | 0 | 6 | 0 | 9 |
| 100 | A₇ | 2 | **3** | 1 | −4 | 0 | 0 | 2 | 1 | 2/3 |
| 1 | A₅ | 6 | 1 | 2 | 0 | 0 | 1 | 2 | 0 | 6 |
| | Δ | 215 | 301 | 108 | −432 | 0 | 0 | 198 | 0 | |

Ví dụ $\Delta_1=1\cdot1+100\cdot3+1\cdot1-1=301$, lớn nhất. θ nhỏ nhất 2/3: $A_1$ thay $A_7$.

**Bảng 2**

| c | Cơ sở | PA | A₁ | A₂ | A₃ | A₄ | A₅ | A₆ | A₇ | θ |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | A₄ | 25/3 | 0 | −1/3 | 4/3 | 1 | 0 | 16/3 | −1/3 | – |
| 1 | A₁ | 2/3 | 1 | **1/3** | −4/3 | 0 | 0 | 2/3 | 1/3 | 2 |
| 1 | A₅ | 16/3 | 0 | 5/3 | 4/3 | 0 | 1 | 4/3 | −1/3 | 16/5 |
| | Δ | 43/3 | 0 | 23/3 | −92/3 | 0 | 0 | −8/3 | −301/3 | |

Chỉ $\Delta_2>0$. θ nhỏ nhất 2: $A_2$ thay $A_1$.

**Bảng 3**

| c | Cơ sở | PA | A₁ | A₂ | A₃ | A₄ | A₅ | A₆ | A₇ |
|---|---|---|---|---|---|---|---|---|---|
| 1 | A₄ | 9 | 1 | 0 | 0 | 1 | 0 | 6 | 0 |
| −6 | A₂ | 2 | 3 | 1 | −4 | 0 | 0 | 2 | 1 |
| 1 | A₅ | 2 | −5 | 0 | 8 | 0 | 1 | −2 | −2 |
| | Δ | −1 | −23 | 0 | 0 | 0 | 0 | −18 | −108 |

Mọi $\Delta_j\le0$: tối ưu. **x\* = (0; 2; 0; 9; 2; 0; 0), f\* = −1.**` },
    { id: 'hp-1', t: 'hp', min: 35, n: 'Đơn hình hai pha, ràng buộc thừa', s: SL, g: ['c8', 109], q: T`min $2x_1+x_2+x_3$ với

$$x_1+x_2+x_3+x_4+x_5=5$$

$$x_1+x_2+2x_3+2x_4+2x_5=8$$

$$x_1+x_2=2$$

$$x_3+x_4+x_5=3$$

và $x_j\ge0$. Giải bằng thuật toán đơn hình hai pha.`, a: T`**Pha 1.** Thêm biến giả $x_6,\dots,x_9$, min $x_6+x_7+x_8+x_9$.

| c | Cơ sở | PA | A₁ | A₂ | A₃ | A₄ | A₅ | A₆ | A₇ | A₈ | A₉ | θ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | A₆ | 5 | 1 | 1 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 5 |
| 1 | A₇ | 8 | 1 | 1 | 2 | 2 | 2 | 0 | 1 | 0 | 0 | 4 |
| 1 | A₈ | 2 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | – |
| 1 | A₉ | 3 | 0 | 0 | **1** | 1 | 1 | 0 | 0 | 0 | 1 | 3 |
| | Δ | 18 | 3 | 3 | 4 | 4 | 4 | 0 | 0 | 0 | 0 | |

$A_3$ thay $A_9$:

| c | Cơ sở | PA | A₁ | A₂ | A₃ | A₄ | A₅ | A₆ | A₇ | A₈ | A₉ | θ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | A₆ | 2 | **1** | 1 | 0 | 0 | 0 | 1 | 0 | 0 | −1 | 2 |
| 1 | A₇ | 2 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | −2 | 2 |
| 1 | A₈ | 2 | 1 | 1 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 2 |
| 0 | A₃ | 3 | 0 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 1 | – |
| | Δ | 6 | 3 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | −4 | |

$A_1$ thay $A_6$. Bảng mới có phương án: $A_1=2$, $A_7=0$, $A_8=0$, $A_3=3$, mọi $\Delta\le0$, tổng biến giả **bằng 0**. Bài gốc có phương án.

$x_7,x_8$ còn trong cơ sở với giá trị 0. Hai dòng đó toàn số 0 ở các cột $A_1$ đến $A_5$, nghĩa là hai ràng buộc tương ứng **thừa**, xóa đi.

**Pha 2.** Trả lại $c=(2;1;1;0;0)$.

| c | Cơ sở | PA | A₁ | A₂ | A₃ | A₄ | A₅ | θ |
|---|---|---|---|---|---|---|---|---|
| 2 | A₁ | 2 | 1 | **1** | 0 | 0 | 0 | 2 |
| 1 | A₃ | 3 | 0 | 0 | 1 | 1 | 1 | – |
| | Δ | 7 | 0 | 1 | 0 | 1 | 1 | |

$A_2$ thay $A_1$ (các $\Delta$ bằng nhau thì chọn cột đầu):

| c | Cơ sở | PA | A₁ | A₂ | A₃ | A₄ | A₅ | θ |
|---|---|---|---|---|---|---|---|---|
| 1 | A₂ | 2 | 1 | 1 | 0 | 0 | 0 | – |
| 1 | A₃ | 3 | 0 | 0 | 1 | **1** | 1 | 3 |
| | Δ | 5 | −1 | 0 | 0 | 1 | 1 | |

$A_4$ thay $A_3$: phương án $A_2=2$, $A_4=3$, $\Delta=(-1;0;-1;0;0)$, tối ưu.

**x\* = (0; 2; 0; 3; 0), f\* = 2.** Chọn $x_5=3$ thay cho $x_4=3$ cũng tối ưu, vì hai cột này giống hệt nhau.` },
    { id: 'hp-2', t: 'hp', min: 20, n: 'Kiểm tra tối ưu bằng độ lệch bù', s: SL, g: ['c8', 150], q: T`max $-2x_1-6x_2+5x_3-x_4-4x_5$ với

$$x_1-4x_2+2x_3-5x_4+9x_5=3$$

$$x_2-3x_3+4x_4-5x_5=6$$

$$x_2-x_3+x_4-x_5=1$$

và $x_j\ge0$. Kiểm tra $x^*=(0;0;16;31;14)$ có tối ưu không.`, a: T`**Bước 1, chấp nhận được:** $32-155+126=3$; $-48+124-70=6$; $-16+31-14=1$. Đúng cả ba.

**Bước 2, bài đối ngẫu** (gốc là max nên đối ngẫu là min $3y_1+6y_2+y_3$, dấu $\ge$):

- $y_1\ge-2$
- $-4y_1+y_2+y_3\ge-6$
- $2y_1-3y_2-y_3\ge5$
- $-5y_1+4y_2+y_3\ge-1$
- $9y_1-5y_2-y_3\ge-4$

**Bước 3, độ lệch bù:** $x_3^*,x_4^*,x_5^*>0$ nên ba ràng buộc cuối là dấu bằng.

Cộng phương trình 3 với phương trình 4: $-3y_1+y_2=4$.
Cộng phương trình 4 với phương trình 5: $4y_1-y_2=-5$.
Cộng hai kết quả: $y_1=-1$, $y_2=1$, rồi $y_3=2y_1-3y_2-5=-10$.

**Bước 4, thử hai ràng buộc đầu:** $-1\ge-2$ đúng; $4+1-10=-5\ge-6$ đúng.

Vậy **x\* tối ưu**. Kiểm tra thêm: gốc $5\cdot16-31-4\cdot14=-7$, đối ngẫu $-3+6-10=-7$, bằng nhau.` },
  ]);
}
