/* Bài tự luận và đề của môn Cơ học vật liệu (BDCHVL). Hai đề thật (de11 đến de22) lấy từ ảnh đề cuối kỳ năm học 2024–2025, đề gốc bằng tiếng Anh.
   Bài ghi "ví dụ" trong s lấy đề từ slide. Bài ghi "App tự soạn" là cả đề lẫn lời giải do app soạn, theo mẫu đề thật.
   Mọi lời giải do app soạn, số liệu đã tính lại bằng máy. Không đổi id của bài, vì kết quả lưu theo id. Hình ở bd-chvl-hinh.js, hình có chữ D ở cuối là hình lời giải. */
{
  const T = STUDY.dam.r, own = 'App tự soạn', end = '\n\n*Lời giải do app soạn, số liệu đã tính lại bằng máy.*';
  STUDY.essay('BDCHVL', [

  /* ===== Phản lực ===== */
  {id: 'pl-1', t: 'keo', n: 'Dầm hai gối, hai lực', min: 8, s: 'Ví dụ 4.1, slide chương 4, trang 4', q: T`{{fig:cv41}}

Dầm AD chịu hai lực tập trung. Tính phản lực tại A và D.`,
   a: T`Mô men quanh A (thuận chiều dương với tải, ngược lại với $R_D$):

$$R_D\cdot7=14\cdot2+28\cdot5=168\Rightarrow R_D=24\text{ kN}$$

$$R_A=14+28-24=18\text{ kN}$$

Thử lại quanh D: $18\cdot7=126$ và $14\cdot5+28\cdot2=126$. Khớp.`},
  {id: 'pl-2', t: 'keo', n: 'Dầm có đầu thừa', min: 8, s: own, q: T`{{fig:cvPl2}}

Dầm ABC có đầu thừa BC, tải đều 10 kN/m trên cả dầm và lực 12 kN ở C. Tính phản lực tại A và B.`,
   a: T`Tải đều thay bằng $10\cdot6=60$ kN, cách A 3 m.

$$\sum M_A=0:\quad R_B\cdot4=60\cdot3+12\cdot6=252\Rightarrow R_B=63\text{ kN}$$

$$\sum F_y=0:\quad R_A=60+12-63=9\text{ kN}$$

Thử lại quanh B: $R_A\cdot4+12\cdot2=36+24=60$, còn tải đều cho $60\cdot1=60$. Khớp.`},
  {id: 'pl-3', t: 'keo', n: 'Dầm ngàm có ngẫu lực', min: 8, s: own, q: T`{{fig:cvPl3}}

Dầm ngàm ở A chịu tải đều 8 kN/m trên AB, lực 5 kN ở D và ngẫu lực 6 kN·m thuận chiều kim đồng hồ ở C. Tính các phản lực tại A.`,
   a: T`Tải đều thay bằng $8\cdot2=16$ kN, cách A 1 m.

$$R_A=16+5=21\text{ kN, hướng lên}$$

Tất cả tải đều làm dầm quay thuận chiều kim đồng hồ quanh A, nên $M_A$ phải ngược chiều:

$$M_A=16\cdot1+5\cdot2.4+6=34\text{ kN·m, ngược chiều kim đồng hồ}$$

Ngẫu lực cộng thẳng 6, không nhân với 3 m. Vì $M_A$ ngược chiều kim đồng hồ nên mô men uốn ngay tại A là $M=-34$ kN·m.`},

  /* ===== V, M ===== */
  {id: 'nl-1', t: 'nl', n: 'Biểu đồ của dầm có hai lực', min: 15, s: 'Ví dụ 4.1, slide chương 4, trang 4', q: T`{{fig:cv41}}

Cho $R_A=18$ kN, $R_D=24$ kN. Viết biểu thức V, M cho từng đoạn rồi vẽ biểu đồ.`,
   a: T`Có lực ở B và C nên chia 3 đoạn, $x$ đo từ A.

| Đoạn | V (kN) | M (kN·m) |
|---|---|---|
| AB, $0<x<2$ | $18$ | $18x$ |
| BC, $2<x<5$ | $18-14=4$ | $18x-14(x-2)=4x+28$ |
| CD, $5<x<7$ | $4-28=-24$ | $4x+28-28(x-5)=168-24x$ |

$M_B=36$, $M_C=48$, $M_D=168-168=0$. Mô men lớn nhất 48 kN·m tại C, chỗ V đổi dấu.

{{fig:cv41D}}`},
  {id: 'nl-2', t: 'nl', n: 'Biểu đồ của dầm chịu ngẫu lực', min: 12, s: 'Ví dụ 4.2, slide chương 4, trang 4, app cho số cụ thể', q: T`{{fig:cvNl2}}

Ngẫu lực 40 kN·m thuận chiều kim đồng hồ đặt tại B. Tính phản lực, viết V, M và vẽ biểu đồ.`,
   a: T`Hai phản lực phải tạo thành một ngẫu lực ngược chiều để giữ dầm:

$$R_C\cdot4=40\Rightarrow R_C=10\text{ kN hướng lên},\quad R_A=10\text{ kN hướng xuống}$$

| Đoạn | V (kN) | M (kN·m) |
|---|---|---|
| AB, $0<x<3$ | $-10$ | $-10x$ |
| BC, $3<x<4$ | $-10$ | $-10x+40$ |

Ngay bên trái B: $M=-30$. Ngay bên phải B: $M=+10$. Bước nhảy đúng bằng 40. V không đổi khi đi qua ngẫu lực.

{{fig:cvNl2D}}`},
  {id: 'nl-3', t: 'nl', n: 'Dầm có đầu thừa, M âm ở gối', min: 18, s: 'App tự soạn, cùng dạng ví dụ 4.3, slide chương 4, trang 4', q: T`{{fig:cvNl3}}

Viết V, M cho từng đoạn, vẽ biểu đồ, chỉ ra mô men dương lớn nhất và mô men âm lớn nhất.`,
   a: T`**Phản lực.** Tải đều: $6\cdot4=24$ kN, cách C 2 m.

$$R_B\cdot4=4\cdot5.5+24\cdot2=70\Rightarrow R_B=17.5\text{ kN}$$

$$R_C=4+24-17.5=10.5\text{ kN}$$

**Biểu thức**, $x$ đo từ A:

| Đoạn | V (kN) | M (kN·m) |
|---|---|---|
| AB, $0<x<1.5$ | $-4$ | $-4x$ |
| BC, $1.5<x<5.5$ | $13.5-6(x-1.5)$ | $-4x+17.5(x-1.5)-3(x-1.5)^2$ |

**Chỗ V = 0:** $x-1.5=\dfrac{13.5}{6}=2.25$, tức $x=3.75$ m.

$$M(3.75)=-15+17.5\cdot2.25-3\cdot2.25^2=9.19\text{ kN·m}$$

- Dương lớn nhất: $+9.19$ kN·m tại $x=3.75$ m.
- Âm lớn nhất: $-6$ kN·m tại gối B.

{{fig:cvNl3D}}`},
  {id: 'nl-4', t: 'nl', n: 'Tải đều cộng lực tập trung', min: 18, s: 'App tự soạn, cùng dạng câu 1 đề kỳ 1', q: T`{{fig:cvNl4}}

Viết V, M cho từng đoạn, vẽ biểu đồ, tìm mô men lớn nhất.`,
   a: T`**Phản lực:** $R_A\cdot6=18\cdot4+60\cdot3=252\Rightarrow R_A=42$ kN, $R_B=78-42=36$ kN.

| Đoạn | V (kN) | M (kN·m) |
|---|---|---|
| AC, $0<x<2$ | $42-10x$ | $42x-5x^2$ |
| CB, $2<x<6$ | $24-10x$ | $42x-5x^2-18(x-2)$ |

Ở đoạn AC, V đi từ 42 xuống 22, không qua 0. Qua C, V nhảy xuống 4. Ở đoạn CB, $V=0$ khi $x=2.4$ m.

$$M_{max}=42\cdot2.4-5\cdot2.4^2-18\cdot0.4=64.8\text{ kN·m}$$

Dưới lực P chỉ có $M=64$. Vậy đừng mặc định M lớn nhất nằm dưới lực tập trung.

{{fig:cvNl4D}}`},

  /* ===== Mặt cắt ===== */
  {id: 'mc-1', t: 'uon', n: 'I của mặt cắt chữ I', min: 6, s: own, q: T`{{fig:cvImc}}

Tính mô men quán tính $I$ quanh trục ngang qua trọng tâm và mô đun chống uốn $S$.`,
   a: T`Mặt cắt đối xứng, trọng tâm ở giữa, $c=100$ mm. Lấy hình bao 100 × 200 trừ hai phần rỗng, rộng cộng lại $100-12=88$, cao $200-40=160$:

$$I=\frac{100\cdot200^3-88\cdot160^3}{12}=36.63\cdot10^6\text{ mm}^4$$

$$S=\frac Ic=\frac{36.63\cdot10^6}{100}=366.3\cdot10^3\text{ mm}^3$$`},
  {id: 'mc-2', t: 'uon', n: 'Trọng tâm và I của chữ T', min: 12, s: 'Ví dụ 5.1, slide chương 5, trang 4, app hỏi thêm I', q: T`{{fig:cvTmc}}

Tìm vị trí trọng tâm và tính $I$ quanh trục ngang đi qua trọng tâm.`,
   a: T`Đo từ mép dưới. Cánh: $A_1=3000$, $y_1=135$. Bụng: $A_2=3600$, $y_2=60$.

$$\bar y=\frac{3000\cdot135+3600\cdot60}{6600}=94.09\text{ mm}$$

Khoảng dời trục: $d_1=135-94.09=40.91$, $d_2=94.09-60=34.09$.

| Mảnh | $\dfrac{bh^3}{12}$ | $Ad^2$ |
|---|---|---|
| Cánh 100 × 30 | $0.225\cdot10^6$ | $5.021\cdot10^6$ |
| Bụng 30 × 120 | $4.320\cdot10^6$ | $4.184\cdot10^6$ |

$$I=13.75\cdot10^6\text{ mm}^4$$

{{fig:cvTmcD}}`},
  {id: 'mc-3', t: 'uon', n: 'Mặt cắt hộp', min: 6, s: own, q: T`{{fig:cvBox}}

Tính $I$ và $S$ của mặt cắt hộp.`,
   a: T`Phần rỗng bên trong: rộng $120-20=100$, cao $160-20=140$.

$$I=\frac{120\cdot160^3-100\cdot140^3}{12}=18.09\cdot10^6\text{ mm}^4$$

$$S=\frac{18.09\cdot10^6}{80}=226.2\cdot10^3\text{ mm}^3$$`},

  /* ===== Ứng suất uốn ===== */
  {id: 'uon-1', t: 'uon', n: 'Dầm chữ nhật, tải đều', min: 12, s: 'App tự soạn, mặt cắt lấy theo ví dụ 5.7, slide chương 5, trang 12', q: T`{{fig:cvUon1}}

Mặt cắt chữ nhật rộng 120 mm, cao 200 mm.

a) Tính ứng suất uốn lớn nhất.

b) Tại mặt cắt giữa nhịp, tính ứng suất ở điểm cách mép trên 25 mm. Kéo hay nén?`,
   a: T`**a)** Dầm hai gối, tải đều:

$$M_{max}=\frac{qL^2}{8}=\frac{15\cdot4^2}{8}=30\text{ kN·m, ở giữa nhịp}$$

$$S=\frac{120\cdot200^2}{6}=800\cdot10^3\text{ mm}^3,\qquad\sigma_{max}=\frac{30\cdot10^6}{800\cdot10^3}=37.5\text{ MPa}$$

M dương nên mép dưới kéo 37.5 MPa, mép trên nén 37.5 MPa.

**b)** Điểm này cách trục trung hòa $y=100-25=75$ mm, phía trên:

$$\sigma=-\frac{My}{I}=-37.5\cdot\frac{75}{100}=-28.1\text{ MPa (nén)}$$`},
  {id: 'uon-2', t: 'uon', n: 'Dầm chữ T, tính 4 ứng suất', min: 22, s: 'App tự soạn, cùng dạng ví dụ 5.8, slide chương 5, trang 13', q: T`{{fig:cvNl3}}

{{fig:cvTmcD}}

Dầm có mặt cắt chữ T như hình, $I=13.75\cdot10^6$ mm⁴. Tìm trị số và vị trí của ứng suất kéo lớn nhất và ứng suất nén lớn nhất.`,
   a: T`Từ biểu đồ M: dương lớn nhất $+9.1875$ kN·m tại $x=3.75$ m, âm lớn nhất $-6$ kN·m tại B.

Khoảng cách tới trục trung hòa: mép dưới 94.09 mm, mép trên $150-94.09=55.91$ mm.

| Mặt cắt | Mép trên | Mép dưới |
|---|---|---|
| $x=3.75$ m, $M=+9.1875$ | nén $37.4$ | **kéo** $62.9$ |
| Gối B, $M=-6$ | kéo $24.4$ | **nén** $41.1$ |

Mẫu một phép tính: $\dfrac{9.1875\cdot10^6\cdot94.09}{13.75\cdot10^6}=62.9$ MPa.

**Trả lời:**

- Kéo lớn nhất 62.9 MPa, mép dưới, tại $x=3.75$ m.
- Nén lớn nhất 41.1 MPa, mép dưới, tại gối B.

Chỗ nén lớn nhất **không** nằm ở nơi $|M|$ lớn nhất. Vì vậy mới phải tính đủ 4 số.

{{fig:cvNl3D}}`},
  {id: 'uon-3', t: 'uon', n: 'Tìm lực cho phép', min: 10, s: own, q: T`{{fig:cvUon3}}

Dầm dùng mặt cắt chữ I có $S=366.3\cdot10^3$ mm³. Ứng suất cho phép $[\sigma]=160$ MPa. Tìm $P$ lớn nhất.`,
   a: T`$$M_{cp}=[\sigma]\,S=160\cdot366.3\cdot10^3=58.6\cdot10^6\text{ N·mm}=58.6\text{ kN·m}$$

$$M_{max}=\frac{PL}{4}=1.25P\le58.6\Rightarrow P\le46.9\text{ kN}$$`},
  {id: 'de-11', t: 'uon', n: 'Đề kỳ 1, câu 1: dầm chữ I', min: 45, s: 'Câu 1, đề cuối kỳ 1 năm học 2024–2025', q: T`{{fig:cvDe11}}

{{fig:cvIde1}}

Dầm AB dài 7 m tựa trên hai gối, chịu lực $P=50$ kN cách A 2 m và tải đều $q=22$ kN/m trên cả dầm. Tìm **trị số và vị trí** của ứng suất uốn kéo lớn nhất và nén lớn nhất.`,
   a: T`**1. Phản lực.** Tải đều: $22\cdot7=154$ kN, cách B 3.5 m.

$$R_A\cdot7=50\cdot5+154\cdot3.5=789\Rightarrow R_A=112.71\text{ kN}$$

$$R_B=204-112.71=91.29\text{ kN}$$

**2. V và M**, $x$ đo từ A:

| Đoạn | V (kN) | M (kN·m) |
|---|---|---|
| AC, $0<x<2$ | $112.71-22x$ | $112.71x-11x^2$ |
| CB, $2<x<7$ | $62.71-22x$ | $112.71x-11x^2-50(x-2)$ |

Đoạn AC: V từ 112.71 xuống 68.71, không qua 0. Đoạn CB: $V=0$ khi $x=\dfrac{62.71}{22}=2.851$ m.

$$M_{max}=112.71\cdot2.851-11\cdot2.851^2-50\cdot0.851=189.4\text{ kN·m}$$

{{fig:cvDe11D}}

**3. Mặt cắt.** Đối xứng, cao $30+90+30=150$ mm, $c=75$ mm:

$$I=\frac{90\cdot150^3-70\cdot90^3}{12}=21.06\cdot10^6\text{ mm}^4$$

**4. Ứng suất:**

$$\sigma_{max}=\frac{Mc}{I}=\frac{189.4\cdot10^6\cdot75}{21.06\cdot10^6}=674.5\text{ MPa}$$

M dương nên:

- Kéo lớn nhất $+674.5$ MPa ở **mép dưới**, tại mặt cắt cách A 2.85 m.
- Nén lớn nhất $-674.5$ MPa ở **mép trên**, cùng mặt cắt đó.

{{fig:cvUs}}`},
  {id: 'l-11', t: 'uon', n: 'Đề luyện 1, câu 1: dầm chữ T', min: 45, s: 'App tự soạn, theo mẫu câu 1 đề kỳ 1', q: T`{{fig:cvT11}}

{{fig:cvTt1}}

Dầm AB dài 6 m chịu $P=36$ kN cách A 4 m và tải đều $q=15$ kN/m. Tìm trị số và vị trí của ứng suất uốn kéo lớn nhất và nén lớn nhất.`,
   a: T`**1. Phản lực:** $R_A\cdot6=36\cdot2+90\cdot3=342\Rightarrow R_A=57$ kN, $R_B=126-57=69$ kN.

**2. V và M:**

| Đoạn | V (kN) | M (kN·m) |
|---|---|---|
| AC, $0<x<4$ | $57-15x$ | $57x-7.5x^2$ |
| CB, $4<x<6$ | $21-15x$ | $57x-7.5x^2-36(x-4)$ |

$V=0$ ở đoạn AC khi $x=3.8$ m. $M_{max}=57\cdot3.8-7.5\cdot3.8^2=108.3$ kN·m. M không âm ở đâu cả nên chỉ xét một mặt cắt.

{{fig:cvT11D}}

**3. Mặt cắt chữ T.** Cánh 200 × 30: $A_1=6000$, $y_1=215$. Bụng 30 × 200: $A_2=6000$, $y_2=100$.

$$\bar y=\frac{215+100}{2}=157.5\text{ mm},\quad d_1=d_2=57.5\text{ mm}$$

$$I=\frac{200\cdot30^3}{12}+\frac{30\cdot200^3}{12}+2\cdot6000\cdot57.5^2=60.125\cdot10^6\text{ mm}^4$$

**4. Ứng suất** tại $x=3.8$ m:

- Mép dưới, kéo: $\dfrac{108.3\cdot10^6\cdot157.5}{60.125\cdot10^6}=283.7$ MPa.
- Mép trên, nén: $\dfrac{108.3\cdot10^6\cdot72.5}{60.125\cdot10^6}=130.6$ MPa.`},
  {id: 'l-31', t: 'uon', n: 'Đề luyện 3, câu 1: dầm hộp, có ngẫu lực', min: 45, s: 'App tự soạn, theo mẫu câu 1 đề kỳ 2', q: T`{{fig:cvT31}}

{{fig:cvBox3}}

Dầm AB chịu tải đều 20 kN/m trên AC và ngẫu lực 30 kN·m thuận chiều kim đồng hồ tại D. Ứng suất cho phép $[\sigma]=160$ MPa, $[\tau]=90$ MPa.

a) Viết V, M và vẽ biểu đồ.

b) Tính ứng suất uốn và ứng suất cắt lớn nhất. Dầm có đủ bền không?`,
   a: T`**Phản lực.** Tải đều 60 kN, cách B 4.5 m. Ngẫu lực thuận chiều cùng chiều quay với $R_A$ quanh B:

$$R_A\cdot6+30=60\cdot4.5\Rightarrow R_A=40\text{ kN},\quad R_B=20\text{ kN}$$

**a)**

| Đoạn | V (kN) | M (kN·m) |
|---|---|---|
| AC, $0<x<3$ | $40-20x$ | $40x-10x^2$ |
| CD, $3<x<4.5$ | $-20$ | $30-20(x-3)$ |
| DB, $4.5<x<6$ | $-20$ | $20(6-x)$ |

$V=0$ tại $x=2$ m, $M_{max}=80-40=40$ kN·m. Tại D, M nhảy từ 0 lên 30.

{{fig:cvT31D}}

**b)** $I=\dfrac{100\cdot200^3-80\cdot180^3}{12}=27.79\cdot10^6$ mm⁴.

$$\sigma_{max}=\frac{40\cdot10^6\cdot100}{27.79\cdot10^6}=144\text{ MPa}<160$$

$|V|_{max}=40$ kN tại A. Ở trục trung hòa, bề rộng chịu cắt là hai thành: $b=20$ mm. $Q$ của nửa trên:

$$Q=100\cdot100\cdot50-80\cdot90\cdot45=176\cdot10^3\text{ mm}^3$$

$$\tau_{max}=\frac{40\cdot10^3\cdot176\cdot10^3}{27.79\cdot10^6\cdot20}=12.7\text{ MPa}<90$$

Cả hai đều nhỏ hơn mức cho phép, **dầm đủ bền**.`},

  /* ===== Cắt, bền ===== */
  {id: 'cat-1', t: 'uon', n: 'Dầm gỗ dán ba tấm', min: 12, s: 'Ví dụ 5.10, slide chương 5, trang 18', q: T`{{fig:cvGo}}

Lực cắt lớn nhất $V_{max}=24$ kN. Tính ứng suất cắt lớn nhất ở lớp keo và ở gỗ.`,
   a: T`Cả mặt cắt 160 × 240: $I=\dfrac{160\cdot240^3}{12}=184.32\cdot10^6$ mm⁴.

**Lớp keo:** phần ngoài lớp keo là một tấm 160 × 80, tâm cách trục trung hòa 80 mm.

$$Q=160\cdot80\cdot80=1.024\cdot10^6\text{ mm}^3$$

$$\tau_{keo}=\frac{VQ}{Ib}=\frac{24000\cdot1.024\cdot10^6}{184.32\cdot10^6\cdot160}=0.833\text{ MPa}$$

**Gỗ:** lớn nhất ở trục trung hòa.

$$\tau_{max}=\frac32\cdot\frac{24000}{160\cdot240}=0.938\text{ MPa}$$`},
  {id: 'cat-2', t: 'uon', n: 'Ứng suất cắt trong chữ I', min: 10, s: own, q: T`{{fig:cvImc}}

$I=36.63\cdot10^6$ mm⁴, lực cắt $V=60$ kN. Tính $\tau_{max}$ bằng công thức đúng và bằng công thức gần đúng $\dfrac{V}{A_{\text{bụng}}}$.`,
   a: T`Lấy nửa trên. Cánh: $100\cdot20$, tâm cách trục 90 mm. Nửa bụng: $12\cdot80$, tâm cách trục 40 mm.

$$Q=100\cdot20\cdot90+12\cdot80\cdot40=218.4\cdot10^3\text{ mm}^3$$

$$\tau_{max}=\frac{60000\cdot218.4\cdot10^3}{36.63\cdot10^6\cdot12}=29.8\text{ MPa}$$

Gần đúng: $\dfrac{60000}{12\cdot160}=31.3$ MPa, lệch khoảng 5%.`},
  {id: 'cat-3', t: 'uon', n: 'Chọn chiều cao dầm gỗ', min: 15, s: own, q: T`{{fig:cvCat3}}

Dầm gỗ mặt cắt chữ nhật rộng $b=120$ mm. Gỗ có $[\sigma]=10$ MPa, $[\tau]=1$ MPa. Tìm chiều cao $h$ nhỏ nhất, làm tròn lên bội số của 10 mm.`,
   a: T`$M_{max}=\dfrac{12\cdot4^2}{8}=24$ kN·m, $V_{max}=\dfrac{12\cdot4}{2}=24$ kN.

**Theo uốn:** $\dfrac{6M}{bh^2}\le10$:

$$h\ge\sqrt{\frac{6\cdot24\cdot10^6}{120\cdot10}}=346.4\text{ mm}$$

**Theo cắt:** $\dfrac32\cdot\dfrac{V}{bh}\le1$:

$$h\ge\frac{1.5\cdot24000}{120\cdot1}=300\text{ mm}$$

Lấy điều kiện chặt hơn: $h=350$ mm. Thử lại: $\sigma=9.8$ MPa, $\tau=0.86$ MPa, đều đạt.`},
  {id: 'de-21', t: 'uon', n: 'Đề kỳ 2, câu 1: dầm có đầu thừa và ngẫu lực', min: 50, s: 'Câu 1, đề cuối kỳ 2 năm học 2024–2025', q: T`{{fig:cvDe21}}

Tải đều $q=25$ kN/m trên AC, lực $P=50$ kN tại C, ngẫu lực $M_0=115$ kN·m thuận chiều kim đồng hồ tại D. $AB=BC=2.8$ m, $CD=DE=2$ m. Mặt cắt chữ nhật rộng 80 mm, cao 160 mm. Ứng suất cho phép $[\sigma]=200$ MPa, $[\tau]=30$ MPa.

- Tính phản lực tại B và E.
- Viết biểu thức V, M theo $x$ và vẽ biểu đồ.
- Tính ứng suất uốn và ứng suất cắt lớn nhất. Dầm có bị hỏng không?`,
   a: T`**1. Phản lực.** Tải đều: $25\cdot5.6=140$ kN, đặt đúng tại B. Mô men quanh E:

$$R_B\cdot6.8+115=140\cdot6.8+50\cdot4\Rightarrow R_B=\frac{1037}{6.8}=152.5\text{ kN}$$

$$R_E=140+50-152.5=37.5\text{ kN}$$

**2. V và M**, $x$ đo từ A:

| Đoạn | V (kN) | M (kN·m) |
|---|---|---|
| AB, $0<x<2.8$ | $-25x$ | $-12.5x^2$ |
| BC, $2.8<x<5.6$ | $152.5-25x$ | $152.5(x-2.8)-12.5x^2$ |
| CD, $5.6<x<7.6$ | $-37.5$ | $35-37.5(x-5.6)$ |
| DE, $7.6<x<9.6$ | $-37.5$ | $37.5(9.6-x)$ |

Các giá trị: $M_B=-98$, $M_C=+35$, bên trái D $-40$, bên phải D $+75$, $M_E=0$. Ở đoạn BC, V từ 82.5 xuống 12.5, không qua 0.

{{fig:cvDe21D}}

$|M|_{max}=98$ kN·m tại B, $|V|_{max}=82.5$ kN ngay bên phải B.

**3. Ứng suất:**

$$S=\frac{80\cdot160^2}{6}=341.3\cdot10^3\text{ mm}^3$$

$$\sigma_{max}=\frac{98\cdot10^6}{341.3\cdot10^3}=287.1\text{ MPa}>200$$

$$\tau_{max}=\frac32\cdot\frac{82.5\cdot10^3}{80\cdot160}=9.67\text{ MPa}<30$$

**Kết luận:** dầm **hỏng do uốn** tại B vì $287.1>200$ MPa. Về cắt thì an toàn. Tại B mô men âm nên mép trên bị kéo, mép dưới bị nén.`},
  {id: 'l-21', t: 'uon', n: 'Đề luyện 2, câu 1: đầu thừa và ngẫu lực', min: 45, s: 'App tự soạn, theo mẫu câu 1 đề kỳ 2', q: T`{{fig:cvT21}}

Mặt cắt chữ nhật rộng 60 mm, cao 120 mm. $[\sigma]=160$ MPa, $[\tau]=80$ MPa. Ngẫu lực 28 kN·m thuận chiều kim đồng hồ tại C.

a) Tính phản lực, viết V, M và vẽ biểu đồ.

b) Tính ứng suất uốn và cắt lớn nhất. Dầm có đủ bền không?`,
   a: T`**a)** Tải đều: 24 kN, cách D 3 m. Mô men quanh D:

$$R_B\cdot4+28=20\cdot5+24\cdot3\Rightarrow R_B=36\text{ kN},\quad R_D=44-36=8\text{ kN}$$

| Đoạn | V (kN) | M (kN·m) |
|---|---|---|
| AB, $0<x<1$ | $-20$ | $-20x$ |
| BC, $1<x<3$ | $16-12(x-1)$ | $-20x+36(x-1)-6(x-1)^2$ |
| CD, $3<x<5$ | $-8$ | $8(5-x)$ |

$V=0$ khi $x-1=\dfrac{16}{12}=1.333$, tức $x=2.333$ m. Ở đó $M=-9.33$. Bên trái C: $-12$, bên phải C: $+16$.

{{fig:cvT21D}}

$|M|_{max}=20$ kN·m tại gối B. Đỉnh ở $x=2.333$ m chỉ là cực trị trong đoạn, không phải lớn nhất.

**b)** $S=\dfrac{60\cdot120^2}{6}=144\cdot10^3$ mm³.

$$\sigma_{max}=\frac{20\cdot10^6}{144\cdot10^3}=138.9\text{ MPa}<160$$

$$\tau_{max}=\frac32\cdot\frac{20000}{7200}=4.17\text{ MPa}<80$$

Dầm **đủ bền**.`},

  /* ===== Tích phân ===== */
  {id: 'tp-1', t: 'tp', n: 'Dầm ngàm chịu tải đều', min: 12, s: 'App tự soạn, cùng dạng ví dụ 6.1, slide chương 6, trang 3', q: T`{{fig:cvTp1}}

$EI=1.6\cdot10^6$ N·m². Dùng tích phân hai lần để tìm độ võng và góc xoay tại B.`,
   a: T`Gốc tại ngàm A. $R_A=12$ kN, $M_A=12\cdot1=12$ kN·m ngược chiều kim đồng hồ. Theo kN và m:

$$EIv''=-12+12x-3x^2$$

$$EIv'=-12x+6x^2-x^3$$

$$EIv=-6x^2+2x^3-\frac{x^4}{4}$$

($C_1=C_2=0$ vì A là ngàm.) Thay $x=2$, $EI=1600$ kN·m²:

$$\theta_B=\frac{-24+24-8}{1600}=-0.005\text{ rad}$$

$$v_B=\frac{-24+16-4}{1600}=-7.5\cdot10^{-3}\text{ m}$$

B võng xuống 7.5 mm, xoay xuống 0.005 rad. Thử lại bằng bảng: $\dfrac{qL^4}{8EI}=\dfrac{6\cdot16}{8\cdot1600}=7.5$ mm.`},
  {id: 'tp-2', t: 'tp', n: 'Dùng ngoặc nhọn, tìm võng lớn nhất', min: 18, s: 'Ví dụ 6.3, slide chương 6, trang 4, app hỏi thêm độ võng lớn nhất', q: T`{{fig:cvTp2}}

$EI=20480$ N·m². Viết phương trình góc xoay, độ võng. Tìm độ võng lớn nhất và vị trí của nó.`,
   a: T`$R_A=\dfrac{300\cdot1}{3}=100$ N.

$$EIv''=100x-300\langle x-2\rangle$$

$$EIv'=50x^2-150\langle x-2\rangle^2+C_1$$

$$EIv=\frac{50}{3}x^3-50\langle x-2\rangle^3+C_1x+C_2$$

$v(0)=0$ cho $C_2=0$. $v(3)=0$ cho $450-50+3C_1=0$, $C_1=-\dfrac{400}{3}$.

**Võng lớn nhất:** đoán nằm trong đoạn AB, ngoặc nhọn bằng 0:

$$50x^2=\frac{400}{3}\Rightarrow x=1.633\text{ m}$$

Nhỏ hơn 2 nên đúng đoạn. Thay vào:

$$v=\frac{\frac{50}{3}\cdot1.633^3-\frac{400}{3}\cdot1.633}{20480}=-7.09\cdot10^{-3}\text{ m}$$

Võng xuống lớn nhất 7.09 mm, cách A 1.633 m.`},
  {id: 'tp-3', t: 'tp', n: 'Lực tập trung và tải đều một đoạn', min: 18, s: 'Dầm ở mục 6.3, slide chương 6, trang 4, app hỏi thêm độ võng', q: T`{{fig:cvTp3}}

Phản lực $R_A=480$ N, $R_B=920$ N. $EI=300000$ N·m². Tính độ võng tại C và góc xoay tại A.`,
   a: T`$$M=480x-500\langle x-2\rangle-225\langle x-3\rangle^2$$

$$EIv'=240x^2-250\langle x-2\rangle^2-75\langle x-3\rangle^3+C_1$$

$$EIv=80x^3-\frac{250}{3}\langle x-2\rangle^3-18.75\langle x-3\rangle^4+C_1x+C_2$$

$v(0)=0\Rightarrow C_2=0$. $v(5)=0$:

$$10000-2250-300+5C_1=0\Rightarrow C_1=-1490$$

$$v_C=\frac{80\cdot8-1490\cdot2}{300000}=\frac{-2340}{300000}=-7.8\cdot10^{-3}\text{ m}$$

C võng xuống 7.8 mm. Góc xoay tại A: $\theta_A=\dfrac{-1490}{300000}=-0.00497$ rad.`},

  /* ===== Cộng tác dụng ===== */
  {id: 'ct-1', t: 'tp', n: 'Dầm hai gối, hai lực', min: 10, s: 'Ví dụ 6.4, slide chương 6, trang 6, đổi sang N và m', q: T`{{fig:cvCt1}}

Tính $EI\delta$ ở giữa nhịp.`,
   a: T`Lực lệch cách gối gần nó $b$ gây ra ở giữa nhịp: $EI\delta=\dfrac{Pb}{48}(3L^2-4b^2)$, với $L=9$.

- Lực 80 N, $b=3$: $\dfrac{80\cdot3}{48}(243-36)=1035$
- Lực 100 N, $b=2$: $\dfrac{100\cdot2}{48}(243-16)=946$

$$EI\delta=1035+946=1981\text{ N·m}^3\text{, võng xuống}$$

Khớp với kết quả trong slide.`},
  {id: 'ct-2', t: 'tp', n: 'Đầu thừa chịu lực', min: 12, s: 'Dạng ví dụ 6.5, slide chương 6, trang 7, app cho số cụ thể', q: T`{{fig:cvCt2}}

$EI=1.5\cdot10^6$ N·m². Tính độ võng tại C.`,
   a: T`Theo kN và m: $EI=1500$ kN·m², $a=3$, $b=1.5$.

**Đoạn AB:** lực 4 kN dời về B kèm ngẫu lực $4\cdot1.5=6$ kN·m.

$$\theta_B=\frac{M_0a}{3EI}=\frac{6\cdot3}{3\cdot1500}=0.004\text{ rad}$$

**Đoạn BC** như dầm ngàm tại B: $\delta'=\dfrac{4\cdot1.5^3}{3\cdot1500}=0.003$ m.

$$\delta_C=0.004\cdot1.5+0.003=0.009\text{ m}=9\text{ mm, võng xuống}$$

Thử bằng công thức gộp: $\dfrac{Pb^2(a+b)}{3EI}=\dfrac{4\cdot2.25\cdot4.5}{4500}=9$ mm.`},
  {id: 'ct-3', t: 'tp', n: 'Dầm ngàm chịu hai loại tải', min: 12, s: own, q: T`{{fig:cvCt3}}

$EI=2\cdot10^6$ N·m². Tính độ võng và góc xoay tại đầu tự do B.`,
   a: T`$EI=2000$ kN·m², $L=3$, $a=2$.

| Tải | Độ võng tại B | Góc xoay tại B |
|---|---|---|
| Tải đều 4 kN/m | $\dfrac{4\cdot3^4}{8\cdot2000}=20.25$ mm | $\dfrac{4\cdot3^3}{6\cdot2000}=0.009$ |
| Lực 6 kN tại C | $\dfrac{6\cdot2^2}{6\cdot2000}(9-2)=14$ mm | $\dfrac{6\cdot2^2}{2\cdot2000}=0.006$ |

Cùng chiều nên cộng: võng xuống **34.25 mm**, góc xoay **0.015 rad**.`},

  /* ===== Siêu tĩnh ===== */
  {id: 'st-1', t: 'st', n: 'Ngàm và tựa, tải đều', min: 18, s: 'Dạng ví dụ 7.1 và 7.5, slide chương 7, trang 2 và 5, app cho số cụ thể', q: T`{{fig:cvSt1}}

Tính các phản lực, vẽ biểu đồ V và M.`,
   a: T`Bỏ gối B, thay bằng $R_B$. Tại B, võng xuống do tải bằng võng lên do $R_B$:

$$\frac{qL^4}{8EI}=\frac{R_BL^3}{3EI}\Rightarrow R_B=\frac{3qL}{8}=\frac{3\cdot10\cdot4}{8}=15\text{ kN}$$

$$R_A=40-15=25\text{ kN}$$

$$M_A=40\cdot2-15\cdot4=20\text{ kN·m, ngược chiều kim đồng hồ}$$

$M(x)=-20+25x-5x^2$. $V=25-10x=0$ khi $x=2.5$ m, $M=-20+62.5-31.25=11.25$ kN·m. Trị số lớn nhất là 20 kN·m tại ngàm.

{{fig:cvSt1D}}`},
  {id: 'st-2', t: 'st', n: 'Dầm có khe hở', min: 20, s: 'Ví dụ 7.3, slide chương 7, trang 3', q: T`{{fig:cvSt2}}

Trước khi đặt lực 5000 N, gối B thấp hơn dầm 30 mm. $E=10$ GPa, $I=20\cdot10^6$ mm⁴. Tính các phản lực.`,
   a: T`$$EI=10\cdot10^9\cdot20\cdot10^{-6}=2\cdot10^5\text{ N·m}^2$$

**Khi chưa có gối**, lực đặt cách ngàm $a=2$, $L=4$:

$$\delta_1=\frac{Pa^2}{6EI}(3L-a)=\frac{5000\cdot4\cdot10}{6\cdot2\cdot10^5}=0.1667\text{ m}$$

Lớn hơn khe 0.03 m nên dầm chạm gối.

**Do gối đẩy lên:** $\delta_2=\dfrac{R_BL^3}{3EI}=\dfrac{64R_B}{6\cdot10^5}$.

$$\delta_1-\delta_2=0.03\Rightarrow R_B=\frac{(0.1667-0.03)\cdot6\cdot10^5}{64}=1281\text{ N}$$

$$R_A=5000-1281=3719\text{ N},\quad M_A=5000\cdot2-1281\cdot4=4875\text{ N·m}$$

Khớp với kết quả trong slide.

{{fig:cvSt2D}}`},
  {id: 'st-3', t: 'st', n: 'Hai đầu ngàm', min: 25, s: 'Ví dụ 7.4, slide chương 7, trang 4, đổi sang N và m', q: T`{{fig:cvSt3}}

Dầm ngàm hai đầu, tải đều 60 N/m trên 9 m cuối. Tính tất cả phản lực.`,
   a: T`Thừa 2 ẩn nên dùng tích phân. Gốc tại A, $C_1=C_2=0$:

$$EIv''=-M_A+R_Ax-30\langle x-3\rangle^2$$

$$EIv'=-M_Ax+\frac{R_Ax^2}{2}-10\langle x-3\rangle^3$$

$$EIv=-\frac{M_Ax^2}{2}+\frac{R_Ax^3}{6}-2.5\langle x-3\rangle^4$$

Tại B ($x=12$) cả hai đều bằng 0:

- $-12M_A+72R_A=7290$
- $-72M_A+288R_A=16402.5$

Nhân phương trình đầu với 6 rồi trừ: $144R_A=27337.5$, nên $R_A=189.8$ N và $M_A=531.6$ N·m.

Cân bằng cả dầm (tổng tải 540 N, cách B 4.5 m):

$$R_B=540-189.8=350.2\text{ N}$$

$$M_B=531.6-189.8\cdot12+540\cdot4.5=683.4\text{ N·m}$$

{{fig:cvSt3D}}`},
  {id: 'de-12', t: 'st', n: 'Đề kỳ 1, câu 2: gối giữa dầm, có đầu thừa', min: 40, s: 'Câu 2, đề cuối kỳ 1 năm học 2024–2025', q: T`{{fig:cvDe12}}

Dầm ngàm tại A, chạm vừa khít gối B khi chưa có tải. Tải đều 17 kN/m trên cả dầm. $E=150$ GPa, $I=8\cdot10^{-6}$ m⁴.

a) Tính lực tiếp xúc tại B.

b) Tính chuyển vị tại C và góc xoay tại B.`,
   a: T`$$EI=150\cdot10^9\cdot8\cdot10^{-6}=1.2\cdot10^6\text{ N·m}^2=1200\text{ kN·m}^2$$

Đặt $b=AB=3.5$ m, $L=AC=4.5$ m. Bỏ gối B, thay bằng $R$ hướng lên.

**a)** Tại B, võng xuống do tải đều (công thức tại $x=b$):

$$EI\,\delta_1=\frac{qb^2}{24}(6L^2-4Lb+b^2)=\frac{17\cdot3.5^2}{24}\cdot70.75=613.90$$

Võng lên do $R$: $EI\,\delta_2=\dfrac{Rb^3}{3}=14.2917R$.

$$\delta_1=\delta_2\Rightarrow R_B=\frac{613.90}{14.2917}=42.96\text{ kN, hướng lên}$$

**b) Chuyển vị tại C.**

- Do tải: $\dfrac{qL^4}{8}=\dfrac{17\cdot4.5^4}{8}=871.38$, xuống.
- Do $R$: $\dfrac{Rb^2}{6}(3L-b)=\dfrac{42.955\cdot12.25}{6}\cdot10=877.01$, lên.

$$v_C=\frac{877.01-871.38}{1200}=4.69\cdot10^{-3}\text{ m}$$

C đi **lên** 4.69 mm.

**Góc xoay tại B.**

- Do tải: $\dfrac{qb}{6}(3L^2-3Lb+b^2)=\dfrac{17\cdot3.5}{6}(60.75-47.25+12.25)=255.35$, xoay xuống.
- Do $R$: $\dfrac{Rb^2}{2}=263.10$, xoay lên.

$$\theta_B=\frac{263.10-255.35}{1200}=0.00646\text{ rad}$$

Dầm tại B dốc **lên** về bên phải.

**Coi chừng làm tròn:** hai số trừ nhau rất gần nhau, nên phải giữ ít nhất 5 chữ số của $R_B$. Lấy 43 thì $v_C$ ra 5.45 mm, lệch hẳn.

{{fig:cvDe12D}}`},
  {id: 'de-22', t: 'st', n: 'Đề kỳ 2, câu 2: gối có khe 10 mm', min: 30, s: 'Câu 2, đề cuối kỳ 2 năm học 2024–2025', q: T`{{fig:cvDe22}}

Dầm ngàm tại A, lực $P=10$ kN tại B, $AB=BC=2$ m. Gối C thấp hơn dầm một khe $\Delta=10$ mm. $EI=200000$ N·m². Tính các phản lực.`,
   a: T`**Khi chưa có gối C**, lực cách ngàm $a=2$, đầu C cách ngàm $L=4$:

$$\delta_1=\frac{Pa^2}{6EI}(3L-a)=\frac{10000\cdot4\cdot10}{6\cdot200000}=0.3333\text{ m}$$

Lớn hơn 0.01 m nên dầm chạm gối.

**Do gối đẩy lên:** $\delta_2=\dfrac{R_CL^3}{3EI}=\dfrac{64R_C}{600000}$.

**Điều kiện:** $\delta_1-\delta_2=\Delta$

$$R_C=\frac{(0.33333-0.01)\cdot600000}{64}=3031\text{ N}$$

**Cân bằng:**

$$R_A=10000-3031=6969\text{ N, hướng lên}$$

$$M_A=10000\cdot2-3031\cdot4=7875\text{ N·m, ngược chiều kim đồng hồ}$$

Không có khe thì $R_C=3125$ N. Có khe, gối đỡ ít hơn một chút, hợp lý.

{{fig:cvDe22D}}`},
  {id: 'l-12', t: 'st', n: 'Đề luyện 1, câu 2: lực ở đầu thừa', min: 35, s: 'App tự soạn, theo mẫu câu 2 đề kỳ 1', q: T`{{fig:cvT12}}

Dầm ngàm tại A, vừa chạm gối B khi chưa có tải. Lực 10 kN đặt tại C. $EI=1500$ kN·m².

a) Tính phản lực tại B và A.

b) Tính chuyển vị tại C và góc xoay tại B.`,
   a: T`$b=AB=3$, $L=AC=4$.

**a)** Tại B, do lực P ở C (công thức tại $x=b$):

$$EI\,\delta_1=\frac{Pb^2}{6}(3L-b)=\frac{10\cdot9}{6}\cdot9=135$$

Do $R$: $EI\,\delta_2=\dfrac{Rb^3}{3}=9R$. Vậy $R_B=15$ kN, hướng lên.

$$R_A=10-15=-5\text{ kN}$$

Dấu âm nghĩa là ngàm **kéo dầm xuống** 5 kN. Mô men: $10\cdot4-15\cdot3=-5$, tức $M_A=5$ kN·m **thuận** chiều kim đồng hồ.

**b)** Tại C:

- Do P: $\dfrac{PL^3}{3}=213.33$, xuống.
- Do R: $\dfrac{Rb^2}{6}(3L-b)=\dfrac{15\cdot9}{6}\cdot9=202.5$, lên.

$$\delta_C=\frac{213.33-202.5}{1500}=7.22\cdot10^{-3}\text{ m, xuống 7.22 mm}$$

Góc xoay tại B, do P: $\dfrac{Pb}{2}(2L-b)=\dfrac{10\cdot3}{2}\cdot5=75$. Do R: $\dfrac{15\cdot9}{2}=67.5$.

$$\theta_B=\frac{75-67.5}{1500}=0.005\text{ rad, dốc xuống về bên phải}$$

{{fig:cvT12D}}`},
  {id: 'l-22', t: 'st', n: 'Đề luyện 2, câu 2: tải đều, có khe', min: 30, s: 'App tự soạn, theo mẫu câu 2 đề kỳ 2', q: T`{{fig:cvT22}}

Dầm ngàm tại A, dài 4 m, tải đều 2 kN/m. Gối B thấp hơn dầm 10 mm. $EI=10^6$ N·m². Tính các phản lực.`,
   a: T`**Chưa có gối:** $\delta_1=\dfrac{qL^4}{8EI}=\dfrac{2000\cdot256}{8\cdot10^6}=0.064$ m, lớn hơn 0.01 nên chạm gối.

**Gối đẩy lên:** $\delta_2=\dfrac{R_BL^3}{3EI}=\dfrac{64R_B}{3\cdot10^6}$.

$$0.064-\frac{64R_B}{3\cdot10^6}=0.01\Rightarrow R_B=\frac{0.054\cdot3\cdot10^6}{64}=2531\text{ N}$$

$$R_A=8000-2531=5469\text{ N}$$

$$M_A=8000\cdot2-2531\cdot4=5875\text{ N·m, ngược chiều kim đồng hồ}$$

(Lấy đủ số lẻ $R_B=2531.25$ N.)

{{fig:cvT22D}}`},
  {id: 'l-32', t: 'st', n: 'Đề luyện 3, câu 2: dầm ba gối', min: 30, s: 'App tự soạn, dạng dầm liên tục (continuous beam) ở slide chương 4, trang 1', q: T`{{fig:cvT32}}

Dầm đặt trên ba gối, hai nhịp bằng nhau 3 m, tải đều 12 kN/m. $EI$ không đổi.

a) Tính ba phản lực.

b) Vẽ biểu đồ V, M và tìm mô men có trị số lớn nhất.`,
   a: T`**a)** Bỏ gối giữa B, còn dầm hai gối dài $L=6$ m. Tại giữa nhịp:

$$\frac{5qL^4}{384EI}=\frac{R_BL^3}{48EI}\Rightarrow R_B=\frac{5qL}{8}=\frac{5\cdot12\cdot6}{8}=45\text{ kN}$$

Đối xứng: $R_A=R_C=\dfrac{72-45}{2}=13.5$ kN.

**b)** Đoạn AB: $V=13.5-12x$, $M=13.5x-6x^2$.

- $V=0$ tại $x=1.125$ m, $M=7.59$ kN·m.
- Tại B: $M=13.5\cdot3-6\cdot9=-13.5$ kN·m.

Trị số lớn nhất là **13.5 kN·m tại gối B**, mô men âm. Nửa phải đối xứng.

{{fig:cvT32D}}`},

  /* ===== Kéo nén ===== */
  {id: 'keo-1', t: 'keo', n: 'Thanh nhiều đoạn', min: 10, s: 'App tự soạn, cùng dạng ví dụ 1.1, slide chương 1, trang 14', q: T`{{fig:cvThanh}}

Tính ứng suất trong từng đoạn AB, BC, CD. Ghi rõ kéo hay nén.`,
   a: T`Cắt từng đoạn, giữ phần bên trái:

| Đoạn | N (kN) | A (mm²) | σ (MPa) |
|---|---|---|---|
| AB | $+40$ | 600 | $+66.7$, kéo |
| BC | $40-70=-30$ | 400 | $-75$, nén |
| CD | $-30+50=+20$ | 800 | $+25$, kéo |

Thử lại đoạn CD từ bên phải: đầu D kéo 20 kN. Khớp. Trị số lớn nhất là 75 MPa ở đoạn BC.`},
  {id: 'keo-2', t: 'keo', n: 'Mối nối đinh tán', min: 10, s: 'App tự soạn, cùng dạng ví dụ 1.5, slide chương 1, trang 16', q: T`Hai tấm thép dày 10 mm nối chồng bằng 4 đinh tán đường kính 16 mm, mỗi đinh bị cắt ở một mặt. Ứng suất cho phép: cắt 95 MPa ở đinh, ép dập 125 MPa ở tấm. Lực chia đều cho các đinh, bỏ qua ma sát. Tìm lực $P$ lớn nhất.`,
   a: T`**Theo cắt đinh:** $P=4\cdot\dfrac{\pi\cdot16^2}{4}\cdot95=76400$ N $=76.4$ kN.

**Theo ép dập:** $P=4\cdot(16\cdot10)\cdot125=80000$ N $=80$ kN.

Lấy số nhỏ hơn: $P=76.4$ kN, hỏng do cắt đinh trước.`},

  /* ===== Biến dạng ===== */
  {id: 'hk-1', t: 'hk', n: 'Thanh giữa hai tường bị lạnh đi', min: 12, s: 'Ví dụ slide chương 2, trang 17', q: T`Thanh thép dài 2.5 m, diện tích 1200 mm², gắn giữa hai tường, không có ứng suất ở 20 °C. Nhiệt độ hạ xuống −20 °C. $\alpha=11.7\cdot10^{-6}$/°C, $E=200$ GPa. Tính ứng suất khi:

a) hai tường đứng yên;

b) hai tường dịch lại gần nhau tổng cộng 0.5 mm.`,
   a: T`$\Delta T=40$ °C. Thanh tự do sẽ co lại:

$$\delta_T=\alpha\Delta TL=11.7\cdot10^{-6}\cdot40\cdot2500=1.17\text{ mm}$$

**a)** Tường giữ nguyên nên thanh bị kéo dãn 1.17 mm:

$$\sigma=\frac{E\,\delta}{L}=\frac{200000\cdot1.17}{2500}=93.6\text{ MPa, kéo}$$

**b)** Tường nhường 0.5 mm, chỉ còn kéo dãn $1.17-0.5=0.67$ mm:

$$\sigma=\frac{200000\cdot0.67}{2500}=53.6\text{ MPa, kéo}$$

Diện tích 1200 mm² không cần dùng tới.`},
  {id: 'hk-2', t: 'hk', n: 'Cột bê tông cốt thép', min: 12, s: 'Theo ví dụ slide chương 2, trang 15, app lấy mặt cắt 300 × 300 mm', q: T`Cột bê tông 300 × 300 mm có 4 thanh thép, mỗi thanh 900 mm², chịu nén 1000 kN. $E_{\text{thép}}=200$ GPa, $E_{\text{bê tông}}=14$ GPa. Tính ứng suất trong từng vật liệu.`,
   a: T`Diện tích thép $A_s=3600$ mm², bê tông $A_c=90000-3600=86400$ mm².

**Biến dạng bằng nhau** vì hai vật liệu dính liền: $\dfrac{\sigma_s}{200}=\dfrac{\sigma_c}{14}\Rightarrow\sigma_s=14.286\,\sigma_c$.

**Cân bằng:** $3600\,\sigma_s+86400\,\sigma_c=10^6$.

$$(51429+86400)\,\sigma_c=10^6\Rightarrow\sigma_c=7.26\text{ MPa},\quad\sigma_s=103.6\text{ MPa}$$

Cả hai đều là nén.`},
  {id: 'hk-3', t: 'hk', n: 'Độ dãn của thanh nhiều đoạn', min: 10, s: own, q: T`{{fig:cvThanh}}

Chiều dài các đoạn: $AB=500$ mm, $BC=800$ mm, $CD=600$ mm. $E=200$ GPa. Thanh dài ra hay ngắn lại, bao nhiêu?`,
   a: T`Lực dọc: $N_{AB}=+40$, $N_{BC}=-30$, $N_{CD}=+20$ kN.

$$\delta=\frac{40000\cdot500}{200000\cdot600}-\frac{30000\cdot800}{200000\cdot400}+\frac{20000\cdot600}{200000\cdot800}$$

$$\delta=0.1667-0.3+0.075=-0.058\text{ mm}$$

Thanh **ngắn lại** 0.058 mm.`},

  /* ===== Xoắn ===== */
  {id: 'xo-1', t: 'xo', n: 'Trục truyền công suất', min: 10, s: own, q: T`Trục thép đặc đường kính 50 mm, dài 2 m, truyền 30 kW ở 300 vòng/phút. $G=80$ GPa. Tính ứng suất cắt lớn nhất và góc xoắn.`,
   a: T`$f=\dfrac{300}{60}=5$ vòng/giây.

$$T=\frac{P}{2\pi f}=\frac{30000}{2\pi\cdot5}=954.9\text{ N·m}$$

$$\tau_{max}=\frac{16T}{\pi d^3}=\frac{16\cdot954900}{\pi\cdot50^3}=38.9\text{ MPa}$$

$$J=\frac{\pi\cdot50^4}{32}=613.6\cdot10^3\text{ mm}^4$$

$$\theta=\frac{TL}{GJ}=\frac{954900\cdot2000}{80000\cdot613.6\cdot10^3}=0.0389\text{ rad}=2.23^\circ$$`},
  {id: 'xo-2', t: 'xo', n: 'Trục rỗng', min: 10, s: own, q: T`Trục rỗng đường kính ngoài 60 mm, trong 40 mm, chịu mô men xoắn 2 kN·m. Tính ứng suất cắt ở mép ngoài và mép trong.`,
   a: T`$$J=\frac{\pi(60^4-40^4)}{32}=1.021\cdot10^6\text{ mm}^4$$

Mép ngoài: $\tau=\dfrac{2\cdot10^6\cdot30}{1.021\cdot10^6}=58.8$ MPa.

Mép trong: tỉ lệ theo bán kính, $58.8\cdot\dfrac{20}{30}=39.2$ MPa.`},

  /* ===== Thuyết bền ===== */
  {id: 'tb-1', t: 'tb', n: 'Ứng suất chính và hệ số an toàn', min: 12, s: own, q: T`Tại một điểm: $\sigma_x=60$ MPa, $\sigma_y=-20$ MPa, $\tau_{xy}=30$ MPa. Thép có $\sigma_Y=250$ MPa. Tìm ứng suất chính, rồi tính hệ số an toàn theo Tresca và theo Mises.`,
   a: T`Tâm: $\dfrac{60-20}{2}=20$. Bán kính: $\sqrt{40^2+30^2}=50$.

$$\sigma_1=70\text{ MPa},\quad\sigma_2=-30\text{ MPa}$$

**Tresca:** ba ứng suất chính là 70, 0, −30. $\sigma_{max}-\sigma_{min}=70-(-30)=100$, nên $n=\dfrac{250}{100}=2.5$.

**Mises:** $\sqrt{70^2-70\cdot(-30)+(-30)^2}=\sqrt{7900}=88.9$, nên $n=\dfrac{250}{88.9}=2.81$.

Tresca cho kết quả thận trọng hơn.`},
  {id: 'tb-2', t: 'tb', n: 'Trục vừa uốn vừa xoắn', min: 15, s: own, q: T`Trục đặc đường kính 40 mm chịu mô men uốn 300 N·m và mô men xoắn 400 N·m. $\sigma_Y=240$ MPa. Tính hệ số an toàn theo Tresca và Mises.`,
   a: T`Tại mép ngoài:

$$\sigma=\frac{32M}{\pi d^3}=\frac{32\cdot300000}{\pi\cdot40^3}=47.75\text{ MPa}$$

$$\tau=\frac{16T}{\pi d^3}=\frac{16\cdot400000}{\pi\cdot40^3}=31.83\text{ MPa}$$

Bán kính vòng Mohr: $R=\sqrt{23.87^2+31.83^2}=39.79$. Vậy $\sigma_1=63.66$, $\sigma_2=-15.92$ MPa.

**Tresca:** $\sigma_1-\sigma_2=2R=79.58$, $n=\dfrac{240}{79.58}=3.02$.

**Mises:** $\sqrt{\sigma^2+3\tau^2}=\sqrt{47.75^2+3\cdot31.83^2}=72.93$, $n=\dfrac{240}{72.93}=3.29$.`},
  ].map(x => ({ ...x, a: x.a + end })));

  /* Đề: f là mã tệp ảnh đề gốc trong files, own: 1 là đề app tự soạn. */
  STUDY.papers('BDCHVL', [
    { id: 'gk', name: 'Đề giữa kỳ TE2050E · Làm tại nhà', min: 180, f: 'gk', about: 'Đề thật không ghi thời gian hay điểm. App gợi ý luyện 180 phút, tự chấm 1 điểm mỗi câu. Lời giải do app soạn.', qs: Array.from({ length: 10 }, (_, i) => ['gk-' + (i + 1), 1]) },
    { id: 'k2', name: 'Đề kỳ 2, năm học 2024–2025', min: 90, f: 'd2', about: 'Đề thật, điểm theo đề.', qs: [['de-21', 7], ['de-22', 3]] },
    { id: 'k1', name: 'Đề kỳ 1, năm học 2024–2025', min: 90, f: 'd1', about: 'Đề thật, điểm theo đề.', qs: [['de-11', 6], ['de-12', 4]] },
    { id: 'l1', name: 'Đề luyện số 1', min: 90, own: 1, about: 'App tự soạn theo mẫu đề kỳ 1, dùng mặt cắt chữ T.', qs: [['l-11', 6], ['l-12', 4]] },
    { id: 'l2', name: 'Đề luyện số 2', min: 90, own: 1, about: 'App tự soạn theo mẫu đề kỳ 2.', qs: [['l-21', 7], ['l-22', 3]] },
    { id: 'l3', name: 'Đề luyện số 3', min: 90, own: 1, about: 'App tự soạn, khó hơn một chút: mặt cắt hộp và dầm ba gối.', qs: [['l-31', 6], ['l-32', 4]] },
  ]);
}
