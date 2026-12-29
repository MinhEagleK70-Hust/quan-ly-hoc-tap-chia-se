/* ET2060E Tín hiệu và hệ thống: 13 bài học lý thuyết và công thức phải nhớ, giao diện ở js/lesson.js.
   Soạn từ slide tiếng Việt của TS. Đặng Quang Hiếu. r là chỗ xem lại trong slide [[mã tệp, từ trang, đến trang]].
   "Ví dụ slide" lấy đề từ slide, lời giải do app soạn. "Ví dụ tự soạn" là cả đề lẫn lời giải do app soạn.
   Mỗi bài: hook (câu mở đầu), p các phần {h, m (markdown), f (mã hình trong et2060e-hinh.js), r, x: 1 nếu là phần học thêm}.
   Trong dãy {…}, số gạch chân là mẫu ở n = 0. */
{
  const r = String.raw;

  STUDY.lessons('ET2060E', {
    sig: { hook: 'Tín hiệu chỉ là một hàm của thời gian. Bài này là bảng chữ cái: đọc được, vẽ được, dời và lật được tín hiệu.', p: [
      { h: 'Hai loại tín hiệu', r: [['c1', 2, 4]], m: r`- **Liên tục** $x(t)$: có giá trị ở mọi thời điểm $t$.
- **Rời rạc** $x[n]$: chỉ có giá trị ở $n$ nguyên. Thường có được bằng cách đo $x(t)$ sau mỗi $T_s$ giây: $x[n]=x(nT_s)$.

Dãy rời rạc hay viết dạng liệt kê: $x[n]=\{1;\,0{,}5;\,\underline{-2};\,0;\,3;\,-1\}$. Số gạch chân là mẫu ở $n=0$ (slide đánh dấu bằng mũi tên ↑). Vậy $x[-1]=0{,}5$ và $x[2]=3$.` },
      { h: 'Ba tín hiệu dùng suốt môn học', f: 'lsCoBan', r: [['c1', 20, 23]], m: r`- **Bậc thang** $u(t)$: bằng 0 khi $t<0$, bằng 1 khi $t\ge0$. Như bật công tắc lúc $t=0$. Bản rời rạc là $u[n]$.
- **Xung đơn vị**: $\delta[n]$ bằng 1 tại $n=0$, bằng 0 ở chỗ khác. Bản liên tục $\delta(t)$ cao vô hạn, hẹp vô cùng, có **diện tích bằng 1**.
- **Dốc** $r(t)=t\,u(t)$.

Chúng liên hệ với nhau: $\delta[n]=u[n]-u[n-1]$ và $\delta(t)=\dfrac{d}{dt}u(t)$.

Xung vuông viết bằng hiệu hai bậc thang: $u(t-a)-u(t-b)$ bằng 1 trên $[a;b]$. Gặp dạng này thì vẽ ngay ra hình chữ nhật.` },
      { h: 'Dời, lật, co dãn', f: 'lsTime', r: [['c1', 7, 8]], m: r`| Viết | Hình |
|---|---|
| $x(t-T)$, $T>0$ | Dời **phải** $T$ (trễ) |
| $x(t+T)$, $T>0$ | Dời **trái** $T$ (sớm) |
| $x(-t)$ | Lật quanh trục đứng |
| $x(kt)$, $k>1$ | Co hẹp $k$ lần |

Với $x(at+b)$: **dời theo $b$ trước, rồi mới co và lật theo $a$.**

Cách chắc ăn nhất là dời từng điểm: điểm $t_0$ trên hình gốc sẽ nằm ở $t$ sao cho $at+b=t_0$, tức là $t=\dfrac{t_0-b}{a}$. Làm với vài điểm gãy rồi nối lại.

$x(2t+1)$ khác $x(2(t+1))$, vì $x(2(t+1))=x(2t+2)$.` },
      { h: 'Hai tính chất của xung δ(t)', r: [['c1', 22, 22]], m: r`**Lấy mẫu.** Nhân với $\delta(t-t_0)$ rồi tích phân thì chỉ còn giá trị của hàm tại $t_0$:

$$\int_{-\infty}^{\infty}x(t)\,\delta(t-t_0)\,dt=x(t_0)$$

**Co dãn.** $\delta(at)=\dfrac{1}{|a|}\delta(t)$. Slide in $\frac1a$, thiếu dấu giá trị tuyệt đối.

*Ví dụ tự soạn.* $\delta(4t-8)=\delta(4(t-2))=\frac14\delta(t-2)$. Luôn đặt hệ số của $t$ ra ngoài trước, rồi mới đọc vị trí của xung.` },
      { h: 'Năng lượng và công suất', r: [['c1', 5, 6]], m: r`$$E=\int_{-\infty}^{\infty}|x(t)|^2dt\qquad E=\sum_{n}|x[n]|^2$$

$$P=\lim_{T\to\infty}\frac{1}{2T}\int_{-T}^{T}|x(t)|^2dt$$

- $E$ hữu hạn: tín hiệu **năng lượng**, ví dụ một xung ngắn.
- $P$ hữu hạn và khác 0: tín hiệu **công suất**, ví dụ sóng sin kéo dài mãi.

Đề hay cho tín hiệu phức. Nhớ $|a+jb|^2=a^2+b^2$.

Mẹo: trên một số nguyên chu kỳ, trung bình của $\sin^2$ và $\cos^2$ là $\frac12$. Vậy tích phân của $\sin^2$ bằng nửa độ dài khoảng.` },
      { h: 'Tín hiệu tuần hoàn', r: [['c1', 13, 13], ['c1', 16, 19]], m: r`**Liên tục.** $\cos(\Omega_0t+\varphi)$ luôn tuần hoàn, $T=\dfrac{2\pi}{\Omega_0}$. Tổng nhiều sóng: tần số cơ bản là ước chung lớn nhất của các tần số, rồi $T=2\pi/\Omega_0$.

**Rời rạc.** $\cos(\omega_0n)$ chỉ tuần hoàn khi $\dfrac{\omega_0}{2\pi}$ là **phân số tối giản** $\dfrac mN$. Khi đó chu kỳ là $N$.

*Ví dụ slide.*

- $\cos^2(2\pi t+\frac\pi4)=\frac12+\frac12\cos(4\pi t+\frac\pi2)$, vậy $T=\dfrac{2\pi}{4\pi}=0{,}5$.
- $\sin(2n)$: $\dfrac{2}{2\pi}=\dfrac1\pi$ là số vô tỉ, nên **không** tuần hoàn.` },
      { h: 'Hàm mũ phức và công thức Euler', r: [['c1', 17, 18]], m: r`$$e^{j\theta}=\cos\theta+j\sin\theta$$

$$\cos\theta=\frac{e^{j\theta}+e^{-j\theta}}{2}\qquad\sin\theta=\frac{e^{j\theta}-e^{-j\theta}}{2j}$$

Hai dòng dưới dùng trong gần như mọi bài về phổ. Nhớ thêm $\dfrac1j=-j$.` },
      { h: 'Phần chẵn và phần lẻ', x: 1, r: [['c1', 14, 14]], m: r`Tín hiệu thực nào cũng tách được thành phần chẵn và phần lẻ:

$$x_e(t)=\frac{x(t)+x(-t)}{2}\qquad x_o(t)=\frac{x(t)-x(-t)}{2}$$

Cộng hai vế lại thì ra đúng $x(t)$.` },
    ] },

    sys: { hook: 'Hệ thống là cái hộp: đưa x vào, lấy y ra. Đề hỏi năm tính chất, mỗi tính chất có một phép thử cố định.', p: [
      { h: 'Năm phép thử', r: [['c1', 26, 30]], m: r`| Tính chất | Tự hỏi |
|---|---|
| Không nhớ | $y$ tại $t$ chỉ cần $x$ tại đúng $t$? |
| Nhân quả | $y$ tại $t$ không cần $x$ ở tương lai? |
| Ổn định | $x$ bị chặn thì $y$ luôn bị chặn? |
| Bất biến | Dời đầu vào thì đầu ra chỉ dời theo? |
| Tuyến tính | Đầu ra của tổng bằng tổng các đầu ra? |

Muốn nói **không** thì chỉ cần **một phản ví dụ**. Muốn nói **có** thì phải lập luận với mọi đầu vào.` },
      { h: 'Nhớ và nhân quả: nhìn vào trong ngoặc của x', r: [['c1', 27, 28]], m: r`*Ví dụ slide.* $y[n]=x[n]-x[n-1]+2x[n+2]$

- Có $x[n-1]$ nên **có nhớ**.
- Có $x[n+2]$, là mẫu tương lai, nên **không nhân quả**.

$i(t)=\dfrac1L\displaystyle\int_{-\infty}^{t}v(\tau)\,d\tau$ chỉ cộng từ quá khứ tới hiện tại: có nhớ, nhân quả.

**Bẫy:** $x(-t)$ và $x(2t)$ đều không nhân quả. Thử $t=-1$: $x(-t)$ cần $x(1)$. Thử $t=1$: $x(2t)$ cần $x(2)$. Còn hàm nhân bên ngoài như $\cos t$ hay $t$ thì không liên quan tới nhân quả.` },
      { h: 'Ổn định', r: [['c1', 26, 26]], m: r`Đầu vào bị chặn: $|x|\le M$. Hỏi $|y|$ có bị chặn không.

*Ví dụ slide.* $y[n]=r^nx[n]$ với $|r|>1$. Chọn $x[n]=1$ thì $y[n]=r^n$ lớn vô hạn, vậy **không ổn định**.

Kinh nghiệm: nhân với cos, sin hay hằng số thì vẫn ổn định, vì các hàm đó bị chặn. Nhân với $t$, $n$ hoặc cộng dồn vô hạn thì thường không ổn định.` },
      { h: 'Bất biến theo thời gian: đi hai đường rồi so', f: 'lsBatBien', r: [['c1', 29, 29]], m: r`*Ví dụ slide.* $y[n]=n\,x[n]$

1. **Dời đầu vào trước.** Thay $x[n]$ bằng $x[n-n_0]$, giữ nguyên mọi thứ khác: $n\,x[n-n_0]$.
2. **Dời đầu ra.** Thay **mọi** $n$ bằng $n-n_0$: $(n-n_0)\,x[n-n_0]$.
3. Hai kết quả khác nhau, vậy hệ **không** bất biến.

Mẹo: có $t$ hoặc $n$ đứng ngoài $x$ (như $t\,x(t)$, $x(t)\cos t$), hoặc $t$ trong ngoặc bị nhân hay lật ($x(2t)$, $x(-t)$) thì thường không bất biến.` },
      { h: 'Tuyến tính', r: [['c1', 30, 30]], m: r`Cần đúng cả cộng lẫn nhân hằng số:

$$T\{a_1x_1+a_2x_2\}=a_1T\{x_1\}+a_2T\{x_2\}$$

*Ví dụ slide.*

- $y=t\,x(t)$: $t(a_1x_1+a_2x_2)=a_1tx_1+a_2tx_2$. **Tuyến tính**, dù có $t$.
- $y=x^2(t)$: nhân đầu vào với 2 thì đầu ra nhân 4. **Không tuyến tính**.

Thử nhanh: cho $x=0$. Nếu $y\ne0$ thì chắc chắn không tuyến tính. Ví dụ $y=3x+1$. Nếu $y=0$ thì chưa kết luận được, phải thử tiếp.` },
      { h: 'Làm mẫu trọn một bài', r: [['c1', 26, 30]], m: r`*Ví dụ tự soạn.* Xét $y(t)=x(t-1)\cos t$.

| Tính chất | Kết luận | Lý do |
|---|---|---|
| Không nhớ | Không | Cần $x(t-1)$ ở quá khứ |
| Nhân quả | Có | Không cần $x$ ở tương lai |
| Ổn định | Có | $|y(t)|\le|x(t-1)|$ |
| Tuyến tính | Có | $x$ xuất hiện bậc nhất, không có hằng số cộng |
| Bất biến | Không | Dời vào: $x(t-1-t_0)\cos t$. Dời ra: $x(t-1-t_0)\cos(t-t_0)$ |

Bài thi trình bày đúng như bảng này, mỗi tính chất một dòng lý do.` },
      { h: 'Khả nghịch', x: 1, r: [['c1', 31, 31]], m: r`Biết $y$ mà suy lại được đúng một $x$ thì hệ khả nghịch.

- $y[n]=\displaystyle\sum_{k=-\infty}^{n}x[k]$: khả nghịch, vì $x[n]=y[n]-y[n-1]$.
- $y(t)=x^2(t)$: không khả nghịch, vì $x$ và $-x$ cho cùng một $y$.` },
    ] },

    conv: { hook: 'Biết hệ thống trả lời thế nào với một xung δ[n] là biết nó trả lời mọi đầu vào. Tích chập là phép cộng các câu trả lời đó lại.', p: [
      { h: 'Vì sao có tích chập', r: [['c2', 3, 4]], m: r`Hệ **LTI** là hệ vừa tuyến tính vừa bất biến theo thời gian.

1. Gọi $h[n]$ là đầu ra khi đầu vào là $\delta[n]$. Đó là **đáp ứng xung**.
2. Dãy $x[n]$ nào cũng là tổng các xung: xung cao $x[k]$ đặt ở vị trí $k$.
3. Mỗi xung cho ra một bản $h[n]$, cao gấp $x[k]$, dời tới $k$. Cộng hết lại:

$$y[n]=\sum_{k=-\infty}^{\infty}x[k]\,h[n-k]=x[n]*h[n]$$` },
      { h: 'Làm bằng đồ thị', f: 'lsChap', r: [['c2', 5, 8]], m: r`Muốn tính $y[n]$ tại một giá trị $n$:

1. Lật $h[k]$ thành $h[-k]$.
2. Dời đi $n$ bước ($n>0$ thì sang phải), được $h[n-k]$.
3. Nhân từng cột với $x[k]$ rồi cộng lại.

Kéo thanh để thấy $h$ trượt qua $x$. Chỉ các cột tô đậm mới góp vào tổng.` },
      { h: 'Làm nhanh bằng bảng nhân', r: [['c2', 6, 9]], m: r`Khi hai dãy ngắn thì đặt nhân như nhân số, **không nhớ**. Vẫn ví dụ trong slide: $x=\{1;\underline1;1;1\}$, $h=\{\underline1;0{,}75;0{,}5;0{,}25\}$.

| $n$ | −1 | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|---|
| $x[-1]\cdot h$ | 1 | 0,75 | 0,5 | 0,25 | | | |
| $x[0]\cdot h$ | | 1 | 0,75 | 0,5 | 0,25 | | |
| $x[1]\cdot h$ | | | 1 | 0,75 | 0,5 | 0,25 | |
| $x[2]\cdot h$ | | | | 1 | 0,75 | 0,5 | 0,25 |
| **Cộng** | **1** | **1,75** | **2,25** | **2,5** | **1,5** | **0,75** | **0,25** |

Ba điều để tự kiểm tra:

- Mẫu đầu của $y$ nằm ở **tổng hai vị trí đầu**: $-1+0=-1$.
- Số mẫu: $L_x+L_h-1=4+4-1=7$.
- Tổng các mẫu: $\sum y=\sum x\cdot\sum h=4\cdot2{,}5=10$.` },
      { h: 'Chập với xung δ', r: [['c2', 9, 9], ['c2', 16, 18]], m: r`$$x[n]*\delta[n-n_0]=x[n-n_0]$$

Chập với xung ở đâu thì **chép $x$ tới đó**. Khi $h[n]$ viết bằng vài xung δ thì cứ dời, nhân hệ số rồi cộng.

Dời cũng cộng dồn được: nếu $x[n]*h[n]=y[n]$ thì $x[n-a]*h[n-b]=y[n-a-b]$.

**Ghép hệ thống:** nối tiếp thì $h=h_1*h_2$, song song thì $h=h_1+h_2$. Thứ tự nối tiếp đổi được.` },
      { h: 'Nhìn h[n] biết tính chất', r: [['c2', 19, 22]], m: r`Với hệ LTI thì không cần thử như bài trước, chỉ cần nhìn $h[n]$.

| Tính chất | Điều kiện |
|---|---|
| Không nhớ | $h[n]=C\,\delta[n]$ |
| Nhân quả | $h[n]=0$ với mọi $n<0$ |
| Ổn định | $\sum|h[n]|<\infty$ |

*Ví dụ slide.* $h[n]=a^nu[n]$: tổng $\sum|a|^n=\dfrac{1}{1-|a|}$ khi $|a|<1$, nên ổn định khi $|a|<1$. Còn $|a|\ge1$ thì tổng vô hạn, không ổn định.

$h[n]$ có hữu hạn mẫu thì luôn ổn định.` },
      { h: 'Đáp ứng nhảy', r: [['c2', 23, 23]], m: r`Đầu ra khi đầu vào là $u[n]$:

$$s[n]=\sum_{k=-\infty}^{n}h[k]\qquad h[n]=s[n]-s[n-1]$$

$s[n]$ là **cộng dồn** các mẫu của $h$ từ trái sang. Sau mẫu cuối của $h$ thì $s[n]$ giữ nguyên, bằng tổng tất cả.` },
      { h: 'Phép tương quan', x: 1, r: [['c2', 31, 33]], m: r`$$r_{xy}[n]=\sum_{m}x[m]\,y[m-n]$$

Giống chập nhưng **không lật**. Nó đo xem hai dãy giống nhau cỡ nào khi lệch nhau $n$ bước. Radar dùng nó: lệch bao nhiêu thì giống nhất, đó là thời gian sóng đi và về.` },
    ] },

    convt: { hook: 'Cùng một ý với chập rời rạc, chỉ đổi tổng thành diện tích. Chỗ khó duy nhất là chia khoảng.', p: [
      { h: 'Công thức', r: [['c2', 10, 10]], m: r`$$y(t)=x(t)*h(t)=\int_{-\infty}^{\infty}x(\tau)\,h(t-\tau)\,d\tau$$

Lật $h$, dời tới $t$, nhân với $x$, rồi lấy **diện tích phần chồng lên nhau**. Đổi chỗ $x$ và $h$ được, nên lật hàm nào đơn giản hơn.` },
      { h: 'Bốn bước, làm trên mạch RC', f: 'lsChapT', r: [['c2', 11, 13]], m: r`*Ví dụ slide.* $x(t)=u(t)-u(t-2)$, $h(t)=e^{-t}u(t)$.

1. Vẽ $x(\tau)$ và $h(t-\tau)$.
2. Tìm các mốc mà cách chồng thay đổi: ở đây là $t=0$ và $t=2$.
3. Mỗi khoảng viết một tích phân với cận đúng.
4. Kiểm tra: tại mốc, hai công thức phải bằng nhau.

**Khi $t<0$:** không chồng, $y=0$.

**Khi $0\le t<2$:** chồng từ $0$ tới $t$.

$$y=\int_0^te^{-(t-\tau)}d\tau=1-e^{-t}$$

**Khi $t\ge2$:** chồng từ $0$ tới $2$.

$$y=\int_0^2e^{-(t-\tau)}d\tau=e^{-t}(e^2-1)$$

Tại $t=2$: cả hai đều bằng $1-e^{-2}\approx0{,}86$. Khớp.` },
      { h: 'Hai xung vuông: ra hình thang, khỏi tích phân', f: 'lsThang', r: [['c2', 13, 13]], m: r`Dạng này có trong ba đề cuối kỳ. Xung cao 1, rộng $a$ chập xung cao 1, rộng $b$:

- **Đầu** = tổng hai điểm đầu. **Cuối** = tổng hai điểm cuối.
- **Cao** = $\min(a;b)$, và mỗi cạnh nghiêng cũng rộng $\min(a;b)$.
- $a=b$ thì mặt trên co lại thành một điểm, hình thành **tam giác**.

*Ví dụ tự soạn.* $x=u(t+1)-u(t-2)$ rộng 3, $h=u(t)-u(t-5)$ rộng 5. Đầu $-1+0=-1$, cuối $2+5=7$, cao 3.

$$y(t)=\begin{cases}t+1,&-1\le t<2\\3,&2\le t<4\\7-t,&4\le t<7\\0,&\text{còn lại}\end{cases}$$` },
      { h: 'Chập với δ và với u(t)', r: [['c2', 10, 10], ['c2', 14, 14]], m: r`$$x(t)*\delta(t-t_0)=x(t-t_0)$$

$$x(t)*u(t)=\int_{-\infty}^{t}x(\tau)\,d\tau$$

Chập với $\delta$ là **dời**, chập với $u(t)$ là **cộng dồn diện tích**. Nếu $x$ chỉ khác 0 trên $[a;b]$ thì chập với $u(t)$ có ba khoảng: trước $a$ bằng 0, trong $[a;b]$ tích phân từ $a$ tới $t$, sau $b$ thì giữ nguyên.` },
      { h: 'Xung vuông chập hàm mũ', r: [['c2', 11, 12]], m: r`Dạng $e^{-at}u(t-c)$ chập xung vuông trên $[p;q]$ luôn có ba khoảng, mốc là $p+c$ và $q+c$:

- Trước $p+c$: bằng 0.
- Giữa: cận trên của $\tau$ là $t-c$, cận dưới là $p$.
- Sau $q+c$: cận từ $p$ tới $q$, kết quả tắt dần theo $e^{-at}$.

Lỗi hay gặp: quên điều kiện của $u(t-\tau-c)$. Nó đòi $t-\tau\ge c$, tức là $\tau\le t-c$.` },
      { h: 'Kênh đa đường', x: 1, r: [['c1', 10, 11], ['c2', 14, 14]], m: r`Sóng tới máy thu theo nhiều đường, mỗi đường yếu đi $\alpha_i$ và trễ $\tau_i$:

$$h(t)=\sum_i\alpha_i\,\delta(t-\tau_i)\;\Rightarrow\;y(t)=\sum_i\alpha_i\,x(t-\tau_i)$$` },
    ] },

    real: { hook: 'Phương trình sai phân tính đầu ra từ các mẫu cũ. Sơ đồ khối vẽ lại đúng công thức đó bằng bộ cộng, bộ nhân và ô trễ.', p: [
      { h: 'Phương trình sai phân', r: [['c2', 27, 27], ['c2', 29, 29]], m: r`$$\sum_{k=0}^{N}a_k\,y[n-k]=\sum_{k=0}^{M}b_k\,x[n-k]$$

Hệ số bên $y$ gọi là $a$, bên $x$ gọi là $b$.

Trước khi vẽ sơ đồ phải làm hai việc:

1. **Chia cả hai vế cho $a_0$** để trước $y[n]$ là số 1.
2. Chuyển các $y$ cũ sang vế phải, **đổi dấu**.

*Ví dụ tự soạn.* $2y[n]-y[n-1]-0{,}5y[n-2]=4x[n]+2x[n-1]+6x[n-2]$ thành

$$\begin{aligned}y[n]&=0{,}5y[n-1]+0{,}25y[n-2]\\&\quad+2x[n]+x[n-1]+3x[n-2]\end{aligned}$$` },
      { h: 'Ba loại linh kiện', r: [['c2', 28, 28]], m: r`- **Bộ nhân**: ghi hệ số trên mũi tên.
- **Bộ cộng**: vòng tròn có dấu +.
- **Ô trễ D**: $x[n]$ vào, $x[n-1]$ ra. Trong miền z ô này ghi $z^{-1}$. Với hệ liên tục, slide dùng ô D là đạo hàm.` },
      { h: 'Sơ đồ loại I', f: 'lsSo1', r: [['c2', 29, 29]], m: r`Vẽ thẳng từ phương trình: một dãy trễ cho $x$, một dãy trễ cho $y$. Dễ hiểu nhưng tốn ô trễ: ở đây cần 4 ô.` },
      { h: 'Sơ đồ loại II, dạng đề hay hỏi', f: 'lsSo2', r: [['c2', 30, 30]], m: r`Hai dãy trễ gộp làm một ở giữa. Quy tắc điền số:

- **Nhánh trái (quay về)**: hệ số $a$ **đổi dấu**, tức là $-a_1$, $-a_2$.
- **Nhánh phải (đi ra)**: hệ số $b$ **giữ nguyên**, tức là $b_0$, $b_1$, $b_2$.
- Số ô D bằng bậc lớn nhất. Hệ số nào bằng 0 thì bỏ nhánh đó.` },
      { h: 'Đọc ngược từ sơ đồ', r: [['c2', 30, 30], ['c4', 23, 23]], m: r`Nhìn hình loại II ở trên: nhánh trái ghi $0{,}5$ và $0{,}25$, nhánh phải ghi $2$, $1$, $3$. Đổi dấu nhánh trái để về dạng chuẩn:

$$H(z)=\frac{2+z^{-1}+3z^{-2}}{1-0{,}5z^{-1}-0{,}25z^{-2}}$$

**Tử số lấy nhánh phải, mẫu số lấy 1 trừ nhánh trái.** Từ $H(z)$ viết lại phương trình sai phân bằng cách nhân chéo, xem bài biến đổi z ngược.` },
      { h: 'Giải phương trình vi phân theo kiểu cổ điển', x: 1, r: [['c2', 26, 27]], m: r`Nghiệm = nghiệm thuần nhất + nghiệm riêng, rồi dùng điều kiện đầu.

*Ví dụ slide.* Mạch RC với $R=C=1$: $y+y'=\cos(\omega_0t)$ khi $t>0$, $y(0)=2$.

1. Thuần nhất: $r+1=0$, nên $y_h=ce^{-t}$.
2. Nghiệm riêng dạng cos và sin: $y_p=\dfrac{\cos\omega_0t+\omega_0\sin\omega_0t}{1+\omega_0^2}$.
3. $y(0)=2$ cho $c=2-\dfrac{1}{1+\omega_0^2}$.

Đi thi thì dùng biến đổi z hoặc Laplace sẽ gọn hơn.` },
    ] },

    fs: { hook: 'Mọi tín hiệu tuần hoàn đều là tổng của các sóng sin. Chuỗi Fourier cho biết mỗi sóng to bao nhiêu.', p: [
      { h: 'Ý tưởng', f: 'lsHai', r: [['c3', 5, 6], ['c3', 8, 11]], m: r`Tín hiệu tuần hoàn chu kỳ $T$ chỉ chứa các tần số là **bội** của $\Omega_0=\dfrac{2\pi}{T}$. Mỗi bội là một **hài**. Kéo thanh để thấy càng cộng nhiều hài thì càng giống xung vuông.` },
      { h: 'Công thức', r: [['c3', 8, 9]], m: r`$$x(t)=\sum_{k=-\infty}^{\infty}c_k\,e^{jk\Omega_0t}\qquad c_k=\frac1T\int_Tx(t)\,e^{-jk\Omega_0t}dt$$

- $c_0$ là giá trị trung bình.
- $|c_k|$ là độ lớn, $\arg c_k$ là góc pha của hài bậc $k$.
- Tích phân lấy trên một chu kỳ bất kỳ, chọn đoạn nào dễ tính.` },
      { h: 'Tổng các sin, cos: không cần tích phân', r: [['c3', 10, 10]], m: r`Đổi hết ra hàm mũ bằng công thức Euler, rồi đọc hệ số.

*Ví dụ tự soạn.* $x(t)=1+2\cos(2t)+4\sin(3t)$

1. Tần số 2 và 3 có ước chung lớn nhất là 1, vậy $\Omega_0=1$, $T=2\pi$.
2. $2\cos2t=e^{j2t}+e^{-j2t}$, vậy $c_2=c_{-2}=1$.
3. $4\sin3t=\dfrac{4}{2j}(e^{j3t}-e^{-j3t})$, vậy $c_3=-2j$, $c_{-3}=2j$.
4. $c_0=1$, các $c_k$ khác bằng 0.

Có góc pha thì góc đi vào $c_k$: $A\cos(k\Omega_0t+\varphi)$ cho $c_k=\frac A2e^{j\varphi}$, $c_{-k}=\frac A2e^{-j\varphi}$.` },
      { h: 'Công suất (Parseval)', r: [['c3', 15, 15]], m: r`$$P=\frac1T\int_T|x(t)|^2dt=\sum_k|c_k|^2$$

Với ví dụ trên: $P=1+1+1+4+4=11$. Kiểm tra bằng cách khác: $1^2+\frac{2^2}{2}+\frac{4^2}{2}=11$. Khớp.` },
      { h: 'Xung vuông tuần hoàn và tính chất dời', r: [['c3', 10, 11], ['c3', 13, 14]], m: r`*Ví dụ slide.* Xung cao 1, rộng $T_0$, đặt cân giữa gốc:

$$c_k=\frac{\sin(\pi kT_0/T)}{\pi k},\qquad c_0=\frac{T_0}{T}$$

**Dời thời gian** chỉ đổi pha, không đổi độ lớn: $x(t-t_0)$ có hệ số $e^{-jk\Omega_0t_0}c_k$.

Xung từ $0$ tới $T_0$ là xung trên dời phải $\frac{T_0}{2}$, nên nhân thêm $e^{-j\pi kT_0/T}$.` },
      { h: 'Chuỗi Fourier của dãy rời rạc', r: [['c3', 17, 24]], m: r`Dãy tuần hoàn chu kỳ $N$ chỉ có $N$ hệ số khác nhau, sau đó lặp lại: $c_k=c_{k+N}$.

$$c_k=\frac1N\sum_{n=0}^{N-1}x[n]\,e^{-j\frac{2\pi}{N}kn}$$

Đề hay cho $N=4$, khi đó $e^{-j\frac{\pi}{2}kn}$ chỉ nhận $1;-j;-1;j$.

*Ví dụ tự soạn.* Một chu kỳ là $\{\underline1;2;3;0\}$:

- $c_0=\frac14(1+2+3+0)=1{,}5$
- $c_1=\frac14(1-2j-3+0)=-0{,}5-0{,}5j$
- $c_2=\frac14(1-2+3-0)=0{,}5$
- $c_3=c_1^*=-0{,}5+0{,}5j$

Kiểm tra: $\sum c_k=x[0]$. Ở đây $1{,}5-0{,}5+0{,}5-0{,}5=1$. Khớp.` },
      { h: 'Khi nào khai triển được', x: 1, r: [['c3', 12, 12]], m: r`Điều kiện Dirichlet, xét trong một chu kỳ: tín hiệu bị chặn, có hữu hạn cực đại cực tiểu, hữu hạn điểm gián đoạn. Tín hiệu gặp trong thực tế đều thỏa.` },
    ] },

    ft: { hook: 'Tín hiệu không tuần hoàn coi như có chu kỳ dài vô hạn. Các vạch phổ dính liền thành một đường, đó là biến đổi Fourier.', p: [
      { h: 'Đi và về', r: [['c3', 27, 27], ['c3', 31, 31]], m: r`$$X(j\Omega)=\int_{-\infty}^{\infty}x(t)\,e^{-j\Omega t}dt$$

$$x(t)=\frac{1}{2\pi}\int_{-\infty}^{\infty}X(j\Omega)\,e^{j\Omega t}d\Omega$$

$|X(j\Omega)|$ là **phổ biên độ**, $\arg X(j\Omega)$ là **phổ pha**. Chiều về có $\frac{1}{2\pi}$, rất hay bị quên.` },
      { h: 'Các cặp phải thuộc', r: [['c3', 28, 28], ['c3', 32, 33], ['c3', 42, 42]], m: r`| $x(t)$ | $X(j\Omega)$ |
|---|---|
| $\delta(t)$ | $1$ |
| $e^{-at}u(t)$, $a>0$ | $\dfrac{1}{a+j\Omega}$ |
| Xung vuông cao 1, rộng $T_0$, cân giữa gốc | $\dfrac{2\sin(\Omega T_0/2)}{\Omega}$ |
| $\dfrac{\sin(\Omega_ct)}{\pi t}$ | $1$ khi $|\Omega|\le\Omega_c$, ngoài ra bằng $0$ |
| $1$ | $2\pi\delta(\Omega)$ |
| $e^{j\Omega_0t}$ | $2\pi\delta(\Omega-\Omega_0)$ |
| $\cos(\Omega_0t)$ | $\pi\delta(\Omega-\Omega_0)+\pi\delta(\Omega+\Omega_0)$ |

Để ý hai dòng xung vuông và $\sin/t$: chúng là **ảnh của nhau** qua phép biến đổi.` },
      { h: 'Xung hẹp thì phổ rộng', f: 'lsSinc', r: [['c3', 29, 30], ['c3', 38, 38]], m: r`Muốn thay đổi thật nhanh thì phải dùng tần số cao. Công thức nói đúng điều này: $x(at)\leftrightarrow\dfrac{1}{|a|}X\!\left(j\dfrac\Omega a\right)$. Nén thời gian thì dãn tần số.` },
      { h: 'Tính chất', r: [['c3', 34, 38]], m: r`| Làm gì với $x(t)$ | Phổ thành |
|---|---|
| Dời: $x(t-t_0)$ | $e^{-j\Omega t_0}X(j\Omega)$ |
| Nhân mũ: $e^{j\Omega_0t}x(t)$ | $X(j(\Omega-\Omega_0))$ |
| Nhân cos: $x(t)\cos\Omega_0t$ | $\frac12X(j(\Omega-\Omega_0))+\frac12X(j(\Omega+\Omega_0))$ |
| Chập: $x_1*x_2$ | $X_1(j\Omega)\,X_2(j\Omega)$ |

*Ví dụ tự soạn.* $e^{-3t}\cos(5t)u(t)$: phổ của $e^{-3t}u(t)$ là $\dfrac{1}{3+j\Omega}$, nhân cos thì lấy nửa tổng hai bản dời:

$$X=\frac12\left[\frac{1}{3+j(\Omega-5)}+\frac{1}{3+j(\Omega+5)}\right]=\frac{3+j\Omega}{(3+j\Omega)^2+25}$$` },
      { h: 'Đọc thẳng từ đồ thị phổ', r: [['c3', 31, 31], ['c3', 38, 38]], m: r`Thay $t=0$ vào công thức chiều về thì $e^{j\Omega t}=1$:

$$x(0)=\frac{1}{2\pi}\int_{-\infty}^{\infty}X(j\Omega)\,d\Omega$$

Tức là **diện tích dưới phổ chia $2\pi$**.

Năng lượng dùng Parseval:

$$\int_{-\infty}^{\infty}|x(t)|^2dt=\frac{1}{2\pi}\int_{-\infty}^{\infty}|X(j\Omega)|^2d\Omega$$

*Ví dụ tự soạn.* $X=3$ khi $|\Omega|\le2$, ngoài ra bằng 0. Diện tích $3\cdot4=12$ nên $x(0)=\dfrac{12}{2\pi}=\dfrac6\pi$. Năng lượng $\dfrac{9\cdot4}{2\pi}=\dfrac{18}{\pi}$.

Phổ hình tam giác thì $\int X^2$ trên một đoạn dốc từ 0 lên $A$, rộng $w$, bằng $\dfrac{A^2w}{3}$.` },
      { h: 'Biến đổi ngược của phổ bị cắt', r: [['c3', 31, 31], ['c3', 42, 43]], m: r`Dạng: phổ là sin hoặc cos, chỉ lấy khi $|\Omega|\le\pi$. Có trong đề 20232 và 20241.

1. Đổi sin, cos **của $\Omega$** ra hàm mũ bằng Euler.
2. Gộp với $e^{j\Omega t}$ thành $e^{j\Omega(t+1)}$, $e^{j\Omega(t-1)}$.
3. Dùng một tích phân duy nhất:

$$\frac{1}{2\pi}\int_{-\pi}^{\pi}e^{j\Omega\tau}d\Omega=\frac{\sin(\pi\tau)}{\pi\tau}$$

*Ví dụ slide.* Phổ bằng 1 khi $|\Omega|\le\Omega_c$ cho $h(t)=\dfrac{\sin(\Omega_ct)}{\pi t}$.` },
      { h: 'Đáp ứng tần số và bộ lọc', r: [['c3', 39, 43]], m: r`$H(j\Omega)$ là biến đổi Fourier của $h(t)$, và $Y(j\Omega)=X(j\Omega)H(j\Omega)$. Hệ LTI nào cũng là một bộ lọc: tần số này cho qua, tần số kia chặn bớt.

- **Thông thấp**: giữ tần số thấp. **Thông cao**: giữ tần số cao.
- **Thông dải**: giữ một khoảng. **Chắn dải**: bỏ một khoảng.

Đưa vào $\cos(\Omega_0t)$ (với $h(t)$ thực) thì ra $|H(j\Omega_0)|\cos(\Omega_0t+\arg H(j\Omega_0))$: cùng tần số, chỉ đổi độ lớn và pha.` },
      { h: 'Đối xứng và băng thông', x: 1, r: [['c3', 35, 37], ['c3', 44, 44]], m: r`- $x(t)$ thực thì $X(-j\Omega)=X^*(j\Omega)$: phổ biên độ **chẵn**, phổ pha **lẻ**. Chỉ cần vẽ một nửa.
- **Băng thông 3 dB**: khoảng tần số mà $|H|^2$ còn từ một nửa giá trị lớn nhất trở lên.` },
    ] },

    dtft: { hook: 'Phổ của dãy rời rạc khác phổ liên tục ở một điểm lớn: nó lặp lại sau mỗi 2π. Nhìn một đoạn dài 2π là biết hết.', p: [
      { h: 'Định nghĩa', f: 'lsDtft', r: [['c3', 46, 49]], m: r`$$X(e^{j\omega})=\sum_{n=-\infty}^{\infty}x[n]\,e^{-j\omega n}$$

Đây chỉ là một tổng, thay số vào là ra. Vì $n$ nguyên nên $e^{-j(\omega+2\pi)n}=e^{-j\omega n}$, do đó phổ có **chu kỳ $2\pi$**. $\omega=0$ là tần số thấp nhất, $\omega=\pi$ là cao nhất.` },
      { h: 'Dãy ngắn: thay số thẳng', r: [['c3', 48, 48]], m: r`Mỗi xung $\delta[n-n_0]$ cho một số hạng $e^{-j\omega n_0}$. Đề hay hỏi tại một tần số cụ thể:

| $n$ | −2 | −1 | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|---|
| $e^{-j\pi n/2}$ | −1 | $j$ | 1 | $-j$ | −1 | $j$ |

*Ví dụ tự soạn.* $x=\{1;\underline2;0;3\}$ tại $\omega=\frac\pi2$: $X=1\cdot j+2+0+3\cdot(-1)=-1+j$.

**Biên độ và pha** của $a+jb$: $\sqrt{a^2+b^2}$ và $\arctan\frac ba$. Nếu $a<0$ thì cộng thêm $\pi$ (hoặc trừ $\pi$). Ở đây $|X|=\sqrt2$, pha $=\pi-\frac\pi4=\frac{3\pi}{4}$.

Bấm máy ra $-\frac\pi4$ là sai, vì quên $a<0$.` },
      { h: 'Dãy đối xứng: đưa về giữa', r: [['c3', 48, 48], ['c3', 66, 66]], m: r`Câu "tìm phổ pha" gần như luôn cho dãy đối xứng hoặc phản đối xứng.

1. Tìm tâm $m=\dfrac{n_{\text{đầu}}+n_{\text{cuối}}}{2}$.
2. Đặt $e^{-j\omega m}$ ra ngoài.
3. Ghép từng cặp đầu cuối: cùng dấu ra $2\cos$, trái dấu ra $2j\sin$.

Kết quả với $A(\omega)$ là số **thực**:

| Dãy | $X$ | Pha |
|---|---|---|
| Đối xứng | $e^{-j\omega m}A$ | $-\omega m$, thêm $\pi$ khi $A<0$ |
| Phản đối xứng | $e^{-j\omega m}\,jA$ | $-\omega m+\frac\pi2$ khi $A>0$, $-\omega m-\frac\pi2$ khi $A<0$ |

*Ví dụ slide.* $x[n]=\delta[n-2]-\delta[n]$, tâm $m=1$:

$$X=e^{-j\omega}(e^{-j\omega}-e^{j\omega})=e^{-j\omega}\cdot j\cdot(-2\sin\omega)$$

Vậy $|X|=2|\sin\omega|$. Với $0<\omega<\pi$ thì $A<0$, pha là $-\omega-\frac\pi2$.` },
      { h: 'Tính chất', r: [['c3', 54, 60], ['c3', 70, 70]], m: r`| Làm gì với $x[n]$ | Phổ thành |
|---|---|
| $x[n-n_0]$ | $e^{-j\omega n_0}X(e^{j\omega})$ |
| $e^{j\omega_0n}x[n]$ | $X(e^{j(\omega-\omega_0)})$ |
| $x[n]\cos\omega_0n$ | $\frac12X(e^{j(\omega-\omega_0)})+\frac12X(e^{j(\omega+\omega_0)})$ |
| $x[-n]$ | $X(e^{-j\omega})$ |
| $n\,x[n]$ | $j\dfrac{dX}{d\omega}$ |
| $x_1*x_2$ | $X_1X_2$ |

$x[n]$ thực thì phổ biên độ chẵn, phổ pha lẻ.` },
      { h: 'Tích phân của phổ: đừng tích phân', r: [['c3', 50, 50], ['c3', 67, 67]], m: r`Trên **trọn một chu kỳ** $2\pi$ (từ đâu tới đâu cũng được):

$$\int_{2\pi}X(e^{j\omega})\,d\omega=2\pi\,x[0]$$

$$\int_{2\pi}|X(e^{j\omega})|^2d\omega=2\pi\sum_n|x[n]|^2$$

*Ví dụ tự soạn.* $x=\{1;\underline2;0;3\}$: tích phân thứ nhất bằng $4\pi$, tích phân thứ hai bằng $2\pi(1+4+9)=28\pi$.

Nếu cận **không** đủ $2\pi$, ví dụ từ $-\frac\pi2$ tới $\frac\pi2$, thì phải khai $|X|^2$ thành tổng các cos rồi tích phân từng số hạng.` },
      { h: 'Hàm mũ và phương trình sai phân', r: [['c3', 48, 48], ['c3', 71, 71]], m: r`$$a^nu[n]\leftrightarrow\frac{1}{1-ae^{-j\omega}},\quad|a|<1$$

**Mũ và bậc thang phải lệch giống nhau** thì mới dùng cặp này. *Ví dụ tự soạn:* $(\frac13)^nu[n-1]=\frac13\cdot(\frac13)^{n-1}u[n-1]$, phổ là $\dfrac{\frac13e^{-j\omega}}{1-\frac13e^{-j\omega}}$.

Từ phương trình sai phân, mỗi bước trễ thành một $e^{-j\omega}$:

$$H(e^{j\omega})=\frac{\sum b_ke^{-jk\omega}}{\sum a_ke^{-jk\omega}}$$` },
      { h: 'Bộ lọc thông thấp lý tưởng', x: 1, r: [['c3', 50, 51]], m: r`Cho qua $|\omega|\le\omega_c$, chặn phần còn lại: $h[n]=\dfrac{\sin(\omega_cn)}{\pi n}$, riêng $h[0]=\dfrac{\omega_c}{\pi}$. Vì $h[n]\ne0$ khi $n<0$ nên bộ lọc này không nhân quả, chỉ làm gần đúng được.` },
    ] },

    z: { hook: 'Phổ dùng e mũ jω. Thay nó bằng một số phức z bất kỳ thì được biến đổi z. Đổi lại phải ghi kèm miền hội tụ, vì hai dãy khác nhau có thể ra cùng một công thức.', p: [
      { h: 'Định nghĩa', r: [['c4', 3, 4]], m: r`$$X(z)=\sum_{n=-\infty}^{\infty}x[n]\,z^{-n}$$

**Miền hội tụ** (ROC) là các $z$ làm tổng này hữu hạn. Ghi thiếu ROC là mất điểm.

Đặt $z=e^{j\omega}$, tức là đi trên **đường tròn đơn vị**, thì $X(z)$ thành phổ $X(e^{j\omega})$.` },
      { h: 'Dãy hữu hạn', r: [['c4', 5, 5]], m: r`Mẫu ở $n_0$ góp $x[n_0]\,z^{-n_0}$. Mẫu bên phải ra mũ âm, mẫu bên trái ra mũ dương.

*Ví dụ slide.* $2\delta[n-2]+\delta[n]-3\delta[n+1]\;\to\;2z^{-2}+1-3z$

Miền hội tụ là cả mặt phẳng, chỉ bỏ:

- $z=0$ nếu có mũ **âm** (có mẫu ở $n>0$).
- $z=\infty$ nếu có mũ **dương** (có mẫu ở $n<0$).

Ở đây có cả hai, nên $0<|z|<\infty$.` },
      { h: 'Hai cặp phải nhớ', f: 'lsRoc', r: [['c4', 5, 5]], m: r`$$a^nu[n]\;\leftrightarrow\;\frac{1}{1-az^{-1}},\quad|z|>|a|$$

$$-a^nu[-n-1]\;\leftrightarrow\;\frac{1}{1-az^{-1}},\quad|z|<|a|$$

Công thức y hệt nhau, chỉ khác miền hội tụ. Dãy **bên phải** hội tụ **ngoài** vòng tròn, dãy **bên trái** hội tụ **trong** vòng tròn. Dãy bên trái có dấu trừ ở trước.` },
      { h: 'Dãy bị lệch: sửa cho mũ khớp với u', r: [['c4', 5, 5], ['c4', 10, 10]], m: r`Muốn dùng cặp trên thì số mũ và ruột của $u$ phải khớp. Tách hệ số ra rồi dùng tính chất dời $x[n-n_0]\leftrightarrow z^{-n_0}X(z)$.

*Ví dụ tự soạn, bên phải.* $2^nu[n-2]=4\cdot2^{n-2}u[n-2]$

$$\to\;\frac{4z^{-2}}{1-2z^{-1}},\quad|z|>2$$

*Ví dụ tự soạn, bên trái.* $3^nu[-n-3]$. Ruột $-n-3=-(n+2)-1$, vậy đặt $m=n+2$:

$$3^nu[-n-3]=3^{-2}\cdot3^mu[-m-1]\;\to\;-\frac19\cdot\frac{z^2}{1-3z^{-1}},\quad|z|<3$$

Gặp $a^{-n}$ thì viết lại thành $(1/a)^n$ trước khi làm.` },
      { h: 'Cộng nhiều dãy: lấy phần chung', r: [['c4', 5, 5], ['c4', 8, 8]], m: r`*Ví dụ slide.* $2^nu[n]-(3j)^nu[-n-1]$: phần đầu cần $|z|>2$, phần sau cần $|z|<|3j|=3$. Phần chung là **vành khuyên** $2<|z|<3$:

$$X(z)=\frac{1}{1-2z^{-1}}+\frac{1}{1-3jz^{-1}}$$

*Ví dụ slide.* $(-3)^nu[n]+2^nu[-n-1]$: cần $|z|>3$ và $|z|<2$. Không có $z$ nào thỏa, nên dãy này **không có** biến đổi z.

| Dãy | Miền hội tụ |
|---|---|
| Hữu hạn | Cả mặt phẳng, có thể bỏ $0$ hoặc $\infty$ |
| Bên phải | Ngoài vòng tròn qua cực xa nhất |
| Bên trái | Trong vòng tròn qua cực gần nhất |
| Hai phía | Vành khuyên giữa hai cực |

Trong miền hội tụ không bao giờ có cực.` },
      { h: 'Cực và không', r: [['c4', 6, 7]], m: r`**Điểm không** (○): tử số bằng 0. **Điểm cực** (×): mẫu số bằng 0.

Trước khi tìm phải **đổi hết sang mũ dương** của $z$. *Ví dụ tự soạn:* $\dfrac{1-z^{-1}}{1-0{,}5z^{-1}}=\dfrac{z-1}{z-0{,}5}$: không ở 1, cực ở 0,5. Quên bước này thì dễ sót điểm không hoặc cực ở $z=0$.` },
      { h: 'Vài tính chất nữa', x: 1, r: [['c4', 7, 7], ['c4', 10, 10]], m: r`- Chập thành nhân: $x_1*x_2\leftrightarrow X_1(z)X_2(z)$.
- Nhân mũ: $a^nx[n]\leftrightarrow X(z/a)$.
- Đảo: $x[-n]\leftrightarrow X(1/z)$.
- Nhân $n$: $n\,x[n]\leftrightarrow-z\dfrac{dX}{dz}$.
- Giá trị đầu, dãy nhân quả: $x[0]=\displaystyle\lim_{z\to\infty}X(z)$.

*Ví dụ slide.* $x[n]=a^n$ với $0\le n\le N-1$: $X(z)=\dfrac{1-(a/z)^N}{1-a/z}$. Có $N-1$ điểm không trên đường tròn bán kính $|a|$ và cực bậc $N-1$ ở gốc.` },
    ] },

    zh: { hook: 'Từ phương trình sai phân ra H(z), từ H(z) ra h[n]. Quen đường đi này là làm được phần lớn các bài về hệ rời rạc.', p: [
      { h: 'Hàm truyền đạt', r: [['c4', 19, 21]], m: r`$$H(z)=\frac{Y(z)}{X(z)}=\frac{b_0+b_1z^{-1}+b_2z^{-2}+\dots}{a_0+a_1z^{-1}+a_2z^{-2}+\dots}$$

Từ phương trình sai phân: gom $y$ một bên, $x$ một bên, mỗi bước trễ đổi thành $z^{-1}$. Hệ số $x$ lên tử, hệ số $y$ xuống mẫu, **không đổi dấu**.

*Ví dụ tự soạn.* $y[n]-1{,}5y[n-1]+0{,}5y[n-2]=x[n]$

$$H(z)=\frac{1}{1-1{,}5z^{-1}+0{,}5z^{-2}}$$` },
      { h: 'Tách thành phân thức đơn giản', r: [['c4', 13, 15]], m: r`*Ví dụ slide.* $\dfrac{1}{1-1{,}5z^{-1}+0{,}5z^{-2}}$

1. **Phân tích mẫu**: giải $z^2-1{,}5z+0{,}5=0$ được $z=1$ và $z=0{,}5$, nên mẫu là $(1-z^{-1})(1-0{,}5z^{-1})$.
2. **Đặt** $\dfrac{A}{1-z^{-1}}+\dfrac{B}{1-0{,}5z^{-1}}$.
3. **Tìm $A$**: che thừa số của nó, thay $z^{-1}=1$: $A=\dfrac{1}{1-0{,}5}=2$.
4. **Tìm $B$**: che thừa số của nó, thay $z^{-1}=2$: $B=\dfrac{1}{1-2}=-1$.

Dãy nhân quả thì $x[n]=\left(2-0{,}5^n\right)u[n]$. Kiểm tra $x[0]=1$, đúng bằng $X(z)$ khi $z\to\infty$.

Slide tách theo $\dfrac{1}{z-p}$. App tách theo $z^{-1}$ để tra cặp $a^nu[n]$ được ngay. Hai cách cho cùng kết quả.` },
      { h: 'Tử cùng bậc với mẫu: chia trước', r: [['c4', 14, 14]], m: r`Nếu bậc của $z^{-1}$ ở tử **không nhỏ hơn** ở mẫu thì phải chia ra một hằng số trước. Hằng số đó thành $\delta[n]$.

*Ví dụ tự soạn.*

$$\frac{1+z^{-1}}{1-0{,}5z^{-1}}=-2+\frac{3}{1-0{,}5z^{-1}}\;\to\;h[n]=-2\delta[n]+3\cdot0{,}5^nu[n]$$

Hằng số bằng tỉ số hai hệ số của mũ cao nhất: $\dfrac{1}{-0{,}5}=-2$. Kiểm tra $h[0]=-2+3=1=\dfrac{b_0}{a_0}$. Khớp.` },
      { h: 'Chọn dãy trái hay phải theo miền hội tụ', f: 'lsRoc3', r: [['c4', 8, 8], ['c4', 22, 22]], m: r`*Ví dụ tự soạn.*

$$H(z)=\frac{1}{(1-0{,}5z^{-1})(1-2z^{-1})}=\frac{-\frac13}{1-0{,}5z^{-1}}+\frac{\frac43}{1-2z^{-1}}$$

Xét **từng cực** với miền hội tụ:

- Miền hội tụ nằm **ngoài** cực $a$: dùng $a^nu[n]$.
- Miền hội tụ nằm **trong** cực $a$: dùng $-a^nu[-n-1]$.

| ROC | $h[n]$ |
|---|---|
| $|z|>2$ | $\left(-\frac13\cdot0{,}5^n+\frac43\cdot2^n\right)u[n]$ |
| $0{,}5<|z|<2$ | $-\frac13\cdot0{,}5^nu[n]-\frac43\cdot2^nu[-n-1]$ |
| $|z|<0{,}5$ | $\left(\frac13\cdot0{,}5^n-\frac43\cdot2^n\right)u[-n-1]$ |` },
      { h: 'Nhân quả và ổn định', r: [['c4', 22, 22]], m: r`- **Nhân quả**: miền hội tụ là phần **ngoài** vòng tròn qua cực xa nhất, có chứa $\infty$.
- **Ổn định**: miền hội tụ **chứa đường tròn đơn vị**.
- **Vừa nhân quả vừa ổn định**: mọi cực đều nằm **trong** đường tròn đơn vị, $|z_p|<1$.

Đề cho hệ "nhân quả" thì chỉ cần tính độ lớn từng cực. Cực nằm đúng trên đường tròn, như $z=1$, thì không ổn định.` },
      { h: 'Cực kép', x: 1, r: [['c4', 16, 18]], m: r`Dùng thêm cặp $\dfrac{1}{(1-az^{-1})^2}\leftrightarrow(n+1)a^nu[n]$.

*Ví dụ slide.* $\dfrac{z}{(z-\frac12)^2(z-1)}$, dãy nhân quả. Chia tử và mẫu cho $z^3$:

$$\frac{z^{-2}}{(1-\frac12z^{-1})^2(1-z^{-1})}=\frac{4}{1-z^{-1}}-\frac{4}{(1-\frac12z^{-1})^2}$$

Vậy $x[n]=\left[4-4(n+1)\left(\frac12\right)^n\right]u[n]$. Thử $n=0;1;2$ được $0;0;1$, đúng như tử số $z^{-2}$ báo trước.` },
      { h: 'Chia đa thức lấy vài mẫu đầu', x: 1, r: [['c4', 11, 12]], m: r`Chia tử cho mẫu thành chuỗi $c_0+c_1z^{-1}+c_2z^{-2}+\dots$ thì $x[n]=c_n$.

*Ví dụ slide.* $\dfrac{1+2z^{-1}}{1-2z^{-1}+z^{-2}}=1+4z^{-1}+7z^{-2}+10z^{-3}+\dots$ nên dãy nhân quả là $1;4;7;10;\dots$, tức là $(3n+1)u[n]$. Cách này tốt để kiểm tra lại kết quả tách phân thức.` },
      { h: 'Có điều kiện đầu: biến đổi z một phía', x: 1, r: [['c4', 24, 25]], m: r`Chỉ cộng từ $n=0$. Khác bản hai phía ở chỗ trễ có thêm giá trị cũ:

$$y[n-1]\to z^{-1}Y+y[-1]$$

$$y[n-2]\to z^{-2}Y+z^{-1}y[-1]+y[-2]$$

*Ví dụ slide.* $y[n]-3y[n-1]+2y[n-2]=3^{n-2}u[n]$, $y[-1]=-\frac13$, $y[-2]=-\frac49$. Thay vào, thu gọn được $Y(z)=\dfrac{z^{-1}}{(1-3z^{-1})(1-z^{-1})}$, vậy $y[n]=\frac12(3^n-1)$ khi $n\ge0$.` },
    ] },

    lap: { hook: 'Biến đổi Laplace là bản liên tục của biến đổi z. Đường tròn đơn vị đổi thành trục ảo, "bên trong" đổi thành "bên trái".', p: [
      { h: 'Định nghĩa', r: [['c5', 2, 3]], m: r`$$X(s)=\int_{-\infty}^{\infty}x(t)\,e^{-st}dt,\qquad s=\sigma+j\Omega$$

Đặt $s=j\Omega$, tức là đi trên **trục ảo**, thì được phổ $X(j\Omega)$. Miền hội tụ là một **dải đứng**, chỉ phụ thuộc phần thực của $s$.` },
      { h: 'Các cặp phải nhớ', r: [['c5', 2, 5]], m: r`| $x(t)$ | $X(s)$ | ROC |
|---|---|---|
| $\delta(t)$ | $1$ | Mọi $s$ |
| $e^{at}u(t)$ | $\dfrac{1}{s-a}$ | $\text{Re}\{s\}>\text{Re}\{a\}$ |
| $-e^{at}u(-t)$ | $\dfrac{1}{s-a}$ | $\text{Re}\{s\}<\text{Re}\{a\}$ |
| $\cos(\Omega_0t)u(t)$ | $\dfrac{s}{s^2+\Omega_0^2}$ | $\text{Re}\{s\}>0$ |
| $\sin(\Omega_0t)u(t)$ | $\dfrac{\Omega_0}{s^2+\Omega_0^2}$ | $\text{Re}\{s\}>0$ |

**Nhân với $e^{s_0t}$ thì thay $s$ bằng $s-s_0$.** Dùng được cả khi $s_0$ là số phức.

*Ví dụ tự soạn.* $e^{3jt}\cos(t)u(t)\to\dfrac{s-3j}{(s-3j)^2+1}$. Miền hội tụ vẫn là $\text{Re}\{s\}>0$ vì $3j$ không có phần thực.` },
      { h: 'So với biến đổi z', r: [['c4', 22, 22], ['c5', 10, 10]], m: r`| | Rời rạc, $z$ | Liên tục, $s$ |
|---|---|---|
| Ra phổ khi | $|z|=1$ | $\text{Re}\{s\}=0$ |
| Nhân quả | ROC ngoài cực xa nhất | ROC bên phải cực phải nhất |
| Ổn định | ROC chứa đường tròn đơn vị | ROC chứa trục ảo |
| Nhân quả và ổn định | Mọi cực có $|z_p|<1$ | Mọi cực có $\text{Re}\{s_p\}<0$ |

Cực nằm ngay trên trục ảo, như $s=0$, thì không ổn định.` },
      { h: 'Chọn hàm trái hay phải theo miền hội tụ', f: 'lsRocS', r: [['c5', 6, 7], ['c5', 10, 10]], m: r`*Ví dụ tự soạn.* $H(s)=\dfrac{3}{(s+1)(s-2)}=\dfrac{-1}{s+1}+\dfrac{1}{s-2}$

- Miền hội tụ nằm **bên phải** cực $a$: dùng $e^{at}u(t)$.
- Miền hội tụ nằm **bên trái** cực $a$: dùng $-e^{at}u(-t)$.

| ROC | $h(t)$ |
|---|---|
| $\text{Re}\{s\}>2$ | $(-e^{-t}+e^{2t})u(t)$ |
| $-1<\text{Re}\{s\}<2$ | $-e^{-t}u(t)-e^{2t}u(-t)$ |
| $\text{Re}\{s\}<-1$ | $(e^{-t}-e^{2t})u(-t)$ |

Đề không cho miền hội tụ mà chỉ nói "ổn định" thì chọn dải **chứa trục ảo**. Nói "nhân quả" thì chọn nửa **bên phải** mọi cực.` },
      { h: 'Biến đổi ngược, làm trọn một bài', r: [['c5', 7, 7]], m: r`*Ví dụ slide.* $X(s)=\dfrac{-5s-7}{(s+1)(s-1)(s+2)}$, $-1<\text{Re}\{s\}<1$.

Che từng thừa số rồi thay nghiệm của nó:

- $s=-1$: $\dfrac{5-7}{(-2)(1)}=1$
- $s=1$: $\dfrac{-12}{(2)(3)}=-2$
- $s=-2$: $\dfrac{10-7}{(-1)(-3)}=1$

$X(s)=\dfrac{1}{s+1}-\dfrac{2}{s-1}+\dfrac{1}{s+2}$. Dải hội tụ ở bên phải cực $-1$ và $-2$, bên trái cực $1$:

$$x(t)=(e^{-t}+e^{-2t})u(t)+2e^{t}u(-t)$$

**Tử cùng bậc với mẫu** thì chia trước, phần hằng số thành $\delta(t)$. Dạng này có trong đề 20202, 20211, 20232, 20251.` },
      { h: 'Cực phức: đưa về bình phương', r: [['c5', 4, 4], ['c5', 8, 8]], m: r`Mẫu bậc hai không có nghiệm thực thì đừng tách, viết thành $(s+a)^2+\Omega_0^2$ rồi dùng:

$$\frac{s+a}{(s+a)^2+\Omega_0^2}\to e^{-at}\cos(\Omega_0t)u(t)$$

$$\frac{\Omega_0}{(s+a)^2+\Omega_0^2}\to e^{-at}\sin(\Omega_0t)u(t)$$

*Ví dụ tự soạn, hệ nhân quả.*

$$\frac{s+3}{s^2+2s+5}=\frac{(s+1)+2}{(s+1)^2+2^2}\;\to\;e^{-t}(\cos2t+\sin2t)u(t)$$

Tử số phải viết lại theo $(s+a)$ trước, phần dư mới chia cho $\Omega_0$.` },
      { h: 'Từ phương trình vi phân ra H(s)', r: [['c5', 8, 11]], m: r`Mỗi lần đạo hàm đổi thành một $s$: $\dfrac{d}{dt}x(t)\leftrightarrow sX(s)$. Vế $x$ lên tử, vế $y$ xuống mẫu.

*Ví dụ tự soạn, hệ nhân quả.* $y''+3y'+2y=x'+3x$

$$H(s)=\frac{s+3}{(s+1)(s+2)}=\frac{2}{s+1}-\frac{1}{s+2}$$

$$h(t)=(2e^{-t}-e^{-2t})u(t)$$

Hai cực $-1$, $-2$ đều ở bên trái trục ảo nên ổn định. Biên độ và pha tại tần số $\Omega$: thay $s=j\Omega$ rồi tính như số phức.` },
      { h: 'Có điều kiện đầu: Laplace một phía', x: 1, r: [['c5', 12, 13]], m: r`$$y'\to sY-y(0^-)\qquad y''\to s^2Y-sy(0^-)-y'(0^-)$$

*Ví dụ slide.* $y''+5y'+6y=x'+6x$, $x=u(t)$, $y(0^-)=1$, $y'(0^-)=2$. Thay vào và gom lại:

$$Y(s)=\frac{s^2+8s+6}{s(s+2)(s+3)}=\frac1s+\frac{3}{s+2}-\frac{3}{s+3}$$

Vậy $y(t)=1+3e^{-2t}-3e^{-3t}$ khi $t\ge0$.` },
      { h: 'Hệ nghịch đảo và pha tối thiểu', x: 1, r: [['c5', 9, 10]], m: r`Hệ nghịch đảo có $H_{inv}(s)=\dfrac{1}{H(s)}$: cực và không đổi chỗ cho nhau. Hệ **pha tối thiểu** có cả cực lẫn không nằm bên trái trục ảo, nên cả hệ gốc và hệ nghịch đảo đều nhân quả, ổn định.` },
    ] },

    samp: { hook: 'Đo tín hiệu cách quãng mà vẫn dựng lại được y nguyên, miễn là đo đủ dày. Định lý lấy mẫu nói thế nào là đủ dày.', p: [
      { h: 'Định lý lấy mẫu', r: [['c6', 2, 2], ['c6', 7, 7]], m: r`Tín hiệu có tần số lớn nhất là $B$ (Hz) thì cần lấy mẫu với

$$f_s\ge2B\qquad\text{hay}\qquad\Omega_s\ge2\,\Omega_{max}$$

$f_s=2B$ là **tần số lấy mẫu tối thiểu**. Đổi đơn vị: $f=\dfrac{\Omega}{2\pi}$ và $T_s=\dfrac{1}{f_s}$.` },
      { h: 'Vì sao: lấy mẫu làm phổ lặp lại', f: 'lsMau', r: [['c6', 5, 7]], m: r`Lấy mẫu là nhân $x(t)$ với một dãy xung cách nhau $T_s$. Phổ mới là tổng các bản sao của phổ cũ, cách nhau $\Omega_s$:

$$X_s(j\Omega)=\frac{1}{T_s}\sum_kX(j(\Omega-k\Omega_s))$$

Lấy mẫu thưa thì các bản sao đè lên nhau, gọi là **chồng phổ**. Đã chồng thì không gỡ ra được.` },
      { h: 'Cách làm bài: tìm tần số lớn nhất', r: [['c6', 2, 2], ['c6', 7, 7]], m: r`| Tín hiệu | $\Omega_{max}$ |
|---|---|
| $\cos(\Omega_0t)$, $\sin(\Omega_0t)$ | $\Omega_0$ |
| $\dfrac{\sin(Wt)}{\pi t}$ | $W$ |
| Tổng hai tín hiệu | Số lớn hơn |
| Tích hai tín hiệu | Cộng hai số lại |

Rồi $f_{s,min}=2\cdot\dfrac{\Omega_{max}}{2\pi}=\dfrac{\Omega_{max}}{\pi}$.

*Ví dụ tự soạn.* $x(t)=\cos(100\pi t)+\sin(300\pi t)$: lớn nhất là $300\pi$, vậy $f_s\ge300$ Hz.

*Ví dụ tự soạn.* $\cos(40\pi t)\cos(200\pi t)$: tích nên $\Omega_{max}=240\pi$, $f_s\ge240$ Hz.` },
      { h: 'Dựng lại tín hiệu', r: [['c6', 8, 9]], m: r`Cho tín hiệu đã lấy mẫu qua **bộ lọc thông thấp lý tưởng**, cao $T_s$, cắt ở $\Omega_c=\dfrac{\Omega_s}{2}$. Bộ lọc giữ lại đúng bản sao ở giữa.

Nhìn theo thời gian: mỗi mẫu được thay bằng một hàm $\dfrac{\sin(\Omega_ct)}{\Omega_ct}$ cao đúng bằng mẫu đó, cộng hết lại thì ra $x(t)$.` },
      { h: 'Tần số giả khi lấy mẫu thưa', r: [['c1', 3, 3], ['c1', 18, 19], ['c6', 7, 7]], m: r`Thay $t=nT_s$: $\cos(\Omega_0t)$ thành $\cos(\omega_0n)$ với $\omega_0=\dfrac{\Omega_0}{f_s}$. Tần số rời rạc chỉ phân biệt được trong $[-\pi;\pi]$, vượt quá thì trừ đi $2\pi$.

*Ví dụ tự soạn.* Sóng 70 Hz lấy mẫu ở 100 Hz:

$$\cos(2\pi\cdot0{,}7n)=\cos(1{,}4\pi n)=\cos(0{,}6\pi n)$$

Trông y hệt sóng 30 Hz. Đó là chồng phổ, vì $100<2\cdot70$.` },
      { h: 'Ý chính của phần chứng minh', x: 1, r: [['c6', 3, 4]], m: r`Phổ chỉ nằm trong $[-2\pi B;2\pi B]$. Coi đoạn đó là một chu kỳ rồi khai triển chuỗi Fourier **cho phổ**. Các hệ số tính ra đúng bằng $\dfrac{1}{2B}x\!\left(-\dfrac{n}{2B}\right)$, tức là các mẫu. Vậy biết các mẫu là biết phổ, biết phổ là biết $x(t)$.` },
    ] },

    am: { hook: 'Giọng nói có tần số thấp, không phát xa được. Nhân nó với một sóng cao tần là cách đưa nó lên dải tần cao để truyền đi.', p: [
      { h: 'Điều chế là gì', r: [['c7', 3, 4]], m: r`Ghép tín hiệu tin $x(t)$ vào **sóng mang** $c(t)=\cos(\Omega_ct)$ có tần số cao.

- Đổi biên độ của sóng mang theo $x$: **AM**. Đổi tần số: **FM**. Đổi pha: **PM**.
- Lợi ích: đưa tín hiệu về đúng dải tần được cấp phép, truyền xa hơn, chống nhiễu tốt hơn.` },
      { h: 'DSB-SC: nhân cos là chép phổ ra hai bên', f: 'lsAm', r: [['c7', 5, 6]], m: r`$$y(t)=x(t)\cos(\Omega_ct)$$

$$Y(j\Omega)=\tfrac12\left[X(j(\Omega-\Omega_c))+X(j(\Omega+\Omega_c))\right]$$

Hai bản sao, dời tới $\pm\Omega_c$, mỗi bản cao **một nửa**.` },
      { h: 'Vẽ phổ vạch, dạng đề hay ra', r: [['c3', 33, 33], ['c7', 6, 6]], m: r`Khi $x(t)=A\cos(\Omega_0t+\varphi)$:

1. $|X|$: hai vạch cao $\pi|A|$ ở $\pm\Omega_0$.
2. $|Y|$: bốn vạch cao $\dfrac{\pi|A|}{2}$ ở $\pm\Omega_c\pm\Omega_0$.
3. Góc $\varphi$ và dấu trừ của $A$ **không** hiện trên phổ biên độ.

*Ví dụ tự soạn.* $x=-3\cos(20\pi t+\frac\pi5)$, $c=\cos(100\pi t)$. $|X|$: cao $3\pi$ ở $\pm20\pi$. $|Y|$: cao $1{,}5\pi$ ở $\pm80\pi$ và $\pm120\pi$.

Đề cho sóng mang theo Hz thì đổi trước: $\Omega_c=2\pi f_c$. Hỏi tần số lấy mẫu cho $y(t)$ thì tần số lớn nhất là $\Omega_c+\Omega_0$.` },
      { h: 'Giải điều chế đồng bộ', r: [['c7', 7, 7]], m: r`Bên thu nhân với cos một lần nữa:

$$w(t)=x(t)\cos^2(\Omega_ct)=\tfrac12x(t)+\tfrac12x(t)\cos(2\Omega_ct)$$

Phần sau nằm ở tần số rất cao, qua bộ **lọc thông thấp** thì mất. Còn lại $\frac12x(t)$.` },
      { h: 'Khi hai bên lệch pha', r: [['c7', 8, 9]], m: r`Sóng mang bên phát có pha $\theta_1$, bên thu có pha $\theta_2$. Sau khi lọc, tín hiệu bị nhân thêm $\cos(\theta_2-\theta_1)$.

- Lệch ít: hơi nhỏ đi. Lệch $90°$: **mất hẳn**.
- Độ lệch thay đổi theo thời gian: âm thanh lúc to lúc nhỏ. Cách chữa là dùng vòng khóa pha (PLL) để giữ hai bên khớp nhau.` },
      { h: 'AM có sóng mang', x: 1, r: [['c7', 10, 10]], m: r`$y(t)=[B+x(t)]\cos(\Omega_ct)$, độ sâu điều chế $h=\dfrac{\max|x(t)|}{B}$. Khi $h\le1$ thì đường bao có đúng hình của $x(t)$, máy thu chỉ cần mạch tách đường bao rẻ tiền, không cần đồng bộ pha. Đổi lại tốn công suất cho sóng mang.` },
      { h: 'QAM, PAM và ghép kênh', x: 1, r: [['c7', 11, 13]], m: r`- **QAM**: gửi hai tín hiệu cùng lúc trên cùng dải tần, một cái nhân cos, một cái nhân sóng lệch $90°$. Dùng dải tần hiệu quả gấp đôi.
- **PAM**: mỗi mẫu $x(nT_s)$ thành một xung vuông cao bằng mẫu đó, cần $T_s<\dfrac{1}{2B}$.
- **FDM**: mỗi kênh một dải tần, đi với AM. **TDM**: các kênh thay phiên nhau theo thời gian, đi với PAM.` },
    ] },
  });

  /* Công thức: [mã, tên, công thức, nghĩa ký hiệu, dùng khi nào, 1 nếu là công thức cốt lõi]. Thêm mới thì ghi mã mới, không đổi mã cũ. */
  STUDY.formulas('ET2060E', {
    sig: [
      ['sig1', 'Năng lượng', r`E=\int_{-\infty}^{\infty}|x(t)|^2dt`, r`Dãy rời rạc thì đổi thành $\sum|x[n]|^2$`, 'Đề hỏi năng lượng của tín hiệu.', 1],
      ['sig2', 'Độ lớn số phức', r`|a+jb|^2=a^2+b^2`, r`$a$ phần thực, $b$ phần ảo`, 'Tín hiệu có j ở trong.', 1],
      ['sig3', 'Lấy mẫu bằng δ', r`\int x(t)\,\delta(t-t_0)\,dt=x(t_0)`, r`$t_0$ là chỗ đặt xung`, 'Tích phân có xung δ.', 1],
      ['sig4', 'Co dãn xung δ', r`\delta(at)=\frac{1}{|a|}\delta(t)`, r`Đặt $a$ ra ngoài trước rồi mới đọc vị trí`, 'Trong ngoặc của δ có số nhân với t.', 1],
      ['sig5', 'Chu kỳ rời rạc', r`\frac{\omega_0}{2\pi}=\frac mN`, r`$\frac mN$ tối giản thì chu kỳ là $N$`, 'Xét dãy sin, cos có tuần hoàn không.', 1],
      ['sig6', 'Euler cho cos', r`\cos\theta=\frac{e^{j\theta}+e^{-j\theta}}{2}`, 'Cộng, chia 2', 'Đổi cos ra hàm mũ để tìm phổ.', 1],
      ['sig7', 'Euler cho sin', r`\sin\theta=\frac{e^{j\theta}-e^{-j\theta}}{2j}`, r`Trừ, chia $2j$. Nhớ $\frac1j=-j$`, 'Đổi sin ra hàm mũ để tìm phổ.', 1],
    ],
    sys: [
      ['sys1', 'Tuyến tính', r`\begin{aligned}&T\{a_1x_1+a_2x_2\}\\&=a_1T\{x_1\}+a_2T\{x_2\}\end{aligned}`, 'Thử nhanh: x = 0 mà y khác 0 thì không tuyến tính', 'Xét tính tuyến tính.', 1],
      ['sys2', 'Bất biến theo thời gian', r`T\{x[n-n_0]\}=y[n-n_0]`, r`Vế phải thay mọi $n$ bằng $n-n_0$`, 'Xét tính bất biến.', 1],
      ['sys3', 'Ổn định', r`|x|\le M\;\Rightarrow\;|y|\le K`, r`$M$, $K$ là số hữu hạn`, 'Xét tính ổn định khi chưa biết h.', 1],
    ],
    conv: [
      ['cv1', 'Tích chập rời rạc', r`y[n]=\sum_kx[k]\,h[n-k]`, r`$h[n]$ là đáp ứng xung`, 'Biết đầu vào và đáp ứng xung, tìm đầu ra.', 1],
      ['cv2', 'Độ dài kết quả', r`L_y=L_x+L_h-1`, 'Vị trí đầu bằng tổng hai vị trí đầu', 'Kiểm tra số mẫu sau khi chập.', 1],
      ['cv3', 'Chập với xung', r`x[n]*\delta[n-n_0]=x[n-n_0]`, r`Chép $x$ tới $n_0$`, 'Một trong hai dãy viết bằng δ.', 1],
      ['cv4', 'Ổn định của hệ LTI', r`\sum_n|h[n]|<\infty`, r`Nhân quả thì $h[n]=0$ khi $n<0$`, 'Biết h[n], hỏi ổn định.', 1],
      ['cv5', 'Đáp ứng nhảy', r`s[n]=\sum_{k=-\infty}^{n}h[k]`, r`Ngược lại $h[n]=s[n]-s[n-1]$`, 'Đầu vào là u[n].', 1],
    ],
    convt: [
      ['ct1', 'Tích chập liên tục', r`y(t)=\int_{-\infty}^{\infty}x(\tau)\,h(t-\tau)\,d\tau`, r`Lật, dời tới $t$, nhân, lấy diện tích`, 'Tìm đầu ra của hệ liên tục.', 1],
      ['ct2', 'Chập với xung', r`x(t)*\delta(t-t_0)=x(t-t_0)`, r`Dời $x$ tới $t_0$`, 'h(t) là tổng các xung δ.', 1],
      ['ct3', 'Chập với u(t)', r`x(t)*u(t)=\int_{-\infty}^{t}x(\tau)\,d\tau`, 'Cộng dồn diện tích', 'h(t) hoặc x(t) là u(t).', 1],
      ['ct4', 'Hai xung vuông', r`\text{cao}=\min(a;b)`, 'Hình thang. Đầu bằng tổng hai đầu, cuối bằng tổng hai cuối', 'Cả x và h đều là xung vuông cao 1.', 1],
    ],
    real: [
      ['re1', 'Phương trình sai phân', r`\sum_ka_k\,y[n-k]=\sum_kb_k\,x[n-k]`, r`$a$ là hệ số bên $y$, $b$ là hệ số bên $x$`, 'Viết quan hệ vào ra của hệ rời rạc.', 1],
      ['re2', 'Hệ số trên sơ đồ', r`\text{trái: }-a_k\qquad\text{phải: }b_k`, r`Chia cho $a_0$ trước`, 'Vẽ hoặc đọc sơ đồ loại II.', 1],
    ],
    fs: [
      ['fs1', 'Hệ số chuỗi Fourier', r`c_k=\frac1T\int_Tx(t)\,e^{-jk\Omega_0t}dt`, r`$\Omega_0=\frac{2\pi}{T}$`, 'Tìm phổ của tín hiệu tuần hoàn liên tục.', 1],
      ['fs2', 'Hệ số của một sóng cos', r`c_{\pm k}=\frac A2e^{\pm j\varphi}`, r`Cho $A\cos(k\Omega_0t+\varphi)$`, 'Tín hiệu là tổng các sin và cos.', 1],
      ['fs3', 'Công suất', r`P=\sum_k|c_k|^2`, 'Cộng cả k âm và k dương', 'Biết các hệ số, hỏi công suất.', 1],
      ['fs4', 'Chuỗi Fourier rời rạc', r`c_k=\frac1N\sum_{n=0}^{N-1}x[n]\,e^{-j\frac{2\pi}{N}kn}`, r`$c_{k+N}=c_k$`, 'Dãy rời rạc tuần hoàn chu kỳ N.', 1],
      ['fs5', 'Dời thời gian', r`x(t-t_0)\to e^{-jk\Omega_0t_0}c_k`, 'Độ lớn không đổi, chỉ đổi pha', 'Tín hiệu tuần hoàn bị dời.', 1],
    ],
    ft: [
      ['ft1', 'Biến đổi Fourier', r`X(j\Omega)=\int_{-\infty}^{\infty}x(t)\,e^{-j\Omega t}dt`, r`$\Omega$ (rad/s)`, 'Tìm phổ của tín hiệu liên tục.', 1],
      ['ft2', 'Biến đổi ngược', r`x(t)=\frac{1}{2\pi}\int X(j\Omega)\,e^{j\Omega t}d\Omega`, r`Đừng quên $\frac{1}{2\pi}$. Thay $t=0$ được $x(0)$`, 'Biết phổ, tìm tín hiệu.', 1],
      ['ft3', 'Hàm mũ', r`e^{-at}u(t)\to\frac{1}{a+j\Omega}`, r`$a>0$`, 'Phổ của hàm mũ tắt dần.', 1],
      ['ft4', 'Phổ của cos', r`\begin{aligned}&\cos\Omega_0t\\&\to\pi\delta(\Omega-\Omega_0)+\pi\delta(\Omega+\Omega_0)\end{aligned}`, r`Hai vạch cao $\pi$. Hằng số 1 cho $2\pi\delta(\Omega)$`, 'Vẽ phổ của sóng sin, cos.', 1],
      ['ft5', 'Phổ chữ nhật', r`\frac{\sin(\Omega_ct)}{\pi t}\to1\text{ khi }|\Omega|\le\Omega_c`, 'Ngoài khoảng đó phổ bằng 0', 'Gặp sin chia t.', 1],
      ['ft6', 'Nhân với cos', r`\begin{aligned}&x(t)\cos\Omega_0t\\&\to\frac12X(j(\Omega-\Omega_0))\\&\quad+\frac12X(j(\Omega+\Omega_0))\end{aligned}`, 'Chép phổ ra hai bên, mỗi bản một nửa', 'Tín hiệu bị nhân với cos.', 1],
      ['ft7', 'Parseval', r`\int|x(t)|^2dt=\frac{1}{2\pi}\int|X(j\Omega)|^2d\Omega`, 'Năng lượng tính ở miền nào cũng được', 'Cho đồ thị phổ, hỏi năng lượng.', 1],
      ['ft8', 'Dời thời gian', r`x(t-t_0)\to e^{-j\Omega t_0}X(j\Omega)`, 'Chỉ đổi pha', 'Tín hiệu bị trễ hoặc sớm.', 1],
    ],
    dtft: [
      ['dt1', 'Phổ của dãy', r`X(e^{j\omega})=\sum_nx[n]\,e^{-j\omega n}`, r`Chu kỳ $2\pi$ theo $\omega$`, 'Tìm phổ của dãy rời rạc.', 1],
      ['dt2', 'Hàm mũ rời rạc', r`a^nu[n]\to\frac{1}{1-ae^{-j\omega}}`, r`$|a|<1$`, 'Dãy mũ dài vô hạn bên phải.', 1],
      ['dt3', 'Dãy đối xứng', r`X=e^{-j\omega m}A(\omega)`, r`$m$ là tâm. Phản đối xứng thì thêm $j$`, 'Đề hỏi phổ pha.', 1],
      ['dt4', 'Tích phân phổ', r`\int_{2\pi}X(e^{j\omega})\,d\omega=2\pi\,x[0]`, 'Chỉ đúng khi lấy trọn một chu kỳ', 'Tích phân của X trên một chu kỳ.', 1],
      ['dt5', 'Parseval rời rạc', r`\int_{2\pi}|X(e^{j\omega})|^2d\omega=2\pi\sum_n|x[n]|^2`, 'Chỉ đúng khi lấy trọn một chu kỳ', 'Tích phân của bình phương phổ.', 1],
      ['dt6', 'Trễ', r`x[n-n_0]\to e^{-j\omega n_0}X(e^{j\omega})`, 'Chỉ đổi pha', 'Dãy bị dời đi vài mẫu.', 1],
      ['dt7', 'Nhân với cos', r`\begin{aligned}&x[n]\cos\omega_0n\\&\to\frac12X(e^{j(\omega-\omega_0)})\\&\quad+\frac12X(e^{j(\omega+\omega_0)})\end{aligned}`, 'Giống bản liên tục', 'Dãy bị nhân với cos.', 1],
    ],
    z: [
      ['z1', 'Biến đổi z', r`X(z)=\sum_nx[n]\,z^{-n}`, 'Luôn ghi kèm miền hội tụ', 'Tìm biến đổi z của một dãy.', 1],
      ['z2', 'Dãy bên phải', r`\begin{aligned}&a^nu[n]\to\frac{1}{1-az^{-1}}\\&|z|>|a|\end{aligned}`, 'Hội tụ ngoài vòng tròn', 'Dãy mũ nhân u[n].', 1],
      ['z3', 'Dãy bên trái', r`\begin{aligned}&-a^nu[-n-1]\to\frac{1}{1-az^{-1}}\\&|z|<|a|\end{aligned}`, 'Hội tụ trong vòng tròn, có dấu trừ', 'Dãy mũ nhân u[−n−1].', 1],
      ['z4', 'Dời', r`x[n-n_0]\to z^{-n_0}X(z)`, r`$\delta[n-n_0]\to z^{-n_0}$`, 'Dãy bị lệch, hoặc dãy viết bằng δ.', 1],
    ],
    zh: [
      ['zh1', 'Hàm truyền đạt', r`H(z)=\frac{\sum b_kz^{-k}}{\sum a_kz^{-k}}`, r`$b$ bên $x$ lên tử, $a$ bên $y$ xuống mẫu`, 'Từ phương trình sai phân sang H(z).', 1],
      ['zh2', 'Hệ số tách phân thức', r`A=\left.(1-pz^{-1})H(z)\right|_{z=p}`, r`Che thừa số của $p$ rồi thay $z=p$`, 'Tách H(z) thành các phân thức đơn giản.', 1],
      ['zh3', 'Nhân quả và ổn định', r`|z_p|<1\text{ với mọi cực}`, 'Tổng quát: ổn định khi miền hội tụ chứa đường tròn đơn vị', 'Hỏi hệ rời rạc nhân quả có ổn định không.', 1],
    ],
    lap: [
      ['lp1', 'Hàm bên phải', r`e^{at}u(t)\to\frac{1}{s-a}`, r`$\text{Re}\{s\}>\text{Re}\{a\}$`, 'Laplace của hàm mũ nhân u(t).', 1],
      ['lp2', 'Hàm bên trái', r`-e^{at}u(-t)\to\frac{1}{s-a}`, r`$\text{Re}\{s\}<\text{Re}\{a\}$, có dấu trừ`, 'Miền hội tụ nằm bên trái cực.', 1],
      ['lp3', 'Laplace của cos', r`\cos(\Omega_0t)u(t)\to\frac{s}{s^2+\Omega_0^2}`, r`$\text{Re}\{s\}>0$`, 'Có cos nhân u(t).', 1],
      ['lp4', 'Laplace của sin', r`\sin(\Omega_0t)u(t)\to\frac{\Omega_0}{s^2+\Omega_0^2}`, r`$\text{Re}\{s\}>0$`, 'Có sin nhân u(t), hoặc cực phức.', 1],
      ['lp5', 'Nhân với hàm mũ', r`e^{s_0t}x(t)\to X(s-s_0)`, r`$s_0$ có thể là số phức`, 'Có hàm mũ nhân với tín hiệu đã biết.', 1],
      ['lp6', 'Đạo hàm', r`\frac{d}{dt}x(t)\to sX(s)`, 'Đạo hàm hai lần thì nhân s bình phương', 'Từ phương trình vi phân sang H(s).', 1],
      ['lp7', 'Nhân quả và ổn định', r`\text{Re}\{s_p\}<0\text{ với mọi cực}`, 'Tổng quát: ổn định khi miền hội tụ chứa trục ảo', 'Hỏi hệ liên tục nhân quả có ổn định không.', 1],
    ],
    samp: [
      ['sm1', 'Định lý lấy mẫu', r`f_{s,min}=2f_{max}=\frac{\Omega_{max}}{\pi}`, r`$f$ (Hz), $\Omega$ (rad/s)`, 'Hỏi tần số lấy mẫu tối thiểu.', 1],
      ['sm2', 'Phổ sau lấy mẫu', r`X_s(j\Omega)=\frac{1}{T_s}\sum_kX(j(\Omega-k\Omega_s))`, r`$\Omega_s=\frac{2\pi}{T_s}$`, 'Vẽ phổ của tín hiệu đã lấy mẫu.', 1],
      ['sm3', 'Tần số rời rạc', r`\omega_0=\frac{\Omega_0}{f_s}`, r`Vượt $\pi$ thì trừ $2\pi$`, 'Đổi sóng liên tục sang dãy sau lấy mẫu.', 1],
    ],
    am: [
      ['am1', 'Phổ DSB-SC', r`\begin{aligned}&Y=\frac12X(j(\Omega-\Omega_c))\\&\quad+\frac12X(j(\Omega+\Omega_c))\end{aligned}`, r`$\Omega_c=2\pi f_c$ là tần số sóng mang`, 'Tín hiệu nhân với sóng mang cos.', 1],
      ['am2', 'Vạch phổ khi tin là cos', r`|X|:\pi|A|\qquad|Y|:\frac{\pi|A|}{2}`, r`$|X|$ ở $\pm\Omega_0$, $|Y|$ ở $\pm\Omega_c\pm\Omega_0$`, 'Vẽ phổ biên độ của x và y.', 1],
      ['am3', 'Giải điều chế', r`x\cos^2\Omega_ct=\frac12x+\frac12x\cos2\Omega_ct`, 'Lọc thông thấp bỏ phần sau', 'Bên thu lấy lại tín hiệu.', 1],
      ['am4', 'Lệch pha', r`\hat x(t)=x(t)\cos(\theta_2-\theta_1)`, r`Lệch $90°$ thì mất tín hiệu`, 'Sóng mang hai bên không khớp pha.', 1],
    ],
  });
}
