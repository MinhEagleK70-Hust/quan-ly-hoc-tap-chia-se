/* 64 bài thầy giao của môn Động lực học phân tích (BDDLH), số bài theo sách Hibbeler bản 14. Nạp sau bd-dlh-hinh.js.
   Đề viết lại bằng lời của app, chỉ giữ số liệu. Hình đề (dl3_8) và sơ đồ lực (dl3_8D) tự gắn vào đầu đề và đầu lời giải, xem hàm B.
   Lời giải do app soạn theo các bước của sách, số liệu đã tính lại bằng máy và so với đáp án cuối sách. Bài số chia hết cho 4 thì sách không in đáp án. Không đổi id. */
{
  const T = STUDY.dam.r;
  const OK = 'Khớp đáp án cuối sách.', NO = 'Sách không in đáp án bài này, app đã tính lại bằng máy.', end = '\n\n*Lời giải do app soạn, số liệu đã tính lại bằng máy.*';
  /* n số bài, t chủ đề, p trang in trong sách, h hình dùng chung với bài khác, kq câu so đáp án. */
  const B = (n, t, p, ten, min, q, a, { h = n, kq = +n.split('-')[1] % 4 ? OK : NO } = {}) => {
    const k = 'dl' + h.replace('-', '_'), f = STUDY.fig, b = +n.split('-')[0] < 12 ? 'Statics' : 'Dynamics';
    return { id: 'b' + n, t, n: ten, min, s: `Bài ${n.replace('-', '–')}, sách ${b}, trang ${p}. Bài thầy giao`, q: (f[k] ? `{{fig:${k}}}\n\n` : '') + q, a: (f[k + 'D'] ? `{{fig:${k}D}}\n\n` : '') + a + '\n\n' + kq + end };
  };
  STUDY.essay('BDDLH', [

  /* ===== Đơn vị ===== */
  B('1-16', 'dv', 15, 'Đổi pascal sang hệ Anh', 6, T`Pascal là đơn vị áp suất rất nhỏ. Đổi 1 Pa = 1 N/m² ra lb/ft². Áp suất khí quyển ở mực nước biển là 14.7 lb/in.², bằng bao nhiêu pascal?`,
  T`Dùng 1 lb = 4.448 N và 1 ft = 0.3048 m. Viết phân số đổi sao cho đơn vị cũ triệt tiêu.

$$1\text{ Pa}=\frac{1\text{ N}}{\text{m}^2}\cdot\frac{1\text{ lb}}{4.448\text{ N}}\cdot\frac{(0.3048\text{ m})^2}{1\text{ ft}^2}=0.0209\text{ lb/ft}^2$$

Khí quyển, với 1 ft = 12 in.:

$$14.7\,\frac{\text{lb}}{\text{in.}^2}\cdot\frac{4.448\text{ N}}{1\text{ lb}}\cdot\frac{144\text{ in.}^2}{1\text{ ft}^2}\cdot\frac{1\text{ ft}^2}{(0.3048\text{ m})^2}=101.3\cdot10^3\text{ Pa}=101\text{ kPa}$$`),
  B('1-20', 'dv', 15, 'Khối lượng và trọng lượng trên Trái Đất, Mặt Trăng', 8, T`Một người nặng 155 lb trên Trái Đất. Tính (a) khối lượng theo slug, (b) khối lượng theo kg, (c) trọng lượng theo N. Khi lên Mặt Trăng, $g_m=5.30$ ft/s², tính (d) trọng lượng theo lb, (e) khối lượng theo kg.`,
  T`Trọng lượng đổi theo nơi đứng, **khối lượng thì không đổi**.

(a) $m=\dfrac{W}{g}=\dfrac{155}{32.2}=4.81$ slug

(b) 1 slug = 14.59 kg nên $m=4.814\cdot14.59=70.2$ kg

(c) $W=155\cdot4.448=689$ N

(d) $W_m=mg_m=4.814\cdot5.30=25.5$ lb

(e) $m=70.2$ kg, vẫn như trên Trái Đất.`),

  /* ===== Cân bằng của một điểm ===== */
  B('3-8', 'cb', 99, 'Thùng treo qua ròng rọc B', 12, T`Dây ABC vắt qua ròng rọc B, dây BD giữ ròng rọc. Mỗi dây chịu được tối đa 100 lb. Tìm trọng lượng lớn nhất của thùng và góc $\theta$ khi cân bằng.`,
  T`Dây ABC là một dây liền nên hai nhánh có cùng lực căng $T$, bằng trọng lượng thùng.

**Cân bằng ròng rọc B**

$$\sum F_x=0:\quad \tfrac{5}{13}T-F_{BD}\cos\theta=0$$

$$\sum F_y=0:\quad F_{BD}\sin\theta-T-\tfrac{12}{13}T=0$$

Chuyển vế rồi chia hai phương trình cho nhau:

$$\tan\theta=\frac{25/13}{5/13}=5\Rightarrow\theta=78.7^\circ$$

$$F_{BD}=\frac{5T}{13\cos78.7^\circ}=1.961T$$

$F_{BD}$ lớn hơn $T$ nên dây BD đứt trước. Cho $F_{BD}=100$ lb:

$$W=T=\frac{100}{1.961}=51.0\text{ lb}$$`),
  B('3-9', 'cb', 99, 'Hai xích giữ lực F', 10, T`Vòng A được giữ bằng xích AB (dốc 4:3) và xích AC nằm ngang. Lực $F$ nghiêng 30° so với phương ngang. Mỗi xích chịu tối đa 600 lb. Tìm $F$ lớn nhất.`,
  T`**Cân bằng vòng A**

$$\sum F_y=0:\quad \tfrac45T_{AB}-F\sin30^\circ=0\Rightarrow T_{AB}=0.625F$$

$$\sum F_x=0:\quad T_{AC}+\tfrac35T_{AB}-F\cos30^\circ=0\Rightarrow T_{AC}=0.491F$$

Xích AB căng hơn nên đứt trước:

$$0.625F=600\Rightarrow F=960\text{ lb}$$`),
  B('3-10', 'cb', 99, 'Khối 20 lb kéo lên đều', 10, T`Khối nặng 20 lb được kéo lên với vận tốc không đổi. Dây AB nghiêng 20° so với phương thẳng đứng. Tìm góc $\theta$ và lực trong dây AB.`,
  T`Vận tốc không đổi thì gia tốc bằng 0, vẫn dùng phương trình cân bằng. Dây CAD liền nên hai nhánh đều căng $W=20$ lb.

**Cân bằng ròng rọc A**

$$\sum F_x=0:\quad 20\sin\theta-T_{AB}\sin20^\circ=0$$

$$\sum F_y=0:\quad T_{AB}\cos20^\circ-20-20\cos\theta=0$$

Hai nhánh dây căng bằng nhau nên AB nằm trên đường phân giác, tức là $\theta=2\cdot20^\circ=40^\circ$. Thay vào phương trình đầu:

$$T_{AB}=\frac{20\sin40^\circ}{\sin20^\circ}=37.6\text{ lb}$$

Thử lại: $37.6\cos20^\circ=35.3$ và $20+20\cos40^\circ=35.3$. Khớp.`, { h: '3-10' }),
  B('3-11', 'cb', 99, 'Trọng lượng lớn nhất treo qua ròng rọc A', 10, T`Vẫn hình của bài 3–10. Dây AB và dây CAD đều chịu tối đa 80 lb. Tìm trọng lượng $W$ lớn nhất và góc $\theta$ khi cân bằng.`,
  T`**Cân bằng ròng rọc A**

$$\sum F_x=0:\quad W\sin\theta=T_{AB}\sin20^\circ$$

$$\sum F_y=0:\quad W+W\cos\theta=T_{AB}\cos20^\circ$$

Chia hai phương trình:

$$\frac{\sin\theta}{1+\cos\theta}=\tan\frac{\theta}{2}=\tan20^\circ\Rightarrow\theta=40^\circ$$

$$T_{AB}=\frac{W\sin40^\circ}{\sin20^\circ}=1.879W$$

Dây AB căng hơn nên cho $T_{AB}=80$ lb:

$$W=\frac{80}{1.879}=42.6\text{ lb}$$`, { h: '3-10' }),
  B('3-12', 'cb', 100, 'Cáp cẩu công-te-nơ', 12, T`Bộ cáp cẩu một công-te-nơ 500 kg, trọng tâm ở G. Tìm lực trong cáp AB và AC theo $\theta$. Nếu mỗi cáp chịu tối đa 5 kN thì cáp ngắn nhất dài bao nhiêu?`,
  T`**Cả hệ:** $F=mg=500\cdot9.81=4905$ N.

**Cân bằng móc A**

$$\sum F_x=0:\quad T_{AC}\cos\theta-T_{AB}\cos\theta=0\Rightarrow T_{AB}=T_{AC}=T$$

$$\sum F_y=0:\quad 4905-2T\sin\theta=0\Rightarrow T=\frac{2452.5}{\sin\theta}\text{ N}$$

Cáp càng ngắn thì $\theta$ càng nhỏ và lực càng lớn. Cho $T=5000$ N:

$$\sin\theta=0.4905\Rightarrow\theta=29.4^\circ$$

$$L=\frac{1.5}{\cos29.4^\circ}=1.72\text{ m}$$`),
  B('3-13', 'cb', 100, 'Thanh chống khi cẩu lò phản ứng', 10, T`Lò phản ứng nặng $500(10^3)$ lb được cẩu lên đều. Tìm lực nén mà thanh AB tác dụng lên điểm A, và lực mà các đoạn cáp CA, AD tác dụng lên điểm này.`,
  T`Hai cáp đứng AD và BE chia đều trọng lượng:

$$F_{AD}=\frac{500(10^3)}{2}=250(10^3)\text{ lb}$$

**Cân bằng điểm A**

$$\sum F_y=0:\quad F_{CA}\sin30^\circ-250(10^3)=0\Rightarrow F_{CA}=500(10^3)\text{ lb}$$

$$\sum F_x=0:\quad F_{CA}\cos30^\circ-F_{AB}=0\Rightarrow F_{AB}=433(10^3)\text{ lb}$$`),
  B('3-14', 'cb', 100, 'Độ dãn của ba lò xo', 12, T`Khối 2 kg treo ở D, hệ đang cân bằng như hình. Tìm độ dãn của từng lò xo.`,
  T`$W=2\cdot9.81=19.62$ N. Lò xo AD chịu cả khối:

$$x_{AD}=\frac{19.62}{40}=0.4905\text{ m}$$

**Cân bằng vòng A**, AB dốc 3:4, AC nghiêng 45°:

$$\sum F_x=0:\quad \tfrac45T_{AB}-T_{AC}\cos45^\circ=0$$

$$\sum F_y=0:\quad \tfrac35T_{AB}+T_{AC}\sin45^\circ-19.62=0$$

Vì $\sin45^\circ=\cos45^\circ$ nên cộng hai phương trình là mất $T_{AC}$: $\tfrac75T_{AB}=19.62$.

$$T_{AB}=14.01\text{ N},\quad T_{AC}=15.86\text{ N}$$

$$x_{AB}=\frac{14.01}{30}=0.467\text{ m},\quad x_{AC}=\frac{15.86}{20}=0.793\text{ m}$$`),
  B('3-15', 'cb', 100, 'Tìm khối lượng từ độ dãn lò xo', 10, T`Vẫn hình của bài 3–14. Lò xo AB có chiều dài tự nhiên 3 m. Hệ cân bằng ở vị trí trong hình. Tìm khối lượng khối D.`,
  T`Chiều dài AB lúc này là $\sqrt{3^2+4^2}=5$ m nên lò xo dãn 2 m:

$$T_{AB}=ks=30(5-3)=60\text{ N}$$

**Cân bằng vòng A**

$$\sum F_x=0:\quad \tfrac45\cdot60-T_{AC}\cos45^\circ=0\Rightarrow T_{AC}=67.88\text{ N}$$

$$\sum F_y=0:\quad 67.88\sin45^\circ+\tfrac35\cdot60-W=0\Rightarrow W=84\text{ N}$$

$$m=\frac{84}{9.81}=8.56\text{ kg}$$`, { h: '3-14' }),
  B('3-16', 'cb', 100, 'Hai trụ làm lò xo võng xuống', 12, T`Hai trụ giống nhau treo ở vòng A và B làm hệ võng xuống $s=0.5$ m. Khi chưa treo thì $s=0$ và lò xo chưa dãn. Tìm khối lượng mỗi trụ.`,
  T`**Độ dãn của lò xo AC**

$$l_0=\sqrt{2^2+1.5^2}=2.5\text{ m},\quad l=\sqrt{2^2+2^2}=2.828\text{ m}$$

$$T=k(l-l_0)=100(2.828-2.5)=32.84\text{ N}$$

**Cân bằng vòng A**. Lúc này lò xo nghiêng đúng 45°.

$$\sum F_y=0:\quad 32.84\sin45^\circ-mg=0$$

$$m=\frac{23.22}{9.81}=2.37\text{ kg}$$

Lực trong dây AB chỉ có phương ngang nên không ảnh hưởng tới $m$.`),
  B('3-17', 'cb', 101, 'Hai lò xo mắc nối tiếp', 8, T`Tìm độ cứng $k_T$ của một lò xo sao cho lực $F$ làm nó dãn đúng đoạn $s$, bằng đoạn mà $F$ làm hai lò xo $k_1$, $k_2$ mắc nối tiếp cùng dãn.`,
  T`Mắc nối tiếp thì mỗi lò xo đều chịu lực $F$, còn độ dãn thì cộng lại:

$$s=s_1+s_2$$

$$\frac{F}{k_T}=\frac{F}{k_1}+\frac{F}{k_2}$$

$$\frac{1}{k_T}=\frac{1}{k_1}+\frac{1}{k_2}\quad\text{hay}\quad k_T=\frac{k_1k_2}{k_1+k_2}$$`),
  B('3-18', 'cb', 101, 'Độ cứng lò xo giữ thùng 40 kg', 12, T`Lò xo DB có chiều dài tự nhiên 2 m. Tìm độ cứng $k$ để giữ thùng 40 kg ở vị trí trong hình.`,
  T`$W=40\cdot9.81=392.4$ N. $DB=\sqrt{3^2+2^2}=\sqrt{13}=3.606$ m.

**Cân bằng vòng D**

$$\sum F_x=0:\quad \tfrac{3}{\sqrt{13}}T_{BD}-T_{CD}\cos45^\circ=0$$

$$\sum F_y=0:\quad \tfrac{2}{\sqrt{13}}T_{BD}+T_{CD}\sin45^\circ-392.4=0$$

Cộng hai phương trình: $\tfrac{5}{\sqrt{13}}T_{BD}=392.4$ nên $T_{BD}=282.96$ N, $T_{CD}=333$ N.

$$k=\frac{T_{BD}}{l-l_0}=\frac{282.96}{3.606-2}=176\text{ N/m}$$`),
  B('3-19', 'cb', 101, 'Chiều dài tự nhiên của lò xo DB', 8, T`Vẫn hình của bài 3–18, nhưng $k=180$ N/m. Tìm chiều dài tự nhiên của lò xo DB để giữ thùng 40 kg ở vị trí đó.`,
  T`Vị trí không đổi nên cân bằng vòng D vẫn cho $T_{BD}=282.96$ N, như bài 3–18:

$$\sum F_x=0:\quad \tfrac{3}{\sqrt{13}}T_{BD}=T_{CD}\cos45^\circ$$

$$\sum F_y=0:\quad \tfrac{2}{\sqrt{13}}T_{BD}+T_{CD}\sin45^\circ=392.4$$

Độ dãn: $s=\dfrac{282.96}{180}=1.572$ m.

$$l_0=l-s=3.606-1.572=2.03\text{ m}$$`, { h: '3-18' }),

  /* ===== Cân bằng của vật rắn ===== */
  B('5-29', 'vr', 237, 'Kéo con lăn qua bậc', 12, T`Con lăn 50 kg, bán kính 300 mm, tì vào bậc nhẵn cao 50 mm. Tay kéo nghiêng $\theta=30^\circ$. Tìm lực $P$ để kéo được con lăn qua bậc.`,
  T`Lúc vừa nhấc lên, mặt đất thôi đẩy con lăn. Chỉ còn ba lực: $W$, $P$ và $N_B$.

$$W=50\cdot9.81=490.5\text{ N}$$

Tâm A cao hơn B: $300-50=250$ mm. Cách B theo phương ngang: $\sqrt{300^2-250^2}=165.8$ mm.

**Lấy mômen quanh B** để $N_B$ biến mất:

$$\sum M_B=0:\quad P\cos30^\circ\cdot250+P\sin30^\circ\cdot165.8-490.5\cdot165.8=0$$

$$P=\frac{81336}{299.4}=272\text{ N}$$`),
  B('5-32', 'vr', 238, 'Cần trục có cáp giữ', 12, T`Cần AB dài 8 ft, nghiêng 35°, đầu B treo 500 lb. Cáp BC nghiêng 22° so với phương ngang. Bỏ qua trọng lượng cần. Tìm lực ở chốt A và lực trong cáp BC.`,
  T`**Lấy mômen quanh A.** Góc giữa cần và cáp là $35^\circ-22^\circ=13^\circ$.

$$\sum M_A=0:\quad T(8\sin13^\circ)-500(8\cos35^\circ)=0$$

$$T=\frac{500\cos35^\circ}{\sin13^\circ}=1821\text{ lb}=1.82\text{ kip}$$

**Chiếu lên hai trục**

$$\sum F_x=0:\quad F_A\cos35^\circ-1821\cos22^\circ=0\Rightarrow F_A=2061\text{ lb}=2.06\text{ kip}$$

$$\sum F_y=0:\quad 2061\sin35^\circ-1821\sin22^\circ-500=0$$

Phương trình cuối đúng, vậy kết quả khớp nhau.`),
  B('5-33', 'vr', 238, 'Cần trục quay, hai ổ đỡ', 10, T`Cần trục nặng 800 kg, trọng tâm G cách trục 0.75 m. Đầu cần cách trục 3 m chịu $F=15$ kN. Ổ A chỉ đỡ ngang, ổ B đỡ cả ngang và đứng, hai ổ cách nhau 2 m. Tìm phản lực ở hai ổ.`,
  T`$W=800\cdot9.81=7848$ N $=7.848$ kN.

**Lấy mômen quanh B**

$$\sum M_B=0:\quad A_x\cdot2-7.848\cdot0.75-15\cdot3=0\Rightarrow A_x=25.4\text{ kN}$$

**Chiếu lên hai trục**

$$\sum F_x=0:\quad B_x-A_x=0\Rightarrow B_x=25.4\text{ kN}$$

$$\sum F_y=0:\quad B_y-7.848-15=0\Rightarrow B_y=22.8\text{ kN}$$`),
  B('5-41', 'vr', 239, 'Tường chắn nước và đất', 15, T`Tường AD cao 6.5 m, nặng 800 kg, coi như gắn chốt ở A. Bên trái là nước sâu 4 m, áp lực ở đáy 118 kN/m. Bên phải là đất cao 6.5 m, áp lực ở đáy 310 kN/m. Neo BC cách đáy 6 m. Tìm phản lực ở A và lực căng $F$ của neo.`,
  T`**Thay tải tam giác bằng một lực**, đặt cách đáy một phần ba chiều cao:

$$F_{\text{đất}}=\tfrac12\cdot310\cdot6.5=1007.5\text{ kN},\quad\text{cách A }\frac{6.5}{3}=2.167\text{ m}$$

$$F_{\text{nước}}=\tfrac12\cdot118\cdot4=236\text{ kN},\quad\text{cách A }\frac43=1.333\text{ m}$$

$$W=800\cdot9.81=7848\text{ N}=7.85\text{ kN}$$

**Lấy mômen quanh A**

$$\sum M_A=0:\quad 1007.5\cdot2.167-236\cdot1.333-F\cdot6=0\Rightarrow F=311\text{ kN}$$

**Chiếu lên hai trục**

$$\sum F_x=0:\quad A_x+311.4+236-1007.5=0\Rightarrow A_x=460\text{ kN}$$

$$\sum F_y=0:\quad A_y-7.85=0\Rightarrow A_y=7.85\text{ kN}$$`),
  B('5-71', 'vr', 264, 'Thanh có khớp cầu và hai dây', 18, T`Thanh AB dài 6 m nằm dọc trục x, A là khớp cầu, đầu B giữ bằng dây BC và BD. Hai móc C, D cao 3 m, cách trục z mỗi bên 2 m. Lực 600 N đặt giữa thanh. Tìm phản lực ở A và lực trong hai dây.`,
  T`**Viết lực dây dưới dạng vectơ.** Từ B(6, 0, 0) tới C(0, −2, 3) và D(0, 2, 3), mỗi dây dài $\sqrt{6^2+2^2+3^2}=7$ m:

$$\vec F_{BC}=F_{BC}\left(-\tfrac67,-\tfrac27,\tfrac37\right),\quad \vec F_{BD}=F_{BD}\left(-\tfrac67,\tfrac27,\tfrac37\right)$$

**Lấy mômen quanh A** để ba ẩn ở A biến mất:

$$\sum M_z=0:\quad -\tfrac27F_{BC}\cdot6+\tfrac27F_{BD}\cdot6=0\Rightarrow F_{BC}=F_{BD}$$

$$\sum M_y=0:\quad 600\cdot3-\tfrac37(F_{BC}+F_{BD})\cdot6=0\Rightarrow F_{BC}=F_{BD}=350\text{ N}$$

**Chiếu lên ba trục**

$$\sum F_x=0:\quad A_x-2\cdot\tfrac67\cdot350=0\Rightarrow A_x=600\text{ N}$$

$$\sum F_y=0:\quad A_y=0$$

$$\sum F_z=0:\quad A_z+2\cdot\tfrac37\cdot350-600=0\Rightarrow A_z=300\text{ N}$$`),
  B('5-74', 'vr', 265, 'Thanh uốn trên ba ổ đỡ', 20, T`Thanh uốn đặt trên ba ổ đỡ trơn A, B, C. Lực $F$ đặt ở gốc tọa độ, chiếu xuống mặt phẳng xy thì lệch 30° so với trục x, và chúc xuống 60°. Tìm độ lớn $F$ để phản lực ở C có $C_x=50$ N.`,
  T`**Lực F theo ba trục**

$$F_x=F\cos60^\circ\cos30^\circ=0.4330F,\quad F_y=F\cos60^\circ\sin30^\circ=0.25F$$

$$F_z=-F\sin60^\circ=-0.8660F$$

**Tọa độ:** A(0, −2, 0), B(−1, 0, 0), C(−1.75, 0, 2). Mỗi ổ chỉ có hai lực vuông góc với đoạn thanh đi qua nó: $A_x,A_z$; $B_y,B_z$; $C_x,C_y$.

**Lấy mômen quanh gốc O**, nơi $F$ đi qua nên $F$ biến mất:

$$\sum M_x=0:\quad -2A_z-2C_y=0\Rightarrow C_y=-A_z$$

$$\sum M_y=0:\quad B_z+2C_x=0\Rightarrow B_z=-100\text{ N}$$

$$\sum M_z=0:\quad 2A_x-B_y-1.75C_y=0$$

**Chiếu lên ba trục**, viết mọi ẩn theo $F$:

$$\sum F_x=0:\quad A_x=-50-0.4330F$$

$$\sum F_z=0:\quad A_z=100+0.8660F\Rightarrow C_y=-100-0.8660F$$

$$\sum F_y=0:\quad B_y=-C_y-0.25F=100+0.6160F$$

**Thay vào phương trình mômen quanh z**

$$2(-50-0.4330F)-(100+0.6160F)+1.75(100+0.8660F)=0$$

$$0.0335F=25\Rightarrow F=746\text{ N}$$

Hệ số 0.0335 rất nhỏ nên phải giữ đủ 4 chữ số ở các bước trên, làm tròn sớm là sai nhiều.`),
  B('5-82', 'vr', 267, 'Biển treo bằng hai dây', 18, T`Biển 100 kg, trọng tâm G cách A 1 m, treo vào thanh AB dài 2 m. A là khớp cầu. Dây BC và BD nối vào tường: C cách trục z 1 m về phía x dương, cao 2 m; D cách 2 m về phía x âm, cao 1 m. Tìm phản lực ở A và lực trong hai dây.`,
  T`$W=100\cdot9.81=981$ N.

**Viết lực dây dưới dạng vectơ.** B(0, 2, 0), C(1, 0, 2), D(−2, 0, 1), mỗi dây dài 3 m:

$$\vec F_{BC}=F_{BC}\left(\tfrac13,-\tfrac23,\tfrac23\right),\quad \vec F_{BD}=F_{BD}\left(-\tfrac23,-\tfrac23,\tfrac13\right)$$

**Lấy mômen quanh A**

$$\sum M_z=0:\quad -\tfrac13F_{BC}\cdot2+\tfrac23F_{BD}\cdot2=0\Rightarrow F_{BC}=2F_{BD}$$

$$\sum M_x=0:\quad \left(\tfrac23F_{BC}+\tfrac13F_{BD}\right)\cdot2-981\cdot1=0$$

$$\tfrac{10}{3}F_{BD}=981\Rightarrow F_{BD}=294\text{ N},\quad F_{BC}=589\text{ N}$$

**Chiếu lên ba trục**

$$\sum F_x=0:\quad A_x+\tfrac13\cdot588.6-\tfrac23\cdot294.3=0\Rightarrow A_x=0$$

$$\sum F_y=0:\quad A_y-\tfrac23(588.6+294.3)=0\Rightarrow A_y=589\text{ N}$$

$$\sum F_z=0:\quad A_z+\tfrac23\cdot588.6+\tfrac13\cdot294.3-981=0\Rightarrow A_z=490.5\text{ N}$$`),
  B('5-83', 'vr', 267, 'Trục mang hai puli', 18, T`Hai puli gắn chặt vào trục, trục quay đều. Puli A bán kính 80 mm chịu 65 N và 80 N hướng xuống. Puli B bán kính 150 mm chịu 50 N và $T$ nằm ngang ($\theta=0^\circ$). Khoảng cách từ C: tới A 300 mm, tới B 550 mm, tới D 750 mm. C chỉ đỡ hướng kính, D đỡ thêm dọc trục. Tìm $T$ và phản lực ở C, D.`,
  T`Trục quay đều nên tổng mômen vẫn bằng 0.

**Mômen quanh trục x** (trục quay):

$$\sum M_x=0:\quad 50\cdot150-T\cdot150+80\cdot80-65\cdot80=0\Rightarrow T=58.0\text{ N}$$

**Mặt phẳng đứng** (lực theo z), lấy mômen quanh D:

$$\sum M_D=0:\quad C_z\cdot750-(65+80)\cdot450=0\Rightarrow C_z=87.0\text{ N}$$

$$\sum F_z=0:\quad D_z=145-87=58.0\text{ N}$$

**Mặt phẳng ngang** (lực theo y), lấy mômen quanh D:

$$\sum M_D=0:\quad C_y\cdot750-(50+58)\cdot200=0\Rightarrow C_y=28.8\text{ N}$$

$$\sum F_y=0:\quad D_y=108-28.8=79.2\text{ N}$$

$$\sum F_x=0:\quad D_x=0$$

$C_y$ và $D_y$ hướng ngược chiều với 50 N và $T$, như đã vẽ trên sơ đồ lực.`),
  B('5-85', 'vr', 267, 'Thanh có lỗ vuông và dây cáp', 12, T`Thanh AB đỡ bằng cáp BC và ở A bằng một thanh vuông luồn qua lỗ vuông, trượt được dọc trục x. Trụ 800 lb treo ở chỗ gấp khúc, cách A 6 ft. Tìm phản lực ở A và lực trong cáp.`,
  T`Lỗ vuông cản mọi chuyển động trừ trượt dọc x, nên ở A có $A_y$, $A_z$ và ba mômen, **không có** $A_x$.

B(−3, 6, 0), C(0, 0, 2) nên $BC=\sqrt{3^2+6^2+2^2}=7$ ft:

$$\vec F_{BC}=F_{BC}\left(\tfrac37,-\tfrac67,\tfrac27\right)$$

**Chiếu lên ba trục**

$$\sum F_x=0:\quad \tfrac37F_{BC}=0\Rightarrow F_{BC}=0$$

$$\sum F_y=0:\quad A_y=0$$

$$\sum F_z=0:\quad A_z-800=0\Rightarrow A_z=800\text{ lb}$$

**Lấy mômen quanh A**

$$\sum M_x=0:\quad (M_A)_x-800\cdot6=0\Rightarrow (M_A)_x=4800\text{ lb}\cdot\text{ft}=4.80\text{ kip}\cdot\text{ft}$$

$$(M_A)_y=0,\quad (M_A)_z=0$$

Dây cáp không giúp gì: nó kéo theo x mà không có lực nào cản lại theo x.`),

  /* ===== Chuyển động thẳng ===== */
  B('12-10', 'dh', 17, 'Gia tốc cho theo vị trí', 10, T`Một chất điểm chuyển động thẳng với $a=\dfrac{5}{3s^{1/3}+s^{5/2}}$ m/s², $s$ tính bằng m. Nó bắt đầu từ nghỉ ở $s=1$ m. Tìm vận tốc ở $s=2$ m. Được tính tích phân bằng máy.`,
  T`Gia tốc cho theo $s$ thì dùng $a\,ds=v\,dv$:

$$\int_0^v v\,dv=\int_1^2\frac{5}{3s^{1/3}+s^{5/2}}\,ds$$

Tích phân bên phải không có dạng gọn, bấm máy được 0.8351:

$$\frac{v^2}{2}=0.8351\Rightarrow v=1.29\text{ m/s}$$`),
  B('12-11', 'dh', 17, 'Vận tốc trung bình và tốc độ trung bình', 6, T`Một chất điểm đi thẳng từ $s_A=-8$ m tới $s_B=+3$ m trong 4 s, rồi từ B tới $s_C=-6$ m trong 5 s. Tìm vận tốc trung bình và tốc độ trung bình trong 9 s.`,
  T`**Vận tốc trung bình** dùng độ dời, chỉ cần điểm đầu và điểm cuối:

$$\Delta s=s_C-s_A=-6-(-8)=2\text{ m}$$

$$v_{avg}=\frac{\Delta s}{\Delta t}=\frac29=0.222\text{ m/s}$$

**Tốc độ trung bình** dùng tổng quãng đường:

$$s_T=11+9=20\text{ m}$$

$$(v_{sp})_{avg}=\frac{20}{9}=2.22\text{ m/s}$$`),
  B('12-17', 'dh', 18, 'Khoảng cách an toàn giữa hai xe', 14, T`Xe B chạy trước xe A một khoảng $d$, cả hai cùng 60 ft/s. B phanh gấp với độ giảm tốc 12 ft/s². Sau 0.75 s phản xạ, A phanh với 15 ft/s². Tìm $d$ nhỏ nhất để không đâm nhau.`,
  T`Hai xe gần nhau nhất khi **vận tốc bằng nhau**, vì trước đó A nhanh hơn, sau đó A chậm hơn. Tính thời gian từ lúc B phanh.

$$v_B=60-12t,\qquad v_A=60-15(t-0.75)$$

$$v_A=v_B\Rightarrow t=3.75\text{ s}$$

**Quãng đường** tới lúc đó:

$$s_A=60\cdot0.75+60\cdot3-\tfrac12\cdot15\cdot3^2=157.5\text{ ft}$$

$$s_B=60\cdot3.75-\tfrac12\cdot12\cdot3.75^2=140.6\text{ ft}$$

$$d=s_A-s_B=16.9\text{ ft}$$

Đừng chỉ so chỗ hai xe dừng hẳn. Cách đó ra 15 ft, thiếu.`),
  B('12-20', 'dh', 18, 'Vị trí, quãng đường và gia tốc', 10, T`Vận tốc của một chất điểm là $v=(3t^2-6t)$ ft/s. Lúc $t=0$ thì $s=4$ ft. Tìm vị trí lúc $t=4$ s, tổng quãng đường từ 0 tới 4 s và gia tốc lúc $t=2$ s.`,
  T`**Vị trí**

$$\int_4^s ds=\int_0^t(3t^2-6t)\,dt\Rightarrow s=t^3-3t^2+4$$

$$t=4:\quad s=64-48+4=20\text{ ft}$$

**Quãng đường.** Tìm lúc đổi chiều: $v=3t(t-2)=0$ khi $t=2$ s.

$$s(0)=4,\quad s(2)=0,\quad s(4)=20$$

$$s_T=4+20=24\text{ ft}$$

**Gia tốc**

$$a=\frac{dv}{dt}=6t-6\Rightarrow a(2)=6\text{ ft/s}^2$$`),
  B('12-37', 'dh', 28, 'Hai tên lửa cùng xuất phát', 12, T`Hai tên lửa cùng bay lên từ nghỉ. A có gia tốc 20 m/s² trong 12 s rồi giữ nguyên vận tốc. B có gia tốc 15 m/s² tới khi đạt 150 m/s rồi giữ nguyên. Vẽ đồ thị a–t, v–t, s–t tới 20 s. Lúc $t=20$ s hai tên lửa cách nhau bao nhiêu?`,
  T`**Tên lửa A**

| Khoảng thời gian | a (m/s²) | v (m/s) | s (m) |
|---|---|---|---|
| 0 đến 12 s | 20 | $20t$ | $10t^2$ |
| 12 đến 20 s | 0 | 240 | $1440+240(t-12)$ |

$$s_A(20)=1440+240\cdot8=3360\text{ m}$$

**Tên lửa B** đạt 150 m/s lúc $t=150/15=10$ s.

| Khoảng thời gian | a (m/s²) | v (m/s) | s (m) |
|---|---|---|---|
| 0 đến 10 s | 15 | $15t$ | $7.5t^2$ |
| 10 đến 20 s | 0 | 150 | $750+150(t-10)$ |

$$s_B(20)=750+150\cdot10=2250\text{ m}$$

$$\Delta s=3360-2250=1110\text{ m}=1.11\text{ km}$$

Đồ thị s–t: đoạn có gia tốc là parabol cong lên, đoạn sau là đường thẳng.`),
  B('12-43', 'dh', 29, 'Máy bay hạ cánh, đồ thị a–t', 18, T`Đồ thị a–t của máy bay sau khi chạm đường băng cho như hình. Lúc $t=0$: $s=0$, $v=300$ ft/s. Tìm thời điểm $t'$ máy bay dừng, rồi vẽ đồ thị v–t và s–t. (Trục đứng trong sách in m/s², nhưng cả bài và đáp án đều dùng ft.)`,
  T`Diện tích dưới đồ thị a–t chính là độ đổi vận tốc.

**Từ 0 đến 10 s:** $a=0$.

$$v=300\text{ ft/s},\quad s=300t,\quad s(10)=3000\text{ ft}$$

**Từ 10 đến 20 s:** đường thẳng từ −20 lên −10, tức là $a=t-30$.

$$v=300+\int_{10}^t(t-30)\,dt=\tfrac12t^2-30t+550$$

$$s=3000+\int_{10}^t v\,dt=\tfrac16t^3-15t^2+550t-1167$$

$$v(20)=150\text{ ft/s},\quad s(20)=5167\text{ ft}$$

**Từ 20 s tới lúc dừng:** $a=-10$.

$$v=150-10(t-20)=350-10t$$

$$v=0\Rightarrow t'=35\text{ s}$$

$$s=-5t^2+350t+167,\quad s(35)=6292\text{ ft}$$`),

  /* ===== Chuyển động cong ===== */
  B('12-71', 'cg', 49, 'Tích phân vectơ gia tốc', 8, T`Một chất điểm đang đứng yên ở (3 ft, 2 ft, 5 ft) thì có gia tốc $\vec a=\{6t\,\vec i+12t^2\,\vec k\}$ ft/s². Tìm vị trí lúc $t=1$ s.`,
  T`Tích phân từng thành phần, mỗi lần cộng thêm giá trị ban đầu. Lúc đầu đứng yên nên $\vec v_0=0$:

$$\vec v=\int_0^t\vec a\,dt=\{3t^2\,\vec i+4t^3\,\vec k\}\text{ ft/s}$$

$$\vec r=\{(t^3+3)\,\vec i+2\,\vec j+(t^4+5)\,\vec k\}\text{ ft}$$

Lúc $t=1$ s: $(x,y,z)=$ (4 ft, 2 ft, 6 ft).`),
  B('12-73', 'cg', 49, 'Vòi nước phun lên đồi', 12, T`Vòi nước ở chân đồi phun với vận tốc 15 ft/s, nghiêng 60°. Mặt đồi là $y=0.05x^2$ (ft). Tìm điểm B(x, y) nước rơi xuống.`,
  T`**Phương ngang**, vận tốc không đổi:

$$x=15\cos60^\circ\,t=7.5t$$

**Phương đứng**, gia tốc $-g$:

$$y=15\sin60^\circ\,t-\tfrac12\cdot32.2t^2=12.99t-16.1t^2$$

**Điểm rơi nằm trên mặt đồi**, $y=0.05x^2$:

$$12.99t-16.1t^2=0.05(7.5t)^2\Rightarrow t=0.687\text{ s}$$

$$x=7.5\cdot0.687=5.15\text{ ft},\quad y=0.05\cdot5.15^2=1.33\text{ ft}$$`),
  B('12-91', 'cg', 52, 'Đá bóng xuống sườn dốc, sách in nhầm', 14, T`Bóng ở A được đá với $v_A=80$ ft/s, góc $\theta_A=30^\circ$. Mặt đất có dạng $y=-0.04x^2$. Tìm điểm (x, −y) bóng chạm đất.`,
  T`**Lập phương trình như mọi bài ném xiên**

$$x=80\cos30^\circ\,t=69.28t$$

$$y=80\sin30^\circ\,t-\tfrac12\cdot32.2t^2=40t-16.1t^2$$

**Chạm đất** khi $y=-0.04x^2=-0.04(69.28t)^2=-192t^2$:

$$40t-16.1t^2=-192t^2\Rightarrow40t=-175.9t^2$$

Không có nghiệm $t>0$. Với đúng số liệu này, mặt đất dốc xuống nhanh hơn bóng rơi nên **bóng không chạm đất**.

**Đáp án cuối sách** ghi (13.3 ft, −7.09 ft). Số đó ra từ phương trình bị nhầm dấu:

$$40t-16.1t^2=+192t^2\Rightarrow t=0.1922\text{ s},\quad x=13.3\text{ ft},\quad y=7.09\text{ ft}$$

Lúc đó bóng đang ở **trên** đường ngang 7.09 ft, còn mặt đất ở **dưới** 7.09 ft.

Khi nộp bài, Dung nên trình bày phương trình đúng, ghi rõ chỗ mâu thuẫn và hỏi thầy muốn lấy kết quả nào. Bài 12–92 cùng hình thì số liệu bình thường.`, { kq: 'Đáp án sách của bài này không khớp với số liệu trong đề, xem phần trên.' }),
  B('12-92', 'cg', 52, 'Tìm vận tốc đá bóng', 12, T`Bóng ở A được đá với góc $\theta_A=30^\circ$ và chạm đất ở B có $x=15$ ft, $y=-9$ ft. Tìm vận tốc lúc đá và vận tốc lúc chạm đất.`,
  T`**Phương ngang**

$$15=v_A\cos30^\circ\,t\Rightarrow v_At=17.32\text{ ft}$$

**Phương đứng**

$$-9=v_A\sin30^\circ\,t-16.1t^2=8.660-16.1t^2$$

$$t=\sqrt{\frac{17.66}{16.1}}=1.047\text{ s}$$

$$v_A=\frac{17.32}{1.047}=16.5\text{ ft/s}$$

**Lúc chạm đất**

$$(v_B)_x=16.54\cos30^\circ=14.32\text{ ft/s}$$

$$(v_B)_y=16.54\sin30^\circ-32.2\cdot1.047=-25.45\text{ ft/s}$$

$$v_B=\sqrt{14.32^2+25.45^2}=29.2\text{ ft/s}$$`, { h: '12-92' }),
  B('12-113', 'cg', 65, 'Tách gia tốc thành tiếp tuyến, pháp tuyến', 12, T`Vị trí của một chất điểm là $\vec r=\{4(t-\sin t)\,\vec i+(2t^2-3)\,\vec j\}$ m. Tìm tốc độ, gia tốc tiếp tuyến và gia tốc pháp tuyến lúc $t=1$ s.`,
  T`**Đạo hàm**

$$\vec v=\{4(1-\cos t)\,\vec i+4t\,\vec j\},\quad \vec a=\{4\sin t\,\vec i+4\,\vec j\}$$

Lúc $t=1$ s (góc tính bằng radian):

$$\vec v=\{1.839\,\vec i+4\,\vec j\}\Rightarrow v=4.40\text{ m/s}$$

$$\vec a=\{3.366\,\vec i+4\,\vec j\}\Rightarrow a=5.228\text{ m/s}^2$$

**Tiếp tuyến** là hình chiếu của $\vec a$ lên hướng của $\vec v$:

$$a_t=\frac{\vec a\cdot\vec v}{v}=\frac{3.366\cdot1.839+4\cdot4}{4.402}=5.04\text{ m/s}^2$$

**Pháp tuyến** là phần còn lại:

$$a_n=\sqrt{a^2-a_t^2}=\sqrt{5.228^2-5.040^2}=1.39\text{ m/s}^2$$`),
  B('12-120', 'cg', 66, 'Xe tăng tốc trên đường tròn', 12, T`Xe chạy trên cung tròn bán kính 30 m, tốc độ tăng theo $a_t=(0.5e^t)$ m/s². Xe bắt đầu từ nghỉ. Tìm vận tốc và gia tốc sau khi đi được $s=18$ m.`,
  T`**Vận tốc và quãng đường theo t**

$$v=\int_0^t0.5e^t\,dt=0.5(e^t-1)$$

$$s=\int_0^t v\,dt=0.5(e^t-t-1)$$

**Tìm t khi s = 18 m**, giải bằng máy:

$$18=0.5(e^t-t-1)\Rightarrow t=3.706\text{ s}$$

$$v=0.5(e^{3.706}-1)=19.9\text{ m/s}$$

**Gia tốc**

$$a_t=0.5e^{3.706}=20.35\text{ m/s}^2,\quad a_n=\frac{v^2}{\rho}=\frac{19.85^2}{30}=13.14\text{ m/s}^2$$

$$a=\sqrt{20.35^2+13.14^2}=24.2\text{ m/s}^2$$`),
  B('12-145', 'cg', 70, 'Hai chất điểm trên vòng tròn', 16, T`A và B chạy ngược chiều kim đồng hồ trên vòng tròn bán kính 5 m, cùng tốc độ 8 m/s, A cách B 120°. Từ lúc này A tăng tốc $(a_t)_A=(0.4s_A)$ m/s². Tìm khoảng cách dọc theo cung từ B tới A lúc $t=1$ s và gia tốc của mỗi chất điểm lúc đó.`,
  T`**Chất điểm A.** Gia tốc cho theo $s$ nên dùng $a_t\,ds=v\,dv$:

$$\int_8^{v_A}v\,dv=\int_0^{s_A}0.4s\,ds\Rightarrow v_A=\sqrt{64+0.4s_A^2}$$

**Tìm $s_A$ lúc t = 1 s** từ $dt=ds/v$:

$$\int_0^{s_A}\frac{ds}{\sqrt{64+0.4s^2}}=1\Rightarrow s_A=8.544\text{ m}$$

**Chất điểm B** chạy đều: $s_B=8\cdot1=8$ m.

**Khoảng cách**, lúc đầu là cung 120° $=\tfrac{2\pi}{3}\cdot5=10.47$ m:

$$d=10.47+8.544-8=11.0\text{ m}$$

**Gia tốc**

$$(a_t)_A=0.4\cdot8.544=3.418,\quad (a_n)_A=\frac{64+0.4\cdot8.544^2}{5}=18.64$$

$$a_A=\sqrt{3.418^2+18.64^2}=19.0\text{ m/s}^2$$

$$a_B=\frac{8^2}{5}=12.8\text{ m/s}^2$$`),
  B('12-146', 'cg', 70, 'Khi nào B đuổi kịp A', 14, T`Vẫn hình của bài 12–145. Lúc đầu cả hai có tốc độ 8 m/s. B tăng tốc $(a_t)_B=4$ m/s², A tăng tốc $(a_t)_A=0.8t$ m/s². Sau bao lâu thì va chạm? Tìm gia tốc của mỗi chất điểm ngay trước đó.`,
  T`**Quãng đường**

$$v_A=8+0.4t^2,\quad s_A=8t+0.1333t^3$$

$$v_B=8+4t,\quad s_B=8t+2t^2$$

B ở sau A một cung 10.47 m nên đuổi kịp khi $s_B=s_A+10.47$:

$$2t^2=0.1333t^3+10.47\Rightarrow t=2.51\text{ s}$$

**Gia tốc lúc đó**

$$v_A=10.51\text{ m/s},\quad (a_n)_A=\frac{10.51^2}{5}=22.11,\quad (a_t)_A=2.006$$

$$a_A=22.2\text{ m/s}^2$$

$$v_B=18.03\text{ m/s},\quad (a_n)_B=\frac{18.03^2}{5}=65.01,\quad (a_t)_B=4$$

$$a_B=65.1\text{ m/s}^2$$`, { h: '12-145' }),
  B('12-156', 'cg', 80, 'Vận tốc tên lửa theo tọa độ cực', 14, T`Tên lửa bay với tốc độ 800 m/s không đổi dọc theo đường $y=600-35x^2$ (m). Tìm thành phần hướng kính và thành phần ngang của vận tốc lúc $\theta=60^\circ$, $\theta$ đo ngược chiều kim đồng hồ từ trục x.`,
  T`**Tìm vị trí.** Góc 60° nghĩa là $y=x\tan60^\circ=1.732x$:

$$35x^2+1.732x-600=0\Rightarrow x=4.116\text{ m},\ y=7.129\text{ m}$$

**Hướng bay** là tiếp tuyến của đường:

$$\frac{dy}{dx}=-70x=-288.1$$

Đường gần như thẳng đứng, lệch 89.80° so với phương ngang. Tên lửa bay **lên** nên hướng vận tốc là $180^\circ-89.80^\circ=90.20^\circ$.

**Chiếu lên hướng r** (60°) và hướng $\theta$ (150°). Góc giữa $\vec v$ và hướng r là $90.20^\circ-60^\circ=30.20^\circ$:

$$v_r=800\cos30.20^\circ=691\text{ m/s}$$

$$v_\theta=800\sin30.20^\circ=402\text{ m/s}$$

**Lưu ý:** sách ghi tên lửa bay "lên và sang phải". Ở chỗ này đường dốc xuống về bên phải, nên bay lên thì phải đi sang trái một chút. Nếu lấy chiều sang phải thì cả hai đáp số đổi dấu. Dung nên ghi rõ chiều mình chọn.`),
  B('12-161', 'cg', 80, 'Vận tốc, gia tốc trong tọa độ cực', 10, T`Chất điểm đi theo $r=(2\cos t)$ ft và $\theta=(t/2)$ rad. Vẽ đường đi $r=f(\theta)$, tìm các thành phần của vận tốc và gia tốc theo hướng r và hướng $\theta$.`,
  T`**Đường đi:** $t=2\theta$ nên $r=2\cos2\theta$ (ft), như hình.

**Đạo hàm theo t**

$$\dot r=-2\sin t,\quad \ddot r=-2\cos t,\quad \dot\theta=\tfrac12,\quad \ddot\theta=0$$

**Vận tốc** (ft/s)

$$v_r=\dot r=-2\sin t$$

$$v_\theta=r\dot\theta=\cos t$$

**Gia tốc** (ft/s²)

$$a_r=\ddot r-r\dot\theta^2=-2\cos t-2\cos t\cdot\tfrac14=-\tfrac52\cos t$$

$$a_\theta=r\ddot\theta+2\dot r\dot\theta=0+2(-2\sin t)\tfrac12=-2\sin t$$`),

  /* ===== Ròng rọc ===== */
  B('12-208', 'rr', 99, 'Hai động cơ kéo hai khối', 12, T`Động cơ C cuốn cáp với vận tốc không đổi $v_C=4$ m/s. Động cơ D cuốn cáp với gia tốc không đổi $a_D=8$ m/s², lúc đầu $v_D=0$. Tìm (a) thời gian để khối A lên 3 m, (b) vận tốc của A so với B lúc đó.`,
  T`**Khối A.** Mốc là trần. Cáp có hai nhánh đỡ ròng rọc A và một nhánh xuống D:

$$2s_A+s_D=l\Rightarrow2v_A+v_D=0,\quad 2a_A+a_D=0$$

$$a_A=-\frac82=-4\text{ m/s}^2$$

Dấu âm là đi lên. Bắt đầu từ nghỉ, lên 3 m:

$$3=\tfrac12\cdot4t^2\Rightarrow t=1.22\text{ s}$$

$$v_A=4\cdot1.225=4.90\text{ m/s, đi lên}$$

**Khối B.** Cáp cũng có hai nhánh đỡ:

$$2v_B+v_C=0\Rightarrow v_B=\frac42=2\text{ m/s, đi lên}$$

**Vận tốc tương đối**

$$v_{A/B}=v_A-v_B=4.90-2=2.90\text{ m/s, đi lên}$$`),
  B('12-210', 'rr', 100, 'Con trượt trên cột đứng', 14, T`Dây dài 16 ft gắn ở C, vòng qua con trượt A rồi qua ròng rọc D. C và D cách cột 3 ft mỗi bên. Khi $s_B=6$ ft, đầu B bị kéo xuống với 4 ft/s và gia tốc 3 ft/s². Tìm vận tốc và gia tốc của con trượt.`,
  T`**Chiều dài dây**

$$2\sqrt{s_A^2+3^2}+s_B=16$$

$$s_B=6\Rightarrow\sqrt{s_A^2+9}=5\Rightarrow s_A=4\text{ ft}$$

**Đạo hàm lần một**

$$\frac{2s_Av_A}{\sqrt{s_A^2+9}}+v_B=0$$

$$\frac{2\cdot4v_A}{5}+4=0\Rightarrow v_A=-2.5\text{ ft/s}$$

**Đạo hàm lần hai**

$$\frac{2(v_A^2+s_Aa_A)}{\sqrt{s_A^2+9}}-\frac{2s_A^2v_A^2}{(s_A^2+9)^{3/2}}+a_B=0$$

$$\frac{2(6.25+4a_A)}{5}-\frac{2\cdot16\cdot6.25}{125}+3=0\Rightarrow a_A=-2.44\text{ ft/s}^2$$

$s_A$ đo xuống nên dấu âm là đi lên: $v_A=2.5$ ft/s và $a_A=2.44$ ft/s², đều hướng lên.`),

  /* ===== Lực và gia tốc ===== */
  B('13-6', 'lg', 129, 'Khối chịu lực tăng theo thời gian', 10, T`Khối 10 lb đang chạy 4 ft/s thì chịu lực $F=(8t^2)$ lb cùng chiều. Hệ số ma sát trượt là 0.2. Tìm vận tốc lúc $t=2$ s.`,
  T`$m=\dfrac{10}{32.2}$ slug.

**Phương đứng**, không có gia tốc: $N=10$ lb, $F_f=0.2\cdot10=2$ lb.

**Phương ngang**

$$\sum F_x=ma_x:\quad 8t^2-2=\frac{10}{32.2}a\Rightarrow a=3.22(8t^2-2)$$

**Gia tốc theo t** nên dùng $dv=a\,dt$:

$$v=4+\int_0^23.22(8t^2-2)\,dt=4+3.22\left(\tfrac83\cdot2^3-2\cdot2\right)=59.8\text{ ft/s}$$`),
  B('13-7', 'lg', 129, 'Vận tốc sau khi đi 30 ft', 12, T`Vẫn khối 10 lb của bài 13–6, lúc đầu chạy 4 ft/s, lực $F=(8t^2)$ lb, hệ số ma sát 0.2. Tìm vận tốc khi khối đi được $s=30$ ft.`,
  T`**Lực và gia tốc**, như bài 13–6:

$$\sum F_x=ma_x:\quad 8t^2-2=\frac{10}{32.2}a\Rightarrow a=3.22(8t^2-2)$$

**Tích phân hai lần**

$$v=4+3.22\left(\tfrac83t^3-2t\right)$$

$$s=4t+3.22\left(\tfrac23t^4-t^2\right)$$

**Tìm t khi s = 30 ft**, giải bằng máy: $t=2.009$ s.

$$v=4+3.22\left(\tfrac83\cdot2.009^3-2\cdot2.009\right)=60.7\text{ ft/s}$$`, { h: '13-6' }),
  B('13-37', 'lg', 135, 'Khối A trượt trên tấm B', 20, T`Khối A 10 kg nằm trên tấm B 50 kg, dốc 30°, nối với nhau bằng dây qua ròng rọc ở đỉnh dốc. Ma sát giữa A và B là 0.2, giữa B và mặt dốc là 0.1. Thả từ nghỉ. Tìm thời gian để A trượt 0.5 m trên tấm.`,
  T`B nặng hơn nên B trượt xuống, kéo A đi lên cùng gia tốc $a$. Trục x dọc dốc, trục y vuông góc với dốc.

**Khối A**, chiều dương đi lên:

$$\sum F_y=0:\quad N_A=98.1\cos30^\circ=84.96\text{ N}$$

$$\sum F_x=ma_x:\quad T-0.2\cdot84.96-98.1\sin30^\circ=10a$$

**Tấm B**, chiều dương đi xuống. A đè lên B nên:

$$\sum F_y=0:\quad N_B=84.96+490.5\cos30^\circ=509.7\text{ N}$$

$$\sum F_x=ma_x:\quad 490.5\sin30^\circ-T-0.2\cdot84.96-0.1\cdot509.7=50a$$

**Cộng hai phương trình** để mất $T$:

$$245.25-49.05-2\cdot16.99-50.97=60a\Rightarrow a=1.854\text{ m/s}^2$$

**Chuyển động tương đối.** A đi lên, B đi xuống nên A chạy so với B nhanh gấp đôi:

$$a_{A/B}=2\cdot1.854=3.708\text{ m/s}^2$$

$$0.5=\tfrac12\cdot3.708t^2\Rightarrow t=0.519\text{ s}$$`),
  B('13-53', 'lg', 146, 'Khối chạy vòng trên bàn, tìm bán kính', 10, T`Khối B 2 kg trên bàn nhẵn nối với trụ A 15 kg bằng dây luồn qua lỗ giữa bàn. B chạy vòng tròn với $v=10$ m/s, A đứng yên. Tìm bán kính $r$.`,
  T`**Trụ A** đứng yên:

$$\sum F_y=0:\quad T=15\cdot9.81=147.15\text{ N}$$

**Khối B** có gia tốc hướng vào tâm:

$$\sum F_n=ma_n:\quad 147.15=2\cdot\frac{10^2}{r}\Rightarrow r=1.36\text{ m}$$`),
  B('13-54', 'lg', 146, 'Khối chạy vòng trên bàn, tìm tốc độ', 8, T`Vẫn hình của bài 13–53. B chạy vòng tròn bán kính $r=1.5$ m, A đứng yên. Tìm tốc độ của B.`,
  T`**Trụ A** đứng yên: $T=15\cdot9.81=147.15$ N.

**Khối B** có gia tốc hướng vào tâm:

$$\sum F_n=ma_n:\quad 147.15=2\cdot\frac{v^2}{1.5}\Rightarrow v=10.5\text{ m/s}$$`, { h: '13-53' }),

  /* ===== Công và năng lượng ===== */
  B('14-1', 'cn', 195, 'Kéo thùng bằng dây xích nghiêng', 10, T`Thùng 20 kg bị kéo bằng lực $F=100$ N nghiêng 30°. Ở $s=15$ m thùng chạy sang phải với 8 m/s. Hệ số ma sát trượt là 0.25. Tìm tốc độ ở $s=25$ m.`,
  T`**Tìm N từ phương đứng.** Lực kéo nâng bớt thùng nên $N$ nhỏ hơn trọng lượng:

$$\sum F_y=0:\quad N+100\sin30^\circ-196.2=0\Rightarrow N=146.2\text{ N}$$

$$F_f=0.25\cdot146.2=36.55\text{ N}$$

**Công và năng lượng**, quãng đường 10 m:

$$T_1+\sum U_{1-2}=T_2$$

$$\tfrac12\cdot20\cdot8^2+(100\cos30^\circ-36.55)\cdot10=\tfrac12\cdot20v^2$$

$$640+500.5=10v^2\Rightarrow v=10.7\text{ m/s}$$`),
  B('14-10', 'cn', 197, 'Lực đổi theo vị trí', 14, T`Khối 20 kg chịu lực ngang $F=50s^{1/2}$ N, $s$ tính bằng m. Lúc $s=0$ khối chạy 6 m/s sang phải. Hệ số ma sát trượt là 0.3. Khối trượt bao xa thì đạt 15 m/s?`,
  T`**Phương đứng:** $N=20\cdot9.81=196.2$ N, $F_f=0.3\cdot196.2=58.86$ N.

**Lực đổi theo s nên công là tích phân:**

$$U_F=\int_0^s50s^{1/2}\,ds=\tfrac{100}{3}s^{3/2}$$

**Công và năng lượng**

$$\tfrac12\cdot20\cdot6^2+\tfrac{100}{3}s^{3/2}-58.86s=\tfrac12\cdot20\cdot15^2$$

$$33.33s^{3/2}-58.86s-1890=0$$

Giải bằng máy: $s=20.5$ m.`),
  B('14-47', 'cn', 209, 'Công suất thang cuốn', 10, T`Bậc thang cuốn chạy với 0.6 m/s, mỗi bậc cao 125 mm, rộng 250 mm. Mỗi bậc chở trung bình 150 kg, có 32 bậc. Tìm công suất động cơ.`,
  T`**Góc nghiêng của thang**

$$\tan\theta=\frac{125}{250}\Rightarrow\theta=26.57^\circ$$

**Vận tốc đi lên**

$$v_y=0.6\sin26.57^\circ=0.2683\text{ m/s}$$

**Công suất** bằng lực nhân vận tốc cùng hướng:

$$P=32\cdot150\cdot9.81\cdot0.2683=12.6\cdot10^3\text{ W}=12.6\text{ kW}$$`),
  B('14-48', 'cn', 209, 'Chạy lên cầu thang và bóng đèn', 8, T`Người nặng 150 lb chạy lên cầu thang cao 15 ft trong 4 s. Tìm công suất. Bóng đèn 100 W phải sáng bao lâu để tốn cùng năng lượng?`,
  T`**Công suất**

$$P=\frac{Wh}{t}=\frac{150\cdot15}{4}=562.5\text{ ft}\cdot\text{lb/s}$$

$$P=\frac{562.5}{550}=1.02\text{ hp}$$

**Đổi ra hệ SI**, 1 ft·lb = 1.356 J:

$$P=562.5\cdot1.356=763\text{ W}$$

**Bóng đèn** tốn cùng năng lượng:

$$t=\frac{763\cdot4}{100}=30.5\text{ s}$$`),

  /* ===== Xung lượng ===== */
  B('15-12', 'xl', 249, 'Xe van tăng tốc', 8, T`Lực kéo ở bánh xe van 2.5 Mg là $F_D=(600t^2)$ N. Lúc $t=0$ xe chạy 20 km/h. Tìm vận tốc lúc $t=5$ s.`,
  T`$m=2.5$ Mg $=2500$ kg, $v_1=\dfrac{20}{3.6}=5.556$ m/s.

**Xung lượng và động lượng** theo phương ngang:

$$mv_1+\int_0^5F_D\,dt=mv_2$$

$$2500\cdot5.556+\int_0^5600t^2\,dt=2500v_2$$

$$13889+200\cdot5^3=2500v_2\Rightarrow v_2=15.6\text{ m/s}=56.0\text{ km/h}$$`),
  B('15-15', 'xl', 249, 'Động cơ nâng thùng 100 kg', 14, T`Động cơ M kéo cáp với lực $F=(10t^2+300)$ N. Thùng 100 kg lúc đầu nằm yên trên sàn. Bỏ qua khối lượng cáp và ròng rọc. Tìm vận tốc thùng lúc $t=4$ s. Gợi ý: tìm lúc thùng bắt đầu rời sàn trước.`,
  T`Cáp nối vào thùng ở **ba nhánh**, mỗi nhánh kéo lên $F$.

**Lúc rời sàn**, ba nhánh vừa đủ nâng trọng lượng:

$$3(10t^2+300)=100\cdot9.81\Rightarrow t=1.643\text{ s}$$

Trước lúc đó sàn vẫn đỡ thùng, thùng chưa chuyển động.

**Xung lượng và động lượng** từ 1.643 s đến 4 s:

$$0+\int_{1.643}^43(10t^2+300)\,dt-981(4-1.643)=100v$$

$$2716.8-2312.1=100v\Rightarrow v=4.05\text{ m/s}$$`),
  B('15-35', 'xl', 262, 'Xe buýt đâm vào xe con', 8, T`Xe buýt B 5 Mg chạy sang phải 20 m/s, xe con A 2 Mg chạy sang phải 15 m/s. Hai xe đâm nhau rồi dính vào nhau. Tìm vận tốc chung ngay sau va chạm.`,
  T`Không có lực ngang từ bên ngoài đáng kể nên động lượng được **bảo toàn**:

$$m_Bv_B+m_Av_A=(m_A+m_B)v$$

$$5000\cdot20+2000\cdot15=7000v$$

$$v=18.6\text{ m/s, sang phải}$$`),

  /* ===== Vật rắn phẳng ===== */
  B('16-9', 'vp', 332, 'Puli tăng tốc theo góc', 14, T`Lúc $\omega_A=5$ rad/s, puli A có gia tốc góc $\alpha_A=(0.8\theta)$ rad/s². Tìm gia tốc điểm B trên puli C khi A quay được 3 vòng. Dây quấn vào phần trong (40 mm) của puli C, hai phần gắn liền nhau.`,
  T`$\theta=3\cdot2\pi=18.85$ rad.

**Puli A.** Gia tốc theo $\theta$ nên dùng $\alpha\,d\theta=\omega\,d\omega$:

$$\int_5^{\omega_A}\omega\,d\omega=\int_0^{18.85}0.8\theta\,d\theta\Rightarrow\omega_A=17.58\text{ rad/s}$$

$$\alpha_A=0.8\cdot18.85=15.08\text{ rad/s}^2$$

**Dây không trượt** nên $\omega_Ar_A=\omega_Cr_C$:

$$\omega_C=17.58\cdot\frac{50}{40}=21.98\text{ rad/s},\quad\alpha_C=15.08\cdot\frac{50}{40}=18.85\text{ rad/s}^2$$

**Điểm B** cách tâm 0.06 m:

$$a_n=\omega_C^2r=21.98^2\cdot0.06=28.99\text{ m/s}^2,\quad a_t=\alpha_Cr=1.131\text{ m/s}^2$$

$$a_B=\sqrt{28.99^2+1.131^2}=29.0\text{ m/s}^2$$`),
  B('16-10', 'vp', 332, 'Puli có gia tốc góc không đổi', 12, T`Vẫn hình của bài 16–9. Lúc $\omega_A=5$ rad/s, puli A có gia tốc góc không đổi $\alpha_A=6$ rad/s². Tìm gia tốc điểm B khi A quay được 2 vòng.`,
  T`$\theta=2\cdot2\pi=12.57$ rad.

**Puli A**, gia tốc góc không đổi:

$$\omega_A^2=\omega_0^2+2\alpha\theta=5^2+2\cdot6\cdot12.57\Rightarrow\omega_A=13.26\text{ rad/s}$$

**Dây không trượt**

$$\omega_C=13.26\cdot\frac{50}{40}=16.57\text{ rad/s},\quad\alpha_C=6\cdot\frac{50}{40}=7.5\text{ rad/s}^2$$

**Điểm B** cách tâm 0.06 m:

$$a_n=16.57^2\cdot0.06=16.48,\quad a_t=7.5\cdot0.06=0.45$$

$$a_B=\sqrt{16.48^2+0.45^2}=16.5\text{ m/s}^2$$`, { h: '16-9' }),
  B('16-17', 'vp', 333, 'Hai bánh răng, gia tốc theo góc', 10, T`Bánh răng A (bán kính 100 mm) có $\alpha_A=(2+0.006\theta^2)$ rad/s², lúc đầu quay 15 rad/s. Tìm vận tốc góc của bánh răng B (175 mm) sau khi A quay 10 vòng.`,
  T`$\theta=10\cdot2\pi=62.83$ rad.

$$\int_{15}^{\omega_A}\omega\,d\omega=\int_0^{62.83}(2+0.006\theta^2)\,d\theta$$

$$\frac{\omega_A^2-225}{2}=2\cdot62.83+0.002\cdot62.83^3=621.8$$

$$\omega_A=38.32\text{ rad/s}$$

**Chỗ ăn khớp hai bánh có cùng vận tốc:** $\omega_Ar_A=\omega_Br_B$

$$\omega_B=38.32\cdot\frac{100}{175}=21.9\text{ rad/s}$$

A quay cùng chiều kim đồng hồ nên B quay ngược chiều kim đồng hồ.`),
  B('16-18', 'vp', 333, 'Hai bánh răng, gia tốc theo thời gian', 8, T`Vẫn hình của bài 16–17, nhưng $\alpha_A=(2t^3)$ rad/s². Lúc đầu A quay 15 rad/s. Tìm vận tốc góc của B lúc $t=3$ s.`,
  T`Gia tốc theo $t$ nên dùng $d\omega=\alpha\,dt$:

$$\omega_A=15+\int_0^32t^3\,dt=15+\tfrac12\cdot3^4=55.5\text{ rad/s}$$

**Chỗ ăn khớp hai bánh có cùng vận tốc:**

$$\omega_B=55.5\cdot\frac{100}{175}=31.7\text{ rad/s}$$

A quay cùng chiều kim đồng hồ nên B quay ngược chiều kim đồng hồ.`, { h: '16-17' }),
  B('16-49', 'vp', 344, 'Con trượt trong rãnh đứng', 16, T`Thanh AB dài $L$ quay đều quanh A với vận tốc góc $\omega$. Thanh BC cũng dài $L$, đầu C trượt trong rãnh đứng cách A một đoạn $L$. Tìm vận tốc và gia tốc của C lúc $\theta=60^\circ$.`,
  T`Gọi $\varphi$ là góc giữa BC và phương ngang.

**Phương ngang** không đổi:

$$L\cos\theta+L\cos\varphi=L\Rightarrow\cos\varphi=1-\cos\theta$$

Lúc $\theta=60^\circ$ thì $\varphi=60^\circ$.

**Đạo hàm phương ngang**

$$\sin\theta\,\dot\theta+\sin\varphi\,\dot\varphi=0\Rightarrow\dot\varphi=-\omega$$

$$\cos\theta\,\dot\theta^2+\cos\varphi\,\dot\varphi^2+\sin\varphi\,\ddot\varphi=0\Rightarrow\ddot\varphi=-\frac{\omega^2}{\sin60^\circ}=-1.155\omega^2$$

**Phương đứng** của C, chiều dương hướng lên:

$$y_C=L\sin\theta-L\sin\varphi$$

$$v_C=L\cos\theta\,\dot\theta-L\cos\varphi\,\dot\varphi=0.5L\omega+0.5L\omega=L\omega$$

$$a_C=-L\sin\theta\,\dot\theta^2+L\sin\varphi\,\dot\varphi^2-L\cos\varphi\,\ddot\varphi=0.577L\omega^2$$

Cả vận tốc và gia tốc đều hướng lên.`),
  B('16-52', 'vp', 344, 'Tay quay con trượt', 18, T`Tay quay AB dài $b$ quay đều với vận tốc góc $\omega$. Thanh truyền CB dài $l$. Tìm vận tốc và gia tốc của con trượt C theo $\theta$. Gợi ý: dùng $x$ cho C, $\varphi$ cho CB, $x=0$ khi $\varphi=0$.`,
  T`**Vị trí.** Khi $\varphi=0$ thì C ở xa A nhất, cách A đoạn $l+b$:

$$x=l+b-(l\cos\varphi+b\cos\theta)$$

**Liên hệ giữa hai góc**, vì B có cùng độ cao tính từ C và từ A:

$$l\sin\varphi=b\sin\theta\Rightarrow\sin\varphi=\frac bl\sin\theta$$

$$\cos\varphi=\sqrt{1-\left(\tfrac bl\right)^2\sin^2\theta}$$

**Đạo hàm liên hệ góc:** $l\cos\varphi\,\dot\varphi=b\cos\theta\,\omega$

**Vận tốc**

$$v_C=l\sin\varphi\,\dot\varphi+b\sin\theta\,\omega$$

$$v_C=b\omega\sin\theta\left[1+\frac{\frac bl\cos\theta}{\sqrt{1-\left(\frac bl\right)^2\sin^2\theta}}\right]$$

**Gia tốc**, đạo hàm thêm lần nữa, đặt $D=1-\left(\tfrac bl\right)^2\sin^2\theta$:

$$a_C=b\omega^2\left[\cos\theta+\frac{\frac bl\cos2\theta\,D+\left(\frac bl\right)^3\sin^2\theta\cos^2\theta}{D^{3/2}}\right]$$

App đã thử bằng số với $b=0.1$, $l=0.3$, $\omega=5$ và $\theta=1.1$ rad: khớp với đạo hàm tính bằng máy.`),
  B('16-74', 'vp', 358, 'Bộ bánh răng hành tinh', 14, T`Bánh răng A (200 mm) ăn khớp với bánh răng B (300 mm). Phần trong C (100 mm) gắn liền với B và ăn khớp với vành răng R (600 mm) đứng yên. Thanh DE quay quanh E với $\omega_{DE}=18$ rad/s, ngược chiều kim đồng hồ. Tìm vận tốc góc của B và A.`,
  T`$DE=600-100=500$ mm.

**Tâm D**

$$v_D=\omega_{DE}\cdot DE=18\cdot0.5=9\text{ m/s, hướng lên}$$

**Bánh B và C.** Chỗ C chạm vành R đứng yên nên đó là **tâm quay tức thời** (IC), cách D 0.1 m về bên phải:

$$\omega_B=\frac{v_D}{r_C}=\frac{9}{0.1}=90\text{ rad/s, cùng chiều kim đồng hồ}$$

**Chỗ B chạm A**, cách IC $0.1+0.3=0.4$ m:

$$v=90\cdot0.4=36\text{ m/s, hướng lên}$$

**Bánh A** quay quanh E:

$$\omega_A=\frac{36}{0.2}=180\text{ rad/s, ngược chiều kim đồng hồ}$$`),
  B('16-78', 'vp', 359, 'Bánh răng D giữa vành và thanh', 12, T`Vành răng A bán kính 300 mm quay cùng chiều kim đồng hồ 30 rad/s. Thanh BC dài 250 mm quay cùng chiều kim đồng hồ 15 rad/s. Tìm vận tốc góc của bánh răng D.`,
  T`Bán kính bánh D: $300-250=50$ mm. Xét lúc thanh BC thẳng đứng như hình.

**Tâm C của bánh D**, thuộc thanh BC:

$$v_C=15\cdot0.25=3.75\text{ m/s, sang phải}$$

**Chỗ D chạm vành A**, thuộc vành A:

$$v_P=30\cdot0.3=9\text{ m/s, sang phải}$$

**Vận tốc tương đối** của P so với C, chiều dương sang phải, P ở trên C 0.05 m:

$$v_P=v_C+\omega_D\cdot0.05$$

$$9=3.75+0.05\omega_D\Rightarrow\omega_D=105\text{ rad/s, cùng chiều kim đồng hồ}$$`),
  B('16-91', 'vp', 371, 'Đĩa vừa lăn vừa trượt', 14, T`Đĩa bán kính 0.8 ft bị trượt. Điểm A ở đáy có vận tốc 5 ft/s sang phải, điểm B ở đỉnh có 10 ft/s sang trái. Tìm vận tốc của tâm C và của điểm E ở mép trái.`,
  T`**Tìm tâm quay tức thời IC.** Hai vận tốc ngược chiều nên IC nằm giữa A và B. Gọi $x$ là khoảng cách từ IC tới A:

$$\frac{5}{x}=\frac{10}{1.6-x}\Rightarrow x=0.5333\text{ ft}$$

$$\omega=\frac{5}{0.5333}=9.375\text{ rad/s, ngược chiều kim đồng hồ}$$

**Tâm C** cách IC $0.8-0.5333=0.2667$ ft:

$$v_C=9.375\cdot0.2667=2.50\text{ ft/s, sang trái}$$

**Điểm E**

$$r_{E/IC}=\sqrt{0.8^2+0.2667^2}=0.8433\text{ ft}$$

$$v_E=9.375\cdot0.8433=7.91\text{ ft/s}$$

Vận tốc vuông góc với đoạn nối từ IC tới E, hướng xuống và hơi sang trái, lệch so với phương đứng:

$$\theta=\tan^{-1}\frac{0.2667}{0.8}=18.4^\circ$$`),

  /* ===== Mômen quán tính ===== */
  B('17-5', 'qt', 419, 'Bán kính quán tính của vật tròn xoay', 14, T`Vật tạo bởi đường $y^3=x$ quay quanh trục x, dài 8 in., bán kính đầu to 2 in. Trọng lượng riêng 380 lb/ft³. Tìm bán kính quán tính $k_x$.`,
  T`Cắt vật thành các đĩa mỏng, bán kính $y=x^{1/3}$, dày $dx$.

**Khối lượng**

$$dm=\rho\pi y^2dx\Rightarrow m=\rho\pi\int_0^8x^{2/3}dx=\rho\pi\cdot\tfrac35\cdot32=19.2\rho\pi$$

**Mômen quán tính** của mỗi đĩa là $dI_x=\tfrac12y^2dm$:

$$I_x=\tfrac12\rho\pi\int_0^8x^{4/3}dx=\tfrac12\rho\pi\cdot\tfrac37\cdot128=27.43\rho\pi$$

**Bán kính quán tính**

$$k_x=\sqrt{\frac{I_x}{m}}=\sqrt{\frac{27.43}{19.2}}=1.20\text{ in.}$$

$\rho$ bị triệt tiêu nên trọng lượng riêng 380 lb/ft³ không cần dùng.`),
  B('17-7', 'qt', 419, 'Mômen quán tính của hình nón cụt', 14, T`Hình nón cụt tạo bởi đường $y=\dfrac bax+b$ quay quanh trục x, từ $x=0$ tới $x=a$. Khối lượng riêng $\rho$ không đổi. Tìm $I_x$ theo khối lượng $m$.`,
  T`Cắt vật thành các đĩa mỏng, bán kính $y=\dfrac ba(x+a)$, dày $dx$. Đặt $u=x+a$, chạy từ $a$ tới $2a$.

**Khối lượng**

$$m=\rho\pi\int y^2dx=\rho\pi\frac{b^2}{a^2}\int_a^{2a}u^2du=\tfrac73\rho\pi ab^2$$

**Mômen quán tính**

$$I_x=\tfrac12\rho\pi\int y^4dx=\tfrac12\rho\pi\frac{b^4}{a^4}\int_a^{2a}u^4du=\tfrac{31}{10}\rho\pi ab^4$$

**Chia cho m** để mất $\rho$:

$$\frac{I_x}{m}=\frac{31}{10}\cdot\frac37b^2\Rightarrow I_x=\frac{93}{70}mb^2$$`),
  ]);
  STUDY.papers('BDDLH', [
    { id: 'l1', name: 'Bộ luyện số 1', min: 60, own: 1, about: 'App ghép từ bài thầy giao. Chưa biết cấu trúc đề thật, điểm chia đều.', qs: [['b3-14', 2.5], ['b12-73', 2.5], ['b13-37', 2.5], ['b16-91', 2.5]] },
    { id: 'l2', name: 'Bộ luyện số 2', min: 60, own: 1, about: 'App ghép từ bài thầy giao. Chưa biết cấu trúc đề thật, điểm chia đều.', qs: [['b5-33', 2.5], ['b12-145', 2.5], ['b14-1', 2.5], ['b16-74', 2.5]] },
    { id: 'l3', name: 'Bộ luyện số 3', min: 70, own: 1, about: 'App ghép từ bài thầy giao. Chưa biết cấu trúc đề thật, điểm chia đều.', qs: [['b5-71', 2.5], ['b12-210', 2.5], ['b15-15', 2.5], ['b16-49', 2.5]] },
  ]);
}
