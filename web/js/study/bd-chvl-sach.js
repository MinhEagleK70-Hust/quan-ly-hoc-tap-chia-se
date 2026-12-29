/* Bài tập lấy từ sách Mechanics of Materials (Pytel, Kiusalaas, bản in lần 2) cho môn Cơ học vật liệu của Thùy Dung (BDCHVL). Nạp sau bd-chvl-tuluan.js.
   Đề viết lại bằng lời của app, chỉ giữ số liệu, ghi số bài và số trang trong sách. Hình do app tự vẽ, ở bd-chvl-sach-hinh.js.
   Lời giải do app soạn theo đúng các bước của ví dụ trong slide (cân bằng, điều kiện biến dạng, định luật Hooke, giải). Thùy Dung dặn giữ nguyên cách giải này, đừng đổi sang cách khác.
   "Bài thầy giao trong slide" là các số bài ghi ở mục Homework của slide. Số liệu đã tính lại bằng máy, bài số chẵn đã so với đáp án cuối sách. Không đổi id. */
{
  const T = STUDY.dam.r, end = '\n\n*Lời giải do app soạn theo các bước trong slide, số liệu đã tính lại bằng máy.*';
  STUDY.essay('BDCHVL', [

  /* ===== keo ===== */
  {id: 'b1-4', t: 'keo', n: 'Thanh ba đoạn, bốn lực dọc', min: 10, s: 'Bài 1.4, sách Mechanics of Materials, trang 13. Bài thầy giao trong slide', q: T`{{fig:cvB1_4}}

Thanh ghép gồm ba đoạn: đồng thanh 400 mm², nhôm 600 mm², thép 300 mm². Bốn lực dọc đặt như hình, $P=10$ kN. Tính ứng suất trong từng đoạn, ghi rõ kéo hay nén.`,
   a: T`**Cân bằng, từ sơ đồ vật thể tự do** (FBD)

Cắt từng đoạn, giữ phần bên trái, viết $\sum F=0$. Kéo là dương.

$$P_{br}=-2P=-20\text{ kN}$$

$$P_{al}=-2P+4P=20\text{ kN}$$

$$P_{st}=-2P+4P+P=30\text{ kN}$$

Thử lại từ đầu phải: đoạn thép bị kéo bởi $3P=30$ kN. Khớp.

**Ứng suất**

$$\sigma_{br}=\frac{20000}{400}=50\text{ MPa (C)}$$

$$\sigma_{al}=\frac{20000}{600}=33.3\text{ MPa (T)}$$

$$\sigma_{st}=\frac{30000}{300}=100\text{ MPa (T)}$$

Chữ T là kéo (tension), chữ C là nén (compression), ghi như slide.`},
  {id: 'b1-6', t: 'keo', n: 'Cột gỗ giữ bằng hai dây cáp', min: 12, s: 'Bài 1.6, sách Mechanics of Materials, trang 13. Bài thầy giao trong slide', q: T`{{fig:cvB1_6}}

Cột gỗ $AC$ được giữ bằng hai dây cáp đường kính 1/4 in., nghiêng 60° so với mặt đất. Ứng suất cho phép của cáp là 60000 psi, của gỗ là 200 psi. Tìm đường kính $d$ nhỏ nhất của cột để cột chịu được khi cáp căng tới mức cho phép.`,
   a: T`**Lực trong cáp** khi căng tới mức cho phép:

$$T=\sigma A=60000\cdot\frac{\pi(0.25)^2}{4}=2945\text{ lb}$$

**Cân bằng, từ sơ đồ vật thể tự do** (FBD)

Xét nút A, hai dây kéo xuống, cột đẩy lên một lực $P$:

$$\sum F_y=0:\quad P=2T\sin60^\circ=2\cdot2945\cdot0.8660=5101\text{ lb (C)}$$

**Điều kiện bền của gỗ**

$$\frac{\pi d^2}{4}=\frac{P}{\sigma_w}=\frac{5101}{200}=25.51\text{ in.}^2\Rightarrow d=5.70\text{ in.}$$

Khớp đáp án cuối sách.`},
  {id: 'b1-8', t: 'keo', n: 'Cột ba vật liệu, tìm P lớn nhất', min: 12, s: 'Bài 1.8, sách Mechanics of Materials, trang 14. Bài thầy giao trong slide', q: T`{{fig:cvB1_8}}

Cột gồm ba đoạn: thép 500 mm², gỗ 2000 mm², bê tông 8000 mm². Ứng suất cho phép lần lượt là 120, 12 và 16 MPa. Lực $2P$ ấn xuống ở đỉnh, tổng lực $P$ đẩy lên ở chỗ thép gặp gỗ, tổng lực $4P$ ấn xuống ở chỗ gỗ gặp bê tông. Tìm $P$ lớn nhất.`,
   a: T`**Cân bằng, từ sơ đồ vật thể tự do** (FBD)

Cắt từng đoạn, giữ phần bên trên. Cả ba đoạn đều chịu nén:

$$P_{st}=2P,\quad P_{ti}=2P-P=P,\quad P_{co}=P+4P=5P$$

**Điều kiện bền từng đoạn**, $P=\sigma_wA$:

$$2P=120\cdot500\Rightarrow P=30\text{ kN}$$

$$P=12\cdot2000\Rightarrow P=24\text{ kN}$$

$$5P=16\cdot8000\Rightarrow P=25.6\text{ kN}$$

Lấy giá trị nhỏ nhất: $P=24$ kN, gỗ quyết định.

Khớp đáp án cuối sách.`},
  {id: 'b1-16', t: 'keo', n: 'Thanh treo hai dây, tìm lực và vị trí', min: 15, s: 'Bài 1.16, sách Mechanics of Materials, trang 15. Bài thầy giao trong slide', q: T`{{fig:cvB1_16}}

Thanh đồng chất $AB$ nặng 1000 kg, dài 2 m, treo nằm ngang bằng hai dây $AC$ và $BD$, mỗi dây 400 mm². Ứng suất cho phép là 100 MPa ở dây $AC$ và 50 MPa ở dây $BD$. Tìm lực $P$ lớn nhất treo thêm vào thanh và khoảng cách $x$ từ A tới chỗ đặt lực.`,
   a: T`Muốn $P$ lớn nhất thì cả hai dây cùng đạt ứng suất cho phép.

$$P_{AC}=100\cdot400=40000\text{ N}$$

$$P_{BD}=50\cdot400=20000\text{ N}$$

$$W=1000\cdot9.81=9810\text{ N}$$

**Cân bằng, từ sơ đồ vật thể tự do** (FBD)

$$\sum F_y=0:\quad P=40000+20000-9810=50190\text{ N}=50.2\text{ kN}$$

$$\sum M_A=0:\quad 20000\cdot2-9810\cdot1-50190x=0$$

$$\Rightarrow x=0.602\text{ m}=602\text{ mm}$$

Khớp đáp án cuối sách.`},
  {id: 'b1-23', t: 'keo', n: 'Khối gỗ có thớ nghiêng', min: 12, s: 'Bài 1.23, sách Mechanics of Materials, trang 17. Bài thầy giao trong slide', q: T`{{fig:cvB1_23}}

Khối gỗ mặt cắt 50 × 100 mm chịu nén dọc trục, thớ gỗ nghiêng 20° so với phương ngang. Gỗ chịu được 18 MPa khi nén và 4 MPa khi trượt dọc thớ. Tìm lực nén $P$ lớn nhất.`,
   a: T`Mặt thớ nghiêng 20° so với mặt cắt ngang nên $\theta=20^\circ$ trong công thức mặt cắt nghiêng. $A=50\cdot100=5000$ mm².

**Theo ứng suất nén lớn nhất** (trên mặt cắt ngang):

$$P=\sigma_wA=18\cdot5000=90000\text{ N}=90\text{ kN}$$

**Theo ứng suất cắt trên thớ:**

$$\tau=\frac{P}{2A}\sin2\theta\Rightarrow P=\frac{2A\tau_w}{\sin2\theta}=\frac{2\cdot5000\cdot4}{\sin40^\circ}=62229\text{ N}=62.2\text{ kN}$$

Lấy giá trị nhỏ hơn: $P=62.2$ kN, cắt dọc thớ quyết định.`},
  {id: 'b1-26', t: 'keo', n: 'Lực đột lỗ', min: 6, s: 'Bài 1.26, sách Mechanics of Materials, trang 21. Bài thầy giao trong slide', q: T`{{fig:cvB1_26}}

Cần lực bao nhiêu để đột một lỗ đường kính 20 mm trên tấm dày 25 mm? Tấm bị cắt đứt khi ứng suất cắt đạt 350 MPa.`,
   a: T`Diện tích bị cắt là **mặt xung quanh** của miếng tròn rơi ra, không phải diện tích hình tròn:

$$A=\pi dt=\pi\cdot20\cdot25=1570.8\text{ mm}^2$$

$$P=\tau A=350\cdot1570.8=550\cdot10^3\text{ N}=550\text{ kN}$$

Khớp đáp án cuối sách.`},
  {id: 'b1-28', t: 'keo', n: 'Bu lông chịu cắt ở hai mặt', min: 6, s: 'Bài 1.28, sách Mechanics of Materials, trang 21. Bài thầy giao trong slide', q: T`{{fig:cvB1_28}}

Bu lông của mối nối chạc chịu lực $P=400$ kN. Ứng suất cắt cho phép là 300 MPa. Tìm đường kính bu lông nhỏ nhất.`,
   a: T`Bu lông bị cắt ở **hai mặt**, nên mỗi mặt chịu một nửa lực:

$$V=\frac P2=200\text{ kN}$$

$$A=\frac{V}{\tau_w}=\frac{200000}{300}=666.7\text{ mm}^2=\frac{\pi d^2}{4}\Rightarrow d=29.1\text{ mm}$$

Khớp đáp án cuối sách.`},
  {id: 'b1-37', t: 'keo', n: 'Bàn đạp, chốt và dây cáp', min: 15, s: 'Bài 1.37, sách Mechanics of Materials, trang 22. Bài thầy giao trong slide', q: T`{{fig:cvB1_37}}

Bàn đạp $ABC$ quay quanh chốt ở B. Lực đạp $P$ đặt ở A, cáp kéo ở C nghiêng 10° xuống dưới phương ngang. Chốt B đường kính 6 mm, chịu cắt ở một mặt, ứng suất cho phép 28 MPa. Cáp đường kính 3 mm, ứng suất cho phép 140 MPa. Tìm $P$ lớn nhất.`,
   a: T`**Cân bằng, từ sơ đồ vật thể tự do** (FBD)

$$\sum M_B=0:\quad P\cdot150-(T\sin10^\circ)\cdot50=0\Rightarrow T=\frac{3P}{\sin10^\circ}=17.28P$$

$$B_x=T\cos10^\circ=17.01P,\qquad B_y=P+T\sin10^\circ=4P$$

$$B=\sqrt{17.01^2+4^2}\,P=17.48P$$

**Điều kiện bền của cáp**

$$17.28P=140\cdot\frac{\pi\cdot3^2}{4}=989.6\Rightarrow P=57.3\text{ N}$$

**Điều kiện bền của chốt** (cắt ở một mặt)

$$17.48P=28\cdot\frac{\pi\cdot6^2}{4}=791.7\Rightarrow P=45.3\text{ N}$$

Lấy giá trị nhỏ hơn: $P=45.3$ N, chốt quyết định.`},
  {id: 'b1-30', t: 'keo', n: 'Mối nối ba đinh tán', min: 12, s: 'Bài 1.30, sách Mechanics of Materials, trang 21', q: T`{{fig:cvB1_30}}

Hai tấm thép 130 × 25 mm nối chồng bằng ba đinh tán đường kính 20 mm. Lực kéo $P=50$ kN chia đều cho ba đinh. Tính ứng suất cắt trong đinh, ứng suất ép dập giữa đinh và tấm, và ứng suất kéo lớn nhất trong tấm (ba đinh nằm thẳng hàng theo phương lực).`,
   a: T`**Cắt đinh:** mỗi đinh chịu $V=\dfrac{50}{3}=16.67$ kN, cắt ở một mặt.

$$\tau=\frac{V}{A}=\frac{16667}{\pi\cdot20^2/4}=53.1\text{ MPa}$$

**Ép dập:** diện tích là $td=25\cdot20=500$ mm².

$$\sigma_b=\frac{16667}{500}=33.3\text{ MPa}$$

**Kéo trong tấm:** mặt cắt yếu nhất đi qua một lỗ đinh.

$$\sigma=\frac{P}{(b-d)t}=\frac{50000}{(130-20)\cdot25}=18.18\text{ MPa}$$

Khớp đáp án cuối sách.`},

  /* ===== hk ===== */
  {id: 'b2-12', t: 'hk', n: 'Thanh gỗ chịu ba lực, độ dài thay đổi', min: 10, s: 'Bài 2.12, sách Mechanics of Materials, trang 43', q: T`{{fig:cvB2_12}}

Thanh gỗ ngàm ở A, mặt cắt 1750 mm², $E=12$ GPa, chịu ba lực dọc như hình. Tính độ thay đổi chiều dài của cả thanh.`,
   a: T`**Cân bằng, từ sơ đồ vật thể tự do** (FBD)

Cắt từng đoạn, giữ phần bên phải. Kéo là dương:

$$P_{CD}=20\text{ kN}$$

$$P_{BC}=20-35=-15\text{ kN}$$

$$P_{AB}=20-35+40=25\text{ kN}$$

**Độ dãn**

$$\delta=\sum\frac{PL}{EA}=\frac{(20\cdot3000-15\cdot3000+25\cdot1500)\cdot10^3}{12000\cdot1750}=2.50\text{ mm}$$

Kết quả dương nên thanh **dài thêm** 2.50 mm.

Khớp đáp án cuối sách.`},
  {id: 'b2-13', t: 'hk', n: 'Thanh thép và đồng, ba điều kiện', min: 15, s: 'Bài 2.13, sách Mechanics of Materials, trang 43', q: T`{{fig:cvB2_13}}

Thanh thép $AB$ dài 1 m, 480 mm², $E=200$ GPa nối với thanh đồng thanh $BC$ dài 2 m, 650 mm², $E=80$ GPa. Lực $3P$ đặt ở B hướng về phía C, lực $2P$ ở C ép ngược lại. Ứng suất không quá 140 MPa ở thép và 120 MPa ở đồng thanh, chiều dài cả thanh không đổi quá 3 mm. Tìm $P$ lớn nhất.`,
   a: T`**Cân bằng, từ sơ đồ vật thể tự do** (FBD)

Giữ phần phía C: $P_{BC}=-2P$ (nén), $P_{AB}=-2P+3P=P$ (kéo).

**Bền của thép:** $P=140\cdot480=67200$ N.

**Bền của đồng thanh:** $2P=120\cdot650\Rightarrow P=39000$ N.

**Điều kiện độ dài:**

$$\delta=\frac{P\cdot1000}{200000\cdot480}-\frac{2P\cdot2000}{80000\cdot650}$$

$$=(1.042-7.692)\cdot10^{-5}P=-6.651\cdot10^{-5}P$$

$$6.651\cdot10^{-5}P=3\Rightarrow P=45108\text{ N}$$

Lấy giá trị nhỏ nhất: $P=39.0$ kN, đồng thanh quyết định.`},
  {id: 'b2-30', t: 'hk', n: 'Tấm đồng kéo hai phương', min: 8, s: 'Bài 2.30, sách Mechanics of Materials, trang 52', q: T`Tấm đồng đỏ bị kéo theo hai phương $x$ và $y$. Đo được $\varepsilon_x=0.40\cdot10^{-3}$, $\varepsilon_y=0.30\cdot10^{-3}$. Cho $E=110$ GPa, $\nu=0.35$. Tính $\sigma_x$ và $\sigma_y$.`,
   a: T`**Định luật Hooke hai phương**, $\sigma_z=0$:

$$\varepsilon_x=\frac1E(\sigma_x-\nu\sigma_y),\qquad\varepsilon_y=\frac1E(\sigma_y-\nu\sigma_x)$$

Giải hai phương trình này:

$$\sigma_x=\frac{E(\varepsilon_x+\nu\varepsilon_y)}{1-\nu^2}=\frac{110000(0.40+0.35\cdot0.30)\cdot10^{-3}}{1-0.35^2}=63.3\text{ MPa (T)}$$

$$\sigma_y=\frac{E(\varepsilon_y+\nu\varepsilon_x)}{1-\nu^2}=\frac{110000(0.30+0.35\cdot0.40)\cdot10^{-3}}{1-0.35^2}=55.2\text{ MPa (T)}$$

Khớp đáp án cuối sách.`},
  {id: 'b2-48', t: 'hk', n: 'Cột bê tông cốt thép', min: 12, s: 'Bài 2.48, sách Mechanics of Materials, trang 59', q: T`{{fig:cvB2_48}}

Cột bê tông 250 × 250 mm có bốn thanh thép, tổng diện tích thép 1250 mm². Ứng suất cho phép là 180 MPa ở thép và 15 MPa ở bê tông. $E_{st}=200$ GPa, $E_{co}=24$ GPa. Tìm lực nén $P$ lớn nhất.`,
   a: T`**Cân bằng** (equilibrium)

$$\sum F_y=0:\quad P_{st}+P_{co}=P\quad(1)$$

Một phương trình, hai ẩn, nên cột là siêu tĩnh.

**Điều kiện biến dạng** (compatibility)

Thép và bê tông ngắn lại như nhau: $\delta_{st}=\delta_{co}$.

**Định luật Hooke**

$$\frac{\sigma_{st}L}{E_{st}}=\frac{\sigma_{co}L}{E_{co}}\Rightarrow\sigma_{st}=\frac{200}{24}\sigma_{co}=8.333\sigma_{co}\quad(2)$$

**Chọn vật liệu quyết định.** Bê tông đạt 15 MPa thì thép mới chịu $8.333\cdot15=125$ MPa, nhỏ hơn 180 MPa. Vậy bê tông quyết định.

$$A_{co}=250^2-1250=61250\text{ mm}^2$$

$$P=125\cdot1250+15\cdot61250=1.075\cdot10^6\text{ N}=1.075\text{ MN}$$

Khớp đáp án cuối sách.`},
  {id: 'b2-50', t: 'hk', n: 'Bệ cứng trên ba thanh, có khe 0,1 mm', min: 18, s: 'Bài 2.50, sách Mechanics of Materials, trang 59', q: T`{{fig:cvB2_50}}

Bệ cứng tựa trên hai thanh thép cao 250 mm, mỗi thanh 1400 mm². Thanh nhôm ở giữa có diện tích 2800 mm², thấp hơn 0.1 mm. $E_{st}=200$ GPa, $E_{al}=70$ GPa. Đặt lực 400 kN lên giữa bệ. Tính ứng suất trong thanh nhôm.`,
   a: T`**Kiểm tra chạm khe.** Chỉ có thép chịu lực thì $\delta_{st}=\dfrac{400000\cdot250}{200000\cdot2800}=0.179$ mm, lớn hơn 0.1 mm. Vậy bệ có chạm thanh nhôm.

**Cân bằng** (equilibrium)

$$P_{st}+P_{al}=400000\quad(1)$$

**Điều kiện biến dạng** (compatibility)

$$\delta_{st}=\delta_{al}+0.1$$

**Định luật Hooke**

$$\frac{P_{st}\cdot250}{200000\cdot2800}=\frac{P_{al}\cdot249.9}{70000\cdot2800}+0.1\quad(2)$$

Thay $P_{st}=400000-P_{al}$ từ (1) vào (2):

$$P_{al}=45643\text{ N}\Rightarrow\sigma_{al}=\frac{45643}{2800}=16.30\text{ MPa (C)}$$

Khớp đáp án cuối sách.`},
  {id: 'b2-78', t: 'hk', n: 'Thanh giữa hai tường có khe, nóng lên', min: 8, s: 'Bài 2.78, sách Mechanics of Materials, trang 68', q: T`{{fig:cvB2_78}}

Thanh đồng thanh dài 3 m, 350 mm², đặt giữa hai tường cứng. Ở −20 °C còn khe $\Delta=2.2$ mm. Tìm nhiệt độ để ứng suất nén trong thanh bằng 30 MPa. $\alpha=18.0\cdot10^{-6}$/°C, $E=80$ GPa.`,
   a: T`**Điều kiện biến dạng** (compatibility)

Dãn nở vì nhiệt trừ đi phần bị ép ngắn lại thì vừa đúng bằng khe:

$$\delta_T-\delta_P=\Delta$$

**Định luật Hooke**

$$\alpha\Delta T\,L-\frac{\sigma L}{E}=\Delta$$

$$18.0\cdot10^{-6}\cdot\Delta T\cdot3000-\frac{30\cdot3000}{80000}=2.2$$

$$0.054\,\Delta T=2.2+1.125=3.325\Rightarrow\Delta T=61.6\text{ °C}$$

Nhiệt độ cần tìm: $T=-20+61.6=41.6$ °C.

Khớp đáp án cuối sách.`},
  {id: 'b2-82', t: 'hk', n: 'Ba thanh, có khe và nhiệt độ tăng', min: 18, s: 'Bài 2.82, sách Mechanics of Materials, trang 69', q: T`{{fig:cvB2_82}}

Tấm cứng gắn vào hai thanh đồng đỏ cao 750 mm. Thanh nhôm ở giữa thấp hơn $\Delta=0.18$ mm. Nhiệt độ tăng 85 °C, bỏ qua trọng lượng. Tính ứng suất trong mỗi thanh.

| | $A$ (mm²) | $\alpha$ (1/°C) | $E$ (GPa) |
|---|---|---|---|
| Mỗi thanh đồng đỏ | 500 | $16.8\cdot10^{-6}$ | 120 |
| Thanh nhôm | 400 | $23.1\cdot10^{-6}$ | 70 |`,
   a: T`**Kiểm tra chạm khe.** Dãn nở tự do: đồng $16.8\cdot10^{-6}\cdot85\cdot750=1.071$ mm, nhôm $23.1\cdot10^{-6}\cdot85\cdot749.8=1.472$ mm. Nhôm dài hơn đồng 0.401 mm, lớn hơn khe 0.18 mm, nên nhôm đội tấm lên.

**Cân bằng** (equilibrium)

Nhôm bị nén lực $P_{al}$, mỗi thanh đồng bị kéo lực $P_{cu}$:

$$P_{al}=2P_{cu}\quad(1)$$

**Điều kiện biến dạng** (compatibility)

$$(\delta_T)_{al}-(\delta_P)_{al}=(\delta_T)_{cu}+(\delta_P)_{cu}+0.18$$

**Định luật Hooke**

$$1.472-\frac{P_{al}\cdot749.8}{70000\cdot400}=1.071+\frac{P_{cu}\cdot750}{120000\cdot500}+0.18\quad(2)$$

Thay (1) vào (2): $P_{al}=6700$ N, $P_{cu}=3350$ N.

$$\sigma_{cu}=\frac{3350}{500}=6.70\text{ MPa (T)},\qquad\sigma_{al}=\frac{6700}{400}=16.75\text{ MPa (C)}$$

Đáp án cuối sách là 6.71 và 16.77 MPa, lệch một chút do làm tròn.`},

  /* ===== xo ===== */
  {id: 'b3-2', t: 'xo', n: 'Trục giới hạn góc xoắn', min: 10, s: 'Bài 3.2, sách Mechanics of Materials, trang 86. Bài thầy giao trong slide', q: T`{{fig:cvB3_2}}

Trục thép đặc dài 6 m, một đầu ngàm, đầu tự do chịu mô men xoắn 12 kN·m. Góc xoắn không quá 3°. $G=83$ GPa. a) Tìm đường kính nhỏ nhất. b) Khi đó ứng suất cắt lớn nhất là bao nhiêu?`,
   a: T`**a) Theo góc xoắn.** Đổi ra radian: $\theta=3\cdot\dfrac{\pi}{180}=0.05236$ rad.

$$\theta=\frac{TL}{GJ}\Rightarrow J=\frac{TL}{G\theta}=\frac{12\cdot10^6\cdot6000}{83000\cdot0.05236}=16.57\cdot10^6\text{ mm}^4$$

$$J=\frac{\pi d^4}{32}\Rightarrow d=\sqrt{\sqrt{\frac{32J}{\pi}}}=114.0\text{ mm}$$

**b) Ứng suất cắt lớn nhất**

$$\tau_{max}=\frac{16T}{\pi d^3}=\frac{16\cdot12\cdot10^6}{\pi\cdot114.0^3}=41.3\text{ MPa}$$

Khớp đáp án cuối sách.`},
  {id: 'b3-14', t: 'xo', n: 'Trục bốn puly', min: 12, s: 'Bài 3.14, sách Mechanics of Materials, trang 88. Bài thầy giao trong slide', q: T`{{fig:cvB3_14}}

Trục nhôm đường kính 50 mm gắn bốn puly D, C, B, A, chịu các mô men xoắn như hình. $G=28$ GPa. Tính góc xoay của puly D so với puly A.`,
   a: T`**Cân bằng, từ sơ đồ vật thể tự do** (FBD)

Cắt từng đoạn, giữ phần phía D, viết $\sum M_x=0$. Lấy chiều của 800 N·m là dương:

$$T_{CD}=800$$

$$T_{BC}=800-1100=-300$$

$$T_{AB}=-300+900=600\text{ N·m}$$

**Góc xoắn**

$$J=\frac{\pi\cdot50^4}{32}=613.6\cdot10^3\text{ mm}^4$$

$$\theta=\sum\frac{TL}{GJ}=\frac{(800\cdot2-300\cdot3+600\cdot2)\cdot10^6}{28000\cdot613.6\cdot10^3}=0.1106\text{ rad}=6.34^\circ$$

Kết quả dương nên D xoay theo chiều mô men 800 N·m, tức là thuận chiều kim đồng hồ khi nhìn từ D về A.

Khớp đáp án cuối sách.`},
  {id: 'b3-24', t: 'xo', n: 'Lõi thép trong ống nhôm, chốt lệch lỗ', min: 15, s: 'Bài 3.24, sách Mechanics of Materials, trang 89. Bài thầy giao trong slide', q: T`{{fig:cvB3_24}}

Lõi thép đường kính 40 mm nằm lỏng trong ống nhôm 40/50 mm. Cả hai gắn vào tường ở A và chốt với nhau ở B, cách tường 3 m. Lỗ chốt bị lệch nên phải vặn lõi thép bằng $T_0=750$ N·m mới lắp được chốt. Tính mô men xoắn trong mỗi phần sau khi bỏ $T_0$. $G_{st}=80$ GPa, $G_{al}=28$ GPa.`,
   a: T`**Cân bằng** (equilibrium)

Bỏ $T_0$ thì không còn mô men ngoài, nên hai phần kéo ngược nhau:

$$T_{st}=T_{al}=T\quad(1)$$

**Điều kiện biến dạng** (compatibility)

Lõi thép xoắn lại một phần, ống nhôm bị xoắn theo. Tổng hai góc bằng góc lệch ban đầu:

$$\theta_{st}+\theta_{al}=\theta_0=\frac{T_0L}{G_{st}J_{st}}\quad(2)$$

**Thay số**

$$J_{st}=\frac{\pi\cdot40^4}{32}=251.3\cdot10^3,\qquad J_{al}=\frac{\pi(50^4-40^4)}{32}=362.3\cdot10^3\text{ mm}^4$$

$$\frac{T}{80\cdot251.3}+\frac{T}{28\cdot362.3}=\frac{750}{80\cdot251.3}$$

$$T\left(1+\frac{80\cdot251.3}{28\cdot362.3}\right)=750\Rightarrow2.982T=750\Rightarrow T=251\text{ N·m}$$

Khớp đáp án cuối sách.`},
  {id: 'b3-32', t: 'xo', n: 'Trục rỗng truyền công suất', min: 10, s: 'Bài 3.32, sách Mechanics of Materials, trang 91. Bài thầy giao trong slide', q: T`Trục chân vịt bằng thép, rỗng, đường kính ngoài 14 in., trong 10 in., dài 18 ft, truyền 5000 hp ở 189 vòng/phút. $G=12\cdot10^6$ psi. Tính ứng suất cắt lớn nhất và góc xoắn.`,
   a: T`Đổi đơn vị: $1$ hp $=550$ lb·ft/s, và $f=\dfrac{189}{60}=3.15$ vòng mỗi giây.

$$T=\frac{P}{2\pi f}=\frac{5000\cdot550}{2\pi\cdot3.15}=138.9\cdot10^3\text{ lb·ft}=1.667\cdot10^6\text{ lb·in.}$$

$$J=\frac{\pi(14^4-10^4)}{32}=2790\text{ in.}^4$$

$$\tau_{max}=\frac{Tr}{J}=\frac{1.667\cdot10^6\cdot7}{2790}=4180\text{ psi}$$

$$\theta=\frac{TL}{GJ}=\frac{1.667\cdot10^6\cdot(18\cdot12)}{12\cdot10^6\cdot2790}=0.01076\text{ rad}=0.616^\circ$$

Khớp đáp án cuối sách.`},
  {id: 'b3-18', t: 'xo', n: 'Trục hai vật liệu, ngàm hai đầu', min: 15, s: 'Bài 3.18, sách Mechanics of Materials, trang 89', q: T`{{fig:cvB3_18}}

Trục ghép ngàm ở A và C. Đoạn $AB$ bằng đồng thanh, đường kính 75 mm, $G=35$ GPa, dài 2 m. Đoạn $BC$ bằng thép, đường kính 50 mm, $G=83$ GPa, dài 1.5 m. Ứng suất cắt không quá 60 MPa ở đồng thanh và 80 MPa ở thép. Tìm $T$ lớn nhất đặt ở B.`,
   a: T`**Cân bằng** (equilibrium)

$$\sum M_x=0:\quad T_{br}+T_{st}=T\quad(1)$$

**Điều kiện biến dạng** (compatibility)

Mặt cắt B thuộc cả hai đoạn nên $\theta_{br}=\theta_{st}$:

$$J_{br}=\frac{\pi\cdot75^4}{32}=3.106\cdot10^6,\qquad J_{st}=\frac{\pi\cdot50^4}{32}=0.6136\cdot10^6\text{ mm}^4$$

$$\frac{T_{br}\cdot2000}{35\cdot3.106}=\frac{T_{st}\cdot1500}{83\cdot0.6136}\Rightarrow T_{br}=1.601T_{st}\quad(2)$$

**Theo ứng suất của từng vật liệu**, $T=\dfrac{\pi d^3\tau_w}{16}$:

$$T_{br}=\frac{\pi\cdot75^3\cdot60}{16}=4.970\text{ kN·m}$$

$$\Rightarrow T=4.970\left(1+\frac1{1.601}\right)=8.07\text{ kN·m}$$

$$T_{st}=\frac{\pi\cdot50^3\cdot80}{16}=1.963\text{ kN·m}\Rightarrow T=1.963(1+1.601)=5.11\text{ kN·m}$$

Lấy giá trị nhỏ hơn: $T=5.11$ kN·m, thép quyết định.

Khớp đáp án cuối sách.`},
  {id: 'b3-34', t: 'xo', n: 'Trục hai đường kính, ba bánh răng', min: 12, s: 'Bài 3.34, sách Mechanics of Materials, trang 91', q: T`{{fig:cvB3_34}}

Trục thép quay 4 vòng mỗi giây. Bánh C nhận 55 kW, bánh A lấy ra 35 kW, bánh B lấy ra 20 kW. $AB$ dài 4 m, đường kính 55 mm. $BC$ dài 2 m, đường kính 65 mm. $G=83$ GPa. Tính ứng suất cắt lớn nhất và góc xoay của A so với C.`,
   a: T`**Mô men xoắn**, $T=\dfrac{P}{2\pi f}$. Đoạn $AB$ truyền 35 kW, đoạn $BC$ truyền 55 kW:

$$T_{AB}=\frac{35000}{2\pi\cdot4}=1393\text{ N·m},\qquad T_{BC}=\frac{55000}{2\pi\cdot4}=2188\text{ N·m}$$

**Ứng suất**

$$\tau_{AB}=\frac{16\cdot1393\cdot10^3}{\pi\cdot55^3}=42.6\text{ MPa}$$

$$\tau_{BC}=\frac{16\cdot2188\cdot10^3}{\pi\cdot65^3}=40.6\text{ MPa}$$

Lớn nhất là 42.6 MPa, ở đoạn $AB$.

**Góc xoắn**

$$J_{AB}=\frac{\pi\cdot55^4}{32}=898.4\cdot10^3,\qquad J_{BC}=\frac{\pi\cdot65^4}{32}=1752\cdot10^3\text{ mm}^4$$

$$\theta=\frac{1393\cdot10^3\cdot4000}{83000\cdot898.4\cdot10^3}+\frac{2188\cdot10^3\cdot2000}{83000\cdot1752\cdot10^3}$$

$$=0.0747+0.0301=0.1048\text{ rad}=6.00^\circ$$

Khớp đáp án cuối sách.`},

  /* ===== nl ===== */
  {id: 'b4-13', t: 'nl', n: 'Dầm ngàm, tải đều rồi tăng dần', min: 18, s: 'Bài 4.13, sách Mechanics of Materials, trang 121. Bài thầy giao trong slide', q: T`{{fig:cvB4_13}}

Viết biểu thức V và M cho từng đoạn, rồi vẽ biểu đồ lực cắt và biểu đồ mô men uốn. Bỏ qua trọng lượng của dầm.`,
   a: T`Đầu A tự do nên đi từ A thì không cần tính phản lực trước.

Trên $BC$, tải tăng từ 2 lên 4 kN/m trong 3 m: $w=2+\dfrac23(x-2)$. Tách thành tải đều 2 và tải tam giác.

**Biểu thức V và M**, $x$ đo từ đầu trái:

| Đoạn | V (kN) | M (kN·m) |
|---|---|---|
| AB, $0<x<2$ | $-2x$ | $-x^2$ |
| BC, $2<x<5$ | $-2x-\dfrac{(x-2)^2}{3}$ | $-x^2-\dfrac{(x-2)^3}{9}$ |

Phần tam giác tới $x$ có lực $\dfrac12\cdot\dfrac23(x-2)^2$, đặt cách $x$ một đoạn $\dfrac{x-2}{3}$.

**Giá trị:** $V_B=-4$, $M_B=-4$, $V_C=-10-3=-13$ kN, $M_C=-25-3=-28$ kN·m. Mô men lớn nhất về trị số là 28 kN·m, ở ngàm C.

{{fig:cvB4_13D}}`},
  {id: 'b4-16', t: 'nl', n: 'Lực và ngẫu lực, có đoạn bằng 0', min: 15, s: 'Bài 4.16, sách Mechanics of Materials, trang 121. Bài thầy giao trong slide', q: T`{{fig:cvB4_16}}

Viết biểu thức V và M cho từng đoạn, rồi vẽ biểu đồ lực cắt và biểu đồ mô men uốn. Bỏ qua trọng lượng của dầm.`,
   a: T`**Phản lực gối**

$$\sum M_A=0:\quad 12R_D+48-12\cdot4=0\Rightarrow R_D=0$$

$$\sum F_y=0:\quad R_A=12\text{ kips}$$

**Biểu thức V và M**, $x$ đo từ đầu trái:

| Đoạn | V (kip) | M (kip·ft) |
|---|---|---|
| AB, $0<x<4$ | $12$ | $12x$ |
| BC, $4<x<8$ | $12-12=0$ | $12x-12(x-4)=48$ |
| CD, $8<x<12$ | $0$ | $48-48=0$ |

Ngẫu lực 48 kip·ft ngược chiều kim đồng hồ làm M tụt từ 48 về 0 tại C. Mô men lớn nhất 48 kip·ft, trên cả đoạn $BC$.

Khớp đáp án cuối sách.

{{fig:cvB4_16D}}`},
  {id: 'b4-18', t: 'nl', n: 'Dầm đầu thừa, tải đều và hai lực', min: 22, s: 'Bài 4.18, sách Mechanics of Materials, trang 121. Bài thầy giao trong slide', q: T`{{fig:cvB4_18}}

Viết biểu thức V và M cho từng đoạn, rồi vẽ biểu đồ lực cắt và biểu đồ mô men uốn. Bỏ qua trọng lượng của dầm.`,
   a: T`**Phản lực gối**

$$\sum M_A=0:\quad 12R_C=900\cdot4+(60\cdot18)\cdot9+400\cdot18=20520$$

$$\Rightarrow R_C=1710\text{ lb}$$

$$\sum F_y=0:\quad R_A=900+1080+400-1710=670\text{ lb}$$

**Biểu thức V và M**, $x$ đo từ đầu trái:

| Đoạn | V (lb) | M (lb·ft) |
|---|---|---|
| AB, $0<x<4$ | $670-60x$ | $670x-30x^2$ |
| BC, $4<x<12$ | $-230-60x$ | $-30x^2-230x+3600$ |
| CD, $12<x<18$ | $1480-60x$ | $-30x^2+1480x-16920$ |

**Giá trị:** $M_B=2200$ lb·ft, $M_C=-3480$ lb·ft, $M_D=0$. Mô men lớn nhất về trị số là 3480 lb·ft, ở gối C.

Khớp đáp án cuối sách.

{{fig:cvB4_18D}}`},
  {id: 'b4-22', t: 'nl', n: 'Vòm nửa tròn chịu ngẫu lực', min: 18, s: 'Bài 4.22, sách Mechanics of Materials, trang 121. Bài thầy giao trong slide', q: T`{{fig:cvB4_22}}

Vòm nửa tròn bán kính $R$, gối di động ở A, gối cố định ở C. Ngẫu lực $M_0$ ngược chiều kim đồng hồ đặt ở đỉnh B. Viết lực cắt V và mô men uốn M theo góc $\theta$. Bỏ qua trọng lượng.`,
   a: T`**Phản lực gối**

$$\sum M_C=0:\quad M_0-R_A\cdot2R=0\Rightarrow R_A=\frac{M_0}{2R}\text{ (up)}$$

$$R_C=\frac{M_0}{2R}\text{ (down)}$$

Cắt vòm ở góc $\theta$, giữ phần bên trái. Mặt cắt cách A theo phương ngang một đoạn $R-R\cos\theta$. Lực cắt là phần của $R_A$ theo phương bán kính.

**Đoạn AB**, $0<\theta<90^\circ$:

$$V=R_A\sin\theta=\frac{M_0}{2R}\sin\theta,\qquad M=R_A(R-R\cos\theta)=\frac{M_0}{2}(1-\cos\theta)$$

**Đoạn BC**, $90^\circ<\theta<180^\circ$, thêm ngẫu lực:

$$V=\frac{M_0}{2R}\sin\theta,\qquad M=\frac{M_0}{2}(1-\cos\theta)-M_0=-\frac{M_0}{2}(1+\cos\theta)$$

Khớp đáp án cuối sách.`},
  {id: 'b4-10', t: 'nl', n: 'Tải đều trên dầm có đầu thừa', min: 15, s: 'Bài 4.10, sách Mechanics of Materials, trang 120', q: T`{{fig:cvB4_10}}

Viết biểu thức V và M cho từng đoạn, rồi vẽ biểu đồ lực cắt và biểu đồ mô men uốn. Bỏ qua trọng lượng của dầm.`,
   a: T`**Phản lực gối**

$$\sum M_B=0:\quad 6R_C+(120\cdot3)\cdot1.5-(120\cdot6)\cdot3=0\Rightarrow R_C=270\text{ lb}$$

$$\sum F_y=0:\quad R_B=120\cdot9-270=810\text{ lb}$$

**Biểu thức V và M**, $x$ đo từ đầu trái:

| Đoạn | V (lb) | M (lb·ft) |
|---|---|---|
| AB, $0<x<3$ | $-120x$ | $-60x^2$ |
| BC, $3<x<9$ | $810-120x$ | $-60x^2+810x-2430$ |

**Chỗ V bằng 0:** $x=\dfrac{810}{120}=6.75$ ft, $M=303.75$ lb·ft. Ở gối B, $M=-540$ lb·ft, đây mới là mô men lớn nhất về trị số.

Khớp đáp án cuối sách.

{{fig:cvB4_10D}}`},
  {id: 'b4-12', t: 'nl', n: 'Tải đều một đoạn và ngẫu lực', min: 18, s: 'Bài 4.12, sách Mechanics of Materials, trang 120', q: T`{{fig:cvB4_12}}

Viết biểu thức V và M cho từng đoạn, rồi vẽ biểu đồ lực cắt và biểu đồ mô men uốn. Bỏ qua trọng lượng của dầm.`,
   a: T`**Phản lực gối**

$$\sum M_A=0:\quad 8R_C+12-(8\cdot5)\cdot2.5=0\Rightarrow R_C=11\text{ kN}$$

$$\sum F_y=0:\quad R_A=40-11=29\text{ kN}$$

**Biểu thức V và M**, $x$ đo từ đầu trái:

| Đoạn | V (kN) | M (kN·m) |
|---|---|---|
| AB, $0<x<5$ | $29-8x$ | $29x-4x^2$ |
| BC, $5<x<8$ | $-11$ | $88-11x$ |

**Chỗ V bằng 0:** $x=\dfrac{29}{8}=3.625$ m, $M_{max}=29\cdot3.625-4\cdot3.625^2=52.6$ kN·m.

Tại B, M tụt từ 45 xuống 33, đúng bằng ngẫu lực 12 kN·m ngược chiều kim đồng hồ.

Khớp đáp án cuối sách.

{{fig:cvB4_12D}}`},

  /* ===== uon ===== */
  {id: 'ba-17', t: 'uon', n: 'I của cột ghép từ thép hình', min: 15, s: 'Bài A.17, sách Mechanics of Materials, trang 499. Bài thầy giao trong slide', q: T`{{fig:cvBA_17}}

Cột ghép từ hai tấm thép 400 × 20 mm và hai thanh thép chữ C số hiệu C310 × 30.8. Lưng mỗi thanh C cách trục $y$ 100 mm. Tính $I_x$ và $I_y$. Bảng thép cho mỗi thanh C: cao 305 mm, $A=3920$ mm², $I_x=53.7\cdot10^6$ mm⁴, $I_y=1.61\cdot10^6$ mm⁴, trọng tâm cách lưng 17.7 mm.`,
   a: T`**Quanh trục x.** Trục x đi qua tâm hai thanh C nên không cần dời trục. Tâm tấm thép cách trục $\dfrac{305}{2}+10=162.5$ mm.

$$I_x=2(53.7\cdot10^6)+2\left(\frac{400\cdot20^3}{12}+400\cdot20\cdot162.5^2\right)=530\cdot10^6\text{ mm}^4$$

**Quanh trục y.** Tâm thanh C cách trục $100+17.7=117.7$ mm.

$$I_y=2\cdot\frac{20\cdot400^3}{12}+2\left(1.61\cdot10^6+3920\cdot117.7^2\right)=325\cdot10^6\text{ mm}^4$$`},
  {id: 'b5-3', t: 'uon', n: 'Ứng suất ở cánh và ở bụng chữ I', min: 8, s: 'Bài 5.3, sách Mechanics of Materials, trang 151. Bài thầy giao trong slide', q: T`{{fig:cvB5_3}}

Mô men uốn tại một mặt cắt của dầm W360 × 262 là 460 kN·m. Tìm ứng suất uốn lớn nhất ở cánh và ở bụng. Kích thước như hình, $I=891\cdot10^6$ mm⁴ (tra bảng).`,
   a: T`**Cánh:** điểm xa trục trung hòa nhất, $y=\dfrac{387}{2}=193.5$ mm.

$$\sigma=\frac{My}{I}=\frac{460\cdot10^6\cdot193.5}{891\cdot10^6}=99.9\text{ MPa}$$

**Bụng:** điểm xa nhất nằm sát cánh, $y=193.5-33.3=160.2$ mm.

$$\sigma=\frac{460\cdot10^6\cdot160.2}{891\cdot10^6}=82.7\text{ MPa}$$`},
  {id: 'b5-7', t: 'uon', n: 'Dầm ngàm, tải tam giác', min: 15, s: 'Bài 5.7, sách Mechanics of Materials, trang 152. Bài thầy giao trong slide', q: T`{{fig:cvB5_7}}

Dầm ngàm ở C chịu tải tăng đều từ 0 ở A lên 1 kN/m ở C. Mặt cắt 50 × 150 mm. a) Tìm ứng suất uốn lớn nhất và vị trí. b) Tìm ứng suất uốn tại điểm cách mép trên 20 mm, ở mặt cắt B.`,
   a: T`**Mô men uốn.** Tải tại $x$ là $w=\dfrac x6$, nên

$$M=-\frac12\cdot\frac x6\cdot x\cdot\frac x3=-\frac{x^3}{36}\text{ kN·m}$$

**a) Lớn nhất ở ngàm C:** $|M|=\dfrac{6^3}{36}=6$ kN·m, $S=\dfrac{50\cdot150^2}{6}=187.5\cdot10^3$ mm³.

$$\sigma_{max}=\frac{6\cdot10^6}{187.5\cdot10^3}=32.0\text{ MPa}$$

M âm nên mép trên kéo, mép dưới nén.

**b) Mặt cắt B:** $M=-\dfrac{2^3}{36}=-0.2222$ kN·m, $y=75-20=55$ mm, $I=\dfrac{50\cdot150^3}{12}=14.06\cdot10^6$ mm⁴.

$$\sigma=-\frac{My}{I}=\frac{0.2222\cdot10^6\cdot55}{14.06\cdot10^6}=0.869\text{ MPa (T)}$$

{{fig:cvB5_7D}}`},
  {id: 'b5-12', t: 'uon', n: 'Dầm chịu ngẫu lực và lực', min: 15, s: 'Bài 5.12, sách Mechanics of Materials, trang 152. Bài thầy giao trong slide', q: T`{{fig:cvB5_12}}

Tìm ứng suất uốn lớn nhất trong dầm và chỉ ra vị trí. Mặt cắt chữ nhật 50 × 80 mm.`,
   a: T`**Phản lực gối**

$$\sum M_A=0:\quad 3R_D-5-2\cdot2=0\Rightarrow R_D=3\text{ kN}$$

$$R_A=2-3=-1\text{ kN}$$

$R_A$ âm nên hướng xuống.

**Mô men uốn:** ngay bên trái B là −1 kN·m, ngay bên phải B là $-1+5=4$ kN·m, tại C là 3 kN·m. Vậy $M_{max}=4$ kN·m, ngay bên phải B.

$$S=\frac{50\cdot80^2}{6}=53.33\cdot10^3\text{ mm}^3,\qquad\sigma_{max}=\frac{4\cdot10^6}{53.33\cdot10^3}=75.0\text{ MPa}$$

Mép dưới kéo, mép trên nén.

Khớp đáp án cuối sách.

{{fig:cvB5_12D}}`},
  {id: 'b5-15', t: 'uon', n: 'Người đi trên tấm ván', min: 10, s: 'Bài 5.15, sách Mechanics of Materials, trang 153. Bài thầy giao trong slide', q: T`{{fig:cvB5_15}}

Người nặng 200 lb đi từ A trên tấm ván dài 12 ft, rộng 12 in., dày 0.75 in. Ván gãy khi ứng suất uốn đạt 6000 psi. Người đó đi an toàn được bao xa?`,
   a: T`**Mô men lớn nhất ván chịu được**

$$S=\frac{bh^2}{6}=\frac{12\cdot0.75^2}{6}=1.125\text{ in.}^3$$

$$M=\sigma S=6000\cdot1.125=6750\text{ lb·in.}=562.5\text{ lb·ft}$$

**Mô men do người đứng cách A một đoạn $x$**, lớn nhất ở ngay dưới chân:

$$R_A=\frac{200(12-x)}{12},\qquad M=R_Ax=\frac{200x(12-x)}{12}$$

Cho hai mô men bằng nhau:

$$x(12-x)=33.75\Rightarrow x^2-12x+33.75=0\Rightarrow x=4.5\text{ ft}$$

Nghiệm kia là 7.5 ft, nằm sau chỗ ván đã gãy nên bỏ.`},
  {id: 'b5-18', t: 'uon', n: 'Tìm bề rộng dầm gỗ', min: 15, s: 'Bài 5.18, sách Mechanics of Materials, trang 153', q: T`{{fig:cvB5_18}}

Dầm gỗ mặt cắt chữ nhật cao 200 mm, rộng $b$, chịu tải như hình. Ứng suất uốn cho phép 10 MPa. Tìm $b$ nhỏ nhất.`,
   a: T`**Phản lực gối**

$$\sum M_B=0:\quad 3R_C+2\cdot0.5-6\cdot1.5-5\cdot2=0\Rightarrow R_C=6\text{ kN}$$

$$R_B=8+5-6=7\text{ kN}$$

**Mô men uốn:** tại gối B là $-2\cdot1\cdot0.5=-1$ kN·m. Dưới lực 5 kN là $6\cdot1-2\cdot1\cdot0.5=5$ kN·m. Vậy $|M|_{max}=5$ kN·m.

$$S=\frac{b\cdot200^2}{6}=\frac{M}{\sigma_w}=\frac{5\cdot10^6}{10}\Rightarrow b=75.0\text{ mm}$$

Khớp đáp án cuối sách.

{{fig:cvB5_18D}}`},
  {id: 'b5-26', t: 'uon', n: 'Hai thanh chữ C ghép lưng, tính cả trọng lượng', min: 18, s: 'Bài 5.26, sách Mechanics of Materials, trang 155. Bài thầy giao trong slide', q: T`{{fig:cvB5_26}}

Dầm ngàm dài 4 m ghép từ hai thanh C200 × 27.9 tán đinh lưng vào nhau. Ứng suất uốn cho phép 120 MPa. Tìm tải phân bố đều lớn nhất, chưa kể trọng lượng dầm, khi a) bản bụng đứng, b) bản bụng nằm ngang. Bảng thép cho mỗi thanh: khối lượng 27.9 kg/m, $A=3550$ mm², $S_x=180\cdot10^3$ mm³, $I_y=0.820\cdot10^6$ mm⁴, trọng tâm cách lưng 14.4 mm, rộng 64.3 mm.`,
   a: T`**Trọng lượng dầm:** $2\cdot27.9\cdot9.81=547$ N/m. Mô men ở ngàm: $M_{max}=\dfrac{wL^2}{2}$ với $w$ là tổng tải.

**a) Bản bụng đứng**

$$M=\sigma_wS=120\cdot2\cdot180\cdot10^3=43.2\cdot10^6\text{ N·mm}=43200\text{ N·m}$$

$$w=\frac{2M}{L^2}=\frac{2\cdot43200}{16}=5400\Rightarrow w_0=5400-547=4850\text{ N/m}$$

**b) Bản bụng nằm ngang.** Trục trung hòa trùng với mặt ghép, phải dời trục:

$$I=2(0.820\cdot10^6+3550\cdot14.4^2)=3.112\cdot10^6\text{ mm}^4$$

$$S=\frac{3.112\cdot10^6}{64.3}=48.40\cdot10^3\text{ mm}^3$$

$$M=120\cdot48.40\cdot10^3=5808\text{ N·m}$$

$$w=\frac{2\cdot5808}{16}=726\Rightarrow w_0=726.0-547.4=178.6\text{ N/m}$$

Cùng một lượng thép mà đặt nằm thì yếu hơn 27 lần.

Khớp đáp án cuối sách.`},
  {id: 'b5-34', t: 'uon', n: 'Chữ T ngược, kéo và nén khác nhau', min: 12, s: 'Bài 5.34, sách Mechanics of Materials, trang 156', q: T`{{fig:cvB5_34}}

Dầm hai gối dài 6 m chịu tải đều 4 kN/m. Mặt cắt chữ T ngược, $I=30\cdot10^6$ mm⁴, trục trung hòa cách mép dưới 80 mm và cách mép trên 200 mm. Tìm ứng suất kéo lớn nhất và ứng suất nén lớn nhất.`,
   a: T`$$M_{max}=\frac{wL^2}{8}=\frac{4\cdot6^2}{8}=18\text{ kN·m}$$

M dương nên mép dưới kéo, mép trên nén:

$$(\sigma_T)_{max}=\frac{18\cdot10^6\cdot80}{30\cdot10^6}=48.0\text{ MPa (T)}$$

$$(\sigma_C)_{max}=\frac{18\cdot10^6\cdot200}{30\cdot10^6}=120.0\text{ MPa (C)}$$

Khớp đáp án cuối sách.`},
  {id: 'b5-50', t: 'uon', n: 'Chọn thép chữ I nhẹ nhất', min: 20, s: 'Bài 5.50, sách Mechanics of Materials, trang 163. Bài thầy giao trong slide', q: T`{{fig:cvB5_50}}

Tìm thép chữ W nhẹ nhất cho dầm, ứng suất uốn cho phép 18 ksi. Ứng suất lớn nhất thật sự trong dầm đã chọn là bao nhiêu? Trích bảng thép: W24 × 62 có $S=131$ in.³, W21 × 68 có $S=140$ in.³, W24 × 68 có $S=154$ in.³. Số thứ hai là trọng lượng, tính bằng lb/ft.`,
   a: T`**Phản lực gối**

$$\sum M_B=0:\quad 24R_A=12\cdot16+48\cdot12\Rightarrow R_A=32\text{ kips}$$

$$R_B=28\text{ kips}$$

**Chỗ V bằng 0:** $32-12-2x=0\Rightarrow x=10$ ft.

$$M_{max}=32\cdot10-12\cdot2-2\cdot\frac{10^2}{2}=196\text{ kip·ft}$$

**Chọn mặt cắt**

$$S\ge\frac{M}{\sigma_w}=\frac{196\cdot12}{18}=130.7\text{ in.}^3$$

W24 × 62 có $S=131$, vừa đủ khi chưa kể trọng lượng. Cộng trọng lượng 0.062 kip/ft thì $M$ lên khoảng 200 kip·ft, cần $S=134$, không đạt. Loại nhẹ tiếp theo là 68 lb/ft, chọn W24 × 68 vì $S$ lớn hơn.

**Kiểm tra lại, tải đều là $2+0.068=2.068$ kip/ft:** $R_A=32.82$ kips, V bằng 0 tại $x=10.07$ ft, $M_{max}=200.8$ kip·ft.

$$\sigma_{max}=\frac{200.8\cdot12}{154}=15.64\text{ ksi}$$

Khớp đáp án cuối sách.

{{fig:cvB5_50D}}`},
  {id: 'b5-53', t: 'uon', n: 'Cọc thép chắn nước', min: 12, s: 'Bài 5.53, sách Mechanics of Materials, trang 163. Bài thầy giao trong slide', q: T`{{fig:cvB5_53}}

Các cọc thép đứng cách nhau 8 ft, đóng xuống đất để đỡ tường chắn nước sâu 9 ft. Ứng suất uốn cho phép 14 ksi, nước nặng 62.5 lb/ft³. Chọn thép chữ S nhẹ nhất. Trích bảng thép: S12 × 40.8 có $S=45.1$, S15 × 42.9 có $S=59.4$, S12 × 50 có $S=50.6$, S15 × 50 có $S=64.7$ in.³.`,
   a: T`Mỗi cọc là một dầm ngàm ở chân, đỡ một dải nước rộng 8 ft. Áp suất tăng đều theo độ sâu nên tải là hình tam giác, ở chân:

$$w=62.5\cdot9\cdot8=4500\text{ lb/ft}$$

**Mô men ở chân cọc**, lực đặt cách chân $\dfrac93=3$ ft:

$$M_{max}=\frac{4500\cdot9}{2}\cdot3=60750\text{ lb·ft}=729\cdot10^3\text{ lb·in.}$$

$$S\ge\frac{729\cdot10^3}{14\cdot10^3}=52.1\text{ in.}^3$$

Chọn **S15 × 42.9**, nhẹ nhất trong các loại đạt. Ứng suất thật: $\dfrac{729}{59.4}=12.27$ ksi.`},
  {id: 'b5-66', t: 'uon', n: 'Ứng suất cắt trong chữ T ngược', min: 12, s: 'Bài 5.66, sách Mechanics of Materials, trang 175. Bài thầy giao trong slide', q: T`{{fig:cvB5_66}}

Tìm ứng suất cắt tại điểm cách mép dưới 30 mm, ở mặt cắt C (cách A 2 m). $I=19.3\cdot10^6$ mm⁴, trục trung hòa cách mép dưới 62.5 mm.`,
   a: T`**Phản lực gối**

$$\sum M_D=0:\quad 4.5R_A=14\cdot3\Rightarrow R_A=9.333\text{ kN}$$

**Lực cắt tại C:** $V=9.333-14=-4.667$ kN, lấy trị số 4667 N.

**Mô men tĩnh** của phần nằm dưới đường đang xét, 100 × 30 mm, tâm cách mép dưới 15 mm:

$$Q=A'\bar y'=100\cdot30\cdot(62.5-15)=142.5\cdot10^3\text{ mm}^3$$

$$\tau=\frac{VQ}{Ib}=\frac{4667\cdot142.5\cdot10^3}{19.3\cdot10^6\cdot100}=0.345\text{ MPa}=345\text{ kPa}$$

Khớp đáp án cuối sách.`},
  {id: 'b5-70', t: 'uon', n: 'Hai thép chữ S hàn cạnh nhau', min: 18, s: 'Bài 5.70, sách Mechanics of Materials, trang 176. Bài thầy giao trong slide', q: T`{{fig:cvB5_70}}

Dầm gồm hai thép S18 × 70 hàn cạnh nhau, chịu tải đều 15 kip/ft trên cả dầm. Tìm ứng suất cắt lớn nhất. Bảng thép cho mỗi thanh: cao 18 in., cánh 6.25 × 0.691 in., bụng dày 0.711 in., $I=923$ in.⁴.`,
   a: T`**Lực cắt lớn nhất.** Dầm đối xứng nên $R_A=R_B=\dfrac{15\cdot30}{2}=225$ kips. Ngay bên phải A:

$$V_{max}=225-15\cdot6=135\text{ kips}$$

**Mô men tĩnh của nửa trên một thanh**, gồm cánh và nửa bụng:

$$Q=6.25\cdot0.691\left(9-\frac{0.691}{2}\right)+0.711\cdot\frac{(9-0.691)^2}{2}$$

$$=37.38+24.54=61.92\text{ in.}^3$$

Mỗi thanh chịu một nửa lực cắt:

$$\tau_{max}=\frac{VQ}{Ib}=\frac{67.5\cdot61.92}{923\cdot0.711}=6.37\text{ ksi}$$

Khớp đáp án cuối sách.

{{fig:cvB5_70xD}}`},

  /* ===== tp ===== */
  {id: 'b6-6', t: 'tp', n: 'Dầm hai gối, ngẫu lực ở giữa', min: 18, s: 'Bài 6.6, sách Mechanics of Materials, trang 207. Bài thầy giao trong slide', q: T`{{fig:cvB6_6}}

Dầm hai gối dài $L$ chịu ngẫu lực $M_0$ thuận chiều kim đồng hồ ở giữa nhịp. Tìm vị trí và giá trị lớn nhất của $EI\delta$. Gợi ý: do phản đối xứng, độ võng ở giữa nhịp bằng 0.`,
   a: T`**Phản lực gối**

$$\sum M_C=0:\quad R_A=\frac{M_0}{L}\text{ (down)}$$

**Đoạn AB**, $0<x<\dfrac L2$:

$$EIv''=M=-\frac{M_0x}{L}$$

$$EIv'=-\frac{M_0x^2}{2L}+C_1,\qquad EIv=-\frac{M_0x^3}{6L}+C_1x+C_2$$

**Điều kiện biên:** $v(0)=0\Rightarrow C_2=0$, và $v\left(\dfrac L2\right)=0\Rightarrow C_1=\dfrac{M_0L}{24}$.

**Chỗ võng nhiều nhất**, $v'=0$:

$$\frac{M_0x^2}{2L}=\frac{M_0L}{24}\Rightarrow x=\frac{L}{\sqrt{12}}=\frac{\sqrt3}{6}L=0.289L$$

$$EI\delta_{max}=\frac{M_0x}{L}\left(\frac{L^2}{24}-\frac{x^2}{6}\right)=\frac{\sqrt3M_0L^2}{216}\text{ (up)}$$

Nửa bên phải võng xuống cùng trị số, đối xứng qua giữa nhịp.

Khớp đáp án cuối sách.`},
  {id: 'b6-8', t: 'tp', n: 'Dầm gỗ chịu ngẫu lực ở hai đầu', min: 20, s: 'Bài 6.8, sách Mechanics of Materials, trang 207. Bài thầy giao trong slide', q: T`{{fig:cvB6_8}}

Dầm gỗ dài 3.6 m chịu hai ngẫu lực ngược chiều kim đồng hồ: 9.6 kN·m ở A và 6.6 kN·m ở B. Mặt cắt rộng 160, cao 120 mm, $E=12$ GPa. Tìm độ võng lớn nhất.`,
   a: T`**Phản lực gối**

$$\sum M_B=0:\quad 3.6R_A=9.6+6.6\Rightarrow R_A=4.5\text{ kN (up)}$$

**Tích phân hai lần**

$$EIv''=-9.6+4.5x$$

$$EIv'=-9.6x+2.25x^2+C_1,\qquad EIv=-4.8x^2+0.75x^3+C_1x+C_2$$

**Điều kiện biên:** $v(0)=0\Rightarrow C_2=0$, và $v(3.6)=0\Rightarrow C_1=7.56$.

**Chỗ võng nhiều nhất:** $2.25x^2-9.6x+7.56=0$ có hai nghiệm $x=1.042$ m và $x=3.225$ m.

$$EIv(1.042)=3.514,\qquad EIv(3.225)=-0.385\text{ kN·m}^3$$

$$EI=12\cdot10^9\cdot\frac{0.16\cdot0.12^3}{12}=276.5\cdot10^3\text{ N·m}^2=276.5\text{ kN·m}^2$$

$$\delta_{max}=\frac{3.514}{276.5}=0.01271\text{ m}=12.71\text{ mm (up)}$$

Chỗ đó cách A 1.042 m.

Khớp đáp án cuối sách.`},
  {id: 'b6-19', t: 'tp', n: 'Dầm ngàm hai đường kính', min: 25, s: 'Bài 6.19, sách Mechanics of Materials, trang 209. Bài thầy giao trong slide', q: T`{{fig:cvB6_19}}

Dầm ngàm bằng thép gồm hai đoạn tròn: $AB$ dài 36 in., đường kính 2 in., và $BC$ dài 60 in., đường kính 3 in. Lực 420 lb đặt ở đầu tự do A. $E=29\cdot10^6$ psi. Tìm độ võng lớn nhất.`,
   a: T`$I$ khác nhau trên hai đoạn nên phải tích phân từng đoạn rồi nối lại ở B. $x$ đo từ A.

$$I_1=\frac{\pi\cdot2^4}{64}=0.7854,\qquad I_2=\frac{\pi\cdot3^4}{64}=3.976\text{ in.}^4,\qquad M=-420x$$

$$EI_1v_1'=-210x^2+C_1,\qquad EI_1v_1=-70x^3+C_1x+C_2$$

$$EI_2v_2'=-210x^2+C_3,\qquad EI_2v_2=-70x^3+C_3x+C_4$$

**Ở ngàm C**, $x=96$:

$$v_2'=0\Rightarrow C_3=1.9354\cdot10^6,\qquad v_2=0\Rightarrow C_4=-123.86\cdot10^6$$

**Ở B**, $x=36$, hai đoạn có cùng góc xoay và cùng độ võng:

$$v_1'=v_2'\Rightarrow\frac{-272160+C_1}{0.7854}=\frac{1663200}{3.976}\Rightarrow C_1=600.7\cdot10^3$$

$$v_1=v_2\Rightarrow\frac{-3.266\cdot10^6+36C_1+C_2}{0.7854}=\frac{-57.456\cdot10^6}{3.976}$$

$$\Rightarrow C_2=-29.71\cdot10^6$$

**Tại A**, $x=0$:

$$v_A=\frac{C_2}{EI_1}=\frac{-29.71\cdot10^6}{29\cdot10^6\cdot0.7854}=-1.304\text{ in.}$$

Võng xuống 1.304 in. ở đầu tự do.`},
  {id: 'b6-28', t: 'tp', n: 'Ngoặc nhọn với ngẫu lực và tải đều', min: 22, s: 'Bài 6.28, sách Mechanics of Materials, trang 217. Bài thầy giao trong slide', q: T`{{fig:cvB6_28}}

Ngẫu lực 2.7 kN·m thuận chiều kim đồng hồ đặt ở B, tải đều 300 N/m trên $CE$. a) Viết phương trình đường đàn hồi. b) Tính $EI\delta$ ở giữa hai gối.`,
   a: T`**Phản lực gối**

$$\sum M_A=0:\quad 9R_D=2700+(300\cdot6)\cdot9\Rightarrow R_D=2100\text{ N}$$

$$R_A=1800-2100=-300\text{ N}$$

**Biểu thức M cho cả dầm bằng ngoặc nhọn**

$$EIv''=-300x+2700\langle x-3\rangle^0-150\langle x-6\rangle^2+2100\langle x-9\rangle$$

$$EIv'=-150x^2+2700\langle x-3\rangle-50\langle x-6\rangle^3+1050\langle x-9\rangle^2+C_1$$

$$EIv=-50x^3+1350\langle x-3\rangle^2-12.5\langle x-6\rangle^4+350\langle x-9\rangle^3+C_1x+C_2$$

**Điều kiện biên**

$$v(0)=0\Rightarrow C_2=0$$

$$v(9)=0\Rightarrow-36450+48600-1012.5+9C_1=0\Rightarrow C_1=-1237.5$$

**b) Tại $x=4.5$ m**, chỉ ngoặc đầu tiên khác 0:

$$EIv=-50\cdot4.5^3+1350\cdot1.5^2-1237.5\cdot4.5=-7090\text{ N·m}^3$$

Võng xuống, $EI\delta=7090$ N·m³.

Khớp đáp án cuối sách.`},
  {id: 'b6-34', t: 'tp', n: 'Lực giữa nhịp và ngẫu lực ở đầu thừa', min: 20, s: 'Bài 6.34, sách Mechanics of Materials, trang 218. Bài thầy giao trong slide', q: T`{{fig:cvB6_34}}

Dầm chịu lực 24 kN ở B và ngẫu lực 24 kN·m thuận chiều kim đồng hồ ở D. Tìm $EI\delta$ a) dưới lực 24 kN, b) lớn nhất giữa hai gối.`,
   a: T`**Phản lực gối**

$$\sum M_A=0:\quad 6R_C=24\cdot3+24\Rightarrow R_C=16\text{ kN},\qquad R_A=8\text{ kN}$$

**Tích phân hai lần bằng ngoặc nhọn**

$$EIv''=8x-24\langle x-3\rangle+16\langle x-6\rangle$$

$$EIv'=4x^2-12\langle x-3\rangle^2+8\langle x-6\rangle^2+C_1$$

$$EIv=\frac43x^3-4\langle x-3\rangle^3+\frac83\langle x-6\rangle^3+C_1x+C_2$$

$v(0)=0\Rightarrow C_2=0$ và $v(6)=0\Rightarrow288-108+6C_1=0\Rightarrow C_1=-30$.

**a) Tại B**, $x=3$:

$$EIv=\frac43\cdot27-30\cdot3=-54.0\text{ kN·m}^3\text{ (down)}$$

**b) Lớn nhất:** trên $AB$, $v'=4x^2-30=0\Rightarrow x=2.739$ m, nằm đúng trong đoạn.

$$EIv=\frac43\cdot2.739^3-30\cdot2.739=-54.8\text{ kN·m}^3\text{ (down)}$$

Khớp đáp án cuối sách.`},
  {id: 'b6-80', t: 'tp', n: 'Độ võng ở đầu thừa, cộng tác dụng', min: 15, s: 'Bài 6.80, sách Mechanics of Materials, trang 242. Bài thầy giao trong slide', q: T`{{fig:cvB6_80}}

Tính $EI\delta$ ở đầu A, dưới lực 3000 lb. Tải đều 400 lb/ft đặt trên $BC$.`,
   a: T`Dời lực 3000 lb về B thì thêm ngẫu lực $3000\cdot9=27000$ lb·ft tại B. Độ võng ở A gồm ba phần.

**1. $AB$ như dầm ngàm tại B:**

$$EI\delta_1=\frac{Pa^3}{3}=\frac{3000\cdot9^3}{3}=729\cdot10^3\text{ (down)}$$

**2. Góc xoay tại B do ngẫu lực 27000 lb·ft trên nhịp 15 ft:**

$$EI\theta_1=\frac{M_0L}{3}=\frac{27000\cdot15}{3}=135\cdot10^3\text{ (down at A)}$$

**3. Góc xoay tại B do tải đều**, chiều ngược lại:

$$EI\theta_2=\frac{w_0L^3}{24}=\frac{400\cdot15^3}{24}=56.25\cdot10^3\text{ (up at A)}$$

**Cộng lại**

$$EI\delta_A=729\cdot10^3+(135-56.25)\cdot10^3\cdot9=1438\cdot10^3\text{ lb·ft}^3\text{ (down)}$$

Khớp đáp án cuối sách.`},
  {id: 'b6-92', t: 'tp', n: 'Khung chữ L ngược chịu ngẫu lực', min: 10, s: 'Bài 6.92, sách Mechanics of Materials, trang 243. Bài thầy giao trong slide', q: T`{{fig:cvB6_92}}

Khung $ABC$ ngàm ở A, cột $AB$ cao $b$, thanh ngang $BC$ dài $a$, $EI$ không đổi. Ngẫu lực $M_0$ thuận chiều kim đồng hồ đặt ở C. Tìm chuyển vị đứng của C.`,
   a: T`Ngẫu lực gây mô men uốn $M_0$ không đổi trên cả khung.

**Cột $AB$:** dầm ngàm chịu ngẫu lực ở đầu, đầu B xoay một góc

$$\theta_B=\frac{M_0b}{EI}$$

B chỉ dịch ngang nên không góp vào chuyển vị đứng, nhưng góc xoay làm C hạ xuống $\theta_Ba$.

**Thanh $BC$:** dầm ngàm tại B chịu ngẫu lực ở đầu, $\delta'=\dfrac{M_0a^2}{2EI}$.

**Cộng lại**

$$\delta_C=\theta_Ba+\delta'=\frac{M_0ab}{EI}+\frac{M_0a^2}{2EI}=\frac{M_0a}{2EI}(2b+a)\text{ (down)}$$

Khớp đáp án cuối sách.`},
  {id: 'b6-22', t: 'tp', n: 'Tìm chiều cao dầm theo độ võng', min: 15, s: 'Bài 6.22, sách Mechanics of Materials, trang 217', q: T`{{fig:cvB6_22}}

Dầm gỗ ngàm ở C, mặt cắt rộng 50 mm, cao $h$. Độ võng lớn nhất không quá 10 mm, $E=10$ GPa. Tìm $h$ nhỏ nhất.`,
   a: T`**Tích phân hai lần bằng ngoặc nhọn**, $x$ đo từ A, lực tính bằng kN:

$$EIv''=-4x-2\langle x-2\rangle$$

$$EIv'=-2x^2-\langle x-2\rangle^2+C_1$$

$$EIv=-\frac23x^3-\frac13\langle x-2\rangle^3+C_1x+C_2$$

**Ở ngàm**, $x=4$: $v'=0\Rightarrow C_1=36$, và $v=0\Rightarrow C_2=-98.67$.

**Võng nhiều nhất ở đầu tự do**, $x=0$:

$$\delta_{max}=\frac{98.67\cdot10^3}{EI}=0.01$$

$$\Rightarrow I=\frac{98.67\cdot10^3}{10\cdot10^9\cdot0.01}=986.7\cdot10^{-6}\text{ m}^4=986.7\cdot10^6\text{ mm}^4$$

$$\frac{50h^3}{12}=986.7\cdot10^6\Rightarrow h=619\text{ mm}$$

Khớp đáp án cuối sách.`},

  /* ===== st ===== */
  {id: 'b7-2', t: 'st', n: 'Ngàm và tựa, tải tam giác', min: 18, s: 'Bài 7.2, sách Mechanics of Materials, trang 255. Bài thầy giao trong slide', q: T`{{fig:cvB7_2}}

Dầm $AB$ tựa ở A, ngàm ở B, chịu tải tăng đều từ 0 ở A lên $w_0$ ở B. Tìm phản lực tại A.`,
   a: T`**Cân bằng** (equilibrium)

Ba ẩn $R_A$, $R_B$, $M_B$ mà chỉ có hai phương trình cân bằng, nên thừa một ẩn.

**Điều kiện biến dạng** (compatibility)

$$EIv''=M=R_Ax-\frac{w_0x^3}{6L}$$

$$EIv'=\frac{R_Ax^2}{2}-\frac{w_0x^4}{24L}+C_1,\qquad EIv=\frac{R_Ax^3}{6}-\frac{w_0x^5}{120L}+C_1x+C_2$$

**Ba điều kiện ở gối**

$$v(0)=0\Rightarrow C_2=0$$

$$v'(L)=0\Rightarrow C_1=\frac{w_0L^3}{24}-\frac{R_AL^2}{2}$$

$$v(L)=0\Rightarrow\frac{R_AL^3}{6}-\frac{w_0L^4}{120}+\frac{w_0L^4}{24}-\frac{R_AL^3}{2}=0$$

$$\frac{R_A}{3}=\frac{w_0L}{30}\Rightarrow R_A=\frac{w_0L}{10}\text{ (up)}$$

Khớp đáp án cuối sách.`},
  {id: 'b7-16', t: 'st', n: 'Ngàm một đầu, tựa hai chỗ', min: 30, s: 'Bài 7.16, sách Mechanics of Materials, trang 260. Bài thầy giao trong slide', q: T`{{fig:cvB7_16}}

Dầm $ABC$ ngàm ở A, tựa ở B và C, tải đều 120 lb/ft. Tìm mọi phản lực.`,
   a: T`**Cân bằng** (equilibrium)

$$\sum F_y=0:\quad R_A+R_B+R_C=1440\quad(1)$$

$$\sum M_C=0:\quad M_A-12R_A-6R_B+1440\cdot6=0\quad(2)$$

Bốn ẩn, hai phương trình, thừa hai ẩn. $M_A$ vẽ ngược chiều kim đồng hồ.

**Điều kiện biến dạng** (compatibility)

$$EIv''=-M_A+R_Ax-60x^2+R_B\langle x-6\rangle$$

$$EIv=-\frac{M_Ax^2}{2}+\frac{R_Ax^3}{6}-5x^4+\frac{R_B}{6}\langle x-6\rangle^3$$

Hai hằng số bằng 0 vì A là ngàm.

$$v(6)=0:\quad-18M_A+36R_A-6480=0\Rightarrow M_A=2R_A-360\quad(3)$$

$$v(12)=0:\quad-72M_A+288R_A-103680+36R_B=0\quad(4)$$

**Giải hệ phương trình**

Thay (3) vào (2) và (4):

$$10R_A+6R_B=8280,\qquad144R_A+36R_B=77760$$

$$R_A=334\text{ lb},\quad R_B=823\text{ lb},\quad R_C=283\text{ lb},\quad M_A=309\text{ lb·ft}$$

Khớp đáp án cuối sách.

{{fig:cvB7_16D}}`},
  {id: 'b7-38', t: 'st', n: 'Hai gối giữa, giải bằng cộng tác dụng', min: 25, s: 'Bài 7.38, sách Mechanics of Materials, trang 271. Bài thầy giao trong slide', q: T`{{fig:cvB7_38}}

Dầm ngàm ở D, tựa ở B và C, chịu ngẫu lực 12 kip·ft ngược chiều kim đồng hồ ở đầu A. Tìm phản lực ở B và C.`,
   a: T`Bỏ hai gối B và C, thay bằng $R_B$, $R_C$ hướng lên. Còn lại dầm ngàm tại D, đo khoảng cách từ D: B cách 12 ft, C cách 6 ft.

**Do ngẫu lực** (mô men không đổi 12), võng xuống $\dfrac{M_0s^2}{2EI}$:

$$EI\delta_B=\frac{12\cdot12^2}{2}=864,\qquad EI\delta_C=\frac{12\cdot6^2}{2}=216$$

**Do $R_B$**, đẩy lên:

$$EI\delta_B=\frac{12^3}{3}R_B=576R_B,\qquad EI\delta_C=\frac{6^2(3\cdot12-6)}{6}R_B=180R_B$$

**Do $R_C$**, đẩy lên:

$$EI\delta_C=\frac{6^3}{3}R_C=72R_C,\qquad EI\delta_B=72R_C+\frac{6^2}{2}R_C\cdot6=180R_C$$

**Điều kiện biến dạng** (compatibility)

B và C đứng yên:

$$576R_B+180R_C=864,\qquad180R_B+72R_C=216$$

$$R_B=2.57\text{ kips (up)},\qquad R_C=-3.43\text{ kips}$$

$R_C$ âm nên gối C phải **kéo dầm xuống** 3.43 kips.

Khớp trị số ở cuối sách. Sách in nhầm đơn vị thành kN.

{{fig:cvB7_38D}}`},
  {id: 'b7-11', t: 'st', n: 'Ngàm và tựa, hai lực tập trung', min: 20, s: 'Bài 7.11, sách Mechanics of Materials, trang 259', q: T`{{fig:cvB7_11}}

Dầm tựa ở A, ngàm ở B, chịu lực 24 kN và 30 kN. Tìm phản lực tại A, rồi tính nốt phản lực ở B.`,
   a: T`**Cân bằng** (equilibrium)

$$R_A+R_B=54\quad(1)$$

**Điều kiện biến dạng** (compatibility)

$$EIv''=R_Ax-24\langle x-3\rangle-30\langle x-6\rangle$$

$$EIv'=\frac{R_Ax^2}{2}-12\langle x-3\rangle^2-15\langle x-6\rangle^2+C_1$$

$$EIv=\frac{R_Ax^3}{6}-4\langle x-3\rangle^3-5\langle x-6\rangle^3+C_1x+C_2$$

$$v(0)=0\Rightarrow C_2=0$$

$$v'(8)=0\Rightarrow32R_A-300-60+C_1=0\Rightarrow C_1=360-32R_A$$

$$v(8)=0\Rightarrow85.33R_A-500-40+8(360-32R_A)=0$$

**Giải hệ phương trình**

$$170.67R_A=2340\Rightarrow R_A=13.71\text{ kN},\qquad R_B=40.29\text{ kN}$$

$$M(8)=13.71\cdot8-24\cdot5-30\cdot2=-70.3\text{ kN·m}$$

Ngàm B chịu mô men 70.3 kN·m, thớ trên bị kéo.

{{fig:cvB7_11D}}`},
  {id: 'b7-14', t: 'st', n: 'Hai đầu ngàm, lực lệch', min: 20, s: 'Bài 7.14, sách Mechanics of Materials, trang 259', q: T`{{fig:cvB7_14}}

Dầm ngàm hai đầu, dài 6 m, lực 24 kN cách A 2 m. Tìm mọi phản lực.`,
   a: T`**Cân bằng** (equilibrium)

$$R_A+R_B=24\quad(1)$$

**Điều kiện biến dạng** (compatibility)

$$EIv''=-M_A+R_Ax-24\langle x-2\rangle$$

$$EIv'=-M_Ax+\frac{R_Ax^2}{2}-12\langle x-2\rangle^2$$

$$EIv=-\frac{M_Ax^2}{2}+\frac{R_Ax^3}{6}-4\langle x-2\rangle^3$$

$$v'(6)=0:\quad-6M_A+18R_A-192=0\quad(2)$$

$$v(6)=0:\quad-18M_A+36R_A-256=0\quad(3)$$

**Giải hệ phương trình**

Từ (2): $M_A=3R_A-32$. Thay vào (3): $-18R_A+320=0$.

$$R_A=17.78\text{ kN},\quad M_A=21.3\text{ kN·m},\quad R_B=6.22\text{ kN}$$

$$M(6)=-21.33+17.78\cdot6-24\cdot4=-10.67\text{ kN·m}$$

$$\Rightarrow M_B=10.67\text{ kN·m}$$

Khớp đáp án cuối sách.

{{fig:cvB7_14D}}`},
  {id: 'b7-17', t: 'st', n: 'Có khe hở, dạng giống đề thi', min: 22, s: 'Bài 7.17, sách Mechanics of Materials, trang 260', q: T`{{fig:cvB7_17}}

Trước khi đặt tải, gối B thấp hơn dầm $\Delta=0.4$ in. Đặt lực 2000 lb ở đầu C. $E=29\cdot10^6$ psi, $I=36$ in.⁴. Tìm mọi phản lực.`,
   a: T`**Đơn vị:** $EI=29\cdot10^6\cdot36=1.044\cdot10^9$ lb·in.² $=7.25\cdot10^6$ lb·ft², và $\Delta=\dfrac{0.4}{12}=0.03333$ ft.

**Kiểm tra chạm gối.** Không có gối B thì B võng xuống

$$\delta_1=\frac{Pb^2}{6EI}(3L-b)=\frac{2000\cdot8^2(48-8)}{6\cdot7.25\cdot10^6}=0.1177\text{ ft}=1.41\text{ in.}>0.4$$

Vậy dầm có chạm gối.

**Cân bằng** (equilibrium)

$$R_A+R_B=2000\quad(1)$$

$$M_A+8R_B=2000\cdot16\quad(2)$$

**Điều kiện biến dạng** (compatibility)

$$EIv=-\frac{M_Ax^2}{2}+\frac{R_Ax^3}{6}+\frac{R_B}{6}\langle x-8\rangle^3$$

$$v(8)=-\Delta:\quad-32M_A+85.33R_A$$

$$=-0.03333\cdot7.25\cdot10^6=-241667\quad(3)$$

**Giải hệ phương trình**

Từ (1) và (2): $M_A=16000+8R_A$. Thay vào (3): $-170.67R_A=270333$.

$$R_A=-1584\text{ lb},\quad R_B=3584\text{ lb},\quad M_A=3328\text{ lb·ft}$$

$R_A$ âm nên ở A phản lực hướng xuống, giữ cho dầm khỏi bênh lên quanh B.

{{fig:cvB7_17D}}`},

  /* ===== tb ===== */
  {id: 'b8-36', t: 'tb', n: 'Ứng suất trên hệ trục xoay', min: 12, s: 'Bài 8.36, sách Mechanics of Materials, trang 304', q: T`{{fig:cvB8_36}}

Phân tố có $\sigma_x=\sigma_y=-8$ ksi, $\tau_{xy}=-10$ ksi. Tìm trạng thái ứng suất trên hệ trục $x'y'$ xoay 60° ngược chiều kim đồng hồ.`,
   a: T`Dùng công thức đổi trục với $2\theta=120^\circ$:

$$\sigma_{x'}=\frac{\sigma_x+\sigma_y}{2}+\frac{\sigma_x-\sigma_y}{2}\cos2\theta+\tau_{xy}\sin2\theta$$

$$=-8+0-10\sin120^\circ=-16.66\text{ ksi}$$

$$\sigma_{y'}=\frac{\sigma_x+\sigma_y}{2}-\frac{\sigma_x-\sigma_y}{2}\cos2\theta-\tau_{xy}\sin2\theta=-8+8.66=0.66\text{ ksi}$$

$$\tau_{x'y'}=-\frac{\sigma_x-\sigma_y}{2}\sin2\theta+\tau_{xy}\cos2\theta=-10\cos120^\circ=5.0\text{ ksi}$$

**Thử lại:** tổng hai ứng suất pháp không đổi, $-16.66+0.66=-16=-8-8$. Khớp.

Khớp đáp án cuối sách.`},
  {id: 'b8-70', t: 'tb', n: 'Ứng suất cắt lớn nhất', min: 10, s: 'Bài 8.70, sách Mechanics of Materials, trang 318', q: T`{{fig:cvB8_70}}

Phân tố có $\sigma_x=75$ MPa, $\sigma_y=-15$ MPa, $\tau_{xy}=-30$ MPa. Tìm ứng suất cắt lớn nhất trong mặt phẳng và ứng suất cắt lớn nhất tuyệt đối.`,
   a: T`**Vòng tròn Mohr**

$$\bar\sigma=\frac{75-15}{2}=30\text{ MPa},\qquad R=\sqrt{\left(\frac{75+15}{2}\right)^2+30^2}=54.1\text{ MPa}$$

$$\sigma_1=30+54.1=84.1\text{ MPa}$$

$$\sigma_2=30-54.1=-24.1\text{ MPa}$$

$$\sigma_3=0$$

**Trong mặt phẳng:** $\tau_{max}=R=54.1$ MPa.

**Tuyệt đối:** $\sigma_1$ và $\sigma_2$ trái dấu nên số 0 nằm giữa, $\tau_{abs}=\dfrac{84.1-(-24.1)}{2}=54.1$ MPa, bằng kết quả trên.

Khớp đáp án cuối sách.`},
  {id: 'b8-86', t: 'tb', n: 'Kéo lệch tâm và xoắn', min: 15, s: 'Bài 8.86, sách Mechanics of Materials, trang 327', q: T`{{fig:cvB8_86}}

Thanh tròn đặc đường kính 80 mm chịu mô men xoắn $T$ và lực kéo 125 kN đặt lệch tâm 20 mm. Ứng suất cho phép $\sigma_w=100$ MPa, $\tau_w=80$ MPa. Tìm $T$ lớn nhất.`,
   a: T`**Ứng suất ở mép chịu kéo nhiều nhất**, gồm kéo đúng tâm và uốn do lệch tâm:

$$\sigma=\frac PA+\frac{32M}{\pi d^3}$$

$$=\frac{125000}{\pi\cdot80^2/4}+\frac{32\cdot125000\cdot20}{\pi\cdot80^3}=24.87+49.74=74.6\text{ MPa}$$

**Theo ứng suất pháp:** $\sigma_1=\dfrac\sigma2+R=100\Rightarrow R=100-37.3=62.7$ MPa.

**Theo ứng suất cắt:** $R\le80$ MPa. Số 62.7 nhỏ hơn nên ứng suất pháp quyết định.

$$R=\sqrt{37.3^2+\tau^2}=62.7\Rightarrow\tau=50.4\text{ MPa}$$

$$T=\frac{\pi d^3\tau}{16}=\frac{\pi\cdot80^3\cdot50.4}{16}=5.07\cdot10^6\text{ N·mm}=5070\text{ N·m}$$

Khớp đáp án cuối sách.`},
  {id: 'b12-42', t: 'tb', n: 'Tìm giới hạn chảy theo hai thuyết bền', min: 10, s: 'Bài 12.42, sách Mechanics of Materials, trang 450', q: T`{{fig:cvB12_42}}

Trạng thái ứng suất $\sigma_x=30$, $\sigma_y=-30$, $\tau_{xy}=-30$ ksi làm vật liệu dẻo bắt đầu chảy. Tìm giới hạn chảy theo thuyết ứng suất cắt lớn nhất và theo thuyết năng lượng biến đổi hình dạng.`,
   a: T`**Ứng suất chính**

$$\bar\sigma=0,\qquad R=\sqrt{30^2+30^2}=42.43\Rightarrow\sigma_1=42.43,\quad\sigma_2=-42.43\text{ ksi}$$

**Thuyết ứng suất cắt lớn nhất** (maximum shear stress):

$$\sigma_{yp}=\sigma_1-\sigma_2=84.9\text{ ksi}$$

**Thuyết năng lượng biến đổi hình dạng** (maximum distortion energy):

$$\sigma_{yp}=\sqrt{\sigma_1^2-\sigma_1\sigma_2+\sigma_2^2}=\sqrt3\cdot42.43=73.5\text{ ksi}$$

Khớp đáp án cuối sách.`},
  {id: 'b12-43', t: 'tb', n: 'Chọn đường kính trục, hệ số an toàn 3', min: 10, s: 'Bài 12.43, sách Mechanics of Materials, trang 450', q: T`Trục đặc truyền 80 kW ở 60 Hz. Vật liệu có $\sigma_{yp}=250$ MPa, hệ số an toàn $N=3$. Tìm đường kính $d$ theo thuyết năng lượng biến đổi hình dạng.`,
   a: T`$$\sigma_w=\frac{\sigma_{yp}}{N}=\frac{250}{3}=83.33\text{ MPa},\qquad T=\frac{P}{2\pi f}=\frac{80000}{2\pi\cdot60}=212.2\text{ N·m}$$

Trục chỉ chịu xoắn nên $\sigma_1=\tau$, $\sigma_2=-\tau$:

$$\sqrt{\sigma_1^2-\sigma_1\sigma_2+\sigma_2^2}=\sqrt3\,\tau=83.33\Rightarrow\tau=48.11\text{ MPa}$$

$$\tau=\frac{16T}{\pi d^3}\Rightarrow d^3=\frac{16\cdot212.2\cdot10^3}{\pi\cdot48.11}=22463\Rightarrow d=28.2\text{ mm}$$`},
  {id: 'b12-52', t: 'tb', n: 'Trục chịu uốn và xoắn, hai thuyết bền', min: 15, s: 'Bài 12.52, sách Mechanics of Materials, trang 451', q: T`{{fig:cvB12_52}}

Thanh tròn đặc đường kính 3 in. chịu mô men uốn 4000 lb·ft và mô men xoắn $T$. Giới hạn chảy 60 ksi, hệ số an toàn 2. Tìm $T$ lớn nhất theo thuyết ứng suất cắt lớn nhất và theo thuyết năng lượng biến đổi hình dạng.`,
   a: T`$$\sigma_w=\frac{60}{2}=30\text{ ksi}$$

$$\sigma=\frac{32M}{\pi d^3}=\frac{32\cdot4000\cdot12}{\pi\cdot3^3}=18108\text{ psi}=18.11\text{ ksi}$$

**Thuyết ứng suất cắt lớn nhất** (maximum shear stress):

$$2R=2\sqrt{\left(\frac{18.11}{2}\right)^2+\tau^2}=30\Rightarrow\tau=11.96\text{ ksi}$$

$$T=\frac{\pi d^3\tau}{16}=\frac{\pi\cdot27\cdot11.96}{16}=63.4\text{ kip·in.}=5280\text{ lb·ft}$$

**Thuyết năng lượng biến đổi hình dạng** (maximum distortion energy):

$$\sqrt{\sigma^2+3\tau^2}=\sqrt{18.11^2+3\tau^2}=30\Rightarrow\tau=13.81\text{ ksi}\Rightarrow T=6100\text{ lb·ft}$$

Kết quả đầu khớp đáp án cuối sách. Thuyết ứng suất cắt cho kết quả thận trọng hơn.`},
  ].map(x => ({ ...x, a: x.a + end })));
}
