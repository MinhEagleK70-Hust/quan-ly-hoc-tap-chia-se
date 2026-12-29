/* Hóa học đại cương (BDHHDC): 12 bài học và công thức phải nhớ, giao diện ở js/lesson.js. Soạn theo slide của thầy, giữ thuật ngữ tiếng Anh của slide trong ngoặc.
   Bài mo, nh, en, cb, ab, kt không có slide: soạn theo sách Chemistry 14e của Chang (mã tệp ch, số trang là trang PDF), câu đầu bài nói rõ điều đó. Hình nằm trong bd-hhdc-hinh.js. Viết số bằng dấu chấm, hàm r tự đổi thành dấu phẩy. */
{
  const r = STUDY.dam.r, ko = 'Thầy chưa gửi slide phần này. Bài soạn theo sách Chemistry của Chang. Nhiều bài thầy giao ở Part II lấy từ chính sách này. Số trang bên dưới là trang của tệp PDF.';
  STUDY.lessons('BDHHDC', {
    nt: { hook: 'Nguyên tử có hạt nhân rất nhỏ và electron ở các mức năng lượng nhất định. Bài tính ở đây chỉ xoay quanh photon và công thức Bohr.', p: [
      { h: 'Các mô hình nguyên tử', f: 'hhRutherford', r: [['l1', 5, 15]], m: r`- **Dalton (1808):** nguyên tử không chia được, nguyên tử cùng nguyên tố thì giống nhau.
- **Thomson (1897):** tìm ra electron. Điện tích dương trải đều, electron nằm rải trong đó (plum pudding).
- **Rutherford:** bắn hạt α vào lá vàng mỏng. Gần hết khối lượng và toàn bộ điện tích dương nằm ở hạt nhân rất nhỏ.` },
      { h: 'Số hiệu nguyên tử, số khối, đồng vị', r: [['l1', 10, 10], ['l1', 16, 18]], m: r`$$A=Z+N$$

- $Z$ là số proton, quyết định đó là nguyên tố nào. Nguyên tử trung hòa thì số electron cũng bằng $Z$.
- **Đồng vị (isotope):** cùng $Z$, khác $A$. Ví dụ ¹²C, ¹³C, ¹⁴C.
- U có 92 proton, 146 nơtron nên $A=238$.` },
      { h: 'Ba tiên đề của Bohr', r: [['l1', 19, 22]], m: r`1. Electron chỉ chuyển động trên những quỹ đạo tròn nhất định, năng lượng bị lượng tử hóa.
2. Mỗi quỹ đạo ứng với một mức năng lượng. Càng xa hạt nhân năng lượng càng cao.
3. Nhảy lên mức cao thì hấp thụ, rơi xuống mức thấp thì phát ra đúng phần chênh lệch.

$$E_n=-\frac{R_H}{n^2}$$

$$|\Delta E|=h\nu=\frac{hc}{\lambda}$$

Hạt có một electron như He⁺, Li²⁺ thì nhân thêm $Z^2$: $E_n=-R_HZ^2/n^2$.` },
      { h: 'Quang phổ của hydro', f: 'hhBohr', r: [['l1', 23, 25]], m: r`$$\Delta E=R_H\left(\frac1{n_f^2}-\frac1{n_i^2}\right)$$

| Dãy | $n_f$ | Vùng |
|---|---|---|
| Lyman | 1 | tử ngoại |
| Balmer | 2 | nhìn thấy và tử ngoại |
| Paschen | 3 | hồng ngoại |

Thuyết Bohr đúng cho H, He⁺, Li²⁺. Nó không giải thích được nguyên tử nhiều electron và không tính tới tính sóng của electron.` },
    ] },
    lt: { hook: 'Electron vừa là hạt vừa là sóng, nên chỉ nói được xác suất gặp nó. Bốn số lượng tử là địa chỉ của electron, đề hay hỏi bộ số nào đúng.', p: [
      { h: 'Ánh sáng là sóng và là hạt', f: 'hhSong', r: [['l2', 2, 5]], m: r`$$\lambda\nu=c\qquad E=h\nu$$

- Bước sóng $\lambda$ (wavelength) là khoảng cách giữa hai điểm giống nhau trên hai sóng liền nhau.
- Tần số $\nu$ (frequency) là số chu kỳ trong một giây.
- **Hiệu ứng quang điện:** ánh sáng làm bật electron khỏi kim loại chỉ khi năng lượng photon không nhỏ hơn công thoát. Điều này chứng tỏ ánh sáng có tính hạt.` },
      { h: 'Sóng de Broglie và nguyên lý bất định', r: [['l2', 6, 9]], m: r`Hạt có khối lượng $m$, vận tốc $v$ cũng có bước sóng:

$$\lambda=\frac{h}{mv}$$

Quả bóng nặng nên $\lambda$ cỡ $10^{-34}$ m, không đo được. Electron có $\lambda$ cỡ kích thước nguyên tử nên tính sóng rất rõ.

**Nguyên lý bất định Heisenberg:** không thể biết chính xác cùng lúc vị trí và vận tốc của electron:

$$\Delta x\cdot\Delta v_x\ge\frac hm$$` },
      { h: 'Hàm sóng và phương trình Schrödinger', r: [['l2', 10, 21]], m: r`$$H\psi=E\psi$$

- $\psi$ là hàm sóng, $\psi^2$ cho biết xác suất gặp electron tại một điểm.
- **Orbital** là hàm sóng ứng với một bộ $n$, $l$, $m_l$, hiểu đơn giản là vùng hay gặp electron.
- Năng lượng luôn âm: electron bị hạt nhân giữ. $n=1$ là trạng thái cơ bản, bền nhất. $n=\infty$ thì $E=0$, electron thoát ra.` },
      { h: 'Bốn số lượng tử', r: [['l2', 28, 36]], m: r`| Số lượng tử | Giá trị | Cho biết |
|---|---|---|
| chính $n$ | 1, 2, 3... | lớp, năng lượng, kích thước |
| phụ $l$ | từ 0 tới $n-1$ | hình dạng, phân lớp |
| từ $m_l$ | từ $-l$ tới $+l$ | hướng của orbital |
| spin $m_s$ | $+\frac12$ hoặc $-\frac12$ | chiều spin |

$l=0,1,2,3$ gọi là s, p, d, f. Lớp $n$ có $n$ phân lớp, $n^2$ orbital, chứa nhiều nhất $2n^2$ electron. Phân lớp $l$ có $2l+1$ orbital.` },
      { h: 'Hình dạng orbital', f: 'hhOrbital', r: [['l2', 23, 27]], m: r`- **s:** hình cầu.
- **p:** hai thùy ngược dấu, ở giữa có mặt phẳng nút (nodal plane). Tại hạt nhân không gặp electron p.
- **d:** phần lớn có bốn thùy. Riêng $d_{z^2}$ có hai thùy và một vành ở giữa.

Với nguyên tử H, orbital cùng $n$ có năng lượng bằng nhau (degenerate): 1s < 2s = 2p < 3s = 3p = 3d.` },
    ] },
    ce: { hook: 'Viết đúng cấu hình electron thì mới giải thích được mọi thứ phía sau. Cần ba quy tắc và một thứ tự điền.', p: [
      { h: 'Năng lượng orbital khi có nhiều electron', r: [['l3', 12, 16]], m: r`Năng lượng phụ thuộc cả $n$ và $l$: trong một lớp thì ns < np < nd < nf.

- **Hiệu ứng chắn (shielding):** electron bên trong đẩy electron bên ngoài, làm nó chỉ cảm nhận điện tích hạt nhân hiệu dụng:

$$Z_{eff}=Z-\sigma$$

- **Hiệu ứng xâm nhập (penetration):** electron ngoài có lúc vào sát hạt nhân. Mức xâm nhập giảm dần ns > np > nd > nf, nên phân lớp s bị giữ chặt nhất.` },
      { h: 'Ba quy tắc điền electron', f: 'hhHund', r: [['l3', 17, 20]], m: r`1. **Nguyên lý loại trừ Pauli:** không có hai electron nào có cùng cả bốn số lượng tử. Một orbital chứa nhiều nhất 2 electron, ngược spin.
2. **Nguyên lý vững bền (stable principle):** điền từ mức năng lượng thấp lên cao.
3. **Quy tắc Hund:** trong một phân lớp, xếp sao cho số electron cùng chiều spin là nhiều nhất.

Số electron tối đa: s 2, p 6, d 10, f 14.` },
      { h: 'Thứ tự điền', f: 'hhThutu', r: [['l3', 19, 19]], m: r`Tính tổng $n+l$: nhỏ thì điền trước. Bằng nhau thì $n$ nhỏ điền trước.

Ví dụ 4s có $4+0=4$, 3d có $3+2=5$, nên điền 4s trước 3d.` },
      { h: 'Viết cấu hình và ô lượng tử', r: [['l3', 21, 30]], m: r`1. Lấy số electron bằng $Z$, ion dương thì bớt, ion âm thì thêm.
2. Điền theo thứ tự.
3. Vẽ ô lượng tử cho phân lớp chưa đầy, theo quy tắc Hund.

**Ngoại lệ:** Cr là 4s¹3d⁵, Cu là 4s¹3d¹⁰, vì phân lớp d nửa đầy hoặc đầy thì bền hơn.

**Ion của kim loại chuyển tiếp:** mất electron 4s trước, rồi mới tới 3d. Fe là 4s²3d⁶ thì Fe²⁺ là 3d⁶.` },
    ] },
    bt: { hook: 'Biết cấu hình electron là biết ô trong bảng, và biết luôn tính chất tăng hay giảm.', p: [
      { h: 'Chu kỳ và nhóm', f: 'hhBang', r: [['l3', 26, 37]], m: r`- Bảng xếp theo $Z$ tăng dần. **Chu kỳ** bằng số lớp electron.
- **Nhóm A** gồm nguyên tố s và p: số nhóm bằng số electron lớp ngoài cùng.
- **Nhóm B** gồm nguyên tố d và f, đều là kim loại. Tổng electron ở (n−1)d và ns là số nhóm. Tổng bằng 8, 9, 10 đều là VIIIB. Phân lớp d đầy thì đếm electron ns: IB hoặc IIB.` },
      { h: 'Năng lượng ion hóa', f: 'hhI1', r: [['l3', 39, 47]], m: r`Năng lượng ion hóa $I_1$ (ionization energy) là năng lượng ít nhất để bứt một electron khỏi nguyên tử ở thể khí, trạng thái cơ bản:

$$\text{X(g)}\to\text{X}^+\text{(g)}+e^-$$

$$I_1=R_H\frac{Z_{eff}^2}{n^2}$$

- Luôn dương, và $I_1<I_2<I_3$. Bứt sang lớp bên trong thì tăng vọt: Al có $I_3=2740$, $I_4=11600$ kJ/mol.
- Trong chu kỳ tăng từ trái sang phải, trong nhóm A giảm từ trên xuống.
- **Hai chỗ ngoại lệ:** ns² và ns²np³ cao hơn nguyên tố ngay sau.` },
      { h: 'Ái lực electron', r: [['l3', 48, 52]], m: r`Ái lực electron $EA$ (electron affinity) là năng lượng hấp thụ hoặc tỏa ra khi nguyên tử khí nhận một electron:

$$\text{X(g)}+e^-\to\text{X}^-\text{(g)}$$

Tỏa nhiệt thì mang dấu âm. Cl có $EA=-349$ kJ/mol. Halogen âm nhiều nhất, khí hiếm coi như bằng 0.` },
      { h: 'Kim loại, phi kim, số oxi hóa', f: 'hhXuthe', r: [['l3', 53, 58]], m: r`- **Kim loại:** dễ nhường electron, thường có dưới 4 electron lớp ngoài.
- **Phi kim:** dễ nhận electron.
- Trong chu kỳ, từ trái sang phải tính kim loại giảm, tính phi kim tăng. Trong nhóm A, từ trên xuống tính kim loại tăng.
- Số oxi hóa dương cao nhất bằng số nhóm, trừ F, O và một số nguyên tố nhóm IB, VIIIB.` },
    ] },
    lk: { hook: 'Hai nguyên tử góp chung electron độc thân thì thành liên kết cộng hóa trị. Phần này hay hỏi hóa trị, liên kết σ, π và công thức Lewis.', p: [
      { h: 'Bốn thông số của liên kết', r: [['l5', 3, 12]], m: r`- **Độ dài liên kết (bond length):** khoảng cách hai hạt nhân.
- **Bậc liên kết (bond order):** số liên kết giữa hai nguyên tử. N≡N bậc 3, O=O bậc 2, H–H bậc 1. Bậc càng cao càng bền.
- **Góc liên kết (bond angle):** góc giữa hai liên kết.
- **Năng lượng liên kết (bond energy):** slide định nghĩa là năng lượng tỏa ra khi tạo liên kết nên mang dấu âm, H–H là −431 kJ/mol. Năng lượng để cắt đứt $D$ có cùng độ lớn, dấu dương.` },
      { h: 'Độ âm điện, liên kết ion và cộng hóa trị', r: [['l5', 13, 21]], m: r`**Độ âm điện (electronegativity)** là khả năng hút cặp electron chung về phía mình. F lớn nhất: 3.98.

$$\Delta\chi=\chi_B-\chi_A$$

- $\Delta\chi>1.7$: liên kết **ion**, ví dụ NaCl có $3.16-0.93=2.23$. Không có hướng, không bão hòa.
- $\Delta\chi<1.7$: liên kết **cộng hóa trị**. Bằng 0 thì không cực, khác 0 thì có cực.` },
      { h: 'Thuyết liên kết hóa trị (VB)', f: 'hhTheh2', r: [['l5', 22, 28]], m: r`1. Mỗi liên kết do hai electron độc thân **ngược spin** của hai nguyên tử ghép đôi, hai orbital xen phủ nhau.
2. Xen phủ càng nhiều liên kết càng bền.
3. Liên kết cộng hóa trị có hướng, có tính bão hòa, có thể có cực.

Hai electron cùng spin thì đẩy nhau, không tạo liên kết.` },
      { h: 'Hóa trị và liên kết cho nhận', r: [['l5', 30, 35]], m: r`**Hóa trị (valence)** bằng số electron độc thân. Nguyên tử có thể nhảy electron sang ô trống **cùng lớp** để có thêm electron độc thân:

- C: 2 electron độc thân, C∗ có 4, nên hóa trị 4.
- N không có 2d nên không có hóa trị 5. P có 3d trống nên có hóa trị 5.

**Liên kết cho nhận (donor–acceptor):** một bên góp cả cặp electron, bên kia góp ô trống. Ví dụ NH₃ + H⁺ → NH₄⁺. Tạo xong thì bốn liên kết N–H như nhau.` },
      { h: 'Liên kết σ', f: 'hhXichpi', r: [['l5', 36, 38]], m: r`Liên kết **σ** xen phủ dọc trục nối hai hạt nhân. Liên kết đơn luôn là σ.` },
      { h: 'Liên kết π', f: 'hhPi', r: [['l5', 36, 41]], m: r`Liên kết **π** xen phủ ở hai bên trục, yếu hơn σ.

| Liên kết | σ | π |
|---|---|---|
| đơn | 1 | 0 |
| đôi | 1 | 1 |
| ba | 1 | 2 |` },
      { h: 'Công thức Lewis', f: 'hhLewis', r: [['l5', 45, 52]], m: r`1. Đếm tổng electron hóa trị. Ion âm cộng thêm, ion dương bớt đi.
2. Nối nguyên tử giữa với các nguyên tử xung quanh bằng liên kết đơn.
3. Cho nguyên tử xung quanh đủ 8 electron (H đủ 2). Còn dư thì đặt vào nguyên tử giữa.
4. Nguyên tử giữa thiếu 8 thì chuyển cặp riêng bên ngoài thành liên kết đôi, ba.

Nguyên tố từ chu kỳ 3 có thể vượt 8 electron: PCl₅, SF₆. B thường chỉ có 6.` },
    ] },
    lh: { hook: 'Chỉ cần đếm liên kết σ và cặp electron riêng quanh nguyên tử giữa là ra kiểu lai hóa, hình dạng và góc.', p: [
      { h: 'Lai hóa là gì', r: [['l7', 1, 1]], m: r`**Lai hóa (hybridization)** là trộn các orbital của nguyên tử giữa thành những orbital mới giống hệt nhau. Orbital lai hóa xen phủ tốt hơn nên liên kết bền hơn.` },
      { h: 'Năm kiểu lai hóa', f: 'hhHinhhoc', r: [['l7', 2, 16]], m: r`| Kiểu | Trộn | Hình dạng | Góc | Ví dụ |
|---|---|---|---|---|
| sp | 1s + 1p | thẳng | 180° | BeCl₂ |
| sp² | 1s + 2p | tam giác phẳng | 120° | BF₃ |
| sp³ | 1s + 3p | tứ diện | 109.5° | CH₄ |
| sp³d | 1s + 3p + 1d | lưỡng chóp tam giác | 90°, 120° | PCl₅ |
| sp³d² | 1s + 3p + 2d | bát diện | 90°, 180° | SF₆ |` },
      { h: 'Cách đoán lai hóa', r: [['l7', 20, 25]], m: r`$$\text{tổng}=\text{số liên kết }\sigma+\text{số cặp electron riêng}$$

Tổng 2 là sp, 3 là sp², 4 là sp³, 5 là sp³d, 6 là sp³d². Liên kết đôi, ba chỉ đếm **một** σ.

Kiểu lai hóa cho hướng của các cặp electron. Hình dạng phân tử chỉ tính vị trí **nguyên tử**.` },
      { h: 'Ảnh hưởng của cặp electron riêng', f: 'hhCaprieng', r: [['l7', 17, 19]], m: r`Cặp riêng (lone pair) chiếm chỗ rộng hơn cặp liên kết, nên đẩy các liên kết lại gần nhau:

- CH₄ không có cặp riêng: 109.5°.
- NH₃ có 1 cặp: chóp tam giác, slide ghi 107°3'.
- H₂O có 2 cặp: góc, 104.5°.` },
      { h: 'Phân cực của phân tử', r: [['bt', 3, 3]], m: r`Mômen lưỡng cực (dipole moment) là tổng vectơ của các liên kết có cực và của cặp electron riêng. Slide không có phần này, app thêm để làm bài 41, 42.

- Phân tử đối xứng thì triệt tiêu, bằng 0: CO₂, BF₃, CF₄.
- Có cặp riêng ở nguyên tử giữa thì thường khác 0: H₂O, NH₃, SO₂.` },
    ] },
    mo: { hook: ko, p: [
      { h: 'Ý tưởng của thuyết MO', f: 'hhMo1', r: [['bt', 3, 3], ['ch', 736, 741]], m: r`Electron thuộc về **cả phân tử**, không thuộc riêng nguyên tử nào. Hai orbital nguyên tử (AO) tổ hợp thành hai orbital phân tử (MO):

- MO **liên kết** (bonding) có năng lượng thấp hơn: σ, π.
- MO **phản liên kết** (antibonding) có năng lượng cao hơn, thêm dấu sao: σ∗, π∗.

Điền electron vào MO cũng theo Pauli, vững bền và Hund.` },
      { h: 'Bậc liên kết và từ tính', r: [['bt', 3, 3], ['ch', 742, 744]], m: r`$$\text{bậc}=\frac{N_b-N_a}{2}$$

- Bậc lớn hơn 0 thì hạt tồn tại được. Bằng 0 thì không.
- Bậc càng cao thì liên kết càng bền, càng ngắn.
- Còn electron độc thân thì **thuận từ** (paramagnetic). Ghép đôi hết thì **nghịch từ** (diamagnetic).` },
      { h: 'Thứ tự MO của chu kỳ 2', f: 'hhMo2', r: [['bt', 3, 3], ['ch', 745, 747]], m: r`- **Li₂ tới N₂:** σ₂ₛ, σ∗₂ₛ, π₂ₚ, σ₂ₚ, π∗₂ₚ, σ∗₂ₚ.
- **O₂, F₂, Ne₂:** σ₂ₛ, σ∗₂ₛ, σ₂ₚ, π₂ₚ, π∗₂ₚ, σ∗₂ₚ.

Lớp 1 có σ₁ₛ và σ∗₁ₛ đều đầy nên triệt tiêu, chỉ cần đếm electron lớp ngoài cùng. Mức π chứa 4 electron, mức σ chứa 2.` },
      { h: 'Năng lượng ion hóa của phân tử', r: [['bt', 3, 3]], m: r`Bứt electron ở MO **liên kết** khó hơn bứt từ nguyên tử, vì MO này thấp hơn AO. Bứt electron ở MO **phản liên kết** thì dễ hơn.` },
      { h: 'Đọc bảng từ Li₂ tới F₂', r: [['ch', 747, 748]], m: r`| Phân tử | Bậc | Độ dài (pm) | Năng lượng (kJ/mol) | Từ tính |
|---|---|---|---|---|
| Li₂ | 1 | 267 | 104.6 | nghịch từ |
| B₂ | 1 | 159 | 288.7 | thuận từ |
| C₂ | 2 | 131 | 627.6 | nghịch từ |
| N₂ | 3 | 110 | 941.4 | nghịch từ |
| O₂ | 2 | 121 | 498.7 | thuận từ |
| F₂ | 1 | 142 | 156.9 | nghịch từ |

Bậc cao thì ngắn và bền. Bậc chỉ để so sánh, không tính ra được năng lượng.

**Ion:** xem electron thêm vào hay mất đi nằm ở MO nào.

- Mất electron ở MO liên kết: bậc giảm, như N₂ thành N₂⁺.
- Mất electron ở MO phản liên kết: bậc tăng, như O₂ thành O₂⁺.` },
    ] },
    nh: { hook: ko, p: [
      { h: 'Nguyên lý thứ nhất', r: [['bt', 3, 3], ['ch', 421, 428]], m: r`$$\Delta U=q+w$$

- $q>0$: hệ nhận nhiệt. $q<0$: hệ tỏa nhiệt.
- $w>0$: môi trường sinh công lên hệ. $w<0$: hệ sinh công.` },
      { h: 'Enthalpy và lượng chất', r: [['bt', 4, 4], ['ch', 431, 436]], m: r`Ở áp suất không đổi, nhiệt của phản ứng là $\Delta H$. Âm là tỏa nhiệt (exothermic), dương là thu nhiệt (endothermic).

$$Q=n\,\Delta H\qquad n=\frac mM$$

Đổi chiều quá trình thì đổi dấu: đông đặc là $-\Delta H$ của nóng chảy.` },
      { h: 'Nhiệt tạo thành và định luật Hess', f: 'hhHess', r: [['bt', 3, 5], ['ch', 450, 456]], m: r`**Nhiệt tạo thành chuẩn** $\Delta H_f^o$ là $\Delta H$ khi tạo 1 mol chất từ các đơn chất bền. Đơn chất bền có $\Delta H_f^o=0$.

$$\Delta H^o=\sum n\,\Delta H_f^o(\text{sản phẩm})-\sum n\,\Delta H_f^o(\text{chất đầu})$$

**Định luật Hess:** cộng các phương trình thì cộng $\Delta H$. Nhân phương trình với số nào thì nhân $\Delta H$ với số đó, đảo chiều thì đổi dấu.` },
      { h: 'Tính theo năng lượng liên kết', r: [['bt', 5, 5], ['ch', 661, 673]], m: r`$$\Delta H\approx\sum D(\text{đứt})-\sum D(\text{tạo thành})$$

Chỉ dùng khi mọi chất ở **thể khí**. Kết quả là gần đúng vì bảng cho giá trị trung bình. Chú ý: năng lượng liên kết lấy chất đầu **trừ** sản phẩm, ngược với nhiệt tạo thành.` },
      { h: 'Công giãn nở, ΔU và ΔH', r: [['ch', 423, 426], ['ch', 436, 439]], m: r`Khí nở ra ở áp suất ngoài không đổi:

$$w=-P\Delta V$$

Tính theo L·atm thì nhân 101.3 để ra J. Thể tích không đổi thì $w=0$.

Phản ứng có khí ở nhiệt độ $T$:

$$\Delta U=\Delta H-RT\Delta n$$

$\Delta n$ là số mol khí sau trừ trước, $R=8.314$ J/(mol·K). Số mol khí không đổi thì $\Delta U=\Delta H$.` },
      { h: 'Bảng nhiệt tạo thành hay dùng', r: [['ch', 1685, 1689]], m: r`Số liệu ở Appendix 2 của sách, 25 °C, kJ/mol.

| Chất | $\Delta H_f^o$ | Chất | $\Delta H_f^o$ |
|---|---|---|---|
| H₂O(l) | −285.8 | NH₃(g) | −46.3 |
| H₂O(g) | −241.8 | NO(g) | 90.4 |
| CO₂(g) | −393.5 | NO₂(g) | 33.85 |
| CO(g) | −110.5 | SO₂(g) | −296.4 |
| CH₄(g) | −74.85 | HCl(g) | −92.3 |
| CaCO₃(s) | −1206.9 | HF(g) | −271.6 |
| CaO(s) | −635.6 | H(g) | 218.2 |

Để ý thể của nước: H₂O(l) và H₂O(g) khác nhau 44 kJ/mol.` },
    ] },
    en: { hook: ko, p: [
      { h: 'Entropy', r: [['bt', 6, 6], ['ch', 1240, 1250]], m: r`Entropy $S$ đo độ hỗn loạn của hệ. Khí > lỏng > rắn, nóng > lạnh, nhiều mol khí > ít mol khí.

$$\Delta S^o=\sum n\,S^o(\text{sản phẩm})-\sum n\,S^o(\text{chất đầu})$$

Khác với nhiệt tạo thành, $S^o$ của đơn chất **khác 0**.` },
      { h: 'Năng lượng Gibbs', f: 'hhGibbs', r: [['bt', 6, 6], ['ch', 1256, 1262]], m: r`$$\Delta G=\Delta H-T\Delta S$$

$\Delta G<0$ thì tự xảy ra, $\Delta G=0$ là cân bằng, $\Delta G>0$ thì không tự xảy ra. $T$ tính bằng K, nhớ đổi $\Delta S$ từ J ra kJ.

| $\Delta H$ | $\Delta S$ | Tự xảy ra |
|---|---|---|
| âm | dương | ở mọi nhiệt độ |
| dương | âm | không bao giờ |
| âm | âm | ở nhiệt độ thấp |
| dương | dương | ở nhiệt độ cao |` },
      { h: 'Nhiệt độ đổi chiều', r: [['ch', 1263, 1266]], m: r`Khi $\Delta H$ và $\Delta S$ cùng dấu, phản ứng đổi chiều ở nhiệt độ làm $\Delta G=0$:

$$T=\frac{\Delta H}{\Delta S}$$

Cùng dương thì tự xảy ra **trên** nhiệt độ này, cùng âm thì tự xảy ra **dưới** nhiệt độ này. Ví dụ nung CaCO₃: $177800/160.5=1108$ K, khoảng 835 °C.` },
      { h: 'Tính ΔG° từ bảng', r: [['ch', 1259, 1262]], m: r`$$\Delta G^o=\sum n\,\Delta G_f^o(\text{sản phẩm})-\sum n\,\Delta G_f^o(\text{chất đầu})$$

Đơn chất bền có $\Delta G_f^o=0$, giống nhiệt tạo thành.` },
      { h: 'ΔG và hằng số cân bằng', r: [['ch', 1268, 1274]], m: r`$$\Delta G=\Delta G^o+RT\ln Q$$

Lúc cân bằng $\Delta G=0$ và $Q=K$ nên

$$\Delta G^o=-RT\ln K$$

- $K>1$ thì $\Delta G^o<0$: nhiều sản phẩm.
- $K=1$ thì $\Delta G^o=0$.
- $K<1$ thì $\Delta G^o>0$: nhiều chất đầu.

$\Delta G^o$ chỉ cho biết $K$. Muốn biết phản ứng đang chạy chiều nào thì xét $\Delta G$.` },
    ] },
    cb: { hook: ko, p: [
      { h: 'Hằng số cân bằng', f: 'hhCanbang', r: [['bt', 6, 6], ['ch', 1011, 1022]], m: r`Với phản ứng $a\text{A}+b\text{B}⇌ c\text{C}+d\text{D}$:

$$K_c=\frac{[\text{C}]^c[\text{D}]^d}{[\text{A}]^a[\text{B}]^b}$$

$$K_p=K_c(RT)^{\Delta n}$$

- Không viết chất **rắn** và chất lỏng nguyên chất.
- $\Delta n$ là số mol khí sau trừ số mol khí trước. Áp suất tính bằng atm thì $R=0.0821$.
- Đảo chiều phản ứng thì $K$ thành $1/K$.
- Đề cho số mol thì chia cho thể tích trước.` },
      { h: 'Đoán chiều phản ứng', r: [['bt', 6, 6], ['ch', 1033, 1035]], m: r`Thay nồng độ lúc đầu vào biểu thức $K_c$, gọi là $Q$:

- $Q<K_c$: chạy theo chiều thuận.
- $Q=K_c$: đang cân bằng.
- $Q>K_c$: chạy theo chiều nghịch.` },
      { h: 'Lập bảng tính nồng độ', r: [['bt', 6, 7], ['ch', 1035, 1040]], m: r`Viết ba dòng: **ban đầu, thay đổi, cân bằng**. Gọi phần thay đổi là $x$, nhân với hệ số của từng chất. Thay dòng cân bằng vào $K_c$ rồi giải $x$, bỏ nghiệm làm nồng độ âm.

**Nguyên lý Le Chatelier:** thêm một chất thì cân bằng chuyển về phía làm giảm chất đó. $K$ chỉ đổi khi đổi **nhiệt độ**.` },
      { h: 'K đổi theo cách viết phương trình', r: [['ch', 1022, 1027]], m: r`- Đảo chiều: $K'=1/K$.
- Nhân hệ số với $n$: $K'=K^n$. Chia đôi hệ số thì lấy căn.
- Cộng hai phương trình: $K=K_1K_2$.` },
      { h: 'Bảng Le Chatelier', r: [['ch', 1040, 1050]], m: r`| Thay đổi | Cân bằng chuyển về | $K$ |
|---|---|---|
| thêm một chất | phía dùng bớt chất đó | không đổi |
| tăng áp suất, giảm thể tích | phía ít mol khí hơn | không đổi |
| tăng nhiệt độ, phản ứng thu nhiệt | phải | tăng |
| tăng nhiệt độ, phản ứng tỏa nhiệt | trái | giảm |
| thêm xúc tác | không chuyển, chỉ tới nhanh hơn | không đổi |

Thêm hoặc bớt chất rắn không làm cân bằng chuyển.` },
    ] },
    ab: { hook: ko, p: [
      { h: 'Axit, bazơ theo Brønsted', r: [['bt', 7, 7], ['ch', 1078, 1080]], m: r`- **Axit** cho H⁺, **bazơ** nhận H⁺. Chất vừa cho vừa nhận được thì lưỡng tính, ví dụ H₂O, HCO₃⁻.
- Axit cho H⁺ xong thành bazơ liên hợp: NH₄⁺ và NH₃ là một cặp.` },
      { h: 'pH và tích số ion của nước', f: 'hhpH', r: [['bt', 7, 7], ['ch', 1081, 1089]], m: r`$$K_w=[\text{H}^+][\text{OH}^-]=10^{-14}$$

$$\text{pH}=-\log[\text{H}^+]\qquad \text{pH}+\text{pOH}=14$$

Axit mạnh phân ly hết nên $[\text{H}^+]$ bằng nồng độ axit.` },
      { h: 'Axit yếu', r: [['bt', 7, 7], ['ch', 1099, 1106]], m: r`$$K_a=\frac{[\text{H}^+][\text{A}^-]}{[\text{HA}]}$$

$$[\text{H}^+]\approx\sqrt{K_aC}$$

Công thức gần đúng dùng khi điện ly dưới 5%. Nếu lớn hơn thì giải phương trình bậc hai $x^2+K_ax-K_aC=0$.

$$\alpha=\frac{[\text{H}^+]}{C}\cdot100\%$$` },
      { h: 'Muối và bazơ yếu', r: [['bt', 7, 7], ['ch', 1106, 1112]], m: r`$$K_aK_b=K_w$$

$$[\text{OH}^-]\approx\sqrt{K_bC}$$

Muối của axit yếu và bazơ mạnh như CH₃COONa cho môi trường bazơ. Muối lưỡng tính như NaHCO₃:

$$\text{pH}\approx\frac12(\text{p}K_{a1}+\text{p}K_{a2})$$` },
      { h: 'Dung dịch đệm', r: [['bt', 7, 7], ['ch', 1160, 1168]], m: r`Dung dịch đệm (buffer) có cả axit yếu và bazơ liên hợp, pH ít đổi khi thêm axit hoặc bazơ:

$$\text{pH}=\text{p}K_a+\log\frac{[\text{bazơ}]}{[\text{axit}]}$$` },
      { h: 'Axit mạnh, bazơ mạnh cần thuộc', r: [['ch', 1092, 1096]], m: r`- **Axit mạnh:** HCl, HBr, HI, HNO₃, HClO₄, H₂SO₄ (chỉ nấc một).
- **Bazơ mạnh:** NaOH, KOH, Ba(OH)₂. Mỗi Ba(OH)₂ cho 2 OH⁻.

Axit càng mạnh thì bazơ liên hợp càng yếu.` },
      { h: 'Axit nhiều nấc', r: [['ch', 1112, 1118]], m: r`$K_{a1}$ lớn hơn $K_{a2}$ rất nhiều, nên tính pH chỉ cần nấc một. Với axit yếu hai nấc H₂A:

$$[\text{H}^+]\approx[\text{HA}^-]\approx\sqrt{K_{a1}C}$$

$$[\text{A}^{2-}]\approx K_{a2}$$

H₂SO₄ là ngoại lệ: nấc một phân ly hết, nấc hai phải giải phương trình bậc hai.` },
      { h: 'Muối nào cho axit, muối nào cho bazơ', r: [['ch', 1122, 1130]], m: r`| Muối của | Ví dụ | pH |
|---|---|---|
| axit mạnh, bazơ mạnh | NaCl, KNO₃ | khoảng 7 |
| axit yếu, bazơ mạnh | CH₃COONa, KNO₂ | lớn hơn 7 |
| axit mạnh, bazơ yếu | NH₄Cl | nhỏ hơn 7 |
| axit yếu, bazơ yếu | NH₄NO₂, NH₄CN | so $K_a$ với $K_b$ |
| ion kim loại nhỏ, điện tích lớn | AlCl₃, Cr(NO₃)₃ | nhỏ hơn 7 |` },
      { h: 'Thêm axit, bazơ vào dung dịch đệm', r: [['ch', 1165, 1169]], m: r`Thêm $x$ mol bazơ mạnh thì axit giảm $x$, bazơ liên hợp tăng $x$. Thêm axit mạnh thì ngược lại. Tính lại số mol rồi mới thay vào công thức đệm.

Pha đệm thì chọn axit có p$K_a$ gần pH cần có. Đệm tốt khi tỉ số hai nồng độ từ 0.1 tới 10.` },
    ] },
    kt: { hook: ko, p: [
      { h: 'Tích số tan và độ tan', r: [['bt', 7, 7], ['ch', 1185, 1193]], m: r`Với chất ít tan $\text{A}_m\text{B}_n$:

$$K_{sp}=[\text{A}]^m[\text{B}]^n$$

Độ tan $s$ (mol/L) là số mol tan trong 1 lít.

- Kiểu 1:1 như AgCl: $K_{sp}=s^2$ nên $s=\sqrt{K_{sp}}$.
- Kiểu 1:2 như Ca(OH)₂: $K_{sp}=s(2s)^2=4s^3$.

Muốn ra g/L thì nhân $s$ với khối lượng mol.` },
      { h: 'Khi nào có kết tủa', r: [['bt', 7, 7], ['ch', 1193, 1195]], m: r`Tính tích ion $Q$ sau khi trộn (nhớ chia cho **thể tích tổng**):

- $Q<K_{sp}$: chưa bão hòa, không kết tủa.
- $Q>K_{sp}$: có kết tủa.` },
      { h: 'Hiệu ứng ion chung', r: [['bt', 7, 7], ['ch', 1199, 1201]], m: r`Dung dịch đã có sẵn một ion của chất đó thì độ tan **giảm** mạnh. Nếu có sẵn nồng độ $C$ của ion chung thì $s\approx K_{sp}/C$ với chất kiểu 1:1.` },
      { h: 'Đổi giữa tích số tan và độ tan', r: [['ch', 1189, 1193]], m: r`| Kiểu chất | Ví dụ | $K_{sp}$ | $s$ |
|---|---|---|---|
| 1:1 | AgCl, BaSO₄ | $s^2$ | $\sqrt{K_{sp}}$ |
| 1:2 hoặc 2:1 | CaF₂, Ag₂CO₃ | $4s^3$ | $\sqrt[3]{K_{sp}/4}$ |
| 3:1 | Ag₃PO₄, Fe(OH)₃ | $27s^4$ | $\sqrt[4]{K_{sp}/27}$ |

Chỉ so sánh độ tan bằng $K_{sp}$ khi hai chất cùng kiểu. Khác kiểu thì phải tính $s$.` },
      { h: 'pH ảnh hưởng tới độ tan', r: [['ch', 1201, 1204]], m: r`Hydroxide như Fe(OH)₂ tan nhiều hơn trong axit, vì H⁺ lấy bớt OH⁻:

$$s=\frac{K_{sp}}{[\text{OH}^-]^2}$$

Muối có anion là bazơ như CaCO₃, BaF₂ cũng tan nhiều hơn trong axit. AgCl thì không đổi, vì Cl⁻ không nhận H⁺.` },
    ] },
  });
  /* [mã, tên, công thức, ghi chú, dùng khi nào, 1 là cốt lõi] */
  STUDY.formulas('BDHHDC', {
    nt: [['nt1', 'Năng lượng photon', r`E=h\nu=\frac{hc}{\lambda}`, 'Đổi nm ra m trước khi thay số.', 'Cho bước sóng, hỏi năng lượng hoặc ngược lại', 1],
      ['nt2', 'Mức năng lượng Bohr', r`E_n=-\frac{R_HZ^2}{n^2}`, r`H có $Z=1$.`, 'Nguyên tử, ion có một electron', 1],
      ['nt3', 'Chuyển mức của H', r`|\Delta E|=R_H\left|\frac1{n_f^2}-\frac1{n_i^2}\right|`, '', 'Hỏi bước sóng vạch quang phổ', 1],
      ['nt4', 'Số khối', r`A=Z+N`, '', 'Tìm số proton, nơtron', 0]],
    lt: [['lt1', 'Bước sóng và tần số', r`\lambda\nu=c`, '', 'Đổi giữa bước sóng và tần số', 1],
      ['lt2', 'Bước sóng de Broglie', r`\lambda=\frac h{mv}`, 'Khối lượng tính bằng kg.', 'Hỏi bước sóng của hạt đang chuyển động', 1],
      ['lt3', 'Nguyên lý bất định', r`\Delta x\cdot\Delta v_x\ge\frac hm`, 'Dạng ghi trong slide.', 'Câu hỏi lý thuyết', 0],
      ['lt4', 'Số orbital, số electron của một lớp', r`n^2,\quad 2n^2`, r`Phân lớp $l$ có $2l+1$ orbital.`, 'Đếm orbital, đếm electron', 1]],
    ce: [['ce1', 'Điện tích hạt nhân hiệu dụng', r`Z_{eff}=Z-\sigma`, '', 'Giải thích hiệu ứng chắn', 1],
      ['ce2', 'Thứ tự điền electron', r`n+l`, r`Nhỏ điền trước, bằng nhau thì $n$ nhỏ trước.`, 'Viết cấu hình electron', 1]],
    bt: [['bt1', 'Năng lượng ion hóa thứ nhất', r`I_1=R_H\frac{Z_{eff}^2}{n^2}`, 'Tính cho một nguyên tử, nhân số Avogadro để ra J/mol.', 'Giải thích xu hướng, ion một electron', 1]],
    lk: [['lk1', 'Hiệu độ âm điện', r`\Delta\chi=\chi_B-\chi_A`, 'Lớn hơn 1,7 là ion.', 'Phân loại liên kết', 1],
      ['lk2', 'Năng lượng liên kết trung bình', r`\bar D=\frac{D_1+D_2+D_3}{3}`, 'Cắt lần lượt từng liên kết giống nhau.', 'Phân tử có nhiều liên kết giống nhau', 0]],
    lh: [['lh1', 'Đoán kiểu lai hóa', r`N_\sigma+N_{lp}`, 'Tổng 2 là sp, 3 là sp², 4 là sp³, 5 là sp³d, 6 là sp³d².', 'Mọi câu hỏi lai hóa', 1]],
    mo: [['mo1', 'Bậc liên kết', r`\text{bậc}=\frac{N_b-N_a}2`, 'Bằng 0 thì không tồn tại.', 'Mọi câu hỏi thuyết MO', 1]],
    nh: [['nh1', 'Nguyên lý thứ nhất', r`\Delta U=q+w`, 'Hệ nhận thì dương.', 'Cho nhiệt và công', 1],
      ['nh2', 'Nhiệt theo lượng chất', r`Q=n\,\Delta H=\frac mM\Delta H`, '', 'Đề cho khối lượng', 1],
      ['nh3', 'Tính từ nhiệt tạo thành', r`\begin{aligned}\Delta H^o&=\sum n\Delta H_f^o(\text{sp})\\&-\sum n\Delta H_f^o(\text{cđ})\end{aligned}`, 'Đơn chất bền bằng 0.', 'Có bảng nhiệt tạo thành', 1],
      ['nh4', 'Tính từ năng lượng liên kết', r`\Delta H\approx\sum D_{\text{đứt}}-\sum D_{\text{tạo}}`, 'Mọi chất ở thể khí.', 'Có bảng năng lượng liên kết', 1],
      ['nh5', 'Công giãn nở của khí', r`w=-P\Delta V`, '1 L·atm = 101,3 J.', 'Khí nở ra hay bị nén ở áp suất không đổi', 0],
      ['nh6', 'Nội năng và enthalpy', r`\Delta U=\Delta H-RT\Delta n`, r`Đổi $RT\Delta n$ từ J ra kJ.`, 'Phản ứng có số mol khí thay đổi', 1]],
    en: [['en1', 'Biến thiên entropy', r`\begin{aligned}\Delta S^o&=\sum nS^o(\text{sp})\\&-\sum nS^o(\text{cđ})\end{aligned}`, 'Đơn chất cũng có entropy.', 'Có bảng entropy', 1],
      ['en2', 'Năng lượng Gibbs', r`\Delta G=\Delta H-T\Delta S`, 'Âm là tự xảy ra.', 'Hỏi phản ứng có tự xảy ra không', 1],
      ['en3', 'Nhiệt độ đổi chiều', r`T=\frac{\Delta H}{\Delta S}`, 'Chỉ khi hai đại lượng cùng dấu.', 'Hỏi từ nhiệt độ nào thì tự xảy ra', 1],
      ['en4', 'Năng lượng Gibbs từ bảng', r`\begin{aligned}\Delta G^o&=\sum n\Delta G_f^o(\text{sp})\\&-\sum n\Delta G_f^o(\text{cđ})\end{aligned}`, 'Đơn chất bền bằng 0.', 'Có bảng năng lượng Gibbs tạo thành', 1],
      ['en5', 'Năng lượng Gibbs và hằng số cân bằng', r`\Delta G^o=-RT\ln K`, r`Lúc chưa cân bằng: $\Delta G=\Delta G^o+RT\ln Q$.`, 'Đổi giữa hằng số cân bằng và năng lượng Gibbs', 1]],
    cb: [['cb1', 'Hằng số cân bằng', r`K_c=\frac{[\text{C}]^c[\text{D}]^d}{[\text{A}]^a[\text{B}]^b}`, 'Không viết chất rắn.', 'Mọi bài cân bằng', 1],
      ['cb2', 'Đổi giữa hai hằng số', r`K_p=K_c(RT)^{\Delta n}`, r`Áp suất atm thì $R=0.0821$.`, 'Đề cho áp suất', 1],
      ['cb3', 'Nhân hệ số phương trình', r`K'=K^n`, r`Đảo chiều thì $n=-1$, chia đôi thì $n=1/2$.`, 'Phương trình viết khác đi', 0]],
    ab: [['ab1', 'pH', r`\text{pH}=-\log[\text{H}^+]`, r`$\text{pH}+\text{pOH}=14$.`, 'Mọi bài pH', 1],
      ['ab2', 'Tích số ion của nước', r`[\text{H}^+][\text{OH}^-]=10^{-14}`, 'Ở 25 °C.', 'Đổi giữa hai nồng độ', 1],
      ['ab3', 'Axit yếu', r`[\text{H}^+]\approx\sqrt{K_aC}`, 'Dùng khi điện ly dưới 5%.', 'pH của axit yếu', 1],
      ['ab4', 'Bazơ yếu, muối', r`[\text{OH}^-]\approx\sqrt{K_bC},\quad K_b=\frac{K_w}{K_a}`, '', 'pH của muối như CH₃COONa', 1],
      ['ab5', 'Dung dịch đệm', r`\text{pH}=\text{p}K_a+\log\frac{[\text{bazơ}]}{[\text{axit}]}`, '', 'Có cả axit yếu và bazơ liên hợp', 1],
      ['ab6', 'Muối lưỡng tính', r`\text{pH}\approx\frac{\text{p}K_{a1}+\text{p}K_{a2}}2`, '', 'NaHCO₃ và các muối tương tự', 0],
      ['ab7', 'Nấc hai của axit yếu', r`[\text{A}^{2-}]\approx K_{a2}`, 'Không dùng cho H₂SO₄.', 'Hỏi nồng độ ion của nấc hai', 0]],
    kt: [['kt1', 'Tích số tan', r`K_{sp}=[\text{A}]^m[\text{B}]^n`, '', 'Chất ít tan', 1],
      ['kt2', 'Độ tan của chất kiểu 1:1', r`s=\sqrt{K_{sp}}`, r`Có ion chung nồng độ $C$ thì $s\approx K_{sp}/C$.`, 'AgCl, AgBr', 1],
      ['kt3', 'Độ tan của chất kiểu 1:2', r`s=\sqrt[3]{\frac{K_{sp}}4}`, r`Vì $K_{sp}=4s^3$.`, 'CaF₂, PbBr₂, Ca(OH)₂', 1]],
  });
}
