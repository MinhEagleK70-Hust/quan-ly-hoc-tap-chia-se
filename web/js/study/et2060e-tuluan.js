/* Bài tự luận môn Tín hiệu và hệ thống. Đề lấy nguyên từ các đề cuối kỳ, giữa kỳ trong thư mục ET2060E.
   Lời giải do app soạn, số liệu đã tính lại bằng máy. Trong dãy {…}, số gạch chân là mẫu ở n = 0.
   Trong mỗi chủ đề, bài giống đề mới nhất đứng trước vì lịch ôn ưu tiên bài đầu tiên.
   ky, c, p: kỳ thi, câu số, trang trong tệp "Đề CK THHT 2016-2025.pdf". Đề không nằm trong tệp đó thì ghi s. Dòng {{fig:tên}} là hình trong et2060e-hinh.js. */
{
  const T = String.raw, tay = { 20202: '1–3', 20203: '3–4', 20211: '5–6', 20232: '7–8', 20241: '9–10' };
  const list = [

  /* ===== Tín hiệu ===== */
  {id: 'f202-1', t: 'sig', n: 'Năng lượng của tín hiệu phức', min: 6, ky: 20202, c: 1, p: 4, q: T`Cho tín hiệu $x(t)=2-3j\sin\left(2\pi t-\frac{\pi}{2}\right)$. Tính năng lượng của $x(t)$ trong khoảng $-1\le t\le2$.`,
   a: T`Phần thực là $2$, phần ảo là $-3\sin(\cdot)$, nên

$$|x(t)|^2=4+9\sin^2\left(2\pi t-\tfrac{\pi}{2}\right)$$

$$E=\int_{-1}^{2}|x(t)|^2dt=4\cdot3+9\int_{-1}^{2}\sin^2\left(2\pi t-\tfrac{\pi}{2}\right)dt$$

Chu kỳ của $\sin(2\pi t)$ là 1 giây, khoảng tính dài 3 giây bằng 3 chu kỳ. Trên mỗi chu kỳ $\int\sin^2=\frac12$.

$$E=12+9\cdot\frac32=\boxed{25{,}5}$$

**Dễ sai:** $|a+jb|^2=a^2+b^2$, không phải $(a+b)^2$ và cũng không có số hạng $j$.`},
  {id: 'f172-1', t: 'sig', n: 'Năng lượng, dạng thứ hai', min: 5, ky: 20172, c: 1, p: 2, q: T`Cho tín hiệu $x(t)=-1+j\sin\left(2\pi t+\frac{\pi}{2}\right)$. Tính tổng năng lượng trong khoảng thời gian $-1\le t\le2$ của $x(t)$.`,
   a: T`$$|x(t)|^2=1+\sin^2\left(2\pi t+\tfrac{\pi}{2}\right)$$

Khoảng tính dài 3 chu kỳ, trung bình của $\sin^2$ là $\frac12$:

$$E=3\left(1+\tfrac12\right)=\boxed{4{,}5}$$`},
  {id: 'gk261-3', t: 'sig', n: 'Vẽ tín hiệu lật, dời và xung δ', min: 8, s: 'Đề giữa kỳ 20261, câu 3', q: T`Cho $x(t)$ như hình. Vẽ $x_1(t)=x(-1-t)-2\delta(2t-6)$.

{{fig:gk261x}}`,
   a: T`**Phần $x(-1-t)$.** $x(t)=t$ khi $0\le t\le2$. Thay $t$ bằng $-1-t$:

$$0\le-1-t\le2\iff-3\le t\le-1,\qquad x(-1-t)=-1-t$$

Hai đầu: tại $t=-3$ bằng 2, tại $t=-1$ bằng 0.

**Phần xung.** $\delta(2t-6)=\delta(2(t-3))=\frac12\delta(t-3)$, nên $-2\delta(2t-6)=-\delta(t-3)$: một xung hướng xuống, diện tích 1, ở $t=3$.

{{fig:gk261y}}`},
  {id: 'gk252-3', t: 'sig', n: 'Vẽ tín hiệu co, lật, dời và xung δ', min: 8, s: 'Đề giữa kỳ 20252, mã 010100, câu 3', q: T`Cho đồ thị $x(t)$ như dưới đây. Vẽ đồ thị của $2x(-1-2t)+\delta(2t-4)$.

{{fig:gk252x}}`,
   a: T`Từ hình: $x(t)=\dfrac{3-t}{2}$ khi $1\le t\le3$.

**Phần $2x(-1-2t)$.** Khoảng khác 0: $1\le-1-2t\le3\iff-2\le t\le-1$. Trên khoảng đó

$$2x(-1-2t)=3-(-1-2t)=4+2t$$

Tại $t=-2$ bằng 0, tại $t=-1$ bằng 2.

**Phần xung.** $\delta(2t-4)=\frac12\delta(t-2)$.

{{fig:gk252y}}

**Cách tự kiểm:** lấy một điểm dễ tính, ví dụ $t=-1$: $x(-1+2)=x(1)=1$, nhân 2 được 2, khớp với hình.`},
  {id: 'gk211-2', t: 'sig', n: 'Biến đổi tín hiệu theo công thức', min: 8, s: 'Đề giữa kỳ 20211, đề số 3, bài 2', q: T`Cho $x(t)=(-t+1)\,[u(t+1)-u(t-2)]$. Vẽ $y(t)=-x(-t+2)+\delta(-2t+3)$.`,
   a: T`$x(t)=1-t$ khi $-1\le t<2$.

**Phần $-x(2-t)$.** Khoảng khác 0: $-1\le2-t<2\iff0<t\le3$. Trên khoảng đó

$$-x(2-t)=-[1-(2-t)]=-(t-1)=1-t$$

Tại $t=0^+$ bằng 1, cắt trục hoành tại $t=1$, tại $t=3$ bằng $-2$.

**Phần xung.** $\delta(-2t+3)=\frac{1}{|-2|}\delta\left(t-\frac32\right)=\frac12\delta(t-1{,}5)$.

Vậy $y(t)$ là đoạn thẳng từ $(0;1)$ xuống $(3;-2)$, cộng một xung hướng lên diện tích $\frac12$ ở $t=1{,}5$.`},

  /* ===== Hệ thống ===== */
  {id: 'gk261-1', t: 'sys', n: 'Xét năm tính chất của y = 2x(t)cos3t + 1', min: 8, s: 'Đề giữa kỳ 20261, câu 1', q: T`Hệ thống $y(t)=2x(t)\cos(3t)+1$ có nhân quả, ổn định, tuyến tính, bất biến theo thời gian, có nhớ không?`,
   a: T`| Tính chất | Kết luận | Lý do |
|---|---|---|
| Nhân quả | Có | $y(t)$ chỉ cần $x(t)$ tại đúng thời điểm $t$ |
| Ổn định | Có | $|x|\le M$ thì $|y|\le2M+1$ |
| Tuyến tính | Không | $x=0$ mà $y=1$. Hệ tuyến tính phải cho $y=0$ |
| Bất biến | Không | Trễ đầu vào: $2x(t-t_0)\cos(3t)+1$. Trễ đầu ra: $2x(t-t_0)\cos(3(t-t_0))+1$ |
| Có nhớ | Không | Đầu ra không dùng giá trị quá khứ hay tương lai |

**Khi làm bài thi:** muốn bác bỏ một tính chất chỉ cần một phản ví dụ, muốn khẳng định thì phải viết cho trường hợp tổng quát.`},
  {id: 'gk252-1', t: 'sys', n: 'Xét bốn tính chất của y = cos(x(−t))', min: 8, s: 'Đề giữa kỳ 20252, mã 010100, câu 1', q: T`Hệ thống $y(t)=\cos(x(-t))$ có nhân quả, ổn định, tuyến tính, bất biến theo thời gian không?`,
   a: T`- **Không nhân quả.** Tại $t=-2$: $y(-2)=\cos(x(2))$, cần giá trị tương lai.
- **Ổn định.** $|\cos(\cdot)|\le1$ với mọi đầu vào.
- **Không tuyến tính.** $x=0$ cho $y=\cos0=1\ne0$.
- **Thay đổi theo thời gian.** Trễ đầu vào: đặt $x_1(t)=x(t-t_0)$, đầu ra là $\cos(x_1(-t))=\cos(x(-t-t_0))$. Trễ đầu ra: $y(t-t_0)=\cos(x(-(t-t_0)))=\cos(x(-t+t_0))$. Hai kết quả khác nhau.

**Dễ sai:** khi trễ đầu vào thì chỉ thay $t$ bên trong $x_1$, không thay cả $-t$ thành $-(t-t_0)$.`},

  /* ===== Chập rời rạc ===== */
  {id: 'f203-1', t: 'conv', n: 'Chập rời rạc, H tại π/2, tích phân |Y|²', min: 18, ky: 20203, c: 1, p: 5, q: T`Cho các tín hiệu rời rạc

$$h[n]=\delta[n+1]-2\delta[n-1]+\delta[n-2]-\tfrac12\delta[n-4]$$

$$x[n]=\{\ldots;0;1;\underline{-2};0;-1;0;0;\ldots\}$$

a) Tính $y[n]=x[n]*h[n+2]$.

b) Tính đáp ứng tần số $H(e^{j\omega})=FT\{h[n]\}$ tại $\omega=\frac{\pi}{2}$.

c) Tính $\displaystyle\int_{\pi/3}^{7\pi/3}|Y(e^{j\omega})|^2d\omega$.`,
   a: T`**a)** Đặt $g[n]=h[n+2]$: dời $h$ sang trái 2, nên $g=\delta[n+3]-2\delta[n+1]+\delta[n]-\frac12\delta[n-2]$.

Vì $x[n]=\delta[n+1]-2\delta[n]-\delta[n-2]$ nên $y[n]=g[n+1]-2g[n]-g[n-2]$. Lập bảng rồi cộng dọc:

| n | −4 | −3 | −2 | −1 | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|---|---|---|---|
| $g[n+1]$ | 1 | 0 | −2 | 1 | 0 | −0,5 | 0 | 0 | 0 |
| $-2g[n]$ | 0 | −2 | 0 | 4 | −2 | 0 | 1 | 0 | 0 |
| $-g[n-2]$ | 0 | 0 | 0 | −1 | 0 | 2 | −1 | 0 | 0,5 |
| $y[n]$ | 1 | −2 | −2 | 4 | −2 | 1,5 | 0 | 0 | 0,5 |

$$y[n]=\{1;-2;-2;4;\underline{-2};1{,}5;0;0;0{,}5\}$$

**b)** $H(e^{j\omega})=e^{j\omega}-2e^{-j\omega}+e^{-2j\omega}-\frac12e^{-4j\omega}$. Tại $\omega=\frac{\pi}{2}$: $e^{j\pi/2}=j$, $e^{-j\pi/2}=-j$, $e^{-j\pi}=-1$, $e^{-2j\pi}=1$.

$$H=j+2j-1-\tfrac12=\boxed{-1{,}5+3j}$$

$$|H|\approx3{,}35,\quad\arg H=\pi-\arctan2\approx2{,}03\text{ rad}$$

**c)** Khoảng $\left[\frac{\pi}{3};\frac{7\pi}{3}\right]$ dài đúng $2\pi$, bằng một chu kỳ của phổ, nên dùng được Parseval:

$$\begin{aligned}\int|Y|^2d\omega&=2\pi\sum_n|y[n]|^2\\&=2\pi(1+4+4+16+4+2{,}25+0{,}25)=\boxed{63\pi}\end{aligned}$$`},
  {id: 'f192-1', t: 'conv', n: 'Chập rời rạc, biên độ và pha, năng lượng', min: 15, ky: 20192, c: 1, p: 3, q: T`Cho

$$x[n]=-\delta[n]+0{,}75\delta[n-1]+0{,}5\delta[n-2]$$

$$h[n]=-0{,}5\delta[n+1]+0{,}5\delta[n-1]+1{,}5\delta[n-2]$$

a) Tính $y[n]=x[n]*h[n]$.

b) Tính $H(e^{j\omega})$ tại $\omega=\frac{\pi}{2}$, ghi biên độ và pha.

c) Tính tổng năng lượng của $X(e^{j\omega})$ trong khoảng $[-\pi;\pi]$.`,
   a: T`**a)** $y[n]=-h[n]+0{,}75h[n-1]+0{,}5h[n-2]$

| n | −1 | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|---|
| $-h[n]$ | 0,5 | 0 | −0,5 | −1,5 | 0 | 0 |
| $0{,}75h[n-1]$ | 0 | −0,375 | 0 | 0,375 | 1,125 | 0 |
| $0{,}5h[n-2]$ | 0 | 0 | −0,25 | 0 | 0,25 | 0,75 |
| $y[n]$ | 0,5 | −0,375 | −0,75 | −1,125 | 1,375 | 0,75 |

$$y[n]=\{0{,}5;\underline{-0{,}375};-0{,}75;-1{,}125;1{,}375;0{,}75\}$$

Tự kiểm: $\sum x\cdot\sum h=0{,}25\cdot1{,}5=0{,}375=\sum y$.

**b)** $H=-0{,}5j+0{,}5(-j)+1{,}5(-1)=-1{,}5-j$

$$|H|=\sqrt{3{,}25}\approx\boxed{1{,}80}$$

$$\arg H=-\left(\pi-\arctan\tfrac{1}{1{,}5}\right)\approx\boxed{-2{,}55\text{ rad}}$$

Cả phần thực và phần ảo đều âm nên góc ở phần tư thứ ba. Bấm $\arctan$ trên máy cho $0{,}588$, phải trừ $\pi$.

**c)** Theo Parseval:

$$E=\frac{1}{2\pi}\int_{-\pi}^{\pi}|X|^2d\omega=\sum|x[n]|^2=1+0{,}5625+0{,}25=\boxed{1{,}8125}$$`},
  {id: 'gk261-2', t: 'conv', n: 'Chập và tính chất tuyến tính, dời', min: 8, s: 'Đề giữa kỳ 20261, câu 2', q: T`Cho $x[n]=\{1;\underline2;-2\}$ và $h[n]=\{2;\underline{-1};0;3\}$.

a) Tìm $y[n]=x[n]*h[n]$.

b) Tìm $y_2[n]=x[n]*(h[n]-h[n-1])$.`,
   a: T`**a)** $y[n]=h[n+1]+2h[n]-2h[n-1]$

| n | −2 | −1 | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|---|
| $h[n+1]$ | 2 | −1 | 0 | 3 | 0 | 0 |
| $2h[n]$ | 0 | 4 | −2 | 0 | 6 | 0 |
| $-2h[n-1]$ | 0 | 0 | −4 | 2 | 0 | −6 |
| $y[n]$ | 2 | 3 | −6 | 5 | 6 | −6 |

$$y[n]=\{2;3;\underline{-6};5;6;-6\}$$

**b)** Không cần chập lại. Vì hệ LTI: $y_2[n]=y[n]-y[n-1]$.

$$y_2[n]=\{2;1;\underline{-9};11;1;-12;6\}$$`},
  {id: 'gk252-2', t: 'conv', n: 'Chập hai dãy 5 mẫu và 4 mẫu', min: 7, s: 'Đề giữa kỳ 20252, mã 010100, câu 2', q: T`Cho $x[n]=\{4;-1;\underline0;4;-3\}$ và $h[n]=\{2;\underline{-2};0;-5\}$. Tính $y[n]=x[n]*h[n]$.`,
   a: T`$y$ bắt đầu ở $-2+(-1)=-3$, có $5+4-1=8$ mẫu.

| n | −3 | −2 | −1 | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|---|---|---|
| $4h[n+2]$ | 8 | −8 | 0 | −20 | 0 | 0 | 0 | 0 |
| $-h[n+1]$ | 0 | −2 | 2 | 0 | 5 | 0 | 0 | 0 |
| $4h[n-1]$ | 0 | 0 | 0 | 8 | −8 | 0 | −20 | 0 |
| $-3h[n-2]$ | 0 | 0 | 0 | 0 | −6 | 6 | 0 | 15 |
| $y[n]$ | 8 | −10 | 2 | −12 | −9 | 6 | −20 | 15 |

$$y[n]=\{8;-10;2;\underline{-12};-9;6;-20;15\}$$

Tự kiểm: $\sum x=4$, $\sum h=-5$, tích $-20$, đúng bằng $\sum y$.`},
  {id: 'gk252-7', t: 'conv', n: 'Hai hệ nối tiếp, đáp ứng nhảy', min: 8, s: 'Đề giữa kỳ 20252, mã 010100, câu 7', q: T`Hai hệ thống LTI ghép nối tiếp: $x[n]\to h_1[n]\to h_2[n]\to y[n]$, với $h_1[n]=3\delta[n]-2\delta[n-2]$ và $h_2[n]=-\delta[n-1]+4\delta[n-3]$.

a) Viết phương trình sai phân của $y[n]$.

b) Tính đáp ứng nhảy $s[n]$.`,
   a: T`**a)** Nối tiếp thì chập hai đáp ứng xung:

$$\begin{aligned}h[n]&=-3\delta[n-1]+12\delta[n-3]+2\delta[n-3]-8\delta[n-5]\\&=-3\delta[n-1]+14\delta[n-3]-8\delta[n-5]\end{aligned}$$

$$\boxed{y[n]=-3x[n-1]+14x[n-3]-8x[n-5]}$$

**b)** $s[n]=\sum_{k\le n}h[k]$, cộng dồn:

| n | n ≤ 0 | 1, 2 | 3, 4 | n ≥ 5 |
|---|---|---|---|---|
| $s[n]$ | 0 | −3 | 11 | 3 |`},
  {id: 'f172-4', t: 'conv', n: 'Đếm số phép nhân của phép chập', min: 4, ky: 20172, c: 4, p: 2, q: T`Cho hai dãy $x(n)$, $h(n)$ có chiều dài hữu hạn lần lượt là 75 và 20, các phần tử nhận giá trị phức. Nếu thực hiện trực tiếp phép chập $y(n)=x(n)*h(n)$ thì tốn bao nhiêu phép nhân thực?`,
   a: T`Trong $y[n]=\sum_kx[k]h[n-k]$, mỗi cặp $(x[k],h[m])$ xuất hiện đúng một lần, nên cần $75\times20=1500$ phép nhân phức.

Một phép nhân phức cần 4 phép nhân thực: $(a+jb)(c+jd)=(ac-bd)+j(ad+bc)$.

$$1500\times4=\boxed{6000}$$`},

  /* ===== Chập liên tục ===== */
  {id: 'f241-2', t: 'convt', n: 'Chập với u(t)', min: 10, ky: 20241, c: 2, p: 8, q: T`Cho $h(t)=u(t)$, $x(t)=\cos(4t)\,[u(t+1)-u(t-1)]$. Tìm $y(t)$.`,
   a: T`Chập với $u(t)$ là lấy tích phân tới $t$:

$$y(t)=\int_{-\infty}^{t}\cos(4\tau)\,[u(\tau+1)-u(\tau-1)]\,d\tau$$

**Khi $t<-1$:** chưa gặp xung, $y=0$.

**Khi $-1\le t\le1$:**

$$y(t)=\int_{-1}^{t}\cos4\tau\,d\tau=\frac{\sin4t+\sin4}{4}$$

**Khi $t>1$:**

$$y(t)=\int_{-1}^{1}\cos4\tau\,d\tau=\frac{\sin4}{2}\approx-0{,}38$$

{{fig:th241y}}

Tự kiểm: thay $t=1$ vào công thức giữa được $\frac{2\sin4}{4}$, nối liền với đoạn sau.`},
  {id: 'f232-2', t: 'convt', n: 'Hai xung vuông cùng độ rộng', min: 10, ky: 20232, c: 2, p: 7, q: T`Xét hệ thống LTI với $h(t)=u(t+4)-u(t-3)$ và đầu vào $x(t)=u(t+3)-u(t-4)$. Tính $y(t)$.`,
   a: T`$x(t)=1$ trên $[-3;4]$, $h(t)=1$ trên $[-4;3]$, cùng rộng 7.

$$y(t)=\int x(\tau)h(t-\tau)\,d\tau$$

$h(t-\tau)=1$ khi $-4\le t-\tau\le3$, tức $t-3\le\tau\le t+4$. So với đoạn $[-3;4]$ của $x$:

- $t+4<-3$, tức $t<-7$: không chạm nhau, $y=0$.
- $-7\le t\le0$: phần chung từ $-3$ đến $t+4$, $y=t+7$.
- $0\le t\le7$: phần chung từ $t-3$ đến $4$, $y=7-t$.
- $t>7$: $y=0$.

$$\boxed{y(t)=7-|t|\ \text{ khi }|t|\le7,\quad y(t)=0\ \text{ ở ngoài}}$$

{{fig:th232y}}`},
  {id: 'f211-1', t: 'convt', n: 'Hai xung vuông khác độ rộng', min: 10, ky: 20211, c: 1, p: 6, q: T`Xét hệ thống LTI với $h(t)=u(t+4)-u(t-6)$ và đầu vào $x(t)=u(t+1)-u(t-4)$. Tính $y(t)$.`,
   a: T`$x=1$ trên $[-1;4]$ (rộng 5), $h=1$ trên $[-4;6]$ (rộng 10).

$h(t-\tau)=1$ khi $t-6\le\tau\le t+4$. Phần chung với $[-1;4]$:

- $-5\le t\le0$: từ $-1$ đến $t+4$, $y=t+5$.
- $0\le t\le5$: cả đoạn $[-1;4]$, $y=5$.
- $5\le t\le10$: từ $t-6$ đến $4$, $y=10-t$.
- Ngoài $[-5;10]$: $y=0$.

{{fig:th211y}}

**Tự kiểm:** độ rộng kết quả $5+10=15$, đúng bằng $10-(-5)$. Diện tích hình thang $\frac{(15+5)\cdot5}{2}=50=5\times10$, bằng tích hai diện tích.`},
  {id: 'f202-2', t: 'convt', n: 'Hai xung vuông, dạng thứ ba', min: 8, ky: 20202, c: 2, p: 4, q: T`Xét hệ thống LTI với $h(t)=u(t+3)-u(t-10)$ và đầu vào $x(t)=u(t+2)-u(t-4)$. Tính $y(t)$.`,
   a: T`$x=1$ trên $[-2;4]$ (rộng 6), $h=1$ trên $[-3;10]$ (rộng 13).

$h(t-\tau)=1$ khi $t-10\le\tau\le t+3$:

- $-5\le t\le1$: $y=t+5$
- $1\le t\le8$: $y=6$
- $8\le t\le14$: $y=14-t$
- Ngoài $[-5;14]$: $y=0$

{{fig:th202y}}`},
  {id: 'f162-2', t: 'convt', n: 'Chập với xung δ', min: 10, ky: 20162, c: 2, p: 1, q: T`Cho $x(t)=-t+1$ khi $0\le t\le1$; $x(t)=2t+1$ khi $1<t\le2$; $x(t)=0$ ở ngoài. Cho $h(t)=2\delta(t+1)-\delta(t-2)$. Tính $y(t)=x(t)*h(t)$.`,
   a: T`Chập với $\delta$ là dời: $y(t)=2x(t+1)-x(t-2)$.

**$2x(t+1)$:**

- $-1\le t\le0$: $2[1-(t+1)]=-2t$
- $0<t\le1$: $2[2(t+1)+1]=4t+6$

**$-x(t-2)$:**

- $2\le t\le3$: $-[1-(t-2)]=t-3$
- $3<t\le4$: $-[2(t-2)+1]=3-2t$

Hai phần không chồng lên nhau nên chỉ cần ghép lại:

$$y(t)=\begin{cases}-2t&-1\le t\le0\\4t+6&0<t\le1\\t-3&2\le t\le3\\3-2t&3<t\le4\\0&\text{còn lại}\end{cases}$$

{{fig:th162y}}`},
  {id: 'gk261-4', t: 'convt', n: 'Xung vuông chập hàm mũ', min: 12, s: 'Đề giữa kỳ 20261, câu 4', q: T`Cho $x(t)=3[u(t-1)-u(t-2)]$ và $h(t)=-2e^{-2t}u(t+1)$. Tìm $y(t)=x(t)*h(t)$.`,
   a: T`**Mẹo:** chập với $u(t)$ trước rồi dời hai lần. Đặt

$$g(t)=u(t)*h(t)=\int_{-1}^{t}-2e^{-2\tau}d\tau=e^{-2t}-e^{2}\quad(t>-1)$$

Khi đó $y(t)=3[g(t-1)-g(t-2)]$. $g(t-1)$ bắt đầu từ $t=0$, $g(t-2)$ bắt đầu từ $t=1$.

- $t<0$: $y=0$
- $0\le t\le1$: $y=3\left(e^{-2(t-1)}-e^{2}\right)$
- $t>1$: $y=3\left(e^{-2(t-1)}-e^{-2(t-2)}\right)$

Tự kiểm: tại $t=0$ được $3(e^2-e^2)=0$, tại $t=1$ cả hai công thức cho $3(1-e^2)$.`},
  {id: 'gk252-4', t: 'convt', n: 'Xung vuông chập hàm mũ, dạng thứ hai', min: 10, s: 'Đề giữa kỳ 20252, mã 010100, câu 4', q: T`Cho $x(t)=u(t+4)-u(t-3)$ và $h(t)=e^{-t}u(t+1)$. Tính $y(t)$.`,
   a: T`$g(t)=u(t)*h(t)=\int_{-1}^{t}e^{-\tau}d\tau=e-e^{-t}$ khi $t>-1$. Suy ra $y(t)=g(t+4)-g(t-3)$.

- $t<-5$: $y=0$
- $-5\le t\le2$: $y=e-e^{-(t+4)}$
- $t>2$: $y=e^{-(t-3)}-e^{-(t+4)}$

Tự kiểm tại $t=2$: $e-e^{-6}$ ở cả hai công thức.`},

  /* ===== Sơ đồ khối ===== */
  {id: 'f241-5', t: 'real', n: 'Đọc sơ đồ loại II, tìm H(z), h[n], ổn định', min: 18, ky: 20241, c: 5, p: 8, q: T`Cho hệ thống LTI nhân quả có sơ đồ loại II:

{{fig:th241so}}

a) Tìm hàm truyền đạt.

b) Tìm đáp ứng xung.

c) Hệ thống có ổn định không?`,
   a: T`**a)** Nhánh trái ghi hệ số $y$ ở vế phải: $-1{,}5$ và $-0{,}5$. Nhánh phải ghi hệ số $x$: $0{,}5;\ 2{,}5;\ -0{,}5$.

$$\begin{aligned}y[n]=&-1{,}5y[n-1]-0{,}5y[n-2]\\&+0{,}5x[n]+2{,}5x[n-1]-0{,}5x[n-2]\end{aligned}$$

$$H(z)=\frac{0{,}5+2{,}5z^{-1}-0{,}5z^{-2}}{1+1{,}5z^{-1}+0{,}5z^{-2}}=\boxed{\frac{1+5z^{-1}-z^{-2}}{2+3z^{-1}+z^{-2}}},\qquad|z|>1$$

**b)** Bậc tử bằng bậc mẫu nên tách phần nguyên: $\dfrac{-1}{1}=-1$.

$$H=-1+\frac{3+8z^{-1}}{(1+z^{-1})(2+z^{-1})}=-1+\frac{A}{1+z^{-1}}+\frac{B}{2+z^{-1}}$$

Đặt $v=z^{-1}$. Tại $v=-1$: $A=\dfrac{3-8}{2-1}=-5$. Tại $v=-2$: $B=\dfrac{3-16}{1-2}=13$. Và $\dfrac{13}{2+z^{-1}}=\dfrac{6{,}5}{1+\frac12z^{-1}}$.

Hệ nhân quả nên:

$$\boxed{h[n]=-\delta[n]-5(-1)^nu[n]+6{,}5\left(-\tfrac12\right)^nu[n]}$$

Tự kiểm: $h[0]=-1-5+6{,}5=0{,}5=b_0$.

**c)** Cực là $z=-1$ và $z=-\frac12$. Cực $-1$ nằm trên đường tròn đơn vị nên hệ thống **không ổn định**.`},
  {id: 'f202-6', t: 'real', n: 'Từ phương trình sai phân ra sơ đồ loại II', min: 12, ky: 20202, c: 6, p: 4, q: T`Cho hệ thống LTI nhân quả

$$2y[n]+3y[n-1]+y[n-2]=5x[n]-2x[n-1]+9x[n-2]$$

a) Tìm hàm truyền đạt $H(z)$.

b) Hệ thống có ổn định không? Tại sao?

c) Vẽ sơ đồ thực hiện hệ thống theo dạng trực tiếp II.`,
   a: T`**a)** Biến đổi z hai vế:

$$H(z)=\frac{Y(z)}{X(z)}=\boxed{\frac{5-2z^{-1}+9z^{-2}}{2+3z^{-1}+z^{-2}}},\qquad|z|>1$$

**b)** Mẫu $2z^2+3z+1=(2z+1)(z+1)$, cực $-\frac12$ và $-1$. Hệ nhân quả cần mọi cực nằm trong $|z|=1$, mà $z=-1$ nằm trên đường tròn. **Không ổn định.**

**c)** Chia cho 2 và chuyển vế, để $y[n]$ có hệ số 1:

$$\begin{aligned}y[n]=&-1{,}5y[n-1]-0{,}5y[n-2]\\&+2{,}5x[n]-x[n-1]+4{,}5x[n-2]\end{aligned}$$

{{fig:th202so}}`},
  {id: 'f203-3', t: 'real', n: 'Cực, không, sơ đồ loại II từ H(z) bậc 3', min: 18, ky: 20203, c: 3, p: 5, q: T`Cho hệ thống LTI rời rạc, nhân quả có

$$H(z)=\frac{z^2-2z+2}{2z^3-7z^2+4z+4}$$

a) Tìm và vẽ tất cả các điểm cực và điểm không của $H(z)$ trên mặt phẳng phức.

b) Vẽ sơ đồ khối thực hiện hệ thống loại II.

c) Viết phương trình sai phân mô tả hệ thống đó.`,
   a: T`**a)** Điểm không: $z^2-2z+2=0\Rightarrow z=1\pm j$.

Điểm cực: thử nghiệm $z=2$: $16-28+8+4=0$. Chia đa thức:

$$2z^3-7z^2+4z+4=(z-2)(2z^2-3z-2)=(z-2)^2(2z+1)$$

Cực kép $z=2$ và cực đơn $z=-\frac12$.

{{fig:th203p}}

**b)** Chia tử và mẫu cho $2z^3$:

$$H(z)=\frac{0{,}5z^{-1}-z^{-2}+z^{-3}}{1-3{,}5z^{-1}+2z^{-2}+2z^{-3}}$$

{{fig:th203so}}

**c)** Chia cho $z^3$ rồi nhân chéo:

$$\boxed{\begin{aligned}2y[n]-7y[n-1]&+4y[n-2]+4y[n-3]\\&=x[n-1]-2x[n-2]+2x[n-3]\end{aligned}}$$

**Dễ sai:** tử bậc 2, mẫu bậc 3, nên sau khi chia cho $z^3$ vế phải bắt đầu từ $x[n-1]$ chứ không phải $x[n]$.`},
  {id: 'gk261-7', t: 'real', n: 'Đọc sơ đồ, nhận ra loại I hay loại II', min: 8, s: 'Đề giữa kỳ 20261, câu 7', q: T`Cho sơ đồ khối:

{{fig:gk261de}}

a) Viết phương trình sai phân giữa $x[n]$ và $y[n]$.

b) Đây là sơ đồ loại I hay loại II? Vẽ theo loại còn lại thì có bao nhiêu bộ trễ, bao nhiêu bộ nhân?`,
   a: T`**a)** Bên trái trễ $x$ một nhịp, nhân $-3$. Bên phải trễ $y$ một nhịp nhân $\frac12$, hai nhịp nhân $-\frac12$.

$$\boxed{y[n]=x[n]-3x[n-1]+\tfrac12y[n-1]-\tfrac12y[n-2]}$$

**b)** $x$ và $y$ có dãy trễ riêng nên là **loại I** (3 bộ trễ).

Loại II dùng chung dãy trễ: cần $\max(1,2)=2$ **bộ trễ** và **3 bộ nhân** $(-3;\ \frac12;\ -\frac12)$. Nhánh $b_0=1$ không cần bộ nhân.

{{fig:gk261so2}}`},

  /* ===== Chuỗi Fourier ===== */
  {id: 'gk261-6', t: 'fs', n: 'Chu kỳ, hệ số, pha, công suất', min: 12, s: 'Đề giữa kỳ 20261, câu 6', q: T`Cho $x(t)=4\cos\left(\frac{\pi}{3}t+\frac{\pi}{4}\right)-2j\sin\left(\frac{\pi}{4}t\right)$.

a) Tìm $T$. b) Tìm các $c_k\ne0$. c) Tìm $\arg c_k$ cho các $c_k\ne0$. d) Tìm công suất trung bình $P$ của $x(t)$.`,
   a: T`**a)** Hai chu kỳ thành phần: $\frac{2\pi}{\pi/3}=6$ và $\frac{2\pi}{\pi/4}=8$. Bội chung nhỏ nhất: $\boxed{T=24}$, $\Omega_0=\frac{2\pi}{24}=\frac{\pi}{12}$.

**b)** $\frac{\pi}{3}=4\Omega_0$, $\frac{\pi}{4}=3\Omega_0$. Dùng Euler:

$$4\cos\theta=2e^{j\theta}+2e^{-j\theta},\qquad-2j\sin\theta=-e^{j\theta}+e^{-j\theta}$$

$$c_4=2e^{j\pi/4},\quad c_{-4}=2e^{-j\pi/4},\quad c_3=-1,\quad c_{-3}=1$$

**c)** $\arg c_4=\frac{\pi}{4}$, $\arg c_{-4}=-\frac{\pi}{4}$, $\arg c_3=\pi$, $\arg c_{-3}=0$.

**d)** Parseval: $P=\sum|c_k|^2=4+4+1+1=\boxed{10}$.

**Dễ sai:** $-2j$ nhân với $\frac{1}{2j}$ ra số thực $-1$, nên $c_3$ là số thực.`},
  {id: 'gk261-5', t: 'fs', n: 'Chuỗi Fourier rời rạc, tính chất dời', min: 10, s: 'Đề giữa kỳ 20261, câu 5', q: T`Dãy $\tilde x[n]$ tuần hoàn chu kỳ $N=4$, một chu kỳ là $\{\underline3;2;-4;1\}$.

a) Tìm $\tilde c_k$. b) Tìm hệ số của $\tilde y[n]=\tilde x[n]-\tilde x[n-2]$.`,
   a: T`**a)** $e^{-j\frac{2\pi}{4}kn}=(-j)^{kn}$, nên

$$\tilde c_k=\tfrac14\left[3+2(-j)^k-4(-1)^k+j^k\right]$$

- $k=0$: $\frac14(3+2-4+1)=\frac12$
- $k=1$: $\frac14(3-2j+4+j)=\frac{7-j}{4}$
- $k=2$: $\frac14(3-2-4-1)=-1$
- $k=3$: $\frac14(3+2j+4-j)=\frac{7+j}{4}$

Tự kiểm: dãy thực nên $c_3=c_1^*$, đúng. Tổng các $c_k=\frac12+\frac{14}{4}-1=3=x[0]$.

**b)** Dời 2 mẫu nhân thêm $e^{-j\frac{2\pi}{4}2k}=(-1)^k$, nên hệ số của $\tilde y$ là $\tilde c_k[1-(-1)^k]$:

$$k=0:\ 0,\qquad k=1:\ \tfrac{7-j}{2},\qquad k=2:\ 0,\qquad k=3:\ \tfrac{7+j}{2}$$`},
  {id: 'gk252-6', t: 'fs', n: 'Chu kỳ, hệ số, công suất, dạng thứ hai', min: 10, s: 'Đề giữa kỳ 20252, mã 010100, câu 6', q: T`Cho $x(t)=-5\cos\left(\frac{3\pi t}{5}\right)-3j\sin\left(\frac{\pi t}{6}+\frac{\pi}{4}\right)$.

a) Tìm chu kỳ cơ bản $T$. b) Tính các hệ số $c_k$. c) Tính công suất trung bình.`,
   a: T`**a)** Hai chu kỳ: $\frac{2\pi}{3\pi/5}=\frac{10}{3}$ và $\frac{2\pi}{\pi/6}=12$. Số nhỏ nhất chia hết cho cả hai: $\boxed{T=60}$ ($60=18\cdot\frac{10}{3}=5\cdot12$). $\Omega_0=\frac{\pi}{30}$.

**b)** $\cos$ là hài bậc 18, $\sin$ là hài bậc 5.

$$c_{18}=c_{-18}=-\tfrac52,\qquad c_5=-\tfrac32e^{j\pi/4},\qquad c_{-5}=\tfrac32e^{-j\pi/4}$$

vì $-3j\sin\theta=-\frac32e^{j\theta}+\frac32e^{-j\theta}$. Các hệ số khác bằng 0.

**c)** $P=2\cdot\frac{25}{4}+2\cdot\frac94=\boxed{17}$`},
  {id: 'gk252-5', t: 'fs', n: 'Chuỗi Fourier rời rạc, chu kỳ 4', min: 8, s: 'Đề giữa kỳ 20252, mã 010100, câu 5', q: T`Cho $x[n]=\{\ldots;4;-1;-5;2;4;-1;-5;2;\ldots\}$. Xác định các hệ số $c_k$ trong khai triển chuỗi Fourier.`,
   a: T`Chu kỳ $N=4$. Đề không đánh dấu $n=0$, ở đây lấy $x[0]=4$, $x[1]=-1$, $x[2]=-5$, $x[3]=2$. Khi làm bài nên ghi rõ giả định này.

$$c_k=\tfrac14\left[4-(-j)^k-5(-1)^k+2j^k\right]$$

- $c_0=\frac14(4-1-5+2)=0$
- $c_1=\frac14(4+j+5+2j)=\frac{9+3j}{4}$
- $c_2=\frac14(4+1-5-2)=-\frac12$
- $c_3=\frac14(4-j+5-2j)=\frac{9-3j}{4}$

và $c_{k+4}=c_k$. Tự kiểm: $\sum c_k=\frac{18}{4}-\frac12=4=x[0]$.`},
  {id: 'gk211-3', t: 'fs', n: 'Tích hai hàm sin, phổ rời rạc và biến đổi Fourier', min: 12, s: 'Đề giữa kỳ 20211, đề số 3, bài 3', q: T`Cho $x(t)=-j\sin\left(\frac{\pi}{4}t\right)\sin(\pi t)$.

a) Vẽ phổ biên độ và phổ pha của phổ rời rạc tín hiệu trên. b) Tìm biến đổi Fourier của $x(t)$.`,
   a: T`Đổi tích thành tổng: $\sin a\sin b=\frac12[\cos(a-b)-\cos(a+b)]$

$$x(t)=-\tfrac{j}{2}\cos\left(\tfrac{3\pi}{4}t\right)+\tfrac{j}{2}\cos\left(\tfrac{5\pi}{4}t\right)$$

**a)** $\Omega_0=\frac{\pi}{4}$ (chu kỳ 8), các hài bậc 3 và 5:

$$c_{\pm3}=-\tfrac{j}{4},\qquad c_{\pm5}=\tfrac{j}{4}$$

Phổ biên độ: bốn vạch cao $\frac14$ ở $k=\pm3,\pm5$. Phổ pha: $-\frac{\pi}{2}$ ở $k=\pm3$, $+\frac{\pi}{2}$ ở $k=\pm5$.

**b)** Mỗi hài $c_ke^{jk\Omega_0t}$ cho $2\pi c_k\delta(\Omega-k\Omega_0)$:

$$\begin{aligned}X(j\Omega)=&-\tfrac{j\pi}{2}\left[\delta\left(\Omega-\tfrac{3\pi}{4}\right)+\delta\left(\Omega+\tfrac{3\pi}{4}\right)\right]\\&+\tfrac{j\pi}{2}\left[\delta\left(\Omega-\tfrac{5\pi}{4}\right)+\delta\left(\Omega+\tfrac{5\pi}{4}\right)\right]\end{aligned}$$

Pha ở đây là hàm chẵn chứ không lẻ, vì $x(t)$ thuần ảo.`},

  /* ===== Fourier liên tục ===== */
  {id: 'f251-4', t: 'ft', n: 'Đọc đồ thị phổ: x(0) và năng lượng', min: 12, ky: 20251, c: 4, p: 9, q: T`Cho đồ thị $X(j\Omega)$:

{{fig:th251x}}

a) Tính $x(0)$. b) Tính $\displaystyle\int_{-\infty}^{+\infty}|x(t)|^2dt$.`,
   a: T`**a)** Thay $t=0$ vào biến đổi ngược:

$$x(0)=\frac{1}{2\pi}\int_{-\infty}^{\infty}X(j\Omega)\,d\Omega=\frac{\text{diện tích}}{2\pi}$$

Đồ thị gồm 4 đoạn thẳng, mỗi đoạn tạo một tam giác vuông cạnh 2 và 2, diện tích 2. Tổng bằng 8.

$$x(0)=\frac{8}{2\pi}=\boxed{\frac{4}{\pi}}\approx1{,}27$$

**b)** Parseval: $\int|x(t)|^2dt=\frac{1}{2\pi}\int|X(j\Omega)|^2d\Omega$.

Trên mỗi đoạn, $X$ đi từ 0 tới 2 với độ dốc $\pm1$, nên $\int X^2d\Omega=\int_0^2v^2dv=\frac83$. Bốn đoạn: $\frac{32}{3}$.

$$\int|x(t)|^2dt=\frac{1}{2\pi}\cdot\frac{32}{3}=\boxed{\frac{16}{3\pi}}\approx1{,}70$$

**Dễ sai:** quên chia $2\pi$, hoặc bình phương diện tích thay vì lấy tích phân của bình phương.`},
  {id: 'f241-4', t: 'ft', n: 'Biến đổi ngược của phổ cos bị cắt', min: 10, ky: 20241, c: 4, p: 8, q: T`Cho tín hiệu $x(t)$ có phổ $X(j\Omega)=2\cos\Omega$ khi $|\Omega|\le\pi$, $X(j\Omega)=0$ khi $|\Omega|>\pi$. Tìm $x(t)$.`,
   a: T`$2\cos\Omega=e^{j\Omega}+e^{-j\Omega}$, nên

$$\begin{aligned}x(t)&=\frac{1}{2\pi}\int_{-\pi}^{\pi}\left(e^{j\Omega}+e^{-j\Omega}\right)e^{j\Omega t}d\Omega\\&=\frac{1}{2\pi}\int_{-\pi}^{\pi}e^{j\Omega(t+1)}d\Omega+\frac{1}{2\pi}\int_{-\pi}^{\pi}e^{j\Omega(t-1)}d\Omega\end{aligned}$$

$$\boxed{x(t)=\frac{\sin\pi(t+1)}{\pi(t+1)}+\frac{\sin\pi(t-1)}{\pi(t-1)}}$$

Rút gọn: $\sin\pi(t\pm1)=-\sin\pi t$, nên $x(t)=\dfrac{2t\sin\pi t}{\pi(1-t^2)}$.

Cách nghĩ nhanh: phổ là hình chữ nhật (ứng với $\frac{\sin\pi t}{\pi t}$) nhân với hai thừa số dời thời gian $\pm1$.`},
  {id: 'f232-4', t: 'ft', n: 'Biến đổi ngược của phổ sin bị cắt', min: 12, ky: 20232, c: 4, p: 7, q: T`Cho tín hiệu $x(t)$ có phổ $X(j\Omega)=\sin\Omega$ khi $|\Omega|\le\pi$, $X(j\Omega)=0$ khi $|\Omega|>\pi$. Tìm $x(t)$.`,
   a: T`$\sin\Omega=\frac{1}{2j}\left(e^{j\Omega}-e^{-j\Omega}\right)$, nên

$$x(t)=\frac{1}{2j}\left[\frac{\sin\pi(t+1)}{\pi(t+1)}-\frac{\sin\pi(t-1)}{\pi(t-1)}\right]$$

$\sin\pi(t\pm1)=-\sin\pi t$, thay vào và quy đồng:

$$x(t)=\frac{-\sin\pi t}{2j\pi}\left[\frac{1}{t+1}-\frac{1}{t-1}\right]=\frac{-\sin\pi t}{2j\pi}\cdot\frac{-2}{t^2-1}=\frac{\sin\pi t}{j\pi(t^2-1)}$$

$$\boxed{x(t)=\frac{j\sin\pi t}{\pi(1-t^2)}}$$

Tự kiểm: phổ thực và lẻ thì tín hiệu phải thuần ảo và lẻ, đúng với kết quả.`},
  {id: 'f202-7', t: 'ft', n: 'Phổ của hàm mũ nhân cos', min: 8, ky: 20202, c: 7, p: 4, q: T`Cho $x(t)=e^{-6t}\cos\left(\frac{\pi t}{7}\right)u(t)$. Tính phổ $X(j\Omega)$.`,
   a: T`$e^{-6t}u(t)\leftrightarrow\dfrac{1}{6+j\Omega}$. Nhân với $\cos\left(\frac{\pi t}{7}\right)=\frac12\left(e^{j\pi t/7}+e^{-j\pi t/7}\right)$ là dời phổ hai phía:

$$X(j\Omega)=\frac12\left[\frac{1}{6+j\left(\Omega-\frac{\pi}{7}\right)}+\frac{1}{6+j\left(\Omega+\frac{\pi}{7}\right)}\right]=\boxed{\frac{6+j\Omega}{(6+j\Omega)^2+\frac{\pi^2}{49}}}$$`},
  {id: 'f192-2', t: 'ft', n: 'Phổ của hàm mũ nhân cos, có hằng số', min: 8, ky: 20192, c: 2, p: 3, q: T`Cho $x(t)=e^{-4t+1}\cos(10t)\,u(t)$. Tính biến đổi Fourier của $x(t)$.`,
   a: T`Tách hằng số: $e^{-4t+1}=e\cdot e^{-4t}$.

$$X(j\Omega)=\frac{e}{2}\left[\frac{1}{4+j(\Omega-10)}+\frac{1}{4+j(\Omega+10)}\right]=\boxed{\frac{e\,(4+j\Omega)}{(4+j\Omega)^2+100}}$$

$e\approx2{,}718$ là hằng số nhân, không phải trễ thời gian.`},
  {id: 'f211-7', t: 'ft', n: 'Vẽ phổ biên độ của hằng số cộng j·cos', min: 7, ky: 20211, c: 7, p: 6, q: T`Cho $x(t)=-3+j\cos\left(40\pi t-\frac{\pi}{4}\right)$. Vẽ phổ biên độ $|X(j\Omega)|$.`,
   a: T`$$X(j\Omega)=-6\pi\delta(\Omega)+j\pi\left[e^{-j\pi/4}\delta(\Omega-40\pi)+e^{j\pi/4}\delta(\Omega+40\pi)\right]$$

Lấy độ lớn từng vạch: $|-6\pi|=6\pi$, $|j\pi e^{\mp j\pi/4}|=\pi$.

{{fig:th211x}}

**Dễ sai:** hằng số $c$ ứng với $2\pi c\,\delta(\Omega)$, không phải $c\,\delta(\Omega)$. Phổ biên độ không bao giờ âm.`},

  /* ===== Fourier rời rạc ===== */
  {id: 'f251-1', t: 'dtft', n: 'Phổ pha của dãy phản đối xứng, điều chế', min: 20, ky: 20251, c: 1, p: 9, q: T`Cho tín hiệu rời rạc $x[n]=\{2;0;\underline{-1};1;0;-2\}$.

a) Tìm đáp ứng pha $\arg\{X(e^{j\omega})\}$.

b) Cho $y[n]=x[n-2]-2\cos\left(\frac{\pi}{3}n\right)x[n]$. Tìm đáp ứng biên độ và đáp ứng pha của $Y(e^{j\omega})$ tại $\omega=\frac{\pi}{3}$.`,
   a: T`**a)** $X(e^{j\omega})=2e^{2j\omega}-1+e^{-j\omega}-2e^{-3j\omega}$

Hai đầu là $n=-2$ và $n=3$, tâm ở $\frac{-2+3}{2}=\frac12$. Rút $e^{-j\omega/2}$ rồi ghép cặp:

$$\begin{aligned}X&=e^{-j\omega/2}\left[2\left(e^{j\frac{5\omega}{2}}-e^{-j\frac{5\omega}{2}}\right)-\left(e^{j\frac{\omega}{2}}-e^{-j\frac{\omega}{2}}\right)\right]\\&=2j\,e^{-j\omega/2}\left(2\sin\tfrac{5\omega}{2}-\sin\tfrac{\omega}{2}\right)\end{aligned}$$

Đặt $A(\omega)=2\sin\frac{5\omega}{2}-\sin\frac{\omega}{2}$, là số thực. $j$ góp góc $\frac{\pi}{2}$, nếu $A<0$ thì góp thêm $-\pi$:

$$\boxed{\arg X=\begin{cases}-\frac{\omega}{2}+\frac{\pi}{2}&\text{khi }A(\omega)>0\\-\frac{\omega}{2}-\frac{\pi}{2}&\text{khi }A(\omega)<0\end{cases}}$$

**b)** Cách chắc ăn là tính luôn $y[n]$. $\cos\left(\frac{\pi}{3}n\right)$ tại $n=-2;0;1;3$ là $-\frac12;1;\frac12;-1$.

| n | −2 | −1 | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|---|---|
| $x[n-2]$ | 0 | 0 | 2 | 0 | −1 | 1 | 0 | −2 |
| $-2\cos(\frac{\pi}{3}n)x[n]$ | 2 | 0 | 2 | −1 | 0 | −4 | 0 | 0 |
| $y[n]$ | 2 | 0 | 4 | −1 | −1 | −3 | 0 | −2 |

Thay $\omega=\frac{\pi}{3}$ vào $Y=\sum y[n]e^{-j\omega n}$:

$$Y=2e^{j\frac{2\pi}{3}}+4-e^{-j\frac{\pi}{3}}-e^{-j\frac{2\pi}{3}}-3e^{-j\pi}-2e^{-j\frac{5\pi}{3}}=5+\sqrt3\,j$$

$$|Y|=\sqrt{25+3}=\boxed{2\sqrt7\approx5{,}29},\qquad\arg Y=\arctan\frac{\sqrt3}{5}\approx\boxed{0{,}33\text{ rad}}$$

**Cách khác:** $Y(\omega)=e^{-2j\omega}X(\omega)-X\left(\omega-\frac{\pi}{3}\right)-X\left(\omega+\frac{\pi}{3}\right)$.`},
  {id: 'f241-3', t: 'dtft', n: 'Phổ pha và tích phân của phổ', min: 12, ky: 20241, c: 3, p: 8, q: T`Cho $x[n]=2\delta[n+2]-\delta[n]+\delta[n-1]-2\delta[n-3]$.

a) Tìm phổ pha của $x[n]$. b) Tính $\displaystyle\int_0^{2\pi}X(e^{j\omega})\,d\omega$.`,
   a: T`**a)** Đây chính là dãy trong đề 20251, câu 1:

$$X=2j\,e^{-j\omega/2}A(\omega),\qquad A(\omega)=2\sin\tfrac{5\omega}{2}-\sin\tfrac{\omega}{2}$$

$$\arg X=-\frac{\omega}{2}+\frac{\pi}{2}\ \text{ khi }A>0,\qquad\arg X=-\frac{\omega}{2}-\frac{\pi}{2}\ \text{ khi }A<0$$

**b)** Biến đổi ngược tại $n=0$: $x[0]=\frac{1}{2\pi}\int_0^{2\pi}X\,d\omega$.

$$\int_0^{2\pi}X\,d\omega=2\pi x[0]=\boxed{-2\pi}$$`},
  {id: 'f232-3', t: 'dtft', n: 'Đáp ứng tần số tại π/4, nhân quả, đáp ứng nhảy', min: 18, ky: 20232, c: 3, p: 7, q: T`Cho hệ thống LTI

$$\begin{aligned}y[n]=\ &2x[n+2]-3x[n]+x[n-1]\\&-x[n-2]+3x[n-3]-2x[n-5]\end{aligned}$$

a) Tìm $|H(e^{j\omega})|$ và $\arg\{H(e^{j\omega})\}$ tại $\omega=\frac{\pi}{4}$. b) Hệ thống có nhân quả không? c) Tìm đáp ứng nhảy $s[n]$.`,
   a: T`**a)** Hai đầu $-2$ và $5$, tâm $\frac32$. Ghép cặp cách đều tâm: $(2,-2)$, $(-3,3)$, $(1,-1)$. Dãy phản đối xứng nên

$$H=2j\,e^{-j\frac{3\omega}{2}}\left(2\sin\tfrac{7\omega}{2}-3\sin\tfrac{3\omega}{2}+\sin\tfrac{\omega}{2}\right)$$

Tại $\omega=\frac{\pi}{4}$: $\sin\frac{7\pi}{8}=\sin\frac{\pi}{8}\approx0{,}3827$, $\sin\frac{3\pi}{8}\approx0{,}9239$.

Trong ngoặc: $3\cdot0{,}3827-3\cdot0{,}9239\approx-1{,}6236$, là số âm.

$$|H|=2\cdot1{,}6236\approx\boxed{3{,}25},\qquad\arg H=-\frac{3\pi}{8}+\frac{\pi}{2}-\pi=\boxed{-\frac{7\pi}{8}}$$

**b)** Không nhân quả, vì $y[n]$ cần $x[n+2]$, tức là $h[-2]=2\ne0$.

**c)** Cộng dồn $h[n]=\{2;0;\underline{-3};1;-1;3;0;-2\}$:

| n | −2 | −1 | 0 | 1 | 2 | 3 | 4 | n ≥ 5 |
|---|---|---|---|---|---|---|---|---|
| $s[n]$ | 2 | 2 | −1 | 0 | −1 | 2 | 2 | 0 |

$$s[n]=\{2;2;\underline{-1};0;-1;2;2;0;0;\ldots\}$$

**Dễ sai:** $h[4]=0$ nên $s[4]=s[3]=2$. Bài giải viết tay trong tệp Giải đề CK THHT 2020-2024 bỏ sót số 2 này.`},
  {id: 'f202-4', t: 'dtft', n: 'Biên độ và pha tại π/4', min: 7, ky: 20202, c: '4 (trùng câu 4 đề 20211)', p: 4, q: T`Cho $x[n]=2\delta[n+2]-3\delta[n]-4\delta[n-3]$. Tính phổ biên độ và phổ pha tại $\omega=\frac{\pi}{4}$.`,
   a: T`$$X=2e^{j\pi/2}-3-4e^{-j3\pi/4}$$

$e^{-j3\pi/4}=-\frac{\sqrt2}{2}-j\frac{\sqrt2}{2}$, nên

$$\begin{aligned}X&=2j-3+2\sqrt2+2\sqrt2\,j\\&=(2\sqrt2-3)+j(2+2\sqrt2)\approx-0{,}172+4{,}828j\end{aligned}$$

$$|X|=\sqrt{29-4\sqrt2}\approx\boxed{4{,}83}$$

$$\arg X=\pi-\arctan\frac{4{,}828}{0{,}172}\approx\boxed{1{,}61\text{ rad}}$$

**Dễ sai:** phần thực âm, phần ảo dương nên góc phải nằm giữa $\frac{\pi}{2}$ và $\pi$.`},
  {id: 'f211-6', t: 'dtft', n: 'Phổ của dãy mũ bị trễ', min: 7, ky: 20211, c: 6, p: 6, q: T`Cho $x[n]=\left(\frac12\right)^{n+1}u[n-2]$. Tính phổ $X(e^{j\omega})$.`,
   a: T`Viết số mũ theo $n-2$: $\left(\frac12\right)^{n+1}=\left(\frac12\right)^{3}\left(\frac12\right)^{n-2}$

$$x[n]=\tfrac18\left(\tfrac12\right)^{n-2}u[n-2]$$

$\left(\frac12\right)^nu[n]\leftrightarrow\dfrac{1}{1-\frac12e^{-j\omega}}$, dời 2 mẫu nhân $e^{-2j\omega}$:

$$\boxed{X(e^{j\omega})=\frac{\frac18e^{-2j\omega}}{1-\frac12e^{-j\omega}}}$$

Kiểm tra tại $\omega=0$: $\frac{1/8}{1/2}=\frac14$, bằng tổng $\frac18+\frac{1}{16}+\ldots=\frac14$.`},
  {id: 'f162-1', t: 'dtft', n: 'Chập có lật, phổ tại −π/2, năng lượng nửa băng', min: 22, ky: 20162, c: 1, p: 1, q: T`Cho $x[n]=-\delta[n+2]+1{,}5\delta[n]+0{,}75\delta[n-1]$ và $h[n]=-1{,}5\delta[n+1]+0{,}5\delta[n-1]+\delta[n-2]$.

a) Tính $y[n]=x[n+3]*h[-(n-1)]$.

b) Tính biến đổi Fourier của $y$ tại $\omega=-\frac{\pi}{2}$.

c) Tính tổng năng lượng của $H$ trong khoảng tần số $\left[-\frac{\pi}{2};\frac{\pi}{2}\right]$.`,
   a: T`**a)** $x[n+3]=-\delta[n+5]+1{,}5\delta[n+3]+0{,}75\delta[n+2]$

$g[n]=h[1-n]$: thay $n$ bằng $1-n$ được $g[n]=\delta[n+1]+0{,}5\delta[n]-1{,}5\delta[n-2]$.

| n | −6 | −5 | −4 | −3 | −2 | −1 | 0 |
|---|---|---|---|---|---|---|---|
| $-g[n+5]$ | −1 | −0,5 | 0 | 1,5 | 0 | 0 | 0 |
| $1{,}5g[n+3]$ | 0 | 0 | 1,5 | 0,75 | 0 | −2,25 | 0 |
| $0{,}75g[n+2]$ | 0 | 0 | 0 | 0,75 | 0,375 | 0 | −1,125 |
| $y[n]$ | −1 | −0,5 | 1,5 | 3 | 0,375 | −2,25 | −1,125 |

**b)** Tại $\omega=-\frac{\pi}{2}$: $e^{-j\omega n}=j^n$.

$$\begin{aligned}Y&=-j^{-6}-0{,}5j^{-5}+1{,}5j^{-4}+3j^{-3}+0{,}375j^{-2}-2{,}25j^{-1}-1{,}125\\&=\boxed{1+5{,}75j}\end{aligned}$$

$|Y|\approx5{,}84$, $\arg Y\approx1{,}40$ rad.

**c)** Khoảng này chỉ dài $\pi$ nên không dùng thẳng Parseval được. Tính $|H|^2$ với $h=\{-1{,}5;\underline0;0{,}5;1\}$:

$$\begin{aligned}|H|^2&=\sum h^2+2\sum_{i<k}h_ih_k\cos((k-i)\omega)\\&=3{,}5+\cos\omega-1{,}5\cos2\omega-3\cos3\omega\end{aligned}$$

$$\int_{-\pi/2}^{\pi/2}|H|^2d\omega=3{,}5\pi+2-0+2=3{,}5\pi+4$$

$$E=\frac{1}{2\pi}(3{,}5\pi+4)=\boxed{\frac74+\frac{2}{\pi}\approx2{,}39}$$

Nếu đề hoặc thầy cô không lấy hệ số $\frac{1}{2\pi}$ thì kết quả là $3{,}5\pi+4\approx15{,}0$. Ghi rõ công thức mình dùng.`},
  {id: 'gk211-4', t: 'dtft', n: 'Đáp ứng tần số từ phương trình sai phân', min: 10, s: 'Đề giữa kỳ 20211, đề số 3, bài 4', q: T`Hệ thống LTI $H_1$: $y[n]-y[n-1]=x[n]-x[n-2]$.

a) Tìm đáp ứng biên độ, đáp ứng pha tại tần số $f=\frac{1}{\pi}$ (Hz) của $H_1$.

b) $H_1$ mắc nối tiếp với $H_2$: $y[n]=x[n]+2x[n-1]$. Tìm đáp ứng xung $h[n]$ của hệ thống chung.`,
   a: T`**a)** $H_1(e^{j\omega})=\dfrac{1-e^{-2j\omega}}{1-e^{-j\omega}}=1+e^{-j\omega}=2\cos\frac{\omega}{2}\,e^{-j\omega/2}$

$\omega=2\pi f=2$ rad:

$$|H_1|=2\cos1\approx\boxed{1{,}08},\qquad\arg H_1=\boxed{-1\text{ rad}}$$

**b)** $h_1=\{\underline1;1\}$, $h_2=\{\underline1;2\}$. Nối tiếp thì chập:

$$h[n]=\boxed{\{\underline1;3;2\}}=\delta[n]+3\delta[n-1]+2\delta[n-2]$$`},

  /* ===== Biến đổi z ===== */
  {id: 'f232-5', t: 'z', n: 'H(z) và miền hội tụ của dãy bên trái', min: 14, ky: 20232, c: '5 (trùng câu 2 đề 20172)', p: 7, q: T`Cho hệ thống LTI rời rạc có đáp ứng xung

$$h[n]=\delta[n+1]-2\delta[n]-3\delta[n-2]+2(-1)^{-n-1}u[-n-3]$$

a) Tìm $H(z)$. b) Tìm miền hội tụ của $H(z)$. c) Hệ thống có ổn định không?`,
   a: T`**a)** Ba xung đầu: $z-2-3z^{-2}$.

Phần dãy vô hạn: $u[-n-3]=1$ khi $n\le-3$. Đặt $m=-n$:

$$\begin{aligned}\sum_{n=-\infty}^{-3}2(-1)^{-n-1}z^{-n}&=\sum_{m=3}^{\infty}2(-1)^{m-1}z^m\\&=2z^3\left(1-z+z^2-\ldots\right)=\frac{2z^3}{1+z}\end{aligned}$$

$$\boxed{H(z)=z-2-3z^{-2}+\frac{2z^3}{1+z}}$$

**b)** Cấp số nhân công bội $-z$ hội tụ khi $|z|<1$. Số hạng $z^{-2}$ loại $z=0$.

$$\boxed{0<|z|<1}$$

{{fig:th232r}}

**c)** Miền hội tụ không chứa đường tròn đơn vị nên **không ổn định**.`},
  {id: 'f192-3', t: 'z', n: 'Dãy bên trái, xét ổn định và nhân quả', min: 14, ky: 20192, c: 3, p: 3, q: T`Cho hệ thống LTI rời rạc có đáp ứng xung

$$h[n]=\delta[n+3]-2\delta[n]+\delta[n-1]+\left(-\tfrac23\right)^{-n+1}u[-n-2]$$

a) Tìm $H(z)$ và miền hội tụ. b) Xét tính ổn định và nhân quả.`,
   a: T`**a)** Đặt $m=-n\ge2$:

$$\sum_{m=2}^{\infty}\left(-\tfrac23\right)^{m+1}z^m=\left(-\tfrac23\right)^3z^2\sum_{k=0}^{\infty}\left(-\tfrac23z\right)^k=\frac{-\frac{8}{27}z^2}{1+\frac23z}=\frac{-8z^2}{9(3+2z)}$$

Hội tụ khi $\left|\frac23z\right|<1$, tức $|z|<\frac32$. Có $z^{-1}$ nên bỏ $z=0$.

$$\boxed{H(z)=z^3-2+z^{-1}-\frac{8z^2}{9(3+2z)},\qquad0<|z|<\tfrac32}$$

**b)** Miền hội tụ chứa $|z|=1$ nên **ổn định**. $h[-3]=1\ne0$ nên **không nhân quả**.

{{fig:th192r}}`},
  {id: 'f211-2', t: 'z', n: 'Tổng vô hạn các xung cách 4 mẫu', min: 12, ky: 20211, c: 2, p: 6, q: T`Cho hệ thống LTI rời rạc có đáp ứng xung

$$h[n]=3\delta[n+2]-2\delta[n+1]+\delta[n-2]+\sum_{k=0}^{\infty}3^k\delta[n-4k]$$

a) Tìm $H(z)$. b) Tìm miền hội tụ. c) Hệ thống có ổn định không? Tại sao?`,
   a: T`**a)** $\delta[n-4k]\leftrightarrow z^{-4k}$, nên tổng là cấp số nhân công bội $3z^{-4}$:

$$\boxed{H(z)=3z^2-2z+z^{-2}+\frac{1}{1-3z^{-4}}}$$

**b)** $|3z^{-4}|<1\iff|z|>\sqrt[4]{3}\approx1{,}316$. Có $z^2$ và $z$ nên bỏ $z=\infty$:

$$\boxed{\sqrt[4]{3}<|z|<\infty}$$

**c)** Đường tròn $|z|=1$ nằm ngoài miền hội tụ nên **không ổn định**. Nhìn thẳng $h[n]$: các mẫu $1;3;9;27;\ldots$ tăng mãi nên $\sum|h[n]|=\infty$.`},
  {id: 'f162-3', t: 'z', n: 'H(z), ổn định, sơ đồ loại II của hệ không nhân quả', min: 25, ky: 20162, c: 3, p: 1, q: T`Cho hệ thống LTI rời rạc có đáp ứng xung

$$h[n]=-\delta[n+2]+\delta[n-1]+4\delta[n-2]+\left(-\tfrac43\right)^{-n+2}u[-n+1]$$

a) Tìm $H(z)$ và miền hội tụ. b) Xét tính ổn định và nhân quả. c) Vẽ sơ đồ loại II. d) Viết phương trình sai phân.`,
   a: T`**a)** $u[-n+1]=1$ khi $n\le1$. Đặt $m=-n\ge-1$:

$$\sum_{m=-1}^{\infty}\left(-\tfrac43\right)^{m+2}z^m=-\tfrac43z^{-1}\sum_{k=0}^{\infty}\left(-\tfrac43z\right)^k=\frac{-\frac43z^{-1}}{1+\frac43z}=\frac{-4}{z(3+4z)}$$

$$H(z)=-z^2+z^{-1}+4z^{-2}-\frac{4}{z(3+4z)},\qquad\boxed{0<|z|<\tfrac34}$$

**b)** Miền hội tụ không chứa $|z|=1$: **không ổn định**. $h[-2]=-1\ne0$: **không nhân quả**.

**c)** Quy đồng, chú ý $\dfrac{4}{z(3+4z)}=\dfrac{z^{-2}}{1+0{,}75z^{-1}}$:

$$H(z)=\frac{-z^2-0{,}75z+z^{-1}+3{,}75z^{-2}+3z^{-3}}{1+0{,}75z^{-1}}$$

Có số mũ dương nên không vẽ thẳng bằng bộ trễ được. Nhân $z^{-2}$, tức là lấy đầu ra trễ 2 nhịp:

$$z^{-2}H(z)=\frac{-1-0{,}75z^{-1}+z^{-3}+3{,}75z^{-4}+3z^{-5}}{1+0{,}75z^{-1}}$$

{{fig:th162so}}

**d)**

$$\begin{aligned}y[n]+0{,}75y[n-1]=&-x[n+2]-0{,}75x[n+1]\\&+x[n-1]+3{,}75x[n-2]+3x[n-3]\end{aligned}$$`},

  /* ===== z ngược ===== */
  {id: 'f251-2', t: 'zh', n: 'Đáp ứng xung từ phương trình sai phân', min: 14, ky: 20251, c: 2, p: 9, q: T`Cho hệ thống LTI nhân quả

$$y[n]+y[n-1]-2y[n-2]=5x[n]+2x[n-1]-4x[n-2]$$

a) Tìm đáp ứng xung $h[n]$. b) Hệ thống có ổn định không? Tại sao?`,
   a: T`**a)** $$H(z)=\frac{5+2z^{-1}-4z^{-2}}{1+z^{-1}-2z^{-2}}$$

Đặt $v=z^{-1}$. Mẫu: $1+v-2v^2=(1-v)(1+2v)$.

Bậc tử bằng bậc mẫu nên tách phần nguyên $\frac{-4}{-2}=2$:

$$H=2+\frac{5+2v-4v^2-2(1+v-2v^2)}{(1-v)(1+2v)}=2+\frac{3}{(1-v)(1+2v)}$$

$$H=2+\frac{A}{1-v}+\frac{B}{1+2v}$$

Tại $v=1$: $A=\frac{3}{1+2}=1$. Tại $v=-\frac12$: $B=\frac{3}{1+\frac12}=2$.

Hệ nhân quả nên mỗi phân thức cho dãy bên phải:

$$\boxed{h[n]=2\delta[n]+u[n]+2(-2)^nu[n]}$$

Tự kiểm: $h[0]=5$. $h[1]=1-4=-3$, còn tính từ phương trình: $h[1]=2-h[0]=-3$, khớp.

**b)** Cực: $z=1$ và $z=-2$. Hệ nhân quả có cực không nằm trong đường tròn đơn vị nên **không ổn định**. Nhìn $h[n]$: $2(-2)^n$ tăng vô hạn.`},
  {id: 'f211-5', t: 'zh', n: 'H(z), h[n] và sơ đồ loại II', min: 18, ky: 20211, c: 5, p: 6, q: T`Cho hệ thống LTI nhân quả

$$2y[n]+y[n-1]-3y[n-2]=-4x[n]-2x[n-1]+7x[n-2]$$

a) Tìm $H(z)$. b) Tìm đáp ứng xung $h[n]$. c) Vẽ sơ đồ thực hiện hệ thống theo dạng trực tiếp II.`,
   a: T`**a)** $$H(z)=\boxed{\frac{-4-2z^{-1}+7z^{-2}}{2+z^{-1}-3z^{-2}}}$$

**b)** Đặt $v=z^{-1}$: mẫu $2+v-3v^2=(1-v)(2+3v)$. Phần nguyên $\frac{7}{-3}=-\frac73$.

$$H=-\frac73+\frac{\frac13(2+v)}{(1-v)(2+3v)}=-\frac73+\frac{A}{1-v}+\frac{B}{2+3v}$$

$v=1$: $A=\frac{1}{5}$. $v=-\frac23$: $B=\frac{\frac13\cdot\frac43}{\frac53}=\frac{4}{15}$, và $\dfrac{4/15}{2+3v}=\dfrac{2/15}{1+\frac32v}$.

$$\boxed{h[n]=-\tfrac73\delta[n]+\tfrac15u[n]+\tfrac{2}{15}\left(-\tfrac32\right)^nu[n]}$$

Tự kiểm: $h[0]=-\frac73+\frac15+\frac{2}{15}=-2=\frac{-4}{2}$. Bản giải trong tệp Đề CK THHT sưu tầm ghi $-\frac{2}{15}$ là sai, vì khi đó $h[0]\ne-2$.

**c)** Chia cho 2: $y[n]=-0{,}5y[n-1]+1{,}5y[n-2]-2x[n]-x[n-1]+3{,}5x[n-2]$

{{fig:th211so}}`},
  {id: 'f11-5', t: 'zh', n: 'Ba nhánh song song', min: 18, s: 'Đề cuối kỳ 2011, câu 5, trong tệp Đề CK THHT sưu tầm, trang 2 và 3', q: T`Cho hệ thống LTI nhân quả có sơ đồ:

{{fig:th11so}}

I. Tìm $H(z)$. II. Viết phương trình sai phân. III. Tìm đáp ứng xung $h[n]$.`,
   a: T`**I.** Ba nhánh cộng lại nên $H=H_1+H_2+H_3$.

- Nhánh trên: $H_1=5$.
- Nhánh giữa: đầu ra $w[n]=3x[n-1]-\frac13w[n-1]$, nên $H_2=\dfrac{3z^{-1}}{1+\frac13z^{-1}}$.
- Nhánh dưới là sơ đồ loại II bậc 1: $H_3=\dfrac{1+2z^{-1}}{1-\frac12z^{-1}}$.

$$H(z)=5+\frac{3z^{-1}}{1+\frac13z^{-1}}+\frac{1+2z^{-1}}{1-\frac12z^{-1}}=\boxed{\frac{6+\frac92z^{-1}-\frac53z^{-2}}{1-\frac16z^{-1}-\frac16z^{-2}}}$$

**II.** $y[n]=\frac16y[n-1]+\frac16y[n-2]+6x[n]+\frac92x[n-1]-\frac53x[n-2]$

**III.** Dùng dạng ba nhánh, không cần tách phân thức lại:

$$\begin{aligned}h[n]=\ &5\delta[n]+3\left(-\tfrac13\right)^{n-1}u[n-1]\\&+\left(\tfrac12\right)^nu[n]+2\left(\tfrac12\right)^{n-1}u[n-1]\end{aligned}$$

Tự kiểm: $h[0]=5+1=6=b_0$.`},

  /* ===== Laplace ===== */
  {id: 'f251-5', t: 'lap', n: 'h(t) của hệ ổn định, xét nhân quả', min: 14, ky: 20251, c: 5, p: 9, q: T`Cho hệ thống LTI liên tục, ổn định có

$$H(s)=\frac{2s^2+s-4}{s^2-s-2}$$

a) Tìm đáp ứng xung của hệ thống. b) Hệ thống có nhân quả không?`,
   a: T`**a)** Chia đa thức: $2s^2+s-4=2(s^2-s-2)+3s$. Mẫu $=(s-2)(s+1)$.

$$H(s)=2+\frac{3s}{(s-2)(s+1)}=2+\frac{A}{s-2}+\frac{B}{s+1}$$

$A=\dfrac{3\cdot2}{2+1}=2$, $B=\dfrac{3\cdot(-1)}{-1-2}=1$.

**Chọn miền hội tụ.** Ổn định thì miền hội tụ chứa trục ảo, mà hai cực là $-1$ và $2$, nên $-1<\text{Re}\{s\}<2$.

- Cực $-1$ nằm bên trái miền hội tụ: $\dfrac{1}{s+1}\to e^{-t}u(t)$
- Cực $2$ nằm bên phải miền hội tụ: $\dfrac{2}{s-2}\to-2e^{2t}u(-t)$

$$\boxed{h(t)=2\delta(t)-2e^{2t}u(-t)+e^{-t}u(t)}$$

**b)** $h(t)\ne0$ khi $t<0$ nên **không nhân quả**.`},
  {id: 'f251-6', t: 'lap', n: 'Laplace của hàm mũ phức nhân cos', min: 6, ky: 20251, c: 6, p: 9, q: T`Cho tín hiệu $x(t)=e^{2jt}\cos(t)\,u(t)$. Tìm biến đổi Laplace. (Đề in là "Tìm $H(s)$".)`,
   a: T`$\cos(t)u(t)\leftrightarrow\dfrac{s}{s^2+1}$ với $\text{Re}\{s\}>0$.

Nhân với $e^{s_0t}$ thì thay $s$ bằng $s-s_0$, ở đây $s_0=2j$:

$$\boxed{X(s)=\frac{s-2j}{(s-2j)^2+1},\qquad\text{Re}\{s\}>0}$$

$s_0$ thuần ảo nên miền hội tụ không dời.`},
  {id: 'f241-1', t: 'lap', n: 'Hàm truyền đạt khi h(t) có hàm mũ phức', min: 6, ky: 20241, c: 1, p: 8, q: T`Cho hệ thống LTI liên tục có $h(t)=e^{-jt}\cos(2t)\,u(t)$. Tìm hàm truyền đạt $H(s)$.`,
   a: T`$\cos(2t)u(t)\leftrightarrow\dfrac{s}{s^2+4}$. Nhân $e^{-jt}$ thì thay $s$ bằng $s+j$:

$$\boxed{H(s)=\frac{s+j}{(s+j)^2+4},\qquad\text{Re}\{s\}>0}$$

**Cách khác:** $h(t)=\frac12\left(e^{jt}+e^{-3jt}\right)u(t)$ nên $H=\frac12\left[\dfrac{1}{s-j}+\dfrac{1}{s+3j}\right]$. Quy đồng ra cùng kết quả.`},
  {id: 'f232-1', t: 'lap', n: 'Laplace ngược, miền hội tụ là dải', min: 10, ky: 20232, c: 1, p: 7, q: T`Cho $H(s)=\dfrac{2s^2-s-1}{(s+1)(s-3)}$, $-1<\text{Re}\{s\}<3$. Tìm đáp ứng xung $h(t)$.`,
   a: T`Mẫu $=s^2-2s-3$. Chia: $2s^2-s-1=2(s^2-2s-3)+3s+5$.

$$H(s)=2+\frac{3s+5}{(s+1)(s-3)}=2-\frac{1/2}{s+1}+\frac{7/2}{s-3}$$

vì $\dfrac{-3+5}{-4}=-\dfrac12$ và $\dfrac{9+5}{4}=\dfrac72$.

$$\boxed{h(t)=2\delta(t)-\tfrac12e^{-t}u(t)-\tfrac72e^{3t}u(-t)}$$`},
  {id: 'f211-3', t: 'lap', n: 'Laplace ngược, dạng thứ hai', min: 9, ky: 20211, c: 3, p: 6, q: T`Cho $H(s)=\dfrac{s^2-s+1}{(s-3)(s+2)}$, $-2<\text{Re}\{s\}<3$. Tìm đáp ứng xung $h(t)$.`,
   a: T`Mẫu $=s^2-s-6$ nên $s^2-s+1=(s^2-s-6)+7$:

$$H(s)=1+\frac{7}{(s-3)(s+2)}=1+\frac{7/5}{s-3}-\frac{7/5}{s+2}$$

$$\boxed{h(t)=\delta(t)-\tfrac75e^{-2t}u(t)-\tfrac75e^{3t}u(-t)}$$`},
  {id: 'f203-2', t: 'lap', n: 'Phương trình vi phân, đáp ứng tần số, h(t)', min: 16, ky: 20203, c: 2, p: 5, q: T`Cho hệ thống LTI liên tục, nhân quả

$$\frac{d^2y(t)}{dt^2}+4\frac{dy(t)}{dt}+3y(t)=4\frac{dx(t)}{dt}$$

a) Tìm $H(s)$. Hệ thống có ổn định không?

b) Tìm đáp ứng biên độ và đáp ứng pha tại tần số $\Omega=2$.

c) Tìm đáp ứng xung $h(t)$.`,
   a: T`**a)** $$H(s)=\frac{4s}{s^2+4s+3}=\frac{4s}{(s+1)(s+3)}$$

Cực $-1$ và $-3$ đều nằm bên trái trục ảo, hệ nhân quả nên **ổn định**.

**b)** Thay $s=2j$:

$$H(j2)=\frac{8j}{-4+8j+3}=\frac{8j}{-1+8j}$$

$$|H|=\frac{8}{\sqrt{1+64}}\approx\boxed{0{,}992}$$

$$\arg H=\frac{\pi}{2}-(\pi-\arctan8)=\arctan8-\frac{\pi}{2}\approx\boxed{-0{,}124\text{ rad}}$$

Bản viết tay trong tệp Giải đề CK THHT 2020-2024 ghi $-1{,}124$ rad, có lẽ do chép nhầm.

**c)** $\dfrac{4s}{(s+1)(s+3)}=\dfrac{-2}{s+1}+\dfrac{6}{s+3}$

$$\boxed{h(t)=\left(6e^{-3t}-2e^{-t}\right)u(t)}$$`},
  {id: 'f202-3', t: 'lap', n: 'Laplace ngược, miền hội tụ bên trái', min: 9, ky: 20202, c: 3, p: 4, q: T`Cho $H(s)=\dfrac{3s^2+s+1}{(s+1)(s-2)}$, $\text{Re}\{s\}<-1$. Tìm đáp ứng xung $h(t)$.`,
   a: T`Mẫu $=s^2-s-2$: $3s^2+s+1=3(s^2-s-2)+4s+7$.

$$H(s)=3+\frac{4s+7}{(s+1)(s-2)}=3-\frac{1}{s+1}+\frac{5}{s-2}$$

Miền hội tụ nằm bên trái cả hai cực, nên cả hai cho $u(-t)$ và đổi dấu:

$$\boxed{h(t)=3\delta(t)+\left(e^{-t}-5e^{2t}\right)u(-t)}$$`},
  {id: 'f192-4', t: 'lap', n: 'Cực phức, hệ nhân quả', min: 16, ky: 20192, c: 4, p: 3, q: T`Cho hệ thống LTI liên tục, nhân quả có $H(s)=\dfrac{2s-1}{15s+6s^2+3s^3}$.

a) Tìm đáp ứng xung của hệ thống. b) Xét tính ổn định của hệ thống.`,
   a: T`**a)** Mẫu $=3s(s^2+2s+5)$, cực $0$ và $-1\pm2j$.

$$H(s)=\frac{A}{s}+\frac{Bs+C}{s^2+2s+5}$$

$A=\dfrac{-1}{15}$. Đồng nhất tử $\frac{2s-1}{3}$: hệ số $s^2$ cho $B=\frac{1}{15}$, hệ số $s$ cho $C=\frac23+\frac{2}{15}=\frac45$.

Đưa về dạng $(s+1)^2+4$:

$$\frac{\frac{1}{15}s+\frac45}{(s+1)^2+4}=\frac{\frac{1}{15}(s+1)+\frac{11}{30}\cdot2}{(s+1)^2+4}$$

$$\boxed{h(t)=\left[-\tfrac{1}{15}+e^{-t}\left(\tfrac{1}{15}\cos2t+\tfrac{11}{30}\sin2t\right)\right]u(t)}$$

Tự kiểm: $h(0^+)=-\frac{1}{15}+\frac{1}{15}=0$, đúng vì $\lim_{s\to\infty}sH(s)=0$.

**b)** Cực $s=0$ nằm trên trục ảo nên **không ổn định**. Thành phần $-\frac{1}{15}u(t)$ không tắt.`},
  {id: 'f172-3', t: 'lap', n: 'Cực kép, miền hội tụ bên trái', min: 15, ky: 20172, c: 3, p: 2, q: T`Cho $H(s)=\dfrac{s^2-s+1}{(s-3)^2(s+2)}$, $\text{Re}\{s\}<-2$.

a) Tìm đáp ứng xung $h(t)$. b) Viết phương trình vi phân mô tả hệ thống.`,
   a: T`**a)** $$H(s)=\frac{A}{s+2}+\frac{B}{s-3}+\frac{C}{(s-3)^2}$$

- $A=\dfrac{4+2+1}{(-5)^2}=\dfrac{7}{25}$
- $C=\dfrac{9-3+1}{5}=\dfrac75$
- So hệ số $s^2$: $A+B=1$ nên $B=\dfrac{18}{25}$

Miền hội tụ nằm bên trái mọi cực. $\dfrac{1}{(s-p)^2}\to-te^{pt}u(-t)$.

$$\boxed{h(t)=-\left(\tfrac{7}{25}e^{-2t}+\tfrac{18}{25}e^{3t}+\tfrac75te^{3t}\right)u(-t)}$$

**b)** $(s-3)^2(s+2)=s^3-4s^2-3s+18$

$$y^{(3)}-4y''-3y'+18y=x''-x'+x$$`},
  {id: 'f162-4', t: 'lap', n: 'Cực phức, chọn miền hội tụ theo điều kiện Fourier', min: 18, ky: 20162, c: 4, p: 1, q: T`Hệ thống LTI liên tục có $H(s)=\dfrac{4s-1}{15s+12s^2+3s^3}$.

a) Tìm và vẽ tất cả các điểm cực và điểm không trên mặt phẳng $s$.

b) Tìm $h(t)$ khi biết tồn tại biến đổi Fourier của hàm $e^{t}h(t)$. (Bản đánh máy ghi $e^{s}\cdot h(t)$, không có nghĩa. Ở đây app hiểu là $e^{t}h(t)$.)`,
   a: T`**a)** Mẫu $=3s(s^2+4s+5)$. Cực $0$ và $-2\pm j$, điểm không $\frac14$.

{{fig:th162p}}

**b)** $FT\{e^{t}h(t)\}=H(s)$ xét trên đường $\text{Re}\{s\}=-1$. Đường này phải nằm trong miền hội tụ, nên $-2<\text{Re}\{s\}<0$.

$$H(s)=\frac{-1/15}{s}+\frac{\frac{1}{15}s+\frac{8}{5}}{(s+2)^2+1}=\frac{-1/15}{s}+\frac{\frac{1}{15}(s+2)+\frac{22}{15}}{(s+2)^2+1}$$

Cực $0$ nằm bên phải miền hội tụ cho $u(-t)$, cặp cực $-2\pm j$ nằm bên trái cho $u(t)$:

$$\boxed{h(t)=\tfrac{1}{15}u(-t)+e^{-2t}\left(\tfrac{1}{15}\cos t+\tfrac{22}{15}\sin t\right)u(t)}$$`},

  /* ===== Lấy mẫu ===== */
  {id: 'f202-5', t: 'samp', n: 'Tần số lấy mẫu tối thiểu của sin(Wt)/πt', min: 6, ky: 20202, c: '5 (đề 20232 câu 6 cùng dạng, thay 60π bằng 30π)', p: 4, q: T`Cho $x(t)=\dfrac{\sin(60\pi t)}{\pi t}$. Lấy mẫu tín hiệu này với tần số $f_s$ ta thu được $x[n]$. Tần số $f_s$ [Hz] tối thiểu là bao nhiêu để từ $x[n]$ khôi phục hoàn toàn được $x(t)$?`,
   a: T`Phổ của $x(t)$ là hình chữ nhật:

$$\frac{\sin(Wt)}{\pi t}\leftrightarrow X(j\Omega)=\begin{cases}1&|\Omega|\le W\\0&|\Omega|>W\end{cases}$$

$W=60\pi$ rad/s, nên $f_{max}=\dfrac{60\pi}{2\pi}=30$ Hz.

$$f_s\ge2f_{max}\Rightarrow\boxed{f_{s,min}=60\text{ Hz}}$$

Với đề 20232: $W=30\pi$, $f_{max}=15$ Hz, $f_{s,min}=30$ Hz.

**Dễ sai:** lấy luôn $60\pi$ làm tần số tính bằng Hz, hoặc quên nhân 2.`},
  {id: 'f11-3', t: 'samp', n: 'Điều biên rồi lấy mẫu 50 Hz', min: 12, s: 'Đề cuối kỳ 2011, câu 3, trong tệp Đề CK THHT sưu tầm, trang 1 và 2', q: T`Hệ AM DSB-SC: $y(t)=x(t)c(t)$, $c(t)=\cos(2\pi f_ct)$, $f_c=15$ Hz. Phổ $X(j\Omega)$ như hình.

{{fig:th11x}}

Vẽ phổ $Y(j\Omega)$. Lấy mẫu $y(t)$ với $f_s=50$ Hz, vẽ phổ của dãy $y[n]$ trong một chu kỳ và cho biết có chồng phổ không.`,
   a: T`$\Omega_c=2\pi\cdot15=30\pi$ rad/s.

$$Y(j\Omega)=\tfrac12X(j(\Omega-30\pi))+\tfrac12X(j(\Omega+30\pi))$$

Hai tam giác cao $\frac12$, từ $20\pi$ đến $40\pi$ và đối xứng.

**Sau lấy mẫu:** $\omega=\Omega T_s=\dfrac{\Omega}{50}$, nên $20\pi\to0{,}4\pi$, $30\pi\to0{,}6\pi$, $40\pi\to0{,}8\pi$.

{{fig:th11am}}

$\Omega_{max}=40\pi$, $\Omega_s=100\pi>80\pi$ nên **không chồng phổ**.

Nếu lấy mẫu theo công thức trong slide thì chiều cao phổ của dãy còn nhân thêm $\frac{1}{T_s}=50$, thành 25. Bài giải viết tay chỉ vẽ dạng phổ và giữ $\frac12$.`},

  /* ===== AM ===== */
  {id: 'f251-3', t: 'am', n: 'Vẽ phổ DSB-SC và chọn tần số lấy mẫu', min: 14, ky: 20251, c: 3, p: 9, q: T`Cho hệ thống điều biên DSB-SC có tín hiệu vào $x(t)=\cos\left(50\pi t-\frac{\pi}{4}\right)$, sóng mang $c(t)=\cos(180\pi t)$.

a) Vẽ trên 2 đồ thị phổ biên độ $|X(j\Omega)|$ và $|Y(j\Omega)|$.

b) Cần lấy mẫu $y(t)$ với tần số $f_s$ tối thiểu là bao nhiêu để khi khôi phục không xảy ra chồng phổ?`,
   a: T`**a)** $$X(j\Omega)=\pi\left[e^{-j\pi/4}\delta(\Omega-50\pi)+e^{j\pi/4}\delta(\Omega+50\pi)\right]$$

Biên độ: hai vạch cao $\pi$ ở $\pm50\pi$.

$y(t)=x(t)c(t)$ nên $Y(j\Omega)=\frac12\left[X(j(\Omega-180\pi))+X(j(\Omega+180\pi))\right]$: bốn vạch cao $\frac{\pi}{2}$ ở $\pm130\pi$ và $\pm230\pi$.

{{fig:th251am}}

**b)** $\Omega_{max}=230\pi$ rad/s, tức $f_{max}=115$ Hz.

$$f_{s,min}=2\cdot115=\boxed{230\text{ Hz}}$$

**Cách kiểm tra:** $\cos a\cos b=\frac12[\cos(a-b)+\cos(a+b)]$ cho ngay hai tần số $180\pi-50\pi$ và $180\pi+50\pi$.`},
  {id: 'f241-6', t: 'am', n: 'Vẽ phổ DSB-SC, biên độ có dấu trừ', min: 10, ky: 20241, c: 6, p: 8, q: T`Cho hệ thống điều biên DSB-SC với $x(t)=-2\cos\left(60\pi t+\frac{\pi}{6}\right)$, $c(t)=\cos(200\pi t)$, $y(t)=x(t)c(t)$. Vẽ phổ biên độ $|X(j\Omega)|$ và $|Y(j\Omega)|$.`,
   a: T`$X$ có hai vạch ở $\pm60\pi$, độ lớn $|-2|\cdot\pi=2\pi$.

$Y$ có bốn vạch ở $\pm(200\pi-60\pi)=\pm140\pi$ và $\pm(200\pi+60\pi)=\pm260\pi$, độ lớn $\frac12\cdot2\pi=\pi$.

{{fig:th241am}}

Nhớ ghi tên trục và chiều cao từng vạch. Dấu trừ trong $-2$ chỉ đổi pha, không làm vạch hướng xuống.`},
  {id: 'f202-8', t: 'am', n: 'Vẽ phổ DSB-SC, sóng mang cho theo Hz', min: 10, ky: 20202, c: 8, p: 4, q: T`Hệ thống điều chế AM DSB-SC với $x(t)=-\cos\left(2\pi\cdot30t+\frac{\pi}{3}\right)$, $f_c=90$ [Hz]. $x(t)$ nhân với $\cos(2\pi f_ct)$ cho ra $y(t)$. Vẽ trên hai đồ thị phổ biên độ $|X(j\Omega)|$ và $|Y(j\Omega)|$.`,
   a: T`Trục hoành là $\Omega$ (rad/s) nên đổi trước: $\Omega_0=60\pi$, $\Omega_c=180\pi$.

- $|X|$: hai vạch cao $\pi$ ở $\pm60\pi$.
- $|Y|$: bốn vạch cao $\frac{\pi}{2}$ ở $\pm120\pi$ và $\pm240\pi$.

{{fig:th202am}}`},
  ];

  STUDY.essay('ET2060E', list.map(({ ky, c, p, ...x }) => ({
    ...x, ...(ky && { s: `Đề cuối kỳ ${ky}, câu ${c}`, g: ['de', p] }),
    a: `${x.a}\n\n*Lời giải do app soạn, số liệu đã tính lại bằng máy.${tay[ky] ? ` Đã đối chiếu với bài viết tay trong tệp Giải đề CK THHT 2020-2024, trang ${tay[ky]}.` : ''}*`,
  })));
}
/* Đề cuối kỳ dạng tự luận, đúng như đề thật. Mỗi câu là một bài trong et2060e-tuluan.js: [mã bài, điểm in trong đề].
   Đề không in điểm thì để trống, app chia đều. Đề trùng dạng nhưng khác số thì ghi q và a thay thế. */
