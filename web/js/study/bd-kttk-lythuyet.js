/* Kỹ thuật thủy khí (BDKTTK): 12 bài học và công thức phải nhớ, giao diện ở js/lesson.js. Soạn theo slide của thầy Hoàng Công Liêm, giữ ký hiệu của slide (ω diện tích mặt cắt, v vận tốc trung bình, u vận tốc tại một điểm).
   r là chỗ xem lại [[mã tệp, từ trang, đến trang]]. Hình nằm trong bd-kttk-hinh.js. Viết số bằng dấu chấm, hàm r tự đổi thành dấu phẩy. */
{
  const r = STUDY.dam.r;
  STUDY.lessons('BDKTTK', {
    tc: { hook: 'Môn này học chất lỏng và chất khí, gọi chung là lưu chất (fluid). Chương 1 toàn định nghĩa, dễ hỏi ở câu lý thuyết.', p: [
      { h: 'Chất lỏng, chất khí, chất lỏng lý tưởng', r: [['c1', 6, 8], ['c1', 15, 16]], m: r`- **Chất lỏng (liquid):** phân tử hút nhau yếu hơn chất rắn nên chảy được, có mặt thoáng, khối lượng riêng gần như không đổi.
- **Chất khí (gas):** phân tử ở xa nhau nên chiếm hết thể tích bình, không có mặt thoáng.
- **Chất lỏng thực (real fluid):** có độ nhớt, sức căng mặt ngoài và nén được.
- **Chất lỏng lý tưởng (ideal fluid):** không nhớt, không nén được. Không có thật, chỉ dùng để tính cho dễ.

Môi trường liên tục (continuum): coi chất lỏng lấp đầy không gian, không có lỗ hổng giữa các phân tử. Nhờ vậy áp suất, vận tốc mới là hàm liên tục của vị trí.` },
      { h: 'Khối lượng riêng, trọng lượng riêng, tỉ trọng', r: [['c1', 25, 26]], m: r`$$\rho=\frac mV\qquad \gamma=\frac GV=\rho g\qquad \delta=\frac{\rho}{\rho_{H_2O}}$$

Nước: $\rho=1000$ kg/m³, $\gamma=9810$ N/m³. Dầu có $\delta=0.85$ thì $\gamma=0.85\cdot9810=8338.5$ N/m³. Slide viết tỉ trọng là SG (specific gravity), tệp bài tập viết $\delta$, là một.` },
      { h: 'Nén và giãn nở', r: [['c1', 17, 19]], m: r`$$\beta_p=-\frac1{V_0}\frac{\Delta V}{\Delta p}\qquad \beta_T=\frac1{V_0}\frac{\Delta V}{\Delta T}\qquad K=\frac1{\beta_p}$$

Dấu trừ vì áp suất tăng thì thể tích giảm. Nước có $K=2.06\cdot10^9$ Pa nên gần như không nén được.` },
      { h: 'Độ nhớt', f: 'tkNhot', r: [['c1', 22, 24]], m: r`Độ nhớt (viscosity) là sức cản bên trong khi các lớp chất lỏng trượt lên nhau. Định luật Newton:

$$\tau=\mu\frac{du}{dy}\qquad F=\tau S=\mu S\frac{du}{dy}\qquad \nu=\frac{\mu}{\rho}$$

Giữa hai tấm rộng, cách nhau $h$ thì $\tau=\mu U/h$. Chất lỏng tuân theo định luật này gọi là chất lỏng Newton.` },
      { h: 'Sức căng mặt ngoài và mao dẫn', f: 'tkDongmao', r: [['c1', 20, 21]], m: r`- **Sức căng mặt ngoài** $\sigma_s$ (N/m): lực kéo trên mỗi mét của mặt thoáng, làm mặt thoáng co lại như màng cao su.
- **Mao dẫn:** chất lỏng dâng lên hoặc tụt xuống trong ống rất nhỏ. Nước dính thủy tinh mạnh hơn dính nhau nên dâng, thủy ngân thì ngược lại.` },
    ] },
    ap: { hook: 'Áp suất chỉ phụ thuộc độ sâu và loại chất lỏng. Nắm một công thức là làm được mọi bài ống đo áp.', p: [
      { h: 'Áp suất và hai tính chất', r: [['c1', 32, 34]], m: r`Áp suất là lực nén vuông góc trên một đơn vị diện tích, $p=P/A$, đơn vị Pa = N/m².

1. Áp suất luôn vuông góc với thành tiếp xúc và hướng vào thành.
2. Áp suất tại một điểm như nhau theo mọi hướng.

1 at = 98.1 kPa (cột nước 10 m), 1 atm = 101.3 kPa (760 mmHg), 1 bar = 100 kPa.` },
      { h: 'Phương trình cơ bản của tĩnh học', r: [['c1', 35, 41]], m: r`Cân bằng một khối nhỏ cho phương trình Euler tĩnh (Euler's equation of static fluid):

$$\vec a-\frac1\rho\,\text{grad}\,p=0\quad\Rightarrow\quad X\,dx+Y\,dy+Z\,dz=\frac1\rho dp$$

Chỉ có trọng lực thì $X=Y=0$, $Z=-g$, tích phân ra:

$$z+\frac p\gamma=\text{const}\qquad p_A=p_0+\gamma h$$

Trong cùng một chất lỏng nối liền nhau, hai điểm **cùng độ cao thì cùng áp suất**.` },
      { h: 'Tuyệt đối, dư, chân không', f: 'tkApsuat', r: [['c1', 42, 43]], m: r`$$p_{gage}=p_{abs}-p_{atm}\qquad p_{vac}=p_{atm}-p_{abs}$$

- Áp suất tuyệt đối (absolute) luôn dương.
- Áp suất dư (gage) âm thì gọi là chân không (vacuum).
- Mặt thoáng hở có $p_{gage}=0$. Bài không nói gì thì cứ tính bằng áp suất dư.` },
      { h: 'Cách làm bài ống đo áp', r: [['c1', 45, 46]], m: r`Đi từ điểm đầu tới điểm cuối dọc theo ống:

1. Viết áp suất ở điểm đầu.
2. **Đi xuống thì cộng** $\gamma h$, **đi lên thì trừ** $\gamma h$, mỗi đoạn dùng đúng $\gamma$ của chất trong đoạn đó.
3. Nhảy ngang qua hai nhánh nếu cùng một chất và cùng độ cao.
4. Tới điểm cuối thì viết bằng áp suất ở đó.

Ví dụ (slide 4 của tệp bài tập): mặt nước có áp suất dư 50 kN/m², sâu 2 m thì đáy chịu $50+9.81\cdot2=69.6$ kN/m².` },
      { h: 'Ý nghĩa của phương trình', r: [['c1', 44, 44]], m: r`- **Thủy lực (hydraulic):** $z$ là cột nước vị trí, $p/\gamma$ là cột nước áp suất. Tổng $H=z+p/\gamma$ như nhau ở mọi điểm.
- **Vật lý (physical):** $z+p/\gamma$ là thế năng của một đơn vị trọng lượng chất lỏng, và nó không đổi.` },
    ] },
    pl: { hook: 'Nước càng sâu ép càng mạnh nên lực không đặt ở giữa tấm. Phải tìm hai thứ: độ lớn và điểm đặt.', p: [
      { h: 'Độ lớn của áp lực', f: 'tkTaam', r: [['c1', 47, 49]], m: r`$$P=p_C\,S=\gamma h_C\,S$$

$h_C$ là độ sâu của trọng tâm C, $S$ là diện tích ướt. Nếu mặt thoáng có áp suất $p_0$ thì $P=(p_0+\gamma h_C)S$.` },
      { h: 'Điểm đặt D', r: [['c1', 50, 53]], m: r`$$y_D=y_C+\frac{I_{xx,C}}{y_C\,S}$$

$y$ đo dọc theo tấm, tính từ mặt thoáng. Tấm đứng thì $y=h$. Mômen quán tính quanh trục nằm ngang qua trọng tâm:

| Hình | $I_{xx,C}$ | Trọng tâm |
|---|---|---|
| Chữ nhật $b\times h$ | $bh^3/12$ | giữa |
| Tam giác đáy $b$ | $bh^3/36$ | cách đáy $h/3$ |
| Tròn đường kính $d$ | $\pi d^4/64$ | tâm |

D luôn sâu hơn C. Công thức chỉ đúng khi $y_C$ tính từ **mặt thoáng có áp suất dư bằng 0**. Có $p_0$ thì đổi $p_0$ thành cột chất lỏng $p_0/\gamma$ rồi cộng vào độ sâu.` },
      { h: 'Biểu đồ áp suất', r: [['c1', 58, 59]], m: r`Biểu đồ áp suất (pressure diagram) vẽ độ lớn của $p$ vuông góc với tấm: ở mặt thoáng bằng 0, ở đáy bằng $\gamma h$. Áp lực bằng **thể tích** của biểu đồ:

$$P=\text{diện tích biểu đồ}\times b=\tfrac12\gamma h^2b$$

Điểm đặt là trọng tâm của biểu đồ, với hình tam giác là $\tfrac23h$ kể từ mặt nước.` },
      { h: 'Bài cửa có bản lề', f: 'tks24D', r: [['c1', 47, 53]], m: r`1. Vẽ sơ đồ lực của cửa: áp lực, phản lực ở bản lề, lực giữ.
2. Tính áp lực và điểm đặt của từng chất lỏng.
3. Lấy mômen quanh bản lề bằng 0, phản lực bản lề biến mất.

Nước hai bên thì tính riêng từng bên rồi mới cộng mômen.` },
    ] },
    cg: { hook: 'Đây là câu 2 của đề cũ, 2,5 điểm. Tách lực thành phần ngang và phần đứng, mỗi phần có cách tính riêng.', p: [
      { h: 'Thành phần ngang', r: [['c1', 54, 55]], m: r`Chiếu mặt cong lên mặt phẳng đứng rồi tính như tấm phẳng:

$$P_x=\gamma h_{Cx}S_x$$

$S_x$ là diện tích hình chiếu, $h_{Cx}$ là độ sâu trọng tâm của hình chiếu. Điểm đặt cũng tìm như tấm phẳng.` },
      { h: 'Thành phần đứng và vật thể áp lực', f: 'tkVtap', r: [['c1', 56, 57]], m: r`$$P_z=\gamma V$$

$V$ là **vật thể áp lực** (pressure volume): phần không gian giữa mặt cong và mặt thoáng, kẻ thẳng đứng.

- Nước nằm **trên** mặt cong: $P_z$ hướng **xuống**.
- Nước nằm **dưới** mặt cong: $P_z$ hướng **lên**.

Mặt thoáng có áp suất $p_0$ thì kẻ lên tới mặt đo áp, cao hơn mặt nước một đoạn $p_0/\gamma$.` },
      { h: 'Hợp lực và điểm đặt', f: 'tkd2D', r: [['c1', 57, 57]], m: r`$$P=\sqrt{P_x^2+P_z^2}\qquad\tan\theta=\frac{P_z}{P_x}$$

Mặt cong là cung tròn thì **hợp lực đi qua tâm O**. Nhờ vậy lấy mômen quanh O bằng 0 là tìm được vị trí của $P_z$:

$$P_x\cdot e_x=P_z\cdot e_z$$

$e_x$ là khoảng cách theo phương đứng từ O tới $P_x$, $e_z$ là khoảng cách ngang từ O tới $P_z$.` },
      { h: 'Các bước cho câu 2 của đề', f: 'tkd2', r: [['c1', 54, 57], ['bt', 20, 20]], m: r`1. Đổi $p_0$ ra cột nước. Đề cho 5 mH₂O nên mặt đo áp cao hơn mặt nước 5 m.
2. $P_x$: tính $h_C$ từ mặt đo áp, nhân diện tích hình chiếu đứng.
3. $P_z$: vẽ vật thể áp lực, chia thành chữ nhật, tam giác, hình quạt.
4. Điểm đặt: $P_x$ theo công thức $y_D$, $P_z$ nhờ mômen quanh O.
5. Vẽ hình, ghi chiều của hai lực.

Diện tích hình quạt góc $\alpha$ (độ) là $\pi R^2\alpha/360$. Cửa 1/6 hình tròn thì $\alpha=60°$.` },
    ] },
    tt: { hook: 'Ba ứng dụng của tĩnh học: máy ép thủy lực, vật nổi, và chất lỏng đứng yên so với bình đang chạy.', p: [
      { h: 'Định luật Pascal', r: [['c1', 63, 64]], m: r`Tăng áp suất ở một chỗ của chất lỏng kín thì mọi chỗ khác tăng đúng bằng ngần ấy. Máy ép thủy lực dùng điều này:

$$\frac{F_1}{S_1}=\frac{F_2}{S_2}\Rightarrow F_2=F_1\left(\frac{d_2}{d_1}\right)^2$$` },
      { h: 'Archimedes và ổn định', r: [['c1', 60, 62]], m: r`Lực đẩy Archimedes (buoyant force) bằng trọng lượng phần chất lỏng bị chiếm chỗ, hướng lên, đặt ở trọng tâm phần chìm B:

$$F_A=\gamma V$$

Vật nổi ổn định khi tâm định khuynh M (metacenter) nằm trên trọng tâm G, tức là $GM>0$. $GM<0$ thì lật.` },
      { h: 'Bình chạy thẳng có gia tốc', f: 'tkTuongdoi', r: [['c1', 65, 67]], m: r`Thêm lực quán tính nên $X=-a$, $Y=0$, $Z=-g$:

$$p=p_0-\rho(ax+gz)\qquad\tan\alpha=-\frac ag$$

Mặt thoáng nghiêng, nước dồn về phía sau. Mép sau dâng lên $\Delta h=\dfrac L2\cdot\dfrac ag$, mép trước tụt đúng bằng thế.` },
      { h: 'Bình quay đều', r: [['c1', 68, 69]], m: r`Lực ly tâm cho $X=\omega^2x$, $Y=\omega^2y$, $Z=-g$:

$$p=p_0-\rho gz+\frac{\rho\omega^2r^2}2\qquad z=\frac{\omega^2r^2}{2g}$$

Mặt thoáng là paraboloit tròn xoay, gốc tọa độ ở điểm thấp nhất trên trục quay. $\omega$ phải tính bằng rad/s.` },
    ] },
    dh: { hook: 'Mô tả chuyển động mà chưa hỏi lực. Thầy đã chữa 7 bài đạo hàm trường vận tốc trên lớp.', p: [
      { h: 'Hai cách mô tả', r: [['c3', 5, 10]], m: r`- **Lagrange:** đi theo từng phần tử chất lỏng.
- **Euler:** đứng yên một chỗ, xem vận tốc tại điểm đó theo thời gian. Hay dùng hơn.

Gia tốc theo Euler gồm phần đổi theo thời gian và phần do đi sang chỗ khác:

$$\vec a=\frac{\partial\vec u}{\partial t}+u_x\frac{\partial\vec u}{\partial x}+u_y\frac{\partial\vec u}{\partial y}+u_z\frac{\partial\vec u}{\partial z}$$` },
      { h: 'Các loại dòng chảy', r: [['c3', 12, 18]], m: r`| Tên | Nghĩa |
|---|---|
| Ổn định (steady) | vận tốc, áp suất không đổi theo thời gian |
| Đều (uniform) | không đổi dọc theo dòng |
| Tầng (laminar), rối (turbulent) | chảy thành lớp, chảy hỗn loạn |
| Nén được (compressible) | khối lượng riêng đổi, đáng kể khi Ma > 0.3 |
| Quay, không quay (rotational, irrotational) | phần tử có hoặc không xoay quanh trục của nó |

Bán kính thủy lực $R=A/\chi$, với $\chi$ là chu vi ướt.` },
      { h: 'Đường dòng và ống dòng', f: 'tkDongnguyento', r: [['c3', 20, 22]], m: r`Đường dòng (streamline) là đường tiếp xúc với vận tốc ở mọi điểm:

$$\frac{dx}{u_x}=\frac{dy}{u_y}=\frac{dz}{u_z}$$

Quỹ đạo (pathline) là đường đi thật của một phần tử. Dòng ổn định thì hai đường trùng nhau.` },
      { h: 'Hàm dòng, thế vận tốc, xoáy', r: [['c3', 23, 30]], m: r`$$u_x=\frac{\partial\psi}{\partial y},\;u_y=-\frac{\partial\psi}{\partial x}\qquad u_x=\frac{\partial\Phi}{\partial x},\;u_y=\frac{\partial\Phi}{\partial y}$$

- $\psi=$ const là một đường dòng. Lưu lượng giữa hai đường dòng là $\psi_B-\psi_A$.
- $\Phi$ chỉ có khi dòng không quay. Đường đẳng thế vuông góc với đường dòng.

Vận tốc góc của phần tử:

$$\Omega_z=\frac12\left(\frac{\partial u_y}{\partial x}-\frac{\partial u_x}{\partial y}\right)$$

Hai thành phần kia đổi chữ theo vòng $x\to y\to z\to x$. Cả ba bằng 0 thì dòng không quay.` },
      { h: 'Phương trình liên tục', r: [['c3', 31, 35]], m: r`Khối lượng không tự sinh ra hay mất đi. Dạng tổng quát, và khi không nén được:

$$\frac1\rho\frac{d\rho}{dt}+\text{div}\,\vec u=0\qquad\frac{\partial u_x}{\partial x}+\frac{\partial u_y}{\partial y}+\frac{\partial u_z}{\partial z}=0$$

Trong ống:

$$Q=v_1\omega_1=v_2\omega_2$$

Ống nhỏ đi hai lần thì vận tốc tăng **bốn** lần, vì diện tích tỉ lệ với $d^2$.` },
    ] },
    be: { hook: 'Phương trình Bernoulli là bảo toàn năng lượng cho dòng chảy. Đề cũ hỏi 1 điểm về hai đường HGL và EGL.', p: [
      { h: 'Từ Navier–Stokes tới Bernoulli', r: [['c4', 4, 17]], m: r`Phương trình chuyển động của chất lỏng thực, không nén được (Navier–Stokes):

$$\frac{d\vec u}{dt}=\vec F-\frac1\rho\,\text{grad}\,p+\nu\Delta\vec u$$

Chất lỏng lý tưởng thì $\nu=0$, mất số hạng cuối, còn lại phương trình Euler. Tích phân dọc theo dòng nguyên tố, ổn định, chỉ có trọng lực:

$$z_1+\frac{p_1}\gamma+\frac{u_1^2}{2g}=z_2+\frac{p_2}\gamma+\frac{u_2^2}{2g}$$` },
      { h: 'Đường năng EGL và đường đo áp HGL', f: 'tkHGL', r: [['c4', 18, 18], ['c4', 23, 23]], m: r`| Số hạng | Tên | Năng lượng của 1 N chất lỏng |
|---|---|---|
| $z$ | cột nước vị trí | thế năng vị trí |
| $p/\gamma$ | cột nước áp suất | thế năng áp suất |
| $u^2/2g$ | cột nước vận tốc | động năng |

- **HGL** (hydraulic grade line): nối các điểm $z+p/\gamma$.
- **EGL** (energy grade line): nối các điểm $z+p/\gamma+u^2/2g$, cao hơn HGL đúng $u^2/2g$.

Dòng lý tưởng thì EGL nằm ngang. Dòng thực thì EGL dốc xuống, độ dốc $J=h_w/L$.` },
      { h: 'Bernoulli cho toàn dòng chất lỏng thực', r: [['c4', 21, 27]], m: r`$$z_1+\frac{p_1}\gamma+\frac{\alpha_1v_1^2}{2g}=z_2+\frac{p_2}\gamma+\frac{\alpha_2v_2^2}{2g}+h_{w1-2}$$

$\alpha$ là hệ số hiệu chỉnh động năng: chảy tầng $\alpha=2$, chảy rối $\alpha\approx1$. $h_w$ là tổn thất từ 1 tới 2, luôn cộng ở phía **sau**.

Cách dùng:

1. Chọn hai mặt cắt, một chỗ biết hết số liệu, một chỗ có ẩn.
2. Chọn mặt chuẩn $z=0$ cho tiện.
3. Hai vế cùng dùng áp suất dư hoặc cùng dùng áp suất tuyệt đối.
4. Mặt bể lớn thì $v\approx0$. Tia ra ngoài trời thì $p_{gage}=0$.` },
      { h: 'Lỗ nhỏ, Venturi, Pitot', f: 'tkVenturi', r: [['c4', 28, 36]], m: r`- **Lỗ nhỏ** ở độ sâu $h$: $v=\sqrt{2gh}$.
- **Ống Venturi** đo lưu lượng nhờ chỗ hẹp:

$$\frac{v_2^2-v_1^2}{2g}=\frac{p_1-p_2}\gamma=h$$

- **Ống Pitot** đo vận tốc: $v=\sqrt{2gh}$, $h$ là chênh giữa hai cột nước.

Đo bằng ống chữ U thủy ngân thì $h=\dfrac{\gamma_{Hg}-\gamma}{\gamma}\Delta h$, với nước là $12.6\,\Delta h$.` },
      { h: 'Khi có bơm', r: [['c4', 31, 32], ['bt', 37, 38]], m: r`Bơm thêm năng lượng $H_b$ cho mỗi newton chất lỏng, nên cộng vào vế **trước**:

$$E_1+H_b=E_2+h_w\qquad N=\frac{\gamma QH_b}\eta$$

Bơm hút đặt cao hơn mặt nước $h_s$, chân không ở miệng hút là $p_{ck}$:

$$h_s=\frac{p_{ck}}\gamma-\frac{v_2^2}{2g}-h_{w1-2}$$` },
    ] },
    eu: { hook: 'Đề cũ cho 3,5 điểm ở đây: 1 điểm phát biểu hai định lý và 2,5 điểm bài tia nước đẩy xe.', p: [
      { h: 'Định lý Euler 1: phương trình động lượng', f: 'tkEuler1', r: [['c4', 38, 39]], m: r`Tốc độ thay đổi động lượng của khối chất lỏng bằng tổng ngoại lực tác dụng lên nó:

$$\sum\vec F_i=\frac{d(m\vec u)}{dt}=\rho Q(\vec u_2-\vec u_1)$$

Viết lại thành cân bằng lực: $\vec F_S+\vec F_B+\rho Q\vec u_1-\rho Q\vec u_2=0$. $F_S$ là lực mặt (áp lực, lực của thành), $F_B$ là lực khối (trọng lực).` },
      { h: 'Định lý Euler 2: phương trình mômen động lượng', r: [['c4', 40, 41]], m: r`Tốc độ thay đổi mômen động lượng bằng tổng mômen ngoại lực:

$$M_0=\rho Q(u_2r_2\cos\alpha_2-u_1r_1\cos\alpha_1)$$

Dùng cho bánh công tác của bơm, tuabin. Mômen nước tác dụng lên trục tuabin là $M_0'=-M_0$, công suất $N=\eta M_0'\Omega$.` },
      { h: 'Các bước cho bài tia nước', f: 'tkd3D', r: [['c4', 38, 39], ['bt', 29, 33]], m: r`1. Khoanh **khối nước** giữa mặt cắt vào và ra.
2. Chọn trục $x$, $y$. Vẽ $\rho Q\vec v_1$ theo chiều vào, $\rho Q\vec v_2$ **đổi chiều**, và lực $R$ của vật lên nước.
3. Chiếu lên từng trục ra $R_x$, $R_y$.
4. Lực nước đẩy vật thì **ngược chiều** $R$.

Tia chảy tự do trong không khí thì áp suất dư bằng 0 ở cả hai đầu, và $v_1=v_2$ nếu bỏ qua ma sát, trọng lượng nước.` },
      { h: 'Ba kết quả hay gặp', f: 'tkv2', r: [['bt', 29, 33]], m: r`Tia có tiết diện $\omega$, vận tốc $v$, đập vào vật đứng yên:

| Vật | Lực theo phương tia |
|---|---|
| Tấm phẳng vuông góc | $\rho\omega v^2$ |
| Vật chẻ tia đều hai bên góc $\alpha$ | $\rho\omega v^2(1-\cos\alpha)$ |
| Máng quay ngược tia 180° | $2\rho\omega v^2$ |

Vật cũng chạy thì thay $v$ bằng **vận tốc tương đối** của tia so với vật.` },
    ] },
    ms: { hook: 'Nước chảy trong ống luôn mất năng lượng. Đề cũ hỏi 1 điểm: vì sao mất và hai công thức tổn thất.', p: [
      { h: 'Chảy tầng, chảy rối, số Reynolds', f: 'tkTangroi', r: [['c5', 4, 6]], m: r`$$Re=\frac{\text{lực quán tính}}{\text{lực nhớt}}=\frac{vd}\nu$$

- $Re<2320$: chảy tầng, các lớp trượt êm lên nhau.
- $Re>2320$: chảy rối, vận tốc dao động hỗn loạn.
- $Re=2320$ là số Reynolds tới hạn (critical).` },
      { h: 'Tổn thất dọc đường và tổn thất cục bộ', r: [['c5', 7, 14]], m: r`**Nguyên nhân:** độ nhớt của chất lỏng, thay đổi đột ngột tiết diện hay hướng dòng, và trạng thái chảy.

$$h_w=\sum h_d+\sum h_c$$

- **Dọc đường (major loss):** ma sát trên suốt chiều dài ống, công thức Darcy–Weisbach.
- **Cục bộ (minor loss):** van, cút, chỗ mở rộng hay thu hẹp, công thức Weisbach.

$$h_d=\lambda\frac ld\frac{v^2}{2g}\qquad h_c=\zeta\frac{v^2}{2g}$$

Chảy tầng $h_d\sim v$, chảy rối $h_d\sim v^2$. $\lambda$ phụ thuộc $Re$ và độ nhám, tra đồ thị Nikuradse hoặc Moody.` },
      { h: 'Chảy tầng trong ống tròn', r: [['c5', 19, 26]], m: r`Vận tốc phân bố theo hình parabol:

$$u=\frac{\Delta p}{4\mu l}(r_0^2-r^2)\qquad v=\frac{u_{max}}2$$

Định luật Hagen–Poiseuille:

$$Q=\frac{\pi r_0^4\Delta p}{8\mu l}=\frac{\pi d^4\Delta p}{128\mu l}\qquad\lambda=\frac{64}{Re}$$

Ống to gấp đôi thì lưu lượng tăng 16 lần. Tính xong phải **thử lại** $Re<2320$.` },
      { h: 'Chảy rối trong ống', r: [['c5', 15, 18]], m: r`Vận tốc tức thời gồm phần trung bình và phần dao động: $u=\bar u+u'$. Ứng suất gồm phần nhớt và phần rối:

$$\tau=\tau_l+\tau_t=(\mu+\varepsilon)\frac{d\bar u}{dy}\qquad\varepsilon=\rho l^2\frac{d\bar u}{dy}$$

$l=ky$ là chiều dài xáo trộn Prandtl. Phân bố vận tốc theo hàm logarit nên phẳng hơn chảy tầng: $v=0.825\,\bar u_{max}$.

*Slide 17 chương 5 in $k=0.04$. Các sách ghi hằng số này là $0.4$, nên hỏi lại thầy trước khi chép.*` },
      { h: 'Khe hẹp và bôi trơn', r: [['c5', 27, 36]], m: r`Khe phẳng cao $h$, rộng $b$, hai tấm đứng yên:

$$Q=-\frac{bh^3}{12\mu}\frac{dp}{dx}\qquad v=\frac23u_{max}$$

Tấm trên chạy với vận tốc $u_1$ thì cộng thêm dòng kéo (Couette): $u=\dfrac{u_1}hy-\dfrac1{2\mu}\dfrac{dp}{dx}y(h-y)$.

Khe hình nêm tạo ra lực nâng. Trục quay trong ổ nhờ lớp dầu này mà không chạm kim loại vào nhau.` },
    ] },
    kn: { hook: 'Khí chảy nhanh thì khối lượng riêng thay đổi, nên thêm phương trình trạng thái và số Mach.', p: [
      { h: 'Trạng thái và số Mach', f: 'tkMach', r: [['c6', 3, 4], ['c6', 10, 11]], m: r`$$\frac p\gamma=RT\qquad p=C\gamma^k\;(k=1.4)$$

Slide dùng $\gamma$ trong phương trình trạng thái nên $R=29.27$ m/K với không khí. Vận tốc âm thanh và số Mach:

$$a=\sqrt{kgRT}\qquad M=\frac va$$

Ở 15 °C: $a=\sqrt{1.4\cdot9.81\cdot29.27\cdot288}\approx340$ m/s (slide ghi 341). $M<1$ dưới âm, $M=1$ bằng âm, $M>1$ trên âm.` },
      { h: 'Liên tục và Bernoulli cho khí', r: [['c6', 5, 9]], m: r`$$\rho v\omega=\text{const}\Rightarrow\frac{d\rho}\rho+\frac{dv}v+\frac{d\omega}\omega=0$$

Đoạn nhiệt:

$$z+\frac k{k-1}\frac p\gamma+\frac{u^2}{2g}=\text{const}$$

Viết theo entanpi: $\dfrac iA+\dfrac{u^2}{2g}=$ const, nghĩa là tổng entanpi và động năng không đổi.` },
      { h: 'Điểm dừng và điểm tới hạn', r: [['c6', 13, 15]], m: r`Điểm dừng (stagnation) là nơi $u=0$:

$$\frac{T_0}T=1+\frac{k-1}2M^2\qquad\frac{p_0}p=\left(\frac{T_0}T\right)^{\frac k{k-1}}$$

Điểm tới hạn (critical) là nơi $M=1$. Với $k=1.4$: $T^*=0.833T_0$, $p^*=0.528p_0$, $\rho^*=0.634\rho_0$.` },
      { h: 'Khí chảy trong ống thay đổi tiết diện', f: 'tkLaval', r: [['c6', 16, 21]], m: r`$$(M^2-1)\frac{dv}v=\frac{d\omega}\omega$$

Muốn tăng tốc ($dv>0$):

- $M<1$: ống phải **thu hẹp**.
- $M=1$: tiết diện không đổi, chỗ hẹp nhất.
- $M>1$: ống phải **mở rộng**.

Các cách khác cũng tương tự: dưới âm thì cấp thêm khí, cấp nhiệt; trên âm thì hút khí ra, làm lạnh.` },
    ] },
    do: { hook: 'Ghép công thức tổn thất với Bernoulli để tính cả hệ ống. Có hai quy tắc giống mạch điện.', p: [
      { h: 'Ống đơn', r: [['c6', 24, 28]], m: r`Hai bể hở nối nhau thì độ chênh mặt nước bằng tổn thất:

$$H=h_w=\left(\lambda\frac ld+\sum\zeta\right)\frac{v^2}{2g}=\left(\lambda\frac ld+\sum\zeta\right)\frac{8Q^2}{\pi^2d^4g}$$

- **Ống dài:** tổn thất cục bộ dưới 10%, bỏ qua được.
- **Ống ngắn:** phải tính cả hai loại.

Chưa biết $\lambda$ thì đoán một giá trị, tính $Q\to v\to Re$, tra lại $\lambda$, lặp tới khi không đổi.` },
      { h: 'Nối tiếp và song song', f: 'tkNoi', r: [['c6', 29, 30]], m: r`Viết mỗi ống thành $H_i=S_iQ_i^2$.

| | Lưu lượng | Tổn thất |
|---|---|---|
| Nối tiếp (series) | $Q=Q_1=Q_2$ | $H=H_1+H_2$ |
| Song song (parallel) | $Q=Q_1+Q_2$ | $H=H_1=H_2$ |

Song song thì $S_1Q_1^2=S_2Q_2^2$, ống to và ngắn chở nhiều nước hơn.` },
      { h: 'Ống có rút nước dọc đường, phương pháp K', r: [['c6', 31, 37]], m: r`Rút đều $Q_{ff}=ql$ trên chiều dài $l$, còn lại $Q_r$ ở cuối:

$$H=\frac l{K^2}(Q_r+0.55Q_{ff})^2$$

$K=\omega C\sqrt R$ là đặc trưng lưu lượng của ống, $Q=K\sqrt J$, nên ống dài có $H=\dfrac{Q^2}{K^2}l$. Dùng khi chảy rối, $v>1.2$ m/s.` },
      { h: 'Va đập thủy lực', f: 'tkVadap', r: [['c6', 38, 40]], m: r`Đóng van đột ngột, nước dừng lại, áp suất trong ống tăng vọt, gây tiếng ồn và có thể vỡ ống (water hammer):

$$\Delta p=\rho a(v-v_1)\qquad a=\frac{\sqrt{K/\rho}}{\sqrt{1+\dfrac D\delta\dfrac KE}}$$

**Phòng tránh:** đóng mở van từ từ, tăng đường kính ống, dùng ống mềm hơn, lắp van an toàn, tháp điều áp, bình tích áp.` },
    ] },
    tn: { hook: 'Dùng thứ nguyên để giảm số biến khi làm thí nghiệm, và để suy từ mô hình nhỏ ra công trình thật.', p: [
      { h: 'Thứ nguyên và tính đồng nhất', r: [['c6', 43, 50]], m: r`Thứ nguyên (dimension) là loại đại lượng, đơn vị (unit) là cách gán con số cho nó. Ba thứ nguyên cơ bản hay dùng: khối lượng $m$, chiều dài $L$, thời gian $t$.

Lực: $[mLt^{-2}]$. Vận tốc: $[Lt^{-1}]$. Áp suất: $[mL^{-1}t^{-2}]$.

**Tính đồng nhất thứ nguyên:** mọi số hạng cộng với nhau trong một phương trình phải cùng thứ nguyên. Trong Bernoulli, cả ba số hạng đều là $[L]$.` },
      { h: 'Định lý Pi (Buckingham)', r: [['c6', 53, 55]], m: r`Hiện tượng có $n+1$ đại lượng, dùng $k$ thứ nguyên cơ bản thì viết được bằng $n-k+1$ số không thứ nguyên $\Pi$.

1. Liệt kê các đại lượng, đếm $n+1$.
2. Viết thứ nguyên từng đại lượng.
3. Đếm $k$, suy ra số lượng $\Pi$.
4. Chọn $k$ đại lượng lặp lại, thường là $\rho$, $v$, $L$.
5. Ghép từng đại lượng còn lại với ba đại lượng đó, tìm số mũ.
6. Viết quan hệ $\Pi=f(\Pi_1,\Pi_2,\dots)$.` },
      { h: 'Ba điều kiện đồng dạng', r: [['c6', 58, 60]], m: r`- **Hình học (geometric):** mọi kích thước cùng tỉ lệ $k_L=L_n/L_m$.
- **Động học (kinematic):** vận tốc ở các điểm tương ứng cùng phương, cùng tỉ lệ.
- **Động lực học (dynamic):** mọi lực cùng tỉ lệ $k_F=k_\rho k_L^4k_T^{-2}$.

Phải có cái trước mới có cái sau. Đủ cả ba thì mô hình và nguyên hình mới đồng dạng hoàn toàn.` },
      { h: 'Ba số quan trọng', r: [['c6', 56, 57]], m: r`$$Re=\frac{\rho vL}\mu\qquad Fr=\frac{v^2}{gL}\qquad Eu=\frac p{\rho v^2}$$

| Số | So sánh lực quán tính với | Dùng cho |
|---|---|---|
| Reynolds | lực nhớt | ống, vật chìm |
| Froude | trọng lực | tàu, kênh hở |
| Euler | áp lực | chênh áp suất |

Hai trang slide viết số Froude khác nhau: trang 50 là $v/\sqrt{gL}$, trang 57 là $v^2/gL$, cái sau bằng bình phương cái trước.` },
    ] },
  });

  /* Công thức phải nhớ: [mã, tên, công thức, ghi chú, dùng khi nào, 1 nếu cần thuộc trước] */
  STUDY.formulas('BDKTTK', {
    tc: [['tc1', 'Trọng lượng riêng', r`\gamma=\rho g=\delta\cdot9810`, r`$\delta$ là tỉ trọng, slide viết SG.`, 'Mọi bài có chất lỏng khác nước', 1],
      ['tc2', 'Định luật Newton về độ nhớt', r`\tau=\mu\frac{du}{dy}`, r`Hai tấm cách nhau $h$ thì $\tau=\mu U/h$.`, 'Hỏi lực cản khi chất lỏng trượt', 1],
      ['tc3', 'Độ nhớt động học', r`\nu=\frac\mu\rho`, r`1 St = 1 cm²/s.`, 'Tính số Reynolds', 1],
      ['tc4', 'Hệ số nén', r`\beta_p=-\frac1{V_0}\frac{\Delta V}{\Delta p}=\frac1K`, '', 'Câu hỏi về tính nén được', 0]],
    ap: [['ap1', 'Áp suất ở độ sâu h', r`p=p_0+\gamma h`, 'Đi xuống cộng, đi lên trừ.', 'Mọi bài áp suất, ống đo áp', 1],
      ['ap2', 'Phương trình cơ bản', r`z+\frac p\gamma=\text{const}`, 'Chỉ đúng trong cùng một chất lỏng nối liền.', 'So hai điểm trong chất lỏng đứng yên', 1],
      ['ap3', 'Áp suất dư, chân không', r`p_{gage}=p_{abs}-p_{atm},\quad p_{vac}=p_{atm}-p_{abs}`, '', 'Đổi giữa các loại áp suất', 1],
      ['ap4', 'Phương trình Euler tĩnh', r`X\,dx+Y\,dy+Z\,dz=\frac1\rho dp`, '', 'Chứng minh, chất lỏng chạy cùng bình', 0]],
    pl: [['pl1', 'Áp lực lên mặt phẳng', r`P=\gamma h_CS`, r`$h_C$ tính từ mặt có áp suất dư bằng 0.`, 'Cửa van phẳng, đứng hoặc nghiêng', 1],
      ['pl2', 'Điểm đặt áp lực', r`y_D=y_C+\frac{I_{xx,C}}{y_CS}`, r`$y$ đo dọc theo tấm.`, 'Cần lấy mômen quanh bản lề', 1],
      ['pl3', 'Mômen quán tính', r`I_{cn}=\frac{bh^3}{12},\quad I_{tg}=\frac{bh^3}{36},\quad I_{tr}=\frac{\pi d^4}{64}`, 'Chữ nhật, tam giác, tròn.', 'Tính điểm đặt', 1],
      ['pl4', 'Áp lực theo biểu đồ áp suất', r`P=\frac12\gamma h^2b`, r`Đặt ở $\frac23h$ kể từ mặt nước.`, 'Tấm đứng chữ nhật chạm mặt nước', 1]],
    cg: [['cg1', 'Thành phần ngang', r`P_x=\gamma h_{Cx}S_x`, r`$S_x$ là hình chiếu đứng của mặt cong.`, 'Câu 2 của đề cũ', 1],
      ['cg2', 'Thành phần đứng', r`P_z=\gamma V`, 'Nước ở trên thì xuống, nước ở dưới thì lên.', 'Câu 2 của đề cũ', 1],
      ['cg3', 'Hợp lực', r`P=\sqrt{P_x^2+P_z^2},\quad\tan\theta=\frac{P_z}{P_x}`, 'Cung tròn thì đi qua tâm.', 'Hỏi lực tổng và phương', 1],
      ['cg4', 'Vị trí của lực đứng', r`e_z=\frac{P_xe_x}{P_z}`, 'Lấy mômen quanh tâm cung tròn.', 'Hỏi điểm đặt', 1]],
    tt: [['tt1', 'Máy ép thủy lực', r`F_2=F_1\left(\frac{d_2}{d_1}\right)^2`, '', 'Hai pittông nối nhau', 1],
      ['tt2', 'Lực đẩy Archimedes', r`F_A=\gamma V`, r`$V$ là phần chìm.`, 'Vật nổi hoặc chìm', 1],
      ['tt3', 'Mặt thoáng khi xe tăng tốc', r`\tan\alpha=\frac ag,\quad\Delta h=\frac L2\frac ag`, '', 'Bể nước trên xe', 1],
      ['tt4', 'Mặt thoáng khi quay', r`z=\frac{\omega^2r^2}{2g}`, '', 'Bình hoặc ống chữ U quay', 1]],
    dh: [['dh1', 'Phương trình liên tục', r`\frac{\partial u_x}{\partial x}+\frac{\partial u_y}{\partial y}+\frac{\partial u_z}{\partial z}=0`, 'Dòng không nén được.', 'Kiểm tra hoặc tìm thành phần còn thiếu', 1],
      ['dh2', 'Lưu lượng', r`Q=v\omega=v\frac{\pi d^2}4`, '', 'Ống đổi tiết diện, bể có nhiều vòi', 1],
      ['dh3', 'Phương trình đường dòng', r`\frac{dx}{u_x}=\frac{dy}{u_y}`, '', 'Hỏi hình dạng đường dòng', 1],
      ['dh4', 'Hàm dòng', r`u_x=\frac{\partial\psi}{\partial y},\quad u_y=-\frac{\partial\psi}{\partial x}`, '', 'Dòng phẳng, tìm ψ', 1],
      ['dh5', 'Vận tốc góc', r`\Omega_z=\frac12\left(\frac{\partial u_y}{\partial x}-\frac{\partial u_x}{\partial y}\right)`, 'Cả ba thành phần bằng 0 là không quay.', 'Hỏi dòng có xoáy không', 1],
      ['dh6', 'Gia tốc theo Euler', r`\vec a=\frac{\partial\vec u}{\partial t}+u_x\frac{\partial\vec u}{\partial x}+u_y\frac{\partial\vec u}{\partial y}+u_z\frac{\partial\vec u}{\partial z}`, '', 'Cho trường vận tốc, hỏi gia tốc', 1]],
    be: [['be1', 'Bernoulli, dòng lý tưởng', r`z_1+\frac{p_1}\gamma+\frac{v_1^2}{2g}=z_2+\frac{p_2}\gamma+\frac{v_2^2}{2g}`, 'Ổn định, không nén được, bỏ qua tổn thất.', 'Đề ghi bỏ qua ma sát', 1],
      ['be2', 'Bernoulli, dòng thực', r`z_1+\frac{p_1}\gamma+\frac{\alpha_1v_1^2}{2g}=z_2+\frac{p_2}\gamma+\frac{\alpha_2v_2^2}{2g}+h_w`, r`Chảy rối lấy $\alpha=1$.`, 'Có tổn thất', 1],
      ['be3', 'Vận tốc qua lỗ nhỏ', r`v=\sqrt{2gh}`, '', 'Bể hở, lỗ ở độ sâu h', 1],
      ['be4', 'Chênh áp đo bằng thủy ngân', r`\frac{p_1-p_2}\gamma=\frac{\gamma_{Hg}-\gamma}\gamma\Delta h`, r`Với nước là $12.6\,\Delta h$.`, 'Ống chữ U gắn vào ống nước', 1],
      ['be5', 'Công suất bơm', r`N=\frac{\gamma QH_b}\eta`, '', 'Bài có bơm', 1]],
    eu: [['eu1', 'Định lý Euler 1', r`\sum\vec F=\rho Q(\vec v_2-\vec v_1)`, 'Phương trình động lượng.', 'Lực của tia nước, câu 3 của đề cũ', 1],
      ['eu2', 'Định lý Euler 2', r`M_0=\rho Q(u_2r_2\cos\alpha_2-u_1r_1\cos\alpha_1)`, 'Phương trình mômen động lượng.', 'Lý thuyết, bơm, tuabin', 1],
      ['eu3', 'Lực lên máng nghiêng góc α', r`F_x=\rho Qv(1-\cos\alpha),\quad F_y=\rho Qv\sin\alpha`, r`Tia tự do nên $v_1=v_2=v$.`, 'Xe có máng, lò xo', 1],
      ['eu4', 'Lực lên tấm phẳng', r`F=\rho\omega v^2`, r`Tấm chạy ngược tia thì thay $v$ bằng tổng hai vận tốc.`, 'Tia đập vuông góc', 1]],
    ms: [['ms1', 'Số Reynolds', r`Re=\frac{vd}\nu=\frac{\rho vd}\mu`, 'Nhỏ hơn 2320 là chảy tầng.', 'Xét chảy tầng hay rối', 1],
      ['ms2', 'Tổn thất dọc đường', r`h_d=\lambda\frac ld\frac{v^2}{2g}`, 'Darcy–Weisbach.', 'Ý 7 của đề cũ, bài đường ống', 1],
      ['ms3', 'Tổn thất cục bộ', r`h_c=\zeta\frac{v^2}{2g}`, 'Weisbach.', 'Ý 7 của đề cũ, van, cút', 1],
      ['ms4', 'Hệ số ma sát khi chảy tầng', r`\lambda=\frac{64}{Re}`, '', 'Khi Re nhỏ hơn 2320', 1],
      ['ms5', 'Hagen–Poiseuille', r`Q=\frac{\pi d^4\Delta p}{128\mu l}`, r`Ống không nằm ngang thì thay $\Delta p$ bằng $\gamma h_d$.`, 'Ống rất nhỏ, chảy tầng', 1],
      ['ms6', 'Mở rộng đột ngột', r`\zeta_1=\left(1-\frac\omega\Omega\right)^2`, r`Tính theo vận tốc ở ống nhỏ.`, 'Ống nhỏ nối vào ống to', 0]],
    kn: [['kn1', 'Vận tốc âm thanh', r`a=\sqrt{kgRT}`, r`$R=29.27$ m/K theo slide.`, 'Tính số Mach', 1],
      ['kn2', 'Số Mach', r`M=\frac va`, '', 'Phân loại dòng khí', 1],
      ['kn3', 'Nhiệt độ điểm dừng', r`\frac{T_0}T=1+\frac{k-1}2M^2`, '', 'Biết M, hỏi T hoặc p', 1],
      ['kn4', 'Tiết diện và vận tốc', r`(M^2-1)\frac{dv}v=\frac{d\omega}\omega`, '', 'Hỏi hình dạng ống để tăng tốc', 1]],
    do: [['do1', 'Ống nối hai bể', r`H=\left(\lambda\frac ld+\sum\zeta\right)\frac{v^2}{2g}`, '', 'Tìm lưu lượng giữa hai bể', 1],
      ['do2', 'Ống nối tiếp', r`Q=Q_1=Q_2,\quad H=H_1+H_2`, '', 'Các đoạn ống nối đuôi nhau', 1],
      ['do3', 'Ống song song', r`Q=Q_1+Q_2,\quad H=H_1=H_2`, '', 'Ống chia nhánh rồi nhập lại', 1],
      ['do4', 'Va đập thủy lực', r`\Delta p=\rho a(v-v_1)`, r`Đóng hẳn van thì $v_1=0$.`, 'Đóng van đột ngột', 1]],
    tn: [['tn1', 'Số Reynolds', r`Re=\frac{\rho vL}\mu`, 'Quán tính so với nhớt.', 'Đồng dạng khi ma sát là chính', 1],
      ['tn2', 'Số Froude', r`Fr=\frac{v^2}{gL}`, 'Quán tính so với trọng lực.', 'Đồng dạng khi có mặt thoáng', 1],
      ['tn3', 'Số Euler', r`Eu=\frac p{\rho v^2}`, 'Áp lực so với quán tính.', 'Đồng dạng về áp suất', 0],
      ['tn4', 'Định lý Pi', r`\Pi=f(\Pi_1,\Pi_2,\dots,\Pi_{n-k})`, r`Có $n-k+1$ số không thứ nguyên.`, 'Lập công thức từ thứ nguyên', 0]],
  });
}
