/* Tự luận môn Hóa học đại cương (BDHHDC): câu lý thuyết theo slide, ví dụ của slide và 81 bài trong tệp exercises-2020-hust. Nạp sau bd-hhdc-hinh.js.
   Đề viết lại bằng lời của app, chỉ giữ số liệu. Tài liệu không kèm đáp án, lời giải do app soạn, số liệu đã tính lại bằng máy. Không đổi id.
   Tệp đề in trùng số 31 và 32 ở Part 1: bài in sau có id a31b, a32b. Hình đề (hha4) và hình lời giải (hha27D) tự gắn vào, xem hàm B. */
{
  const T = STUDY.dam.r;
  const FN = { l1: 'Lecture 1', l2: 'Lecture 2', l3: 'Lecture 3_4', l5: 'Lecture 5_6', l7: 'Lectures 7' };
  const end = '\n\n*Lời giải do app soạn, số liệu đã tính lại bằng máy.*';
  /* Lý thuyết: L(số, chủ đề, tên, tệp, trang, câu hỏi, trả lời, hình). Tệp rỗng là phần không có slide. */
  const L = (k, t, n, f, p, q, a, h) => ({ id: 'ly-' + k, t, n, min: 8, s: f ? `Lý thuyết, ${FN[f]}, trang ${p}` : 'Lý thuyết, phần thầy chưa gửi slide', q, a: (h ? `{{fig:hh${h}}}\n\n` : '') + a + (f ? '\n\n*Câu trả lời do app soạn theo slide.*' : '\n\n*Câu trả lời do app soạn, nên so lại với vở ghi.*') });
  const src = i => i[0] === 's' ? { sl1: 'Ví dụ 2 trong Lecture 3_4, trang 23', sl2: 'Ví dụ 2 trong Lecture 3_4, trang 47', sl3: 'Câu hỏi trong Lecture 3_4, trang 56' }[i] : i[0] === 'a' ? `Bài tập về nhà, Part 1, bài ${parseInt(i.slice(1))}` + (i.endsWith('b') ? ' (số bị in trùng, trang 3)' : '') : `Bài tập về nhà, Part II, bài ${i.slice(1)}`;
  /* Bài tập: B(mã, chủ đề, tên, phút, đề, lời giải, h hình dùng chung với bài khác) */
  const B = (i, t, n, min, q, a, h = i) => { const f = STUDY.fig, k = 'hh' + h; return { id: i, t, n, min, s: src(i), q: (f['hh' + i] ? `{{fig:hh${i}}}\n\n` : '') + q, a: (f[k + 'D'] ? `{{fig:${k}D}}\n\n` : '') + a + end }; };

  STUDY.essay('BDHHDC', [

  /* ===== Lý thuyết ===== */
  L(1, 'nt', 'Các mô hình nguyên tử trước Bohr', 'l1', '5 đến 15', T`Nêu ý chính của thuyết Dalton, mô hình Thomson và mô hình Rutherford. Thí nghiệm bắn hạt α cho biết điều gì?`,
  T`- **Dalton:** vật chất gồm các nguyên tử không chia được. Nguyên tử của cùng một nguyên tố thì giống nhau.
- **Thomson:** nguyên tử có electron mang điện âm, nằm rải trong một khối điện dương.
- **Rutherford:** điện tích dương và gần hết khối lượng tập trung ở **hạt nhân** rất nhỏ, electron ở xung quanh.

Thí nghiệm: phần lớn hạt α đi thẳng qua lá vàng nên nguyên tử gần như rỗng. Một số ít bị lệch mạnh hoặc bật lại vì gặp hạt nhân nhỏ, nặng, tích điện dương.`, 'Rutherford'),
  L(2, 'nt', 'Số hiệu nguyên tử, số khối, đồng vị', 'l1', '16 đến 18', T`Định nghĩa số hiệu nguyên tử, số khối, đồng vị. Cho ví dụ.`,
  T`- **Số hiệu nguyên tử** $Z$ là số proton trong hạt nhân. Mọi nguyên tử của một nguyên tố có cùng $Z$.
- **Số khối** $A=Z+N$ là tổng số proton và nơtron.
- **Đồng vị** là các nguyên tử cùng $Z$ nhưng khác $A$, tức là khác số nơtron.

Ví dụ: ¹²C có 6 proton, 6 nơtron. ¹³C có 6 proton, 7 nơtron. ¹⁴C có 6 proton, 8 nơtron.`),
  L(3, 'nt', 'Thuyết Bohr và quang phổ của hydro', 'l1', '19 đến 25', T`Nêu các tiên đề của Bohr. Thuyết Bohr giải thích quang phổ vạch của hydro thế nào? Nêu ba dãy vạch.`,
  T`**Tiên đề:** electron chỉ ở trên những quỹ đạo nhất định, mỗi quỹ đạo có một mức năng lượng $E_n=-R_H/n^2$. Khi chuyển mức, electron hấp thụ hoặc phát ra đúng phần chênh lệch $|\Delta E|=h\nu$.

**Giải thích:** electron đang ở mức cao rơi xuống mức thấp thì phát một photon. Vì các mức là rời rạc nên chỉ có những bước sóng nhất định, thành các vạch riêng.

**Ba dãy:** Lyman rơi về $n=1$ (tử ngoại), Balmer rơi về $n=2$ (nhìn thấy và tử ngoại), Paschen rơi về $n=3$ (hồng ngoại).`, 'Bohr'),
  L(4, 'lt', 'Hạn chế của thuyết Bohr, tính sóng của electron', 'l2', '1, 6 đến 9', T`Thuyết Bohr có hạn chế gì? Trình bày giả thuyết de Broglie và nguyên lý bất định Heisenberg.`,
  T`**Hạn chế:** chỉ đúng cho hạt có một electron, không giải thích được nguyên tử nhiều electron, và không tính tới tính sóng của electron.

**De Broglie:** mọi hạt đang chuyển động đều có tính sóng, bước sóng $\lambda=h/(mv)$. Hạt càng nhẹ thì tính sóng càng rõ.

**Heisenberg:** không thể xác định chính xác cùng lúc vị trí và vận tốc của electron, $\Delta x\cdot\Delta v_x\ge h/m$. Vì vậy không thể nói electron đi trên một quỹ đạo cụ thể, chỉ nói được **xác suất** gặp nó.`),
  L(5, 'lt', 'Hàm sóng, orbital nguyên tử', 'l2', '10 đến 21', T`Hàm sóng $\psi$ và bình phương $\psi^2$ có ý nghĩa gì? Orbital nguyên tử là gì, khác quỹ đạo Bohr ở đâu?`,
  T`- $\psi$ là nghiệm của phương trình Schrödinger $H\psi=E\psi$, mô tả trạng thái của electron.
- $\psi^2$ cho biết xác suất gặp electron tại một điểm trong không gian.
- **Orbital** là hàm sóng ứng với một bộ ba số $n$, $l$, $m_l$, thường vẽ thành vùng hay gặp electron.
- Quỹ đạo Bohr là đường đi xác định. Orbital chỉ là vùng xác suất, không phải đường đi.`),
  L(6, 'lt', 'Bốn số lượng tử', 'l2', '19 đến 36', T`Nêu tên, giá trị và ý nghĩa của bốn số lượng tử. Một lớp có bao nhiêu orbital, chứa tối đa bao nhiêu electron?`,
  T`| Số lượng tử | Giá trị | Ý nghĩa |
|---|---|---|
| chính $n$ | 1, 2, 3... | năng lượng, kích thước orbital |
| phụ $l$ | 0 tới $n-1$ | hình dạng: 0 là s, 1 là p, 2 là d, 3 là f |
| từ $m_l$ | $-l$ tới $+l$ | hướng trong không gian |
| spin $m_s$ | $+\frac12$, $-\frac12$ | chiều spin của electron |

Lớp $n$ có $n^2$ orbital, mỗi orbital chứa 2 electron nên tối đa $2n^2$ electron.`),
  L(7, 'ce', 'Hiệu ứng chắn và hiệu ứng xâm nhập', 'l3', '12 đến 16', T`Vì sao trong nguyên tử nhiều electron, các phân lớp cùng một lớp lại có năng lượng khác nhau?`,
  T`Do hai hiệu ứng:

- **Chắn:** electron bên trong che bớt lực hút của hạt nhân, electron bên ngoài chỉ chịu $Z_{eff}=Z-\sigma$.
- **Xâm nhập:** electron ngoài có lúc vào sát hạt nhân. Mức xâm nhập giảm dần ns > np > nd > nf.

Electron s xâm nhập nhiều nhất, bị che ít nhất, chịu $Z_{eff}$ lớn nhất nên năng lượng thấp nhất. Vì vậy ns < np < nd < nf.

Nguyên tử H chỉ có một electron, không có hiệu ứng chắn, nên các orbital cùng $n$ có năng lượng bằng nhau.`),
  L(8, 'ce', 'Pauli, vững bền, Hund', 'l3', '17 đến 22', T`Phát biểu nguyên lý Pauli, nguyên lý vững bền, quy tắc Hund. Áp dụng cho N (Z = 7).`,
  T`1. **Pauli:** trong một nguyên tử không có hai electron nào có cùng cả bốn số lượng tử. Suy ra mỗi orbital chứa nhiều nhất 2 electron ngược spin.
2. **Vững bền:** electron điền vào orbital có năng lượng thấp trước.
3. **Hund:** trong một phân lớp, cách xếp bền nhất là cách có nhiều electron cùng chiều spin nhất.

N: 1s²2s²2p³. Ba electron 2p nằm ở ba ô riêng, cùng chiều.`, 'Hund'),
  L(9, 'bt', 'Cấu tạo bảng tuần hoàn', 'l3', '24 đến 38', T`Chu kỳ, nhóm A, nhóm B được xác định từ cấu hình electron thế nào?`,
  T`- **Chu kỳ** bằng số lớp electron, tức $n$ lớn nhất.
- **Nhóm A:** electron cuối điền vào s hoặc p. Số nhóm bằng số electron lớp ngoài cùng.
- **Nhóm B:** electron cuối điền vào d hoặc f. Cộng electron của $(n-1)$d và ns: từ 3 tới 7 là số nhóm, bằng 8, 9, 10 là VIIIB. Nếu d đã đầy 10 thì IB hoặc IIB theo số electron ns.

Cr viết là 4s¹3d⁵ và Cu là 4s¹3d¹⁰, vì phân lớp d nửa đầy hoặc đầy thì bền hơn.`, 'Bang'),
  L(10, 'bt', 'Năng lượng ion hóa', 'l3', '39 đến 47', T`Năng lượng ion hóa là gì? Nó thay đổi thế nào trong một chu kỳ, trong một nhóm A? Nêu và giải thích hai chỗ bất thường ở chu kỳ 2.`,
  T`**Định nghĩa:** năng lượng ít nhất để bứt một electron khỏi nguyên tử ở thể khí, trạng thái cơ bản. Luôn dương.

**Trong chu kỳ:** từ trái sang phải, $Z_{eff}$ tăng mà số lớp không đổi, nên $I_1$ tăng.

**Trong nhóm A:** từ trên xuống, $n$ tăng, electron ở xa hạt nhân hơn, nên $I_1$ giảm.

**Bất thường:**
- Be (2s²) > B (2s²2p¹): electron 2p của B ở mức cao hơn 2s và bị 2s² che, dễ bứt hơn.
- N (2p³) > O (2p⁴): 2p³ nửa đầy, bền. O có một ô ghép đôi, hai electron đẩy nhau nên dễ mất một.`, 'I1'),
  L(11, 'bt', 'Ái lực electron, kim loại và phi kim', 'l3', '48 đến 58', T`Ái lực electron là gì? Tính kim loại, tính phi kim thay đổi thế nào trong bảng tuần hoàn? Số oxi hóa cao nhất bằng gì?`,
  T`- **Ái lực electron:** năng lượng kèm theo khi nguyên tử ở thể khí nhận thêm một electron. Tỏa nhiệt thì mang dấu âm. Halogen có giá trị âm nhiều nhất, ví dụ Cl là −349 kJ/mol.
- **Tính kim loại** là khả năng nhường electron, **tính phi kim** là khả năng nhận electron.
- Trong chu kỳ, từ trái sang phải: tính kim loại giảm, tính phi kim tăng. Trong nhóm A, từ trên xuống: ngược lại.
- Số oxi hóa dương cao nhất bằng số nhóm, trừ F, O và các nguyên tố nhóm IB, VIIIB.`, 'Xuthe'),
  L(12, 'lk', 'Các thông số của liên kết', 'l5', '3 đến 12', T`Nêu bốn thông số đặc trưng cho liên kết hóa học. Bậc liên kết liên quan thế nào với độ dài và năng lượng liên kết?`,
  T`1. **Độ dài liên kết:** khoảng cách giữa hai hạt nhân.
2. **Góc liên kết:** góc tạo bởi hai liên kết ở cùng một nguyên tử.
3. **Bậc liên kết:** số liên kết giữa hai nguyên tử.
4. **Năng lượng liên kết:** năng lượng kèm theo khi tạo liên kết. Slide ghi dấu âm: H–H là −431, N≡N là −942 kJ/mol.

Bậc càng cao thì liên kết càng **ngắn** và càng **bền**.`),
  L(13, 'lk', 'Độ âm điện, liên kết ion và cộng hóa trị', 'l5', '13 đến 21', T`Độ âm điện là gì? Dựa vào hiệu độ âm điện thì phân loại liên kết thế nào? Xét NaCl và HCl (Na 0.93, H 2.2, Cl 3.16).`,
  T`**Độ âm điện** là khả năng của nguyên tử hút cặp electron chung về phía mình. F lớn nhất, bằng 3.98.

- $\Delta\chi>1.7$: liên kết ion, do lực hút giữa ion dương và ion âm. Không có hướng, không bão hòa.
- $\Delta\chi<1.7$: liên kết cộng hóa trị. Khác 0 thì có cực, bằng 0 thì không cực.

NaCl: $3.16-0.93=2.23>1.7$, liên kết ion.

HCl: $3.16-2.2=0.96<1.7$, cộng hóa trị có cực, cặp electron lệch về Cl.`),
  L(14, 'lk', 'Thuyết liên kết hóa trị VB', 'l5', '22 đến 28', T`Nêu các luận điểm của thuyết VB. Giải thích sự tạo thành phân tử H₂.`,
  T`1. Liên kết cộng hóa trị do hai electron độc thân, **ngược spin**, của hai nguyên tử ghép đôi.
2. Hai orbital xen phủ nhau. Xen phủ càng nhiều, liên kết càng bền.
3. Liên kết có hướng, theo phía xen phủ nhiều nhất.

**H₂:** hai nguyên tử H xa nhau thì chưa tương tác. Lại gần, nếu hai electron ngược spin thì thế năng giảm, thấp nhất khi hai hạt nhân cách nhau 74 pm. Lúc đó hệ tỏa năng lượng và liên kết hình thành. Gần hơn nữa thì hai hạt nhân đẩy nhau, thế năng tăng vọt. Hai electron cùng spin thì luôn đẩy nhau.`, 'Theh2'),
  L(15, 'lk', 'Liên kết σ, liên kết π, phân tử N₂', 'l5', '36 đến 41', T`Phân biệt liên kết σ và liên kết π. Mô tả các liên kết trong N₂.`,
  T`| | σ | π |
|---|---|---|
| Xen phủ | dọc trục nối hai hạt nhân | ở hai bên trục |
| Độ bền | bền hơn | yếu hơn |
| Có trong | mọi liên kết | liên kết đôi, liên kết ba |

**N₂:** mỗi N là 2s²2p³, có 3 electron độc thân ở $2p_x$, $2p_y$, $2p_z$. Hai orbital $2p_x$ xen phủ dọc trục thành 1 liên kết σ. Hai cặp $2p_y$, $2p_z$ xen phủ hai bên trục thành 2 liên kết π. Vậy N≡N gồm 1σ và 2π.`, 'n2'),
  L(16, 'lk', 'Liên kết cho nhận và các bước viết công thức Lewis', 'l5', '34, 35, 45 đến 52', T`Liên kết cho nhận là gì? Nêu các bước viết công thức Lewis, áp dụng cho CO₃²⁻.`,
  T`**Liên kết cho nhận:** cặp electron chung do một nguyên tử góp cả hai, nguyên tử kia góp ô trống. Ví dụ NH₃ + H⁺ → NH₄⁺.

**Bốn bước:**
1. Đếm electron hóa trị, cộng hoặc trừ theo điện tích ion.
2. Nối các nguyên tử bằng liên kết đơn.
3. Điền đủ 8 electron cho nguyên tử bên ngoài, còn dư thì đặt vào nguyên tử giữa.
4. Nguyên tử giữa thiếu 8 thì chuyển cặp riêng bên ngoài thành liên kết đôi.

**CO₃²⁻:** $4+3\cdot6+2=24$ electron. Ba liên kết đơn hết 6, còn 18 chia cho ba O là vừa đủ. C mới có 6 electron nên một O góp một cặp thành C=O.`, 'Lewis'),
  L(17, 'lh', 'Lai hóa và năm kiểu lai hóa', 'l7', '1 đến 16', T`Lai hóa là gì? Kể năm kiểu lai hóa hay gặp với hình dạng, góc và một ví dụ cho mỗi kiểu.`,
  T`**Lai hóa** là sự tổ hợp các orbital hóa trị khác nhau của một nguyên tử thành các orbital mới giống hệt nhau, xen phủ tốt hơn.

| Kiểu | Hình dạng | Góc | Ví dụ |
|---|---|---|---|
| sp | thẳng | 180° | BeCl₂ |
| sp² | tam giác phẳng | 120° | BF₃ |
| sp³ | tứ diện | 109.5° | CH₄ |
| sp³d | lưỡng chóp tam giác | 90°, 120° | PCl₅ |
| sp³d² | bát diện | 90°, 180° | SF₆ |`, 'Hinhhoc'),
  L(18, 'lh', 'Vì sao góc giảm dần từ CH₄, NH₃ tới H₂O', 'l7', '17 đến 25', T`CH₄, NH₃, H₂O đều có nguyên tử giữa lai hóa sp³. Vì sao góc liên kết lần lượt là 109.5°, khoảng 107°, 104.5°?`,
  T`Tổng số liên kết σ và cặp electron riêng đều bằng 4 nên cả ba đều sp³.

- CH₄: 4 liên kết, không có cặp riêng, góc đúng bằng góc tứ diện 109.5°.
- NH₃: 3 liên kết, 1 cặp riêng. Cặp riêng chỉ thuộc về N nên chiếm chỗ rộng, đẩy các liên kết N–H lại gần nhau.
- H₂O: 2 liên kết, 2 cặp riêng. Hai cặp riêng đẩy nhau và đẩy liên kết mạnh hơn nữa, góc nhỏ nhất.

Thứ tự lực đẩy: riêng–riêng > riêng–liên kết > liên kết–liên kết.`, 'Caprieng'),
  L(19, 'mo', 'Thuyết MO, bậc liên kết và từ tính', '', '', T`Nêu ý chính của thuyết MO. Bậc liên kết tính thế nào? Khi nào phân tử thuận từ?`,
  T`- Electron thuộc về cả phân tử, nằm trên các orbital phân tử (MO).
- Hai orbital nguyên tử tổ hợp thành một MO **liên kết** có năng lượng thấp hơn và một MO **phản liên kết** có năng lượng cao hơn.
- Điền electron vào MO theo nguyên lý Pauli, nguyên lý vững bền, quy tắc Hund.

$$\text{bậc}=\frac{N_b-N_a}{2}$$

Bậc bằng 0 thì phân tử không tồn tại. Còn electron độc thân thì **thuận từ**, hết thì **nghịch từ**.`, 'Mo1'),
  L(20, 'nh', 'Nhiệt tạo thành, nhiệt cháy, định luật Hess', '', '', T`Định nghĩa nhiệt tạo thành chuẩn. Phát biểu định luật Hess và nêu ba cách tính nhiệt phản ứng.`,
  T`**Nhiệt tạo thành chuẩn** $\Delta H_f^o$ là biến thiên enthalpy khi tạo 1 mol chất từ các đơn chất ở dạng bền nhất. Đơn chất bền có giá trị 0.

**Định luật Hess:** nhiệt của phản ứng chỉ phụ thuộc trạng thái đầu và trạng thái cuối, không phụ thuộc đường đi.

**Ba cách tính:**
1. Cộng các phương trình đã biết $\Delta H$.
2. Từ nhiệt tạo thành: sản phẩm trừ chất đầu.
3. Từ năng lượng liên kết: liên kết bị đứt trừ liên kết tạo thành, chỉ dùng cho chất khí.`, 'Hess'),
  L(21, 'en', 'Entropy, năng lượng Gibbs, chiều tự xảy ra', '', '', T`Entropy cho biết điều gì? Dùng $\Delta G$ xét chiều phản ứng thế nào? Xét bốn trường hợp dấu của $\Delta H$, $\Delta S$.`,
  T`**Entropy** đo độ hỗn loạn của hệ. Chất khí lớn hơn chất lỏng, chất lỏng lớn hơn chất rắn.

$$\Delta G=\Delta H-T\Delta S$$

$\Delta G<0$: tự xảy ra. $\Delta G=0$: cân bằng. $\Delta G>0$: không tự xảy ra.

| $\Delta H$ | $\Delta S$ | Tự xảy ra |
|---|---|---|
| âm | dương | ở mọi nhiệt độ |
| dương | âm | không bao giờ |
| âm | âm | ở nhiệt độ thấp |
| dương | dương | ở nhiệt độ cao |`, 'Gibbs'),
  L(22, 'cb', 'Hằng số cân bằng và nguyên lý Le Chatelier', '', '', T`Cân bằng hóa học là gì? Viết biểu thức $K_c$, quan hệ $K_p$ và $K_c$. Phát biểu nguyên lý Le Chatelier.`,
  T`**Cân bằng** là lúc tốc độ phản ứng thuận bằng tốc độ phản ứng nghịch, nồng độ các chất không đổi nữa.

$$K_c=\frac{[\text{C}]^c[\text{D}]^d}{[\text{A}]^a[\text{B}]^b}\qquad K_p=K_c(RT)^{\Delta n}$$

Chất rắn, chất lỏng nguyên chất không có mặt trong biểu thức.

**Le Chatelier:** khi thay đổi nồng độ, áp suất hoặc nhiệt độ, cân bằng chuyển theo chiều chống lại thay đổi đó. Chỉ nhiệt độ làm đổi giá trị của $K$.`, 'Canbang'),
  L(23, 'ab', 'Axit, bazơ Brønsted và dung dịch đệm', '', '', T`Định nghĩa axit, bazơ theo Brønsted, cặp axit–bazơ liên hợp, chất lưỡng tính. Dung dịch đệm là gì, vì sao pH của nó ít đổi?`,
  T`- **Axit** là chất cho H⁺, **bazơ** là chất nhận H⁺.
- Cặp **liên hợp** chỉ khác nhau một H⁺: NH₄⁺ và NH₃, HCN và CN⁻.
- Chất **lưỡng tính** vừa cho vừa nhận H⁺: H₂O, HCO₃⁻.

**Dung dịch đệm** chứa một axit yếu và bazơ liên hợp của nó, ví dụ NH₄Cl và NH₃. Thêm axit thì NH₃ nhận H⁺, thêm bazơ thì NH₄⁺ trung hòa OH⁻. Tỉ số hai nồng độ thay đổi ít nên pH thay đổi ít.`),
  L(24, 'kt', 'Tích số tan, điều kiện kết tủa, ion chung', '', '', T`Tích số tan là gì? Khi nào có kết tủa? Ion chung ảnh hưởng thế nào tới độ tan?`,
  T`**Tích số tan** $K_{sp}$ là tích nồng độ các ion trong dung dịch bão hòa, mỗi nồng độ mũ hệ số của nó. Ca(OH)₂ có $K_{sp}=[\text{Ca}^{2+}][\text{OH}^-]^2$.

Tính tích ion $Q$ với nồng độ sau khi trộn:
- $Q<K_{sp}$: chưa bão hòa, không có kết tủa.
- $Q=K_{sp}$: vừa bão hòa.
- $Q>K_{sp}$: có kết tủa.

**Ion chung** làm độ tan giảm. $K_{sp}$ không đổi, một ion đã có nhiều sẵn thì ion kia phải ít đi.`),

  /* ===== Chương 1: Bohr ===== */
  B('a1', 'nt', 'Tần số của đèn xanh', 4, T`Ánh sáng xanh của đèn giao thông có bước sóng 522 nm. Tính tần số.`,
  T`$$\lambda=522\text{ nm}=5.22\cdot10^{-7}\text{ m}$$

$$\nu=\frac c\lambda=\frac{2.998\cdot10^8}{5.22\cdot10^{-7}}=5.74\cdot10^{14}\text{ s}^{-1}$$`),
  B('a2', 'nt', 'Năng lượng của photon hồng ngoại và tia X', 5, T`Tính năng lượng (J) của một photon có bước sóng:

a) $5.00\cdot10^4$ nm

b) $5.00\cdot10^{-2}$ nm`,
  T`Dùng $E=hc/\lambda$, đổi nm ra m.

a) $\lambda=5.00\cdot10^{-5}$ m:

$$E=\frac{6.626\cdot10^{-34}\cdot2.998\cdot10^8}{5.00\cdot10^{-5}}=3.97\cdot10^{-21}\text{ J}$$

b) $\lambda=5.00\cdot10^{-11}$ m:

$$E=\frac{6.626\cdot10^{-34}\cdot2.998\cdot10^8}{5.00\cdot10^{-11}}=3.97\cdot10^{-15}\text{ J}$$

Bước sóng ngắn hơn một triệu lần thì năng lượng lớn hơn một triệu lần.`),
  B('a3', 'nt', 'Từ năng lượng ra bước sóng', 4, T`Một photon có năng lượng $5.87\cdot10^{-20}$ J. Tính bước sóng theo nm.`,
  T`$$\lambda=\frac{hc}E=\frac{6.626\cdot10^{-34}\cdot2.998\cdot10^8}{5.87\cdot10^{-20}}=3.38\cdot10^{-6}\text{ m}$$

$\lambda=3.38\cdot10^3$ nm, thuộc vùng hồng ngoại.`),
  B('a4', 'nt', 'Vạch quang phổ từ mức 5 về mức 2', 6, T`Electron của nguyên tử H chuyển từ $n_i=5$ xuống $n_f=2$. Tính bước sóng của photon phát ra.`,
  T`$$|\Delta E|=R_H\left(\frac1{n_f^2}-\frac1{n_i^2}\right)=2.18\cdot10^{-18}\left(\frac14-\frac1{25}\right)=4.58\cdot10^{-19}\text{ J}$$

$$\lambda=\frac{hc}{|\Delta E|}=\frac{6.626\cdot10^{-34}\cdot2.998\cdot10^8}{4.58\cdot10^{-19}}=4.34\cdot10^{-7}\text{ m}$$

$\lambda=434$ nm, vạch tím của dãy Balmer, nhìn thấy được.`),
  B('a22', 'nt', 'Năng lượng ion hóa của He⁺', 6, T`Ion giống hydro chỉ có một electron, mức năng lượng là $E_n=-2.18\cdot10^{-18}Z^2/n^2$ (J). Tính năng lượng ion hóa của He⁺.`,
  T`He⁺ có $Z=2$, electron ở $n=1$. Ion hóa là đưa electron từ $n=1$ ra $n=\infty$ (năng lượng 0).

$$I=0-E_1=2.18\cdot10^{-18}\cdot\frac{2^2}{1^2}=8.72\cdot10^{-18}\text{ J}$$

Tính cho 1 mol:

$$I=8.72\cdot10^{-18}\cdot6.022\cdot10^{23}=5.25\cdot10^6\text{ J/mol}=5250\text{ kJ/mol}$$`),
  B('a24', 'nt', 'Năng lượng ion hóa thứ hai của liti', 8, T`Quá trình Li(g) → Li³⁺(g) + 3e⁻ cần $1.96\cdot10^4$ kJ/mol. Năng lượng ion hóa thứ nhất của Li là 520 kJ/mol. Tính năng lượng ion hóa thứ hai, biết $E_n=-2.18\cdot10^{-18}Z^2/n^2$ (J).`,
  T`Bứt cả ba electron: $I_1+I_2+I_3=1.96\cdot10^4$ kJ/mol.

Li²⁺ chỉ còn một electron nên tính $I_3$ bằng công thức Bohr, $Z=3$, $n=1$:

$$I_3=2.18\cdot10^{-18}\cdot3^2\cdot6.022\cdot10^{23}=1.18\cdot10^7\text{ J/mol}$$

$I_3=1.18\cdot10^4$ kJ/mol. Vậy:

$$I_2=19600-520-11815=7.26\cdot10^3\text{ kJ/mol}$$

$I_2$ lớn gấp khoảng 14 lần $I_1$, vì Li⁺ có cấu hình 1s² bền của khí hiếm.`),

  /* ===== Chương 1: lượng tử ===== */
  B('a5', 'lt', 'Bước sóng của electron và quả bóng chày', 6, T`Tính bước sóng de Broglie của:

a) electron chạy $1.24\cdot10^7$ m/s, $m_e=9.1\cdot10^{-31}$ kg

b) quả bóng chày 149 g bay 41.3 m/s`,
  T`a) 

$$\lambda=\frac h{mv}=\frac{6.626\cdot10^{-34}}{9.1\cdot10^{-31}\cdot1.24\cdot10^7}=5.87\cdot10^{-11}\text{ m}$$

b) $m=0.149$ kg:

$$\lambda=\frac{6.626\cdot10^{-34}}{0.149\cdot41.3}=1.08\cdot10^{-34}\text{ m}$$

Bước sóng của electron cỡ kích thước nguyên tử nên đo được. Bước sóng của quả bóng quá nhỏ, coi như không có tính sóng. Slide có ghi sẵn hai đáp số này.`),
  B('a6', 'lt', 'Quả tennis và electron cùng vận tốc', 5, T`Tính bước sóng của:

a) quả tennis $6.0\cdot10^{-2}$ kg bay 62 m/s

b) electron cũng chuyển động 62 m/s`,
  T`a) 

$$\lambda=\frac{6.626\cdot10^{-34}}{6.0\cdot10^{-2}\cdot62}=1.8\cdot10^{-34}\text{ m}$$

b) 

$$\lambda=\frac{6.626\cdot10^{-34}}{9.1\cdot10^{-31}\cdot62}=1.2\cdot10^{-5}\text{ m}$$

Cùng vận tốc, hạt nhẹ hơn có bước sóng dài hơn rất nhiều.`),
  B('a7', 'lt', 'Các orbital của lớp thứ ba', 6, T`Lớp thứ ba có bao nhiêu orbital? Viết $n$, $l$, $m_l$ của từng orbital và gọi tên theo s, p, d, f.`,
  T`$n=3$ nên có $n^2=9$ orbital.

| $l$ | $m_l$ | Tên | Số orbital |
|---|---|---|---|
| 0 | 0 | 3s | 1 |
| 1 | −1, 0, +1 | 3p | 3 |
| 2 | −2, −1, 0, +1, +2 | 3d | 5 |

Không có 3f, vì $l$ lớn nhất là $n-1=2$.`),
  B('a8', 'lt', 'Đặc điểm orbital, orbital nào không tồn tại', 6, T`Mô tả orbital s, p, d. Trong các orbital 1p, 2s, 2d, 3p, 3d, 3f, 4g, orbital nào không tồn tại?`,
  T`- **s** ($l=0$): hình cầu, 1 orbital mỗi lớp.
- **p** ($l=1$): hai thùy hai bên hạt nhân, có một mặt phẳng nút, 3 hướng x, y, z.
- **d** ($l=2$): thường bốn thùy, riêng $d_{z^2}$ có hai thùy và một vành, 5 hướng.

Điều kiện: $l\le n-1$.

| Orbital | $n$ | $l$ | Tồn tại? |
|---|---|---|---|
| 1p | 1 | 1 | **không** |
| 2s | 2 | 0 | có |
| 2d | 2 | 2 | **không** |
| 3p | 3 | 1 | có |
| 3d | 3 | 2 | có |
| 3f | 3 | 3 | **không** |
| 4g | 4 | 4 | **không** |`, 'Orbital'),
  B('a9', 'lt', 'Đếm electron theo số lượng tử', 8, T`Trong một nguyên tử, có nhiều nhất bao nhiêu electron mang các số lượng tử sau? Chúng ở orbital nào?

a) $n=2$, $m_s=+\frac12$

b) $n=4$, $m_l=+1$

c) $n=3$, $l=2$

d) $n=2$, $l=0$, $m_s=+\frac12$

e) $n=4$, $l=3$, $m_l=-2$`,
  T`Mỗi orbital chứa 2 electron. Cho sẵn $m_s$ thì mỗi orbital chỉ còn 1.

a) Lớp 2 có 4 orbital (2s và ba 2p), mỗi orbital 1 electron: **4 electron**.

b) $m_l=+1$ có ở 4p, 4d, 4f, mỗi loại 1 orbital: 3 orbital, **6 electron**.

c) Phân lớp 3d có 5 orbital: **10 electron**.

d) Một orbital 2s, một chiều spin: **1 electron**.

e) Đúng một orbital 4f: **2 electron**.`),
  B('a10', 'lt', 'Giá trị l và m khi n = 2', 3, T`Electron ở mức $n=2$. Liệt kê các giá trị có thể của $l$ và $m_l$.`,
  T`$l$ chạy từ 0 tới $n-1=1$.

- $l=0$ (2s): $m_l=0$
- $l=1$ (2p): $m_l=-1,\,0,\,+1$`),
  B('a11', 'lt', 'Các phân lớp của lớp n = 5', 4, T`Liệt kê các phân lớp và số orbital của lớp $n=5$.`,
  T`| $l$ | Phân lớp | Số orbital $2l+1$ |
|---|---|---|
| 0 | 5s | 1 |
| 1 | 5p | 3 |
| 2 | 5d | 5 |
| 3 | 5f | 7 |
| 4 | 5g | 9 |

Tổng cộng $5^2=25$ orbital, chứa tối đa 50 electron.`),
  B('a12', 'lt', 'Bộ số lượng tử nào không hợp lệ', 6, T`Các bộ $(n,\,l,\,m_l,\,m_s)$ sau, bộ nào không thể có? Giải thích.

a) $(1,\,0,\,\frac12,\,\frac12)$

b) $(3,\,0,\,0,\,+\frac12)$

c) $(2,\,2,\,1,\,+\frac12)$

d) $(4,\,3,\,-2,\,+\frac12)$

e) $(3,\,2,\,1,\,1)$`,
  T`- a) **Sai:** $m_l$ phải là số nguyên. Với $l=0$ thì $m_l$ chỉ bằng 0.
- b) Đúng, electron 3s.
- c) **Sai:** $l$ phải nhỏ hơn $n$. Với $n=2$ thì $l$ chỉ là 0 hoặc 1.
- d) Đúng, electron 4f.
- e) **Sai:** $m_s$ chỉ là $+\frac12$ hoặc $-\frac12$.`),
  B('a14', 'lt', 'Vẽ hình dạng ba orbital', 6, T`Vẽ hình dạng các orbital: a) $2p_y$; b) $3d_{z^2}$; c) $3d_{x^2-y^2}$`,
  T`- **$2p_y$:** hai thùy ngược dấu nằm dọc trục y, mặt phẳng nút là mặt xz.
- **$3d_{z^2}$:** hai thùy cùng dấu dọc trục z, một vành ngược dấu trong mặt phẳng xy.
- **$3d_{x^2-y^2}$:** bốn thùy nằm **trên** trục x và trục y. Hai thùy trên x cùng dấu, hai thùy trên y mang dấu ngược lại.

Khi vẽ nhớ ghi tên trục. Orbital $3d_{xy}$ trông giống $3d_{x^2-y^2}$ nhưng các thùy nằm **giữa** hai trục.`),

  /* ===== Chương 2: cấu hình electron ===== */
  B('a13', 'ce', 'Đếm electron độc thân', 10, T`Cho biết số electron độc thân của: B (5), Ne (10), P (15), Sc (21), Mn (25), Se (34), Kr (36), Fe (26), I (53), Pb (82), Cd (48).`,
  T`Viết phân lớp chưa đầy, rồi rải electron theo quy tắc Hund.

| Nguyên tử | Lớp ngoài | Số electron độc thân |
|---|---|---|
| B | 2s²2p¹ | 1 |
| Ne | 2s²2p⁶ | 0 |
| P | 3s²3p³ | 3 |
| Sc | 4s²3d¹ | 1 |
| Mn | 4s²3d⁵ | 5 |
| Se | 4s²3d¹⁰4p⁴ | 2 |
| Kr | 4s²3d¹⁰4p⁶ | 0 |
| Fe | 4s²3d⁶ | 4 |
| I | 5s²4d¹⁰5p⁵ | 1 |
| Pb | 6s²4f¹⁴5d¹⁰6p² | 2 |
| Cd | 5s²4d¹⁰ | 0 |

Ba trường hợp cần nhớ: p⁴ có 2, p⁵ có 1, d⁶ có 4 electron độc thân.`),
  B('a15', 'ce', 'Vẽ ô lượng tử', 7, T`Vẽ ô lượng tử của nguyên tử có cấu hình:

a) 1s²2s²2p⁵

b) 1s²2s²2p⁶3s²3p³

c) 1s²2s²2p⁶3s²3p⁶4s²3d⁷`,
  T`a) $Z=9$, F. Phân lớp 2p có 5 electron: hai ô đầy, một ô độc thân.

b) $Z=15$, P. Ba electron 3p ở ba ô, cùng chiều.

c) $Z=27$, Co. Bảy electron 3d: hai ô ghép đôi, ba ô độc thân.`),
  B('a16', 'ce', 'Tìm lỗi trong cấu hình electron', 6, T`Các cấu hình ở trạng thái cơ bản sau đều sai. Chỉ ra lỗi và sửa lại.

- Al: 1s²2s²2p⁴3s²3p³
- B: 1s²2s²2p⁵
- F: 1s²2s²2p⁶`,
  T`- **Al ($Z=13$):** đủ 13 electron nhưng 2p chưa đầy đã điền 3s, 3p, trái nguyên lý vững bền. Đúng là 1s²2s²2p⁶3s²3p¹.
- **B ($Z=5$):** viết tới 9 electron, thừa 4. Đúng là 1s²2s²2p¹.
- **F ($Z=9$):** viết 10 electron, thừa 1, đó là cấu hình của Ne hoặc F⁻. Đúng là 1s²2s²2p⁵.`),
  B('a17', 'ce', 'Viết cấu hình và phân loại nguyên tố', 7, T`Không nhìn bảng tuần hoàn, viết cấu hình electron của nguyên tố có $Z$ bằng: a) 9; b) 20; c) 26; d) 33. Phân loại chúng.`,
  T`| $Z$ | Cấu hình | Vị trí | Loại |
|---|---|---|---|
| 9 (F) | 1s²2s²2p⁵ | chu kỳ 2, VIIA | nguyên tố p, phi kim |
| 20 (Ca) | [Ar]4s² | chu kỳ 4, IIA | nguyên tố s, kim loại |
| 26 (Fe) | [Ar]4s²3d⁶ | chu kỳ 4, VIIIB | nguyên tố d, kim loại chuyển tiếp |
| 33 (As) | [Ar]4s²3d¹⁰4p³ | chu kỳ 4, VA | nguyên tố p, á kim |

[Ar] là 1s²2s²2p⁶3s²3p⁶. Đi thi nên viết đầy đủ.`),
  B('a19', 'ce', 'Tìm kim loại từ ion M²⁺', 5, T`Ion M²⁺ của một kim loại chuyển tiếp dãy thứ nhất có 4 electron ở phân lớp 3d. M là nguyên tố nào?`,
  T`M²⁺ là [Ar]3d⁴, có $18+4=22$ electron. M có thêm 2 electron nên $Z=24$: **crom (Cr)**.

Cấu hình của Cr là [Ar]4s¹3d⁵. Khi thành Cr²⁺ thì mất electron 4s trước, rồi mất một electron 3d, còn 3d⁴.`),
  B('sl1', 'ce', 'Cấu hình của ba nguyên tố A, B, C', 8, T`Viết cấu hình electron, vẽ ô lượng tử phân lớp ngoài của A ($Z=58$), B ($Z=48$), và C có lớp ngoài cùng 5s²5p³.`,
  T`Điền theo thứ tự 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f.

- **A ($Z=58$):** 1s²2s²2p⁶3s²3p⁶4s²3d¹⁰4p⁶5s²4d¹⁰5p⁶6s²4f². Hai electron 4f ở hai ô, cùng chiều.
- **B ($Z=48$):** 1s²2s²2p⁶3s²3p⁶4s²3d¹⁰4p⁶5s²4d¹⁰. Không còn electron độc thân.
- **C:** 1s²2s²2p⁶3s²3p⁶4s²3d¹⁰4p⁶5s²4d¹⁰5p³, $Z=51$. Ba electron 5p ở ba ô, cùng chiều.

Đây là cấu hình slide đưa ra. Thực tế nguyên tố 58 (Ce) hay được viết là 4f¹5d¹6s², nhưng cứ trả lời theo quy tắc của slide.`),

  /* ===== Chương 2: bảng tuần hoàn ===== */
  B('a18', 'bt', 'Tìm nhóm từ cấu hình', 5, T`Các nguyên tố sau thuộc nhóm nào? a) [Ne]3s¹; b) [Ne]3s²3p³; c) [Ne]3s²3p⁶; d) [Ar]4s²3d⁸`,
  T`- a) 1 electron lớp ngoài: **IA** (Na).
- b) $2+3=5$ electron lớp ngoài: **VA** (P).
- c) $2+6=8$: **VIIIA** (Ar, khí hiếm).
- d) $2+8=10$, nguyên tố d: **VIIIB** (Ni).`),
  B('a20', 'bt', 'Vì sao Al dễ ion hóa hơn Mg', 5, T`Trong một chu kỳ, năng lượng ion hóa thường tăng từ trái sang phải. Vì sao Al lại thấp hơn Mg?`,
  T`- Mg: [Ne]3s². Phải bứt electron **3s** ở phân lớp đã đầy, bền.
- Al: [Ne]3s²3p¹. Bứt electron **3p**, có năng lượng cao hơn 3s và bị hai electron 3s che bớt hạt nhân.

Vì vậy electron 3p của Al dễ bứt hơn, dù Al có $Z$ lớn hơn. Số liệu của slide cho Al là 580 kJ/mol.`),
  B('a21', 'bt', 'Ghép năng lượng ion hóa với cấu hình', 5, T`Hai nguyên tử có cấu hình 1s²2s²2p⁶ và 1s²2s²2p⁶3s¹. Năng lượng ion hóa thứ nhất là 2080 và 496 kJ/mol. Ghép cho đúng và giải thích.`,
  T`- **2080 kJ/mol** là 1s²2s²2p⁶ (Ne). Lớp ngoài đã đủ 8 electron, bền, electron ở gần hạt nhân ($n=2$) và chịu $Z_{eff}$ lớn.
- **496 kJ/mol** là 1s²2s²2p⁶3s¹ (Na). Chỉ có một electron 3s ở xa hơn và bị 10 electron bên trong che, nên rất dễ bứt.`),
  B('sl2', 'bt', 'So sánh I₁ và I₂ của Ne, Na, Mg', 6, T`Ba nguyên tử có cấu hình:

- A: 1s²2s²2p⁶
- B: 1s²2s²2p⁶3s¹
- C: 1s²2s²2p⁶3s²

Nguyên tử nào có $I_1$ lớn nhất? Nguyên tử nào có $I_2$ nhỏ nhất? Giải thích.`,
  T`A là chu kỳ 2 nhóm VIIIA, B là chu kỳ 3 nhóm IA, C là chu kỳ 3 nhóm IIA.

- **$I_1$ lớn nhất: A.** Các electron 2p che nhau kém nên chịu lực hút mạnh, cấu hình đã bão hòa như khí hiếm.
- **$I_2$ nhỏ nhất: C.** Sau khi mất một electron, C⁺ là 1s²2s²2p⁶3s¹, bứt tiếp electron 3s rất dễ. B⁺ thì đã là cấu hình khí hiếm nên $I_2$ của B rất lớn. A⁺ phải bứt electron 2p cũng khó.`),
  B('sl3', 'bt', 'Nguyên tố tạo hợp chất XH₃', 6, T`Một nguyên tố ở cùng chu kỳ với Cl ($Z=17$) và tạo hợp chất khí XH₃. Tìm nguyên tố, vị trí, nhóm và chu kỳ.`,
  T`Cl là 1s²2s²2p⁶3s²3p⁵ nên X ở **chu kỳ 3**.

XH₃: X ghép với 3 H. Phi kim ở nhóm VA thiếu 3 electron để đủ 8 nên tạo XH₃. X có lớp ngoài 3s²3p³.

Vậy X là **photpho (P)**, $Z=15$, chu kỳ 3, nhóm **VA**, hợp chất PH₃.

Slide không ghi đáp án. Đề trong slide không có chữ "khí". Al ở nhóm IIIA cũng có hợp chất AlH₃ nhưng là chất rắn, nên đáp án thường gặp là P.`),
  ]);

  STUDY.essay('BDHHDC', [
  /* ===== Chương 3: liên kết ===== */
  B('a23', 'lk', 'Năng lượng trung bình của liên kết N–H', 5, T`Từ số liệu sau, tính năng lượng trung bình của liên kết N–H:

- NH₃(g) → NH₂(g) + H(g), $\Delta H^o=435$ kJ
- NH₂(g) → NH(g) + H(g), $\Delta H^o=381$ kJ
- NH(g) → N(g) + H(g), $\Delta H^o=360$ kJ`,
  T`Cộng ba quá trình: NH₃(g) → N(g) + 3H(g), cắt cả ba liên kết.

$$\bar D=\frac{435+381+360}3=\frac{1176}3=392\text{ kJ/mol}$$`),
  B('a25', 'lk', 'N không có hóa trị 5, P thì có', 6, T`Theo thuyết VB, vì sao nitơ không thể có hóa trị 5 mà photpho thì có?`,
  T`Hóa trị bằng số electron độc thân, nên muốn hóa trị 5 phải có 5 electron độc thân.

- **N:** 2s²2p³ có 3 electron độc thân. Lớp 2 chỉ có 4 orbital, **không có 2d**. Muốn tách cặp 2s² phải nhảy lên lớp 3, tốn quá nhiều năng lượng. N chỉ dùng được tối đa 4 orbital.
- **P:** 3s²3p³. Lớp 3 có phân lớp **3d trống**, mức năng lượng gần 3s, 3p. Khi bị kích thích, một electron 3s nhảy lên 3d, thành 3s¹3p³3d¹ có 5 electron độc thân.

Vì vậy có PCl₅ mà không có NCl₅.`),
  B('a26', 'lk', 'Các hóa trị của S, Cl, C', 8, T`Xác định và giải thích mọi hóa trị có thể có của S, Cl, C.`,
  T`- **S (3s²3p⁴):** hóa trị 2. Tách cặp 3p thành hóa trị 4, tách thêm cặp 3s thành hóa trị 6. Ví dụ H₂S, SF₄, SF₆.
- **Cl (3s²3p⁵):** hóa trị 1, rồi 3, 5, 7 khi lần lượt tách từng cặp. Ví dụ HCl, ClF₃, HClO₃, HClO₄.
- **C (2s²2p²):** hóa trị 2 ở trạng thái cơ bản (CO). Một electron 2s nhảy sang ô 2p trống thành 2s¹2p³, hóa trị **4** (CH₄, CO₂). C không có 2d nên không quá 4.

Mỗi lần tách một cặp thì thêm 2 electron độc thân, nên hóa trị tăng 2.`),
  B('a27', 'lk', 'Công thức Lewis của tám chất', 14, T`Viết công thức Lewis của: H₂O, H₃O⁺, NF₃, OF₂, BF₃, BF₄⁻, SF₄, SF₆.`,
  T`| Chất | Tổng electron | Cặp riêng ở nguyên tử giữa |
|---|---|---|
| H₂O | $6+2=8$ | 2 |
| H₃O⁺ | $6+3-1=8$ | 1 |
| NF₃ | $5+3\cdot7=26$ | 1 |
| OF₂ | $6+2\cdot7=20$ | 2 |
| BF₃ | $3+3\cdot7=24$ | 0 |
| BF₄⁻ | $3+4\cdot7+1=32$ | 0 |
| SF₄ | $6+4\cdot7=34$ | 1 |
| SF₆ | $6+6\cdot7=48$ | 0 |

- BF₃: B chỉ có 6 electron. F rất âm điện nên không góp thêm cặp.
- SF₄ có 10, SF₆ có 12 electron quanh S. Được phép vì S ở chu kỳ 3.
- H₃O⁺, BF₄⁻ là ion, nhớ đặt công thức trong ngoặc vuông và ghi điện tích.`),

  /* ===== Chương 3: lai hóa ===== */
  B('a28', 'lh', 'Lai hóa của nguyên tử giữa', 6, T`Nguyên tử giữa lai hóa kiểu gì trong: NCl₃, CF₄, SF₆, NH₃, NH₄⁺?`,
  T`| Chất | Liên kết σ | Cặp riêng | Tổng | Lai hóa |
|---|---|---|---|---|
| NCl₃ | 3 | 1 | 4 | sp³ |
| CF₄ | 4 | 0 | 4 | sp³ |
| SF₆ | 6 | 0 | 6 | sp³d² |
| NH₃ | 3 | 1 | 4 | sp³ |
| NH₄⁺ | 4 | 0 | 4 | sp³ |`),
  B('a29', 'lh', 'Góc liên kết của H₂O, H₂S, H₂Se, H₂Te', 8, T`Dự đoán lai hóa của nguyên tử giữa trong H₂O (104.5°), H₂S (92.2°), H₂Se (91°), H₂Te (89.5°). Vì sao góc giảm dần?`,
  T`Cả bốn đều có 2 liên kết σ và 2 cặp riêng, tổng bằng 4, nên theo cách đếm là sp³.

- **H₂O:** góc 104.5° gần 109.5°. O lai hóa sp³ rõ rệt, góc nhỏ hơn vì hai cặp riêng đẩy.
- **H₂S, H₂Se, H₂Te:** góc gần 90°, là góc giữa hai orbital p. Vậy lai hóa ở đây rất yếu, liên kết gần như do hai orbital **p thuần** xen phủ với 1s của H. Slide giải thích H₂S cũng theo cách này.

**Vì sao giảm dần:**
1. Từ O tới Te, orbital hóa trị to dần, s và p chênh năng lượng nên lai hóa kém dần.
2. Độ âm điện giảm dần, cặp electron liên kết nằm xa nguyên tử giữa hơn. Hai liên kết đẩy nhau yếu đi nên khép lại gần hơn.`),
  B('a30', 'lh', 'Hình học của sáu phân tử', 8, T`Dự đoán hình học phân tử của H₂O, H₃O⁺, CH₄, CO₂, SO₂, BF₃.`,
  T`| Chất | σ | Cặp riêng | Lai hóa | Hình dạng |
|---|---|---|---|---|
| H₂O | 2 | 2 | sp³ | góc, 104.5° |
| H₃O⁺ | 3 | 1 | sp³ | chóp tam giác |
| CH₄ | 4 | 0 | sp³ | tứ diện, 109.5° |
| CO₂ | 2 | 0 | sp | thẳng, 180° |
| SO₂ | 2 | 1 | sp² | góc, hơi nhỏ hơn 120° |
| BF₃ | 3 | 0 | sp² | tam giác phẳng, 120° |

Trong CO₂ và SO₂, mỗi liên kết đôi chỉ đếm một σ.`),
  B('a31', 'lh', 'Lai hóa của N trong năm chất', 6, T`Mô tả lai hóa của N trong: i) NH₃; ii) NH₄⁺; iii) HN=NH; iv) HC≡N; v) H₂N–NH₂.`,
  T`| Chất | σ của N | Cặp riêng | Tổng | Lai hóa |
|---|---|---|---|---|
| NH₃ | 3 | 1 | 4 | sp³ |
| NH₄⁺ | 4 | 0 | 4 | sp³ |
| HN=NH | 2 | 1 | 3 | sp² |
| HC≡N | 1 | 1 | 2 | sp |
| H₂N–NH₂ | 3 | 1 | 4 | sp³ |

Tệp đề in mất chữ N ở iii) và v), app đọc theo hình là N₂H₂ và N₂H₄.`),
  B('a32', 'lh', 'Lai hóa thay đổi khi NH₃ gặp BF₃', 5, T`Trong phản ứng NH₃ + BF₃ → H₃N:BF₃, kiểu lai hóa thay đổi thế nào?`,
  T`- **B:** trong BF₃ có 3 liên kết σ, không có cặp riêng: sp², còn một ô 2p trống. Trong sản phẩm có 4 liên kết σ: **sp³**. Hình quanh B từ tam giác phẳng thành tứ diện.
- **N:** trong NH₃ có 3 σ và 1 cặp riêng: sp³. Trong sản phẩm có 4 σ: vẫn **sp³**.

N cho cặp electron riêng, B nhận: đây là liên kết cho nhận.`),
  B('a31b', 'lh', 'Góc liên kết trong hydroxylamine', 6, T`Bàn về các góc liên kết trong phân tử hydroxylamine NH₂OH: hình học lý tưởng và các thay đổi nhỏ do cặp electron đẩy nhau.`,
  T`- **Quanh N:** 3 liên kết σ và 1 cặp riêng, sp³. Lý tưởng 109.5°. Một cặp riêng đẩy nên góc H–N–H, H–N–O nhỏ hơn một chút, gần 107° như NH₃. Hình chóp tam giác.
- **Quanh O:** 2 liên kết σ và 2 cặp riêng, sp³. Hai cặp riêng đẩy mạnh hơn nên góc N–O–H nhỏ hơn nữa, gần 104.5° như H₂O. Dạng góc.

Hai con số so sánh là của NH₃ và H₂O trong slide, đề không cho góc đo được của NH₂OH.`),
  B('a41', 'lh', 'So sánh mômen lưỡng cực NH₃ và NF₃', 6, T`So sánh mômen lưỡng cực của NH₃ và NF₃, giải thích.`,
  T`Cả hai đều là chóp tam giác, N lai hóa sp³ và có một cặp riêng.

- **NH₃:** N âm điện hơn H nên các liên kết N–H phân cực hướng về N, **cùng chiều** với cặp electron riêng. Hai phần cộng lại.
- **NF₃:** F âm điện hơn N nên các liên kết N–F phân cực hướng về F, **ngược chiều** với cặp electron riêng. Hai phần trừ bớt nhau.

Vậy mômen lưỡng cực của **NH₃ lớn hơn nhiều** so với NF₃, dù hiệu độ âm điện của hai liên kết gần bằng nhau (N–H là 0.84, N–F là 0.94).`),
  B('a42', 'lh', 'Phân tử nào có mômen lưỡng cực', 6, T`Các phân tử F₂, BeF₂, BF₃, CF₄, CO₂, SO₂ có mômen lưỡng cực không? Giải thích.`,
  T`| Phân tử | Hình dạng | Có mômen lưỡng cực? |
|---|---|---|
| F₂ | hai nguyên tử giống nhau | không, liên kết không cực |
| BeF₂ | thẳng | không, hai liên kết triệt tiêu |
| BF₃ | tam giác phẳng đều | không, ba liên kết triệt tiêu |
| CF₄ | tứ diện đều | không, bốn liên kết triệt tiêu |
| CO₂ | thẳng | không, hai liên kết triệt tiêu |
| SO₂ | góc | **có**, S còn một cặp riêng |

Liên kết có cực chưa chắc phân tử có cực. Phải xét cả hình dạng.`),

  /* ===== Chương 3: MO ===== */
  B('a32b', 'mo', 'MO của H₂⁺, H₂, H₂⁻, H₂²⁻', 8, T`Dùng giản đồ MO viết cấu hình electron, tính bậc liên kết và cho biết hạt nào tồn tại: a) H₂⁺; b) H₂; c) H₂⁻; d) H₂²⁻.`,
  T`| Hạt | Số electron | Cấu hình | Bậc | Tồn tại? |
|---|---|---|---|---|
| H₂⁺ | 1 | (σ₁ₛ)¹ | $\frac{1-0}2=0.5$ | có |
| H₂ | 2 | (σ₁ₛ)² | $\frac{2-0}2=1$ | có, bền nhất |
| H₂⁻ | 3 | (σ₁ₛ)²(σ∗₁ₛ)¹ | $\frac{2-1}2=0.5$ | có |
| H₂²⁻ | 4 | (σ₁ₛ)²(σ∗₁ₛ)² | $\frac{2-2}2=0$ | không |`),
  B('a33', 'mo', 'MO của He₂⁺, He₂, He₂²⁺', 6, T`Làm như bài trước cho: a) He₂⁺; b) He₂; c) He₂²⁺.`,
  T`| Hạt | Số electron | Cấu hình | Bậc | Tồn tại? |
|---|---|---|---|---|
| He₂⁺ | 3 | (σ₁ₛ)²(σ∗₁ₛ)¹ | 0.5 | có |
| He₂ | 4 | (σ₁ₛ)²(σ∗₁ₛ)² | 0 | không |
| He₂²⁺ | 2 | (σ₁ₛ)² | 1 | có theo thuyết MO |

He₂²⁺ có cùng số electron với H₂. Thực tế hai hạt nhân He tích điện lớn nên đẩy nhau mạnh, ion này kém bền hơn H₂ nhiều.`),
  B('a34', 'mo', 'MO của N₂, Ne₂, C₂²⁻', 8, T`Làm như bài 32 cho: a) N₂; b) Ne₂; c) C₂²⁻.`,
  T`Chỉ đếm electron lớp ngoài cùng, lớp 1s triệt tiêu.

- **N₂** (10 electron): (σ₂ₛ)²(σ∗₂ₛ)²(π₂ₚ)⁴(σ₂ₚ)². Bậc $\frac{8-2}2=3$, tồn tại, rất bền, nghịch từ.
- **Ne₂** (16 electron): (σ₂ₛ)²(σ∗₂ₛ)²(σ₂ₚ)²(π₂ₚ)⁴(π∗₂ₚ)⁴(σ∗₂ₚ)². Bậc $\frac{8-8}2=0$, không tồn tại.
- **C₂²⁻** ($2\cdot4+2=10$ electron): giống N₂, bậc 3, tồn tại, nghịch từ.

N₂ và C₂²⁻ có cùng số electron nên gọi là đẳng electron.`),
  B('a35', 'mo', 'MO của Li₂, Li₂⁺, O₂²⁻', 8, T`Làm như bài 32 cho: a) Li₂; b) Li₂⁺; c) O₂²⁻.`,
  T`- **Li₂** (2 electron): (σ₂ₛ)². Bậc 1, tồn tại.
- **Li₂⁺** (1 electron): (σ₂ₛ)¹. Bậc 0.5, tồn tại nhưng yếu hơn.
- **O₂²⁻** ($2\cdot6+2=14$ electron): (σ₂ₛ)²(σ∗₂ₛ)²(σ₂ₚ)²(π₂ₚ)⁴(π∗₂ₚ)⁴. Bậc $\frac{8-6}2=1$, tồn tại, nghịch từ. Đây là ion peoxit.`),
  B('a36', 'mo', 'MO của Be₂, B₂ và các ion', 10, T`Viết cấu hình electron theo MO của: a) Be₂, Be₂⁺, Be₂⁻; b) B₂, B₂⁺, B₂⁻.`,
  T`| Hạt | Electron lớp ngoài | Cấu hình | Bậc |
|---|---|---|---|
| Be₂ | 4 | (σ₂ₛ)²(σ∗₂ₛ)² | 0 |
| Be₂⁺ | 3 | (σ₂ₛ)²(σ∗₂ₛ)¹ | 0.5 |
| Be₂⁻ | 5 | (σ₂ₛ)²(σ∗₂ₛ)²(π₂ₚ)¹ | 0.5 |
| B₂ | 6 | (σ₂ₛ)²(σ∗₂ₛ)²(π₂ₚ)² | 1 |
| B₂⁺ | 5 | (σ₂ₛ)²(σ∗₂ₛ)²(π₂ₚ)¹ | 0.5 |
| B₂⁻ | 7 | (σ₂ₛ)²(σ∗₂ₛ)²(π₂ₚ)³ | 1.5 |

Be₂ có bậc 0 nên không bền. Hai electron π của B₂ nằm ở hai MO khác nhau theo quy tắc Hund, nên B₂ **thuận từ**.`),
  B('a37', 'mo', 'Giản đồ MO của NO⁻', 7, T`Điền giản đồ MO cho NO⁻. Bậc liên kết là bao nhiêu? Có thuận từ không? Đánh giá độ bền.`,
  T`Số electron lớp ngoài: $5+6+1=12$, giống O₂.

(σ₂ₛ)²(σ∗₂ₛ)²(σ₂ₚ)²(π₂ₚ)⁴(π∗₂ₚ)²

$$\text{bậc}=\frac{8-4}2=2$$

Hai electron π∗ ở hai MO riêng, cùng chiều, nên NO⁻ **thuận từ**.

Bậc 2 lớn hơn 0 nên ion tồn tại. So với NO (11 electron, bậc 2.5) thì NO⁻ kém bền hơn vì thêm một electron vào MO phản liên kết.`),
  B('a38', 'mo', 'Giản đồ MO của NO⁺', 5, T`Làm như bài 37 cho NO⁺.`,
  T`Số electron lớp ngoài: $5+6-1=10$, giống N₂.

(σ₂ₛ)²(σ∗₂ₛ)²(σ₂ₚ)²(π₂ₚ)⁴

$$\text{bậc}=\frac{8-2}2=3$$

Mọi electron đều ghép đôi nên **nghịch từ**. Bậc 3, bền hơn NO (2.5) và NO⁻ (2).`, 'a37'),
  B('a39', 'mo', 'Giản đồ MO của CN⁺', 6, T`Làm như bài 37 cho CN⁺, cho biết hai MO π₂ₚ thấp hơn σ₂ₚ.`,
  T`Số electron lớp ngoài: $4+5-1=8$.

(σ₂ₛ)²(σ∗₂ₛ)²(π₂ₚ)⁴

$$\text{bậc}=\frac{6-2}2=2$$

Ghép đôi hết nên **nghịch từ**. Ion tồn tại, nhưng kém bền hơn CN (bậc 2.5) và CN⁻ (bậc 3), vì đã mất electron ở MO liên kết.`, 'a37'),
  B('a40', 'mo', 'Vì sao I₁ của phân tử cao hơn nguyên tử', 8, T`Vì sao năng lượng ion hóa của H₂, N₂, C₂, CO cao hơn của các nguyên tử tương ứng? Số liệu $I_1$ (kJ/mol):

| | H | C | N | O | F |
|---|---|---|---|---|---|
| Nguyên tử | 1308 | 1083 | 1396 | 1312 | 1675 |
| Phân tử X₂ | 1488 | 1154 | 1507 | 1173 | 1526 |`,
  T`Khi tạo phân tử, MO **liên kết** nằm thấp hơn orbital nguyên tử ban đầu, MO **phản liên kết** nằm cao hơn. $I_1$ là năng lượng bứt electron ở MO cao nhất đang có electron.

- **H₂:** electron bứt ra ở σ₁ₛ.
- **C₂:** ở π₂ₚ.
- **N₂, CO** (đều 10 electron lớp ngoài): ở σ₂ₚ.

Đó đều là MO **liên kết**, thấp hơn mức của nguyên tử, nên khó bứt hơn.

Với **O₂, F₂** thì ngược lại: electron ngoài cùng ở π∗₂ₚ, là MO phản liên kết, cao hơn mức nguyên tử, nên dễ bứt hơn ($1173<1312$, $1526<1675$).

Bảng của đề không có số của CO, phần CO chỉ giải thích theo cấu hình.`),
  ]);

  STUDY.essay('BDHHDC', [
  /* ===== Part II: nhiệt hóa ===== */
  B('b1', 'nh', 'Biến thiên nội năng', 3, T`Hệ nhận 678 J nhiệt và môi trường sinh 294 J công lên hệ. Tính biến thiên nội năng.`,
  T`Hệ nhận nhiệt: $q=+678$ J. Hệ nhận công: $w=+294$ J.

$$\Delta U=q+w=678+294=972\text{ J}$$`),
  B('b2', 'nh', 'Tìm nhiệt từ công và nội năng', 4, T`Hệ sinh 394 J công, nội năng thay đổi 307 J. Hệ nhận hay tỏa bao nhiêu nhiệt?`,
  T`Hệ sinh công nên $w=-394$ J, $\Delta U=+307$ J.

$$q=\Delta U-w=307-(-394)=701\text{ J}$$

$q>0$ nên hệ **nhận** 701 J.`),
  B('b3', 'nh', 'Nhiệt tạo thành của NH₃', 4, T`Phản ứng N₂(g) + 3H₂(g) → 2NH₃(g) có $\Delta H^o=-92.4$ kJ. Tính nhiệt tạo thành chuẩn của NH₃ khí.`,
  T`Nhiệt tạo thành tính cho **1 mol** NH₃, phản ứng tạo 2 mol.

$$\Delta H_f^o=\frac{-92.4}2=-46.2\text{ kJ/mol}$$`),
  B('b4', 'nh', 'Nhiệt tỏa ra khi tạo 35,2 g CO₂', 4, T`Nhiệt đốt cháy cacbon thành CO₂ là −393.5 kJ/mol. Tính nhiệt khi tạo 35.2 g CO₂ từ cacbon và khí oxi.`,
  T`$$n=\frac{35.2}{44}=0.80\text{ mol}$$

$$Q=0.80\cdot(-393.5)=-315\text{ kJ}$$

Phản ứng **tỏa** khoảng 315 kJ.`),
  B('b5', 'nh', 'Đông đặc 1 g nước', 5, T`Tính biến thiên enthalpy khi 1.0 g nước đông đặc ở 0 °C. Nhiệt nóng chảy là 1.435 kcal/mol.`,
  T`Đông đặc ngược với nóng chảy nên đổi dấu.

$$n=\frac{1.0}{18}=0.0556\text{ mol}$$

$$\Delta H=-0.0556\cdot1.435=-0.080\text{ kcal}$$

Đổi đơn vị: $-0.080$ kcal là khoảng $-334$ J. Nước tỏa nhiệt khi đông.`),
  B('b6', 'nh', 'Thăng hoa 100 g CO₂', 4, T`Tính enthalpy thăng hoa của 100 g CO₂ ở 183 K. Nhiệt thăng hoa là 3.87 kcal/mol.`,
  T`$$n=\frac{100}{44}=2.27\text{ mol}$$

$$\Delta H=2.27\cdot3.87=8.80\text{ kcal}=36.8\text{ kJ}$$

Dấu dương: thăng hoa thu nhiệt.`),
  B('b7', 'nh', 'Nhiệt tạo thành của metan', 8, T`Ở 298 K, nhiệt cháy của metan, than chì, hydro lần lượt là −890.3, −395, −258.8 kJ/mol. Tính nhiệt tạo thành của CH₄.`,
  T`1. CH₄ + 2O₂ → CO₂ + 2H₂O, $\Delta H_1=-890.3$
2. C + O₂ → CO₂, $\Delta H_2=-395$
3. H₂ + ½O₂ → H₂O, $\Delta H_3=-258.8$

Cần: C + 2H₂ → CH₄. Lấy (2) + 2·(3) − (1):

$$\Delta H_f^o=\Delta H_2+2\Delta H_3-\Delta H_1$$

$$\Delta H_f^o=-395+2(-258.8)+890.3=-22.3\text{ kJ/mol}$$

**Số liệu của đề có vẻ in nhầm.** Nhiệt cháy của hydro thật ra là −285.8 kJ/mol (đề in −258.8, đảo hai chữ số), và bài 12 trong cùng tệp cũng dùng −285.8. Thay −285.8 và −393.5 thì ra $-74.8$ kJ/mol, đúng giá trị trong bảng tra. Đề còn in thiếu hệ số ở phương trình cháy của H₂. Dung nên hỏi thầy dùng số nào.`),
  B('b8', 'nh', 'Nhiệt tạo thành của metanol lỏng', 7, T`Tính nhiệt tạo thành chuẩn của CH₃OH(l), biết:

1. CH₃OH(l) + 3/2 O₂(g) → CO₂(g) + 2H₂O(l), $\Delta H^o=-726$ kJ/mol
2. Nhiệt cháy của than chì là −393 kJ/mol
3. Nhiệt tạo thành của H₂O(l) là −286 kJ/mol`,
  T`Áp dụng cho phản ứng (1), O₂ là đơn chất nên bằng 0:

$$\Delta H_1=\Delta H_f(\text{CO}_2)+2\Delta H_f(\text{H}_2\text{O})-\Delta H_f(\text{CH}_3\text{OH})$$

$$\Delta H_f(\text{CH}_3\text{OH})=-393+2(-286)-(-726)=-239\text{ kJ/mol}$$

Nhiệt cháy của than chì chính là nhiệt tạo thành của CO₂.`),
  B('b9', 'nh', 'Năng lượng liên kết C–Cl trong CCl₄', 10, T`Tính $\Delta H$ của quá trình CCl₄(g) → C(g) + 4Cl(g) và năng lượng liên kết C–Cl, biết:

1. CCl₄(l) → CCl₄(g), $\Delta H^o=30.5$ kJ/mol
2. C(s) → C(g), $\Delta H^o=715.0$ kJ/mol
3. Cl₂(g) → 2Cl(g), $\Delta H^o=242$ kJ/mol
4. C(s) + 2Cl₂(g) → CCl₄(l), $\Delta H^o=-135.5$ kJ/mol`,
  T`Ghép các phương trình để ra quá trình cần tìm:

- đảo (1): CCl₄(g) → CCl₄(l), −30.5
- đảo (4): CCl₄(l) → C(s) + 2Cl₂(g), +135.5
- (2): C(s) → C(g), +715.0
- 2·(3): 2Cl₂(g) → 4Cl(g), +484

$$\Delta H=-30.5+135.5+715.0+484=1304\text{ kJ/mol}$$

Có 4 liên kết C–Cl:

$$D(\text{C–Cl})=\frac{1304}4=326\text{ kJ/mol}$$

**Chỗ in nhầm:** tệp đề in vế trái của phương trình (4) là C(g) + 4Cl(g). App hiểu đây là nhiệt tạo thành của CCl₄ lỏng từ C(s) và Cl₂, vì chỉ hiểu vậy thì mới cần tới (2) và (3).`),
  B('b10', 'nh', 'Phân hủy SO₃', 5, T`Cho biết:

1. S(s) + O₂(g) → SO₂(g), $\Delta H=-296.8$ kJ/mol
2. S(s) + 3/2 O₂(g) → SO₃(g), $\Delta H=-395.6$ kJ/mol

Tính $\Delta H$ của 2SO₃(g) → 2SO₂(g) + O₂(g).`,
  T`Lấy 2·(1) − 2·(2):

$$\Delta H=2(-296.8)-2(-395.6)=+197.6\text{ kJ}$$

Phản ứng thu nhiệt.`),
  B('b11', 'nh', 'Nhiệt tạo thành của H₂O₂ lỏng', 10, T`Tính nhiệt tạo thành của H₂O₂(l) ở 25 °C, biết:

1. H₂(g) + ½O₂(g) → H₂O(g), −241.82 kJ/mol
2. 2H(g) + O(g) → H₂O(g), −926.92 kJ/mol
3. 2H(g) + 2O(g) → H₂O₂(g), −1070.60 kJ/mol
4. 2O(g) → O₂(g), −498.34 kJ/mol
5. H₂O₂(l) → H₂O₂(g), +51.46 kJ/mol`,
  T`Cần: H₂(g) + O₂(g) → H₂O₂(l). Lấy (1) − (2) + (3) − ½·(4) − (5):

- (1): H₂ + ½O₂ → H₂O(g), −241.82
- đảo (2): H₂O(g) → 2H + O, +926.92
- nửa của (4) đảo chiều: ½O₂ → O, +249.17
- (3): 2H + 2O → H₂O₂(g), −1070.60
- đảo (5): H₂O₂(g) → H₂O₂(l), −51.46

$$\begin{aligned}\Delta H_f^o&=-241.82+926.92+249.17\\&\quad-1070.60-51.46=-187.79\text{ kJ/mol}\end{aligned}$$`),
  B('b12', 'nh', 'Phản ứng của HCl với F₂', 8, T`Cho biết:

1. 4HCl(g) + O₂(g) → 2H₂O(l) + 2Cl₂(g), −202.4 kJ
2. ½H₂(g) + ½F₂(g) → HF(l), −600.0 kJ
3. H₂(g) + ½O₂(g) → H₂O(l), −285.8 kJ

Tính $\Delta H^o$ của 2HCl(g) + F₂(g) → 2HF(l) + Cl₂(g).`,
  T`Lấy ½·(1) + 2·(2) − (3):

- ½·(1): 2HCl + ½O₂ → H₂O(l) + Cl₂, −101.2
- 2·(2): H₂ + F₂ → 2HF(l), −1200.0
- đảo (3): H₂O(l) → H₂ + ½O₂, +285.8

Cộng lại, H₂O, H₂, ½O₂ triệt tiêu.

$$\Delta H^o=-101.2-1200.0+285.8=-1015.4\text{ kJ}$$`),
  B('b13', 'nh', 'Ước tính nhiệt phản ứng từ năng lượng liên kết', 10, T`Dùng năng lượng liên kết để ước tính nhiệt của các phản ứng khí:

a) N₂ + 3H₂ → 2NH₃

b) CH₄ + Cl₂ → CH₃Cl + HCl

c) CO + H₂O → CO₂ + H₂

Trích bảng của đề (kJ/mol): N≡N 945, H–H 436, N–H 391, C–H 413, Cl–Cl 242, C–Cl 339, H–Cl 432, C≡O 1072, O–H 463, C=O trong CO₂ 799.`,
  T`$\Delta H\approx$ tổng năng lượng liên kết đứt trừ tổng năng lượng liên kết tạo thành.

a) Đứt 1 N≡N và 3 H–H, tạo 6 N–H:

$$\Delta H=945+3\cdot436-6\cdot391=-93\text{ kJ}$$

b) Đứt 1 C–H và 1 Cl–Cl, tạo 1 C–Cl và 1 H–Cl:

$$\Delta H=413+242-339-432=-116\text{ kJ}$$

c) Đứt 1 C≡O và 2 O–H, tạo 2 C=O và 1 H–H:

$$\Delta H=1072+2\cdot463-2\cdot799-436=-36\text{ kJ}$$

Câu a gần đúng với $-92.4$ kJ của bài 3. Trong CO₂ phải dùng 799, không dùng 732.`),
  B('b14', 'nh', 'Thay Cl bằng F trong CClF₃', 5, T`Dùng năng lượng liên kết để ước tính nhiệt của CClF₃(g) + F₂(g) → CF₄(g) + Cl₂(g). Trích bảng (kJ/mol): C–Cl 339, F–F 155, C–F 485, Cl–Cl 242.`,
  T`Ba liên kết C–F có sẵn ở cả hai vế nên triệt tiêu. Chỉ còn: đứt 1 C–Cl, 1 F–F; tạo 1 C–F, 1 Cl–Cl.

$$\Delta H=339+155-485-242=-233\text{ kJ/mol}$$`),
  B('b15', 'nh', 'Nhiệt tạo thành của HCl và HF', 7, T`a) Dùng năng lượng liên kết để ước tính nhiệt tạo thành của HCl(g) và HF(g). Trích bảng (kJ/mol): H–H 436, Cl–Cl 242, F–F 155, H–Cl 432, H–F 565.

b) So với giá trị trong bảng tra.`,
  T`a) Phản ứng tạo 1 mol: ½H₂ + ½Cl₂ → HCl

$$\Delta H_f(\text{HCl})=\frac{436}2+\frac{242}2-432=-93\text{ kJ/mol}$$

$$\Delta H_f(\text{HF})=\frac{436}2+\frac{155}2-565=-269.5\text{ kJ/mol}$$

b) Tệp đề không kèm Appendix K. Bảng tra thông dụng ghi khoảng −92 kJ/mol cho HCl và khoảng −271 kJ/mol cho HF. Hai kết quả rất sát, vì phân tử hai nguyên tử không phải dùng giá trị trung bình.`),

  /* ===== Part II: entropy ===== */
  B('b16', 'en', 'Làm lạnh muối ăn', 4, T`Làm lạnh NaCl rắn từ 25 °C xuống 0 °C, entropy thay đổi −4.4 J/(mol·K). Độ hỗn loạn tăng hay giảm? Giải thích ở mức phân tử.`,
  T`$\Delta S<0$ nên độ hỗn loạn **giảm**.

Trong tinh thể, các ion Na⁺ và Cl⁻ không chạy đi đâu mà chỉ dao động quanh vị trí của mình. Nhiệt độ giảm thì chúng dao động yếu hơn, vị trí trật tự hơn, nên entropy nhỏ đi. Thay đổi này bé vì chất vẫn ở thể rắn, không có chuyển thể.`),
  B('b17', 'en', 'Tính biến thiên entropy của ba phản ứng', 12, T`Tính $\Delta S^o$ ở 298 K, so sánh dấu và độ lớn, giải thích:

a) 2NO(g) + H₂(g) → N₂O(g) + H₂O(g)

b) 2N₂O₅(g) → 4NO₂(g) + O₂(g)

c) 2NH₄NO₃(s) → 2N₂(g) + 4H₂O(g) + O₂(g)

Entropy chuẩn, J/(mol·K): NO 210.7; H₂ 130.6; N₂O 219.7; H₂O(g) 188.7; N₂O₅(g) 355.6; NO₂ 240.0; O₂ 205.0; NH₄NO₃(s) 151.1; N₂ 191.5.`,
  T`$$\Delta S^o=\sum nS^o(\text{sản phẩm})-\sum nS^o(\text{chất đầu})$$

a) 

$$\Delta S^o=219.7+188.7-2\cdot210.7-130.6=-143.6\text{ J/K}$$

b) 

$$\Delta S^o=4\cdot240.0+205.0-2\cdot355.6=+453.8\text{ J/K}$$

c) 

$$\begin{aligned}\Delta S^o&=2\cdot191.5+4\cdot188.7+205.0\\&\quad-2\cdot151.1=+1040.6\text{ J/K}\end{aligned}$$

**Giải thích bằng số mol khí:**
- a) 3 mol khí thành 2 mol: giảm, nên âm.
- b) 2 mol khí thành 5 mol: tăng.
- c) chất rắn thành 7 mol khí: tăng nhiều nhất.

Tệp đề bảo lấy số ở Appendix K nhưng không kèm bảng. App dùng số của bảng tra thông dụng. Appendix 2 trong sách Chang cho số gần như vậy (NO 210.6; H₂ 131.0; N₂O 219.99), nên kết quả chỉ lệch vài phần mười. Bảng của Chang không có N₂O₅.`),
  B('b18', 'en', 'Năng lượng Gibbs khi hòa tan NaI', 5, T`Ở 25 °C, năng lượng Gibbs tạo thành chuẩn (kJ/mol): NaI(s) −286.06; Na⁺(aq) −261.90; I⁻(aq) −51.57. Tính $\Delta G^o$ của NaI(s) → Na⁺(aq) + I⁻(aq).`,
  T`$$\Delta G^o=-261.90-51.57-(-286.06)=-27.41\text{ kJ/mol}$$

$\Delta G^o<0$ nên NaI tự tan trong nước.`),
  B('b19', 'en', 'Đốt cacbon thành CO₂ hay CO', 10, T`Xét ở 25 °C:

1. C(s) + O₂(g) → CO₂(g), $\Delta H^o=-393$ kJ/mol, $\Delta S^o=2.86$ J/(mol·K)
2. C(s) + ½O₂(g) → CO(g), $\Delta H^o=-110.52$ kJ/mol, $\Delta S^o=89.36$ J/(mol·K)

a) Nhiệt độ tăng thì phản ứng (1) thuận lợi hơn hay kém đi? b) Phản ứng (2) thì sao? c) So sánh mức phụ thuộc nhiệt độ của hai phản ứng.`,
  T`Dùng $\Delta G=\Delta H-T\Delta S$, coi $\Delta H$, $\Delta S$ không đổi. Đổi $\Delta S$ ra kJ.

| | 298 K | 1000 K |
|---|---|---|
| (1) | −393.9 kJ/mol | −395.9 kJ/mol |
| (2) | −137.1 kJ/mol | −199.9 kJ/mol |

a) $\Delta S>0$ nên $\Delta G$ âm hơn khi nóng lên: thuận lợi hơn, nhưng **rất ít**.

b) Cũng thuận lợi hơn, và **nhiều hơn hẳn**.

c) Phản ứng (1) có 1 mol khí ở cả hai vế nên $\Delta S$ gần bằng 0, $\Delta G$ gần như không đổi. Phản ứng (2) từ ½ mol khí thành 1 mol khí, $\Delta S$ lớn gấp khoảng 31 lần, nên phụ thuộc nhiệt độ mạnh hơn. Vì vậy ở nhiệt độ cao CO dễ sinh ra.`),

  /* ===== Part II: cân bằng ===== */
  B('b20', 'cb', 'Hằng số cân bằng của phản ứng ngược', 3, T`Phản ứng 2HCl(g) ⇌ H₂(g) + Cl₂(g) có $K_c=4.17\cdot10^{-34}$ ở 25 °C. Tính hằng số cân bằng của H₂(g) + Cl₂(g) ⇌ 2HCl(g) ở cùng nhiệt độ.`,
  T`Đảo chiều phản ứng thì lấy nghịch đảo:

$$K_c'=\frac1{K_c}=\frac1{4.17\cdot10^{-34}}=2.40\cdot10^{33}$$

Giá trị rất lớn: H₂ và Cl₂ phản ứng gần như hết.`),
  B('b21', 'cb', 'Tính Kc của phản ứng tạo H₂S', 6, T`Ở 700 °C: 2H₂(g) + S₂(g) ⇌ 2H₂S(g). Lúc cân bằng, bình 12.0 L có 2.50 mol H₂, $1.35\cdot10^{-5}$ mol S₂ và 8.70 mol H₂S. Tính $K_c$.`,
  T`Đổi số mol ra nồng độ, chia cho 12.0 L:

- $[\text{H}_2]=2.50/12.0=0.208$ M
- $[\text{S}_2]=1.35\cdot10^{-5}/12.0=1.125\cdot10^{-6}$ M
- $[\text{H}_2\text{S}]=8.70/12.0=0.725$ M

$$K_c=\frac{[\text{H}_2\text{S}]^2}{[\text{H}_2]^2[\text{S}_2]}=\frac{0.725^2}{0.208^2\cdot1.125\cdot10^{-6}}=1.08\cdot10^7$$`),
  B('b22', 'cb', 'Kp và Kc của phản ứng nung đá vôi', 6, T`CaCO₃(s) ⇌ CaO(s) + CO₂(g). Ở 350 °C, áp suất hỗn hợp lúc cân bằng là 0.105 atm. Tính $K_p$ và $K_c$.`,
  T`CaCO₃ và CaO là chất rắn nên không có trong biểu thức. Khí duy nhất là CO₂.

$$K_p=p(\text{CO}_2)=0.105$$

$\Delta n=1-0=1$, $T=350+273=623$ K:

$$K_c=\frac{K_p}{RT}=\frac{0.105}{0.0821\cdot623}=2.05\cdot10^{-3}$$`),
  B('b23', 'cb', 'Đoán chiều tổng hợp amoniac', 6, T`N₂(g) + 3H₂(g) ⇌ 2NH₃(g), $K_c=1.2$ ở 375 °C. Ban đầu $[\text{H}_2]=0.76$ M, $[\text{N}_2]=0.60$ M, $[\text{NH}_3]=0.48$ M. Khi tới cân bằng, khí nào tăng, khí nào giảm nồng độ?`,
  T`$$Q=\frac{[\text{NH}_3]^2}{[\text{N}_2][\text{H}_2]^3}=\frac{0.48^2}{0.60\cdot0.76^3}=0.87$$

$Q<K_c$ nên phản ứng chạy theo chiều **thuận**.

NH₃ **tăng**, còn N₂ và H₂ **giảm**.`),
  B('b24', 'cb', 'Nồng độ lúc cân bằng, Kc = 4,2', 8, T`H₂(g) + CO₂(g) ⇌ H₂O(g) + CO(g), $K_c=4.2$ ở 1650 °C. Bơm 0.80 mol H₂ và 0.80 mol CO₂ vào bình 5.0 L. Tính nồng độ mỗi chất lúc cân bằng.`,
  T`Nồng độ đầu: $0.80/5.0=0.160$ M.

| | H₂ | CO₂ | H₂O | CO |
|---|---|---|---|---|
| Ban đầu | 0.160 | 0.160 | 0 | 0 |
| Thay đổi | $-x$ | $-x$ | $+x$ | $+x$ |
| Cân bằng | $0.160-x$ | $0.160-x$ | $x$ | $x$ |

$$K_c=\frac{x^2}{(0.160-x)^2}=4.2$$

Hai vế đều là bình phương nên lấy căn:

$$\frac x{0.160-x}=2.05\quad\Rightarrow\quad x=0.108$$

$[\text{H}_2\text{O}]=[\text{CO}]=0.108$ M, $[\text{H}_2]=[\text{CO}_2]=0.160-0.108=0.052$ M.`),
  B('b25', 'cb', 'Thêm CO₂ vào hệ đang cân bằng', 12, T`Ở 686 °C: H₂(g) + CO₂(g) ⇌ H₂O(g) + CO(g). Lúc cân bằng: [CO] = 0.050 M, [H₂] = 0.045 M, [CO₂] = 0.086 M, [H₂O] = 0.040 M.

a) Tính $K_c$.

b) Thêm CO₂ để nồng độ của nó lên 0.50 M. Tính nồng độ các khí khi cân bằng lập lại.`,
  T`a) 

$$K_c=\frac{[\text{H}_2\text{O}][\text{CO}]}{[\text{H}_2][\text{CO}_2]}=\frac{0.040\cdot0.050}{0.045\cdot0.086}=0.52$$

b) Thêm chất đầu nên cân bằng chuyển theo chiều thuận.

| | H₂ | CO₂ | H₂O | CO |
|---|---|---|---|---|
| Ban đầu | 0.045 | 0.50 | 0.040 | 0.050 |
| Thay đổi | $-x$ | $-x$ | $+x$ | $+x$ |

$$\frac{(0.040+x)(0.050+x)}{(0.045-x)(0.50-x)}=0.517$$

Khai triển được $0.483x^2+0.372x-0.00963=0$. Nghiệm dương: $x=0.025$.

- $[\text{H}_2]=0.045-0.025=0.020$ M
- $[\text{CO}_2]=0.50-0.025=0.475$ M (khoảng 0.48)
- $[\text{H}_2\text{O}]=0.040+0.025=0.065$ M
- $[\text{CO}]=0.050+0.025=0.075$ M`),

  /* ===== Part II: axit, bazơ ===== */
  B('b26', 'ab', 'Nồng độ OH⁻ trong dung dịch HCl', 3, T`Tính nồng độ OH⁻ trong dung dịch HCl $1.4\cdot10^{-3}$ M.`,
  T`HCl là axit mạnh, phân ly hết: $[\text{H}^+]=1.4\cdot10^{-3}$ M.

$$[\text{OH}^-]=\frac{10^{-14}}{1.4\cdot10^{-3}}=7.1\cdot10^{-12}\text{ M}$$`),
  B('b27', 'ab', 'Phân loại axit, bazơ Brønsted', 6, T`Mỗi chất sau là axit Brønsted, bazơ Brønsted hay cả hai? a) H₂O; b) OH⁻; c) H₃O⁺; d) NH₃; e) NH₄⁺; g) NO₃⁻; h) CO₃²⁻; i) HBr; j) HCN`,
  T`| Loại | Chất |
|---|---|
| **Axit** (cho H⁺) | H₃O⁺, NH₄⁺, HBr, HCN |
| **Bazơ** (nhận H⁺) | OH⁻, NH₃, NO₃⁻, CO₃²⁻ |
| **Cả hai** | H₂O |

- H₂O nhận H⁺ thành H₃O⁺, cho H⁺ thành OH⁻.
- NO₃⁻ là bazơ liên hợp của axit mạnh HNO₃ nên là bazơ rất yếu.
- NH₃ trong nước là bazơ. Nó chỉ cho H⁺ khi gặp bazơ cực mạnh, bài phổ thông không xét.`),
  B('b28', 'ab', 'Các ion trong dung dịch KHSO₄', 8, T`Tính nồng độ HSO₄⁻, SO₄²⁻, H⁺ trong dung dịch KHSO₄ 0.20 M. $K_a$ của HSO₄⁻ là $1.3\cdot10^{-2}$.`,
  T`KHSO₄ phân ly hết thành K⁺ và HSO₄⁻ 0.20 M. Sau đó HSO₄⁻ ⇌ H⁺ + SO₄²⁻, gọi phần phân ly là $x$:

$$\frac{x^2}{0.20-x}=1.3\cdot10^{-2}$$

$K_a$ khá lớn nên không bỏ $x$ ở mẫu được. Giải $x^2+0.013x-0.0026=0$:

$$x=\frac{-0.013+\sqrt{0.013^2+4\cdot0.0026}}2=0.045$$

$[\text{H}^+]=[\text{SO}_4^{2-}]=0.045$ M, $[\text{HSO}_4^-]=0.20-0.045=0.155$ M (khoảng 0.16).`),
  B('b29', 'ab', 'pH của axit nitrơ', 7, T`Dung dịch HNO₂ 0.20 M, $K_a=4.5\cdot10^{-4}$. a) Tính pH. b) Tính nồng độ NO₂⁻.`,
  T`HNO₂ ⇌ H⁺ + NO₂⁻

$$\frac{x^2}{0.20-x}=4.5\cdot10^{-4}$$

Bỏ $x$ ở mẫu: $x\approx\sqrt{4.5\cdot10^{-4}\cdot0.20}=9.5\cdot10^{-3}$, bằng 4.7% của 0.20, dưới 5% nên chấp nhận được. Giải đúng phương trình bậc hai thì $x=9.3\cdot10^{-3}$.

a) 

$$\text{pH}=-\log(9.3\cdot10^{-3})=2.03$$

b) $[\text{NO}_2^-]=x=9.3\cdot10^{-3}$ M.

Dùng công thức gần đúng thì pH là 2.02, lệch không đáng kể.`),
  B('b30', 'ab', 'Phần trăm điện ly của axit propanoic', 5, T`Axit propanoic C₂H₅COOH có $K_a=1.3\cdot10^{-5}$, là axit một nấc. Tính phần trăm điện ly trong dung dịch 0.65 M.`,
  T`$$[\text{H}^+]\approx\sqrt{K_aC}=\sqrt{1.3\cdot10^{-5}\cdot0.65}=2.9\cdot10^{-3}\text{ M}$$

$$\alpha=\frac{2.9\cdot10^{-3}}{0.65}\cdot100\%=0.45\%$$

Nhỏ hơn 5% nhiều nên dùng công thức gần đúng là được.`),
  B('b31', 'ab', 'pH của axit cacbonic, bỏ qua nấc hai', 8, T`H₂CO₃ có $K_{a1}=4.2\cdot10^{-7}$, $K_{a2}=4.8\cdot10^{-11}$. Giải thích vì sao tính pH không cần dùng $K_{a2}$, lấy dung dịch 0.10 M làm ví dụ.`,
  T`Nấc 1: H₂CO₃ ⇌ H⁺ + HCO₃⁻

$$[\text{H}^+]\approx\sqrt{4.2\cdot10^{-7}\cdot0.10}=2.0\cdot10^{-4}\text{ M}$$

$$\text{pH}=3.69$$

Nấc 2: HCO₃⁻ ⇌ H⁺ + CO₃²⁻. Vì $[\text{H}^+]\approx[\text{HCO}_3^-]$ nên:

$$[\text{CO}_3^{2-}]\approx K_{a2}=4.8\cdot10^{-11}\text{ M}$$

Lượng H⁺ do nấc 2 sinh ra cũng chỉ $4.8\cdot10^{-11}$ M, nhỏ hơn nấc 1 hàng triệu lần. Hơn nữa H⁺ của nấc 1 còn đẩy nấc 2 về phía trái. Vì vậy bỏ qua nấc 2.`),
  B('b32', 'ab', 'pH của dung dịch đệm amoni', 5, T`Tính pH của dung dịch đệm gồm NH₃ 0.15 M và NH₄Cl 0.35 M. $K_a$ của NH₄⁺ là $5.6\cdot10^{-10}$.`,
  T`$$\text{p}K_a=-\log(5.6\cdot10^{-10})=9.25$$

Bazơ là NH₃, axit là NH₄⁺:

$$\text{pH}=9.25+\log\frac{0.15}{0.35}=9.25-0.37=8.88$$`),
  B('b33', 'ab', 'pH của dung dịch natri axetat', 6, T`Tính pH của dung dịch CH₃COONa 0.36 M, biết $K_a$ của CH₃COOH là $1.8\cdot10^{-5}$.`,
  T`CH₃COO⁻ là bazơ yếu: CH₃COO⁻ + H₂O ⇌ CH₃COOH + OH⁻

$$K_b=\frac{K_w}{K_a}=\frac{10^{-14}}{1.8\cdot10^{-5}}=5.6\cdot10^{-10}$$

$$[\text{OH}^-]\approx\sqrt{5.6\cdot10^{-10}\cdot0.36}=1.4\cdot10^{-5}\text{ M}$$

$\text{pOH}=4.85$ nên $\text{pH}=14-4.85=9.15$. Dung dịch có tính bazơ.`),
  B('b34', 'ab', 'pH của dung dịch NaHCO₃', 6, T`Dự đoán pH của dung dịch NaHCO₃. Cho $K_{a1}=4.2\cdot10^{-7}$, $K_{a2}=4.8\cdot10^{-11}$ của H₂CO₃.`,
  T`HCO₃⁻ lưỡng tính. So hai khả năng:

- Cho H⁺: $K_{a2}=4.8\cdot10^{-11}$
- Nhận H⁺: $K_b=K_w/K_{a1}=10^{-14}/(4.2\cdot10^{-7})=2.4\cdot10^{-8}$

$K_b>K_{a2}$ nên nhận H⁺ mạnh hơn, dung dịch có **tính bazơ**, pH > 7.

Ước tính:

$$\text{pH}\approx\frac{\text{p}K_{a1}+\text{p}K_{a2}}2=\frac{6.38+10.32}2=8.35$$`),

  /* ===== Part II: tích số tan ===== */
  B('b35', 'kt', 'Độ tan của AgCl theo g/L', 5, T`Tính độ tan của AgCl theo g/L, biết $K_{sp}=1.6\cdot10^{-10}$.`,
  T`AgCl(s) ⇌ Ag⁺ + Cl⁻, nên $K_{sp}=s^2$.

$$s=\sqrt{1.6\cdot10^{-10}}=1.26\cdot10^{-5}\text{ mol/L}$$

Khối lượng mol của AgCl là 143.4 g/mol:

$$1.26\cdot10^{-5}\cdot143.4=1.8\cdot10^{-3}\text{ g/L}$$`),
  B('b36', 'kt', 'Trộn NaOH với CaCl₂ có kết tủa không', 7, T`Thêm 2.00 mL NaOH 0.200 M vào 1.00 L CaCl₂ 0.100 M. Có kết tủa Ca(OH)₂ không? $K_{sp}=8.0\cdot10^{-6}$.`,
  T`Thể tích tổng: $1.002$ L.

$$[\text{OH}^-]=\frac{0.00200\cdot0.200}{1.002}=3.99\cdot10^{-4}\text{ M}$$

$$[\text{Ca}^{2+}]=\frac{1.00\cdot0.100}{1.002}=0.0998\text{ M}$$

$$Q=[\text{Ca}^{2+}][\text{OH}^-]^2=0.0998\cdot(3.99\cdot10^{-4})^2=1.6\cdot10^{-8}$$

$Q<K_{sp}$ nên **không** có kết tủa. Nhớ bình phương nồng độ OH⁻.`),
  B('b37', 'kt', 'Độ tan của AgBr khi có ion chung', 6, T`Tính độ tan (mol/L) của AgBr trong: a) nước nguyên chất; b) dung dịch NaBr 0.0010 M. $K_{sp}=7.7\cdot10^{-13}$.`,
  T`a) 

$$s=\sqrt{7.7\cdot10^{-13}}=8.8\cdot10^{-7}\text{ M}$$

b) Đã có sẵn $[\text{Br}^-]=0.0010$ M. Gọi độ tan là $s$, phần Br⁻ do AgBr thêm vào rất nhỏ nên bỏ qua:

$$s=\frac{K_{sp}}{[\text{Br}^-]}=\frac{7.7\cdot10^{-13}}{0.0010}=7.7\cdot10^{-10}\text{ M}$$

Ion chung làm độ tan giảm hơn 1000 lần.`),
  ]);

  STUDY.papers('BDHHDC', [
    { id: 'l1', name: 'Bộ luyện số 1: Part 1', min: 60, own: 1, about: 'App tự ghép từ bài tập. Phần cấu tạo nguyên tử, bảng tuần hoàn và liên kết, giống phần slide thầy đã dạy.', qs: [['ly-6', 1.5], ['a12', 1.5], ['a4', 1.5], ['a17', 1.5], ['a20', 1], ['a27', 1.5], ['a30', 1.5]] },
    { id: 'l2', name: 'Bộ luyện số 2: Part II', min: 60, own: 1, about: 'App tự ghép từ bài tập. Nhiệt hóa, entropy, cân bằng, axit–bazơ và tích số tan.', qs: [['b8', 1.5], ['b13', 2], ['b19', 1.5], ['b24', 2], ['b33', 1.5], ['b36', 1.5]] },
    { id: 'l3', name: 'Bộ luyện số 3: cả hai phần', min: 75, own: 1, about: 'App tự ghép từ bài tập. Nửa đầu là Part 1, nửa sau là Part II.', qs: [['ly-10', 1.5], ['a24', 1.5], ['a28', 1], ['a34', 1.5], ['b11', 1.5], ['b23', 1], ['b29', 1], ['b37', 1]] },
    { id: 'l4', name: 'Bộ luyện số 4: cả hai phần', min: 75, own: 1, about: 'App tự ghép từ bài tập. Nhiều câu giải thích hơn bộ số 3.', qs: [['ly-15', 1.5], ['a19', 1], ['a26', 1.5], ['a37', 1.5], ['b9', 1.5], ['b18', 0.5], ['b25', 1.5], ['b32', 1]] },
  ]);
}
