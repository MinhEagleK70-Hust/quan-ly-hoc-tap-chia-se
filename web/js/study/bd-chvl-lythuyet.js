/* Cơ học vật liệu (BDCHVL): 8 bài học theo 8 file chapter và công thức phải nhớ, giao diện ở js/lesson.js. Soạn từ slide của thầy Phạm Hữu Tuyên.
   r là chỗ xem lại trong slide [[mã tệp, từ trang, đến trang]]. "Ví dụ slide" lấy đề từ slide, lời giải do app soạn. "Ví dụ tự soạn" là cả đề lẫn lời giải do app soạn.
   Viết số bằng dấu chấm (2.85), hàm r tự đổi thành dấu phẩy khi hiện. Hình nằm trong bd-chvl-hinh.js. */
{
  const r = STUDY.dam.r;

  STUDY.lessons('BDCHVL', {
    /* Chapter 1 */
    keo: { hook: 'Ứng suất là lực chia cho diện tích. Muốn có lực thì phải tính phản lực trước, nên chương này mở đầu bằng phản lực.', p: [
      { h: 'Giữa kỳ câu 1 · Tách khung ở đâu?', drill: ['gk-1'], m: r`Lấy mô men quanh A cho cả khung để tìm lực căng dây. Sau đó tách thanh ngang, lấy mô men quanh C để tìm lực trong thanh chống. Chốt A chịu cả lực ngang lẫn lực đứng. Lấy hợp lực trước khi chia cho hai mặt cắt.` },
      { h: 'Đọc đề tiếng Anh', m: r`| Trong đề | Nghĩa |
|---|---|
| simply supported beam | dầm tựa trên hai gối |
| cantilever beam, fixed at A | dầm ngàm ở A, đầu kia tự do |
| overhanging beam | dầm có đầu thừa ra ngoài gối |
| pin / roller | gối cố định / gối di động |
| uniformly distributed load | tải phân bố đều, tính bằng kN/m |
| couple, moment | ngẫu lực, tính bằng kN·m |
| clockwise / counterclockwise | thuận / ngược chiều kim đồng hồ |
| reaction, contact force | phản lực, lực tiếp xúc ở gối |
| cross section | mặt cắt ngang |
| allowable (working) stress | ứng suất cho phép |
| deflection, displacement / slope | độ võng / góc xoay |` },
      { h: 'Gối nào cho phản lực gì', f: 'cvLienKet', r: [['c1', 3, 3]], m: r`Gối **cản** chuyển động nào thì sinh ra phản lực ứng với chuyển động đó.

- **Gối di động**: chỉ cản lên xuống, có 1 lực đứng.
- **Gối cố định**: cản lên xuống và cản ngang, có 2 lực.
- **Ngàm**: cản cả xoay, có 2 lực và 1 mô men.

Trong bài dầm, tải đều thẳng đứng nên lực ngang luôn bằng 0. Chỉ còn lực đứng và mô men ở ngàm.` },
      { h: 'Thay tải phân bố bằng một lực', f: 'cvThay', m: r`Lực thay thế bằng **diện tích** của hình tải, đặt ở **trọng tâm** hình đó.

- Tải đều $q$ trên đoạn dài $L$: lực $qL$, đặt ở giữa đoạn.
- Tải tam giác: lực $\dfrac{qL}{2}$, đặt cách đầu nhọn $\dfrac{2L}{3}$.

Chỉ thay như vậy khi tính **phản lực**. Khi viết V và M thì chỉ lấy phần tải nằm bên trái mặt cắt.` },
      { h: 'Các bước tính phản lực', r: [['c1', 4, 5]], m: r`1. Vẽ lại dầm, bỏ gối, thay bằng phản lực. Chưa biết chiều thì cứ vẽ hướng lên.
2. Lấy mô men quanh **một gối** để lực ở gối đó biến mất. Còn lại một ẩn.
3. Dùng $\sum F_y=0$ để tìm lực còn lại.
4. **Thử lại** bằng mô men quanh gối kia.

Ra số âm nghĩa là chiều thật ngược với chiều đã vẽ.

Ngẫu lực thì đưa thẳng vào phương trình mô men, **không nhân với khoảng cách**, đặt ở đâu cũng vậy.` },
      { h: 'Ví dụ tự soạn', f: 'cvPl2D', m: r`Dầm dài 6 m, gối ở A và ở B (cách A 4 m), tải đều 10 kN/m trên cả dầm, lực 12 kN ở đầu C.

Tải đều cho lực $10\cdot6=60$ kN ở giữa, cách A 3 m. Mô men quanh A:

$$R_B\cdot4=60\cdot3+12\cdot6=252\Rightarrow R_B=63\text{ kN}$$

$$R_A=60+12-63=9\text{ kN}$$

Thử lại quanh B: $9\cdot4+12\cdot2=60$ và $60\cdot1=60$. Khớp.` },
      { h: 'Kéo và nén', f: 'cvThanh', r: [['c1', 10, 11], ['c1', 14, 14]], m: r`$$\sigma=\frac{N}{A}$$

$N$ là lực dọc bên trong thanh. Cắt thanh, giữ một phía, tổng các lực ở phía đó chính là $N$. Kéo là dương, nén là âm.

Với thanh trong hình: đoạn AB có $N=40$ kN, đoạn BC có $N=40-70=-30$ kN, đoạn CD có $N=20$ kN. Mỗi đoạn chia cho diện tích của nó.` },
      { h: 'Cắt và ép dập', r: [['c1', 15, 16]], m: r`- **Cắt** ở bu lông, đinh tán: $\tau=\dfrac{V}{A}$, với $A=\dfrac{\pi d^2}{4}$ là tiết diện đinh. Đinh bị cắt ở hai mặt thì chia đôi lực.
- **Ép dập** (bearing): $\sigma_b=\dfrac{P}{td}$, với $t$ là bề dày tấm, $d$ là đường kính đinh.

Mối nối chịu được tải **nhỏ nhất** trong các cách hỏng.` },
      { h: 'Mặt cắt nghiêng', f: 'cvNghieng', r: [['c1', 12, 13]], m: r`$$\sigma=\frac PA\cos^2\theta\qquad\qquad\tau=\frac{P}{2A}\sin2\theta$$

$\sigma$ lớn nhất khi $\theta=0$. $\tau$ lớn nhất khi $\theta=45^\circ$, bằng nửa $\dfrac PA$.` },
    ] },

    /* Chapter 2 */
    hk: { hook: 'Mọi vật rắn đều co dãn như lò xo, chỉ là rất ít. Độ cứng của cái lò xo đó là E.', p: [
      { h: 'Giữa kỳ câu 2 · Khi nào xuất hiện ứng suất?', drill: ['gk-2'], m: r`Tính độ nở tự do của nhôm và thép riêng rẽ. Chỉ khi phần nhôm nở nhiều hơn thép vượt quá khe ban đầu thì hai bên mới ép vào nhau. Sau khi chạm, hai bu lông cùng chịu kéo nên mỗi chiếc chỉ chịu nửa lực nén của thanh nhôm.` },
      { h: 'Biến dạng và biểu đồ kéo', f: 'cvKeoDut', r: [['c2', 2, 8]], m: r`Biến dạng là độ dãn chia cho chiều dài ban đầu: $\varepsilon=\dfrac{\delta}{L}$, không có đơn vị.

Đoạn đầu biểu đồ thẳng, đó là **định luật Hooke**: $\sigma=E\varepsilon$. Với thép, $E\approx200$ GPa.

Hệ số an toàn bằng ứng suất giới hạn chia cho ứng suất cho phép.` },
      { h: 'Độ dãn của thanh', r: [['c2', 8, 10]], m: r`$$\delta=\frac{NL}{EA}$$

Thanh nhiều đoạn thì tính từng đoạn (nhớ dấu của $N$) rồi cộng: $\delta=\sum\dfrac{N_iL_i}{E_iA_i}$.` },
      { h: 'Co ngang và biến dạng cắt', r: [['c2', 11, 13]], m: r`Kéo dài thì mảnh lại: $\varepsilon_{ngang}=-\nu\,\varepsilon_{\text{dọc}}$, với $\nu$ là hệ số Poisson.

Khi có ứng suất theo cả ba phương:

$$\varepsilon_x=\frac1E\left[\sigma_x-\nu(\sigma_y+\sigma_z)\right]$$

Cắt: $\tau=G\gamma$, với $G=\dfrac{E}{2(1+\nu)}$.` },
      { h: 'Siêu tĩnh và nhiệt độ', r: [['c2', 14, 18]], m: r`Cách nghĩ giống hệt dầm siêu tĩnh: một phương trình **cân bằng**, một phương trình **biến dạng**.

Nhiệt độ đổi $\Delta T$ thì thanh tự do dài thêm $\delta_T=\alpha\,\Delta T\,L$. Bị giữ chặt thì sinh ra ứng suất $\sigma=E\alpha\,\Delta T$.

**Ví dụ slide (trang 17):** thanh thép dài 2.5 m giữa hai tường, lạnh đi 40 °C, $\alpha=11.7\cdot10^{-6}$/°C, $E=200$ GPa. Tường đứng yên thì $\sigma=200000\cdot11.7\cdot10^{-6}\cdot40=93.6$ MPa, kéo.` },
    ] },

    /* Chapter 3 */
    xo: { hook: 'Vặn khăn: càng xa tâm càng bị kéo lệch nhiều. Trục máy cũng vậy.', p: [
      { h: 'Giữa kỳ câu 3 · Hai điều kiện chọn trục', drill: ['gk-3'], m: r`Ở ý a, đổi vòng mỗi phút sang vòng mỗi giây, rồi tìm đoạn truyền công suất lớn nhất để kiểm tra bền. Ở ý b, cộng góc xoắn có dấu từ A đến từng bánh răng. Hiệu giữa giá trị lớn nhất và nhỏ nhất cho cặp xoắn nhiều nhất, có thể khác cặp A và D.` },
      { h: 'Ứng suất xoắn', f: 'cvXoan', r: [['c3', 2, 3]], m: r`$$\tau=\frac{T\rho}{J}$$

$T$ là mô men xoắn, $\rho$ là khoảng cách tới tâm, $J$ là mô men quán tính cực.

- Trục đặc: $J=\dfrac{\pi d^4}{32}$, $\tau_{max}=\dfrac{16T}{\pi d^3}$
- Trục rỗng: $J=\dfrac{\pi(D^4-d^4)}{32}$, $\tau_{max}=\dfrac{16TD}{\pi(D^4-d^4)}$` },
      { h: 'Góc xoắn', r: [['c3', 2, 2]], m: r`$$\theta=\frac{TL}{GJ}$$

Ra radian. Đổi sang độ thì nhân $\dfrac{180}{\pi}$. Trục nhiều đoạn thì cộng từng đoạn, giống độ dãn của thanh.` },
      { h: 'Trục truyền công suất', r: [['c3', 4, 4]], m: r`$$P=T\omega=2\pi fT$$

$f$ là số vòng mỗi **giây**. Đề cho vòng mỗi phút (rpm) thì chia 60 trước.` },
    ] },

    /* Chapter 4 */
    nl: { hook: 'Cắt dầm ra ở một chỗ, xem phần bên phải phải giữ phần bên trái bằng gì. Đó là V và M.', p: [
      { h: 'Biểu đồ V, M trong ba đề', drill: ['gk-4', 'gk-5', 'gk-6', 'de-11', 'de-21'], m: r`**Giữa kỳ, trang 2.** Câu 4 có đầu thừa, cần giữ đúng dấu phản lực. Câu 5 đổi độ dốc của tải tại đỉnh tam giác nên phải viết hai đoạn. Câu 6 có thanh nối tại B, hãy tách nhịp BC trước.

**Cuối kỳ, câu 1.** Kỳ 1 cần tìm nơi mô men lớn nhất để tính ứng suất. Kỳ 2 yêu cầu vẽ cả hai biểu đồ, chú ý bước nhảy của mô men tại ngẫu lực.` },
      { h: 'V và M là gì', f: 'cvCat', r: [['c4', 2, 2]], m: r`Cắt dầm ở vị trí $x$ rồi **giữ phần bên trái**. Để phần này đứng yên, ở mặt cắt phải có:

- **Lực cắt V** (shear force): cân bằng các lực đứng.
- **Mô men uốn M** (bending moment): giữ cho phần đó không quay.

Kéo thanh ở hình trên để thấy V và M đổi theo $x$.` },
      { h: 'Quy ước dấu', f: 'cvDau', r: [['c4', 2, 2]], m: r`Cách nhớ nhanh khi đi từ **trái sang phải**:

- V bằng tổng lực **lên** trừ tổng lực **xuống** nằm bên trái mặt cắt.
- M bằng tổng của (lực lên nhân khoảng cách) trừ (lực xuống nhân khoảng cách). Ngẫu lực **thuận** chiều kim đồng hồ thì **cộng**, ngược thì trừ.

M dương làm dầm võng như cái bát, mép dưới bị kéo.` },
      { h: 'Các bước viết biểu thức và vẽ', r: [['c4', 3, 3]], m: r`1. Tính phản lực.
2. **Chia đoạn** ở mỗi chỗ có lực, ngẫu lực, gối, hoặc chỗ tải phân bố bắt đầu và kết thúc.
3. Mỗi đoạn viết $V(x)$ và $M(x)$, với $x$ luôn đo từ đầu trái.
4. Tính giá trị ở hai đầu mỗi đoạn.
5. Chỗ nào $V=0$ trong lòng đoạn thì tính thêm M ở đó.
6. Vẽ V thẳng hàng dưới dầm, vẽ M thẳng hàng dưới V.` },
      { h: 'Vẽ nhanh bằng quy tắc', f: 'cvNl4D', m: r`| Trên dầm | Biểu đồ V | Biểu đồ M |
|---|---|---|
| Đoạn không có tải | nằm ngang | đường thẳng xiên |
| Tải đều hướng xuống | thẳng, đi xuống | cong, lưng cong hướng lên |
| Lực tập trung xuống P | nhảy xuống P | gãy góc |
| Phản lực lên R | nhảy lên R | gãy góc |
| Ngẫu lực thuận chiều kim đồng hồ | không đổi | nhảy lên |
| Chỗ V bằng 0 | cắt trục | đạt đỉnh hoặc đáy |

Hai công thức đứng sau bảng này: $\dfrac{dV}{dx}=-q$ và $\dfrac{dM}{dx}=V$. Vì vậy **M tăng thêm bao nhiêu thì bằng diện tích biểu đồ V** trên đoạn đó.` },
      { h: 'Tự thử', f: 'cvTai', m: r`Kéo P và q để xem chỗ M lớn nhất chạy đi đâu. Khi q nhỏ, M lớn nhất ở ngay dưới P. Khi q lớn, nó dời về phía giữa dầm, đúng chỗ $V=0$.` },
      { h: 'Tự kiểm tra trước khi đi tiếp', m: r`- Hết dầm, V và M phải **trở về 0** (trừ khi đầu phải là ngàm).
- Ở gối đầu dầm hoặc đầu tự do, M bằng 0, trừ khi có ngẫu lực đặt đúng chỗ đó.
- Chỗ có ngẫu lực, M nhảy đúng bằng ngẫu lực.
- Dầm có đầu thừa thường có M **âm** ở gối. Đừng bỏ sót khi tìm M lớn nhất, vì so sánh theo **trị số tuyệt đối**.` },
    ] },

    /* Chapter 5 */
    uon: { hook: 'Uốn cong một thước nhựa: một mép bị kéo dài, mép kia bị ép ngắn, ở giữa có một lớp không đổi. Chương này đi từ hình dạng mặt cắt tới ứng suất uốn, rồi ứng suất cắt.', p: [
      { h: 'Chọn mặt cắt theo lực cắt hay mô men?', drill: ['gk-7', 'de-11', 'de-21'], m: r`**Giữa kỳ câu 7** hỏi ứng suất cắt. Tìm nơi trị tuyệt đối của lực cắt lớn nhất dọc dầm, rồi tìm trục trung hòa trong tiết diện chữ T. Dùng bề dày bụng tại trục đó.

**Cuối kỳ câu 1** của cả hai đề hỏi ứng suất uốn nên phải tìm nơi trị tuyệt đối của mô men lớn nhất. Kỳ 2 còn yêu cầu kiểm tra cắt riêng.` },
      { h: 'Trọng tâm', f: 'cvTmcD', r: [['c5', 3, 4]], m: r`Chia mặt cắt thành các hình chữ nhật. Đo $y$ từ **mép dưới**.

$$\bar y=\frac{\sum A_i\,y_i}{\sum A_i}$$

Trong đó $y_i$ là độ cao tâm của từng hình. Mặt cắt đối xứng trên dưới thì trọng tâm nằm ngay giữa, khỏi tính.

**Ví dụ slide (ví dụ 5.1):** chữ T 100 × 150 × 30 mm. Cánh $A_1=100\cdot30=3000$, $y_1=135$. Bụng $A_2=30\cdot120=3600$, $y_2=60$.

$$\bar y=\frac{3000\cdot135+3600\cdot60}{6600}=94.09\text{ mm}$$` },
      { h: 'Mô men quán tính', f: 'cvSteiner', r: [['c5', 5, 8]], m: r`Hình chữ nhật rộng $b$, cao $h$, với trục ngang đi qua tâm của nó:

$$I=\frac{bh^3}{12}$$

Nhiều mảnh ghép lại thì **dời trục** từng mảnh về trục chung rồi cộng:

$$I=\sum\left(\frac{b_ih_i^3}{12}+A_i\,d_i^2\right)$$

$d_i$ là khoảng cách từ tâm mảnh $i$ tới trục chung. Với chữ T ở trên:

$$I=\frac{100\cdot30^3}{12}+3000\cdot40.91^2+\frac{30\cdot120^3}{12}+3600\cdot34.09^2=13.75\cdot10^6\text{ mm}^4$$` },
      { h: 'Chữ I và hộp: lấy to trừ nhỏ', f: 'cvImc', m: r`Mặt cắt đối xứng thì lấy hình chữ nhật bao ngoài **trừ** phần rỗng, không cần dời trục, vì các hình đều có chung tâm.

$$I=\frac{BH^3-(B-t_w)(H-2t_f)^3}{12}$$

Với hình trên: $I=\dfrac{100\cdot200^3-88\cdot160^3}{12}=36.63\cdot10^6$ mm⁴.

Mẹo này **không dùng được** cho chữ T.` },
      { h: 'Lỗi hay gặp', m: r`- Quên phần $A d^2$ khi ghép mảnh.
- Lấy $h$ là chiều ngang. Trong công thức, $h$ luôn là chiều **theo phương tải**, tức là chiều đứng.
- Đơn vị của I là mm⁴. Đổi ra m⁴ thì nhân $10^{-12}$.` },
      { h: 'Công thức uốn', f: 'cvUngSuat', r: [['c5', 9, 9]], m: r`$$\sigma=-\frac{M\,y}{I}\qquad\qquad|\sigma|_{max}=\frac{|M|\,c}{I}$$

- $y$: khoảng cách tới **trục trung hòa** (neutral axis), đo lên trên là dương. Trục này đi qua trọng tâm mặt cắt.
- $c$: khoảng cách từ trục trung hòa tới mép xa nhất.
- $M>0$: mép dưới **kéo** (tensile), mép trên **nén** (compressive). $M<0$ thì ngược lại.

Mô đun chống uốn $S=\dfrac{I}{c}$, nên $\sigma_{max}=\dfrac{M}{S}$. Hình chữ nhật có $S=\dfrac{bh^2}{6}$.` },
      { h: 'Đơn vị: làm đúng một kiểu', m: r`Đổi hết ra **N và mm** thì ứng suất tự ra **MPa**:

- $1$ kN·m $=10^6$ N·mm
- $1$ MPa $=1$ N/mm²

$$\sigma=\frac{30\text{ kN·m}\cdot100\text{ mm}}{80\cdot10^6\text{ mm}^4}=\frac{30\cdot10^6\cdot100}{80\cdot10^6}=37.5\text{ MPa}$$` },
      { h: 'Các bước, mặt cắt đối xứng', r: [['c5', 10, 10]], m: r`1. Vẽ biểu đồ M, lấy $|M|_{max}$ và ghi rõ nó ở đâu, dấu gì.
2. Tính $I$, $c=\dfrac h2$.
3. $\sigma=\dfrac{|M|c}{I}$. Mép kéo và mép nén có cùng trị số.
4. Trả lời đủ **trị số và vị trí**: tại mặt cắt nào, mép trên hay mép dưới.` },
      { h: 'Mặt cắt không đối xứng: tính 4 ứng suất', r: [['c5', 11, 11], ['c5', 13, 13]], m: r`Chữ T có hai mép cách trục khác nhau. Nếu biểu đồ M có cả phần dương và phần âm thì phải tính ở **hai mặt cắt**: chỗ M dương lớn nhất và chỗ M âm lớn nhất.

| | Mép trên | Mép dưới |
|---|---|---|
| Chỗ M dương lớn nhất | nén | kéo |
| Chỗ M âm lớn nhất | kéo | nén |

Được 4 số. Số kéo lớn hơn là ứng suất kéo lớn nhất, số nén lớn hơn là ứng suất nén lớn nhất. Hai số đó có thể nằm ở **hai mặt cắt khác nhau**.` },
      { h: 'Bài ngược: tìm tải cho phép', m: r`Đề cho $[\sigma]$ và hỏi tải lớn nhất:

1. $M_{cp}=[\sigma]\cdot S$.
2. Viết $M_{max}$ theo tải, ví dụ lực P giữa nhịp: $M_{max}=\dfrac{PL}{4}$.
3. Cho hai cái bằng nhau rồi giải ra P.` },
      { h: 'Công thức cắt', f: 'cvQ', r: [['c5', 15, 16]], m: r`$$\tau=\frac{V\,Q}{I\,b}$$

- $V$: lực cắt tại mặt cắt đang xét.
- $Q=A'\bar y'$: diện tích phần nằm **ngoài** đường đang xét, nhân khoảng cách từ tâm phần đó tới trục trung hòa.
- $I$: của **cả** mặt cắt. $b$: bề rộng **tại đường** đang xét.

$\tau$ lớn nhất ở trục trung hòa và bằng 0 ở hai mép. Ngược với ứng suất uốn.` },
      { h: 'Hai công thức nhanh', r: [['c5', 17, 17]], m: r`- Hình chữ nhật: $\tau_{max}=\dfrac{3}{2}\cdot\dfrac{V}{bh}$. Đúng chính xác, dùng được trong bài thi.
- Chữ I: $\tau_{max}\approx\dfrac{V}{A_{\text{bụng}}}$. Chỉ là gần đúng, dùng để ước lượng.` },
      { h: 'Kiểm tra bền', m: r`Đề cho ứng suất cho phép $[\sigma]$ và $[\tau]$. Dầm đủ bền khi **cả hai** điều sau đều đúng:

$$\sigma_{max}\le[\sigma]\qquad\text{và}\qquad\tau_{max}\le[\tau]$$

$\sigma_{max}$ lấy ở chỗ $|M|$ lớn nhất, $\tau_{max}$ lấy ở chỗ $|V|$ lớn nhất. Hai chỗ này thường **khác nhau**.

Kết luận bằng một câu rõ ràng. Ví dụ đề kỳ 2: "$\sigma_{max}=287$ MPa lớn hơn 200 MPa nên dầm hỏng do uốn, dù cắt vẫn an toàn."` },
      { h: 'Ví dụ slide: dầm gỗ dán', f: 'cvGo', r: [['c5', 18, 18]], m: r`Ví dụ 5.10: ba tấm 160 × 80 mm dán chồng, $V_{max}=24$ kN. $I=\dfrac{160\cdot240^3}{12}=184.3\cdot10^6$ mm⁴.

**Ở lớp keo:** phần ngoài là một tấm, tâm cách trục 80 mm.

$$Q=160\cdot80\cdot80=1.024\cdot10^6\text{ mm}^3\Rightarrow\tau=\frac{24000\cdot1.024\cdot10^6}{184.3\cdot10^6\cdot160}=0.833\text{ MPa}$$

**Ở gỗ (trục trung hòa):** $\tau_{max}=\dfrac32\cdot\dfrac{24000}{160\cdot240}=0.938$ MPa.` },
    ] },

    /* Chapter 6 */
    tp: { hook: 'Biết M ở mọi chỗ là biết dầm cong bao nhiêu ở mọi chỗ. Có hai cách tính độ võng: tích phân hai lần, hoặc cộng công thức trong bảng.', p: [
      { h: 'Giữa kỳ câu 8–10 · Đặt điều kiện ở đâu?', drill: ['gk-8', 'gk-9', 'gk-10', 'de-12', 'de-22'], m: r`Câu 8 có ngàm nên độ võng và góc xoay tại ngàm đều bằng 0. Câu 9 và 10 có hai gối, chỉ đặt độ võng bằng 0 tại từng gối. Ở câu 9, C nằm bên trái và cần góc xoay tại A. Ở câu 10, C nằm bên phải và cần cả hai kết quả tại C.

Câu 2 cả hai đề cuối kỳ dùng độ võng để tìm phản lực thừa. Kỳ 1 còn hỏi trực tiếp chuyển vị và góc xoay.` },
      { h: 'Phương trình đường đàn hồi', f: 'cvDoVong', r: [['c6', 1, 2]], m: r`$$EI\,v''=M(x)$$

- Tích phân lần 1: $EI\,v'=\int M\,dx+C_1$. Đây là **góc xoay** (slope), $\theta=v'$, tính bằng radian.
- Tích phân lần 2: $EI\,v=\iint M\,dx\,dx+C_1x+C_2$. Đây là **độ võng** (deflection).

$v$ dương là lên, âm là xuống. $EI$ là độ cứng uốn.` },
      { h: 'Tìm C₁ và C₂', r: [['c6', 2, 2]], m: r`| Ở | Biết |
|---|---|
| Gối cố định, gối di động | $v=0$ |
| Ngàm | $v=0$ và $v'=0$ |
| Giữa dầm đối xứng cả tải lẫn gối | $v'=0$ |

Dầm ngàm ở $x=0$ thì $C_1=C_2=0$ luôn. Vì vậy với dầm ngàm nên đặt gốc $x$ **ở ngàm**.` },
      { h: 'Dấu ngoặc nhọn: khỏi phải chia đoạn', r: [['c6', 4, 4]], m: r`$$\langle x-a\rangle^n=\begin{cases}0&x\le a\\(x-a)^n&x>a\end{cases}$$

Nhờ nó, cả dầm chỉ cần **một** biểu thức M, chỉ có hai hằng số. Góp vào M từ bên trái:

| Tải tại $x=a$ | Góp vào M |
|---|---|
| Phản lực $R$ lên | $+R\langle x-a\rangle$ |
| Lực $P$ xuống | $-P\langle x-a\rangle$ |
| Tải đều $q$ bắt đầu từ $a$ | $-\dfrac q2\langle x-a\rangle^2$ |
| Ngẫu lực $M_0$ thuận chiều kim đồng hồ | $+M_0\langle x-a\rangle^0$ |

Tích phân như bình thường: $\int\langle x-a\rangle^n dx=\dfrac{\langle x-a\rangle^{n+1}}{n+1}$. **Không nhân ngoặc ra.**

Tải đều kết thúc giữa chừng ở $b$ thì coi như kéo dài tới hết dầm, rồi cộng lại $+\dfrac q2\langle x-b\rangle^2$.` },
      { h: 'Ví dụ slide', f: 'cvTp2', r: [['c6', 4, 4]], m: r`Ví dụ 6.3: $R_A=100$ N, $EI=20480$ N·m².

$$M=100x-300\langle x-2\rangle$$

$$EIv'=50x^2-150\langle x-2\rangle^2+C_1$$

$$EIv=\frac{50}{3}x^3-50\langle x-2\rangle^3+C_1x+C_2$$

- $v(0)=0\Rightarrow C_2=0$.
- $v(3)=0\Rightarrow450-50+3C_1=0\Rightarrow C_1=-\dfrac{400}{3}$.

Muốn độ võng ở đâu thì thay $x$ vào. Tại B ($x=2$): $v=\dfrac{133.3-266.7}{20480}=-6.51\cdot10^{-3}$ m, tức võng xuống 6.51 mm.` },
      { h: 'Võng lớn nhất ở đâu', m: r`Ở chỗ $v'=0$, hoặc ở đầu tự do. Giải $v'=0$ trên từng đoạn, nghiệm nào nằm đúng trong đoạn thì nhận.

Đơn vị an toàn: lực N, dài m, $EI$ theo N·m². $1$ GPa $=10^9$ N/m², và $1$ mm⁴ $=10^{-12}$ m⁴.` },
      { h: 'Ý tưởng', f: 'cvChong', r: [['c6', 5, 5]], m: r`Vật liệu theo định luật Hooke và độ võng nhỏ thì độ võng do nhiều tải bằng **tổng** độ võng của từng tải. Góc xoay cũng vậy.

Nhớ để ý chiều: võng xuống và võng lên thì trừ nhau.` },
      { h: 'Dầm ngàm: bảng phải thuộc', r: [['c6', 5, 5]], m: r`$L$ là chiều dài, $x$ đo từ ngàm. Cả hai đề cuối kỳ đều dùng bảng này.

| Tải | Độ võng ở đầu tự do | Góc xoay ở đầu tự do |
|---|---|---|
| Lực $P$ ở đầu | $\dfrac{PL^3}{3EI}$ | $\dfrac{PL^2}{2EI}$ |
| Lực $P$ cách ngàm $a$ | $\dfrac{Pa^2}{6EI}(3L-a)$ | $\dfrac{Pa^2}{2EI}$ |
| Tải đều $q$ cả dầm | $\dfrac{qL^4}{8EI}$ | $\dfrac{qL^3}{6EI}$ |
| Ngẫu lực $M_0$ ở đầu | $\dfrac{M_0L^2}{2EI}$ | $\dfrac{M_0L}{EI}$ |

Độ võng ở **giữa chừng**, cách ngàm $x$:

- Tải đều cả dầm: $\delta=\dfrac{qx^2}{24EI}(6L^2-4Lx+x^2)$
- Lực $P$ ở đầu: $\delta=\dfrac{Px^2}{6EI}(3L-x)$

Hai công thức cuối cần cho bài có gối nằm giữa dầm, như câu 2 đề kỳ 1.` },
      { h: 'Dầm hai gối', r: [['c6', 6, 6]], m: r`| Tải | Độ võng giữa nhịp | Góc xoay ở gối |
|---|---|---|
| Lực $P$ ở giữa | $\dfrac{PL^3}{48EI}$ | $\dfrac{PL^2}{16EI}$ |
| Tải đều $q$ | $\dfrac{5qL^4}{384EI}$ | $\dfrac{qL^3}{24EI}$ |
| Lực $P$ lệch, cách gối gần $b$ | $\dfrac{Pb}{48EI}(3L^2-4b^2)$ | |
| Ngẫu lực $M_0$ ở gối B | $\dfrac{M_0L^2}{16EI}$ | tại B: $\dfrac{M_0L}{3EI}$, tại A: $\dfrac{M_0L}{6EI}$ |` },
      { h: 'Đoạn không có mô men thì thẳng', m: r`Dầm ngàm có lực $P$ ở giữa: từ chỗ đặt lực ra tới đầu tự do, dầm không bị uốn nên **thẳng tuột** theo góc xoay ở chỗ đặt lực.

$$\delta_{\text{đầu}}=\delta_C+\theta_C\cdot b$$

$b$ là khoảng cách từ chỗ đặt lực tới đầu. Quên công thức lệch trong bảng thì dùng cách này, ra cùng kết quả.` },
      { h: 'Dầm có đầu thừa', f: 'cvCt2', r: [['c6', 7, 7]], m: r`Ví dụ 6.5 của slide: lực $P$ ở đầu thừa C, $AB=a$, $BC=b$.

1. Dời $P$ về B thì phải thêm ngẫu lực $Pb$ tại B. Đoạn AB là dầm hai gối chịu ngẫu lực: $\theta_B=\dfrac{(Pb)a}{3EI}$.
2. Đoạn BC như dầm ngàm tại B: $\delta'=\dfrac{Pb^3}{3EI}$.
3. Cộng lại: $\delta_C=\theta_B\,b+\delta'=\dfrac{Pb^2(a+b)}{3EI}$.` },
    ] },

    /* Chapter 7 */
    st: { hook: 'Thừa một gối thì hai phương trình cân bằng không đủ. Phương trình còn thiếu nằm ở độ võng.', p: [
      { h: 'Cuối kỳ câu 2 · Có cần xét khe hở?', drill: ['de-12', 'de-22', 'gk-6'], m: r`Kỳ 1 (4 điểm) có gối B vừa chạm dầm nên độ võng tại B bằng 0. Kỳ 2 (3 điểm) có khe 10 mm, phải tính độ võng khi bỏ gối C trước khi kết luận có tiếp xúc.

Giữa kỳ câu 6 cũng có ngàm nhưng thanh nối tại B không truyền mô men. Tách hai nhịp là đủ để giải bằng cân bằng.` },
      { h: 'Nhận ra dầm siêu tĩnh', r: [['c7', 1, 2]], m: r`Dầm chịu tải đứng chỉ có **2** phương trình cân bằng. Đếm phản lực:

- Ngàm một đầu, tựa một đầu: $R_A$, $M_A$, $R_B$, thừa 1.
- Ngàm hai đầu: 4 ẩn, thừa 2.
- Ba gối: 3 ẩn, thừa 1.

Thừa bao nhiêu thì cần thêm bấy nhiêu phương trình về độ võng hoặc góc xoay. **Cả hai đề cuối kỳ đều ra dầm ngàm một đầu, tựa một đầu.**` },
      { h: 'Cách 1: bỏ gối rồi cộng tác dụng', f: 'cvDu', r: [['c7', 4, 5]], m: r`1. Bỏ gối B, thay bằng lực $R_B$ hướng lên chưa biết. Còn lại dầm ngàm.
2. Tính độ võng **xuống** tại B do tải: $\delta_1$.
3. Tính độ võng **lên** tại B do $R_B$: $\delta_2$.
4. B đứng yên nên $\delta_1=\delta_2$. Giải ra $R_B$.
5. Cân bằng cả dầm để có $R_A$, $M_A$.

Với tải đều cả dầm (ví dụ 7.5 của slide):

$$\frac{qL^4}{8EI}=\frac{R_BL^3}{3EI}\Rightarrow R_B=\frac{3qL}{8}$$

$EI$ triệt tiêu, nên khi không có khe hở thì phản lực **không phụ thuộc** vào vật liệu.` },
      { h: 'Có khe hở (gap)', f: 'cvKhe', r: [['c7', 3, 3]], m: r`Gối thấp hơn dầm một đoạn $\Delta$. Dầm võng xuống $\Delta$ rồi mới chạm gối, nên:

$$\delta_1-\delta_2=\Delta$$

- Trước hết kiểm tra $\delta_1>\Delta$. Nếu không thì dầm **chưa chạm gối** và $R=0$.
- Bây giờ $EI$ không triệt tiêu nữa, phải thay số và cẩn thận đơn vị: $\Delta$ đổi ra **mét**.` },
      { h: 'Cách 2: tích phân hai lần', r: [['c7', 2, 3]], m: r`Đặt gốc ở ngàm A. Mô men ngàm $M_A$ vẽ ngược chiều kim đồng hồ:

$$M=-M_A+R_Ax-\ldots$$

Tích phân hai lần, $C_1=C_2=0$ vì A là ngàm. Phương trình thứ ba là $v_B=0$, hoặc $v_B=-\Delta$ nếu có khe.

**Ví dụ 7.3 của slide:** $P=5000$ N ở giữa dầm 4 m, khe 30 mm, $EI=2\cdot10^5$ N·m².

- $R_A+R_B=5000$
- $M_A-4R_A+5000\cdot2=0$
- $-8M_A+\dfrac{32}{3}R_A-\dfrac{5000\cdot2^3}{6}=2\cdot10^5\cdot(-0.03)$

Giải ra $R_A=3719$ N, $R_B=1281$ N, $M_A=4875$ N·m.` },
      { h: 'Đề hỏi tiếp độ võng, góc xoay', m: r`Có $R_B$ rồi thì dầm trở thành dầm ngàm chịu tải đã biết hết. Cộng tác dụng của tải và của $R_B$ tại điểm cần tìm.

Điểm nằm **ngoài** gối (đầu tự do C): phần do $R_B$ là $\delta_B+\theta_B\cdot BC$, vì đoạn BC không bị $R_B$ uốn.

$$\delta_{C,\,R}=\frac{R_Bb^2}{6EI}(3L-b)\quad\text{với } b=AB,\ L=AC$$` },
      { h: 'Chọn cách nào', m: r`Nhớ được bảng dầm ngàm thì **cách 1** nhanh hơn, khoảng 10 phút cho câu 2. Không nhớ bảng thì **cách 2** luôn làm được, chỉ cần $EIv''=M$. Nên tập cả hai rồi dùng cách kia để thử lại.` },
    ] },

    /* Chapter 8 */
    tb: { hook: 'Thí nghiệm kéo chỉ cho một con số. Thuyết bền giúp dùng con số đó cho chỗ chịu nhiều ứng suất cùng lúc.', p: [
      { h: 'Phân biệt với kiểm tra bền ở chương 5', m: r`Câu 1 cuối kỳ 2 cho riêng giới hạn uốn và cắt để so từng ứng suất với giới hạn tương ứng. Cả ba đề chưa yêu cầu tính ứng suất chính hay dùng Tresca, von Mises.` },
      { h: 'Ứng suất chính, vòng tròn Mohr', f: 'cvMohr', r: [['c8', 1, 4]], m: r`Ở một điểm có $\sigma_x$, $\sigma_y$, $\tau_{xy}$, xoay phân tố tới một góc nào đó thì ứng suất cắt mất hẳn. Hai ứng suất còn lại là **ứng suất chính**.

$$\sigma_{1,2}=\frac{\sigma_x+\sigma_y}{2}\pm\sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}$$

Phần trước dấu ± là tâm vòng tròn, phần căn là bán kính $R$.` },
      { h: 'Ba thuyết bền hay dùng', r: [['c8', 5, 8]], m: r`$\sigma_{Y}$ là giới hạn chảy. Hỏng khi vế trái đạt tới $\sigma_Y$.

| Thuyết | Vế trái | Hợp với |
|---|---|---|
| Ứng suất pháp lớn nhất | trị số lớn nhất trong $\sigma_1,\sigma_2,\sigma_3$ | vật liệu giòn |
| Ứng suất cắt lớn nhất (Tresca) | $\sigma_{max}-\sigma_{min}$ | vật liệu dẻo |
| Năng lượng biến đổi hình dạng (Mises) | $\sqrt{\sigma_1^2-\sigma_1\sigma_2+\sigma_2^2}$ | vật liệu dẻo |

Với bài toán phẳng, $\sigma_3=0$. Khi tìm $\sigma_{max}$ và $\sigma_{min}$ phải **tính cả số 0 này**.

Hệ số an toàn $n=\dfrac{\sigma_Y}{\text{vế trái}}$.` },
    ] },
  });

  STUDY.formulas('BDCHVL', {
    keo: [
      ['pl1', 'Cân bằng', r`\sum F_y=0,\quad\sum M_A=0`, r`Lấy mô men quanh một gối để còn một ẩn`, 'Tìm phản lực của dầm tĩnh định.', 1],
      ['pl2', 'Thay tải đều', r`F=qL`, r`Đặt ở giữa đoạn có tải`, 'Lấy mô men của tải phân bố đều.', 1],
      ['pl3', 'Thay tải tam giác', r`F=\frac{qL}{2}`, r`Đặt cách đầu nhọn $\frac{2L}{3}$`, 'Tải tăng dần từ 0.', 0],
      ['ke1', 'Kéo, nén', r`\sigma=\frac NA`, r`$N$ là lực dọc trong đoạn đó`, 'Giữa kỳ câu 1a, dây kéo và thanh chống.', 1],
      ['ke2', 'Ép dập', r`\sigma_b=\frac{P}{td}`, r`$t$ bề dày tấm, $d$ đường kính đinh`, 'Mối nối đinh tán, bu lông.', 1],
      ['ke3', 'Mặt nghiêng', r`\sigma=\frac PA\cos^2\theta,\quad\tau=\frac{P}{2A}\sin2\theta`, r`$\theta$ đo từ mặt cắt vuông góc`, 'Mối dán, mối hàn chéo.', 1],
      ['ke4', 'Chốt chịu cắt kép', r`\tau=\frac{P}{2A},\quad A=\frac{\pi d^2}{4}`, r`Hai mặt cắt chia đều lực`, 'Giữa kỳ câu 1b, chốt A và D.', 1],
    ],
    hk: [
      ['hk1', 'Độ dãn', r`\delta=\frac{NL}{EA}`, r`Nhiều đoạn thì cộng, giữ dấu của $N$`, 'Tính độ dài thay đổi.', 1],
      ['hk2', 'Dãn nở nhiệt', r`\delta_T=\alpha\,\Delta T\,L`, r`Giữ chặt thì $\sigma=E\alpha\Delta T$`, 'Giữa kỳ câu 2, xét độ nở tự do trước khi chạm.', 1],
      ['hk3', 'Hooke tổng quát', r`\varepsilon_x=\frac1E[\sigma_x-\nu(\sigma_y+\sigma_z)]`, r`$\nu$ hệ số Poisson`, 'Có ứng suất theo nhiều phương.', 1],
      ['hk4', 'Mô đun cắt', r`G=\frac{E}{2(1+\nu)}`, r`$\tau=G\gamma$`, 'Đổi giữa E và G.', 0],
    ],
    xo: [
      ['xo1', 'Xoắn, trục đặc', r`\tau_{max}=\frac{16T}{\pi d^3}`, r`Ở mép ngoài`, 'Trục đặc chịu xoắn.', 1],
      ['xo2', 'Góc xoắn', r`\theta=\frac{TL}{GJ}`, r`$J=\frac{\pi d^4}{32}$ với trục đặc`, 'Giữa kỳ câu 3, cộng góc xoắn có dấu theo đoạn.', 1],
      ['xo3', 'Công suất', r`P=2\pi fT`, r`$f$ vòng mỗi giây`, 'Trục động cơ.', 1],
    ],
    nl: [
      ['nl1', 'Lực cắt', r`V=\sum F_{\uparrow}-\sum F_{\downarrow}`, r`Chỉ tính các lực bên trái mặt cắt`, 'Viết biểu thức V trên một đoạn.', 1],
      ['nl2', 'Quan hệ giữa q, V, M', r`\frac{dV}{dx}=-q,\quad\frac{dM}{dx}=V`, r`M lớn nhất ở chỗ $V=0$`, 'Giữa kỳ câu 4–6, kiểm tra độ dốc biểu đồ.', 1],
      ['nl3', 'M lớn nhất, tải đều', r`M_{max}=\frac{qL^2}{8}`, r`Dầm hai gối, ở giữa nhịp`, 'Dầm hai gối chỉ có tải đều.', 1],
      ['nl4', 'M lớn nhất, lực ở giữa', r`M_{max}=\frac{PL}{4}`, r`Dầm hai gối, ngay dưới lực`, 'Dầm hai gối có một lực giữa nhịp.', 1],
      ['nl5', 'M dưới lực lệch', r`M=\frac{Pab}{L}`, r`$a$, $b$ là khoảng cách từ lực tới hai gối`, 'Dầm hai gối có một lực lệch.', 0],
    ],
    uon: [
      ['mc1', 'Trọng tâm', r`\bar y=\frac{\sum A_iy_i}{\sum A_i}`, r`$y_i$ đo từ mép dưới tới tâm từng mảnh`, 'Mặt cắt chữ T, chữ L.', 1],
      ['mc2', 'I hình chữ nhật', r`I=\frac{bh^3}{12}`, r`$h$ là chiều đứng`, 'Mặt cắt chữ nhật, hoặc từng mảnh.', 1],
      ['mc3', 'Dời trục', r`I=\sum\left(\frac{b_ih_i^3}{12}+A_id_i^2\right)`, r`$d_i$ từ tâm mảnh tới trục chung`, 'Ghép nhiều mảnh.', 1],
      ['mc4', 'I chữ I đối xứng', r`I=\frac{BH^3-(B-t_w)(H-2t_f)^3}{12}`, r`$t_w$ bề dày bụng, $t_f$ bề dày cánh`, 'Chữ I hoặc hộp đối xứng trên dưới.', 1],
      ['mc5', 'I hình tròn', r`I=\frac{\pi d^4}{64}`, r`Trục đi qua tâm`, 'Dầm hoặc trục tròn chịu uốn.', 0],
      ['uon1', 'Ứng suất uốn', r`\sigma=-\frac{My}{I}`, r`$y$ đo từ trục trung hòa, lên là dương`, 'Ứng suất tại một điểm bất kỳ của mặt cắt.', 1],
      ['uon2', 'Ứng suất uốn lớn nhất', r`\sigma_{max}=\frac{|M|_{max}\,c}{I}=\frac{|M|_{max}}{S}`, r`$c$ khoảng cách tới mép xa nhất`, 'Câu 1 của cả hai đề cuối kỳ.', 1],
      ['uon3', 'S hình chữ nhật', r`S=\frac{bh^2}{6}`, r`$S=I/c$`, 'Mặt cắt chữ nhật.', 1],
      ['cat1', 'Ứng suất cắt', r`\tau=\frac{VQ}{Ib}`, r`$Q=A'\bar y'$, $b$ bề rộng tại đường đang xét`, 'Giữa kỳ câu 7, tính tại trục trung hòa của chữ T.', 1],
      ['cat2', 'Cắt lớn nhất, chữ nhật', r`\tau_{max}=\frac32\cdot\frac{V}{bh}`, r`Ở trục trung hòa`, 'Mặt cắt chữ nhật, như đề kỳ 2.', 1],
      ['cat3', 'Điều kiện bền', r`\sigma_{max}\le[\sigma],\quad\tau_{max}\le[\tau]`, r`Phải đúng cả hai`, 'Đề hỏi dầm có hỏng không.', 1],
    ],
    tp: [
      ['tp1', 'Đường đàn hồi', r`EI\,v''=M`, r`$v'$ là góc xoay, $v$ là độ võng`, 'Giữa kỳ câu 8–10, tích phân rồi áp điều kiện biên.', 1],
      ['tp2', 'Tích phân ngoặc nhọn', r`\int\langle x-a\rangle^ndx=\frac{\langle x-a\rangle^{n+1}}{n+1}+C`, r`Bằng 0 khi $x\le a$`, 'Dầm có nhiều đoạn tải.', 1],
      ['tp3', 'Điều kiện ở ngàm', r`v=0,\quad v'=0`, r`Ở gối tựa chỉ có $v=0$`, 'Tìm hai hằng số tích phân.', 1],
      ['ct1', 'Ngàm, lực P ở đầu', r`\delta=\frac{PL^3}{3EI},\quad\theta=\frac{PL^2}{2EI}`, r`Tại đầu tự do`, 'Phần do phản lực gối gây ra.', 1],
      ['ct2', 'Ngàm, tải đều', r`\delta=\frac{qL^4}{8EI},\quad\theta=\frac{qL^3}{6EI}`, r`Tại đầu tự do`, 'Tải đều trên cả dầm ngàm.', 1],
      ['ct3', 'Ngàm, lực P cách ngàm a', r`\delta=\frac{Pa^2}{6EI}(3L-a),\quad\theta=\frac{Pa^2}{2EI}`, r`Tại đầu tự do`, 'Lực đặt giữa chừng, như đề kỳ 2.', 1],
      ['ct4', 'Ngàm, tải đều, tại x', r`\delta=\frac{qx^2}{24EI}(6L^2-4Lx+x^2)`, r`$x$ đo từ ngàm`, 'Gối nằm giữa dầm, như đề kỳ 1.', 1],
      ['ct5', 'Ngàm, lực P ở đầu, tại x', r`\delta=\frac{Px^2}{6EI}(3L-x)`, r`$x$ đo từ ngàm`, 'Gối nằm giữa, lực ở đầu tự do.', 0],
      ['ct6', 'Hai gối, lực P ở giữa', r`\delta=\frac{PL^3}{48EI}`, r`Giữa nhịp`, 'Dầm hai gối, dầm ba gối.', 1],
      ['ct7', 'Hai gối, tải đều', r`\delta=\frac{5qL^4}{384EI}`, r`Giữa nhịp`, 'Dầm hai gối, dầm ba gối.', 1],
      ['ct8', 'Hai gối, ngẫu lực ở B', r`\theta_B=\frac{M_0L}{3EI},\quad\theta_A=\frac{M_0L}{6EI}`, r`$M_0$ đặt tại gối B`, 'Dầm có đầu thừa.', 0],
    ],
    st: [
      ['st1', 'Không có khe', r`\delta_1=\delta_2`, r`$\delta_1$ võng xuống do tải, $\delta_2$ đẩy lên do $R$`, 'Câu 2 đề kỳ 1.', 1],
      ['st2', 'Có khe hở', r`\delta_1-\delta_2=\Delta`, r`Chỉ đúng khi $\delta_1>\Delta$`, 'Câu 2 đề kỳ 2.', 1],
      ['st3', 'Ngàm và tựa, tải đều', r`R_B=\frac{3qL}{8},\quad M_A=\frac{qL^2}{8}`, r`Gối B ở đầu dầm, không có khe`, 'Thử lại nhanh kết quả.', 0],
    ],
    tb: [
      ['tb1', 'Ứng suất chính', r`\sigma_{1,2}=\frac{\sigma_x+\sigma_y}{2}\pm\sqrt{\left(\frac{\sigma_x-\sigma_y}{2}\right)^2+\tau_{xy}^2}`, r`Tâm cộng trừ bán kính vòng Mohr`, 'Điểm chịu nhiều ứng suất.', 1],
      ['tb2', 'Tresca', r`\sigma_{max}-\sigma_{min}\le\sigma_Y`, r`Tính cả $\sigma_3=0$`, 'Vật liệu dẻo, an toàn hơn Mises.', 1],
      ['tb3', 'Mises', r`\sqrt{\sigma_1^2-\sigma_1\sigma_2+\sigma_2^2}\le\sigma_Y`, r`Bài toán phẳng`, 'Vật liệu dẻo, sát thực nghiệm.', 1],
    ],
  });
}
