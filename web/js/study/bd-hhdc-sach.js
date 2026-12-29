/* Bài tập lấy từ sách Chemistry, bản in lần 14 (Chang, Overby) cho môn Hóa học đại cương của Thùy Dung (BDHHDC). Nạp sau bd-hhdc-tuluan.js.
   Chọn các bài nằm cạnh bài thầy giao: nhiều bài Part II của thầy lấy từ chính sách này (b20 là 14.15, b22 là 14.22, b25 là 14.46, b28 là 15.65, b33 là 15.81...).
   Đề viết lại bằng lời của app, chỉ giữ số liệu, ghi số bài và số trang in trong sách. Mã c10-52 là bài 10.52. Hình lời giải tự gắn: hhc1052D.
   Lời giải do app soạn, số liệu đã tính lại bằng máy. Danh sách OK là các bài chẵn đã so được với đáp số cuối sách. Không đổi id. */
{
  const T = STUDY.dam.r, OK = '6.18 6.26 6.28 6.54 6.56 6.60 6.84 10.40 10.42 10.52 14.18 14.20 14.24 14.28 14.44 14.56 14.58 15.18 15.44 15.46 15.56 15.64 15.66 15.78 15.80 15.82 16.16 16.18 16.20 16.34 16.54 16.58 16.60 16.62 16.70 16.76 17.14 17.18 17.20 17.28 17.56'.split(' ');
  const B = (k, p, t, n, min, q, a) => { const h = 'hhc' + k.replace('.', '') + 'D'; return { id: 'c' + k.replace('.', '-'), t, n, min, s: `Bài ${k}, sách Chemistry của Chang, trang ${p}`, q, a: (STUDY.fig[h] ? `{{fig:${h}}}\n\n` : '') + a + (OK.includes(k) ? '\n\n*Lời giải do app soạn, đáp số khớp với đáp số cuối sách.*' : '\n\n*Lời giải do app soạn, số liệu đã tính lại bằng máy.*') }; };

  STUDY.essay('BDHHDC', [

  /* ===== Lai hóa ===== */
  B('10.33', 463, 'lh', 'Lai hóa của Al khi AlCl₃ nhận thêm Cl⁻', 5, T`Trong phản ứng AlCl₃ + Cl⁻ → AlCl₄⁻, lai hóa của nguyên tử Al thay đổi thế nào?`,
  T`- AlCl₃: Al có 3 liên kết σ, không có cặp riêng, tổng 3: **sp²**, tam giác phẳng.
- AlCl₄⁻: Al có 4 liên kết σ, không có cặp riêng, tổng 4: **sp³**, tứ diện.

Al còn một orbital 3p trống nên nhận cặp electron của Cl⁻. Bài này cùng kiểu với bài NH₃ + BF₃ thầy giao.`),
  B('10.40', 463, 'lh', 'Lai hóa của C trong năm phân tử hữu cơ', 8, T`Cho biết lai hóa của từng nguyên tử C trong: a) H₃C–CH₃; b) H₃C–CH=CH₂; c) CH₃–C≡C–CH₂OH; d) CH₃–CH=O; e) CH₃COOH.`,
  T`C không có cặp riêng, nên chỉ cần đếm số liên kết σ. Liên kết đôi, ba chỉ tính một σ.

| Phân tử | Lai hóa của C, từ trái sang phải |
|---|---|
| a) H₃C–CH₃ | sp³, sp³ |
| b) H₃C–CH=CH₂ | sp³, sp², sp² |
| c) CH₃–C≡C–CH₂OH | sp³, sp, sp, sp³ |
| d) CH₃–CH=O | sp³, sp² |
| e) CH₃COOH | sp³, sp² |

Mẹo cho C: chỉ có liên kết đơn là sp³, có một liên kết đôi là sp², có một liên kết ba là sp.`),
  B('10.42', 463, 'lh', 'Lai hóa của N ở giữa ion azide', 5, T`Ion azide N₃⁻ có ba nguyên tử N nối thẳng hàng N–N–N. Nguyên tử N ở giữa lai hóa gì?`,
  T`Tổng electron hóa trị: $3\cdot5+1=16$. Công thức Lewis thỏa 8 electron là N=N=N, mỗi N ngoài có 2 cặp riêng.

N ở giữa có 2 liên kết σ và không có cặp riêng, tổng 2: **sp**, góc 180°.`),

  /* ===== MO ===== */
  B('10.51', 464, 'mo', 'So sánh H₂, HHe và He₂⁺', 6, T`Vẽ giản đồ MO cho H₂, HHe, He₂⁺ rồi so sánh độ bền theo bậc liên kết. Coi HHe là phân tử hai nguyên tử có 3 electron.`,
  T`| Hạt | Số e | Cấu hình | Bậc |
|---|---|---|---|
| H₂ | 2 | (σ₁ₛ)² | 1 |
| HHe | 3 | (σ₁ₛ)²(σ∗₁ₛ)¹ | 0.5 |
| He₂⁺ | 3 | (σ₁ₛ)²(σ∗₁ₛ)¹ | 0.5 |

H₂ bền nhất. HHe và He₂⁺ có bậc bằng nhau nên độ bền gần như nhau, kém H₂.`),
  B('10.52', 464, 'mo', 'Xếp độ bền Li₂, Li₂⁺, Li₂⁻', 6, T`Xếp Li₂, Li₂⁺, Li₂⁻ theo độ bền tăng dần và giải thích bằng giản đồ MO.`,
  T`- Li₂: (σ₂ₛ)², bậc 1.
- Li₂⁺: (σ₂ₛ)¹, bậc 0.5.
- Li₂⁻: (σ₂ₛ)²(σ∗₂ₛ)¹, bậc 0.5.

Vậy Li₂⁺ và Li₂⁻ bền như nhau và kém Li₂: **Li₂⁺ = Li₂⁻ < Li₂**.`),
  B('10.54', 464, 'mo', 'B₂ hay B₂⁺ có liên kết dài hơn', 5, T`B₂ hay B₂⁺ có độ dài liên kết lớn hơn? Giải thích theo thuyết MO.`,
  T`- B₂ (6 electron ngoài): (σ₂ₛ)²(σ∗₂ₛ)²(π₂ₚ)², bậc 1.
- B₂⁺ (5 electron ngoài): (σ₂ₛ)²(σ∗₂ₛ)²(π₂ₚ)¹, bậc 0.5.

Electron mất đi nằm ở MO **liên kết** nên bậc giảm, liên kết yếu hơn. **B₂⁺ có liên kết dài hơn.**`),
  B('10.56', 464, 'mo', 'O₂ theo Lewis và theo MO', 6, T`So sánh cách mô tả phân tử O₂ theo Lewis và theo thuyết MO. Cách nào đúng với thực nghiệm?`,
  T`- **Lewis:** O=O, mọi electron đều ghép đôi, nên O₂ phải nghịch từ.
- **MO:** (σ₂ₛ)²(σ∗₂ₛ)²(σ₂ₚ)²(π₂ₚ)⁴(π∗₂ₚ)², hai electron cuối nằm riêng ở hai MO π∗ theo Hund, nên O₂ **thuận từ**.

$$\text{bậc}=\frac{8-4}2=2$$

Cả hai cách đều cho liên kết đôi. Thực nghiệm cho thấy O₂ lỏng bị nam châm hút, nên thuyết MO đúng về từ tính.`),
  B('10.57', 464, 'mo', 'N₂ và N₂⁺, O₂ và O₂⁺', 7, T`Vì sao bậc liên kết của N₂ lớn hơn N₂⁺, còn bậc liên kết của O₂ lại nhỏ hơn O₂⁺?`,
  T`Phải xem electron mất đi nằm ở MO nào.

- **N₂** mất electron ở σ₂ₚ, là MO **liên kết**: bậc giảm từ 3 xuống 2.5.
- **O₂** mất electron ở π∗₂ₚ, là MO **phản liên kết**: bậc tăng từ 2 lên 2.5.

$$\frac{7-2}2=2.5\qquad \frac{8-3}2=2.5$$

Vì vậy N₂⁺ có liên kết dài hơn N₂, còn O₂⁺ có liên kết ngắn hơn O₂.`),
  B('10.58', 464, 'mo', 'O₂, O₂⁺, O₂⁻, O₂²⁻', 8, T`So sánh độ bền và từ tính của O₂, O₂⁺, O₂⁻ (ion superoxide), O₂²⁻ (ion peroxide).`,
  T`Bốn hạt chỉ khác nhau số electron ở π∗₂ₚ.

| Hạt | Số e ở π∗₂ₚ | Bậc | Từ tính |
|---|---|---|---|
| O₂⁺ | 1 | 2.5 | thuận từ |
| O₂ | 2 | 2 | thuận từ |
| O₂⁻ | 3 | 1.5 | thuận từ |
| O₂²⁻ | 4 | 1 | nghịch từ |

Độ bền giảm dần: **O₂⁺ > O₂ > O₂⁻ > O₂²⁻**. Độ dài liên kết thì tăng dần theo thứ tự đó.`),
  B('10.59', 464, 'mo', 'So sánh độ bền của F₂ và F₂⁺', 5, T`Dùng thuyết MO so sánh độ bền của F₂ và F₂⁺.`,
  T`- F₂ (14 electron ngoài): π∗₂ₚ có 4 electron, bậc $(8-6)/2=1$.
- F₂⁺ (13 electron ngoài): π∗₂ₚ còn 3 electron, bậc $(8-5)/2=1.5$.

Electron mất đi nằm ở MO phản liên kết, nên **F₂⁺ bền hơn F₂**.`),
  B('10.61', 464, 'mo', 'Ion N₂³⁻ và O₂⁻', 6, T`Ion N₂³⁻ có cùng số electron với O₂⁻. Dùng giản đồ MO so sánh bậc liên kết và từ tính của hai ion.`,
  T`Số electron ngoài của N₂³⁻: $5+5+3=13$. Của O₂⁻: $6+6+1=13$.

Cả hai có 3 electron ở π∗₂ₚ:

$$\text{bậc}=\frac{8-5}2=1.5$$

Còn 1 electron độc thân nên cả hai **thuận từ**. Hai hạt đẳng electron thì có bậc và từ tính giống nhau.`),

  /* ===== Nhiệt hóa ===== */
  B('6.18', 264, 'nh', 'Nén khí, tính biến thiên năng lượng', 3, T`Công để nén một lượng khí là 74 J. Khí tỏa ra môi trường 26 J nhiệt. Tính biến thiên năng lượng của khí.`,
  T`Khí nhận công: $w=+74$ J. Khí tỏa nhiệt: $q=-26$ J.

$$\Delta U=q+w=-26+74=48\text{ J}$$`),
  B('6.26', 264, 'nh', 'Nhiệt tỏa ra khi tạo 12,6 kg NO₂', 5, T`2NO(g) + O₂(g) → 2NO₂(g), $\Delta H=-114.6$ kJ. Tính nhiệt tỏa ra khi tạo $1.26\cdot10^4$ g NO₂.`,
  T`$$n=\frac{1.26\cdot10^4}{46.01}=273.9\text{ mol}$$

$\Delta H$ ứng với **2 mol** NO₂, nên chia cho 2:

$$Q=\frac{273.9}2\cdot114.6=1.57\cdot10^4\text{ kJ}$$`),
  B('6.27', 264, 'nh', 'Tính ΔU khi phân hủy 2 mol hơi nước', 8, T`2H₂O(g) → 2H₂(g) + O₂(g), $\Delta H=483.6$ kJ. Phân hủy 2.0 mol hơi nước ở 125 °C, áp suất không đổi 1.0 atm. Tính $\Delta U$.`,
  T`Số mol khí tăng từ 2 lên 3: $\Delta n=1$. $T=398$ K.

$$\Delta U=\Delta H-RT\Delta n$$

$$RT\Delta n=8.314\cdot398\cdot1=3309\text{ J}=3.31\text{ kJ}$$

$$\Delta U=483.6-3.31=480.3\text{ kJ}$$

Khí nở ra nên hệ sinh công, $\Delta U$ nhỏ hơn $\Delta H$ một chút.`),
  B('6.28', 264, 'nh', 'Công và ΔU của phản ứng tạo HCl', 6, T`H₂(g) + Cl₂(g) → 2HCl(g), $\Delta H=-184.6$ kJ. Cho 3 mol H₂ phản ứng hết với 3 mol Cl₂ ở 1.0 atm, 25 °C. Tính công và $\Delta U$.`,
  T`Trước có 6 mol khí, sau có 6 mol khí, $\Delta n=0$. Thể tích không đổi nên

$$w=-P\Delta V=0$$

$$\Delta U=\Delta H=3\cdot(-184.6)=-553.8\text{ kJ}$$`),
  B('6.54', 265, 'nh', 'Nhiệt cháy của C₂H₄ và H₂S', 8, T`Dùng nhiệt tạo thành chuẩn, tính $\Delta H^o$ của:

a) C₂H₄(g) + 3O₂(g) → 2CO₂(g) + 2H₂O(l)

b) 2H₂S(g) + 3O₂(g) → 2H₂O(l) + 2SO₂(g)

Bảng (kJ/mol): C₂H₄ 52.3; CO₂ −393.5; H₂O(l) −285.8; H₂S −20.15; SO₂ −296.4.`,
  T`Lấy sản phẩm trừ chất đầu, O₂ là đơn chất nên bằng 0.

a) 

$$\begin{aligned}\Delta H^o&=2(-393.5)+2(-285.8)-52.3\\&=-1410.9\text{ kJ}\end{aligned}$$

b) 

$$\begin{aligned}\Delta H^o&=2(-285.8)+2(-296.4)-2(-20.15)\\&=-1124.1\text{ kJ}\end{aligned}$$`),
  B('6.56', 265, 'nh', 'Nhiệt tạo thành của nguyên tử H', 3, T`H₂(g) → H(g) + H(g) có $\Delta H^o=436.4$ kJ. Tính nhiệt tạo thành chuẩn của nguyên tử H.`,
  T`H₂ là đơn chất nên có nhiệt tạo thành bằng 0. Phản ứng tạo 2 mol H:

$$\Delta H_f^o(\text{H})=\frac{436.4}2=218.2\text{ kJ/mol}$$

Nguyên tử H không phải dạng bền của hydro, nên giá trị này khác 0.`),
  B('6.60', 266, 'nh', 'Nung đá vôi thu 66,8 g CO₂', 6, T`CaCO₃(s) → CaO(s) + CO₂(g). Coi nhiệt tạo thành không đổi theo nhiệt độ. Tính nhiệt cần dùng khi thu được 66.8 g CO₂. Bảng (kJ/mol): CaCO₃ −1206.9; CaO −635.6; CO₂ −393.5.`,
  T`$$\Delta H^o=-635.6-393.5+1206.9=177.8\text{ kJ/mol}$$

$$n=\frac{66.8}{44.01}=1.518\text{ mol}$$

$$Q=1.518\cdot177.8=2.70\cdot10^2\text{ kJ}$$`),
  B('6.62', 266, 'nh', 'Nhiệt tạo thành của etan theo Hess', 7, T`Cho biết:

- (1) C(than chì) + O₂(g) → CO₂(g), −393.5 kJ
- (2) H₂(g) + ½O₂(g) → H₂O(l), −285.8 kJ
- (3) 2C₂H₆(g) + 7O₂(g) → 4CO₂(g) + 6H₂O(l), −3119.06 kJ

Tính $\Delta H^o$ của 2C(than chì) + 3H₂(g) → C₂H₆(g).`,
  T`Lấy 2·(1) + 3·(2) − ½·(3):

$$\begin{aligned}\Delta H^o&=2(-393.5)+3(-285.8)+\frac{3119.06}2\\&=-84.9\text{ kJ/mol}\end{aligned}$$

Cuối sách ghi −84.6, ứng với số liệu −3119.6 ở phương trình (3). Có lẽ đề in nhầm chữ số, cách làm không đổi.`),
  B('6.84', 267, 'nh', 'Tạo HBr từ các nguyên tử', 5, T`Cho biết:

- (1) H₂(g) → 2H(g), 436.4 kJ
- (2) Br₂(g) → 2Br(g), 192.5 kJ
- (3) H₂(g) + Br₂(g) → 2HBr(g), −72.4 kJ

Tính $\Delta H^o$ của H(g) + Br(g) → HBr(g).`,
  T`Lấy (3) − (1) − (2) rồi chia 2:

$$\Delta H^o=\frac{-72.4-436.4-192.5}2=-350.7\text{ kJ/mol}$$

Đảo dấu là năng lượng cần để cắt liên kết H–Br.`),

  /* ===== Entropy, Gibbs ===== */
  B('17.14', 807, 'en', 'Đoán dấu của ΔS', 5, T`Không cần bảng, đoán dấu $\Delta S$ của: a) PCl₃(l) + Cl₂(g) → PCl₅(s); b) 2HgO(s) → 2Hg(l) + O₂(g); c) H₂(g) → 2H(g); d) U(s) + 3F₂(g) → UF₆(s).`,
  T`Xem số mol khí tăng hay giảm.

- a) 1 mol khí thành 0: **âm**.
- b) 0 mol khí thành 1: **dương**.
- c) 1 mol khí thành 2: **dương**.
- d) 3 mol khí thành 0: **âm**.`),
  B('17.18', 807, 'en', 'Tính ΔG° từ bảng', 8, T`Dùng năng lượng Gibbs tạo thành, tính $\Delta G^o$ ở 25 °C của:

a) 2Mg(s) + O₂(g) → 2MgO(s)

b) 2SO₂(g) + O₂(g) → 2SO₃(g)

c) 2C₂H₆(g) + 7O₂(g) → 4CO₂(g) + 6H₂O(l)

Bảng (kJ/mol): MgO −569.6; SO₂ −300.4; SO₃ −370.4; C₂H₆ −32.89; CO₂ −394.4; H₂O(l) −237.2.`,
  T`Đơn chất bền có $\Delta G_f^o=0$.

a) 

$$\Delta G^o=2(-569.6)=-1139\text{ kJ}$$

b) 

$$\Delta G^o=2(-370.4)-2(-300.4)=-140.0\text{ kJ}$$

c) 

$$\begin{aligned}\Delta G^o&=4(-394.4)+6(-237.2)-2(-32.89)\\&=-2935\text{ kJ}\end{aligned}$$

Cả ba đều âm nên tự xảy ra ở điều kiện chuẩn.`),
  B('17.19', 807, 'en', 'Phản ứng nào tự xảy ra ở 25 °C', 6, T`Phản ứng A có $\Delta H=10.5$ kJ/mol, $\Delta S=30$ J/(mol·K). Phản ứng B có $\Delta H=1.8$ kJ/mol, $\Delta S=-113$ J/(mol·K). Phản ứng nào tự xảy ra ở 25 °C? Phản ứng nào không thì ở nhiệt độ nào sẽ tự xảy ra?`,
  T`Ở 298 K:

$$\Delta G_A=10.5-298\cdot0.030=1.56\text{ kJ/mol}$$

$$\Delta G_B=1.8+298\cdot0.113=35.5\text{ kJ/mol}$$

Cả hai đều **không** tự xảy ra ở 25 °C.

- **A:** $\Delta H>0$, $\Delta S>0$, tự xảy ra khi nóng: $T>\Delta H/\Delta S=10500/30=350$ K.
- **B:** $\Delta H>0$, $\Delta S<0$, không tự xảy ra ở nhiệt độ nào.`),
  B('17.20', 807, 'en', 'Nhiệt độ để phản ứng tự xảy ra', 5, T`Phản ứng tự xảy ra ở nhiệt độ nào nếu: a) $\Delta H=-126$ kJ/mol, $\Delta S=84$ J/(mol·K); b) $\Delta H=-11.7$ kJ/mol, $\Delta S=-105$ J/(mol·K)?`,
  T`a) $\Delta H<0$, $\Delta S>0$: $\Delta G$ luôn âm, tự xảy ra ở **mọi nhiệt độ**.

b) Hai đại lượng cùng âm, tự xảy ra khi lạnh:

$$T<\frac{\Delta H}{\Delta S}=\frac{11700}{105}=111\text{ K}$$`),
  B('17.25', 807, 'en', 'Tính ΔG° từ tích số tan của Fe(OH)₂', 5, T`Fe(OH)₂(s) ⇌ Fe²⁺(aq) + 2OH⁻(aq), $K_{sp}=1.6\cdot10^{-14}$ ở 25 °C. Tính $\Delta G^o$.`,
  T`$$\begin{aligned}\Delta G^o&=-RT\ln K\\&=-8.314\cdot298\cdot\ln(1.6\cdot10^{-14})\end{aligned}$$

$$\Delta G^o=7.87\cdot10^4\text{ J/mol}=78.7\text{ kJ/mol}$$

Dương và lớn, đúng với chất ít tan.`),
  B('17.28', 808, 'en', 'ΔG° và ΔG khi biết áp suất', 9, T`H₂(g) + CO₂(g) ⇌ H₂O(g) + CO(g), $K_p=4.40$ ở 2000 K. a) Tính $\Delta G^o$. b) Tính $\Delta G$ khi áp suất là H₂ 0.25 atm, CO₂ 0.78 atm, H₂O 0.66 atm, CO 1.20 atm.`,
  T`a) 

$$\begin{aligned}\Delta G^o&=-RT\ln K_p\\&=-8.314\cdot2000\cdot\ln4.40=-24.6\text{ kJ/mol}\end{aligned}$$

b) 

$$Q_p=\frac{0.66\cdot1.20}{0.25\cdot0.78}=4.06$$

$$\begin{aligned}\Delta G&=\Delta G^o+RT\ln Q_p\\&=-24.64+23.31=-1.33\text{ kJ/mol}\end{aligned}$$

$Q_p$ nhỏ hơn $K_p$ một chút nên phản ứng còn chạy thuận nhẹ, khớp với $\Delta G$ âm nhỏ.`),
  B('17.56', 809, 'en', 'Nhiệt độ để tạo khí than ướt', 8, T`H₂O(g) + C(than chì) → CO(g) + H₂(g). Ước tính nhiệt độ từ đó phản ứng bắt đầu thuận lợi.

| Chất | $\Delta H_f^o$ (kJ/mol) | $S^o$ (J/(mol·K)) |
|---|---|---|
| H₂O(g) | −241.8 | 188.7 |
| C(than chì) | 0 | 5.69 |
| CO(g) | −110.5 | 197.9 |
| H₂(g) | 0 | 131.0 |`,
  T`$$\Delta H^o=-110.5+241.8=131.3\text{ kJ}$$

$$\begin{aligned}\Delta S^o&=197.9+131.0-188.7-5.69\\&=134.5\text{ J/K}\end{aligned}$$

Lúc bắt đầu thuận lợi thì $\Delta G=0$:

$$T=\frac{\Delta H}{\Delta S}=\frac{131300}{134.5}=976\text{ K}$$

Trên 976 K (khoảng 703 °C) phản ứng tự xảy ra.`),

  /* ===== Cân bằng ===== */
  B('14.18', 662, 'cb', 'Đổi Kp sang Kc của phản ứng phân hủy SO₃', 4, T`2SO₃(g) ⇌ 2SO₂(g) + O₂(g), $K_p=1.8\cdot10^{-5}$ ở 350 °C. Tính $K_c$.`,
  T`$\Delta n=3-2=1$, $T=623$ K.

$$K_c=\frac{K_p}{(RT)^{\Delta n}}=\frac{1.8\cdot10^{-5}}{0.0821\cdot623}=3.5\cdot10^{-7}$$`),
  B('14.20', 662, 'cb', 'Kc đổi theo cách viết phương trình', 6, T`Lúc cân bằng [NH₃] = 0.25 M, [N₂] = 0.11 M, [H₂] = 1.91 M. Tính $K_c$ khi viết phản ứng là: a) N₂ + 3H₂ ⇌ 2NH₃; b) ½N₂ + 3/2 H₂ ⇌ NH₃.`,
  T`a) 

$$K_c=\frac{0.25^2}{0.11\cdot1.91^3}=0.082$$

b) Các hệ số chia đôi thì hằng số lấy căn:

$$K_c'=\sqrt{K_c}=\sqrt{0.0815}=0.29$$

Vì vậy khi ghi $K$ phải kèm theo phương trình.`),
  B('14.24', 662, 'cb', 'Kp từ áp suất tổng', 6, T`NH₄CO₂NH₂(s) ⇌ 2NH₃(g) + CO₂(g). Ban đầu chỉ có chất rắn. Ở 40 °C áp suất tổng của hai khí là 0.363 atm. Tính $K_p$.`,
  T`Hai khí sinh ra theo tỉ lệ 2:1:

$$P_{\text{NH}_3}=\frac23\cdot0.363=0.242\qquad P_{\text{CO}_2}=\frac13\cdot0.363=0.121$$

$$K_p=0.242^2\cdot0.121=7.09\cdot10^{-3}$$`),
  B('14.28', 662, 'cb', 'Kc từ phần trăm phân ly của NOCl', 8, T`2NOCl(g) ⇌ 2NO(g) + Cl₂(g). Cho 2.50 mol NOCl vào bình 1.50 L ở 400 °C. Lúc cân bằng có 28.0% NOCl phân ly. Tính $K_c$.`,
  T`Nồng độ đầu: $2.50/1.50=1.667$ M. Phần phân ly: $0.280\cdot1.667=0.467$ M.

| | NOCl | NO | Cl₂ |
|---|---|---|---|
| Ban đầu | 1.667 | 0 | 0 |
| Thay đổi | −0.467 | +0.467 | +0.233 |
| Cân bằng | 1.200 | 0.467 | 0.233 |

$$K_c=\frac{0.467^2\cdot0.233}{1.200^2}=0.0353$$`),
  B('14.41', 663, 'cb', 'Đi từ phía sản phẩm', 8, T`H₂(g) + CO₂(g) ⇌ H₂O(g) + CO(g), $K_c=0.534$ ở 700 °C. Đun 0.300 mol CO và 0.300 mol H₂O trong bình 10.0 L tới 700 °C. Tính số mol H₂ lúc cân bằng.`,
  T`Phản ứng chạy ngược. Gọi $x$ là số mol H₂ tạo ra. Số mol khí hai vế bằng nhau nên thể tích triệt tiêu:

$$K_c=\frac{(0.300-x)^2}{x^2}=0.534$$

Lấy căn hai vế:

$$\frac{0.300-x}x=0.731$$

$$x=\frac{0.300}{1.731}=0.173\text{ mol}$$`),
  B('14.44', 663, 'cb', 'Phân ly I₂ thành nguyên tử', 8, T`I₂(g) ⇌ 2I(g), $K_c=3.80\cdot10^{-5}$ ở 1000 K. Cho 0.0456 mol I₂ vào bình 2.30 L. Tính nồng độ hai khí lúc cân bằng.`,
  T`Nồng độ đầu: $0.0456/2.30=0.0198$ M. Gọi phần I₂ phân ly là $x$:

$$\frac{(2x)^2}{0.0198-x}=3.80\cdot10^{-5}$$

$$4x^2+3.80\cdot10^{-5}x-7.53\cdot10^{-7}=0$$

Nghiệm dương $x=4.29\cdot10^{-4}$.

- [I] $=2x=8.58\cdot10^{-4}$ M
- [I₂] $=0.0198-x=0.0194$ M`),
  B('14.47', 664, 'cb', 'Cân bằng của C với CO₂', 8, T`C(s) + CO₂(g) ⇌ 2CO(g), $K_p=1.52$ ở 700 °C. Áp suất tổng là 4.50 atm. Tính áp suất riêng của CO₂ và CO.`,
  T`C là chất rắn, không viết vào biểu thức. Gọi $x$ là áp suất CO, áp suất CO₂ là $4.50-x$:

$$\frac{x^2}{4.50-x}=1.52$$

$$x^2+1.52x-6.84=0$$

Nghiệm dương $x=1.96$.

- CO: 1.96 atm
- CO₂: 2.54 atm`),
  B('14.56', 664, 'cb', 'Tăng áp suất thì cân bằng chuyển về đâu', 5, T`Tăng áp suất (nén pít tông, nhiệt độ không đổi) ảnh hưởng thế nào tới các cân bằng: a) A(s) ⇌ 2B(s); b) 2A(l) ⇌ B(l); c) A(s) ⇌ B(g); d) A(g) ⇌ B(g); e) A(g) ⇌ 2B(g)?`,
  T`Tăng áp suất thì cân bằng chuyển về phía **ít mol khí** hơn. Chất rắn, chất lỏng coi như không bị ảnh hưởng.

- a), b) Không có khí: không chuyển.
- c) 0 mol khí và 1 mol khí: chuyển sang **trái**.
- d) 1 và 1 mol khí: không chuyển.
- e) 1 và 2 mol khí: chuyển sang **trái**.`),
  B('14.58', 664, 'cb', 'Le Chatelier với PCl₅', 6, T`PCl₅(g) ⇌ PCl₃(g) + Cl₂(g), $\Delta H^o=92.5$ kJ. Cân bằng chuyển về phía nào khi: a) tăng nhiệt độ; b) thêm Cl₂; c) lấy bớt PCl₃; d) tăng áp suất; e) thêm chất xúc tác?`,
  T`- a) Phản ứng thu nhiệt, đun nóng thì chuyển sang **phải**. Chỉ trường hợp này $K$ đổi, và $K$ tăng.
- b) Thêm sản phẩm: sang **trái**.
- c) Bớt sản phẩm: sang **phải**.
- d) Bên trái ít mol khí hơn: sang **trái**.
- e) Xúc tác chỉ giúp tới cân bằng nhanh hơn: **không chuyển**.`),

  /* ===== Axit, bazơ, đệm ===== */
  B('15.18', 717, 'ab', 'pH của Ba(OH)₂ và HNO₃', 5, T`Tính pH của: a) Ba(OH)₂ $2.8\cdot10^{-4}$ M; b) HNO₃ $5.2\cdot10^{-4}$ M.`,
  T`a) Mỗi Ba(OH)₂ cho **2** OH⁻:

$$[\text{OH}^-]=2\cdot2.8\cdot10^{-4}=5.6\cdot10^{-4}\text{ M}$$

$$\text{pH}=14-3.25=10.75$$

b) HNO₃ là axit mạnh:

$$\text{pH}=-\log(5.2\cdot10^{-4})=3.28$$`),
  B('15.44', 718, 'ab', 'Các nồng độ trong dung dịch axit axetic', 7, T`Hòa 0.0560 g axit axetic vào nước thành 50.0 mL dung dịch. Tính nồng độ H⁺, CH₃COO⁻, CH₃COOH. Cho $K_a=1.8\cdot10^{-5}$, khối lượng mol 60.05 g/mol.`,
  T`$$C=\frac{0.0560/60.05}{0.0500}=0.0187\text{ M}$$

$$[\text{H}^+]\approx\sqrt{1.8\cdot10^{-5}\cdot0.0187}=5.8\cdot10^{-4}\text{ M}$$

Điện ly 3.1%, dưới 5%, dùng công thức gần đúng được.

- [H⁺] = [CH₃COO⁻] = $5.8\cdot10^{-4}$ M
- [CH₃COOH] = $0.0187-0.0006=0.0181$ M`),
  B('15.46', 718, 'ab', 'Tìm nồng độ axit fomic từ pH', 6, T`Dung dịch axit fomic HCOOH có pH 3.26. Tính nồng độ ban đầu. Cho $K_a=1.7\cdot10^{-4}$.`,
  T`$$[\text{H}^+]=10^{-3.26}=5.5\cdot10^{-4}\text{ M}$$

Lúc cân bằng, axit còn lại là $C-[\text{H}^+]$:

$$K_a=\frac{[\text{H}^+]^2}{C-[\text{H}^+]}$$

$$C=\frac{(5.5\cdot10^{-4})^2}{1.7\cdot10^{-4}}+5.5\cdot10^{-4}=2.3\cdot10^{-3}\text{ M}$$

Ở đây điện ly tới 24%, nên không được bỏ $[\text{H}^+]$ ở mẫu.`),
  B('15.56', 719, 'ab', 'Tìm Kb từ pH', 6, T`Dung dịch bazơ yếu 0.30 M có pH 10.66. Tính $K_b$.`,
  T`$$\text{pOH}=14-10.66=3.34$$

$$[\text{OH}^-]=10^{-3.34}=4.6\cdot10^{-4}\text{ M}$$

$$K_b=\frac{(4.6\cdot10^{-4})^2}{0.30-0.0005}=7.1\cdot10^{-7}$$`),
  B('15.64', 719, 'ab', 'So sánh pH của HCl và H₂SO₄ cùng nồng độ', 9, T`So sánh pH của HCl 0.040 M và H₂SO₄ 0.040 M. H₂SO₄ phân ly hoàn toàn nấc một, nấc hai có $K_{a2}=1.3\cdot10^{-2}$.`,
  T`**HCl:** $[\text{H}^+]=0.040$ M, pH = 1.40.

**H₂SO₄:** nấc một cho 0.040 M H⁺ và 0.040 M HSO₄⁻. Gọi $x$ là phần HSO₄⁻ phân ly tiếp:

$$\frac{(0.040+x)x}{0.040-x}=1.3\cdot10^{-2}$$

$$x^2+0.053x-5.2\cdot10^{-4}=0$$

Nghiệm dương $x=0.0085$.

$$\text{pH}=-\log(0.0485)=1.31$$

H₂SO₄ có pH thấp hơn, nhưng [H⁺] không gấp đôi vì nấc hai chỉ phân ly một phần.`),
  B('15.66', 719, 'ab', 'Các ion trong dung dịch H₂CO₃', 7, T`Tính nồng độ H⁺, HCO₃⁻, CO₃²⁻ trong dung dịch H₂CO₃ 0.025 M. Cho $K_{a1}=4.2\cdot10^{-7}$, $K_{a2}=4.8\cdot10^{-11}$.`,
  T`Nấc một quyết định H⁺:

$$[\text{H}^+]=[\text{HCO}_3^-]=\sqrt{4.2\cdot10^{-7}\cdot0.025}=1.0\cdot10^{-4}\text{ M}$$

Nấc hai:

$$K_{a2}=\frac{[\text{H}^+][\text{CO}_3^{2-}]}{[\text{HCO}_3^-]}$$

Hai nồng độ H⁺ và HCO₃⁻ bằng nhau nên triệt tiêu:

$$[\text{CO}_3^{2-}]=K_{a2}=4.8\cdot10^{-11}\text{ M}$$`),
  B('15.78', 720, 'ab', 'Môi trường của bốn dung dịch muối', 6, T`Dung dịch của mỗi muối sau có môi trường axit, bazơ hay gần trung tính: a) NaBr; b) K₂SO₃; c) NH₄NO₂; d) Cr(NO₃)₃?`,
  T`- a) Na⁺ và Br⁻ đều không thủy phân: **trung tính**.
- b) SO₃²⁻ là bazơ liên hợp của axit yếu, nhận H⁺ của nước: **bazơ**.
- c) Cả hai ion đều thủy phân. $K_a$ của NH₄⁺ là $5.6\cdot10^{-10}$, $K_b$ của NO₂⁻ là $2.2\cdot10^{-11}$. $K_a>K_b$ nên **axit**.
- d) Cr³⁺ nhỏ, điện tích lớn, kéo electron của nước làm nước nhả H⁺: **axit**.`),
  B('15.80', 720, 'ab', 'Xếp độ mạnh axit từ pH của muối', 4, T`Ba dung dịch muối kali 0.10 M là KX, KY, KZ có pH lần lượt 7.0, 9.0, 11.0. Xếp các axit HX, HY, HZ theo độ mạnh tăng dần.`,
  T`Anion càng làm pH tăng thì nó là bazơ càng mạnh, và axit liên hợp của nó càng yếu.

- X⁻ không thủy phân: HX là axit mạnh.
- Z⁻ là bazơ mạnh nhất: HZ yếu nhất.

**HZ < HY < HX**`),
  B('15.82', 720, 'ab', 'pH của dung dịch NH₄Cl', 5, T`Tính pH của dung dịch NH₄Cl 0.42 M. $K_a$ của NH₄⁺ là $5.6\cdot10^{-10}$.`,
  T`Cl⁻ không thủy phân. NH₄⁺ là axit yếu: NH₄⁺ ⇌ NH₃ + H⁺.

$$[\text{H}^+]=\sqrt{5.6\cdot10^{-10}\cdot0.42}=1.5\cdot10^{-5}\text{ M}$$

$$\text{pH}=4.82$$

So với bài CH₃COONa thầy giao: muối của bazơ yếu thì axit, muối của axit yếu thì bazơ.`),
  B('16.6', 768, 'ab', 'NH₃ một mình và NH₃ có thêm NH₄Cl', 7, T`Tính pH của: a) NH₃ 0.20 M; b) dung dịch có NH₃ 0.20 M và NH₄Cl 0.30 M. Cho $K_b=1.8\cdot10^{-5}$.`,
  T`a) 

$$[\text{OH}^-]=\sqrt{1.8\cdot10^{-5}\cdot0.20}=1.9\cdot10^{-3}\text{ M}$$

$$\text{pH}=14-2.72=11.28$$

b) Có cả NH₃ và NH₄⁺ nên là dung dịch đệm. $\text{p}K_a=14-4.74=9.26$:

$$\text{pH}=9.26+\log\frac{0.20}{0.30}=9.08$$

NH₄⁺ là ion chung, đẩy cân bằng của NH₃ về bên trái nên pH giảm.`),
  B('16.16', 768, 'ab', 'Đệm trong huyết tương', 6, T`Huyết tương có pH 7.40. Coi hệ đệm chính là HCO₃⁻/H₂CO₃ với $K_{a1}=4.2\cdot10^{-7}$. Tính tỉ số [HCO₃⁻]/[H₂CO₃]. Hệ đệm này chống thêm axit hay thêm bazơ tốt hơn?`,
  T`$$\frac{[\text{HCO}_3^-]}{[\text{H}_2\text{CO}_3]}=\frac{K_{a1}}{[\text{H}^+]}=\frac{4.2\cdot10^{-7}}{10^{-7.40}}\approx10$$

HCO₃⁻ nhiều gấp khoảng 10 lần H₂CO₃. HCO₃⁻ là phần phản ứng với axit, nên hệ này chống **thêm axit** tốt hơn.`),
  B('16.18', 768, 'ab', 'Thêm NaOH hoặc HCl vào dung dịch đệm', 9, T`Có 1.00 L dung dịch đệm CH₃COONa 1.00 M và CH₃COOH 1.00 M, $K_a=1.8\cdot10^{-5}$. Tính pH ban đầu và pH sau khi thêm: a) 0.080 mol NaOH; b) 0.12 mol HCl. Coi thể tích không đổi.`,
  T`Ban đầu hai nồng độ bằng nhau: pH = p$K_a$ = 4.74.

a) NaOH biến 0.080 mol axit thành muối:

$$\text{pH}=4.74+\log\frac{1.00+0.080}{1.00-0.080}=4.81$$

b) HCl biến 0.12 mol muối thành axit:

$$\text{pH}=4.74+\log\frac{1.00-0.12}{1.00+0.12}=4.64$$

pH chỉ đổi khoảng 0.1. Cho 0.12 mol HCl vào 1 L nước thì pH từ 7 xuống 0.92. Đáp số câu a cuối sách là 4.82 do làm tròn.`),
  B('16.20', 768, 'ab', 'Chọn axit để pha đệm pH 8,60', 4, T`Cần pha dung dịch đệm pH 8.60. Chọn axit nào: HA ($K_a=2.7\cdot10^{-3}$), HB ($K_a=4.4\cdot10^{-6}$) hay HC ($K_a=2.6\cdot10^{-9}$)?`,
  T`Chọn axit có p$K_a$ gần pH cần pha nhất:

| Axit | p$K_a$ |
|---|---|
| HA | 2.57 |
| HB | 5.36 |
| HC | 8.59 |

Chọn **HC**, vì khi đó nồng độ axit và bazơ liên hợp gần bằng nhau, đệm tốt nhất.`),
  B('16.34', 769, 'ab', 'pH tại điểm tương đương', 8, T`Chuẩn độ HCOOH 0.10 M bằng NaOH 0.10 M. Tính pH tại điểm tương đương. $K_a$ của HCOOH là $1.7\cdot10^{-4}$.`,
  T`Tại điểm tương đương, axit đã phản ứng hết thành HCOONa. Hai dung dịch cùng nồng độ nên thể tích gấp đôi, nồng độ muối còn 0.050 M.

$$K_b=\frac{10^{-14}}{1.7\cdot10^{-4}}=5.9\cdot10^{-11}$$

$$[\text{OH}^-]=\sqrt{5.9\cdot10^{-11}\cdot0.050}=1.7\cdot10^{-6}\text{ M}$$

$$\text{pH}=14-5.77=8.23$$

Axit yếu với bazơ mạnh thì điểm tương đương có pH lớn hơn 7.`),

  /* ===== Tích số tan ===== */
  B('16.54', 770, 'kt', 'Tính tích số tan từ độ tan g/L', 8, T`Tính tích số tan từ độ tan: a) SrF₂, $7.3\cdot10^{-2}$ g/L, khối lượng mol 125.6; b) Ag₃PO₄, $6.7\cdot10^{-3}$ g/L, khối lượng mol 418.6.`,
  T`Đổi độ tan ra mol/L trước.

a) $s=0.073/125.6=5.8\cdot10^{-4}$ M. SrF₂ cho 1 Sr²⁺ và 2 F⁻:

$$K_{sp}=s(2s)^2=4s^3=7.8\cdot10^{-10}$$

b) $s=0.0067/418.6=1.6\cdot10^{-5}$ M. Ag₃PO₄ cho 3 Ag⁺ và 1 PO₄³⁻:

$$K_{sp}=(3s)^3s=27s^4=1.8\cdot10^{-18}$$`),
  B('16.58', 770, 'kt', 'Độ tan của CaF₂', 4, T`Tính độ tan (mol/L) của CaF₂, biết $K_{sp}=4.0\cdot10^{-11}$.`,
  T`$$K_{sp}=s(2s)^2=4s^3$$

$$s=\sqrt[3]{\frac{4.0\cdot10^{-11}}4}=2.2\cdot10^{-4}\text{ M}$$`),
  B('16.60', 770, 'kt', 'Tích số tan từ pH của dung dịch bão hòa', 5, T`Dung dịch bão hòa của hydroxide MOH có pH 9.68. Tính $K_{sp}$.`,
  T`$$\text{pOH}=14-9.68=4.32$$

$$[\text{OH}^-]=10^{-4.32}=4.8\cdot10^{-5}\text{ M}$$

MOH cho số ion M⁺ và OH⁻ bằng nhau:

$$K_{sp}=(4.8\cdot10^{-5})^2=2.3\cdot10^{-9}$$`),
  B('16.61', 770, 'kt', 'Trộn Ba(NO₃)₂ với Na₂CO₃', 6, T`Trộn 20.0 mL Ba(NO₃)₂ 0.10 M với 50.0 mL Na₂CO₃ 0.10 M. BaCO₃ có kết tủa không? $K_{sp}=8.1\cdot10^{-9}$.`,
  T`Thể tích tổng 70.0 mL.

$$[\text{Ba}^{2+}]=\frac{0.10\cdot20.0}{70.0}=0.029\text{ M}$$

$$[\text{CO}_3^{2-}]=\frac{0.10\cdot50.0}{70.0}=0.071\text{ M}$$

$$Q=0.029\cdot0.071=2.0\cdot10^{-3}$$

$Q>K_{sp}$ rất nhiều nên **có kết tủa** BaCO₃.`),
  B('16.62', 770, 'kt', 'Nồng độ các ion sau khi kết tủa SrF₂', 11, T`Trộn 75 mL NaF 0.060 M với 25 mL Sr(NO₃)₂ 0.15 M. Tính nồng độ Na⁺, NO₃⁻, Sr²⁺, F⁻ sau cùng. $K_{sp}$ của SrF₂ là $2.0\cdot10^{-10}$.`,
  T`Thể tích tổng 100 mL. Nồng độ ngay sau khi trộn:

- Na⁺ và F⁻: $0.060\cdot0.75=0.045$ M
- Sr²⁺: $0.15\cdot0.25=0.0375$ M
- NO₃⁻: $2\cdot0.0375=0.075$ M

$Q=0.0375\cdot0.045^2$ lớn hơn $K_{sp}$ nên có kết tủa. F⁻ là chất thiếu, coi như phản ứng hết:

$$[\text{Sr}^{2+}]=0.0375-\frac{0.045}2=0.015\text{ M}$$

F⁻ còn lại do SrF₂ tan ra:

$$[\text{F}^-]=\sqrt{\frac{K_{sp}}{[\text{Sr}^{2+}]}}=\sqrt{\frac{2.0\cdot10^{-10}}{0.015}}=1.2\cdot10^{-4}\text{ M}$$

Na⁺ 0.045 M và NO₃⁻ 0.075 M không tham gia nên giữ nguyên. Cuối sách làm tròn sớm nên lệch chút: 0.016 M và $1.1\cdot10^{-4}$ M.`),
  B('16.70', 771, 'kt', 'PbBr₂ trong nước, trong KBr, trong Pb(NO₃)₂', 9, T`$K_{sp}$ của PbBr₂ là $8.9\cdot10^{-6}$. Tính độ tan (mol/L) trong: a) nước; b) KBr 0.20 M; c) Pb(NO₃)₂ 0.20 M.`,
  T`a) 

$$4s^3=8.9\cdot10^{-6}\Rightarrow s=0.013\text{ M}$$

b) Đã có [Br⁻] = 0.20 M:

$$s=\frac{K_{sp}}{[\text{Br}^-]^2}=\frac{8.9\cdot10^{-6}}{0.20^2}=2.2\cdot10^{-4}\text{ M}$$

c) Đã có [Pb²⁺] = 0.20 M, [Br⁻] = $2s$:

$$2s=\sqrt{\frac{8.9\cdot10^{-6}}{0.20}}\Rightarrow s=3.3\cdot10^{-3}\text{ M}$$

Br⁻ có số mũ 2 nên thêm Br⁻ làm độ tan giảm mạnh hơn thêm Pb²⁺.`),
  B('16.76', 771, 'kt', 'Độ tan của Fe(OH)₂ theo pH', 6, T`Tính độ tan (mol/L) của Fe(OH)₂ trong dung dịch đệm: a) pH 8.00; b) pH 10.00. $K_{sp}=1.6\cdot10^{-14}$.`,
  T`Dung dịch đệm giữ [OH⁻] cố định, độ tan bằng [Fe²⁺]:

$$s=\frac{K_{sp}}{[\text{OH}^-]^2}$$

a) $[\text{OH}^-]=10^{-6}$ M:

$$s=\frac{1.6\cdot10^{-14}}{10^{-12}}=0.016\text{ M}$$

b) $[\text{OH}^-]=10^{-4}$ M:

$$s=\frac{1.6\cdot10^{-14}}{10^{-8}}=1.6\cdot10^{-6}\text{ M}$$

pH tăng 2 đơn vị thì độ tan giảm $10^4$ lần. Môi trường axit làm hydroxide tan nhiều hơn.`),
  ]);
}
