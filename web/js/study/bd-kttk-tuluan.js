/* Tự luận môn Kỹ thuật thủy khí (BDKTTK): câu lý thuyết kiểu câu 1 của đề cũ, hai bài của đề thật, bài thầy chữa trên lớp và bài trong tệp Bài tập KTTK.pdf. Nạp sau bd-kttk-hinh.js.
   Đề viết lại bằng lời của app, chỉ giữ số liệu. Hình đề (tks40) và hình lời giải (tks40D) tự gắn vào đầu đề và đầu lời giải, xem hàm B.
   Tài liệu không kèm đáp án, lời giải do app soạn theo công thức của slide, số liệu đã tính lại bằng máy. Không đổi id. */
{
  const T = STUDY.dam.r;
  const FN = { c1: 'chương 1–2', c3: 'chương 3', c4: 'chương 4', c5: 'chương 5', c6: 'chương 6–8' };
  const end = '\n\n*Lời giải do app soạn, số liệu đã tính lại bằng máy.*';
  /* Lý thuyết: L(số, chủ đề, tên, tệp, trang, câu hỏi, trả lời, hình) */
  const L = (k, t, n, f, p, q, a, h) => ({ id: 'ly-' + k, t, n, min: 8, s: `Lý thuyết, slide ${FN[f]}, trang ${p}`, q, a: (h ? `{{fig:tk${h}}}\n\n` : '') + a + '\n\n*Câu trả lời do app soạn theo slide.*' });
  const src = i => { const k = i[0], n = i.slice(1); return k === 's' ? `Tệp Bài tập KTTK, slide ${n} (trang ${Math.ceil(n / 2)})` : k === 'd' ? 'Đề thi cũ, câu ' + n : k === 'p' ? `Bài thầy chữa trên lớp, Problem ${n} chương 2` : k === 'x' ? `Bài thầy chữa trên lớp, Ex ${n} chương 3` : `Bài thầy chữa trên lớp, Example ${n} chương 4`; };
  /* Bài tập: B(mã, chủ đề, tên, phút, đề, lời giải, h hình dùng chung với bài khác) */
  const B = (i, t, n, min, q, a, h = i) => { const f = STUDY.fig, k = 'tk' + h; return { id: i, t, n, min, s: src(i), q: (f['tk' + i] ? `{{fig:tk${i}}}\n\n` : '') + q, a: (f[k + 'D'] ? `{{fig:${k}D}}\n\n` : '') + a + end }; };

  STUDY.essay('BDKTTK', [

  /* ===== Lý thuyết ===== */
  L(1, 'tc', 'Chất lỏng, chất khí, chất lỏng lý tưởng', 'c1', '6 đến 8, 15, 16', T`Lưu chất (fluid) là gì? Chất lỏng khác chất khí thế nào? Chất lỏng thực khác chất lỏng lý tưởng thế nào?`,
  T`- **Lưu chất** gồm chất lỏng và chất khí, là chất chảy được và lấy hình dạng của bình chứa.
- **Chất lỏng:** lực hút giữa các phân tử còn khá mạnh, thể tích gần như không đổi ($\rho=$ const), có mặt thoáng.
- **Chất khí:** phân tử ở xa nhau, nở ra chiếm hết bình ($\rho\ne$ const), không có mặt thoáng.
- **Chất lỏng thực** có độ nhớt, sức căng mặt ngoài và nén được. Mọi chất lỏng ngoài đời đều là chất lỏng thực.
- **Chất lỏng lý tưởng** không nhớt, không có sức căng mặt ngoài, không nén được. Nó không có thật, chỉ là mô hình để tính.`),
  L(2, 'tc', 'Khối lượng riêng, trọng lượng riêng, tỉ trọng', 'c1', '25, 26', T`Nêu định nghĩa, công thức, đơn vị của khối lượng riêng, trọng lượng riêng, tỉ trọng và thể tích riêng.`,
  T`| Đại lượng | Định nghĩa | Công thức | Đơn vị |
|---|---|---|---|
| Khối lượng riêng (density) | khối lượng của một đơn vị thể tích | $\rho=m/V$ | kg/m³ |
| Trọng lượng riêng (specific weight) | trọng lượng của một đơn vị thể tích | $\gamma=G/V=\rho g$ | N/m³ |
| Tỉ trọng (specific gravity) | khối lượng riêng so với nước ở 4 °C | $SG=\rho/\rho_{H_2O}$ | không có |
| Thể tích riêng (specific volume) | thể tích của một đơn vị khối lượng | $V/m=1/\rho$ | m³/kg |

Nước ở 4 °C có $\rho=1000$ kg/m³.`),
  L(3, 'tc', 'Tính nén được và giãn nở', 'c1', '17 đến 19', T`Thế nào là tính nén được và tính giãn nở của lưu chất? Viết công thức hệ số nén, hệ số giãn nở vì nhiệt và môđun đàn hồi thể tích.`,
  T`- **Tính nén được (compressibility):** áp suất tăng thì thể tích giảm, áp suất giảm thì thể tích tăng.

$$\beta_p=-\frac1{V_0}\frac{\Delta V}{\Delta p}\;(\text{m}^2/\text{N})\qquad K=\frac1{\beta_p}\;(\text{N/m}^2)$$

Dấu trừ vì thể tích và áp suất thay đổi ngược chiều. Nước có $K=2.06\cdot10^9$ Pa.

- **Tính giãn nở (expansion):** nhiệt độ tăng thì thể tích tăng.

$$\beta_T=\frac1{V_0}\frac{\Delta V}{\Delta T}$$

$V_0$ là thể tích ban đầu, $\Delta V$, $\Delta p$, $\Delta T$ là độ thay đổi của thể tích, áp suất, nhiệt độ.`),
  L(4, 'tc', 'Độ nhớt và định luật Newton', 'c1', '22 đến 24', T`Độ nhớt là gì? Viết định luật ma sát nhớt của Newton. Phân biệt độ nhớt động lực và độ nhớt động học.`,
  T`**Độ nhớt (viscosity)** là tính chất thể hiện sức cản bên trong của lưu chất đối với chuyển động. Nó gây ra ứng suất tiếp giữa hai lớp chảy với vận tốc khác nhau.

**Định luật Newton:** ứng suất tiếp tỉ lệ thuận với độ thay đổi vận tốc theo phương vuông góc với dòng:

$$\tau=\mu\frac{du}{dy}\qquad F=\tau S=\mu S\frac{du}{dy}$$

Lưu chất tuân theo quan hệ này gọi là lưu chất Newton.

- $\mu$: **độ nhớt động lực** (dynamic viscosity), đơn vị N·s/m².
- $\nu=\mu/\rho$: **độ nhớt động học** (kinematic viscosity), đơn vị m²/s hoặc stoke, 1 St = 1 cm²/s.`, 'Nhot'),
  L(5, 'tc', 'Sức căng mặt ngoài và mao dẫn', 'c1', '20, 21', T`Giải thích sức căng mặt ngoài và hiện tượng mao dẫn. Vì sao nước dâng lên trong ống thủy tinh nhỏ?`,
  T`**Sức căng mặt ngoài (surface tension):** phân tử bên trong bị hút đều về mọi phía. Phân tử ở mặt thoáng chỉ bị hút vào trong, nên mặt thoáng co lại như màng đàn hồi. Lực kéo trên một đơn vị chiều dài của mặt thoáng là $\sigma_s$, đơn vị N/m.

**Mao dẫn (capillary effect):** chất lỏng dâng lên hoặc tụt xuống trong ống có đường kính nhỏ nhúng vào nó. Tại chỗ tiếp xúc có hai lực: lực dính giữa các phân tử chất lỏng với nhau (cohesive) và lực bám giữa chất lỏng với thành ống (adhesive).

Phân tử nước bị thủy tinh hút mạnh hơn bị các phân tử nước khác hút, nên nước bám theo thành ống mà dâng lên. Thủy ngân thì ngược lại nên tụt xuống.`, 'Dongmao'),
  L(6, 'ap', 'Áp suất và hai tính chất', 'c1', '32 đến 34', T`Định nghĩa áp suất thủy tĩnh, viết công thức áp suất trung bình và áp suất tại một điểm. Nêu hai tính chất của áp suất thủy tĩnh.`,
  T`**Áp suất** là lực pháp tuyến mà lưu chất tác dụng lên một đơn vị diện tích, đơn vị Pa = N/m².

$$p_{avg}=\frac PA\qquad p_M=\lim_{\Delta A\to0}\frac{\Delta P}{\Delta A}=\frac{dP}{dA}$$

**Hai tính chất:**

1. Áp suất luôn tác dụng vuông góc với thành tiếp xúc và hướng vào thành.
2. Áp suất tại một điểm có độ lớn như nhau theo mọi hướng.

Đổi đơn vị: 1 bar = 100 kPa, 1 at = 98.1 kPa, 1 atm = 101.3 kPa.`),
  L(7, 'ap', 'Phương trình Euler tĩnh và phương trình cơ bản', 'c1', '35 đến 41', T`Lập phương trình vi phân cân bằng của chất lỏng tĩnh (phương trình Euler tĩnh), rồi suy ra phương trình cơ bản của tĩnh học.`,
  T`Xét khối hộp nhỏ $dx\,dy\,dz$, trọng tâm M, áp suất tại M là $p$.

**Lực mặt** theo $x$: áp suất hai mặt là $p\mp\frac12\frac{\partial p}{\partial x}dx$, hiệu hai lực:

$$dF_{S,x}=-\frac{\partial p}{\partial x}dx\,dy\,dz$$

**Lực khối** theo $x$: $dF_{B,x}=X\rho\,dx\,dy\,dz$.

Tổng bằng 0, làm tương tự với $y$, $z$:

$$X-\frac1\rho\frac{\partial p}{\partial x}=0,\quad Y-\frac1\rho\frac{\partial p}{\partial y}=0,\quad Z-\frac1\rho\frac{\partial p}{\partial z}=0$$

Nhân lần lượt với $dx$, $dy$, $dz$ rồi cộng lại:

$$X\,dx+Y\,dy+Z\,dz=\frac1\rho dp$$

**Chỉ có trọng lực:** $X=Y=0$, $Z=-g$, nên $dp=-\rho g\,dz$. Chất lỏng có $\rho$ không đổi thì tích phân được:

$$z+\frac p\gamma=\text{const}\qquad\Rightarrow\qquad p=p_0+\gamma h$$`),
  L(8, 'ap', 'Áp suất tuyệt đối, dư, chân không', 'c1', '42, 43', T`Phân biệt áp suất tuyệt đối, áp suất dư và áp suất chân không. Viết công thức và vẽ hình minh họa.`,
  T`- **Áp suất tuyệt đối (absolute):** đo từ chân không tuyệt đối, luôn dương.
- **Áp suất dư (gage):** đo từ áp suất khí quyển tại chỗ, có thể dương hoặc âm.

$$p_{gage}=p_{abs}-p_{atm}$$

- **Áp suất chân không (vacuum):** khi áp suất tuyệt đối nhỏ hơn khí quyển, tức là áp suất dư âm.

$$p_{vac}=p_{atm}-p_{abs}$$

Áp suất khí quyển tiêu chuẩn là 101.3 kPa.`, 'Apsuat'),
  L(9, 'ap', 'Ý nghĩa của phương trình cơ bản tĩnh học', 'c1', '44', T`Viết phương trình cơ bản của tĩnh học chất lỏng. Nêu ý nghĩa thủy lực và ý nghĩa vật lý của từng số hạng.`,
  T`$$z+\frac p\gamma=H=\text{const}$$

**Ý nghĩa thủy lực** (đo bằng mét):

- $z$ là cột nước vị trí (elevation head).
- $p/\gamma$ là cột nước áp suất (pressure head).
- $H$ là cột nước thủy tĩnh toàn phần, như nhau tại mọi điểm. Dùng $p_{abs}$ thì được $H_{abs}$, dùng $p_{gage}$ thì được $H_{gage}$.

**Ý nghĩa vật lý:** khối chất lỏng nặng $dG$ có thế năng vị trí $z\,dG$ và thế năng áp suất $\frac p\gamma dG$. Chia cho $dG$:

$$\frac{z\,dG+\frac p\gamma dG}{dG}=z+\frac p\gamma$$

Vậy $z+p/\gamma$ là tổng thế năng của một đơn vị trọng lượng chất lỏng, và không đổi trong chất lỏng đứng yên.`),
  L(10, 'pl', 'Áp lực lên mặt phẳng ngập', 'c1', '47 đến 53', T`Lập công thức áp lực lên mặt phẳng ngập trong chất lỏng và công thức vị trí tâm áp lực. Vì sao tâm áp lực nằm sâu hơn trọng tâm?`,
  T`Mặt phẳng nghiêng góc $\alpha$, trục $y$ dọc theo tấm, gốc ở mặt thoáng, nên $h=y\sin\alpha$. Dùng áp suất dư, mặt thoáng hở.

**Độ lớn:**

$$P=\int_S\gamma h\,dS=\gamma\sin\alpha\int_Sy\,dS=\gamma\sin\alpha\,y_CS=\gamma h_CS=p_CS$$

**Tâm áp lực D:** mômen của hợp lực bằng tổng mômen (định lý Varignon):

$$P\,y_D=\int_Sy\,\gamma y\sin\alpha\,dS=\gamma\sin\alpha\,I_{xx}$$

Thay $P$ vào, rồi dùng $I_{xx}=I_{xx,C}+y_C^2S$:

$$y_D=\frac{I_{xx}}{y_CS}=y_C+\frac{I_{xx,C}}{y_CS}$$

Số hạng thứ hai luôn dương nên **D nằm sâu hơn C**. Lý do là càng xuống sâu áp suất càng lớn. Tấm nằm ngang thì D trùng C.`, 'Taam'),
  L(11, 'cg', 'Áp lực lên mặt cong, vật thể áp lực', 'c1', '54 đến 57', T`Viết công thức các thành phần của áp lực lên mặt cong. Vật thể áp lực là gì, chiều của thành phần đứng xác định thế nào?`,
  T`Chia áp lực thành các thành phần: $\vec P=\vec iP_x+\vec jP_y+\vec kP_z$.

**Thành phần ngang:** bằng áp lực lên hình chiếu của mặt cong lên mặt phẳng đứng.

$$P_x=\gamma h_{Cx}S_x\qquad P_y=\gamma h_{Cy}S_y$$

**Thành phần đứng:** bằng trọng lượng của vật thể áp lực.

$$P_z=\gamma V$$

**Vật thể áp lực (pressure volume)** là khối nằm giữa mặt cong, mặt thoáng (hoặc phần kéo dài của nó) và các đường thẳng đứng đi qua mép mặt cong.

- Chất lỏng nằm phía trên mặt cong: vật thể mang dấu dương, $P_z$ hướng xuống.
- Chất lỏng nằm phía dưới mặt cong: vật thể mang dấu âm, $P_z$ hướng lên.

**Hợp lực:** $P=\sqrt{P_x^2+P_y^2+P_z^2}$. Mặt cong là cung tròn thì hợp lực đi qua tâm.`, 'Vtap'),
  L(12, 'tt', 'Archimedes, ổn định vật nổi, Pascal', 'c1', '60 đến 64', T`Phát biểu nguyên lý Archimedes và định luật Pascal. Khi nào vật nổi ổn định?`,
  T`**Archimedes:** lưu chất đẩy vật nhúng trong nó một lực hướng lên, bằng trọng lượng phần lưu chất bị chiếm chỗ, đặt tại trọng tâm phần thể tích bị chiếm chỗ.

$$F_B=\gamma V$$

**Pascal:** áp suất đặt lên chất lỏng kín được truyền nguyên vẹn tới mọi điểm của chất lỏng. Ứng dụng là máy ép thủy lực:

$$p=\frac{F_1}{S_1}=\frac{F_2}{S_2}\Rightarrow F_2=F_1\left(\frac{d_2}{d_1}\right)^2$$

**Ổn định của vật nổi:** gọi G là trọng tâm vật, M là tâm định khuynh (metacenter), tức là giao điểm của phương lực đẩy trước và sau khi vật nghiêng.

- $GM>0$, M nằm trên G: ổn định.
- $GM<0$, M nằm dưới G: không ổn định, vật lật.

Vật chìm hoặc nổi có trọng tâm G nằm dưới tâm đẩy B thì luôn ổn định.`),
  L(13, 'tt', 'Chất lỏng chuyển động cùng bình', 'c1', '65 đến 69', T`Lập công thức áp suất và phương trình mặt thoáng trong hai trường hợp: bình chạy thẳng với gia tốc a không đổi, và bình trụ quay đều với vận tốc góc ω.`,
  T`Cả hai trường hợp dùng $X\,dx+Y\,dy+Z\,dz=\frac1\rho dp$, lực khối gồm trọng lực và lực quán tính.

**Bình chạy thẳng, gia tốc $a$:** $X=-a$, $Y=0$, $Z=-g$.

$$dp=\rho(-a\,dx-g\,dz)\Rightarrow p=p_0-\rho(ax+gz)$$

Mặt thoáng có $dp=0$: $z=-\dfrac agx$, là mặt phẳng nghiêng với $\tan\alpha=-a/g$.

**Bình quay đều:** $X=\omega^2x$, $Y=\omega^2y$, $Z=-g$.

$$dp=\rho(\omega^2x\,dx+\omega^2y\,dy-g\,dz)\Rightarrow p=p_0-\rho gz+\frac{\rho\omega^2r^2}2$$

Mặt thoáng có $p=p_0$: $z=\dfrac{\omega^2r^2}{2g}$, là paraboloit tròn xoay, cao nhất ở thành bình $z_{max}=\dfrac{\omega^2R^2}{2g}$.`, 'Tuongdoi'),
  L(14, 'dh', 'Phương pháp Lagrange và Euler', 'c3', '5 đến 10', T`Trình bày hai phương pháp mô tả chuyển động của lưu chất. Phương pháp nào hay dùng hơn, vì sao? Viết công thức gia tốc theo Euler.`,
  T`**Lagrange:** theo dõi từng phần tử lưu chất và xem tính chất của nó đổi theo thời gian. Vị trí $\vec r(a,b,c,t)$, trong đó $a,b,c$ là tọa độ ban đầu của phần tử.

$$\vec u=\frac{d\vec r}{dt}\qquad\vec a=\frac{d^2\vec r}{dt^2}$$

**Euler:** xét các điểm cố định trong không gian. Vận tốc, áp suất là hàm của vị trí và thời gian: $\vec u(x,y,z,t)$, $p(x,y,z,t)$.

$$\vec a=\frac{d\vec u}{dt}=\frac{\partial\vec u}{\partial t}+u_x\frac{\partial\vec u}{\partial x}+u_y\frac{\partial\vec u}{\partial y}+u_z\frac{\partial\vec u}{\partial z}$$

Phương pháp **Euler hay dùng hơn**, vì lưu chất có hàng tỉ phân tử, khó theo dõi từng cái và khó mô tả chúng tác động lên nhau. Lagrange chỉ hợp với hạt phun, bọt khí, khí loãng.`),
  L(15, 'dh', 'Phân loại dòng chảy', 'c3', '12 đến 16', T`Phân biệt dòng ổn định và không ổn định, đều và không đều, chảy tầng và chảy rối, nén được và không nén được, có áp và hở, quay và không quay.`,
  T`| Cặp | Khác nhau ở chỗ |
|---|---|
| Ổn định (steady), không ổn định | thông số không đổi hoặc có đổi theo **thời gian** |
| Đều (uniform), không đều | thông số không đổi hoặc có đổi theo **quãng đường** |
| Dòng hở (open channel), dòng trong ống (pipe flow) | có mặt thoáng, chảy nhờ trọng lực; đầy ống, chảy nhờ chênh áp |
| Tầng (laminar), rối (turbulent) | thành lớp trơn tru; hỗn loạn, vận tốc dao động |
| Không nén được, nén được | $\rho$ gần như không đổi; $\rho$ thay đổi, đáng kể khi Ma > 0.3 |
| Quay (rotational), không quay | phần tử có hoặc không xoay quanh trục của chính nó |

Số Mach $Ma=V/c$: Ma < 1 dưới âm, Ma = 1 bằng âm, Ma > 1 trên âm.`),
  L(16, 'dh', 'Đường dòng, quỹ đạo, ống dòng', 'c3', '20 đến 22', T`Định nghĩa đường dòng, quỹ đạo, ống dòng. Viết phương trình đường dòng. Khi nào đường dòng trùng quỹ đạo?`,
  T`- **Đường dòng (streamline):** đường cong tiếp xúc với vectơ vận tốc tức thời tại mọi điểm của nó.

$$\frac{dx}{u_x}=\frac{dy}{u_y}=\frac{dz}{u_z}$$

- **Quỹ đạo (pathline):** đường đi của một phần tử lưu chất trong một khoảng thời gian.
- **Ống dòng (streamtube):** mặt ống tạo bởi các đường dòng. Lưu chất trong ống dòng không chảy qua thành ống. Dòng chảy trong ống dòng nhỏ gọi là dòng nguyên tố.

**Dòng ổn định** thì đường dòng không đổi theo thời gian và phần tử chạy dọc theo đường dòng, nên đường dòng trùng quỹ đạo. Dòng không ổn định thì hai đường khác nhau.`, 'Dongnguyento'),
  L(17, 'dh', 'Hàm dòng và thế vận tốc', 'c3', '23 đến 27', T`Định nghĩa hàm dòng và thế vận tốc của dòng phẳng. Chứng minh hàm dòng không đổi trên đường dòng, và đường đẳng thế vuông góc với đường dòng. Nêu ý nghĩa vật lý.`,
  T`**Hàm dòng (stream function)** và **thế vận tốc (velocity potential)**:

$$u_x=\frac{\partial\psi}{\partial y},\;u_y=-\frac{\partial\psi}{\partial x}\qquad u_x=\frac{\partial\Phi}{\partial x},\;u_y=\frac{\partial\Phi}{\partial y}$$

Thế vận tốc chỉ có khi dòng không quay.

**ψ không đổi trên đường dòng:** phương trình đường dòng $\frac{dx}{u_x}=\frac{dy}{u_y}$ viết lại là $u_x\,dy-u_y\,dx=0$. Thay vào:

$$\frac{\partial\psi}{\partial y}dy+\frac{\partial\psi}{\partial x}dx=d\psi=0$$

**Vuông góc:** từ hai cặp công thức trên:

$$\frac{\partial\psi}{\partial x}\frac{\partial\Phi}{\partial x}+\frac{\partial\psi}{\partial y}\frac{\partial\Phi}{\partial y}=-u_yu_x+u_xu_y=0$$

Hai vectơ gradien vuông góc nên hai họ đường vuông góc.

**Ý nghĩa vật lý:** lưu lượng giữa hai đường dòng $Q_{AB}=\psi_B-\psi_A$, lưu số vận tốc $\Gamma_{AB}=\Phi_B-\Phi_A$.`),
  L(18, 'dh', 'Chuyển động xoáy', 'c3', '28 đến 30', T`Viết công thức vận tốc góc của phần tử lưu chất. Thế nào là dòng quay và dòng không quay (dòng thế)?`,
  T`Vận tốc góc bằng nửa rôta của vận tốc, $\vec\Omega=\frac12\text{rot}\,\vec u$:

$$\Omega_x=\frac12\left(\frac{\partial u_z}{\partial y}-\frac{\partial u_y}{\partial z}\right)$$

$$\Omega_y=\frac12\left(\frac{\partial u_x}{\partial z}-\frac{\partial u_z}{\partial x}\right)$$

$$\Omega_z=\frac12\left(\frac{\partial u_y}{\partial x}-\frac{\partial u_x}{\partial y}\right)$$

Độ xoáy (vorticity) bằng hai lần vận tốc góc.

- **Dòng quay (rotational):** $\Omega\ne0$ tại điểm đang xét.
- **Dòng không quay hay dòng thế (irrotational, potential flow):** $\text{rot}\,\vec u=0$, cả ba thành phần đều bằng 0.

Phương trình đường xoáy: $\dfrac{dx}{\Omega_x}=\dfrac{dy}{\Omega_y}=\dfrac{dz}{\Omega_z}$.`),
  L(19, 'dh', 'Phương trình liên tục', 'c3', '31 đến 35', T`Lập phương trình liên tục dạng tổng quát. Viết cho lưu chất không nén được và cho dòng chảy trong ống.`,
  T`Khối lượng của hệ không đổi: $dm/dt=0$ với $m=\rho V$, $V=dx\,dy\,dz$. Lấy đạo hàm rồi chia cho $\rho V$:

$$\frac1\rho\frac{d\rho}{dt}+\frac1V\frac{dV}{dt}=0$$

Theo phương $x$, hai mặt có vận tốc $u_x$ và $u_x+\frac{\partial u_x}{\partial x}dx$, nên thể tích đổi $\frac{\partial u_x}{\partial x}dx\,dy\,dz\,dt$. Cộng cả ba phương:

$$\frac1\rho\frac{d\rho}{dt}+\frac{\partial u_x}{\partial x}+\frac{\partial u_y}{\partial y}+\frac{\partial u_z}{\partial z}=0$$

**Không nén được** ($\rho=$ const): $\text{div}\,\vec u=0$.

**Trong ống, dòng ổn định:** $\rho_1v_1A_1=\rho_2v_2A_2$. Không nén được thì $Q=vA=$ const, vận tốc tỉ lệ nghịch với diện tích mặt cắt.`),
  L(20, 'be', 'Phương trình Navier–Stokes và Euler', 'c4', '4 đến 14', T`Viết phương trình Navier–Stokes dạng vectơ và nêu ý nghĩa từng số hạng. Phương trình trở thành gì với chất lỏng không nén được, chất lỏng lý tưởng, chất lỏng tĩnh?`,
  T`$$\frac{d\vec u}{dt}=\vec F-\frac1\rho\,\text{grad}\,p+\nu\Delta\vec u+\frac13\nu\,\text{grad}(\text{div}\,\vec u)$$

Mỗi số hạng tính cho một đơn vị khối lượng:

- $d\vec u/dt$: gia tốc, ứng với lực quán tính.
- $\vec F$: lực khối, thường là trọng lực.
- $\frac1\rho\text{grad}\,p$: lực do áp suất.
- Hai số hạng có $\nu$: lực nhớt.

**Các trường hợp riêng:**

| Trường hợp | Điều kiện | Phương trình |
|---|---|---|
| Không nén được | $\text{div}\,\vec u=0$ | $\frac{d\vec u}{dt}=\vec F-\frac1\rho\text{grad}\,p+\nu\Delta\vec u$ |
| Lý tưởng (Euler) | $\nu=0$ | $\frac{d\vec u}{dt}=\vec F-\frac1\rho\text{grad}\,p$ |
| Tĩnh | $\vec u=0$ | $\vec F-\frac1\rho\text{grad}\,p=0$ |`),
  L(21, 'be', 'Bernoulli cho dòng nguyên tố lý tưởng', 'c4', '15 đến 18', T`Từ phương trình Euler, lập phương trình Bernoulli cho dòng nguyên tố chất lỏng lý tưởng, không nén được, ổn định. Nêu ý nghĩa hình học và ý nghĩa năng lượng.`,
  T`Chỉ có trọng lực: $X=Y=0$, $Z=-g$. Nhân ba phương trình Euler với $dx$, $dy$, $dz$ rồi cộng lại:

$$-g\,dz-\frac1\rho dp=\frac{du_x}{dt}dx+\frac{du_y}{dt}dy+\frac{du_z}{dt}dz$$

Vì $dx/dt=u_x$ nên vế phải là $u_xdu_x+u_ydu_y+u_zdu_z=d\left(\frac{u^2}2\right)$. Vậy:

$$g\,dz+\frac{dp}\rho+d\left(\frac{u^2}2\right)=0\Rightarrow z+\frac p\gamma+\frac{u^2}{2g}=\text{const}$$

**Ý nghĩa hình học:** $z$ là cột nước vị trí, $p/\gamma$ cột nước áp suất, $u^2/2g$ cột nước vận tốc. Tổng ba cột nước không đổi.

**Ý nghĩa năng lượng:** $z+p/\gamma$ là thế năng, $u^2/2g$ là động năng của một đơn vị trọng lượng. Tổng năng lượng không đổi dọc theo dòng.`),
  L(22, 'be', 'Đường HGL và EGL của dòng thực', 'c4', '18, 23', T`(Đề thi cũ, câu 1 ý 5) Đường đo áp HGL là gì? Đường năng EGL là gì? Vẽ hai đường này cho dòng nguyên tố chất lỏng thực chảy ổn định.`,
  T`- **HGL (Hydraulic Grade Line, đường đo áp):** đường nối các điểm có độ cao $z+\dfrac p\gamma$, tức là tổng cột nước vị trí và cột nước áp suất. Cắm ống đo áp vào chỗ nào thì nước dâng tới HGL ở chỗ đó.
- **EGL (Energy Grade Line, đường năng):** đường nối các điểm có độ cao $z+\dfrac p\gamma+\dfrac{u^2}{2g}$, tức là tổng năng lượng của một đơn vị trọng lượng chất lỏng.

**Phải thể hiện được trên hình:**

1. EGL luôn nằm trên HGL, cách nhau đúng $u^2/2g$.
2. Dòng thực có tổn thất $h_w$ nên EGL **luôn dốc xuống** theo chiều chảy. Độ dốc thủy lực $J=h_w/L$. Dòng lý tưởng thì EGL nằm ngang.
3. HGL có thể đi xuống hoặc đi lên. Ống to ra thì $u$ giảm, HGL có thể nhích lên.

$$z_1+\frac{p_1}\gamma+\frac{u_1^2}{2g}=z_2+\frac{p_2}\gamma+\frac{u_2^2}{2g}+h_w$$`, 'HGL'),
  L(23, 'be', 'Bernoulli cho toàn dòng chất lỏng thực', 'c4', '24 đến 27', T`Viết phương trình Bernoulli cho toàn dòng chất lỏng thực. Giải thích hệ số hiệu chỉnh động năng α. Nêu các lưu ý khi áp dụng.`,
  T`$$z_1+\frac{p_1}\gamma+\frac{\alpha_1v_1^2}{2g}=z_2+\frac{p_2}\gamma+\frac{\alpha_2v_2^2}{2g}+h_{w1-2}$$

$v=Q/\omega$ là vận tốc trung bình, $h_{w1-2}$ là tổn thất trung bình từ 1 tới 2.

**Hệ số α (kinetic energy correction factor):** tỉ số giữa động năng thật và động năng tính theo vận tốc trung bình.

$$\alpha=\frac{T_{tt}}{T_{tb}}=\frac{\int_\omega\frac{u^2}2\rho\,dQ}{\frac{v^2}2\rho Q}$$

Chảy tầng $\alpha=2$, chảy rối $\alpha\approx1$.

**Lưu ý khi áp dụng:**

- Chọn mặt cắt 1–1 và 2–2 theo chiều chảy, lưu lượng qua hai mặt cắt bằng nhau: $Q=\omega v=$ const.
- Mặt chuẩn $z=0$ chọn tùy ý, sao cho tiện.
- Áp suất dùng loại nào cũng được, nhưng hai vế phải cùng một loại.`),
  L(24, 'be', 'Ống Venturi và ống Pitot', 'c4', '33 đến 36', T`Trình bày nguyên lý và lập công thức cho ống Venturi (đo lưu lượng) và ống Pitot (đo vận tốc).`,
  T`**Venturi:** ống có chỗ thắt. Bernoulli giữa 1 (to) và 2 (hẹp), ống nằm ngang, bỏ qua tổn thất:

$$\frac{p_1-p_2}\gamma=\frac{v_2^2-v_1^2}{2g}=h$$

Thay $v_1=Q/A_1$, $v_2=Q/A_2$:

$$Q=A_2\sqrt{\frac{2gh}{1-(A_2/A_1)^2}}$$

Đo bằng ống chữ U thủy ngân chênh $\Delta h$ thì $h=\dfrac{\gamma_{Hg}-\gamma}\gamma\Delta h$.

**Pitot:** ống cong có miệng hướng vào dòng. Tại miệng ống nước đứng lại, $v_2=0$:

$$\frac{p_1}\gamma+\frac{v_1^2}{2g}=\frac{p_2}\gamma\Rightarrow v_1=\sqrt{2g\frac{p_2-p_1}\gamma}=\sqrt{2gh}$$

*Slide trang 36 in $\frac{p_1-p_2}\gamma=\frac{v_1^2}{2g}$. Điểm 2 là điểm dừng nên $p_2$ lớn hơn $p_1$, phải viết $p_2-p_1$ thì vế trái mới dương.*`, 'Pitot'),
  L(25, 'eu', 'Hai định lý Euler', 'c4', '38 đến 41', T`(Đề thi cũ, câu 1 ý 6) Phát biểu định lý Euler thứ nhất và thứ hai. Viết phương trình của từng định lý.`,
  T`**Định lý Euler 1 (phương trình động lượng, momentum equation):** đạo hàm theo thời gian của động lượng của một khối chất lỏng bằng tổng các ngoại lực tác dụng lên khối đó.

$$\frac{d(m\vec u)}{dt}=\sum_{i=1}^n\vec F_i$$

Dòng ổn định, $m=\rho Q\,dt$:

$$\vec F_S+\vec F_B=\rho Q(\vec u_2-\vec u_1)\quad\text{hay}\quad\vec F_S+\vec F_B+\rho Q\vec u_1-\rho Q\vec u_2=0$$

$\vec F_S$ là lực mặt, $\vec F_B$ là lực khối, $\vec u_1$, $\vec u_2$ là vận tốc vào và ra.

**Định lý Euler 2 (phương trình mômen động lượng, moment of momentum equation):** đạo hàm theo thời gian của mômen động lượng của hệ bằng tổng mômen của các ngoại lực tác dụng lên hệ.

$$\frac{d\vec L_0}{dt}=\sum\vec M_0$$

Với dòng chảy qua bánh công tác:

$$M_0=\rho Q(u_2r_2\cos\alpha_2-u_1r_1\cos\alpha_1)$$

$r_1$, $r_2$ là bán kính ở chỗ vào, chỗ ra; $\alpha_1$, $\alpha_2$ là góc giữa vận tốc và phương tiếp tuyến. Mômen lên trục tuabin là $M_0'=-M_0$, công suất $N=\eta M_0'\Omega$.`, 'Euler1'),
  L(26, 'ms', 'Chảy tầng, chảy rối và số Reynolds', 'c5', '4, 5', T`Phân biệt chảy tầng và chảy rối. Viết công thức và nêu ý nghĩa của số Reynolds. Số Reynolds tới hạn trong ống tròn là bao nhiêu?`,
  T`- **Chảy tầng (laminar):** các đường dòng trơn, chất lỏng chảy thành từng lớp có trật tự, không trộn vào nhau.
- **Chảy rối (turbulent):** vận tốc dao động, các phần tử chuyển động hỗn loạn, trộn vào nhau.
- **Chảy quá độ (transitional):** lúc tầng lúc rối.

**Số Reynolds** là tỉ số giữa lực quán tính và lực nhớt:

$$Re=\frac{vd}\nu=\frac{\rho vd}\mu$$

$v$ là vận tốc trung bình, $d$ là đường kính ống, $\nu$ là độ nhớt động học.

Trong ống tròn, số Reynolds tới hạn là **2320**: $Re<2320$ chảy tầng, $Re>2320$ chảy rối.`, 'Tangroi'),
  L(27, 'ms', 'Tổn thất năng lượng', 'c5', '7 đến 14', T`(Đề thi cũ, câu 1 ý 7) Nguyên nhân gây tổn thất năng lượng trong dòng chảy là gì? Viết công thức xác định tổn thất dọc đường và tổn thất cục bộ.`,
  T`**Nguyên nhân:**

1. Độ nhớt của chất lỏng, gây ma sát giữa các lớp chảy và với thành ống.
2. Thay đổi đột ngột tiết diện ống hoặc hướng dòng chảy (van, cút, chỗ mở rộng, thu hẹp).
3. Trạng thái chảy: chảy rối mất nhiều hơn chảy tầng.

**Tổng tổn thất:** $h_w=\sum h_d+\sum h_c$.

**Tổn thất dọc đường (major loss)**, công thức Darcy–Weisbach:

$$h_d=\lambda\frac ld\frac{v^2}{2g}$$

$\lambda$: hệ số ma sát, phụ thuộc $Re$ và độ nhám; $l$, $d$: chiều dài và đường kính ống (m); $v$: vận tốc trung bình (m/s). Chảy tầng $\lambda=64/Re$, chảy rối tra đồ thị Nikuradse hoặc Moody.

**Tổn thất cục bộ (minor loss)**, công thức Weisbach:

$$h_c=\zeta\frac{v^2}{2g}$$

$\zeta$: hệ số tổn thất cục bộ, xác định bằng thí nghiệm. Ví dụ mở rộng đột ngột từ $\omega$ sang $\Omega$: $\zeta_1=\left(1-\frac\omega\Omega\right)^2$, tính theo vận tốc ống nhỏ.`),
  L(28, 'ms', 'Chảy tầng trong ống tròn', 'c5', '19 đến 26', T`Lập công thức phân bố vận tốc của dòng chảy tầng ổn định trong ống tròn nằm ngang. Suy ra lưu lượng (định luật Hagen–Poiseuille), vận tốc trung bình và hệ số ma sát λ.`,
  T`Xét khối trụ bán kính $r$, dài $l$. Chênh áp hai đầu cân bằng với ma sát ở mặt bên:

$$(p_1-p_2)\pi r^2=\tau\cdot2\pi rl\Rightarrow\tau=\frac{\Delta p\,r}{2l}$$

Thay $\tau=-\mu\dfrac{du}{dr}$ rồi tích phân, dùng $u=0$ tại $r=r_0$:

$$u=\frac{\Delta p}{4\mu l}(r_0^2-r^2)\qquad u_{max}=\frac{\Delta p}{4\mu l}r_0^2$$

**Lưu lượng:**

$$Q=\int_0^{r_0}u\,2\pi r\,dr=\frac\pi2r_0^2u_{max}=\frac{\pi r_0^4\Delta p}{8\mu l}$$

**Vận tốc trung bình:** $v=\dfrac Q\omega=\dfrac{u_{max}}2$.

**Hệ số ma sát:** $h_d=\dfrac{\Delta p}\gamma=\dfrac{8\mu lv}{\gamma r_0^2}=\dfrac{64}{Re}\dfrac ld\dfrac{v^2}{2g}$, so với Darcy–Weisbach được $\lambda=\dfrac{64}{Re}$.`),
  L(29, 'ms', 'Chảy rối, chiều dài xáo trộn Prandtl', 'c5', '15 đến 18', T`Nêu cấu trúc dòng chảy rối trong ống. Viết vận tốc tức thời và ứng suất tiếp của dòng rối theo giả thiết Prandtl.`,
  T`**Cấu trúc:** sát thành là lớp mỏng chảy tầng dày $\delta_T=\dfrac{30d}{Re\sqrt\lambda}$, tiếp theo là lớp quá độ, ở giữa là lõi rối.

**Vận tốc tức thời:** $u=\bar u+u'$, với $\bar u=\dfrac1T\int_0^Tu\,dt$ là vận tốc trung bình theo thời gian, $u'$ là vận tốc dao động.

**Ứng suất tiếp** gồm phần nhớt và phần rối:

$$\tau=\tau_l+\tau_t=\mu\frac{d\bar u}{dy}+\varepsilon\frac{d\bar u}{dy}\qquad\varepsilon=\rho l^2\frac{d\bar u}{dy}$$

$l=ky$ là chiều dài xáo trộn (mixing length), $y$ là khoảng cách tới thành. Trong lõi rối $\varepsilon\gg\mu$ nên $\tau\approx\tau_t$.

**Phân bố vận tốc:** $\bar u=\bar u_{max}-\dfrac{u_*}k\ln\dfrac ry$ với vận tốc ma sát $u_*=\sqrt{\tau/\rho}$. Vận tốc trung bình $v=0.825\,\bar u_{max}$.`),
  L(30, 'ms', 'Chảy tầng trong khe hẹp, bôi trơn', 'c5', '27 đến 36', T`Lập công thức phân bố vận tốc và lưu lượng của dòng chảy tầng giữa hai tấm phẳng song song đứng yên. Nếu tấm trên chạy với vận tốc u₁ thì sao?`,
  T`Dòng ổn định, đều, một phương, bỏ qua lực khối, Navier–Stokes còn:

$$\frac{d^2u}{dy^2}=\frac1\mu\frac{dp}{dx}\Rightarrow u=\frac1{2\mu}\frac{dp}{dx}y^2+c_1y+c_2$$

**Hai tấm đứng yên:** $u=0$ tại $y=0$ và $y=h$ nên $c_2=0$, $c_1=-\frac1{2\mu}\frac{dp}{dx}h$:

$$u=-\frac1{2\mu}\frac{dp}{dx}y(h-y)\qquad u_{max}=-\frac{h^2}{8\mu}\frac{dp}{dx}$$

$$Q=\int_0^hub\,dy=-\frac{bh^3}{12\mu}\frac{dp}{dx}\qquad v=\frac Q{bh}=\frac23u_{max}$$

**Tấm trên chạy với $u_1$ (dòng Couette):**

$$u=\frac{u_1}hy-\frac1{2\mu}\frac{dp}{dx}y(h-y)\qquad Q=\frac{bu_1h}2-\frac{bh^3}{12\mu}\frac{dp}{dx}$$

Khi $dp/dx=0$, lực cản lên tấm là $T=\mu\dfrac{u_1}hS$. Đây là cơ sở của lý thuyết bôi trơn thủy động.`),
  L(31, 'kn', 'Vận tốc âm thanh và số Mach', 'c6', '10, 11', T`Định nghĩa vận tốc âm thanh và số Mach. Viết công thức. Phân loại dòng khí theo số Mach.`,
  T`**Vận tốc âm thanh** là vận tốc lan truyền của một xung áp suất rất nhỏ trong lưu chất đứng yên:

$$a=\sqrt{\frac{dp}{d\rho}}$$

Quá trình đoạn nhiệt $p=C\gamma^k$:

$$a=\sqrt{\frac{kgp}\gamma}=\sqrt{kgRT}$$

Không khí ở 15 °C (288 K), $k=1.4$: $a\approx340$ m/s, slide ghi 341 m/s.

**Số Mach** là tỉ số giữa vận tốc dòng và vận tốc âm thanh: $M=v/a$.

- $M<1$: dưới âm (subsonic).
- $M=1$: bằng âm (sonic).
- $M>1$: trên âm (supersonic), sóng dồn lại thành hình nón Mach.`, 'Mach'),
  L(32, 'kn', 'Thông số dừng và thông số tới hạn', 'c6', '13 đến 15', T`Thế nào là thông số dừng, thông số tới hạn của dòng khí? Viết quan hệ với số Mach. Tính các tỉ số tới hạn khi k = 1,4.`,
  T`**Thông số dừng (stagnation)** $T_0$, $p_0$, $\rho_0$: giá trị tại chỗ khí bị hãm về vận tốc bằng 0 theo quá trình đoạn nhiệt.

$$\frac{T_0}T=1+\frac{k-1}2M^2$$

$$\frac{p_0}p=\left(1+\frac{k-1}2M^2\right)^{\frac k{k-1}}\qquad\frac{\rho_0}\rho=\left(1+\frac{k-1}2M^2\right)^{\frac1{k-1}}$$

**Thông số tới hạn (critical)** $T^*$, $p^*$, $\rho^*$: giá trị tại chỗ $M=1$. Thay $M=1$ vào trên:

$$T^*=\frac2{k+1}T_0\quad p^*=\left(\frac2{k+1}\right)^{\frac k{k-1}}p_0\quad\rho^*=\left(\frac2{k+1}\right)^{\frac1{k-1}}\rho_0$$

Với $k=1.4$: $T^*=0.833T_0$, $p^*=0.528p_0$, $\rho^*=0.634\rho_0$.`),
  L(33, 'kn', 'Tăng tốc dòng khí bằng cách nào', 'c6', '16 đến 21', T`Viết quan hệ giữa thay đổi vận tốc và thay đổi tiết diện của dòng khí. Muốn tăng tốc dòng khí dưới âm và trên âm thì ống phải có hình dạng thế nào? Nêu các cách tăng tốc khác.`,
  T`$$(M^2-1)\frac{dv}v=\frac{d\omega}\omega$$

Muốn $dv>0$:

| Dòng | Dấu của $M^2-1$ | Tiết diện |
|---|---|---|
| $M<1$ | âm | $d\omega<0$, ống thu hẹp |
| $M=1$ | bằng 0 | $d\omega=0$, chỗ hẹp nhất |
| $M>1$ | dương | $d\omega>0$, ống mở rộng |

Vì vậy muốn đưa khí từ dưới âm lên trên âm phải dùng ống **thu hẹp rồi mở rộng**.

**Các cách khác, tiết diện không đổi:**

- Thay đổi lưu lượng: $(M^2-1)\frac{dv}v=-\frac{dG}G$. Dưới âm thì cấp thêm khí, trên âm thì hút khí ra.
- Trao đổi nhiệt: dưới âm thì cấp nhiệt, trên âm thì lấy nhiệt ra.
- Ma sát: làm dòng dưới âm nhanh lên và dòng trên âm chậm lại, đều tiến về $M=1$.`, 'Laval'),
  L(34, 'do', 'Đường ống nối tiếp và song song', 'c6', '24 đến 30', T`Phân biệt ống dài và ống ngắn. Viết quan hệ về lưu lượng và tổn thất của đường ống nối tiếp, đường ống song song.`,
  T`- **Ống dài:** tổn thất cục bộ nhỏ hơn 10% tổng tổn thất, bỏ qua được.
- **Ống ngắn:** tổn thất cục bộ lớn hơn 10%, phải tính cả hai loại.

Tổn thất của một ống viết gọn thành $H_i=S_iQ_i^2$ với

$$S_i=\left(\lambda_i\frac{l_i}{d_i}+\sum\zeta\right)\frac8{\pi^2d_i^4g}$$

**Nối tiếp (series):** lưu lượng như nhau, tổn thất cộng lại.

$$Q=Q_1=Q_2=\dots\qquad H=H_1+H_2+\dots=Q^2\sum S_i$$

**Song song (parallel):** lưu lượng cộng lại, tổn thất như nhau.

$$Q=Q_1+Q_2+\dots\qquad H=H_1=H_2=\dots$$

nên $S_1Q_1^2=S_2Q_2^2$ và $Q=\left(1+\sqrt{\frac{S_1}{S_2}}+\dots\right)Q_1$.`, 'Noi'),
  L(35, 'do', 'Va đập thủy lực', 'c6', '38 đến 40', T`Hiện tượng va đập thủy lực (water hammer) là gì? Viết công thức độ tăng áp suất. Nêu các biện pháp phòng tránh.`,
  T`**Hiện tượng:** nước đang chảy trong ống mà van ở cuối ống đóng đột ngột thì vận tốc giảm nhanh, sinh xung lực làm áp suất tăng vọt. Sóng áp suất chạy đi chạy lại dọc ống, gây rung, tiếng ồn, có thể làm rò rỉ hoặc vỡ ống.

**Độ tăng áp suất:**

$$\Delta p=p_1-p=\rho a(v-v_1)\qquad a=\frac{\sqrt{K/\rho}}{\sqrt{1+\dfrac D\delta\dfrac KE}}$$

$v$, $v_1$: vận tốc trước và sau khi đóng van; $a$: vận tốc truyền sóng; $K$: môđun đàn hồi của chất lỏng; $E$: môđun đàn hồi của ống; $D$, $\delta$: đường kính trong và bề dày ống.

**Phòng tránh:**

- Đóng mở van từ từ.
- Tăng đường kính ống để giảm vận tốc.
- Dùng vật liệu ống có môđun đàn hồi nhỏ hơn.
- Lắp van an toàn, tháp điều áp, bình tích áp.`, 'Vadap'),
  L(36, 'tn', 'Tính đồng nhất thứ nguyên và định lý Pi', 'c6', '46 đến 55', T`Phát biểu định luật đồng nhất thứ nguyên và kiểm tra với phương trình Bernoulli. Phát biểu định lý Pi của Buckingham và nêu các bước áp dụng.`,
  T`**Đồng nhất thứ nguyên:** mọi số hạng cộng với nhau trong một phương trình phải có cùng thứ nguyên.

Kiểm tra $z+\dfrac p\gamma+\dfrac{u^2}{2g}=C$:

$$[z]=L\qquad\left[\frac p\gamma\right]=\frac{mL^{-1}t^{-2}}{mL^{-2}t^{-2}}=L\qquad\left[\frac{u^2}{2g}\right]=\frac{L^2t^{-2}}{Lt^{-2}}=L$$

Ba số hạng đều có thứ nguyên chiều dài, nên $C$ cũng có thứ nguyên $L$.

**Định lý Pi:** phương trình đồng nhất thứ nguyên có $n+1$ đại lượng, dùng $k$ thứ nguyên cơ bản, thì viết được thành quan hệ giữa $n-k+1$ số không thứ nguyên: $\Pi=f(\Pi_1,\dots,\Pi_{n-k})$.

**Các bước:**

1. Liệt kê các đại lượng.
2. Viết thứ nguyên của từng đại lượng.
3. Xác định $k$ và số lượng $\Pi$.
4. Chọn $k$ đại lượng lặp lại.
5. Ghép từng đại lượng còn lại với các đại lượng lặp lại, chọn số mũ để hết thứ nguyên.
6. Viết quan hệ cuối cùng và kiểm tra.`),
  L(37, 'tn', 'Các điều kiện đồng dạng, số Re, Fr, Eu', 'c6', '56 đến 60', T`Nêu các điều kiện để mô hình đồng dạng với nguyên hình. Viết và nêu ý nghĩa của các số Reynolds, Froude, Euler.`,
  T`**Ba điều kiện:**

- **Đồng dạng hình học:** mọi kích thước tương ứng cùng tỉ lệ, $k_L=L_n/L_m$.
- **Đồng dạng động học:** vận tốc tại các điểm tương ứng cùng phương và cùng tỉ lệ, $v_n/v_m=k_Lk_T^{-1}$.
- **Đồng dạng động lực học:** mọi lực tương ứng cùng tỉ lệ, $F_n/F_m=k_\rho k_L^4k_T^{-2}$.

Chữ $n$ là nguyên hình, $m$ là mô hình. Đồng dạng hoàn toàn khi có đủ cả ba.

**Các số không thứ nguyên** phải bằng nhau giữa mô hình và nguyên hình:

$$Re=\frac{F_{qt}}{F_{ms}}=\frac{vL}\nu\qquad Fr=\frac{F_{qt}}G=\frac{v^2}{gL}\qquad Eu=\frac P{F_{qt}}=\frac p{\rho v^2}$$

- Reynolds: lực quán tính so với lực nhớt.
- Froude: lực quán tính so với trọng lực.
- Euler: áp lực so với lực quán tính.`),
  ]);

  /* ===== Chương 2: áp suất và ống đo áp ===== */
  STUDY.essay('BDKTTK', [
  B('s5', 'ap', 'Bể nhiều ngăn thông đáy', 12, T`Bể nước có các ngăn thông nhau ở đáy, ngăn ngoài cùng bên trái hở ra khí quyển. Tìm áp suất dư tại các mặt nước A, B, C, D và tại đáy E, F.`,
  T`Cùng một khối nước nối liền nên so độ cao với mặt hở (áp suất dư bằng 0): thấp hơn thì cộng, cao hơn thì trừ.

- A thấp hơn mặt hở $2+4=6$ m: $p_A=9.81\cdot6=58.9$ kPa.
- B cao hơn 2 m: $p_B=-9.81\cdot2=-19.6$ kPa.
- C thấp hơn 2 m: $p_C=9.81\cdot2=19.6$ kPa.
- D cao hơn $2+4=6$ m: $p_D=-58.9$ kPa.
- E và F cùng ở đáy, thấp hơn mặt hở $6+3=9$ m: $p_E=p_F=88.3$ kPa.

Khí trong một ngăn coi như có áp suất đều, nên áp suất mặt nước cũng là áp suất khí của ngăn đó. Số âm là chân không.`),
  B('s6', 'ap', 'Bốn lớp chất lỏng, tìm tỉ trọng', 8, T`Bể hở chứa bốn lớp: dầu SAE 30 có $\delta=0.89$ dày 1.5 m, nước dày 2.5 m, dầu ô liu dày 2.9 m, thủy ngân $\delta=13.6$ dày 0.4 m. Áp suất dư ở đáy là 130 kPa. Tìm tỉ trọng của dầu ô liu.`,
  T`Áp suất đáy bằng tổng áp suất do từng lớp gây ra:

$$130=9.81(0.89\cdot1.5+1\cdot2.5+\delta\cdot2.9+13.6\cdot0.4)$$

$$13.252=1.335+2.5+2.9\delta+5.44\Rightarrow\delta=\frac{3.977}{2.9}=1.37$$

Dầu ô liu thật có tỉ trọng khoảng 0.92. Số 1.37 là do số liệu của đề, cách làm vẫn đúng.`),
  B('s8', 'ap', 'Ống dầu nối hai bể', 8, T`Ống dẫn dầu $\delta=0.85$ nối bể hở bên trái với bể kín bên phải. A là điểm cao nhất trong ống, B là mặt dầu trong bể kín. Tìm áp suất tại A và B theo mét cột nước.`,
  T`Dầu đứng yên và nối liền. Mặt dầu bể trái có áp suất dư bằng 0.

$$\frac{p_A}{\gamma_n}=-0.85(0.6+2.2)=-2.38\text{ m}$$

$$\frac{p_B}{\gamma_n}=-0.85\cdot0.6=-0.51\text{ m}$$

Đổi ra kPa: $p_A=-23.3$ kPa, $p_B=-5.0$ kPa. Cả hai đều là chân không.`),
  B('s9', 'ap', 'Hai ống đo áp ở thành bể', 8, T`Bể hở chứa chất lỏng A ($\delta=0.72$) từ độ cao 0.3 m tới 2 m và chất lỏng B ($\delta=2.36$) từ 0 tới 0.3 m. Tìm mực chất lỏng trong ống đo A và ống đo B.`,
  T`**Ống A** chỉ chứa chất lỏng A, thông với lớp A, nên mực trong ống bằng mực trong bể: **2 m**.

**Ống B** chỉ chứa chất lỏng B. Áp suất tại mặt phân cách (độ cao 0.3 m) do lớp A gây ra:

$$0.72\gamma_n(2-0.3)=2.36\gamma_nh\Rightarrow h=\frac{0.72\cdot1.7}{2.36}=0.519\text{ m}$$

Mực trong ống B ở độ cao $0.3+0.519=0.819$ m.`),
  B('s12', 'ap', 'Bể kín có nước và thủy ngân', 10, T`Bể kín có khí ở trên, áp suất tuyệt đối 175 kPa. Phần dưới bên trái là thủy ngân cao 70 cm, còn lại là nước. Đồng hồ A ở đáy phía thủy ngân chỉ áp suất tuyệt đối 290 kPa. Tìm chiều cao nước $h$ phía trên mặt thủy ngân và áp suất tại B ở đáy phía nước.`,
  T`Đi từ mặt nước xuống A, qua $h$ mét nước rồi 0.7 m thủy ngân:

$$290=175+9.81h+13.6\cdot9.81\cdot0.7$$

$$h=\frac{290-175-93.4}{9.81}=2.20\text{ m}$$

Đi từ mặt nước xuống B, chỉ có nước:

$$p_B=175+9.81(2.203+0.7)=203.5\text{ kPa (tuyệt đối)}$$`),
  B('s13', 'ap', 'Ống chữ U hở, hai chất lỏng', 8, T`Bình A chứa chất lỏng 1 có $\gamma_1=8.62$ kN/m³, nối với ống chữ U chứa chất lỏng 2 có $\gamma_2=15.57$ kN/m³, đầu kia hở. Áp suất khí quyển 101.3 kPa. Tìm áp suất tuyệt đối tại A.`,
  T`Mặt phân cách hai chất lỏng thấp hơn A 12 cm. Hai điểm cùng độ cao này ở hai nhánh có áp suất bằng nhau:

$$p_A+\gamma_1\cdot0.12=p_{atm}+\gamma_2\cdot0.35$$

$$p_A=101.3+15.57\cdot0.35-8.62\cdot0.12$$

$$p_A=101.3+5.45-1.03=105.7\text{ kPa}$$

Áp suất dư tại A là 4.4 kPa.`),
  B('s15', 'ap', 'Hai ống chữ U thủy ngân nối tiếp', 10, T`Hai ống nước A và B nối qua hai ống chữ U chứa thủy ngân ($\delta=13.6$), giữa hai ống chữ U là nước. Tìm độ chênh áp suất $p_A-p_B$.`,
  T`Đi từ A tới B, xuống cộng, lên trừ, tính theo mét cột nước:

| Đoạn | Chất | Thay đổi |
|---|---|---|
| xuống 6 m | nước | $+6$ |
| lên 4 m | thủy ngân | $-4\cdot13.6=-54.4$ |
| xuống 2 m | nước | $+2$ |
| lên 3 m | thủy ngân | $-3\cdot13.6=-40.8$ |
| lên 1 m | nước | $-1$ |

$$\frac{p_A}\gamma+6-54.4+2-40.8-1=\frac{p_B}\gamma$$

$$p_A-p_B=88.2\cdot9.81=865.2\text{ kPa}$$`),
  B('s16', 'ap', 'Ống chữ U ngược chứa dầu', 8, T`Hai ống nước A và B nối bằng ống chữ U ngược, phần trên chứa dầu $\delta=0.8$. B cao hơn A 1.5 m. Tìm $p_A-p_B$.`,
  T`Mặt nước nhánh trái cao hơn A 1.2 m, cột dầu phía trên nhánh trái cao 0.8 m tính tới mặt nước nhánh phải. Mặt nước nhánh phải cao hơn A $1.2+0.8=2.0$ m, tức là cao hơn B 0.5 m.

$$p_A-\gamma\cdot1.2-0.8\gamma\cdot0.8+\gamma\cdot0.5=p_B$$

$$p_A-p_B=9.81(1.2+0.64-0.5)=9.81\cdot1.34=13.15\text{ kPa}$$`),
  B('s17', 'ap', 'Ống đo áp có năm chất', 12, T`Ống A chứa benzen ($\delta=0.88$), tiếp theo là thủy ngân ($\delta=13.6$), dầu hỏa ($\delta=0.82$), nước, rồi khí ($\gamma=11.8$ N/m³) ở B. Tìm $p_A-p_B$.`,
  T`Lấy mặt thủy ngân nhánh trái làm mốc 0. Các mặt còn lại: thủy ngân nhánh phải ở $+9$ cm, mặt trên của nước bên trái ở $+41$ cm, mặt nước bên phải ở $+15$ cm, B ở $+25$ cm.

Đi từ A tới B, tính theo mét cột nước:

- Xuống 0.21 m benzen: $+0.88\cdot0.21=+0.1848$
- Lên 0.09 m thủy ngân: $-13.6\cdot0.09=-1.2240$
- Lên $0.41-0.09=0.32$ m dầu hỏa: $-0.82\cdot0.32=-0.2624$
- Xuống $0.41-0.15=0.26$ m nước: $+0.26$
- Lên 0.10 m khí: $-0.0012$, gần như bằng 0

$$\frac{p_A-p_B}{\gamma}=1.2240+0.2624+0.0012-0.1848-0.26=1.043\text{ m}$$

$$p_A-p_B=9.81\cdot1.043=10.2\text{ kPa}$$`),
  B('s18', 'ap', 'Ống chữ U ngược, tìm chiều cao cột nước', 10, T`Bình A chứa nước, bình B chứa thủy ngân, B thấp hơn A 34 cm. Hai bình nối bằng ống chữ U ngược, phần trên là dầu đỏ $\delta=0.827$. Biết $p_B-p_A=97.4$ kPa. Tìm chiều cao $H$ của cột nước.`,
  T`Đi từ A lên $H$ mét nước, lên 0.17 m dầu, sang phải rồi xuống thủy ngân tới B:

$$p_A-\gamma H-0.827\gamma\cdot0.17+13.6\gamma(0.17+H+0.34)=p_B$$

Chia cho $\gamma$:

$$\frac{97.4}{9.81}=12.6H-0.1406+6.936$$

$$H=\frac{9.929+0.1406-6.936}{12.6}=0.249\text{ m}\approx24.9\text{ cm}$$`),
  B('s19', 'ap', 'Bể nước, thủy ngân và dầu', 10, T`Bể nước hở ($p_0=101.3$ kPa) nối qua ống chứa thủy ngân ($\delta=13.6$) tới bình dầu A ($\delta=0.83$). Tìm áp suất tuyệt đối tại A.`,
  T`Mặt nước cao hơn miệng ống 600 mm. Mặt phân cách nước và thủy ngân (B) cao hơn miệng ống 200 mm, nên B thấp hơn mặt nước 400 mm:

$$p_B=101.3+9.81\cdot0.4=105.2\text{ kPa}$$

C là mặt phân cách thủy ngân và dầu, cao hơn B 140 mm:

$$p_C=105.2-13.6\cdot9.81\cdot0.14=86.5\text{ kPa}$$

A thấp hơn C là $140+90=230$ mm, trong dầu:

$$p_A=86.5+0.83\cdot9.81\cdot0.23=88.4\text{ kPa (tuyệt đối)}$$`),
  B('s20', 'ap', 'Bể kín có dầu và nước, ống thủy ngân', 8, T`Bể kín có khí áp suất dư 30 kPa, dầu $\delta=0.82$ từ độ cao 2 m tới 5 m, nước từ 0 tới 2 m. Đáy bể nối với ống chữ U thủy ngân hở. Mặt thủy ngân nhánh bên bể thấp hơn đáy bể 1 m. Tìm chiều cao $y$ của cột thủy ngân.`,
  T`Áp suất tại mặt thủy ngân nhánh bên bể: khí, 3 m dầu, $2+1=3$ m nước.

$$p=30+9.81(0.82\cdot3+3)=83.6\text{ kPa}$$

Bên kia là cột thủy ngân cao $y$, đầu hở:

$$y=\frac{83.6}{13.6\cdot9.81}=0.626\text{ m}$$`),
  B('p1', 'ap', 'Ống nước và ống dầu', 10, T`Ống nước A nối với ống dầu B ($\delta=0.88$) qua ống chứa thủy ngân ($\delta=13.5$) và glycerin ($\delta=1.26$). Tìm độ chênh áp suất giữa hai ống.`,
  T`Đi từ A tới B, tính theo mét cột nước:

- Xuống 55 cm nước: $+0.55$
- Xuống 20 cm thủy ngân: $+13.5\cdot0.20=+2.70$
- Lên $20+12+10=42$ cm glycerin: $-1.26\cdot0.42=-0.529$
- Xuống 10 cm dầu: $+0.88\cdot0.10=+0.088$

$$\frac{p_B-p_A}{\gamma}=0.55+2.70-0.529+0.088=2.809\text{ m}$$

$$p_B-p_A=9.81\cdot2.809=27.6\text{ kPa}$$

Áp suất ở ống dầu lớn hơn 27.6 kPa.`),
  B('p2', 'ap', 'Ống thủy ngân đặt nghiêng', 10, T`Hai bể nước A và B nối bằng ống thủy ngân ($\delta=13.6$) có nhánh nghiêng. Độ chênh áp suất giữa hai bể là 20 kPa. Cột thủy ngân dài 26.8 cm dọc theo ống, ứng với độ cao $2a$. Tìm $a$ và góc $\theta$.`,
  T`Đi từ A: xuống $a$ trong nước, xuống $2a$ trong thủy ngân, lên $a$ trong nước tới B:

$$p_A+\gamma a+13.6\gamma\cdot2a-\gamma a=p_B$$

Hai cột nước bằng nhau nên triệt tiêu:

$$a=\frac{p_B-p_A}{2\cdot13.6\gamma}=\frac{20}{2\cdot13.6\cdot9.81}=0.0750\text{ m}=7.50\text{ cm}$$

Cột nghiêng dài 26.8 cm, cao $2a=15.0$ cm:

$$\sin\theta=\frac{15.0}{26.8}=0.559\Rightarrow\theta=34.0°$$`),

  /* ===== Chương 2: áp lực lên mặt phẳng ===== */
  B('s24', 'pl', 'Tấm tam giác thẳng đứng', 12, T`Tấm tam giác cân đặt thẳng đứng trong nước, đỉnh A ngang mặt nước, cao 1 m, đáy 1.5 m. Tấm quay quanh bản lề A, tựa vào B ở đáy. Tìm áp lực nước lên tấm và phản lực tại B.`,
  T`Trọng tâm cách đỉnh $\frac23h$, nên $h_C=\frac23$ m. Diện tích $S=\frac12\cdot1.5\cdot1=0.75$ m².

$$P=\gamma h_CS=9.81\cdot\frac23\cdot0.75=4.905\text{ kN}$$

Điểm đặt, với $I_C=\dfrac{bh^3}{36}=\dfrac{1.5}{36}=0.04167$ m⁴:

$$h_D=\frac23+\frac{0.04167}{0.6667\cdot0.75}=0.667+0.083=0.75\text{ m}$$

Lấy mômen quanh A:

$$R_B\cdot1=P\cdot0.75\Rightarrow R_B=3.68\text{ kN}$$`),
  B('s28', 'pl', 'Tấm chữ nhật nghiêng 30°', 10, T`Tấm chữ nhật 2 m x 3 m nằm trên thành nghiêng 30°, cạnh 2 m dọc theo dốc. Mép trên sâu 4 m. Tìm áp lực nước và điểm đặt.`,
  T`Độ sâu trọng tâm: $h_C=4+1\cdot\sin30°=4.5$ m. Diện tích $S=6$ m².

$$P=9.81\cdot4.5\cdot6=264.9\text{ kN}$$

Đo dọc theo dốc: $y_C=\dfrac{4.5}{\sin30°}=9$ m, $I_C=\dfrac{3\cdot2^3}{12}=2$ m⁴.

$$y_D=9+\frac2{9\cdot6}=9.037\text{ m}\qquad h_D=9.037\sin30°=4.519\text{ m}$$

Tâm áp lực thấp hơn trọng tâm 3.7 cm, đo dọc theo tấm.`),
  B('s29', 'pl', 'Nắp tròn trên thành nghiêng 60°', 10, T`Nắp tròn đường kính 1 m nằm trên thành nghiêng 60°, điểm cao nhất của nắp sâu 1.5 m. Tìm áp lực nước và điểm đặt.`,
  T`$$h_C=1.5+0.5\sin60°=1.933\text{ m}\qquad S=\frac{\pi\cdot1^2}4=0.785\text{ m}^2$$

$$P=9.81\cdot1.933\cdot0.785=14.89\text{ kN}$$

Dọc theo thành: $y_C=\dfrac{1.933}{\sin60°}=2.232$ m. Với hình tròn $\dfrac{I_C}S=\dfrac{d^2}{16}$:

$$y_D=2.232+\frac{1^2}{16\cdot2.232}=2.260\text{ m}\qquad h_D=2.260\sin60°=1.957\text{ m}$$`),
  B('s31', 'pl', 'Cửa nghiêng AB tựa vào tường', 18, T`Cửa AB rộng 2 m chắn chất lỏng có $\delta=1.02$. B ở đáy, sâu 8 m. A cao hơn B 1 m và cách B 1.2 m theo phương ngang, tựa vào tường nhẵn thẳng đứng. Tìm áp lực lên cửa và phản lực tại A, B.`,
  T`*Lời đề trong tệp bài tập nói cửa quay quanh A, nhưng hình lại vẽ bản lề ở B và A tựa tường. App giải theo hình. Nên hỏi lại thầy.*

Chiều dài cửa $L=\sqrt{1^2+1.2^2}=1.562$ m, $S=3.124$ m², $h_C=8-0.5=7.5$ m.

$$P=1.02\cdot9.81\cdot7.5\cdot3.124=234.4\text{ kN}$$

Điểm đặt: $\sin\theta=\frac1{1.562}$, $y_C=\dfrac{7.5}{\sin\theta}=11.71$ m.

$$y_D-y_C=\frac{L^2}{12y_C}=0.0174\text{ m}\Rightarrow BD=\frac{1.562}2-0.0174=0.764\text{ m}$$

**Mômen quanh B:** tường nhẵn nên $A_x$ nằm ngang, cách B 1 m theo phương đứng.

$$A_x\cdot1=234.4\cdot0.764\Rightarrow A_x=179.0\text{ kN}$$

**Cân bằng lực:** $P$ vuông góc với cửa nên $P_x=P\cdot\frac1{1.562}=150.1$ kN sang phải, $P_y=P\cdot\frac{1.2}{1.562}=180.1$ kN xuống dưới.

$$B_x=179.0-150.1=29.0\text{ kN (sang phải)}$$

$$B_y=180.1\text{ kN (lên trên)}$$

$$B=\sqrt{29.0^2+180.1^2}=182.4\text{ kN}$$`),
  B('s33', 'pl', 'Cửa giữa nước ngọt và nước biển', 15, T`Cửa AB cao 5 m, rộng 3 m, bản lề ở mép trên A, mép dưới B có gờ chặn. Bên trái là nước ngọt sâu 4 m, bên phải là nước biển ($\delta=1.025$) sâu $h$. Tìm $h$ để cửa bắt đầu mở.`,
  T`Lúc bắt đầu mở, gờ chặn không còn lực. Mômen của hai áp lực quanh A bằng nhau.

**Nước ngọt:** $P_1=9.81\cdot2\cdot(4\cdot3)=235.4$ kN. Điểm đặt cách đáy $\frac43$ m, cách A $5-\frac43=3.667$ m.

$$M_1=235.4\cdot3.667=863.3\text{ kN·m}$$

**Nước biển:** $P_2=1.025\cdot9.81\cdot\dfrac h2\cdot3h=15.08h^2$, cách A $5-\frac h3$.

$$15.08h^2\left(5-\frac h3\right)=863.3$$

Thử dần: $h=3.9$ được 848.8; $h=4$ được 884.9. Kết quả $h=3.94$ m.`),
  B('s35', 'pl', 'Cửa quay quanh trục giữa', 12, T`Cửa ABC thẳng đứng, rộng 3 m, AB = BC = 2 m, quay quanh B. Mặt nước cao hơn B 8 m.

1. Tìm lực $P$ đặt ở C để giữ cửa.
2. Làm lại khi cửa là hình tròn bán kính 2 m, tâm ở B.`,
  T`Trọng tâm cửa trùng với B nên $h_C=8$ m. Áp lực đặt thấp hơn B một đoạn $e=\dfrac{I_C}{h_CS}$, làm nửa dưới muốn mở ra.

**1. Cửa chữ nhật** 4 m x 3 m: $S=12$ m², $I_C=\dfrac{3\cdot4^3}{12}=16$ m⁴.

$$F=9.81\cdot8\cdot12=941.8\text{ kN}\qquad e=\frac{16}{8\cdot12}=0.1667\text{ m}$$

$$P\cdot2=941.8\cdot0.1667\Rightarrow P=78.5\text{ kN}$$

**2. Cửa tròn** $R=2$ m: $S=4\pi=12.57$ m², $I_C=\dfrac{\pi R^4}4=12.57$ m⁴.

$$F=986.2\text{ kN}\qquad e=\frac{12.57}{8\cdot12.57}=0.125\text{ m}$$

$$P=\frac{986.2\cdot0.125}2=61.6\text{ kN}$$

Nhân ra thì $Fe=\gamma I_C$, không phụ thuộc độ sâu. Nước sâu bao nhiêu $P$ cũng như vậy.`),
  B('s36', 'pl', 'Lực kéo cửa van phẳng', 15, T`Cửa van cao $a=3$ m, rộng $b=2$ m, dày 0.2 m, trọng lượng riêng 76518 N/m³. Nước trước cửa sâu $h_1=5$ m, sau cửa sâu $h_2=2$ m. Hệ số ma sát ở rãnh cửa $f=0.2$. Tìm áp lực nước và lực $T$ để bắt đầu kéo cửa lên.`,
  T`**Trước cửa:** nước ngập cả cửa, $h_C=5-1.5=3.5$ m.

$$P_1=9.81\cdot3.5\cdot(3\cdot2)=206.0\text{ kN}$$

**Sau cửa:** nước chỉ cao 2 m.

$$P_2=9.81\cdot1\cdot(2\cdot2)=39.2\text{ kN}$$

$$P=P_1-P_2=166.8\text{ kN}$$

**Trọng lượng cửa:** $G=76518\cdot3\cdot2\cdot0.2=91.8$ kN.

**Lực kéo** thắng trọng lượng và ma sát:

$$T=G+fP=91.8+0.2\cdot166.8=125.2\text{ kN}$$

*Tệp bài tập in 76518 kg/m³, phải là N/m³ mới đúng với thép. Lời giải bỏ qua lực đẩy của nước lên đáy cửa.*`),
  B('s37', 'pl', 'Cửa tự mở theo mực nước', 15, T`Cửa vuông cạnh 1.5 m, khối lượng 1000 kg, treo ở trục O cách mép trên 0.3 m, nghiêng 10° so với phương đứng, mép dưới tì vào ngưỡng. Tìm chiều sâu nước $h$ để cửa bắt đầu mở.`,
  T`Lúc bắt đầu mở, mômen của trọng lượng và của áp lực nước quanh O bằng nhau.

**Trọng lượng:** trọng tâm cách O $0.3+0.75=1.05$ m dọc cửa, cánh tay đòn $1.05\sin10°=0.182$ m.

$$M_W=9.81\cdot0.182=1.789\text{ kN·m}$$

**Nước:** phần ướt dài $\dfrac h{\cos10°}$.

$$F=\gamma\frac h2\cdot1.5\frac h{\cos10°}=7.471h^2$$

Điểm đặt cách mép dưới một phần ba phần ướt, cách O:

$$1.8-\frac h{3\cos10°}$$

Phương trình:

$$7.471h^2\left(1.8-0.3385h\right)=1.789\Rightarrow h=0.378\text{ m}$$

Kiểm tra: $F=1.070$ kN, cánh tay đòn 1.672 m, tích bằng 1.789. Đúng.`),
  B('s38', 'pl', 'Cửa AB có nước hai bên', 12, T`Cửa AB cao 2.2 m, rộng 1.5 m, bản lề ở mép dưới A. Bên trái nước cao hơn mép trên B 2 m, bên phải nước sâu 1.2 m. Tìm lực nằm ngang đặt tại B để giữ cửa.`,
  T`**Bên trái:** $h_C=2+1.1=3.1$ m, $S=2.2\cdot1.5=3.3$ m².

$$F_1=9.81\cdot3.1\cdot3.3=100.4\text{ kN}$$

$$h_D-h_C=\frac{2.2^2}{12\cdot3.1}=0.130\text{ m}\Rightarrow\text{cách A }1.1-0.130=0.970\text{ m}$$

**Bên phải:** $F_2=9.81\cdot0.6\cdot(1.2\cdot1.5)=10.6$ kN, cách A $\dfrac{1.2}3=0.4$ m.

**Mômen quanh A:**

$$F_B\cdot2.2=100.4\cdot0.970-10.6\cdot0.4\Rightarrow F_B=42.3\text{ kN}$$

$F_B$ hướng sang trái, chống lại nước bên trái.`),
  B('s39', 'pl', 'Cửa chặn giữa nước và khí nén', 12, T`Bể nước hở nối ngang với buồng khí áp suất dư 5 psi (1 psi = 6.895 kPa). Cửa vuông cạnh 1 m, bản lề ở mép trên, ngăn nước với khí, mép dưới nằm ngang đáy bể.

1. Tìm chiều sâu nước $h$ lớn nhất để cửa chưa mở.
2. Làm lại với cửa tròn đường kính 1 m.`,
  T`Khí ép đều nên lực khí đặt ở giữa cửa: $p_k=5\cdot6.895=34.47$ kPa.

Nước đặt thấp hơn giữa cửa một đoạn $\dfrac{I_C}{h_CS}$.

**1. Cửa vuông**, $S=1$ m². Mômen quanh bản lề trên:

$$\gamma h_C\left(0.5+\frac1{12h_C}\right)=34.47\cdot0.5$$

$$h_C+\frac16=\frac{34.47}{9.81}=3.514\Rightarrow h_C=3.348\text{ m}$$

$$h=h_C+0.5=3.85\text{ m}$$

**2. Cửa tròn**, $\dfrac{I_C}S=\dfrac{d^2}{16}=\dfrac1{16}$:

$$h_C+\frac18=3.514\Rightarrow h_C=3.389\text{ m}\Rightarrow h=3.89\text{ m}$$`),
  B('p3', 'pl', 'Tấm chắn cuối kênh', 12, T`Tấm chắn cao 6 m, rộng 5 m chặn cuối kênh nước ngọt sâu 5 m. Bản lề A ở mép trên, cao hơn mặt nước 1 m. Gờ cố định ở đáy B giữ tấm. Tìm lực gờ tác dụng lên tấm.`,
  T`$$F=\gamma h_CS=9.81\cdot2.5\cdot(5\cdot5)=613.1\text{ kN}$$

Biểu đồ áp suất là tam giác nên điểm đặt cách mặt nước $\frac23\cdot5=3.333$ m, cách A $1+3.333=4.333$ m.

Mômen quanh A:

$$F_B\cdot6=613.1\cdot4.333\Rightarrow F_B=442.8\text{ kN}$$

Lực gờ nằm ngang, hướng ngược chiều áp lực nước.`),
  B('p4', 'pl', 'Tỉ số chiều sâu hai chất lỏng', 10, T`Cửa nghiêng góc $\alpha$ ngăn hai chất lỏng: bên trái $\delta_1=0.86$ sâu $H$, bên phải $\delta_2=1.25$ sâu $h$. Biết $F_1/F_2=1.70$. Tìm $h/H$.`,
  T`Cửa rộng $b$, phần ướt dài $\dfrac H{\sin\alpha}$ và $\dfrac h{\sin\alpha}$:

$$F_1=\delta_1\gamma_n\frac H2\cdot\frac{bH}{\sin\alpha}\qquad F_2=\delta_2\gamma_n\frac h2\cdot\frac{bh}{\sin\alpha}$$

Chia cho nhau, $b$ và $\sin\alpha$ mất đi:

$$\frac{F_1}{F_2}=\frac{\delta_1H^2}{\delta_2h^2}=1.70$$

$$\frac hH=\sqrt{\frac{0.86}{1.25\cdot1.70}}=0.636$$`),
  B('p10', 'pl', 'Cửa giữ bằng khối bê tông', 20, T`Cửa nghiêng 60° rộng 1 m, bản lề ở đáy, ngăn nước sâu 3 m với CCl₄ ($\delta=1.59$) sâu 2.5 m. Đầu trên của cửa cao hơn mặt nước 0.6 m, nối cáp nằm ngang qua ròng rọc tới khối bê tông ($\delta=2.4$) treo ngập trong nước. Tìm thể tích bê tông nhỏ nhất để giữ cửa đóng.`,
  T`**Nước:** phần ướt dài $\dfrac3{\sin60°}=3.464$ m.

$$F_1=9.81\cdot1.5\cdot3.464=51.0\text{ kN}$$

$$\text{cách bản lề }\frac{3.464}3=1.155\text{ m}$$

**CCl₄:** phần ướt dài $\dfrac{2.5}{\sin60°}=2.887$ m.

$$F_2=1.59\cdot9.81\cdot1.25\cdot2.887=56.3\text{ kN}$$

$$\text{cách bản lề }\frac{2.887}3=0.962\text{ m}$$

**Mômen quanh bản lề:** cáp nằm ngang ở độ cao 3.6 m.

$$T\cdot3.6=51.0\cdot1.155-56.3\cdot0.962=58.86-54.16$$

$$T=1.306\text{ kN}$$

**Khối bê tông** treo trong nước nên bị đẩy lên:

$$T=(\delta-1)\gamma V\Rightarrow V=\frac{1.306}{1.4\cdot9.81}=0.095\text{ m}^3$$`),
  ]);

  /* ===== Chương 2: mặt cong, Pascal, vật nổi, tĩnh tương đối ===== */
  STUDY.essay('BDKTTK', [
  B('d2', 'cg', 'Cửa cong 1/6 hình tròn (đề thật)', 30, T`Cửa AB là 1/6 đường tròn bán kính $R=0.5$ m, dài 4 m. Nước ở bên trái, mặt nước ngang mép trên B, áp suất trên mặt thoáng $p_0=5$ mH₂O. Tâm O cùng độ cao với mép dưới A.

1. Tìm lực ngang và lực đứng tác dụng lên cửa.
2. Tìm điểm đặt của các lực.
3. Vẽ vật thể áp lực.`,
  T`**Chuẩn bị.** Đề không ghi loại áp suất, app hiểu $p_0$ là áp suất dư. Đổi $p_0$ thành cột nước thì mặt đo áp cao hơn mặt nước 5 m, mọi độ sâu tính từ đó.

Chiều cao cửa $H=R\sin60°=0.433$ m, bề ngang $R-R\cos60°=0.25$ m.

**Lực ngang:**

$$P_x=\gamma\left(5+\frac H2\right)H\cdot4=9.81\cdot5.2165\cdot0.433\cdot4=88.6\text{ kN}$$

Điểm đặt, tính từ mặt đo áp:

$$h_D=5.2165+\frac{H^2}{12\cdot5.2165}=5.2195\text{ m}$$

tức là thấp hơn mặt nước 0.2195 m, cao hơn O một đoạn $e_x=0.433-0.2195=0.2135$ m.

**Lực đứng:** diện tích mặt cắt của vật thể áp lực gồm hình chữ nhật cao 5 m và phần giữa cung với mặt nước.

- Chữ nhật: $5\cdot0.25=1.250$ m².
- Phần giữa cung và mặt nước: $0.25\cdot0.433-\left(\dfrac{\pi R^2}6-\dfrac12\cdot0.25\cdot0.433\right)=0.1083-0.0768=0.0315$ m².

$$V=(1.250+0.0315)\cdot4=5.126\text{ m}^3$$

$$P_z=\gamma V=9.81\cdot5.126=50.3\text{ kN}$$

$P_z$ hướng xuống vì nước ở trên cửa.

**Điểm đặt lực đứng:** hợp lực đi qua tâm O nên mômen quanh O bằng 0.

$$P_z\,e_z=P_x\,e_x\Rightarrow e_z=\frac{88.6\cdot0.2135}{50.3}=0.376\text{ m (bên trái O)}$$

**Hợp lực** nếu cần:

$$P=\sqrt{88.6^2+50.3^2}=101.9\text{ kN}\qquad\theta=\arctan\frac{50.3}{88.6}=29.6°$$`),
  B('s40', 'cg', 'Cửa cong 1/6 hình tròn, mặt nước hở', 20, T`Cửa AB là 1/6 đường tròn bán kính 6 m, dài 10 m. Nước ở bên trái, mặt nước hở và ngang mép trên B. Tâm O cùng độ cao với A. Tìm độ lớn, phương và điểm đặt của áp lực.`,
  T`$H=6\sin60°=5.196$ m, bề ngang $6-6\cos60°=3$ m.

**Lực ngang:**

$$P_x=9.81\cdot\frac{5.196}2\cdot(5.196\cdot10)=1324\text{ kN}$$

Đặt ở độ sâu $\frac23H=3.464$ m, cao hơn O $5.196-3.464=1.732$ m.

**Lực đứng:** phần nước giữa cung và mặt thoáng.

$$A=3\cdot5.196-\left(\frac{\pi\cdot36}6-\frac12\cdot3\cdot5.196\right)=15.59-11.06=4.533\text{ m}^2$$

$$P_z=9.81\cdot4.533\cdot10=444.7\text{ kN, hướng xuống}$$

**Điểm đặt:** lấy mômen quanh O:

$$e_z=\frac{1324\cdot1.732}{444.7}=5.158\text{ m (bên trái O)}$$

**Hợp lực:**

$$P=\sqrt{1324^2+444.7^2}=1397\text{ kN}\qquad\theta=\arctan\frac{444.7}{1324}=18.6°$$

Hợp lực nghiêng xuống 18.6° so với phương ngang và đi qua O.`),
  B('s41', 'cg', 'Cửa cong lồi về phía nước', 18, T`Cửa ABC là cung tròn bán kính 1.5 m, góc 45° ở trên và 45° ở dưới đường ngang qua tâm O. Cửa rộng 5 m, nước ở bên phải, mặt nước ngang A. Tìm áp lực nước lên cửa.`,
  T`Chiều cao cửa $H=2\cdot1.5\sin45°=2.121$ m.

**Lực ngang**, hướng sang trái:

$$P_x=9.81\cdot\frac{2.121}2\cdot(2.121\cdot5)=110.4\text{ kN}$$

**Lực đứng:** nửa trên AB có nước ở phía trên nên bị ép xuống, nửa dưới BC có nước ở phía dưới nên bị đẩy lên. Trừ nhau còn lại hình viên phân giữa cung và dây AC, đẩy lên.

$$A=\frac{\pi r^2}4-\frac{r^2}2=1.5^2(0.7854-0.5)=0.642\text{ m}^2$$

$$P_z=9.81\cdot0.642\cdot5=31.5\text{ kN, hướng lên}$$

**Hợp lực:**

$$P=\sqrt{110.4^2+31.5^2}=114.8\text{ kN}\qquad\theta=\arctan\frac{31.5}{110.4}=15.9°$$

Hợp lực đi qua O, hướng sang trái và nghiêng lên 15.9°.`),
  B('s42', 'cg', 'Trụ tròn bịt lỗ ở đáy bể', 22, T`Trụ tròn bán kính 4 m, dài 3 m bịt lỗ AB ở đáy bể nước sâu 9 m. OA và OB nghiêng xuống 30° so với phương ngang. Bỏ qua trọng lượng của trụ. Tìm lực của trụ ép lên đáy bể.`,
  T`Tâm O cao hơn đáy $4\sin30°=2$ m, nên cách mặt nước 7 m. Phần dưới dây AB không chạm nước.

**Ép xuống** trên nửa trên CDE: chữ nhật 8 m x 7 m trừ nửa hình tròn.

$$V_1=\left(8\cdot7-\frac{\pi\cdot4^2}2\right)\cdot3=30.87\cdot3=92.6\text{ m}^3$$

$$P_1=9.81\cdot92.6=908.4\text{ kN}$$

**Đẩy lên** trên hai cung CA và EB. Mỗi cung có bề ngang $4-4\cos30°=0.536$ m. Phần nằm trên mỗi cung tới mặt nước:

$$A=0.536\cdot7+\left(\frac{\pi\cdot16}{12}-\frac12\cdot4\cos30°\cdot2\right)$$

$$A=3.751+0.725=4.476\text{ m}^2$$

$$P_2=2\cdot4.476\cdot3\cdot9.81=263.5\text{ kN}$$

**Lực ép lên đáy:**

$$P=P_1-P_2=908.4-263.5=645.0\text{ kN, hướng xuống}$$

Lực ngang hai bên bằng nhau nên triệt tiêu.`),
  B('s43', 'cg', 'Vòm bán cầu có ống đứng', 18, T`Vòm bán cầu bán kính 1.5 m chứa đầy nước, trên đỉnh có ống đường kính 0.04 m, nước trong ống cao 5 m. Vỏ vòm nặng 25 kN, giữ xuống nền bằng hai bu lông. Tìm lực trong mỗi bu lông.`,
  T`Nước ở phía dưới mặt vòm nên đẩy vòm **lên**. Vật thể áp lực là phần giữa mặt vòm và mặt nước trong ống, cao $1.5+5=6.5$ m:

$$V=\pi\cdot1.5^2\cdot6.5-\frac23\pi\cdot1.5^3-\pi\cdot0.02^2\cdot5$$

$$V=45.946-7.069-0.006=38.87\text{ m}^3$$

$$P_z=9.81\cdot38.87=381.3\text{ kN}$$

Cân bằng lực của vỏ vòm:

$$2T+25=381.3\Rightarrow T=178.2\text{ kN}$$

Phần trừ đi của ống rất nhỏ. Chỉ cần cột nước hẹp trong ống mà cả vòm bị đẩy rất mạnh, vì áp suất phụ thuộc chiều cao chứ không phụ thuộc lượng nước.`),
  B('p5', 'cg', 'Trụ tròn có nước hai bên', 15, T`Trụ tròn bán kính 0.5 m, dài 2 m nằm trên đáy kênh. Bên trái nước ngang đỉnh trụ, bên phải nước ngang tâm trụ. Tìm áp lực tổng cộng của nước lên trụ.`,
  T`**Lực ngang** là hiệu hai bên:

$$P_x=\gamma\left(\frac{1^2}2-\frac{0.5^2}2\right)\cdot2=9.81\cdot0.75=7.36\text{ kN, sang phải}$$

**Lực đứng** là lực đẩy lên. Bên trái chiếm chỗ nửa hình tròn, bên phải chiếm chỗ một phần tư hình tròn:

$$V=\left(\frac12+\frac14\right)\pi\cdot0.5^2\cdot2=1.178\text{ m}^3$$

$$P_z=9.81\cdot1.178=11.56\text{ kN, hướng lên}$$

**Hợp lực:**

$$P=\sqrt{7.36^2+11.56^2}=13.70\text{ kN}\qquad\theta=\arctan\frac{11.56}{7.36}=57.5°$$

Hợp lực đi qua tâm trụ, nghiêng lên 57.5° so với phương ngang.`),
  B('p6', 'cg', 'Mặt trụ 1/4 trong bình kín', 20, T`Bình kín chứa nước có áp suất lớn hơn khí quyển. Mặt cong CA là 1/4 hình trụ bán kính $R=2$ m, dài 3 m, nước ở bên trong. Mặt đo áp n–n trong ống hở cao hơn mép trên D một đoạn $h_1$, D cao hơn C một đoạn $h$. Lập công thức lực ngang và lực đứng.`,
  T`*Đề cho bằng chữ, không có số cho $h$ và $h_1$, nên kết quả viết theo $h$ và $h_1$.*

Tính mọi độ sâu từ mặt n–n, nơi áp suất dư bằng 0. C sâu $h_1+h$, A sâu $h_1+h+R$.

**Lực ngang:** hình chiếu đứng cao $R=2$ m, dài 3 m.

$$P_x=\gamma\left(h_1+h+\frac R2\right)R\cdot3=58.86(h_1+h+1)\text{ kN}$$

**Lực đứng:** nước ở phía dưới mặt cong nên đẩy lên. Vật thể áp lực kẻ từ mặt cong lên tới n–n:

$$V=\left[R(h_1+h)+R^2-\frac{\pi R^2}4\right]\cdot3$$

$$P_z=\gamma V=58.86(h_1+h)+25.26\text{ kN}$$

Ví dụ $h_1=0.5$ m, $h=1$ m (số tự cho): $P_x=147.2$ kN, $P_z=113.6$ kN, hướng lên.`),
  B('s34', 'tt', 'Máy ép thủy lực có đòn bẩy', 10, T`Lực ngang 460 N đặt ở đầu A của đòn bẩy. A cách chốt 220 mm, đầu B cách chốt 120 mm và đẩy pittông C đường kính 60 mm. Tìm lực $F_D$ ở pittông D đường kính 260 mm.`,
  T`**Đòn bẩy:** mômen quanh chốt.

$$F_B\cdot120=460\cdot220\Rightarrow F_B=843.3\text{ N}$$

**Pittông C:** áp suất trong chất lỏng.

$$p=\frac{843.3}{\pi\cdot0.06^2/4}=298.3\text{ kPa}$$

**Pittông D:** cùng áp suất (định luật Pascal).

$$F_D=843.3\left(\frac{260}{60}\right)^2=15836\text{ N}\approx15.8\text{ kN}$$

Lực tăng khoảng 34 lần: đòn bẩy tăng 1.83 lần, pittông tăng 18.8 lần.`),
  B('p7', 'tt', 'Bể cá trên xe tăng tốc', 12, T`Bể cá cao 80 cm, đáy 2 m x 0.6 m đặt trên xe. Xe tăng tốc đều từ 0 lên 90 km/h trong 10 s. Tìm chiều cao nước ban đầu lớn nhất để nước không tràn. Nên đặt bể theo chiều nào?`,
  T`$$a=\frac{90/3.6}{10}=2.5\text{ m/s}^2\qquad\tan\theta=\frac ag=\frac{2.5}{9.81}=0.2548$$

Mặt nước nghiêng quanh đường giữa bể, mép sau dâng lên $\Delta z=\dfrac b2\tan\theta$, $b$ là chiều dài bể theo phương chạy.

**Cạnh dài 2 m theo phương chạy:**

$$\Delta z=1\cdot0.2548=0.255\text{ m}\Rightarrow h=0.80-0.255=0.545\text{ m}$$

**Cạnh ngắn 0.6 m theo phương chạy:**

$$\Delta z=0.3\cdot0.2548=0.076\text{ m}\Rightarrow h=0.80-0.076=0.724\text{ m}$$

Nên đặt **cạnh ngắn theo phương chạy** để chứa được nhiều nước hơn.`),
  B('p8', 'tt', 'Xe bồn chở sữa tăng tốc', 12, T`Bồn sữa hình trụ nằm ngang dài 9 m, đường kính 3 m, chứa đầy sữa ($\rho=1020$ kg/m³). Xe tăng tốc 4 m/s². Áp suất nhỏ nhất trong bồn là 100 kPa. Tìm độ chênh áp suất lớn nhất và vị trí, độ lớn của áp suất lớn nhất.`,
  T`Gốc tọa độ ở điểm 1 (phía trước, trên cùng), $x$ hướng tới trước, $z$ hướng lên:

$$p=p_1-\rho(ax+gz)$$

Áp suất nhỏ nhất ở điểm 1. Áp suất lớn nhất ở điểm 2 (phía sau, dưới cùng), $x=-9$ m, $z=-3$ m:

$$\Delta p=\rho(a\cdot9+g\cdot3)=1.02(4\cdot9+9.81\cdot3)=66.7\text{ kPa}$$

$$p_{max}=100+66.7=166.7\text{ kPa}$$`),
  B('p9', 'tt', 'Ống chữ U quay quanh một nhánh', 10, T`Ống chữ U chứa cồn, hai nhánh cách nhau 30 cm, cồn cao 20 cm trong mỗi nhánh khi đứng yên. Ống quay quanh nhánh trái với $\omega=4.2$ rad/s. Tìm độ chênh mực cồn giữa hai nhánh.`,
  T`Mặt thoáng khi quay: $z=\dfrac{\omega^2r^2}{2g}$, gốc ở trục quay.

Nhánh trái có $r=0$, nhánh phải có $r=0.3$ m:

$$z=\frac{4.2^2\cdot0.3^2}{2\cdot9.81}=0.0809\text{ m}=8.09\text{ cm}$$

Nhánh phải cao hơn nhánh trái 8.09 cm. Hai nhánh cùng tiết diện nên nhánh phải lên 24.05 cm, nhánh trái còn 15.95 cm. Kết quả không phụ thuộc loại chất lỏng.`),
  B('p12', 'tt', 'Dầm gỗ nổi gắn bản lề', 15, T`Dầm gỗ tỉ trọng 0.65, tiết diện 10 cm x 10 cm, dài 3 m, một đầu gắn bản lề A cao hơn mặt nước 1 m, đầu kia ngập trong nước. Tìm góc $\theta$ của dầm so với mặt nước khi cân bằng.`,
  T`Gọi $x$ là chiều dài phần chìm, $A$ là tiết diện dầm. Hai lực đều thẳng đứng:

- Trọng lượng $W=0.65\gamma A\cdot3$, đặt cách bản lề 1.5 m.
- Lực đẩy $F_A=\gamma Ax$, đặt ở giữa phần chìm, cách bản lề $3-\dfrac x2$.

Mômen quanh A, $\cos\theta$ có ở cả hai vế nên mất đi:

$$x\left(3-\frac x2\right)=0.65\cdot3\cdot1.5=2.925$$

$$x^2-6x+5.85=0\Rightarrow x=3-\sqrt{9-5.85}=1.225\text{ m}$$

Phần trên mặt nước dài $3-1.225=1.775$ m, cao 1 m:

$$\sin\theta=\frac1{1.775}=0.563\Rightarrow\theta=34.3°$$`),
  ]);

  /* ===== Chương 3: động học ===== */
  STUDY.essay('BDKTTK', [
  B('x1', 'dh', 'Gia tốc trong vòi thu hẹp', 8, T`Dòng chảy một chiều qua vòi có vận tốc $\vec V=V_1\left(1+\dfrac xL\right)\vec i$. Tìm gia tốc của phần tử lưu chất theo $x$.`,
  T`$$a_x=\frac{\partial u}{\partial t}+u\frac{\partial u}{\partial x}$$

Dòng ổn định nên $\dfrac{\partial u}{\partial t}=0$, còn $\dfrac{\partial u}{\partial x}=\dfrac{V_1}L$:

$$a_x=V_1\left(1+\frac xL\right)\frac{V_1}L=\frac{V_1^2}L\left(1+\frac xL\right)$$

Tại $x=0$ thì $a_x=\dfrac{V_1^2}L$, tại $x=L$ thì $a_x=\dfrac{2V_1^2}L$. Dòng ổn định vẫn có gia tốc, vì phần tử đi vào chỗ hẹp hơn.`),
  B('x3', 'dh', 'Kiểm tra phương trình liên tục', 6, T`Dòng không nén được có $u_x=ax+bt$, $u_y=-ay+bt$, $u_z=0$. Dòng này có thỏa mãn phương trình liên tục không?`,
  T`$$\frac{\partial u_x}{\partial x}=a\qquad\frac{\partial u_y}{\partial y}=-a\qquad\frac{\partial u_z}{\partial z}=0$$

$$\text{div}\,\vec u=a-a+0=0$$

Dòng **thỏa mãn** phương trình liên tục. Vận tốc có $t$ nên dòng không ổn định, nhưng phương trình liên tục của lưu chất không nén được vẫn giữ dạng này.`),
  B('x4', 'dh', 'Vận tốc trong ống thu hẹp', 8, T`Nước chảy qua ống đường kính $d_2=20$ cm rồi sang ống $d_1=10$ cm. Vận tốc trung bình trong ống nhỏ $v_1=0.8$ m/s. Tìm vận tốc trong ống lớn và lưu lượng.`,
  T`$$v_1\omega_1=v_2\omega_2\Rightarrow v_2=v_1\left(\frac{d_1}{d_2}\right)^2=0.8\left(\frac{10}{20}\right)^2=0.2\text{ m/s}$$

$$Q=v_1\frac{\pi d_1^2}4=0.8\cdot\frac{\pi\cdot0.1^2}4=0.00628\text{ m}^3/\text{s}=6.28\text{ l/s}$$`),
  B('x5', 'dh', 'Tìm thành phần vận tốc còn thiếu', 10, T`Dòng không nén được có $u_x=x^2+y^2+z^2$ và $u_y=xy+yz+z$. Tìm $u_z$ để thỏa mãn phương trình liên tục.`,
  T`$$\frac{\partial u_x}{\partial x}=2x\qquad\frac{\partial u_y}{\partial y}=x+z$$

$$\frac{\partial u_z}{\partial z}=-2x-(x+z)=-3x-z$$

Tích phân theo $z$:

$$u_z=-3xz-\frac{z^2}2+f(x,y)$$

$f(x,y)$ là hàm bất kỳ của $x$, $y$, vì đạo hàm theo $z$ của nó bằng 0. Đừng quên viết hàm này.`),
  B('x6', 'dh', 'Tìm hàm dòng', 10, T`Dòng phẳng có $u_x=2y$, $u_y=4x$. Kiểm tra phương trình liên tục rồi tìm hàm dòng $\psi$.`,
  T`$\dfrac{\partial u_x}{\partial x}+\dfrac{\partial u_y}{\partial y}=0+0=0$, thỏa mãn nên có hàm dòng.

$$\frac{\partial\psi}{\partial y}=u_x=2y\Rightarrow\psi=y^2+f(x)$$

$$-\frac{\partial\psi}{\partial x}=u_y\Rightarrow-f'(x)=4x\Rightarrow f(x)=-2x^2+C$$

$$\psi=y^2-2x^2+C$$

Đường dòng $\psi=$ const là các đường hypebol.`),
  B('x7', 'dh', 'Vận tốc góc, dòng có quay không', 12, T`Dòng có $u_x=x^2+y^2+z^2$, $u_y=xy+yz+z^2$, $u_z=-3xz-\dfrac{z^2}2+4$. Tìm vận tốc góc. Dòng có quay không?`,
  T`$$\Omega_x=\frac12\left(\frac{\partial u_z}{\partial y}-\frac{\partial u_y}{\partial z}\right)=\frac12\left[0-(y+2z)\right]=-\frac{y+2z}2$$

$$\Omega_y=\frac12\left(\frac{\partial u_x}{\partial z}-\frac{\partial u_z}{\partial x}\right)=\frac12\left(2z+3z\right)=\frac{5z}2$$

$$\Omega_z=\frac12\left(\frac{\partial u_y}{\partial x}-\frac{\partial u_x}{\partial y}\right)=\frac12(y-2y)=-\frac y2$$

$$\vec\Omega=-\frac{y+2z}2\vec i+\frac{5z}2\vec j-\frac y2\vec k$$

$\vec\Omega\ne0$ nên dòng **có quay** (rotational).`),
  B('x8', 'dh', 'Phương trình đường dòng', 8, T`Dòng phẳng có $\vec V=kx\vec i-ky\vec j$, $k$ là hằng số. Tìm phương trình các đường dòng.`,
  T`$$\frac{dx}{u_x}=\frac{dy}{u_y}\Rightarrow\frac{dx}{kx}=-\frac{dy}{ky}$$

Rút gọn $k$ rồi tích phân:

$$\ln x=-\ln y+\ln C\Rightarrow xy=C$$

Đường dòng là các đường hypebol $xy=C$. Lấy $y=0$ làm tường thì đây là dòng chảy đập vào tường phẳng rồi tẽ ra hai bên.`),
  B('s45', 'dh', 'Ống mở rộng, ba loại lưu lượng', 8, T`Nước chảy trong ống mở rộng từ $d_1=12$ cm sang $d_2=18$ cm. Vận tốc ở mặt cắt 2 là 16.6 cm/s. Tìm vận tốc ở mặt cắt 1, lưu lượng thể tích, lưu lượng khối lượng và lưu lượng trọng lượng.`,
  T`$$v_1=v_2\left(\frac{d_2}{d_1}\right)^2=16.6\left(\frac{18}{12}\right)^2=37.35\text{ cm/s}$$

$$Q=v_2\omega_2=0.166\cdot\frac{\pi\cdot0.18^2}4=4.224\cdot10^{-3}\text{ m}^3/\text{s}$$

$$Q_k=\rho Q=4.224\text{ kg/s}\qquad Q_t=\gamma Q=41.4\text{ N/s}$$`),
  B('s46', 'dh', 'Bình có một ống vào, hai ống ra', 8, T`Bình đầy nước có ống vào 1 ($D_1=3$ cm, $v_1=25$ cm/s), ống ra 2 ($D_2=2$ cm, $v_2=10$ cm/s) và ống ra 3 ($D_3=2.5$ cm). Tìm vận tốc ở ống 3.`,
  T`Lưu lượng vào bằng tổng lưu lượng ra: $Q_1=Q_2+Q_3$. Hệ số $\pi/4$ ở cả hai vế nên bỏ đi:

$$v_1D_1^2=v_2D_2^2+v_3D_3^2$$

$$v_3=\frac{25\cdot3^2-10\cdot2^2}{2.5^2}=\frac{225-40}{6.25}=29.6\text{ cm/s}$$`),
  B('s47', 'dh', 'Bể nước có mực không đổi', 8, T`Nước vào bể qua ống 1 ($D_1=40$ mm, $v_1=5$ m/s) và vòi 3 ($Q_3=0.012$ m³/s), ra qua ống 2 ($D_2=60$ mm). Mực nước trong bể không đổi. Tìm vận tốc ở ống 2.`,
  T`Mực nước không đổi nên vào bằng ra: $Q_2=Q_1+Q_3$.

$$Q_1=5\cdot\frac{\pi\cdot0.04^2}4=0.00628\text{ m}^3/\text{s}$$

$$Q_2=0.00628+0.012=0.01828\text{ m}^3/\text{s}$$

$$v_2=\frac{0.01828}{\pi\cdot0.06^2/4}=6.47\text{ m/s}$$`),
  B('s49', 'dh', 'Dầu chảy tỏa ra giữa hai đĩa', 10, T`Dầu $\delta=0.88$ chảy lên qua ống $D_1=4$ mm với lưu lượng trọng lượng 0.08 N/s, rồi tỏa ra khe 3 mm giữa hai đĩa đường kính 80 mm. Tìm lưu lượng thể tích, vận tốc trong ống và vận tốc ở mép đĩa.`,
  T`$$Q=\frac{Q_t}\gamma=\frac{0.08}{0.88\cdot9810}=9.27\cdot10^{-6}\text{ m}^3/\text{s}$$

$$v_1=\frac Q{\pi D_1^2/4}=\frac{9.27\cdot10^{-6}}{1.257\cdot10^{-5}}=0.737\text{ m/s}$$

Ở mép đĩa, dầu đi qua mặt xung quanh của khe, diện tích bằng chu vi nhân bề cao khe:

$$\omega_2=\pi Dh=\pi\cdot0.08\cdot0.003=7.54\cdot10^{-4}\text{ m}^2$$

$$v_2=\frac{9.27\cdot10^{-6}}{7.54\cdot10^{-4}}=0.0123\text{ m/s}=12.3\text{ mm/s}$$`),
  B('s50', 'dh', 'Trộn cồn với nước', 10, T`Cồn ($\delta=0.8$, 6 m/s) và nước (10 m/s) chảy vào buồng trộn qua hai ống đường kính 3 cm, ra qua ống đường kính 4 cm. Coi thể tích không đổi khi trộn. Tìm vận tốc và khối lượng riêng của hỗn hợp ở đầu ra.`,
  T`**Bảo toàn thể tích**, bỏ hệ số $\pi/4$:

$$6\cdot3^2+10\cdot3^2=v_3\cdot4^2\Rightarrow v_3=\frac{144}{16}=9\text{ m/s}$$

**Bảo toàn khối lượng:** $\rho_1Q_1+\rho_2Q_2=\rho_3Q_3$. Hai ống vào cùng tiết diện nên lưu lượng tỉ lệ với vận tốc:

$$\rho_3=\frac{800\cdot6+1000\cdot10}{6+10}=925\text{ kg/m}^3$$`),
  ]);

  /* ===== Chương 4: Bernoulli ===== */
  STUDY.essay('BDKTTK', [
  B('s52', 'be', 'Tia nước từ lỗ ở thành bể', 15, T`Bể hở chứa nước cao $H$. Khoét lỗ nhỏ ở độ cao $h$ so với đáy, nước phun ra theo phương ngang và rơi cách bể một đoạn $X$. Bỏ qua ma sát.

1. Tìm $X$ theo $H$ và $h$.
2. Với $h$ bằng bao nhiêu thì $X$ lớn nhất?
3. Tính $X$ khi $h=0.25H$, $0.5H$, $0.75H$.`,
  T`**1.** Bernoulli từ mặt nước tới lỗ: $v_0=\sqrt{2g(H-h)}$.

Nước rơi từ độ cao $h$ hết thời gian $t=\sqrt{\dfrac{2h}g}$.

$$X=v_0t=2\sqrt{h(H-h)}$$

**2.** $h(H-h)$ lớn nhất khi $H-2h=0$, tức là $h=\dfrac H2$. Khi đó $X_{max}=H$.

**3.**

| $h$ | $0.25H$ | $0.5H$ | $0.75H$ |
|---|---|---|---|
| $X$ | $0.866H$ | $H$ | $0.866H$ |

Hai lỗ cách đều giữa bể thì phun xa như nhau.`),
  B('s53', 'be', 'Ống cong mở rộng', 10, T`Nước chảy qua ống cong từ A ($d_1=12$ cm, $z_A=10$ cm) tới B ($d_2=24$ cm, $z_B=25$ cm) với $Q=13$ cm³/s. Cột nước áp suất tại A là 22 cm. Bỏ qua ma sát. Tìm cột nước áp suất tại B.`,
  T`$$v_A=\frac{13}{\pi\cdot12^2/4}=0.115\text{ cm/s}\qquad v_B=\frac{13}{\pi\cdot24^2/4}=0.029\text{ cm/s}$$

Cột nước vận tốc cỡ $10^{-5}$ cm, bỏ qua được. Bernoulli còn:

$$z_A+\frac{p_A}\gamma=z_B+\frac{p_B}\gamma$$

$$\frac{p_B}\gamma=10+22-25=7\text{ cm}$$`),
  B('s54', 'be', 'Năng lượng ở ống hút của bơm dầu', 12, T`Bơm hút dầu $\delta=0.85$ với $Q=0.03$ m³/s qua ống đường kính 100 mm. Áp suất chân không tại A là 180 mmHg, A thấp hơn mặt chuẩn 1.2 m. Tìm tổng cột dầu tại A so với mặt chuẩn.`,
  T`**Cột áp suất**, đổi thủy ngân ra dầu, chân không nên mang dấu trừ:

$$\frac{p_A}\gamma=-0.18\cdot\frac{13.6}{0.85}=-2.88\text{ m dầu}$$

**Cột vận tốc:**

$$v=\frac{0.03}{\pi\cdot0.1^2/4}=3.82\text{ m/s}\qquad\frac{v^2}{2g}=0.744\text{ m}$$

**Tổng cột dầu:**

$$E_A=z_A+\frac{p_A}\gamma+\frac{v^2}{2g}=-1.2-2.88+0.744=-3.34\text{ m}$$

Số âm nghĩa là năng lượng tại A thấp hơn mặt chuẩn. Bơm phải bù vào phần này.`),
  B('s55', 'be', 'Ống dầu đi xuống và mở rộng', 12, T`Dầu $\delta=0.84$ chảy với $Q=2.08$ cm³/s từ mặt cắt 1 ($D_1=6$ cm, $z_1=10.7$ cm, $p_1=65$ Pa) tới mặt cắt 2 ($D_2=9$ cm, $z_2=4$ cm). Tổn thất $h_w=3$ cm. Tìm $p_2$.`,
  T`Vận tốc $v_1=\dfrac{2.08}{28.27}=0.074$ cm/s, $v_2=0.033$ cm/s. Cột vận tốc rất nhỏ, bỏ qua.

$$z_1+\frac{p_1}\gamma=z_2+\frac{p_2}\gamma+h_w$$

$$p_2=p_1+\gamma(z_1-z_2-h_w)=65+0.84\cdot9810(0.107-0.040-0.030)$$

$$p_2=65+304.9=369.9\text{ Pa}$$`),
  B('s56', 'be', 'Xiphông 150 l/s', 18, T`Xiphông đường kính 200 mm hút nước với $Q=150$ l/s. Đỉnh ống (2) cao hơn mặt nước 2 m, miệng ra (3) thấp hơn mặt nước 1.5 m. Tổn thất cả ống viết thành $h_w=k\dfrac{v^2}{2g}$.

1. Tìm $k$.
2. Tìm áp suất tại đỉnh, biết hai phần ba tổn thất xảy ra trước đỉnh.`,
  T`$$v=\frac{0.15}{\pi\cdot0.2^2/4}=4.775\text{ m/s}\qquad\frac{v^2}{2g}=1.162\text{ m}$$

**1.** Bernoulli từ mặt nước (1) tới miệng ra (3), cả hai có áp suất dư bằng 0:

$$1.5=\frac{v^2}{2g}+h_w\Rightarrow h_w=1.5-1.162=0.338\text{ m}$$

$$k=\frac{0.338}{1.162}=0.291$$

**2.** Bernoulli từ (1) tới đỉnh (2), tổn thất $\frac23\cdot0.338=0.225$ m:

$$0=2+\frac{p_2}\gamma+1.162+0.225\Rightarrow\frac{p_2}\gamma=-3.387\text{ m}$$

$$p_2=-3.387\cdot9.81=-33.2\text{ kPa (chân không)}$$`),
  B('s57', 'be', 'Ống có ba mặt cắt', 15, T`Nước chảy qua ba mặt cắt: $D_1=16$ cm, $D_2=8$ cm, $D_3=12$ cm ở độ cao $z_1=8$ m, $z_2=6$ m, $z_3=4$ m. Biết $v_1=5$ cm/s, $p_1=30$ kPa, tổn thất từ 1 tới 2 là 0.2 m, từ 2 tới 3 là 0.5 m. Tìm $v_2$, $v_3$, $p_2$, $p_3$.`,
  T`**Vận tốc:**

$$v_2=5\left(\frac{16}8\right)^2=20\text{ cm/s}\qquad v_3=5\left(\frac{16}{12}\right)^2=8.89\text{ cm/s}$$

**Áp suất tại 2:**

$$p_2=p_1+\gamma\left(z_1-z_2-h_{w1-2}+\frac{v_1^2-v_2^2}{2g}\right)$$

$$p_2=30+9.81(8-6-0.2-0.0019)=47.6\text{ kPa}$$

**Áp suất tại 3**, tổng tổn thất từ 1 là 0.7 m:

$$p_3=30+9.81(8-4-0.7-0.0003)=62.4\text{ kPa}$$`),
  B('v7', 'be', 'Xiphông lấy nước qua đê', 12, T`Xiphông đường kính 20 cm dẫn nước sông qua đê. Điểm A cao nhất ở trên mặt sông 2 m, chân không tại A bằng 0.4 atm. Bỏ qua tổn thất. Tìm vận tốc và lưu lượng.`,
  T`Bernoulli từ mặt sông tới A, dùng áp suất dư:

$$0=H+\frac{p_A}\gamma+\frac{v^2}{2g}$$

$$\frac{p_A}\gamma=-\frac{0.4\cdot101.3}{9.81}=-4.13\text{ m}$$

$$\frac{v^2}{2g}=4.13-2=2.13\text{ m}\Rightarrow v=6.47\text{ m/s}$$

$$Q=6.47\cdot\frac{\pi\cdot0.2^2}4=0.203\text{ m}^3/\text{s}$$`),
  B('v8', 'be', 'Hút xăng bằng ống nhỏ', 15, T`Hút 4 lít xăng ($\rho=750$ kg/m³) từ bình xe qua ống đường kính 5 mm. Miệng ra (2) thấp hơn mặt xăng (1) 0.75 m, điểm cao nhất (3) ở trên mặt xăng 2 m. Bỏ qua tổn thất, khí quyển 101.3 kPa.

1. Tìm thời gian hút ít nhất.
2. Tìm áp suất tại điểm 3.`,
  T`**1.** Bernoulli từ 1 tới 2, cả hai ở áp suất khí quyển:

$$v_2=\sqrt{2g\cdot0.75}=3.84\text{ m/s}$$

$$Q=3.84\cdot\frac{\pi\cdot0.005^2}4=7.53\cdot10^{-5}\text{ m}^3/\text{s}$$

$$t=\frac{0.004}{7.53\cdot10^{-5}}=53.1\text{ s}$$

Thực tế có ma sát nên lâu hơn.

**2.** Bernoulli từ 3 tới 2, ống đều nên $v_3=v_2$:

$$p_3=p_{atm}-\rho g(z_3-z_2)$$

$$p_3=101.3-0.75\cdot9.81\cdot2.75=81.1\text{ kPa (tuyệt đối)}$$`),
  B('v10', 'be', 'Ống thu hẹp có áp kế thủy ngân', 12, T`Nước chảy qua ống nằm ngang với $Q=1$ gal/s (3.785 l/s), đường kính giảm từ 4 in xuống 2 in. Bỏ qua tổn thất. Tìm độ chênh $h$ của áp kế thủy ngân nối hai mặt cắt.`,
  T`$d_1=0.1016$ m, $d_2=0.0508$ m.

$$v_1=\frac{0.003785}{\pi\cdot0.1016^2/4}=0.467\text{ m/s}\qquad v_2=4v_1=1.867\text{ m/s}$$

Bernoulli, ống nằm ngang:

$$p_1-p_2=\frac\rho2(v_2^2-v_1^2)=500(3.487-0.218)=1635\text{ Pa}$$

Áp kế thủy ngân, hai nhánh đầy nước:

$$p_1-p_2=(\gamma_{Hg}-\gamma)h\Rightarrow h=\frac{1635}{12.6\cdot9810}=0.0132\text{ m}=1.32\text{ cm}$$`),
  B('v11', 'be', 'Áp suất tại điểm giữa đường ống', 12, T`Nước từ bể chảy qua ống đường kính 6 cm, ra ngoài qua vòi có đường kính bằng nửa ống. A nằm trong ống, thấp hơn mặt nước 3.5 m và cao hơn miệng vòi 4.5 m. Bỏ qua tổn thất. Tìm áp suất tại A.`,
  T`**Vận tốc ở miệng vòi**, thấp hơn mặt nước 8 m:

$$v_2=\sqrt{2\cdot9.81\cdot8}=12.53\text{ m/s}$$

**Vận tốc tại A:** ống to gấp đôi vòi nên

$$v_A=\frac{v_2}4=3.13\text{ m/s}\qquad\frac{v_A^2}{2g}=\frac8{16}=0.5\text{ m}$$

**Bernoulli từ mặt nước tới A:**

$$\frac{p_A}\gamma=3.5-0.5=3.0\text{ m}\Rightarrow p_A=29.4\text{ kPa (áp suất dư)}$$`),
  B('v12', 'be', 'Ống loe đặt đứng dưới bể', 18, T`Bể nước có ống loe thẳng đứng gắn ở đáy, $d_1=100$ mm ở trên, $d_2=150$ mm ở dưới, cao $H_2=1.15$ m, xả ra khí quyển. Bỏ qua tổn thất, khí quyển 101.3 kPa. Tìm chiều sâu nước $H_1$ trong bể để áp suất tuyệt đối tại mặt cắt 1–1 bằng 0.`,
  T`**Từ mặt nước tới miệng ra 2–2:**

$$\frac{v_2^2}{2g}=H_1+H_2$$

**Liên tục:** $v_1=v_2\left(\dfrac{150}{100}\right)^2=2.25v_2$ nên $\dfrac{v_1^2}{2g}=5.0625(H_1+H_2)$.

**Từ mặt nước tới 1–1**, dùng áp suất tuyệt đối, $p_1=0$:

$$\frac{p_{atm}}\gamma+H_1=5.0625(H_1+H_2)$$

$$10.33+H_1=5.0625H_1+5.822$$

$$H_1=\frac{10.326-5.822}{4.0625}=1.11\text{ m}$$

Thực tế nước sôi (xâm thực) trước khi áp suất về 0, nên chiều sâu cho phép nhỏ hơn.`),
  B('v13', 'be', 'Vòi phun từ bể kín có áp', 8, T`Bể kín chứa nước cao 20 m, phía trên là khí có áp suất dư 2 atm. Đáy bể nối với vòi hướng thẳng lên, miệng vòi ngang đáy bể. Bỏ qua tổn thất. Nước phun lên cao nhất bao nhiêu?`,
  T`Bernoulli từ mặt nước (1) tới điểm cao nhất của tia, nơi vận tốc bằng 0 và áp suất dư bằng 0:

$$h_{max}=z_1+\frac{p_1}\gamma=20+\frac{2\cdot101.3}{9.81}=20+20.65=40.7\text{ m}$$

Độ cao tính từ miệng vòi. Thực tế thấp hơn vì có ma sát với không khí.`),
  ]);

  /* ===== Chương 4: hai định lý Euler ===== */
  STUDY.essay('BDKTTK', [
  B('d3', 'eu', 'Tia nước đẩy xe có lò xo (đề thật)', 25, T`Tia nước $v_1=25$ m/s, đường kính $D_1=30$ mm đập vào máng gắn trên xe và bị bẻ lên 45°, đường kính tia ra $D_2=D_1$. Xe tựa vào lò xo có độ cứng $k=3$ kN/m. Bỏ qua ma sát.

1. Tìm lực của tia nước ép lên các bánh xe.
2. Tìm độ nén của lò xo.`,
  T`**Chọn khối nước** nằm trên máng, giữa tia vào 1 và tia ra 2. Tia ở ngoài không khí nên $p_1=p_2=0$. Hai đường kính bằng nhau nên $v_1=v_2=25$ m/s.

$$Q=25\cdot\frac{\pi\cdot0.03^2}4=0.01767\text{ m}^3/\text{s}\qquad\rho Qv=441.8\text{ N}$$

Gọi $R_x$, $R_y$ là lực của máng tác dụng lên nước. Định lý Euler 1:

**Phương ngang:**

$$-R_x=\rho Q(v_2\cos45°-v_1)\Rightarrow R_x=441.8(1-\cos45°)=129.4\text{ N}$$

**Phương đứng:**

$$R_y=\rho Qv_2\sin45°=441.8\cdot0.7071=312.4\text{ N (hướng lên)}$$

**1. Lực lên bánh xe:** nước đẩy lại xe theo chiều ngược với $R$. Phần đứng $F_y=312.4$ N ép xe **xuống**, bốn bánh cùng chịu. Trọng lượng của xe đề không cho nên không cộng vào.

**2. Lò xo** chịu phần ngang:

$$x=\frac{F_x}k=\frac{129.4}{3000}=0.0431\text{ m}=4.31\text{ cm}$$`),
  B('s63', 'eu', 'Tia nước đẩy xe có lò xo, số khác', 20, T`Tia nước $v_1=20$ m/s, đường kính 40 mm đập vào máng trên xe và bị bẻ lên 45°. Lò xo có độ cứng $k=1.6$ kN/m. Bỏ qua ma sát. Tìm lực của tia lên bánh xe và độ nén lò xo.`,
  T`$$\rho Q=1000\cdot20\cdot\frac{\pi\cdot0.04^2}4=25.13\text{ kg/s}\qquad\rho Qv=502.7\text{ N}$$

**Phương ngang**, do lò xo chịu:

$$F_x=502.7(1-\cos45°)=147.2\text{ N}\qquad x=\frac{147.2}{1600}=0.092\text{ m}=9.2\text{ cm}$$

**Phương đứng**, do bánh xe chịu:

$$F_y=502.7\sin45°=355.4\text{ N, ép xuống}$$`, 'd3'),
  B('s58', 'eu', 'Tia nước đập vuông góc vào tấm phẳng', 8, T`Vòi đường kính 30 mm phun nước với $Q=0.025$ m³/s vuông góc vào tấm phẳng. Tìm lực nằm ngang cần để giữ tấm.`,
  T`$$v_1=\frac{0.025}{\pi\cdot0.03^2/4}=35.4\text{ m/s}$$

Sau khi đập, nước tỏa ra dọc theo tấm nên vận tốc theo phương ngang bằng 0:

$$-R=\rho Q(0-v_1)\Rightarrow R=1000\cdot0.025\cdot35.4=884\text{ N}$$`),
  B('s59', 'eu', 'Tia nước nâng tấm nặng', 8, T`Tia nước thẳng đứng đường kính 60 mm đập vào mặt dưới của tấm phẳng và giữ tấm đứng yên. Tấm và vật trên tấm nặng tổng cộng 825 N. Tìm vận tốc của tia.`,
  T`Lực của tia bằng trọng lượng:

$$F=\rho\omega v^2=825\text{ N}\qquad\omega=\frac{\pi\cdot0.06^2}4=0.002827\text{ m}^2$$

$$v=\sqrt{\frac{825}{1000\cdot0.002827}}=17.1\text{ m/s}$$`),
  B('s60', 'eu', 'Số chỉ của cân dưới bể nước', 12, T`Bể nặng 920 N chứa 1.1 m³ nước đặt trên cân. Nước đổ vào thẳng đứng từ ống 1 và chảy ra theo phương ngang ở ống 2, mỗi ống đường kính 60 mm, lưu lượng 80 l/s. Tìm số chỉ của cân.`,
  T`$$v=\frac{0.08}{\pi\cdot0.06^2/4}=28.3\text{ m/s}$$

Khối xét là nước trong bể cùng với bể. Theo phương đứng, nước vào mang động lượng hướng xuống, nước ra nằm ngang nên không có phần đứng:

$$F_c=G_b+\gamma V+\rho Qv_1$$

$F_c$ là lực của cân đẩy lên, $G_b$ là trọng lượng của bể.

$$F_c=920+9810\cdot1.1+1000\cdot0.08\cdot28.3$$

$$F_c=920+10791+2264=13975\text{ N}$$

Dòng ra ở ống 2 đẩy bể theo phương ngang, không ảnh hưởng số chỉ của cân.`),
  B('s61', 'eu', 'Cáp giữ sà lan khi đổ sỏi', 8, T`Băng tải đổ sỏi xuống sà lan với 700 kg/s, vận tốc 1.2 m/s nghiêng xuống 35° so với phương ngang. Sà lan được giữ bằng cáp nằm ngang. Tìm lực căng cáp.`,
  T`Sỏi rơi xuống rồi nằm yên trên sà lan, nên động lượng ngang giảm về 0. Chỉ xét phương ngang:

$$T=\dot m\,v\cos35°=700\cdot1.2\cdot0.819=688\text{ N}$$

$\dot m$ thay cho $\rho Q$. Phần đứng của động lượng làm sà lan chìm thêm một chút, cáp không chịu.`),
  B('s62', 'eu', 'Tấm cong bẻ tia nước 90°', 12, T`Tia nước đường kính 3 cm, vận tốc 10 m/s bị tấm cong bẻ lên 90°. Tìm lực cần để giữ tấm.`,
  T`$$\rho Qv=\rho\omega v^2=1000\cdot\frac{\pi\cdot0.03^2}4\cdot10^2=70.7\text{ N}$$

**Phương ngang:** nước vào 10 m/s, ra 0:

$$-R_x=\rho Q(0-v)\Rightarrow R_x=70.7\text{ N (hướng ngược tia)}$$

**Phương đứng:** nước vào 0, ra 10 m/s hướng lên:

$$R_y=\rho Q(v-0)=70.7\text{ N (hướng lên)}$$

$$R=\sqrt{70.7^2+70.7^2}=100.0\text{ N, nghiêng }45°$$`),
  B('s64', 'eu', 'Bơm và tấm chắn đặt trên cùng một xe', 15, T`Bơm đặt trên xe phun tia nước ngang 10 m/s, 3 dm³/s vào tấm chắn cũng gắn trên xe. Tấm bẻ tia để nước bắn ra nghiêng 60° so với phương ngang. Tìm lực $F$ để giữ xe đứng yên khi: (A) nước rơi lại vào bể trên xe; (B) nước rơi ra ngoài.`,
  T`Khối xét là cả xe, gồm bể, bơm, tấm chắn và nước. Lúc đầu nước đứng yên trong bể nên động lượng vào bằng 0.

**(A) Nước rơi lại vào bể:** không có gì đi ra khỏi khối. Động lượng ngang không đổi:

$$F=0$$

**(B) Nước bay ra ngoài** với 10 m/s, nghiêng 60°:

$$F=\rho Qv\cos60°=3\cdot10\cdot0.5=15\text{ N}$$

Lực giữ cùng chiều với phương ngang của tia bắn ra, vì xe bị đẩy lùi về phía ngược lại.`),
  B('s65', 'eu', 'Tia nước bị hứng lại trong xe', 10, T`Tia nước đường kính 5 cm, vận tốc 16 m/s đập vào tấm cong trên xe, bị bẻ góc $\theta$ rồi rơi vào bể trên xe. Tìm lực giữ xe khi $\theta=90°$ và khi $\theta$ khác.`,
  T`Khối xét là cả xe. Nước đi vào với động lượng $\rho Qv$ rồi nằm lại trong bể, không có nước đi ra.

$$F=\rho Qv=\rho\omega v^2=1000\cdot\frac{\pi\cdot0.05^2}4\cdot16^2=502.7\text{ N}$$

Góc $\theta$ chỉ ảnh hưởng bên trong khối xét, nên lực **không phụ thuộc** $\theta$.`),
  B('v1', 'eu', 'Tia từ bể đập vào tấm phẳng', 10, T`Nước từ bể có cột nước $H$ chảy qua ống ngang đường kính $d$, đập vuông góc vào tấm phẳng thẳng đứng. Bỏ qua ma sát. Tìm lực của tia lên tấm.`,
  T`Bernoulli từ mặt nước tới miệng ống: $v=\sqrt{2gH}$.

Định lý Euler 1 theo phương ngang, sau khi đập thì $v_x=0$:

$$R=\rho Qv=\rho\omega v^2=\rho\omega\cdot2gH=2\gamma H\frac{\pi d^2}4$$

Lực này gấp **đôi** áp lực tĩnh $\gamma H\omega$ của nước lên một nắp đậy miệng ống.`),
  B('v2', 'eu', 'Vật chẻ đôi tia nước', 12, T`Tia nước $Q_0$, $v_1$ đập vào mũi của vật đối xứng góc $\alpha$ mỗi bên, chia thành hai nhánh bằng nhau. Bỏ qua ma sát và trọng lượng nước. Tìm lực lên vật.`,
  T`Tia tự do nên $v_2=v_1=v$. Mỗi nhánh có $Q_1=\dfrac{Q_0}2$.

Chiếu lên phương $x$:

$$-R=2\cdot\rho\frac{Q_0}2v\cos\alpha-\rho Q_0v$$

$$R=\rho Q_0v(1-\cos\alpha)$$

Phương $y$: hai nhánh đối xứng nên triệt tiêu.

Các trường hợp riêng:

- $\alpha=90°$, tấm phẳng: $R=\rho Q_0v$.
- $\alpha=180°$, quay ngược tia: $R=2\rho Q_0v$, lớn nhất. Cánh tuabin gáo dùng cách này.`),
  B('v9', 'eu', 'Bơm tia', 20, T`Trong bơm tia, tia nước nhanh $v_0$ từ vòi đường kính $d$ trộn với nước chậm $v_1$ xung quanh trong ống đường kính $D$. Tới mặt cắt 2 vận tốc đều bằng $v_2$. Áp suất tại mặt cắt 1 coi như đều. Bỏ qua ma sát thành ống. Tìm $v_2$ và $p_2-p_1$.`,
  T`Đặt $m=\dfrac{d^2}{D^2}$ là phần diện tích của tia, $\omega=\dfrac{\pi D^2}4$.

**Liên tục:**

$$v_2=mv_0+(1-m)v_1$$

**Định lý Euler 1** theo phương ngang:

$$(p_1-p_2)\omega=\rho\omega v_2^2-\rho m\omega v_0^2-\rho(1-m)\omega v_1^2$$

$$p_2-p_1=\rho\left[mv_0^2+(1-m)v_1^2-v_2^2\right]$$

Thay $v_2$ vào rồi rút gọn:

$$p_2-p_1=\rho m(1-m)(v_0-v_1)^2$$

Kết quả luôn dương, nên trộn hai dòng làm áp suất tăng. Đó là cách bơm tia hoạt động.`),
  B('v14', 'eu', 'Xe chạy ngược chiều tia nước', 10, T`Tia nước vận tốc $V$ đập vào tấm phẳng trên xe, cần lực $F$ để giữ xe đứng yên. Nếu xe chạy đều với vận tốc $0.5V$ về phía vòi thì cần lực bằng bao nhiêu?`,
  T`**Xe đứng yên:** $F=\rho\omega V^2$.

**Xe chạy ngược chiều tia:** gắn hệ quy chiếu vào xe, vận tốc tương đối của tia là

$$V_r=V+0.5V=1.5V$$

$$F'=\rho\omega(1.5V)^2=2.25\rho\omega V^2=2.25F$$

Lực tăng 2.25 lần, vì cả vận tốc và lượng nước đập vào tấm mỗi giây đều tăng 1.5 lần.`),
  B('v16', 'eu', 'Lực giữ vòi phun', 18, T`Vòi phun gắn vào ống, đường kính giảm từ 8 cm xuống 3 cm, $Q=40$ l/s, nước phun ra khí quyển. Bỏ qua tổn thất. Tìm lực để giữ vòi.`,
  T`$$v_1=\frac{0.04}{\pi\cdot0.08^2/4}=7.96\text{ m/s}\qquad v_2=\frac{0.04}{\pi\cdot0.03^2/4}=56.6\text{ m/s}$$

**Bernoulli** tìm áp suất dư ở mặt cắt 1:

$$p_1=\frac\rho2(v_2^2-v_1^2)=500(56.59^2-7.96^2)=1569.5\text{ kPa}$$

**Định lý Euler 1** cho khối nước trong vòi, $R$ là lực của vòi lên nước:

$$p_1\omega_1-R=\rho Q(v_2-v_1)$$

$$p_1\omega_1=1569.5\cdot\frac{\pi\cdot0.08^2}4=7.889\text{ kN}$$

$$\rho Q(v_2-v_1)=40(56.59-7.96)=1.945\text{ kN}$$

$$R=7.889-1.945=5.94\text{ kN}$$

Nước đẩy vòi về phía trước 5.94 kN, nên phải giữ vòi bằng lực 5.94 kN kéo ngược về phía ống.`),
  ]);

  /* ===== Chương 5 và 7: tổn thất, đường ống ===== */
  STUDY.essay('BDKTTK', [
  B('s66', 'ms', 'Cồn chảy xuống qua ống rất nhỏ', 15, T`Cồn ($\delta=0.78$, $\mu=0.0012$ N·s/m²) chảy từ bể trên xuống bể dưới qua ống thẳng đứng đường kính 2 mm. Mặt cồn bể trên cao hơn đầu ống 0.6 m, ống dài 1.2 m, mặt cồn bể dưới thấp hơn đầu ống 0.4 m. Bỏ qua tổn thất cục bộ. Tìm lưu lượng.`,
  T`Bernoulli giữa hai mặt thoáng: toàn bộ độ chênh biến thành tổn thất dọc đường.

$$h_d=0.6+0.4=1.0\text{ m}$$

Ống rất nhỏ, đoán là chảy tầng. Hagen–Poiseuille với $\Delta p=\rho gh_d$:

$$Q=\frac{\pi\rho gh_dd^4}{128\mu l}=\frac{\pi\cdot780\cdot9.81\cdot1\cdot0.002^4}{128\cdot0.0012\cdot1.2}=2.09\cdot10^{-6}\text{ m}^3/\text{s}$$

**Kiểm tra lại:**

$$v=\frac{Q}{\pi d^2/4}=0.664\text{ m/s}\qquad Re=\frac{780\cdot0.664\cdot0.002}{0.0012}=863<2320$$

Đúng là chảy tầng. Lưu lượng khoảng 7.5 lít mỗi giờ.`),
  B('s67', 'ms', 'Nước nóng chảy qua ống 1 mm', 15, T`Nước ($\rho=992$ kg/m³, $\mu=6.51\cdot10^{-4}$ N·s/m²) chảy từ bình A xuống bình B qua ống thẳng đứng đường kính 1 mm, dài 0.30 m. Chênh lệch hai mặt nước 0.32 m. Bỏ qua tổn thất cục bộ. Tìm lưu lượng, kiểm tra chế độ chảy.`,
  T`$h_d=0.1+0.22=0.32$ m, $l=0.22+0.08=0.30$ m.

$$Q=\frac{\pi\rho gh_dd^4}{128\mu l}=\frac{\pi\cdot992\cdot9.81\cdot0.32\cdot10^{-12}}{128\cdot6.51\cdot10^{-4}\cdot0.30}=3.91\cdot10^{-7}\text{ m}^3/\text{s}$$

$$v=0.498\text{ m/s}\qquad Re=\frac{992\cdot0.498\cdot0.001}{6.51\cdot10^{-4}}=759<2320$$

Chảy tầng nên công thức dùng được. Lưu lượng khoảng 1.41 lít mỗi giờ.`),
  B('s71', 'ms', 'Chiều chảy giữa bể kín và bể hở', 20, T`Bể kín A có khí áp suất dư 34.5 kPa, mặt nước cao hơn D 1 m. Bể hở B có mặt nước cao hơn C 1.4 m. Ống CD dài 4.3 m, nghiêng 45°, đường kính 6 mm. Nước có $\gamma=9780$ N/m³, $\mu=0.8\cdot10^{-3}$ N·s/m². Tìm chiều chảy và lưu lượng.`,
  T`Chọn mặt chuẩn qua D, so tổng cột nước ở hai mặt thoáng:

$$H_A=1+\frac{34.5}{9.78}=4.528\text{ m}$$

$$H_B=4.3\sin45°+1.4=4.441\text{ m}$$

$H_A>H_B$ nên nước chảy **từ A sang B**, dù B ở cao hơn.

$$h_d=4.528-4.441=0.087\text{ m}$$

Đoán chảy tầng:

$$Q=\frac{\pi\gamma h_dd^4}{128\mu l}=\frac{\pi\cdot9780\cdot0.087\cdot0.006^4}{128\cdot0.8\cdot10^{-3}\cdot4.3}=7.87\cdot10^{-6}\text{ m}^3/\text{s}$$

$$v=0.278\text{ m/s}\qquad Re=\frac{997\cdot0.278\cdot0.006}{0.8\cdot10^{-3}}\approx2080<2320$$

Vẫn là chảy tầng, nhưng gần tới hạn.`),
  B('s68', 'ms', 'Ống dài 7 km nối hai hồ', 10, T`Ống dài 7 km, đường kính 50 mm, $\lambda=0.022$ nối hai hồ chênh nhau 98 m. Bỏ qua tổn thất cục bộ. Tìm lưu lượng.`,
  T`Ống rất dài nên cả độ chênh dùng để thắng ma sát:

$$98=\lambda\frac ld\frac{v^2}{2g}=0.022\cdot\frac{7000}{0.05}\cdot\frac{v^2}{2g}=3080\frac{v^2}{2g}$$

$$v=\sqrt{\frac{2\cdot9.81\cdot98}{3080}}=0.790\text{ m/s}$$

$$Q=0.790\cdot\frac{\pi\cdot0.05^2}4=1.55\cdot10^{-3}\text{ m}^3/\text{s}=1.55\text{ l/s}$$`),
  B('s69', 'ms', 'Ống có hai cút nối hai bể', 15, T`Ống đường kính 15 cm, $\lambda=0.016$ nối hai bể chênh nhau 36 m. Ống gồm ba đoạn 145 m, 36 m, 38 m. Hệ số tổn thất cục bộ: cửa vào 0.4, hai cút mỗi cút 0.8, cửa ra 1. Tìm vận tốc và lưu lượng.`,
  T`Tổng chiều dài $l=145+36+38=219$ m. $\sum\zeta=0.4+0.8+0.8+1=3.0$.

$$H=\left(\lambda\frac ld+\sum\zeta\right)\frac{v^2}{2g}$$

$$36=\left(0.016\cdot\frac{219}{0.15}+3.0\right)\frac{v^2}{2g}=26.36\,\frac{v^2}{2g}$$

$$v=\sqrt{\frac{2\cdot9.81\cdot36}{26.36}}=5.18\text{ m/s}$$

$$Q=5.18\cdot\frac{\pi\cdot0.15^2}4=0.0915\text{ m}^3/\text{s}$$`),
  B('s70', 'ms', 'Ống có van, xả ra khí quyển', 15, T`Nước từ bể chảy ra khí quyển qua ống đường kính 150 mm, $\lambda=0.023$, gồm ba đoạn 30 m, 12 m, 60 m. Hệ số tổn thất: cửa vào 0.5, hai cút mỗi cút 0.9, van 10. Miệng ra thấp hơn mặt nước 10 m. Tìm vận tốc và lưu lượng.`,
  T`$l=30+12+60=102$ m, $\sum\zeta=0.5+2\cdot0.9+10=12.3$.

Nước ra khí quyển còn vận tốc $v$, nên có thêm $\dfrac{v^2}{2g}$ ở miệng ra:

$$10=\left(1+\lambda\frac ld+\sum\zeta\right)\frac{v^2}{2g}=(1+15.64+12.3)\frac{v^2}{2g}=28.94\,\frac{v^2}{2g}$$

$$v=\sqrt{\frac{2\cdot9.81\cdot10}{28.94}}=2.60\text{ m/s}$$

$$Q=2.60\cdot\frac{\pi\cdot0.15^2}4=0.0460\text{ m}^3/\text{s}$$

Van chiếm hơn một phần ba tổng tổn thất. Mở van to hơn thì $\zeta$ giảm, nước chảy nhanh hơn.`),
  B('s72', 'do', 'Lưới ống hai vòng', 30, T`Lưới ống nằm ngang, nước vào A 0.03 m³/s và ra ở D 0.03 m³/s. $\lambda=0.02$ cho mọi ống, bỏ qua tổn thất cục bộ.

| Ống | Dài (m) | Đường kính (cm) |
|---|---|---|
| 1 (AC) | 1000 | 15 |
| 2 (AB) | 1200 | 20 |
| 3 (BC) | 1560 | 22 |
| 4 (CD) | 1200 | 20 |
| 5 (BD) | 1000 | 8 |

Tìm lưu lượng trong từng ống.`,
  T`**Hệ số cản** $S=\dfrac{8\lambda l}{\pi^2gd^5}$, $h=SQ^2$:

$$S_1=21762\quad S_2=S_4=6197\quad S_3=5002\quad S_5=504314$$

**Phương trình nút**, vào bằng ra:

$$\begin{aligned}A:\;&Q_1+Q_2=0.03\\C:\;&Q_1+Q_3=Q_4\\B:\;&Q_2=Q_3+Q_5\end{aligned}$$

**Phương trình vòng**, tổng tổn thất quanh một vòng bằng 0:

$$\begin{aligned}ABC:\;&S_1Q_1^2=S_2Q_2^2+S_3Q_3^2\\BCD:\;&S_5Q_5^2=S_3Q_3^2+S_4Q_4^2\end{aligned}$$

**Giải bằng cách thử dần:** đoán $Q_1$, tính $Q_2$ từ nút A, $Q_3$ từ vòng ABC, $Q_4$, $Q_5$ từ hai nút còn lại, rồi thử vào vòng BCD. Lệch thì sửa $Q_1$.

**Kết quả:**

| Ống | $Q$ (m³/s) | $h$ (m) |
|---|---|---|
| 1, A sang C | 0.01195 | 3.107 |
| 2, A sang B | 0.01805 | 2.019 |
| 3, B sang C | 0.01475 | 1.088 |
| 4, C sang D | 0.02670 | 4.417 |
| 5, B sang D | 0.00330 | 5.504 |

**Thử lại:** $2.019+1.088=3.107$ và $1.088+4.417=5.505$. Đúng.`),
  B('s73', 'do', 'Áp suất tại các nút của lưới ống', 12, T`Với lưới ống ở bài trước (slide 72), các nút cùng độ cao, áp suất dư tại A là 0.7 at. Tìm áp suất tại B, C, D.`,
  T`0.7 at ứng với cột nước 7 m. Các nút cùng độ cao, đường kính ống không cho tại nút nên bỏ qua cột vận tốc. Đi dọc ống thì trừ tổn thất:

$$\frac{p_B}\gamma=7-h_2=7-2.02=4.98\text{ m}$$

$$\frac{p_C}\gamma=7-h_1=7-3.11=3.89\text{ m}$$

$$\frac{p_D}\gamma=\frac{p_C}\gamma-h_4=3.89-4.42=-0.52\text{ m}$$

Đi theo B sang D cũng ra $4.98-5.50=-0.52$ m.

Tại D áp suất dư âm, tức là chân không khoảng 5.1 kPa. Muốn D không bị chân không thì phải tăng áp suất ở A.`, 's72'),
  B('s74', 'do', 'Công suất bơm nước lên bể', 22, T`Bơm đưa nước 300 m³/h từ bể có mặt nước ở cao độ 29 m lên bể ở cao độ 40 m. Ống hút $l_1=100$ m, $d_1=30$ cm, $\lambda_1=0.03$. Ống đẩy $l_2=200$ m, $d_2=25$ cm, $\lambda_2=0.026$. Bốn chỗ đánh dấu trên hình đều có $\zeta=6$: lưới chắn rác và cút ở ống hút, hai cút ở ống đẩy. Hiệu suất $\eta=0.75$. Tìm công suất trên trục bơm.`,
  T`*Ảnh tệp bài tập nhỏ nên app đọc $\zeta=6$ cho cả bốn chỗ. Nên mở slide 74 xem lại.*

$$Q=\frac{300}{3600}=0.0833\text{ m}^3/\text{s}\qquad v_1=1.18\text{ m/s}\qquad v_2=1.70\text{ m/s}$$

**Tổn thất ống hút:**

$$h_1=\left(0.03\cdot\frac{100}{0.3}+2\cdot6\right)\frac{1.179^2}{2g}=22\cdot0.0708=1.56\text{ m}$$

**Tổn thất ống đẩy:**

$$h_2=\left(0.026\cdot\frac{200}{0.25}+2\cdot6\right)\frac{1.698^2}{2g}=32.8\cdot0.1469=4.82\text{ m}$$

**Cột nước của bơm:**

$$H_b=(40-29)+1.56+4.82=17.38\text{ m}$$

**Công suất trên trục:**

$$N=\frac{\gamma QH_b}\eta=\frac{9.81\cdot0.0833\cdot17.38}{0.75}=18.9\text{ kW}$$

Đề không cho hệ số tổn thất chỗ ống vào bể trên nên app bỏ qua.`),
  B('s75', 'do', 'Lưu lượng của bơm dầu', 18, T`Bơm có công suất trên trục 185 kW, hiệu suất 0.78, đưa dầu $\delta=0.87$ từ bể ở cao độ 150 m lên cao độ 200 m. Tổng tổn thất 12 m. Ống đẩy đường kính 160 mm, dầu phun ra khí quyển. Tìm lưu lượng.`,
  T`Công suất dầu nhận được: $N_d=0.78\cdot185=144.3$ kW.

**Bernoulli** từ mặt dầu bể dưới tới miệng ra:

$$H_b=(200-150)+12+\frac{v^2}{2g}\qquad v=\frac Q{\pi\cdot0.16^2/4}=49.74Q$$

$$144.3=0.87\cdot9.81\,Q\left(62+126.1Q^2\right)$$

Thử dần: lần đầu bỏ $v^2/2g$ được $Q=0.273$. Thay vào ngoặc rồi tính lại vài lần, kết quả dừng ở

$$Q=0.243\text{ m}^3/\text{s}\qquad v=12.1\text{ m/s}\qquad\frac{v^2}{2g}=7.47\text{ m}$$

Kiểm tra: $0.87\cdot9.81\cdot0.2434\cdot(62+7.47)=144.3$. Đúng.`),
  ]);

  /* ===== Đề ===== */
  STUDY.papers('BDKTTK', [
    { id: 'k1', name: 'Đề thi cũ (phần nhìn thấy)', min: 75, f: 'd1', about: 'Đề thật, lấy từ ảnh Dung gửi. Ảnh bị khuất bốn ý đầu của câu 1, nên ở đây chỉ có 8 điểm. Chữ đề viết lại bằng tiếng Việt, số liệu giữ nguyên. Ảnh không ghi thời gian làm bài, 75 phút là app tự đặt.', qs: [['ly-22', 1], ['ly-25', 1], ['ly-27', 1], ['d2', 2.5], ['d3', 2.5]] },
    { id: 'l1', name: 'Bộ luyện số 1', min: 90, own: 1, about: 'App tự ghép theo cấu trúc đề cũ: năm câu lý thuyết, một bài cửa cong, một bài tia nước.', qs: [['ly-7', 1], ['ly-11', 1], ['ly-17', 1], ['ly-23', 1], ['ly-26', 1], ['s40', 2.5], ['s63', 2.5]] },
    { id: 'l2', name: 'Bộ luyện số 2', min: 90, own: 1, about: 'App tự ghép theo cấu trúc đề cũ. Cửa cong lồi về phía nước, tia nước bị bẻ 90°.', qs: [['ly-9', 1], ['ly-10', 1], ['ly-19', 1], ['ly-21', 1], ['ly-28', 1], ['s41', 2.5], ['s62', 2.5]] },
    { id: 'l3', name: 'Bộ luyện số 3', min: 90, own: 1, about: 'App tự ghép theo cấu trúc đề cũ. Trụ tròn có nước hai bên và lực giữ vòi phun.', qs: [['ly-4', 1], ['ly-13', 1], ['ly-14', 1], ['ly-22', 1], ['ly-25', 1], ['p5', 2.5], ['v16', 2.5]] },
    { id: 'l4', name: 'Bộ luyện số 4', min: 90, own: 1, about: 'App tự ghép theo cấu trúc đề cũ. Lý thuyết trải tới chương 8, vòm bán cầu và số chỉ của cân.', qs: [['ly-12', 1], ['ly-24', 1], ['ly-27', 1], ['ly-35', 1], ['ly-37', 1], ['s43', 2.5], ['s60', 2.5]] },
  ]);
}