STUDY.papers('ET2060E', [
  { id: 'tl251', name: 'Đề cuối kỳ 20251', min: 70, pg: 9, about: 'Điểm từng câu theo đề.', qs: [['f251-1', 2.5], ['f251-2', 1.5], ['f251-3', 1.5], ['f251-4', 2], ['f251-5', 1.5], ['f251-6', 1]] },
  { id: 'tl241', name: 'Đề cuối kỳ 20241', min: 70, pg: 8, about: 'Đề không ghi giờ và điểm, app lấy 70 phút và chia đều.', qs: [['f241-1'], ['f241-2'], ['f241-3'], ['f241-4'], ['f241-5'], ['f241-6']] },
  { id: 'tl232', name: 'Đề cuối kỳ 20232', min: 70, pg: 7, about: 'Đề không ghi giờ, app lấy 70 phút. Điểm in trong đề cộng lại là 10,5, app quy về 10.', qs: [['f232-1', 1.5], ['f232-2', 1.5], ['f232-3', 2.5], ['f232-4', 1.5], ['f232-5', 2.5], ['f202-5', 1, {
    q: String.raw`Cho tín hiệu liên tục $x(t)=\dfrac{\sin(30\pi t)}{\pi t}$. Lấy mẫu tín hiệu này với tần số $f_s$ ta thu được $x[n]$. Hỏi $f_s$ [Hz] phải có giá trị tối thiểu là bao nhiêu để từ $x[n]$ có thể khôi phục hoàn toàn $x(t)$?`,
    a: String.raw`Phổ của $\dfrac{\sin(Wt)}{\pi t}$ bằng 1 khi $|\Omega|\le W$ và bằng 0 ở ngoài. Ở đây $W=30\pi$ rad/s.

$$f_{max}=\frac{30\pi}{2\pi}=15\ \text{Hz}\;\Rightarrow\;f_{s,min}=2\cdot15=\boxed{30\ \text{Hz}}$$

*Lời giải do app soạn.*` }]] },
  { id: 'tl211', name: 'Đề cuối kỳ 20211', min: 90, pg: 6, about: 'Đề không ghi giờ, app lấy 90 phút. Điểm từng câu theo đề.', qs: [['f211-1', 1.5], ['f211-2', 2], ['f211-3', 1], ['f202-4', 1], ['f211-5', 2.5], ['f211-6', 1], ['f211-7', 1]] },
  { id: 'tl203', name: 'Đề cuối kỳ 20203', min: 70, pg: 5, about: 'Đề không ghi giờ và điểm, app lấy 70 phút và chia đều.', qs: [['f203-1'], ['f203-2'], ['f203-3']] },
  { id: 'tl202', name: 'Đề cuối kỳ 20202', min: 90, pg: 4, about: 'Đề không ghi giờ, app lấy 90 phút. Điểm từng câu theo đề.', qs: [['f202-1', 1], ['f202-2', 1], ['f202-3', 1], ['f202-4', 1], ['f202-5', 1], ['f202-6', 2.5], ['f202-7', 1.5], ['f202-8', 1]] },
  { id: 'tl192', name: 'Đề cuối kỳ 20192', min: 90, pg: 3, about: 'Điểm từng câu theo đề.', qs: [['f192-1', 3], ['f192-2', 2], ['f192-3', 2], ['f192-4', 3]] },
  { id: 'tl172', name: 'Đề cuối kỳ 20172', min: 70, pg: 2, about: 'Điểm in trong đề cộng lại là 7, app quy về 10.', qs: [['f172-1', 1], ['f232-5', 3], ['f172-3', 2], ['f172-4', 1]] },
  { id: 'tl162', name: 'Đề cuối kỳ 20162', min: 90, pg: 1, about: 'Điểm từng câu theo đề.', qs: [['f162-1', 3], ['f162-2', 1], ['f162-3', 4], ['f162-4', 2]] },
]);
