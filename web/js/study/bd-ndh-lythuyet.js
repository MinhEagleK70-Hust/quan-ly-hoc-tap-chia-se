/* Nhiệt động học (BDNDH): 10 bài học theo các file slide và công thức phải nhớ, giao diện ở js/lesson.js. Soạn từ slide của thầy Lương Minh Báu.
   r là chỗ xem lại trong slide [[mã tệp, từ trang, đến trang]]. "Ví dụ slide" và "Ví dụ của thầy" lấy đề từ tài liệu, lời giải do app soạn theo cách của slide. "Ví dụ tự soạn" là cả đề lẫn lời giải do app soạn.
   Viết số bằng dấu chấm (2.85), hàm r tự đổi thành dấu phẩy khi hiện. Hình nằm trong bd-ndh-hinh.js. */
{
  const r = STUDY.dam.r;

  STUDY.lessons('BDNDH', {
    /* ===== Khí lý tưởng ===== */
    nk: { hook: 'Biết ba trong bốn đại lượng P, V, m, T thì tính được đại lượng còn lại. Phần này ngắn, nhưng bài chu trình nào cũng dùng.', p: [
      { h: 'Đọc đề tiếng Anh', m: r`| Trong đề | Nghĩa |
|---|---|
| pressure, temperature, specific volume | áp suất, nhiệt độ, thể tích riêng |
| closed system / open system | hệ kín (khối lượng không đổi) / hệ hở (có dòng chảy qua) |
| isobaric, isochoric, isothermal | đẳng áp, đẳng tích, đẳng nhiệt |
| adiabatic, isentropic | đoạn nhiệt, đẳng entropy |
| rigid tank | bình cứng, thể tích không đổi |
| gage pressure / absolute pressure | áp suất đồng hồ / áp suất tuyệt đối |
| compression ratio, cutoff ratio | tỉ số nén, tỉ số cắt nhiên liệu |
| condenser, evaporator, compressor | bình ngưng, bình bay hơi, máy nén |
| throttling (expansion) valve | van tiết lưu |
| insulation, thermal conductivity | lớp cách nhiệt, hệ số dẫn nhiệt |
| steady state | trạng thái ổn định, không đổi theo thời gian |` },
      { h: 'Phương trình khí lý tưởng', r: [['c1', 48, 52]], m: r`$$PV=mRT\qquad\text{hay}\qquad Pv=RT$$

Hằng số khí của từng chất:

$$R=\frac{8.314}{\mu}$$

Không khí có $\mu=29$ nên $R=0.287$ kJ/(kg·K).

Ba điều hay sai:

- T phải là **K**: cộng thêm 273.
- P phải là áp suất **tuyệt đối**. Đề cho áp suất đồng hồ (gage) thì cộng thêm áp suất khí quyển.
- Dùng P bằng **kPa**, V bằng m³, R bằng kJ/(kg·K) thì các đơn vị tự khớp. Nhớ 1 bar = 100 kPa.` },
      { h: 'Hai trạng thái của cùng một lượng khí', m: r`Khối lượng không đổi thì lập tỉ số, khỏi cần R:

$$\frac{P_1V_1}{T_1}=\frac{P_2V_2}{T_2}$$

- Bình cứng: $V$ không đổi, nên $\dfrac{P_2}{P_1}=\dfrac{T_2}{T_1}$.
- Đẳng áp: $P$ không đổi, nên $\dfrac{V_2}{V_1}=\dfrac{T_2}{T_1}$.` },
      { h: 'Ví dụ của thầy: lốp xe', r: [['b1', 1, 1]], m: r`Lốp xe 0.025 m³, không khí ở 25°C, đồng hồ chỉ 210 kPa, khí quyển 100 kPa. Lốp nóng lên 50°C. Hỏi áp suất tăng bao nhiêu và phải xả bao nhiêu khí để về áp suất cũ?

Áp suất tuyệt đối lúc đầu: $P_1=210+100=310$ kPa.

$$P_2=310\cdot\frac{323}{298}=336\text{ kPa},\qquad\Delta P=26\text{ kPa}$$

$$m_1=\frac{310\cdot0.025}{0.287\cdot298}=0.0906\text{ kg},\qquad m_2=\frac{310\cdot0.025}{0.287\cdot323}=0.0836\text{ kg}$$

Phải xả $0.0906-0.0836=0.0070$ kg, tức 7 g.` },
      { h: 'Hỗn hợp khí và khí thực', r: [['c1', 53, 61]], m: r`Hỗn hợp khí: tính phân tử khối trung bình theo phần thể tích, rồi dùng như một chất.

$$\mu=\sum\mu_ir_i,\qquad R=\frac{8.314}{\mu}$$

Khí thực, khi áp suất cao hoặc gần điểm tới hạn: thêm hệ số nén $Z$ tra trên biểu đồ, $Pv=ZRT$. Muốn chính xác thì tra thẳng bảng hơi quá nhiệt.` },
    ] },

    /* ===== Tra bảng ===== */
    bt: { hook: 'Nước và môi chất lạnh không dùng được PV = mRT vì chúng đổi pha. Phải tra bảng, và thi được mang bảng theo.', p: [
      { h: 'Năm trạng thái', f: 'ndPha', r: [['c2', 25, 32]], m: r`Đun nước ở một áp suất cố định thì nó đi qua lần lượt: lỏng nén, lỏng bão hòa, hỗn hợp, hơi bão hòa khô, hơi quá nhiệt.

Chữ nhỏ trong bảng: **f** là lỏng bão hòa, **g** là hơi bão hòa, **fg** là hiệu của hai cái ($h_{fg}=h_g-h_f$).` },
      { h: 'Biết đang ở trạng thái nào', r: [['c2', 33, 39]], m: r`Mở bảng bão hòa trước, rồi so sánh:

| Đề cho | So với | Kết luận |
|---|---|---|
| P và T | $T_s$ ở áp suất đó | T thấp hơn: lỏng nén. T cao hơn: quá nhiệt |
| P (hoặc T) và v, u, h, s | cột f và cột g | nhỏ hơn f: lỏng nén. Giữa f và g: hỗn hợp. Lớn hơn g: quá nhiệt |
| "saturated liquid" | không cần so | lấy cột f |
| "saturated vapor" | không cần so | lấy cột g |` },
      { h: 'Độ khô x', r: [['c2', 34, 36]], m: r`$x$ là phần khối lượng đã thành hơi: $x=\dfrac{m_g}{m}$. Chỉ hỗn hợp mới có $x$.

$$y=y_f+x\,(y_g-y_f)\qquad\Leftrightarrow\qquad x=\frac{y-y_f}{y_g-y_f}$$

$y$ là v, u, h hay s đều được. Cách làm: dùng đại lượng đề cho để tìm $x$, rồi dùng $x$ tính các đại lượng còn lại.` },
      { h: 'Nội suy khi không có đúng dòng', r: [['c2', 40, 43]], m: r`$$y=y_1+(y_2-y_1)\,\frac{x-x_1}{x_2-x_1}$$

Ví dụ: hơi nước 1 MPa, 215°C. Bảng có 200°C ($v=0.2060$) và 240°C ($v=0.2275$):

$$v=0.2060+(0.2275-0.2060)\cdot\frac{215-200}{240-200}=0.2141\text{ m}^3\text{/kg}$$` },
      { h: 'Ví dụ của thầy: R-134a trong bình', r: [['b1', 4, 4], ['sc', 22, 22]], m: r`Bình 80 L chứa 4 kg R-134a ở 160 kPa. Tìm nhiệt độ, độ khô, enthalpy và thể tích phần hơi.

$$v=\frac{0.08}{4}=0.02\text{ m}^3\text{/kg}$$

Bảng A-12 ở 160 kPa: $v_f=0.0007437$, $v_g=0.12348$, $h_f=31.21$, $h_{fg}=209.9$. Vì $v$ nằm giữa nên là **hỗn hợp**, $T=T_s=-15.6$ °C.

$$x=\frac{0.02-0.0007437}{0.12348-0.0007437}=0.157$$

$$h=31.21+0.157\cdot209.9=64.1\text{ kJ/kg}$$

$$V_g=x\,m\,v_g=0.157\cdot4\cdot0.12348=0.0775\text{ m}^3$$` },
      { h: 'Bảng nào ở trang nào', m: r`Số trang là trang trong tệp PDF. In những dòng in đậm trước.

| Cần gì | Cengel | Borgnakke |
|---|---|---|
| R, cp, cv của các khí | A-1, A-2: trang 2 đến 5 | A.5: trang 6 |
| **Nước bão hòa** | A-4, A-5: trang 8 đến 11 | B.1.1, B.1.2: trang 22 đến 29 |
| **Hơi nước quá nhiệt** | A-6: trang 12 đến 15 | B.1.3: trang 30 đến 35 |
| **R-134a bão hòa** | A-11, A-12: trang 20 đến 22 | B.5.1: trang 56, 57 |
| **R-134a quá nhiệt** | A-13: trang 23, 24 | B.5.2: trang 58 đến 61 |
| **R-22** | không có | không có |
| Nước: k, Pr, độ nhớt | A-15: trang 26 | |
| **Không khí 1 atm: k, ν, Pr** | A-22: trang 34 | |
| Độ đen (emissivity) | A-26: trang 41, 42 | |` },
      { h: 'Không trộn hai quyển', m: r`Hai sách chọn **mốc 0 khác nhau** cho R-134a. Cùng hơi bão hòa ở 200 kPa, Cengel ghi $h=244.46$ còn Borgnakke ghi $h=392.15$. Cả hai đều đúng, vì ta chỉ dùng **hiệu** của h.

Một bài phải tra từ đầu tới cuối trong **một quyển**. Ghi rõ tên bảng vào bài làm để thầy đối chiếu.

App dùng Cengel cho nước và R-134a. Nếu Dung dùng Borgnakke thì các h khác, còn công, nhiệt và COP gần như giống.` },
    ] },

    /* ===== Định luật I ===== */
    d1: { hook: 'Năng lượng không tự mất đi: nhiệt cấp vào thì một phần thành công, phần còn lại làm khí nóng lên.', p: [
      { h: 'Hệ kín: khí trong xi lanh', r: [['c3', 45, 47]], m: r`$$\Delta U=Q-W$$

- $Q$ dương: khí **nhận** nhiệt. $Q$ âm: khí tỏa nhiệt.
- $W$ dương: khí **sinh** công (dãn ra). $W$ âm: khí nhận công (bị nén).

Khí lý tưởng: $\Delta U=mc_v(T_2-T_1)$ cho **mọi** quá trình, kể cả đẳng áp.

Với nước, môi chất lạnh thì tra $u$ trong bảng.` },
      { h: 'Công là diện tích dưới đường P–V', f: 'ndDaBien', r: [['c3', 42, 44], ['vd', 3, 5]], m: r`$$W=\int_1^2P\,dV$$

| Quá trình | Công W |
|---|---|
| Đẳng tích (V không đổi) | $0$ |
| Đẳng áp (P không đổi) | $P(V_2-V_1)$ |
| Đẳng nhiệt (T không đổi, khí lý tưởng) | $P_1V_1\ln\dfrac{V_2}{V_1}$ |
| Đa biến $PV^n$ không đổi, $n\ne1$ | $\dfrac{P_2V_2-P_1V_1}{1-n}$ |

Với khí lý tưởng, công đa biến còn viết được là $W=\dfrac{mR(T_2-T_1)}{1-n}$.` },
      { h: 'Khí lý tưởng: cp, cv và R', r: [['c3', 50, 56]], m: r`$$c_p-c_v=R,\qquad k=\frac{c_p}{c_v}$$

- Đẳng tích: $Q=mc_v(T_2-T_1)$.
- Đẳng áp: $Q=\Delta H=mc_p(T_2-T_1)$.

Quan hệ khi đa biến, lấy $n=k$ nếu là đoạn nhiệt:

$$\frac{T_2}{T_1}=\left(\frac{P_2}{P_1}\right)^{\frac{n-1}{n}}=\left(\frac{V_1}{V_2}\right)^{n-1}$$` },
      { h: 'Ví dụ của thầy: nén đa biến', r: [['vd', 14, 15]], m: r`Không khí bị nén từ 1 bar, 22°C tới 5 bar theo $n=1.3$. Tính công và nhiệt cho 1 kg.

$$T_2=295\cdot5^{\frac{0.3}{1.3}}=428\text{ K}$$

$$w=\frac{0.287\,(428-295)}{1-1.3}=-126.9\text{ kJ/kg}$$

$$\Delta u=0.718\,(428-295)=95.3\text{ kJ/kg}$$

$$q=\Delta u+w=95.3-126.9=-31.7\text{ kJ/kg}$$

Công âm vì khí bị nén, nhiệt âm vì khí tỏa nhiệt ra ngoài. Thầy tra $u$ ở bảng không khí nên kết quả lệch rất ít.` },
      { h: 'Hệ hở: có dòng chảy qua', f: 'ndThietBi', r: [['c3', 64, 74]], m: r`Chảy ổn định, tính cho mỗi kg:

$$q-w=(h_2-h_1)+\frac{V_2^2-V_1^2}{2}+g(z_2-z_1)$$

$$\dot m=\rho VA=\frac{VA}{v}$$

Trong hệ hở dùng **h**, không dùng u. Khí lý tưởng thì $h_2-h_1=c_p(T_2-T_1)$.

Vận tốc tính bằng m/s thì $\dfrac{V^2}{2}$ ra J/kg. **Chia thêm 1000** để thành kJ/kg.` },
      { h: 'Bỏ bớt cho từng thiết bị', r: [['c3', 75, 80]], m: r`| Thiết bị | Bỏ đi | Còn lại |
|---|---|---|
| Ống phun | q, w | $\dfrac{V_2^2-V_1^2}{2}=h_1-h_2$ |
| Tua bin | q, động năng nếu nhỏ | $w=h_1-h_2$ |
| Máy nén | động năng | $w_c=h_2-h_1+q_{\text{ra}}$ |
| Van tiết lưu | q, w, động năng | $h_2=h_1$ |
| Bình trao đổi nhiệt | w | $\dot m_h(h_1-h_2)=\dot m_c(h_4-h_3)$ |` },
      { h: 'Ví dụ của thầy: ống phun hơi nước', r: [['vd', 16, 18], ['sc', 12, 15]], m: r`Hơi vào ở 40 bar, 400°C, 10 m/s, ra ở 15 bar, 665 m/s, lưu lượng 2 kg/s. Tính diện tích cửa ra.

Bảng quá nhiệt: $h_1=3213.6$ kJ/kg.

$$h_2=3213.6+\frac{10^2-665^2}{2\cdot1000}=2992.5\text{ kJ/kg}$$

Ở 15 bar với $h_2=2992.5$, tra ngược được $v_2=0.1627$ m³/kg.

$$A_2=\frac{\dot m\,v_2}{V_2}=\frac{2\cdot0.1627}{665}=4.89\cdot10^{-4}\text{ m}^2$$` },
    ] },

    /* ===== Định luật II ===== */
    d2: { hook: 'Định luật I nói năng lượng được bảo toàn. Định luật II nói không phải cái gì bảo toàn cũng xảy ra được, và hiệu suất luôn có giới hạn.', p: [
      { h: 'Động cơ, máy lạnh, bơm nhiệt', f: 'ndMay', r: [['c4', 7, 15]], m: r`Máy nào cũng có $Q_H=Q_L+W$. Chỉ khác cái ta cần:

$$\eta=\frac{W}{Q_H}=1-\frac{Q_L}{Q_H}$$

$$COP_R=\frac{Q_L}{W},\qquad COP_{HP}=\frac{Q_H}{W}=COP_R+1$$

Hiệu suất $\eta$ luôn nhỏ hơn 1. COP thường lớn hơn 1.` },
      { h: 'Máy Carnot: giới hạn tốt nhất', f: 'ndCarnot', r: [['c4', 22, 31]], m: r`Với máy thuận nghịch, thay $Q$ bằng $T$ (đổi ra **K**):

$$\eta_C=1-\frac{T_L}{T_H},\qquad COP_{R}=\frac{T_L}{T_H-T_L},\qquad COP_{HP}=\frac{T_H}{T_H-T_L}$$

Máy thật mà tính ra tốt hơn Carnot thì đề sai hoặc máy không thể tồn tại.` },
      { h: 'Ví dụ của thầy: động cơ kéo máy lạnh', r: [['b1', 22, 22]], m: r`Động cơ thuận nghịch giữa 827°C và 27°C, nhận 2000 kJ. Nó kéo một máy lạnh Carnot giữ −13°C, xả nhiệt ra 27°C. Công còn dư là 300 kJ. Tính nhiệt lấy từ chỗ lạnh và tổng nhiệt xả ra ở 27°C.

$$\eta=1-\frac{300}{1100}=0.727,\qquad W=0.727\cdot2000=1454.5\text{ kJ}$$

Công cho máy lạnh: $1454.5-300=1154.5$ kJ.

$$COP_R=\frac{260}{300-260}=6.5,\qquad Q_L=6.5\cdot1154.5=7504.5\text{ kJ}$$

Tổng nhiệt xả: $(2000-1454.5)+(7504.5+1154.5)=9204.5$ kJ. Khớp đáp số thầy cho.` },
      { h: 'Entropy', r: [['c4', 42, 46], ['c4', 53, 55]], m: r`Khí lý tưởng, tính cho 1 kg:

$$\Delta s=c_p\ln\frac{T_2}{T_1}-R\ln\frac{P_2}{P_1}$$

- Vật rắn, chất lỏng: $\Delta s=c\ln\dfrac{T_2}{T_1}$.
- Nguồn nhiệt có nhiệt độ $T$ cố định: $\Delta S=\dfrac{Q}{T}$, $Q$ dương nếu nguồn nhận nhiệt.
- Nước, môi chất lạnh: tra $s$ trong bảng.

Cộng hết hệ và môi trường thì luôn có $\Delta S_{\text{tổng}}\ge0$. Bằng 0 khi thuận nghịch. Tính ra số âm là làm sai.` },
      { h: 'Đoạn nhiệt thuận nghịch và hiệu suất thực', r: [['c4', 58, 59], ['c4', 63, 65]], m: r`Đoạn nhiệt thuận nghịch thì **s không đổi**:

$$\frac{T_2}{T_1}=\left(\frac{P_2}{P_1}\right)^{\frac{k-1}{k}}=\left(\frac{v_1}{v_2}\right)^{k-1}$$

Máy thật có mất mát. Chữ $s$ là trạng thái lý tưởng (cùng entropy), chữ $a$ là thực tế:

$$\eta_{T}=\frac{h_1-h_{2a}}{h_1-h_{2s}},\qquad\eta_{C}=\frac{h_{2s}-h_1}{h_{2a}-h_1}$$

Tua bin thật sinh ít công hơn, máy nén thật tốn nhiều công hơn. Vì vậy phân số đặt ngược nhau, và cả hai đều nhỏ hơn 1.` },
    ] },

    /* ===== Chu trình động cơ ===== */
    ct: { hook: 'Dạng này có trong cả hai đề. Cách làm luôn giống nhau: đi lần lượt từng điểm, ghi T và P, rồi tính nhiệt ở hai đoạn không đoạn nhiệt.', p: [
      { h: 'Bốn chu trình trong một hình', f: 'ndChuTrinh', r: [['c5', 9, 16]], m: r`Mọi chu trình đều có: nén đoạn nhiệt, nhận nhiệt, dãn đoạn nhiệt, nhả nhiệt.

| Chu trình | Nhận nhiệt | Nhả nhiệt | Dùng cho |
|---|---|---|---|
| Otto | đẳng tích | đẳng tích | động cơ xăng |
| Diesel | đẳng áp | đẳng tích | động cơ dầu |
| Hỗn hợp (dual, mixed) | đẳng tích rồi đẳng áp | đẳng tích | động cơ dầu đời mới |
| Brayton | đẳng áp | đẳng áp | tua bin khí |` },
      { h: 'Ký hiệu tỉ số', r: [['c5', 9, 14]], m: r`Đề kỳ 1 dùng chữ Hy Lạp, slide dùng chữ Latin. Chúng là một:

| Đề | Slide | Nghĩa |
|---|---|---|
| $\varepsilon$ | $r$ | tỉ số nén: $\dfrac{v_1}{v_2}$ |
| $\lambda$ | $r_p$ | tỉ số tăng áp khi cháy đẳng tích: $\dfrac{P_3}{P_2}$ |
| $\rho$ | $r_c$ | tỉ số cắt nhiên liệu (dãn sớm) khi cháy đẳng áp: $\dfrac{v_4}{v_3}$ |

**Bẫy của đề kỳ 1**: cho $\lambda=1$. Khi đó $P_3=P_2$, điểm 3 trùng điểm 2, nên chu trình hỗn hợp trở thành **Diesel**.` },
      { h: 'Bảng công thức từng điểm', f: 'ndDual', r: [['c5', 9, 16]], m: r`Viết theo chu trình hỗn hợp, vì Otto và Diesel là trường hợp riêng của nó.

| Đoạn | Nhiệt độ | Áp suất |
|---|---|---|
| 1–2 nén đoạn nhiệt | $T_2=T_1r^{k-1}$ | $P_2=P_1r^k$ |
| 2–3 đẳng tích | $T_3=T_2r_p$ | $P_3=P_2r_p$ |
| 3–4 đẳng áp | $T_4=T_3r_c$ | $P_4=P_3$ |
| 4–5 dãn đoạn nhiệt | $T_5=T_4\left(\dfrac{r_c}{r}\right)^{k-1}$ | $P_5=P_1\dfrac{T_5}{T_1}$ |

$$q_1=c_v(T_3-T_2)+c_p(T_4-T_3),\qquad q_2=c_v(T_5-T_1)$$

$$w=q_1-q_2,\qquad\eta=\frac{w}{q_1}$$

- **Otto**: bỏ đoạn 3–4, đánh số lại thành 4 điểm.
- **Diesel**: bỏ đoạn 2–3.` },
      { h: 'Công thức hiệu suất để thử lại', r: [['c5', 9, 16]], m: r`$$\eta_{Otto}=1-\frac{1}{r^{k-1}}$$

$$\eta_{Diesel}=1-\frac{1}{r^{k-1}}\cdot\frac{r_c^k-1}{k(r_c-1)}$$

$$\eta_{dual}=1-\frac{1}{r^{k-1}}\cdot\frac{r_pr_c^k-1}{(r_p-1)+k\,r_p(r_c-1)}$$

Áp suất trung bình (MEP) là công chia cho phần thể tích pít tông quét:

$$MEP=\frac{w}{v_1-v_2}=\frac{w}{v_1\left(1-\dfrac1r\right)}$$

$v_1=\dfrac{RT_1}{P_1}$. Để $w$ bằng kJ/kg và $v$ bằng m³/kg thì MEP ra kPa.` },
      { h: 'Ví dụ tự soạn: chu trình Diesel', f: 'ndDiesel', m: r`$P_1=100$ kPa, $T_1=300$ K, $r=18$, $r_c=2$, $c_p=1.005$, $c_v=0.718$, $k=1.4$.

$$T_2=300\cdot18^{0.4}=953.3\text{ K},\qquad P_2=100\cdot18^{1.4}=5720\text{ kPa}$$

$$T_3=2\cdot953.3=1906.6\text{ K}$$

$$T_4=1906.6\cdot\left(\frac{2}{18}\right)^{0.4}=791.7\text{ K}$$

$$q_1=1.005\,(1906.6-953.3)=958.1,\qquad q_2=0.718\,(791.7-300)=353.0\text{ kJ/kg}$$

$$w=605.0\text{ kJ/kg},\qquad\eta=\frac{605.0}{958.1}=63.2\%$$` },
      { h: 'Tỉ số nén ảnh hưởng thế nào', m: r`Đề kỳ 2 hỏi câu này. Trả lời theo công thức $\eta=1-\dfrac{1}{r^{k-1}}$:

- $r$ tăng thì hiệu suất tăng, nhưng càng về sau tăng càng chậm.
- $r$ quá lớn thì $T_2$ cao, hỗn hợp xăng tự cháy sớm (kích nổ), nên động cơ xăng thường chỉ có $r$ từ 8 đến 12.
- Động cơ dầu chỉ nén không khí nên $r$ lớn hơn được, khoảng 14 đến 22.` },
      { h: 'Brayton: tua bin khí', f: 'ndBrayton', r: [['c5', 15, 16]], m: r`Đây là hệ hở nên mọi đoạn đều dùng $c_p$. $r_p=\dfrac{P_2}{P_1}$.

$$\frac{T_2}{T_1}=\frac{T_3}{T_4}=r_p^{\frac{k-1}{k}},\qquad\eta=1-\frac{1}{r_p^{(k-1)/k}}$$

$$w_c=c_p(T_2-T_1),\qquad w_t=c_p(T_3-T_4)$$

Biết $T_1$ và $T_3$, công lớn nhất khi $T_2=T_4=\sqrt{T_1T_3}$.` },
      { h: 'Rankine: nhà máy hơi nước', f: 'ndRankine', r: [['c5', 22, 23]], m: r`Tra bảng nước theo thứ tự:

1. Điểm 1: lỏng bão hòa ở áp suất bình ngưng, lấy $h_1=h_f$, $v_1=v_f$.
2. Bơm: $w_p=v_1(P_2-P_1)$, rồi $h_2=h_1+w_p$.
3. Điểm 3: hơi quá nhiệt vào tua bin, tra $h_3$, $s_3$.
4. Điểm 4: $s_4=s_3$ ở áp suất thấp, tính $x_4$ rồi $h_4$.

$$w=(h_3-h_4)-w_p,\qquad q_1=h_3-h_2,\qquad\eta=\frac{w}{q_1}$$` },
    ] },

    /* ===== Máy lạnh ===== */
    ml: { hook: 'Câu 2 của cả hai đề. Chỉ cần tra đúng bốn số h là xong, phần còn lại là phép trừ.', p: [
      { h: 'Bốn thiết bị, bốn điểm', f: 'ndLanhSo', r: [['c5', 30, 32]], m: r`| Đoạn | Thiết bị | Xảy ra gì |
|---|---|---|
| 1–2 | máy nén | s không đổi, áp suất và nhiệt độ tăng |
| 2–3 | bình ngưng | áp suất cao không đổi, tỏa nhiệt $q_H$ |
| 3–4 | van tiết lưu | h không đổi, áp suất tụt |
| 4–1 | bình bay hơi | áp suất thấp không đổi, hút nhiệt $q_L$ |` },
      { h: 'Cách tra bốn số h', f: 'ndPh', r: [['c5', 32, 34]], m: r`1. **h₁**: hơi bão hòa khô ở áp suất thấp, cột $h_g$. Ghi luôn $s_1=s_g$.
2. **h₂**: hơi quá nhiệt ở áp suất cao. Đề cho $T_2$ thì tra thẳng. Không cho thì dùng $s_2=s_1$ rồi nội suy theo s.
3. **h₃**: lỏng bão hòa ở áp suất cao, cột $h_f$.
4. **h₄ = h₃** vì qua van tiết lưu.

Đề cho nhiệt độ bay hơi, ngưng tụ thay cho áp suất thì tra bảng bão hòa theo nhiệt độ.` },
      { h: 'Công thức', r: [['c5', 32, 34]], m: r`$$w_c=h_2-h_1,\qquad q_L=h_1-h_4,\qquad q_H=h_2-h_3$$

$$COP_R=\frac{q_L}{w_c},\qquad COP_{HP}=\frac{q_H}{w_c}$$

Nhân với lưu lượng $\dot m$ (kg/s) thì ra kW:

$$\dot W=\dot m\,w_c,\qquad\dot Q_L=\dot m\,q_L,\qquad\dot Q_H=\dot m\,q_H$$

**Thử lại**: $q_H$ phải bằng $q_L+w_c$.

- "cooling capacity", năng suất lạnh: $\dot Q_L$.
- "condenser capacity", năng suất bình ngưng: $\dot Q_H$.` },
      { h: 'Ví dụ tự soạn: phải tìm h₂ theo s', r: [['sc', 22, 24]], m: r`R-134a, chu trình lý tưởng giữa 140 kPa và 800 kPa, $\dot m=0.05$ kg/s.

Bảng A-12: $h_1=239.16$, $s_1=0.94456$, $h_3=95.47$.

Bảng A-13 ở 800 kPa: $s$ nằm giữa 31.31°C ($s=0.9183$, $h=267.29$) và 40°C ($s=0.9480$, $h=276.45$).

$$h_2=267.29+(276.45-267.29)\cdot\frac{0.94456-0.9183}{0.9480-0.9183}=275.39\text{ kJ/kg}$$

$$w_c=36.23,\qquad q_L=143.69,\qquad q_H=179.92\text{ kJ/kg}$$

$$COP=\frac{143.69}{36.23}=3.97$$

Công suất: máy nén 1.81 kW, năng suất lạnh 7.18 kW, bình ngưng 9.00 kW.` },
      { h: 'Bảng R-22 để mang đi thi', m: r`Đề kỳ 1 dùng R-22. Bảng rút gọn này lấy từ tài liệu công khai của hãng Arkema (Forane 22, bảng bão hòa hệ SI). Mốc là $h=200$, $s=1$ cho lỏng bão hòa ở 0°C. Dung nên **in cả bảng đầy đủ** hoặc bảng thầy phát.

| T (°C) | P (kPa) | hf | hg | sf | sg |
|---|---|---|---|---|---|
| −15 | $296.2$ | $182.70$ | $399.16$ | $0.9354$ | $1.7740$ |
| −10 | $354.8$ | $188.40$ | $401.20$ | $0.9572$ | $1.7658$ |
| −5 | $421.8$ | $194.17$ | $403.16$ | $0.9787$ | $1.7581$ |
| 0 | $498.0$ | $200.00$ | $405.05$ | $1.0000$ | $1.7507$ |
| 5 | $584.1$ | $205.90$ | $406.85$ | $1.0212$ | $1.7436$ |
| 30 | $1191.9$ | $236.62$ | $414.26$ | $1.1252$ | $1.7111$ |
| 35 | $1354.8$ | $243.07$ | $415.34$ | $1.1458$ | $1.7048$ |
| 40 | $1533.6$ | $249.65$ | $416.25$ | $1.1665$ | $1.6985$ |
| 45 | $1729.2$ | $256.36$ | $416.95$ | $1.1872$ | $1.6919$ |
| 50 | $1942.7$ | $263.25$ | $417.44$ | $1.2080$ | $1.6852$ |

h tính bằng kJ/kg, s tính bằng kJ/(kg·K).` },
      { h: 'Không có bảng quá nhiệt thì làm sao', m: r`Điểm 2 nằm gần hơi bão hòa ở áp suất cao. Dọc đường đẳng áp thì $dh=T\,ds$, nên:

$$h_2\approx h_g+T_m\,(s_1-s_g)$$

$h_g$, $s_g$ lấy ở áp suất cao, $T_m$ là nhiệt độ trung bình (K) của đoạn quá nhiệt, thường cao hơn nhiệt độ ngưng tụ khoảng 10 đến 15 độ.

Cách này là mẹo của app khi thiếu bảng, không có trong slide. Ước sai $T_m$ 10 độ thì $h_2$ chỉ lệch khoảng 0.7 kJ/kg. Có bảng quá nhiệt hoặc đồ thị p–h thì **dùng bảng, đồ thị** như thầy dạy.` },
    ] },

    /* ===== Dẫn nhiệt ===== */
    dn: { hook: 'Nhiệt đi qua tường giống dòng điện đi qua các điện trở nối tiếp. Cộng hết nhiệt trở, chia hiệu nhiệt độ cho nó là ra nhiệt.', p: [
      { h: 'Ba loại nhiệt trở', r: [['c6', 54, 71]], m: r`$$\dot Q=\frac{T_1-T_2}{\sum R}$$

| Lớp | Nhiệt trở R (K/W) |
|---|---|
| Tường phẳng dày $L$ | $\dfrac{L}{kA}$ |
| Ống trụ dài $L$, bán kính $r_1$ đến $r_2$ | $\dfrac{\ln(r_2/r_1)}{2\pi kL}$ |
| Hình cầu | $\dfrac{1}{4\pi k}\left(\dfrac1{r_1}-\dfrac1{r_2}\right)$ |
| Đối lưu ở một mặt | $\dfrac{1}{hA}$ |
| Tiếp xúc giữa hai lớp | $\dfrac{R_c}{A}$ |` },
      { h: 'Tường nhiều lớp', f: 'ndVachKeo', r: [['c6', 54, 65]], m: r`Làm theo 4 bước:

1. Vẽ mạch nhiệt trở từ bên này sang bên kia, kể cả đối lưu hai bên.
2. Tính từng nhiệt trở, cộng lại thành $R_t$.
3. $\dot Q=\dfrac{T_{\text{nóng}}-T_{\text{lạnh}}}{R_t}$.
4. Tìm nhiệt độ các mặt: đi từ bên nóng, mỗi lần trừ $\dot Q\cdot R$ của đoạn vừa qua.

$\dot Q$ qua mọi lớp là **như nhau**. Lớp nào nhiệt trở lớn thì nhiệt độ tụt nhiều ở lớp đó.` },
      { h: 'Ống nhiều lớp', f: 'ndDe13', r: [['c6', 66, 71]], m: r`Tính cho **1 m ống** ($L=1$ m):

$$q_l=\frac{T_1-T_4}{\dfrac{\ln(r_2/r_1)}{2\pi k_1}+\dfrac{\ln(r_3/r_2)}{2\pi k_2}+\dfrac{\ln(r_4/r_3)}{2\pi k_3}}$$

- Đề cho đường kính thì đổi sang bán kính, hoặc dùng thẳng tỉ số $\dfrac{d_2}{d_1}$.
- Lớp cách nhiệt dày 50 mm thì **cộng 50 vào bán kính**, không cộng vào đường kính.
- Lớp cách nhiệt tốt (k nhỏ) nên đặt **bên trong**, sát ống. Bên trong tỉ số bán kính lớn hơn nên nhiệt trở lớn hơn.` },
      { h: 'Ví dụ slide: tường lò ba lớp', f: 'ndVach3D', r: [['c6', 93, 95]], m: r`Khí lò 870°C ($h=110$), gạch cách nhiệt 12 cm ($k=0.6$), gạch chịu lửa 10 cm ($k=0.8$), tấm thép 10 mm ($k=49$), không khí 30°C ($h=15$). Nhiệt trở tiếp xúc $2.6\cdot10^{-4}$ và $1.5\cdot10^{-4}$ m²·K/W.

Tính cho 1 m²:

$$R_t=\frac{1}{110}+\frac{0.12}{0.6}+2.6\cdot10^{-4}+\frac{0.1}{0.8}+1.5\cdot10^{-4}+\frac{0.01}{49}+\frac1{15}=0.4014$$

$$q=\frac{870-30}{0.4014}=2093\text{ W/m}^2,\qquad U=\frac{1}{R_t}=2.49\text{ W/(m}^2\cdot\text{K)}$$

Nhiệt độ các mặt: 851.0, 432.4, 431.9, 170.3, 170.0, 169.5°C. Tấm thép gần như không cản nhiệt.` },
      { h: 'Hệ số truyền nhiệt chung U', r: [['c6', 56, 58], ['c6', 98, 98]], m: r`$$\dot Q=UA\,\Delta T,\qquad UA=\frac{1}{R_t}$$

Ống thì diện tích trong và ngoài khác nhau nên có hai số U: $U_iA_i=U_oA_o=\dfrac1{R_t}$. Ghi rõ U tính theo mặt nào.` },
      { h: 'Vật tự sinh nhiệt', f: 'ndSinh', r: [['c6', 74, 87], ['c6', 103, 113]], m: r`$\dot q$ là nhiệt sinh ra trong mỗi m³. Hai mặt cùng được làm mát ở $T_\infty$:

| Vật | Nhiệt độ mặt ngoài | Nhiệt độ ở tâm |
|---|---|---|
| Tấm dày $2L$ | $T_s=T_\infty+\dfrac{\dot qL}{h}$ | $T_0=T_s+\dfrac{\dot qL^2}{2k}$ |
| Thanh trụ bán kính $r_o$ | $T_s=T_\infty+\dfrac{\dot qr_o}{2h}$ | $T_0=T_s+\dfrac{\dot qr_o^2}{4k}$ |
| Cầu bán kính $r_o$ | $T_s=T_\infty+\dfrac{\dot qr_o}{3h}$ | $T_0=T_s+\dfrac{\dot qr_o^2}{6k}$ |

Trong tấm, $L$ là **nửa** bề dày. Đề cho tấm dày 120 mm thì $L=60$ mm.` },
    ] },

    /* ===== Đối lưu ===== */
    dl: { hook: 'Công thức chính chỉ có một: Q = hAΔT. Cái khó là tìm h, và h luôn đi ra từ số Nusselt.', p: [
      { h: 'Cách làm mọi bài đối lưu', f: 'ndBien', r: [['c7', 15, 26]], m: r`$$\dot Q=hA(T_s-T_\infty)$$

1. Nhiệt độ để tra bảng: $T_f=\dfrac{T_s+T_\infty}{2}$. Trong ống thì lấy trung bình nhiệt độ vào và ra của chất lỏng.
2. Tra $k$, $\nu$, $Pr$ (không khí: bảng A-22, nước: bảng A-15).
3. Tính $Re$ nếu có gió hoặc bơm, tính $Ra$ nếu để tự nhiên.
4. Chọn công thức $Nu$ đúng loại, đúng khoảng.
5. $h=\dfrac{k}{L_c}Nu$, rồi tính $\dot Q$.` },
      { h: 'Các số không có đơn vị', r: [['c7', 20, 20], ['c7', 45, 49]], m: r`$$Re=\frac{VL_c}{\nu},\qquad Nu=\frac{hL_c}{k}$$

$$Gr=\frac{g\beta(T_s-T_\infty)L_c^3}{\nu^2},\qquad Ra=Gr\cdot Pr$$

Với chất khí $\beta=\dfrac{1}{T_f}$, $T_f$ tính bằng **K**.

$L_c$ là chiều dài đặc trưng: chiều dài dọc dòng (tấm), đường kính (ống), chiều cao (tấm đứng), $\dfrac{A}{\text{chu vi}}$ (tấm nằm ngang), bề dày khe (khe hẹp).` },
      { h: 'Đối lưu cưỡng bức', r: [['c7', 26, 33]], m: r`| Trường hợp | Công thức |
|---|---|
| Tấm phẳng, chảy tầng, $Re<5\cdot10^5$ | $Nu=0.664\,Re^{0.5}Pr^{1/3}$ |
| Tấm phẳng, tầng rồi rối, $Re>5\cdot10^5$ | $Nu=(0.037\,Re^{0.8}-871)Pr^{1/3}$ |
| Trong ống, chảy rối, $Re>10^4$ | $Nu=0.023\,Re^{0.8}Pr^n$, đun nóng $n=0.4$, làm nguội $n=0.3$ |

Gió thổi ngang ống:

$$Nu=0.3+\frac{0.62\,Re^{1/2}Pr^{1/3}}{\left[1+(0.4/Pr)^{2/3}\right]^{1/4}}\left[1+\left(\frac{Re}{282000}\right)^{5/8}\right]^{4/5}$$

Slide trang 30 còn có bảng công thức ngắn hơn cho ống và các hình khác. Dùng bảng thì kết quả lệch vài phần trăm, vẫn được.` },
      { h: 'Đối lưu tự nhiên trên tấm', r: [['c7', 49, 50]], m: r`| Tấm | Công thức | Khoảng Ra |
|---|---|---|
| Đứng, $L_c$ là chiều cao | $Nu=0.59\,Ra^{1/4}$ | $10^4$ đến $10^9$ |
| Đứng | $Nu=0.1\,Ra^{1/3}$ | trên $10^9$ |
| Nằm ngang, mặt nóng hướng lên | $Nu=0.54\,Ra^{1/4}$ | $10^4$ đến $10^7$ |
| Nằm ngang, mặt nóng hướng lên | $Nu=0.15\,Ra^{1/3}$ | trên $10^7$ |
| Nằm ngang, mặt nóng hướng xuống | $Nu=0.27\,Ra^{1/4}$ | $10^5$ đến $10^{11}$ |

Tấm nằm ngang: $L_c=\dfrac{A}{p}$, với $p$ là chu vi. Tấm vuông cạnh $a$ thì $L_c=\dfrac a4$.` },
      { h: 'Khe không khí hẹp', f: 'ndKhe', r: [['c7', 55, 58]], m: r`Câu 4 đề kỳ 1. Không khí kẹp giữa hai mặt vẫn chạy vòng, nên ta coi nó như một lớp dẫn nhiệt có hệ số dẫn nhiệt **tương đương** lớn hơn:

$$k_{eq}=Nu\cdot k,\qquad q=\frac{k_{eq}}{L}(T_1-T_2)$$

$$Ra=\frac{g\beta(T_1-T_2)L^3}{\nu^2}Pr,\qquad T_m=\frac{T_1+T_2}{2}$$

$L$ là bề dày khe. Slide có các trường hợp:

| Khe | Nu |
|---|---|
| Nằm ngang, nóng ở **trên** | $1$ (chỉ dẫn nhiệt) |
| Nằm ngang, nóng ở dưới, $Ra$ từ $10^4$ đến $4\cdot10^5$ | $0.195\,Ra^{1/4}$ |
| Nằm ngang, nóng ở dưới, $Ra$ từ $4\cdot10^5$ đến $10^7$ | $0.068\,Ra^{1/3}$ |
| Đứng, $H/L$ từ 10 đến 40 | $0.42\,Ra^{1/4}Pr^{0.012}\left(\dfrac HL\right)^{-0.3}$ |

Khe nằm ngang, nóng ở dưới mà $Ra$ nhỏ (dưới $10^4$) thì dùng công thức Hollands. Trong mỗi ngoặc có dấu $+$, nếu ra số âm thì lấy 0:

$$Nu=1+1.44\left[1-\frac{1708}{Ra}\right]^++\left[\frac{Ra^{1/3}}{18}-1\right]^+$$` },
      { h: 'Khe hẹp: đề không ghi nằm hay đứng', m: r`Đề kỳ 1 không cho hướng đặt khe và chiều cao, nên không biết chắc thầy muốn công thức nào. Hai cách:

1. Ghi giả thiết "khe nằm ngang, mặt nóng ở dưới" rồi dùng công thức của slide. App giải theo cách này.
2. Nhiều giáo trình truyền nhiệt tiếng Việt dùng $\varepsilon_{td}=0.18\,(Gr\,Pr)^{0.25}$ rồi $\lambda_{td}=\varepsilon_{td}\lambda$ cho mọi khe, không cần biết hướng. Công thức này **không có trong slide**.

Dung nên **hỏi thầy** được dùng cách nào. Cách nào cũng ra cùng một nhận xét: khe mỏng đi một nửa thì $k_{eq}$ giảm, vì $Ra$ tỉ lệ với $L^3$.` },
    ] },

    /* ===== Bức xạ ===== */
    bx: { hook: 'Bức xạ không cần không khí để truyền đi. Nhiệt tỉ lệ với T mũ 4, nên đổi ra K là bắt buộc.', p: [
      { h: 'Công thức gốc', r: [['c8', 25, 33]], m: r`$$E=\varepsilon\sigma T^4,\qquad\sigma=5.67\cdot10^{-8}\text{ W/(m}^2\cdot\text{K}^4)$$

- $\varepsilon$ là độ đen, từ 0 đến 1. Vật đen tuyệt đối có $\varepsilon=1$.
- Tia tới một vật thì hấp thụ, phản xạ hoặc đi xuyên: $\alpha+\rho+\tau=1$. Vật đục có $\tau=0$.
- Định luật Kirchhoff: vật phát mạnh thì cũng hấp thụ mạnh, $\varepsilon=\alpha$.` },
      { h: 'Hai mặt nhìn nhau', r: [['c8', 34, 42]], m: r`Cũng là mạch nhiệt trở. Hai tấm phẳng lớn đặt song song:

$$q=\frac{\sigma(T_1^4-T_2^4)}{\dfrac1{\varepsilon_1}+\dfrac1{\varepsilon_2}-1}$$

Hai mặt bất kỳ, $F_{12}$ là hệ số góc:

$$\dot Q=\frac{\sigma(T_1^4-T_2^4)}{\dfrac{1-\varepsilon_1}{\varepsilon_1A_1}+\dfrac{1}{A_1F_{12}}+\dfrac{1-\varepsilon_2}{\varepsilon_2A_2}},\qquad A_1F_{12}=A_2F_{21}$$` },
      { h: 'Màn chắn', f: 'ndMan', r: [['c8', 43, 45]], m: r`Thêm một màn thì cộng thêm nhiệt trở của hai mặt màn:

$$q=\frac{\sigma(T_1^4-T_2^4)}{\left(\dfrac1{\varepsilon_1}+\dfrac1{\varepsilon_2}-1\right)+\left(\dfrac1{\varepsilon_{3,1}}+\dfrac1{\varepsilon_{3,2}}-1\right)}$$

Màn càng bóng ($\varepsilon$ nhỏ) thì chắn càng tốt. Ví dụ slide: hai tấm 800 K và 500 K, $\varepsilon$ là 0.2 và 0.7:

$$q=\frac{5.67\cdot10^{-8}(800^4-500^4)}{5+1.4286-1}=3625\text{ W/m}^2$$

Thêm màn có $\varepsilon=0.1$ ở cả hai mặt thì mẫu số tăng thêm $10+10-1=19$, còn 806 W/m².` },
    ] },

    /* ===== Trao đổi nhiệt ===== */
    td: { hook: 'Nhiệt dòng nóng nhả ra bằng nhiệt dòng lạnh nhận vào. Biết nhiệt rồi thì chia cho U và ΔT trung bình là ra diện tích.', p: [
      { h: 'Ba công thức', f: 'ndLmtd', r: [['c9', 16, 26]], m: r`$$\dot Q=\dot m_hc_h(T_{hi}-T_{ho})=\dot m_cc_c(T_{co}-T_{ci})$$

$$\dot Q=UA\,\Delta T_{lm}$$

$$\Delta T_{lm}=\frac{\Delta T_1-\Delta T_2}{\ln(\Delta T_1/\Delta T_2)}$$

$\Delta T_1$ và $\Delta T_2$ là chênh lệch giữa hai dòng ở **hai đầu thiết bị**:

| | $\Delta T_1$ | $\Delta T_2$ |
|---|---|---|
| Cùng chiều | $T_{hi}-T_{ci}$ | $T_{ho}-T_{co}$ |
| Ngược chiều | $T_{hi}-T_{co}$ | $T_{ho}-T_{ci}$ |` },
      { h: 'Ví dụ slide: làm nguội dầu', r: [['c9', 27, 29]], m: r`Dầu 10 kg/s ($c=2200$ J/(kg·K)) từ 60°C xuống 30°C, nước từ 20°C lên 26°C, $U=300$ W/(m²·K).

$$\dot Q=10\cdot2200\cdot30=660000\text{ W}$$

Cùng chiều: $\Delta T_1=40$, $\Delta T_2=4$.

$$\Delta T_{lm}=\frac{40-4}{\ln10}=15.6,\qquad A=\frac{660000}{300\cdot15.6}=140.7\text{ m}^2$$

Ngược chiều: $\Delta T_1=34$, $\Delta T_2=10$.

$$\Delta T_{lm}=\frac{34-10}{\ln3.4}=19.6,\qquad A=112.2\text{ m}^2$$

Ngược chiều cần ít diện tích hơn khoảng 20%.` },
      { h: 'Khi có ngưng tụ hoặc bay hơi', r: [['c9', 16, 26]], m: r`Dòng đang đổi pha thì **nhiệt độ không đổi**, nhiệt là $\dot Q=\dot m\,h_{fg}$. Khi đó cùng chiều và ngược chiều cho cùng một kết quả.` },
    ] },
  });

  STUDY.formulas('BDNDH', {
    nk: [
      ['nk1', 'Khí lý tưởng', r`PV=mRT`, r`T bằng K, P là áp suất tuyệt đối`, 'Tính khối lượng, thể tích khí.', 1],
      ['nk2', 'Hằng số khí', r`R=\frac{8{,}314}{\mu}`, r`Không khí: $R=0.287$`, 'Đề chỉ cho tên khí.', 1],
      ['nk3', 'Hai trạng thái', r`\frac{P_1V_1}{T_1}=\frac{P_2V_2}{T_2}`, r`Khối lượng không đổi`, 'Cùng một lượng khí đổi trạng thái.', 1],
    ],
    bt: [
      ['bt1', 'Độ khô', r`x=\frac{y-y_f}{y_g-y_f}`, r`y là v, u, h hoặc s`, 'Trạng thái nằm giữa f và g.', 1],
      ['bt2', 'Giá trị của hỗn hợp', r`y=y_f+x(y_g-y_f)`, r`Biết x rồi thì tính mọi đại lượng`, 'Tính h, u, s của hỗn hợp.', 1],
      ['bt3', 'Nội suy', r`y=y_1+(y_2-y_1)\frac{x-x_1}{x_2-x_1}`, r`x là cột đã biết, y là cột cần tìm`, 'Bảng không có đúng dòng cần tìm.', 1],
    ],
    d1: [
      ['d11', 'Định luật I, hệ kín', r`\Delta U=Q-W`, r`Khí nhận nhiệt: $Q$ dương. Khí sinh công: $W$ dương`, 'Khí trong xi lanh, bình kín.', 1],
      ['d12', 'Nội năng khí lý tưởng', r`\Delta U=mc_v(T_2-T_1)`, r`Đúng cho mọi quá trình`, 'Tính ΔU của khí.', 1],
      ['d13', 'Công đẳng áp', r`W=P(V_2-V_1)`, r`Nhiệt: $Q=mc_p(T_2-T_1)$`, 'Áp suất không đổi.', 1],
      ['d14', 'Công đa biến', r`W=\frac{P_2V_2-P_1V_1}{1-n}`, r`Dùng khi $n\ne1$`, 'Đề ghi PVⁿ không đổi.', 1],
      ['d15', 'Công đẳng nhiệt', r`W=P_1V_1\ln\frac{V_2}{V_1}`, r`Khí lý tưởng, $n=1$`, 'Nhiệt độ không đổi.', 1],
      ['d16', 'Định luật I, hệ hở', r`q-w=h_2-h_1+\frac{V_2^2-V_1^2}{2000}`, r`Bỏ độ cao; chia 2000 để ra kJ/kg`, 'Tua bin, máy nén, ống phun.', 1],
      ['d17', 'Lưu lượng', r`\dot m=\frac{VA}{v}`, r`v là thể tích riêng tra bảng`, 'Tính diện tích, vận tốc trong ống.', 0],
    ],
    d2: [
      ['d21', 'Hiệu suất động cơ', r`\eta=\frac{W}{Q_H}=1-\frac{Q_L}{Q_H}`, r`Carnot: thay $Q$ bằng $T$ (K)`, 'Động cơ nhiệt.', 1],
      ['d22', 'COP của máy lạnh', r`COP_R=\frac{Q_L}{W}`, r`Bơm nhiệt: $COP_{HP}=COP_R+1$`, 'Máy lạnh, điều hòa.', 1],
      ['d23', 'Entropy khí lý tưởng', r`\Delta s=c_p\ln\frac{T_2}{T_1}-R\ln\frac{P_2}{P_1}`, r`T bằng K`, 'Tính Δs của khí.', 1],
      ['d24', 'Đoạn nhiệt thuận nghịch', r`\frac{T_2}{T_1}=\left(\frac{P_2}{P_1}\right)^{\frac{k-1}{k}}=\left(\frac{v_1}{v_2}\right)^{k-1}`, r`Không khí: $k=1.4$`, 'Nén, dãn lý tưởng.', 1],
      ['d25', 'Hiệu suất máy nén, tua bin', r`\eta_C=\frac{h_{2s}-h_1}{h_{2a}-h_1},\quad\eta_T=\frac{h_1-h_{2a}}{h_1-h_{2s}}`, r`s là lý tưởng, a là thực tế`, 'Đề cho isentropic efficiency.', 0],
    ],
    ct: [
      ['ct1', 'Nén đoạn nhiệt', r`T_2=T_1r^{k-1},\quad P_2=P_1r^k`, r`$r=v_1/v_2$`, 'Bước đầu của Otto, Diesel, hỗn hợp.', 1],
      ['ct2', 'Hiệu suất Otto', r`\eta=1-\frac{1}{r^{k-1}}`, r`Chỉ phụ thuộc $r$ và $k$`, 'Động cơ xăng.', 1],
      ['ct3', 'Hiệu suất Diesel', r`\eta=1-\frac{1}{r^{k-1}}\cdot\frac{r_c^k-1}{k(r_c-1)}`, r`$r_c=v_3/v_2$`, 'Động cơ dầu, hoặc hỗn hợp có λ = 1.', 1],
      ['ct4', 'Nhiệt trong chu trình hỗn hợp', r`q_1=c_v(T_3-T_2)+c_p(T_4-T_3)`, r`Nhả nhiệt: $q_2=c_v(T_5-T_1)$`, 'Chu trình mixed, dual.', 1],
      ['ct5', 'Áp suất trung bình', r`MEP=\frac{w}{v_1-v_2}`, r`$v_1=RT_1/P_1$, $v_2=v_1/r$`, 'Đề hỏi MEP.', 1],
      ['ct6', 'Hiệu suất Brayton', r`\eta=1-\frac{1}{r_p^{(k-1)/k}}`, r`$r_p=P_2/P_1$`, 'Tua bin khí.', 0],
      ['ct7', 'Công bơm Rankine', r`w_p=v_1(P_2-P_1)`, r`P bằng kPa thì ra kJ/kg`, 'Nhà máy hơi nước.', 0],
    ],
    ml: [
      ['ml1', 'Công nén', r`w_c=h_2-h_1`, r`h₁ hơi bão hòa, h₂ hơi quá nhiệt`, 'Câu 2 của cả hai đề.', 1],
      ['ml2', 'Nhiệt lạnh', r`q_L=h_1-h_4,\quad h_4=h_3`, r`h₃ là lỏng bão hòa ở áp suất cao`, 'Năng suất lạnh.', 1],
      ['ml3', 'Nhiệt thải ở bình ngưng', r`q_H=h_2-h_3=q_L+w_c`, r`Dùng để thử lại`, 'Năng suất bình ngưng.', 1],
      ['ml4', 'COP', r`COP_R=\frac{h_1-h_4}{h_2-h_1}`, r`Bơm nhiệt: $\frac{h_2-h_3}{h_2-h_1}$`, 'Hiệu quả của máy.', 1],
    ],
    dn: [
      ['dn1', 'Nhiệt trở tường phẳng', r`R=\frac{L}{kA}`, r`Đối lưu: $\frac{1}{hA}$`, 'Tường, vách nhiều lớp.', 1],
      ['dn2', 'Nhiệt trở ống', r`R=\frac{\ln(r_2/r_1)}{2\pi kL}`, r`Tính cho 1 m ống thì $L=1$`, 'Ống có lớp cách nhiệt.', 1],
      ['dn3', 'Nhiệt truyền qua', r`\dot Q=\frac{T_1-T_2}{\sum R}`, r`Như nhau qua mọi lớp`, 'Có mạch nhiệt trở rồi.', 1],
      ['dn4', 'Nhiệt độ mặt tiếp giáp', r`T_{i+1}=T_i-\dot Q\,R_i`, r`Đi từ bên nóng`, 'Hỏi nhiệt độ các mặt.', 1],
      ['dn5', 'Tấm sinh nhiệt', r`T_0=T_s+\frac{\dot qL^2}{2k}`, r`$L$ là nửa bề dày`, 'Tấm tự nóng lên, làm mát hai mặt.', 1],
      ['dn6', 'Trụ sinh nhiệt', r`T_0=T_s+\frac{\dot qr_o^2}{4k}`, r`$T_s=T_\infty+\frac{\dot qr_o}{2h}$`, 'Dây điện, thanh nhiên liệu.', 0],
    ],
    dl: [
      ['dl1', 'Đối lưu', r`\dot Q=hA(T_s-T_\infty)`, r`$h=\frac{k}{L_c}Nu$`, 'Mọi bài đối lưu.', 1],
      ['dl2', 'Số Reynolds', r`Re=\frac{VL_c}{\nu}`, r`Tấm: rối khi trên $5\cdot10^5$. Ống: trên $10^4$`, 'Có gió, có bơm.', 1],
      ['dl3', 'Số Rayleigh', r`Ra=\frac{g\beta\,\Delta T\,L_c^3}{\nu^2}Pr`, r`Khí: $\beta=1/T$ (K)`, 'Đối lưu tự nhiên, khe hẹp.', 1],
      ['dl4', 'Khe không khí', r`k_{eq}=Nu\cdot k,\quad q=\frac{k_{eq}}{L}\Delta T`, r`Nằm ngang, nóng ở dưới: $Nu=0.195\,Ra^{1/4}$`, 'Câu 4 đề kỳ 1.', 1],
      ['dl5', 'Chảy rối trong ống', r`Nu=0{,}023\,Re^{0{,}8}Pr^{n}`, r`Đun nóng $n=0.4$, làm nguội $n=0.3$`, 'Nước chảy trong ống.', 0],
    ],
    bx: [
      ['bx1', 'Stefan–Boltzmann', r`E=\varepsilon\sigma T^4`, r`$\sigma=5.67\cdot10^{-8}$, T bằng K`, 'Một mặt phát bức xạ.', 1],
      ['bx2', 'Hai tấm song song', r`q=\frac{\sigma(T_1^4-T_2^4)}{\frac1{\varepsilon_1}+\frac1{\varepsilon_2}-1}`, r`Mỗi màn chắn cộng thêm $\frac1{\varepsilon_{3,1}}+\frac1{\varepsilon_{3,2}}-1$ vào mẫu`, 'Hai mặt lớn nhìn nhau.', 1],
    ],
    td: [
      ['td1', 'Cân bằng nhiệt', r`\dot m_hc_h(T_{hi}-T_{ho})=\dot m_cc_c(T_{co}-T_{ci})`, r`Tìm nhiệt độ hay lưu lượng còn thiếu`, 'Bước đầu của mọi bài.', 1],
      ['td2', 'Diện tích', r`\dot Q=UA\,\Delta T_{lm}`, r`$\Delta T_{lm}=\frac{\Delta T_1-\Delta T_2}{\ln(\Delta T_1/\Delta T_2)}$`, 'Hỏi diện tích, chiều dài ống.', 1],
    ],
  });
}
