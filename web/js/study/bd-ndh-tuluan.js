/* Bài tự luận và đề của môn Nhiệt động học (BDNDH). Hai đề thật (de-11 đến de-24) lấy từ ảnh đề cuối kỳ. Bài ghi "Bài tập của thầy" và "Ví dụ" lấy đề từ tài liệu của thầy Lương Minh Báu.
   Bài ghi "App tự soạn" là cả đề lẫn lời giải do app soạn, theo mẫu đề thật. Mọi lời giải do app soạn, số liệu đã tính lại bằng máy.
   Số tra bảng lấy từ Cengel (nước: A-4 đến A-6, R-134a: A-11 đến A-13, không khí: A-22), R-22 lấy từ bảng công khai của Arkema.
   Không đổi id của bài, vì kết quả lưu theo id. Hình ở bd-ndh-hinh.js, hình có chữ D ở cuối là hình lời giải. */
{
  const T = STUDY.dam.r, own = 'App tự soạn', end = '\n\n*Lời giải do app soạn, số liệu đã tính lại bằng máy.*';
  STUDY.essay('BDNDH', [

  /* ===== Khí lý tưởng ===== */
  {id: 'nk-1', t: 'nk', n: 'Khối lượng không khí trong phòng', min: 4, s: 'Bài tập của thầy, chương 1, câu 1', q: T`Phòng 4 m × 5 m × 6 m chứa không khí ở 100 kPa, 25°C. Tính khối lượng không khí.`,
   a: T`$$V=4\cdot5\cdot6=120\text{ m}^3,\qquad T=25+273=298\text{ K}$$

$$m=\frac{PV}{RT}=\frac{100\cdot120}{0.287\cdot298}=140.3\text{ kg}$$`},
  {id: 'nk-2', t: 'nk', n: 'Bóng khí heli', min: 5, s: 'Bài tập của thầy, chương 1, câu 2', q: T`Quả bóng cầu đường kính 6 m chứa heli ở 20°C, 200 kPa. Tính số kmol và khối lượng heli ($\mu=4$).`,
   a: T`$$V=\frac{\pi d^3}{6}=\frac{\pi\cdot6^3}{6}=113.1\text{ m}^3$$

$$N=\frac{PV}{8.314\,T}=\frac{200\cdot113.1}{8.314\cdot293}=9.29\text{ kmol}$$

$$m=N\mu=9.29\cdot4=37.1\text{ kg}$$`},
  {id: 'nk-3', t: 'nk', n: 'Bơm thêm khí vào lốp', min: 6, s: 'Bài tập của thầy, chương 1, câu 4', q: T`Lốp xe 0.015 m³ ở 30°C, đồng hồ chỉ 150 kPa. Cần bơm thêm bao nhiêu khí để đồng hồ chỉ 200 kPa? Khí quyển 98 kPa, nhiệt độ và thể tích không đổi.`,
   a: T`Đổi sang áp suất tuyệt đối: $P_1=150+98=248$ kPa, $P_2=200+98=298$ kPa.

$$m_1=\frac{248\cdot0.015}{0.287\cdot303}=0.0428\text{ kg},\qquad m_2=\frac{298\cdot0.015}{0.287\cdot303}=0.0514\text{ kg}$$

$$\Delta m=0.0514-0.0428=0.0086\text{ kg}$$`},
  {id: 'nk-4', t: 'nk', n: 'Bình oxy đã dùng', min: 5, s: 'Bài tập của thầy, chương 1, câu 7', q: T`Bình 0.006 m³ chứa oxy ở áp suất tuyệt đối 120 bar, 27°C. Dùng xong còn 22 bar, vẫn 27°C. Tính lượng oxy đã dùng.`,
   a: T`$$R=\frac{8.314}{32}=0.2598\text{ kJ/(kg}\cdot\text{K)}$$

Nhớ đổi 1 bar = 100 kPa.

$$\Delta m=\frac{(P_1-P_2)V}{RT}=\frac{(12000-2200)\cdot0.006}{0.2598\cdot300}=0.754\text{ kg}$$

Thầy cho đáp số 0.76 kg vì làm tròn.`},
  {id: 'nk-5', t: 'nk', n: 'Nối hai bình khí', min: 10, s: 'Bài tập của thầy, chương 1, câu 6', q: T`Bình 1 có thể tích 1 m³, không khí 25°C, 500 kPa. Bình 2 chứa 5 kg không khí 35°C, 200 kPa. Mở van, cả hai về 20°C. Tính thể tích bình 2 và áp suất cuối.`,
   a: T`$$m_1=\frac{500\cdot1}{0.287\cdot298}=5.846\text{ kg}$$

$$V_2=\frac{m_2RT_2}{P_2}=\frac{5\cdot0.287\cdot308}{200}=2.21\text{ m}^3$$

Khi mở van, tổng khối lượng và tổng thể tích giữ nguyên:

$$P=\frac{(m_1+m_2)RT}{V_1+V_2}=\frac{10.846\cdot0.287\cdot293}{3.21}=284.1\text{ kPa}$$`},
  {id: 'nk-6', t: 'nk', n: 'Bình hỗn hợp khí', min: 10, s: 'Bài tập của thầy, chương 1, câu 9', q: T`Bình 1.23 m³ chứa hỗn hợp 46% H₂, 32% CH₄, 15% CO, 7% N₂ (theo thể tích) ở 5 bar, 18°C. Dùng xong còn 3.2 bar, 12°C. Tính lượng khí đã dùng.`,
   a: T`$$\mu=0.46\cdot2+0.32\cdot16+0.15\cdot28+0.07\cdot28=12.2\text{ kg/kmol}$$

$$R=\frac{8.314}{12.2}=0.6815\text{ kJ/(kg}\cdot\text{K)}$$

$$m_1=\frac{500\cdot1.23}{0.6815\cdot291}=3.101,\qquad m_2=\frac{320\cdot1.23}{0.6815\cdot285}=2.027\text{ kg}$$

Đã dùng $3.101-2.027=1.07$ kg.`},

  /* ===== Tra bảng ===== */
  {id: 'bt-1', t: 'bt', n: 'Điền bảng trạng thái của nước', min: 15, s: 'Bài tập trong slide chương 2, trang 38', q: T`Tìm các ô còn trống và gọi tên trạng thái của nước:

| Câu | T (°C) | P (kPa) | u (kJ/kg) | x |
|---|---|---|---|---|
| a | ? | 200 | ? | $0.6$ |
| b | 125 | ? | 1600 | ? |
| c | ? | 1000 | 2950 | ? |
| d | 75 | 500 | ? | ? |
| e | ? | 850 | ? | 0 |`,
   a: T`**a)** Có x nên là hỗn hợp. $T=T_s=120.21$°C.

$$u=504.50+0.6\cdot2024.6=1719.26\text{ kJ/kg}$$

**b)** Ở 125°C: $u_f=524.83$, $u_g=2534.3$. Vì 1600 nằm giữa nên là hỗn hợp, $P=232.23$ kPa.

$$x=\frac{1600-524.83}{2534.3-524.83}=0.535$$

**c)** Ở 1000 kPa: $u_g=2582.8$. Vì $2950>2582.8$ nên là hơi quá nhiệt. Nội suy trong bảng quá nhiệt: $T=395.2$°C. Hơi quá nhiệt không có x.

**d)** Ở 500 kPa: $T_s=151.83$°C. Vì $75<151.83$ nên là lỏng nén. Lấy lỏng bão hòa **ở 75°C**: $u\approx313.99$ kJ/kg.

**e)** $x=0$ là lỏng bão hòa: $T=172.94$°C, $u=731.00$ kJ/kg.`},
  {id: 'bt-2', t: 'bt', n: 'Bình 10 kg nước ở 90°C', min: 7, s: 'Bài tập của thầy, chương 2, câu 3', q: T`Bình cứng chứa 10 kg nước ở 90°C, trong đó 8 kg là lỏng, còn lại là hơi. Tính áp suất và thể tích bình.`,
   a: T`Có cả lỏng và hơi nên là hỗn hợp, áp suất bằng áp suất bão hòa ở 90°C: $P=70.183$ kPa.

Bảng A-4: $v_f=0.001036$, $v_g=2.3593$ m³/kg.

$$V=m_fv_f+m_gv_g=8\cdot0.001036+2\cdot2.3593=4.73\text{ m}^3$$`},
  {id: 'bt-3', t: 'bt', n: 'Bay hơi hết 200 g nước', min: 5, s: 'Bài tập của thầy, chương 2, câu 2', q: T`200 g nước lỏng bão hòa bay hơi hết ở áp suất không đổi 100 kPa. Tính thể tích tăng thêm và nhiệt cần cấp.`,
   a: T`Bảng A-5 ở 100 kPa: $v_f=0.001043$, $v_g=1.6941$, $h_{fg}=2257.5$.

$$\Delta V=m(v_g-v_f)=0.2\,(1.6941-0.001043)=0.3386\text{ m}^3$$

Áp suất không đổi nên nhiệt bằng độ tăng enthalpy:

$$Q=m\,h_{fg}=0.2\cdot2257.5=451.5\text{ kJ}$$`},
  {id: 'bt-4', t: 'bt', n: '4 kg nước trong bình 1 m³', min: 7, s: 'Bài tập của thầy, chương 3, câu 26', q: T`Bình kín 1 m³ chứa 4 kg nước, đun tới 150°C. Tính áp suất, khối lượng hơi và thể tích phần hơi.`,
   a: T`$$v=\frac14=0.25\text{ m}^3\text{/kg}$$

Ở 150°C: $v_f=0.001091$, $v_g=0.39248$. $v$ nằm giữa nên là hỗn hợp, $P=476.16$ kPa.

$$x=\frac{0.25-0.001091}{0.39248-0.001091}=0.636$$

$$m_g=0.636\cdot4=2.54\text{ kg},\qquad V_g=2.54\cdot0.39248=0.998\text{ m}^3$$`},
  {id: 'bt-5', t: 'bt', n: 'Làm lạnh bình hơi tới khi ngưng tụ', min: 7, s: 'Bài tập của thầy, chương 2, câu 9', q: T`Bình cứng chứa hơi nước ở 250°C, chưa biết áp suất. Làm lạnh tới 150°C thì hơi bắt đầu ngưng tụ. Tìm áp suất ban đầu.`,
   a: T`Bắt đầu ngưng tụ nghĩa là đúng hơi bão hòa: $v_2=v_g(150°C)=0.39248$ m³/kg.

Bình cứng nên $v_1=v_2=0.39248$.

Tra bảng quá nhiệt ở 250°C: tại 0.6 MPa có $v=0.39390$, gần như đúng. Vậy $P_1\approx0.60$ MPa, khớp đáp số thầy cho.`},
  {id: 'bt-6', t: 'bt', n: 'Tìm nhiệt độ khi biết P và h', min: 6, s: 'Bài tập của thầy, chương 2, câu 5', q: T`Nước ở 0.5 MPa có $h=2890$ kJ/kg. Tìm nhiệt độ.`,
   a: T`Ở 0.5 MPa hơi bão hòa có $h_g=2748.1$. Vì $2890>2748.1$ nên là hơi quá nhiệt.

Bảng A-6 ở 0.5 MPa: 200°C có $h=2855.8$, 250°C có $h=2961.0$.

$$T=200+50\cdot\frac{2890-2855.8}{2961.0-2855.8}=216.3\text{ °C}$$`},

  /* ===== Định luật I ===== */
  {id: 'd1-1', t: 'd1', n: 'Công khi khí dãn, ba giá trị n', min: 10, s: 'Ví dụ 2.1 của thầy, trang 3 đến 5', q: T`{{fig:ndDaBien}}

Khí trong xi lanh dãn từ $V_1=0.1$ m³ tới $V_2=0.2$ m³, $P_1=3$ bar, theo $PV^n$ không đổi. Tính công khi a) $n=1.5$, b) $n=1$, c) $n=0$.`,
   a: T`**a)** Tìm áp suất cuối trước:

$$P_2=300\left(\frac{0.1}{0.2}\right)^{1.5}=106\text{ kPa}$$

$$W=\frac{106\cdot0.2-300\cdot0.1}{1-1.5}=17.6\text{ kJ}$$

**b)** $n=1$ phải dùng công thức logarit:

$$W=300\cdot0.1\cdot\ln\frac{0.2}{0.1}=20.8\text{ kJ}$$

**c)** $n=0$ là đẳng áp:

$$W=300\,(0.2-0.1)=30\text{ kJ}$$

$n$ càng nhỏ thì áp suất giảm càng chậm, công càng lớn.`},
  {id: 'd1-2', t: 'd1', n: 'Nhiệt khi biết Δu', min: 4, s: 'Ví dụ 2.2 của thầy, trang 6', q: T`0.4 kg khí dãn như câu a bài trước ($n=1.5$, $W=17.6$ kJ). Nội năng riêng giảm 55 kJ/kg. Tính nhiệt trao đổi.`,
   a: T`$$\Delta U=m\,\Delta u=0.4\cdot(-55)=-22\text{ kJ}$$

$$Q=\Delta U+W=-22+17.6=-4.4\text{ kJ}$$

Âm nghĩa là khí **tỏa** 4.4 kJ ra ngoài.`},
  {id: 'd1-3', t: 'd1', n: 'Hơi nước: nén đẳng áp rồi làm lạnh đẳng tích', min: 15, s: 'Ví dụ 3.4 của thầy, trang 10 đến 13', q: T`Nước trong xi lanh đi qua hai quá trình: 1–2 làm lạnh ở 10 bar từ 400°C tới hơi bão hòa, 2–3 làm lạnh ở thể tích không đổi tới 150°C. Tính công và nhiệt cho 1 kg.`,
   a: T`Tra bảng: $v_1=0.3066$, $u_1=2957.3$; $v_2=v_g(10\text{ bar})=0.1944$.

**Công** chỉ có ở đoạn 1–2:

$$w=P(v_2-v_1)=1000\,(0.1944-0.3066)=-112.2\text{ kJ/kg}$$

**Điểm 3** ở 150°C, $v_3=v_2=0.1944$: $v_f=0.0010905$, $v_g=0.3928$, $u_f=631.68$, $u_g=2559.5$.

$$x_3=\frac{0.1944-0.0010905}{0.3928-0.0010905}=0.494$$

$$u_3=631.68+0.494\,(2559.5-631.68)=1584.0\text{ kJ/kg}$$

**Nhiệt:**

$$q=(u_3-u_1)+w=(1584.0-2957.3)-112.2=-1485.5\text{ kJ/kg}$$

Bài này thầy tra ở quyển bảng khác nên số ở hàng cuối hơi khác bảng Cengel.`},
  {id: 'd1-4', t: 'd1', n: 'Khí dãn đa biến, u cho bằng công thức', min: 12, s: 'Bài tập của thầy, chương 3, câu 3', q: T`5 kg khí dãn từ 1 MPa, 0.5 m³ tới 0.5 MPa theo $pv^{1.3}$ không đổi. Nội năng riêng $u=1.8pv+85$ (kJ/kg, p bằng kPa). Tính công, nhiệt và độ thay đổi nội năng.`,
   a: T`$$V_2=0.5\left(\frac{1000}{500}\right)^{1/1.3}=0.852\text{ m}^3$$

$$W=\frac{500\cdot0.852-1000\cdot0.5}{1-1.3}=246.4\text{ kJ}$$

Hằng số 85 mất đi khi lấy hiệu, và $m\,pv=pV$:

$$\Delta U=1.8\,(P_2V_2-P_1V_1)=1.8\,(426.1-500)=-133.0\text{ kJ}$$

$$Q=\Delta U+W=-133.0+246.4=113.3\text{ kJ}$$

Khí nhận 113.3 kJ nhiệt, sinh 246.4 kJ công, phần thiếu lấy từ nội năng.`},
  {id: 'd1-5', t: 'd1', n: 'Trộn hai bình khí CO', min: 12, s: 'Bài tập của thầy, chương 3, câu 19', q: T`Bình A có 2 kg CO ở 77°C, 0.7 bar. Bình B có 8 kg CO ở 27°C, 1.2 bar. Mở van cho trộn, khí nhận nhiệt từ ngoài và cuối cùng ở 42°C. Tính áp suất cuối và nhiệt nhận vào. CO: $R=0.2968$, $c_v=0.745$.`,
   a: T`$$V_A=\frac{2\cdot0.2968\cdot350}{70}=2.968,\qquad V_B=\frac{8\cdot0.2968\cdot300}{120}=5.936\text{ m}^3$$

$$P=\frac{10\cdot0.2968\cdot315}{2.968+5.936}=105\text{ kPa}$$

Hai bình cứng nên $W=0$, do đó $Q=\Delta U$:

$$Q=0.745\,(10\cdot315-2\cdot350-8\cdot300)=0.745\cdot50=37.25\text{ kJ}$$

Cả hai kết quả khớp đáp số thầy cho.`},
  {id: 'd1-6', t: 'd1', n: 'Tìm số mũ n từ hai trạng thái', min: 10, s: 'Bài tập của thầy, chương 3, câu 25', q: T`0.078 kg CO ở 130 kPa, 120°C dãn đa biến tới 100 kPa, 100°C. Tính $n$ và công. $R=0.2968$.`,
   a: T`Lấy logarit hai vế của $\dfrac{T_2}{T_1}=\left(\dfrac{P_2}{P_1}\right)^{\frac{n-1}{n}}$:

$$\frac{n-1}{n}=\frac{\ln(373/393)}{\ln(100/130)}=0.1991\Rightarrow n=1.249$$

$$W=\frac{mR(T_2-T_1)}{1-n}=\frac{0.078\cdot0.2968\,(373-393)}{1-1.2486}=1.86\text{ kJ}$$

Đáp số thầy cho: 1.248 và 1.855 kJ, lệch do làm tròn.`},
  {id: 'd1-7', t: 'd1', n: 'Đun nước ở áp suất không đổi', min: 10, s: 'Bài tập của thầy, chương 3, câu 20', q: T`Xi lanh có 0.2 kg nước ở 800 kPa, 0.06 m³. Cấp 200 kJ ở áp suất không đổi. Tìm nhiệt độ cuối.`,
   a: T`$$v_1=\frac{0.06}{0.2}=0.3\text{ m}^3\text{/kg}$$

Ở 800 kPa: $v_g=0.24035$. Vì $0.3>0.24035$ nên là hơi quá nhiệt. Nội suy giữa 250°C ($v=0.29321$, $h=2950.4$) và 300°C ($v=0.32416$, $h=3056.9$):

$$h_1=2950.4+106.5\cdot\frac{0.3-0.29321}{0.32416-0.29321}=2973.8\text{ kJ/kg}$$

Áp suất không đổi nên $Q=m(h_2-h_1)$:

$$h_2=2973.8+\frac{200}{0.2}=3973.8\text{ kJ/kg}$$

Bảng 0.8 MPa: 700°C có 3925.3, 800°C có 4157.0. Nội suy được $T_2=721$°C, khớp đáp số 721.1°C.`},
  {id: 'd1-8', t: 'd1', n: 'Làm lạnh R-134a tới lỏng', min: 7, s: 'Bài tập của thầy, chương 3, câu 21', q: T`6 kg R-134a ở 800 kPa, 50°C được làm lạnh đẳng áp tới lỏng ở 24°C. Tính nhiệt tỏa ra.`,
   a: T`Bảng A-13: $h_1=286.69$ kJ/kg.

Ở 800 kPa nhiệt độ bão hòa là 31.31°C, nên 24°C là **lỏng nén**. Lấy lỏng bão hòa ở 24°C: $h_2\approx84.98$.

$$Q=6\,(84.98-286.69)=-1210.3\text{ kJ}$$

Môi chất tỏa ra 1210.3 kJ, khớp đáp số.`},
  {id: 'd1-9', t: 'd1', n: 'Công suất máy nén khí', min: 5, s: 'Bài tập của thầy, bảo toàn năng lượng, câu 4', q: T`Không khí 100 kPa, 280 K được nén ổn định tới 600 kPa, 400 K. Lưu lượng 0.02 kg/s, nhiệt tỏa ra 16 kJ/kg. Bỏ qua động năng, thế năng. Tính công suất cần cấp.`,
   a: T`Hệ hở, công cấp vào bằng enthalpy tăng cộng nhiệt mất đi:

$$w_c=c_p(T_2-T_1)+q_{\text{ra}}=1.005\cdot120+16=136.6\text{ kJ/kg}$$

$$\dot W=\dot m\,w_c=0.02\cdot136.6=2.73\text{ kW}$$`},
  {id: 'd1-10', t: 'd1', n: 'Đun khí, tua bin rồi ống phun', min: 12, s: 'Bài tập của thầy, bảo toàn năng lượng, câu 8', q: T`Không khí được đun từ 27°C tới 750°C, vào tua bin với vận tốc 50 m/s, ra ở 600°C, 60 m/s. Sau đó qua ống phun và ra ở 500°C. Tua bin và ống phun đoạn nhiệt, $c_p=1.005$. Tính cho 1 kg: a) nhiệt cấp, b) công tua bin, c) vận tốc ra khỏi ống phun.`,
   a: T`**a)** $q=1.005\,(750-27)=726.6$ kJ/kg.

**b)** Tính cả động năng:

$$w=c_p(T_1-T_2)+\frac{V_1^2-V_2^2}{2000}=1.005\cdot150+\frac{50^2-60^2}{2000}=150.2\text{ kJ/kg}$$

**c)** Ống phun không có công, không có nhiệt:

$$\frac{V_3^2-V_2^2}{2}=c_p(T_2-T_3)=1005\cdot100\text{ J/kg}$$

$$V_3=\sqrt{60^2+2\cdot1005\cdot100}=452\text{ m/s}$$`},
  {id: 'd1-11', t: 'd1', n: 'Tiết lưu R-134a', min: 7, s: 'Bài tập của thầy, bảo toàn năng lượng, câu 5', q: T`R-134a vào ống mao dẫn là lỏng bão hòa ở 0.8 MPa, tiết lưu tới 0.12 MPa. Tính độ khô ở cuối và độ giảm nhiệt độ.`,
   a: T`Ở 0.8 MPa: $T_1=31.31$°C, $h_1=h_f=95.47$. Tiết lưu nên $h_2=h_1=95.47$.

Ở 0.12 MPa: $h_f=22.49$, $h_{fg}=214.48$, $T_s=-22.32$°C.

$$x_2=\frac{95.47-22.49}{214.48}=0.340$$

$$\Delta T=-22.32-31.31=-53.6\text{ °C}$$

34% môi chất bay hơi ngay trong ống, lấy nhiệt của phần còn lại nên lạnh đi rất nhanh.`},
  {id: 'd1-12', t: 'd1', n: 'Bình ngưng R-134a dùng nước', min: 8, s: 'Bài tập của thầy, bảo toàn năng lượng, câu 6', q: T`R-134a 6 kg/phút vào bình ngưng ở 1 MPa, 70°C, ra ở 35°C. Nước làm mát vào 15°C, ra 25°C. Tính lưu lượng nước và nhiệt truyền từ môi chất sang nước.`,
   a: T`Bảng: $h_1=303.85$. Ở 1 MPa nhiệt độ bão hòa là 39.37°C nên 35°C là lỏng nén: $h_2\approx h_f(35°C)=100.87$.

$$\dot Q=\frac{6}{60}\,(303.85-100.87)=20.3\text{ kW}$$

$$\dot m_n=\frac{\dot Q}{c\,\Delta T}=\frac{20.3}{4.18\cdot10}=0.486\text{ kg/s}=29.1\text{ kg/ph}$$`},

  /* ===== Định luật II ===== */
  {id: 'd2-1', t: 'd2', n: 'Động cơ Carnot', min: 4, s: 'Bài tập của thầy, định luật II, câu 1', q: T`Động cơ Carnot làm việc giữa 400°C và 15°C, sinh 200 kJ công. Tính nhiệt cần cấp.`,
   a: T`$$\eta=1-\frac{288}{673}=0.572$$

$$Q_H=\frac{W}{\eta}=\frac{200}{0.572}=349.6\text{ kJ}$$`},
  {id: 'd2-2', t: 'd2', n: 'Tủ lạnh Carnot', min: 4, s: 'Bài tập của thầy, định luật II, câu 2', q: T`Tủ lạnh Carnot làm việc giữa 42°C và 4°C, hút 2 kJ/s từ chỗ lạnh. Tính công suất cần cấp.`,
   a: T`$$COP_R=\frac{T_L}{T_H-T_L}=\frac{277}{315-277}=7.29$$

$$\dot W=\frac{\dot Q_L}{COP_R}=\frac{2}{7.29}=0.274\text{ kW}$$`},
  {id: 'd2-3', t: 'd2', n: 'Bơm nhiệt sưởi nhà', min: 5, s: 'Bài tập của thầy, định luật II, câu 4', q: T`Ngoài trời −1°C, trong nhà giữ 25°C, nhà mất 125 MJ mỗi giờ. Tính công suất nhỏ nhất của bơm nhiệt.`,
   a: T`$$\dot Q_H=\frac{125000}{3600}=34.72\text{ kW}$$

$$COP_{HP}=\frac{T_H}{T_H-T_L}=\frac{298}{26}=11.46$$

$$\dot W=\frac{34.72}{11.46}=3.03\text{ kW}$$`},
  {id: 'd2-4', t: 'd2', n: 'Tìm nhiệt độ nguồn lạnh chung', min: 12, s: 'Bài tập của thầy, định luật II, câu 5', q: T`Động cơ thuận nghịch nhận 2000 kW từ nguồn 1500 K, chỉ dùng để kéo một máy lạnh thuận nghịch giữ 15°C. Cả hai cùng xả nhiệt vào một nguồn, tổng cộng 3000 kW. Tìm nhiệt độ nguồn đó.`,
   a: T`Gọi nhiệt độ cần tìm là $T$. Năng lượng vào cả hệ là 2000 và $\dot Q_L$, ra là 3000:

$$\dot Q_L=3000-2000=1000\text{ kW}$$

Công động cơ bằng công máy lạnh:

$$2000\left(1-\frac{T}{1500}\right)=1000\cdot\frac{T-288}{288}$$

$$2000-1.333T=3.472T-1000\Rightarrow T=\frac{3000}{4.806}=624\text{ K}$$

Tức khoảng 351°C.`},
  {id: 'd2-5', t: 'd2', n: 'Entropy khi tiết lưu không khí', min: 4, s: 'Bài tập của thầy, entropy, câu 1', q: T`Không khí tiết lưu đoạn nhiệt từ 5 bar, 27°C tới 2 bar. Tính độ tăng entropy.`,
   a: T`Tiết lưu thì $h$ không đổi. Khí lý tưởng có $h$ chỉ phụ thuộc $T$ nên $T_2=T_1$.

$$\Delta s=0-R\ln\frac{P_2}{P_1}=-0.287\ln\frac25=0.263\text{ kJ/(kg}\cdot\text{K)}$$

Dương, vì tiết lưu là quá trình không thuận nghịch.`},
  {id: 'd2-6', t: 'd2', n: 'Thả khối đồng nóng xuống biển', min: 6, s: 'Bài tập của thầy, entropy, câu 3', q: T`Khối đồng 1 kg ở 150°C được thả xuống nước biển 25°C. Đồng có $c=0.393$ kJ/(kg·K). Tính độ tăng entropy của vũ trụ.`,
   a: T`Biển rất lớn nên giữ nguyên 298 K, khối đồng nguội tới 298 K.

$$\Delta S_{Cu}=0.393\ln\frac{298}{423}=-0.1377\text{ kJ/K}$$

$$Q=0.393\cdot125=49.1\text{ kJ},\qquad\Delta S_{b}=\frac{49.1}{298}=0.1649\text{ kJ/K}$$

$$\Delta S=0.1649-0.1377=0.0272\text{ kJ/K}$$`},
  {id: 'd2-7', t: 'd2', n: 'Ghép hai khối đồng', min: 8, s: 'Bài tập của thầy, entropy, câu 4', q: T`Ghép khối đồng 1 kg ở 150°C ($c=0.393$) với khối 0.5 kg ở 0°C ($c=0.381$). Tính nhiệt độ chung và độ tăng entropy.`,
   a: T`Nhiệt khối nóng nhả ra bằng nhiệt khối lạnh nhận vào:

$$T_m=\frac{0.393\cdot423+0.5\cdot0.381\cdot273}{0.393+0.5\cdot0.381}=374.0\text{ K}$$

$$\Delta S=0.393\ln\frac{374.0}{423}+0.1905\ln\frac{374.0}{273}=-0.0484+0.0600=0.0116\text{ kJ/K}$$`},

  /* ===== Chu trình động cơ ===== */
  {id: 'ct-1', t: 'ct', n: 'Chu trình Otto, r = 9,5', min: 20, s: 'Bài tập của thầy, chu trình, câu 2', q: T`Chu trình Otto có tỉ số nén 9.5. Trước khi nén: 100 kPa, 35°C, 600 cm³. Cuối quá trình dãn: 800 K. Dùng $c_v=0.718$, $k=1.4$. Tính a) nhiệt độ và áp suất lớn nhất, b) nhiệt cấp (kJ), c) hiệu suất, d) MEP.`,
   a: T`$$T_2=308\cdot9.5^{0.4}=757.9\text{ K},\qquad P_2=100\cdot9.5^{1.4}=2338\text{ kPa}$$

**a)** Đi ngược từ điểm 4:

$$T_3=T_4r^{k-1}=800\cdot9.5^{0.4}=1969\text{ K}$$

$$P_3=P_2\frac{T_3}{T_2}=2338\cdot\frac{1969}{757.9}=6072\text{ kPa}$$

**b)** Khối lượng khí:

$$m=\frac{100\cdot0.0006}{0.287\cdot308}=6.79\cdot10^{-4}\text{ kg}$$

$$Q_1=mc_v(T_3-T_2)=6.79\cdot10^{-4}\cdot0.718\cdot1210.8=0.590\text{ kJ}$$

**c)** $\eta=1-\dfrac{1}{9.5^{0.4}}=59.4\%$, công $W=0.594\cdot0.590=0.350$ kJ.

**d)** $MEP=\dfrac{0.350}{0.0006\,(1-1/9.5)}=652$ kPa.

Tất cả khớp đáp số thầy cho.`},
  {id: 'ct-2', t: 'ct', n: 'Động cơ xăng, r = 6', min: 22, s: 'Bài tập của thầy, chu trình, câu 3', q: T`Động cơ xăng 4 kỳ có tỉ số nén 6, thể tích quét 0.15 m³. Đầu quá trình nén: 98 kPa, 60°C. Nhiệt cấp 150 kJ/kg. Lấy $c_p=1$, $c_v=0.71$ kJ/(kg·K). Tính áp suất, thể tích, nhiệt độ ở các điểm, công, hiệu suất và MEP.`,
   a: T`$$k=\frac{1}{0.71}=1.408,\qquad R=1-0.71=0.29$$

$V_1-V_2=0.15$ và $V_1=6V_2$ nên $V_2=0.03$, $V_1=0.18$ m³.

| Điểm | T (K) | P (kPa) | V (m³) |
|---|---|---|---|
| 1 | 333 | 98 | $0.18$ |
| 2 | $333\cdot6^{0.408}=692.3$ | $98\cdot6^{1.408}=1222$ | 0.03 |
| 3 | $692.3+\dfrac{150}{0.71}=903.6$ | $1222\cdot\dfrac{903.6}{692.3}=1596$ | 0.03 |
| 4 | $\dfrac{903.6}{6^{0.408}}=434.6$ | $98\cdot\dfrac{434.6}{333}=127.9$ | 0.18 |

$$q_2=0.71\,(434.6-333)=72.1,\qquad w=150-72.1=77.9\text{ kJ/kg}$$

$$\eta=\frac{77.9}{150}=51.9\%$$

$$m=\frac{98\cdot0.18}{0.29\cdot333}=0.1827\text{ kg},\qquad W=0.1827\cdot77.9=14.2\text{ kJ}$$

$$MEP=\frac{14.2}{0.15}=94.8\text{ kPa}$$`},
  {id: 'ct-3', t: 'ct', n: 'So sánh Otto và chu trình hỗn hợp', min: 30, s: 'Bài tập của thầy, chu trình, câu 5', q: T`Động cơ dùng không khí nhận 1700 kJ/kg, áp suất lớn nhất 5 MPa. Đầu quá trình nén: 100°C, 103 kPa. $c_p=1.003$, $c_v=0.71$. So sánh hiệu suất: a) cháy hoàn toàn đẳng tích, b) một nửa nhiệt cấp đẳng tích, một nửa đẳng áp.`,
   a: T`$$k=\frac{1.003}{0.71}=1.413,\qquad R=0.293$$

Cả hai trường hợp, $r$ chưa biết. Tìm $r$ từ điều kiện $P_3=5000$ kPa. Vì $v_3=v_2=\dfrac{v_1}{r}$ nên:

$$P_3=P_1\,r\,\frac{T_3}{T_1},\qquad T_3=T_1r^{k-1}+\frac{q_{23}}{c_v}$$

Thử dần giá trị $r$ trên máy tính tới khi $P_3=5000$.

**a)** $q_{23}=1700$: $r=5.73$, $T_2=766.5$ K, $T_3=3160.9$ K.

$$\eta=1-\frac{1}{5.73^{0.413}}=51.3\%$$

**b)** $q_{23}=850$: $r=8.61$, $T_2=906.7$ K, $T_3=2103.9$ K.

$$T_4=2103.9+\frac{850}{1.003}=2951.4\text{ K},\qquad r_c=\frac{T_4}{T_3}=1.403$$

$$T_5=2951.4\left(\frac{1.403}{8.61}\right)^{0.413}=1396\text{ K}$$

$$q_2=0.71\,(1396-373)=726.4,\qquad\eta=1-\frac{726.4}{1700}=57.3\%$$

Cùng giới hạn áp suất thì chu trình hỗn hợp tốt hơn, vì được phép nén mạnh hơn.`},
  {id: 'ct-4', t: 'ct', n: 'Chứng minh hiệu suất chu trình hỗn hợp', min: 15, s: 'Bài tập của thầy, chu trình, câu 4', q: T`{{fig:ndDual}}

Chu trình hỗn hợp có tỉ số nén $r$, tỉ số tăng áp $r_p$, tỉ số cắt nhiên liệu $r_c$. Lập công thức hiệu suất theo $r$, $r_p$, $r_c$, $k$.`,
   a: T`Viết mọi nhiệt độ theo $T_1$:

$$T_2=T_1r^{k-1},\quad T_3=T_1r^{k-1}r_p,\quad T_4=T_1r^{k-1}r_pr_c$$

$$T_5=T_4\left(\frac{r_c}{r}\right)^{k-1}=T_1r_pr_c^k$$

Hiệu suất:

$$\eta=1-\frac{c_v(T_5-T_1)}{c_v(T_3-T_2)+c_p(T_4-T_3)}$$

Chia tử và mẫu cho $c_vT_1$, dùng $\dfrac{c_p}{c_v}=k$:

$$\eta=1-\frac{1}{r^{k-1}}\cdot\frac{r_pr_c^k-1}{(r_p-1)+k\,r_p(r_c-1)}$$

Thử lại: $r_c=1$ thì ra công thức Otto, $r_p=1$ thì ra công thức Diesel.`},
  {id: 'ct-5', t: 'ct', n: 'Brayton có công lớn nhất', min: 10, s: 'Bài tập của thầy, chu trình hơi và khí, câu 1', q: T`{{fig:ndBrayton}}

Chu trình Brayton có nhiệt độ thấp nhất 300 K, cao nhất 1200 K. Tỉ số áp suất được chọn để công lớn nhất. Tính công máy nén, công tua bin và hiệu suất.`,
   a: T`Công lớn nhất khi:

$$T_2=T_4=\sqrt{T_1T_3}=\sqrt{300\cdot1200}=600\text{ K}$$

$$r_p=\left(\frac{600}{300}\right)^{\frac{1.4}{0.4}}=11.3$$

$$w_c=1.005\,(600-300)=301.5,\qquad w_t=1.005\,(1200-600)=603\text{ kJ/kg}$$

$$q_1=1.005\,(1200-600)=603,\qquad\eta=\frac{603-301.5}{603}=50\%$$`},
  {id: 'ct-6', t: 'ct', n: 'Rankine 40 bar, 350°C', min: 15, s: 'Bài tập của thầy, chu trình hơi và khí, câu 2', q: T`{{fig:ndRankine}}

Hơi vào tua bin ở 40 bar, 350°C, ra ở 0.05 bar, ngưng thành lỏng bão hòa. Mọi quá trình lý tưởng. Tính công bơm, công thực thu và hiệu suất.`,
   a: T`Ở 0.05 bar (5 kPa): $h_1=137.75$, $v_1=0.001005$, $s_f=0.4762$, $s_{fg}=7.9176$, $h_{fg}=2423.0$.

$$w_p=0.001005\,(4000-5)=4.0,\qquad h_2=137.75+4.0=141.8\text{ kJ/kg}$$

Điểm 3: $h_3=3093.3$, $s_3=6.5843$. Tua bin lý tưởng nên $s_4=s_3$:

$$x_4=\frac{6.5843-0.4762}{7.9176}=0.771$$

$$h_4=137.75+0.7715\cdot2423.0=2007.0\text{ kJ/kg}$$

$$w=(3093.3-2007.0)-4.0=1082.3\text{ kJ/kg}$$

$$\eta=\frac{1082.3}{3093.3-141.8}=36.7\%$$`},
  {id: 'ct-7', t: 'ct', n: 'Nhà máy hơi nước 50 MW', min: 18, s: 'Bài tập của thầy, chu trình hơi và khí, câu 3', q: T`Chu trình Rankine lý tưởng: hơi ra lò ở 10 MPa, 700°C, ra tua bin ở 0.005 MPa, công suất 50 MW. Nước làm mát vào 15°C, ra 30°C. Tính lưu lượng hơi, lưu lượng nước làm mát, hiệu suất, tỉ số nhiệt cấp trên nhiệt thải.`,
   a: T`Điểm 3: $h_3=3870$, $s_3=7.169$. Điểm 1: $h_1=137.75$.

$$x_4=\frac{7.169-0.4762}{7.9176}=0.845,\qquad h_4=137.75+0.845\cdot2423=2186\text{ kJ/kg}$$

$$w_p=0.001005\cdot9995=10.0,\qquad h_2=147.8\text{ kJ/kg}$$

$$w=(3870-2186)-10.0=1673.9\text{ kJ/kg}$$

**a)** $\dot m=\dfrac{50000}{1673.9}=29.9$ kg/s.

**b)** Nước làm mát nhận nhiệt của bình ngưng:

$$\dot m_n=\frac{29.87\,(2186-137.75)}{4.18\cdot15}=976\text{ kg/s}$$

**c)** $\eta=\dfrac{1673.9}{3870-147.8}=45.0\%$.

**d)** $\dfrac{q_1}{q_2}=\dfrac{3722.2}{2048.3}=1.82$.`},

  /* ===== Máy lạnh ===== */
  {id: 'ml-1', t: 'ml', n: 'Máy lạnh R-134a, −20°C và 40°C', min: 18, s: 'Bài tập của thầy, máy lạnh, câu 1', q: T`{{fig:ndPh}}

Chu trình lạnh lý tưởng dùng R-134a, bay hơi ở −20°C, ngưng tụ ở 40°C, lưu lượng 0.03 kg/s. Tính COP và năng suất lạnh.`,
   a: T`Bảng A-11 ở −20°C: $h_1=h_g=238.41$, $s_1=0.94564$.

Ở 40°C: $P=1017$ kPa, $h_3=h_f\approx108.27$ (nội suy), $h_4=h_3$.

Điểm 2 ở 1017 kPa với $s_2=0.94564$. Nội suy bảng A-13 giữa 1.0 và 1.2 MPa: $h_2\approx280.9$.

$$w_c=280.9-238.4=42.5,\qquad q_L=238.4-108.3=130.1\text{ kJ/kg}$$

$$COP=\frac{130.1}{42.5}=3.06$$

$$\dot Q_L=0.03\cdot130.1=3.90\text{ kW}$$`},
  {id: 'ml-2', t: 'ml', n: 'Chu trình lạnh thực tế 8 điểm', min: 18, s: 'Bài tập của thầy, máy lạnh, câu 2', q: T`R-134a trong chu trình thực tế: 1 (125 kPa, −10°C) vào máy nén, 2 (1.2 MPa, 100°C) ra máy nén, 5 (1.15 MPa, 40°C) vào van, 6 và 7 (140 kPa, $x_6=x_7$) vào bình bay hơi, 8 (130 kPa, −20°C) ra bình bay hơi. Máy nén tỏa nhiệt 4 kJ/kg. Tính COP.`,
   a: T`Tra bảng quá nhiệt: $h_1=246.78$, $h_2=332.73$, $h_8\approx238.6$.

Điểm 5 ở 1.15 MPa, 40°C là lỏng nén nên lấy lỏng bão hòa ở 40°C: $h_5\approx108.27$. Qua van và ống: $h_7=h_6=h_5$.

Công máy nén gồm cả nhiệt tỏa ra:

$$w_c=h_2-h_1+4=332.73-246.78+4=89.95\text{ kJ/kg}$$

$$q_L=h_8-h_7=238.6-108.27=130.3\text{ kJ/kg}$$

$$COP=\frac{130.3}{89.95}=1.45$$

COP thấp hơn nhiều so với chu trình lý tưởng ở bài trước, vì máy nén thật tốn công hơn.`},
  {id: 'ml-3', t: 'ml', n: 'Máy lạnh R-22, −5°C và 35°C', min: 15, s: own, q: T`Chu trình lạnh lý tưởng dùng R-22, bay hơi ở −5°C, ngưng tụ ở 35°C, lưu lượng 1 kg/s. Dùng bảng R-22 trong bài học. Tính công nén, năng suất lạnh, năng suất bình ngưng và COP.`,
   a: T`$h_1=403.16$, $s_1=1.7581$ (hơi bão hòa ở −5°C). $h_3=h_4=243.07$ (lỏng bão hòa ở 35°C).

Hơi bão hòa ở 35°C: $h_g=415.34$, $s_g=1.7048$. Lấy $T_m\approx320$ K:

$$h_2\approx415.34+320\,(1.7581-1.7048)=432.4\text{ kJ/kg}$$

$$w_c=432.4-403.16=29.2,\qquad q_L=403.16-243.07=160.1$$

$$ q_H=189.3\text{ kJ/kg}$$

$$COP=\frac{160.1}{29.2}=5.5$$

Lưu lượng 1 kg/s nên công suất: 29.2 kW, 160.1 kW và 189.3 kW. Thử lại: $160.1+29.2=189.3$.`},

  /* ===== Dẫn nhiệt ===== */
  {id: 'dn-1', t: 'dn', n: 'Tường lò, thêm lớp cách nhiệt', min: 18, s: 'Bài tập của thầy, dẫn nhiệt, câu 1', q: T`Mặt trong tường lò ở 1000°C, tường có $k=1.7$, mất 2.5 kW/m² ra không khí 30°C ($h=27$). a) Tính bề dày tường. b) Thêm lớp cách nhiệt 75 mm ($k=0.15$) ở mặt trong, mặt trong vẫn 1000°C. Tính nhiệt mất mới, nhiệt độ mặt ngoài, U và độ dốc nhiệt độ trong từng lớp.`,
   a: T`**a)** Nhiệt độ mặt ngoài:

$$T_s=30+\frac{2500}{27}=122.6\text{ °C}$$

$$L=\frac{k(T_1-T_s)}{q}=\frac{1.7\,(1000-122.6)}{2500}=0.597\text{ m}$$

**b)** Tính cho 1 m²:

$$R_t=\frac{0.075}{0.15}+\frac{0.597}{1.7}+\frac1{27}=0.888\text{ m}^2\cdot\text{K/W}$$

$$q=\frac{1000-30}{0.888}=1092\text{ W/m}^2$$

Giảm 56% so với 2500. Mặt ngoài: $T_s=30+\dfrac{1092}{27}=70.5$°C, giảm 52°C.

$$U=\frac{1}{0.888}=1.126\text{ W/(m}^2\cdot\text{K)}$$

Độ dốc nhiệt độ $\dfrac qk$: lớp cách nhiệt $\dfrac{1092}{0.15}=7282$ K/m, tường $\dfrac{1092}{1.7}=642$ K/m.`},
  {id: 'dn-2', t: 'dn', n: 'Tìm hệ số dẫn nhiệt lớp giữa', min: 15, s: 'Bài tập của thầy, dẫn nhiệt, câu 2', q: T`Tường 3 lớp dày 25, 10, 15 cm, hệ số dẫn nhiệt 1.7, $k_B$ và 9.5 W/(m·K). Bên trong là khí 1200°C ($h=28$), mặt trong 1080°C. Bên ngoài là không khí 20°C ($h=15$). Tìm $k_B$, nhiệt độ các mặt và U.`,
   a: T`Biết hai nhiệt độ ở lớp đối lưu bên trong nên tính được nhiệt ngay:

$$q=28\,(1200-1080)=3360\text{ W/m}^2$$

Đi từ trong ra:

$$T_2=1080-\frac{3360\cdot0.25}{1.7}=585.9\text{ °C}$$

Đi từ ngoài vào:

$$T_4=20+\frac{3360}{15}=244\text{ °C},\qquad T_3=244+\frac{3360\cdot0.15}{9.5}=297.1\text{ °C}$$

$$k_B=\frac{qL_B}{T_2-T_3}=\frac{3360\cdot0.1}{585.9-297.1}=1.16\text{ W/(m}\cdot\text{K)}$$

$$U=\frac{q}{1200-20}=2.85\text{ W/(m}^2\cdot\text{K)}$$`},
  {id: 'dn-3', t: 'dn', n: 'Tường hai lớp có nhiệt trở tiếp xúc', min: 12, s: 'Bài tập của thầy, dẫn nhiệt, câu 3', q: T`Tường hai lớp 12 mm ($k=12.5$) và 18 mm ($k=22.5$), nhiệt trở tiếp xúc $5\cdot10^{-4}$ m²·K/W. Bên nóng 400°C, $h=75$. Bên lạnh 60°C, $h=400$. Tính nhiệt, độ giảm nhiệt độ ở từng nhiệt trở, U. Nhận xét về nhiệt trở tiếp xúc.`,
   a: T`Tính cho 1 m²:

$$R_t=\frac1{75}+\frac{0.012}{12.5}+5\cdot10^{-4}+\frac{0.018}{22.5}+\frac1{400}=0.01809$$

$$q=\frac{400-60}{0.01809}=18791\text{ W/m}^2,\qquad U=\frac1{0.01809}=55.3$$

| Chỗ | Giảm (°C) |
|---|---|
| Đối lưu bên nóng | 250.5 |
| Lớp 12 mm | 18.0 |
| Tiếp xúc | 9.4 |
| Lớp 18 mm | 15.0 |
| Đối lưu bên lạnh | 47.0 |

Nhiệt trở tiếp xúc bằng khoảng một nửa của một lớp kim loại nên **không bỏ qua được** khi so với kim loại. So với cả tường thì chỉ chiếm 2.8%.`},
  {id: 'dn-4', t: 'dn', n: 'Ống thép hai lớp cách nhiệt', min: 15, s: 'Bài tập của thầy, dẫn nhiệt, câu 4', q: T`Ống thép bán kính trong 10 cm, dày 25 mm ($k=25$), bọc hai lớp cách nhiệt 30 mm ($k=0.25$) và 35 mm ($k=0.65$). Bên trong 300°C, $h=65$. Bên ngoài 30°C, $h=15$. Tính nhiệt mất trên mỗi mét và nhiệt độ các mặt.`,
   a: T`Bán kính các mặt: 100, 125, 155, 190 mm. Tính cho 1 m ống:

$$R_1=\frac{1}{2\pi\cdot0.1\cdot65}=0.02449,\qquad R_2=\frac{\ln(125/100)}{2\pi\cdot25}=0.00142$$

$$R_3=\frac{\ln(155/125)}{2\pi\cdot0.25}=0.13695,\qquad R_4=\frac{\ln(190/155)}{2\pi\cdot0.65}=0.04985$$

$$R_5=\frac{1}{2\pi\cdot0.19\cdot15}=0.05584,\qquad R_t=0.2686\text{ K/W}$$

$$q_l=\frac{300-30}{0.2686}=1005\text{ W/m}$$

Nhiệt độ các mặt từ trong ra: 275.4, 274.0, 136.3, 86.1°C.`},
  {id: 'dn-5', t: 'dn', n: 'Ống hơi nước dài 5 m', min: 18, s: 'Ví dụ 2, slide dẫn nhiệt, trang 96 đến 99', q: T`{{fig:ndOng2}}

Ống dẫn hơi 230°C ($h=85$), đường kính trong 12 cm, dày 7.5 mm ($k=49$), bọc hai lớp cách nhiệt 5 cm ($k=0.15$) và 5 cm ($k=0.48$). Ngoài là không khí 35°C ($h=18$). Tính nhiệt mất trên 5 m ống, nhiệt độ các mặt và U theo mặt trong, mặt ngoài.`,
   a: T`Bán kính: 60, 67.5, 117.5, 167.5 mm. Với $L=5$ m:

$$R_1=\frac{1}{85\cdot2\pi\cdot0.06\cdot5}=0.00624$$

$$ R_2=\frac{\ln(67.5/60)}{2\pi\cdot49\cdot5}=0.00008$$

$$R_3=\frac{\ln(117.5/67.5)}{2\pi\cdot0.15\cdot5}=0.11763$$

$$ R_4=\frac{\ln(167.5/117.5)}{2\pi\cdot0.48\cdot5}=0.02351$$

$$R_5=\frac{1}{18\cdot2\pi\cdot0.1675\cdot5}=0.01056,\qquad R_t=0.1580\text{ K/W}$$

$$\dot Q=\frac{230-35}{0.1580}=1234\text{ W}$$

Nhiệt độ các mặt: 222.3, 222.2, 77.0, 48.0°C.

$$U_i=\frac{1}{R_tA_i}=\frac{1}{0.1580\cdot1.885}=3.36\text{ W/(m}^2\cdot\text{K)}$$

$$U_o=\frac{1}{R_tA_o}=\frac{1}{0.1580\cdot5.262}=1.20\text{ W/(m}^2\cdot\text{K)}$$`},
  {id: 'dn-6', t: 'dn', n: 'Bình cầu đựng chất rất lạnh', min: 15, s: 'Ví dụ 3, slide dẫn nhiệt, trang 100 đến 102', q: T`Bình cầu thép đường kính trong 0.3 m, dày 20 mm ($k=40$), bọc hai lớp 60 mm có $k=0.05$ và $k=0.15$. Mặt trong −196°C, ngoài là không khí 30°C ($h=35$). Giữa hai lớp cách nhiệt có nhiệt trở tiếp xúc $10^{-3}$ m²·K/W. Tính nhiệt lọt vào và nhiệt độ các mặt.`,
   a: T`Bán kính: 0.15, 0.17, 0.23, 0.29 m. Nhiệt trở cầu $R=\dfrac{1}{4\pi k}\left(\dfrac1{r_1}-\dfrac1{r_2}\right)$:

$$R_1=0.0016,\qquad R_2=2.442,\qquad R_{c}=\frac{10^{-3}}{4\pi\cdot0.23^2}=0.0015$$

$$R_3=0.477,\qquad R_4=\frac{1}{35\cdot4\pi\cdot0.29^2}=0.027,\qquad R_t=2.949\text{ K/W}$$

$$\dot Q=\frac{30-(-196)}{2.949}=76.6\text{ W}$$

Nhiệt độ từ trong ra: −195.9, −8.75, −8.64, 27.9°C. Gần hết độ chênh nằm ở lớp $k=0.05$.`},
  {id: 'dn-7', t: 'dn', n: 'Tấm sinh nhiệt dày 120 mm', min: 10, s: 'Ví dụ 4, slide dẫn nhiệt, trang 103 đến 105', q: T`{{fig:ndSinh}}

Tấm dày 120 mm, $k=200$, sinh nhiệt $10^6$ W/m³, hai mặt làm mát ở 30°C với $h=500$. Tính nhiệt độ ở giữa tấm và ở một phần tư bề dày, độ dốc nhiệt độ ở một phần tư và ở mặt.`,
   a: T`Nửa bề dày $L=0.06$ m.

$$T_s=30+\frac{10^6\cdot0.06}{500}=150\text{ °C}$$

$$T_0=150+\frac{10^6\cdot0.06^2}{2\cdot200}=159\text{ °C}$$

Ở $x=0.03$ m tính từ giữa:

$$T=150+\frac{10^6\,(0.06^2-0.03^2)}{400}=156.75\text{ °C}$$

Độ dốc $\dfrac{dT}{dx}=-\dfrac{\dot qx}{k}$: ở $x=0.03$ là $-150$ K/m, ở mặt là $-300$ K/m.`},
  {id: 'dn-8', t: 'dn', n: 'Trụ sinh nhiệt đường kính 12 cm', min: 10, s: 'Ví dụ 5, slide dẫn nhiệt, trang 108 đến 110', q: T`Thanh trụ đường kính 12 cm, $k=200$, sinh nhiệt $10^6$ W/m³, làm mát ở 30°C với $h=500$. Tính nhiệt độ ở mặt, ở tâm, ở nửa bán kính và nhiệt qua mỗi m² mặt ngoài.`,
   a: T`$$T_s=30+\frac{10^6\cdot0.06}{2\cdot500}=90\text{ °C}$$

$$T_0=90+\frac{10^6\cdot0.06^2}{4\cdot200}=94.5\text{ °C}$$

$$T_{0.03}=90+\frac{10^6\,(0.06^2-0.03^2)}{800}=93.4\text{ °C}$$

$$q=\frac{\dot qr_o}{2}=\frac{10^6\cdot0.06}{2}=30000\text{ W/m}^2$$`},
  {id: 'dn-9', t: 'dn', n: 'Tấm nhiên liệu hạt nhân', min: 8, s: 'Bài tập của thầy, dẫn nhiệt, câu 6', q: T`Tấm nhiên liệu dày 24 mm, $k=25$, sinh nhiệt 20 MW/m³, hai mặt làm mát ở 200°C với $h=900$. Tính nhiệt độ mặt, nhiệt độ lớn nhất và độ dốc nhiệt độ ở mặt.`,
   a: T`$L=0.012$ m.

$$T_s=200+\frac{20\cdot10^6\cdot0.012}{900}=466.7\text{ °C}$$

$$T_0=466.7+\frac{20\cdot10^6\cdot0.012^2}{2\cdot25}=524.3\text{ °C}$$

$$\frac{dT}{dx}=-\frac{\dot qL}{k}=-9600\text{ K/m}$$`},
  {id: 'dn-10', t: 'dn', n: 'Thanh nhiên liệu hình trụ', min: 8, s: 'Bài tập của thầy, dẫn nhiệt, câu 8', q: T`Thanh trụ bán kính 0.012 m, các số còn lại như bài trước. Tính nhiệt độ mặt, nhiệt độ tâm và độ dốc ở mặt. So sánh với tấm phẳng.`,
   a: T`$$T_s=200+\frac{20\cdot10^6\cdot0.012}{2\cdot900}=333.3\text{ °C}$$

$$T_0=333.3+\frac{20\cdot10^6\cdot0.012^2}{4\cdot25}=362.1\text{ °C}$$

$$\frac{dT}{dr}=-\frac{\dot qr_o}{2k}=-4800\text{ K/m}$$

Trụ mát hơn tấm nhiều, vì so với thể tích thì trụ có nhiều diện tích mặt gấp đôi để tỏa nhiệt.`},

  /* ===== Đối lưu ===== */
  {id: 'dl-1', t: 'dl', n: 'Điện trở làm mát bằng gió', min: 4, s: 'Ví dụ 1, slide đối lưu, trang 16', q: T`Điện trở 40000 Ω chịu 200 V, diện tích mặt 2 cm², gió 20°C, $h=50$ W/(m²·K). Tính nhiệt độ mặt điện trở.`,
   a: T`$$\dot Q=\frac{V^2}{R}=\frac{200^2}{40000}=1\text{ W}$$

$$T_s=T_\infty+\frac{\dot Q}{hA}=20+\frac{1}{50\cdot2\cdot10^{-4}}=120\text{ °C}$$`},
  {id: 'dl-2', t: 'dl', n: 'Gió thổi trên tấm nóng, áp suất thấp', min: 18, s: 'Bài tập của thầy, đối lưu, câu 2', q: T`Không khí 20°C, áp suất 83.4 kPa (0.823 atm), thổi 8 m/s trên tấm 1.5 m × 6 m ở 140°C. Tính nhiệt nếu gió dọc theo a) cạnh 6 m, b) cạnh 1.5 m.`,
   a: T`$T_f=\dfrac{140+20}{2}=80$°C: $k=0.02953$, $Pr=0.7154$, $\nu_{1atm}=2.097\cdot10^{-5}$.

$k$ và $Pr$ không phụ thuộc áp suất, còn $\nu$ thì chia cho áp suất (atm):

$$\nu=\frac{2.097\cdot10^{-5}}{0.823}=2.548\cdot10^{-5}\text{ m}^2\text{/s}$$

**a)** $Re=\dfrac{8\cdot6}{2.548\cdot10^{-5}}=1.88\cdot10^6>5\cdot10^5$, tầng rồi rối:

$$Nu=(0.037\,Re^{0.8}-871)Pr^{1/3}=2686,\qquad h=\frac{0.02953}{6}\cdot2686=13.2$$

$$\dot Q=13.2\cdot9\cdot120=14.3\text{ kW}$$

**b)** $Re=\dfrac{8\cdot1.5}{2.548\cdot10^{-5}}=4.71\cdot10^5<5\cdot10^5$, chảy tầng:

$$Nu=0.664\,Re^{0.5}Pr^{1/3}=407.6,\qquad h=\frac{0.02953}{1.5}\cdot407.6=8.02$$

$$\dot Q=8.02\cdot9\cdot120=8.67\text{ kW}$$

Đổi hướng gió thôi mà nhiệt khác nhau nhiều, vì cạnh dài thì dòng kịp chuyển sang rối.`},
  {id: 'dl-3', t: 'dl', n: 'Gió thổi ngang ống hơi', min: 15, s: 'Ví dụ 2, slide đối lưu, trang 36, 37', q: T`Ống hơi đường kính 10 cm, mặt ngoài 110°C, gió 10°C thổi ngang 8 m/s, áp suất 1 atm. Tính nhiệt mất trên mỗi mét ống.`,
   a: T`$T_f=60$°C: $k=0.02808$, $\nu=1.896\cdot10^{-5}$, $Pr=0.7202$.

$$Re=\frac{8\cdot0.1}{1.896\cdot10^{-5}}=4.22\cdot10^4$$

$$Nu=0.3+\frac{0.62\,Re^{1/2}Pr^{1/3}}{\left[1+(0.4/Pr)^{2/3}\right]^{1/4}}\left[1+\left(\frac{Re}{282000}\right)^{5/8}\right]^{4/5}=124$$

$$h=\frac{0.02808}{0.1}\cdot124.4=34.9\text{ W/(m}^2\cdot\text{K)}$$

$$q_l=h\,\pi D\,\Delta T=34.9\cdot\pi\cdot0.1\cdot100=1098\text{ W/m}$$`},
  {id: 'dl-4', t: 'dl', n: 'Đun nước chảy trong ống', min: 18, s: 'Ví dụ trong slide đối lưu, trang 39 đến 43', q: T`Nước chảy trong ống đường kính 3 cm, dài 5 m, được đun đều bằng điện từ 15°C lên 65°C, lưu lượng 10 L/phút. Tính công suất đun và nhiệt độ mặt trong ống ở cửa ra. Ở 40°C: $\rho=992.1$, $k=0.631$, $c_p=4179$, $\nu=0.658\cdot10^{-6}$, $Pr=4.32$.`,
   a: T`$$\dot m=992.1\cdot\frac{0.01}{60}=0.1654\text{ kg/s}$$

$$\dot Q=\dot mc_p(T_o-T_i)=0.1654\cdot4179\cdot50=34.6\text{ kW}$$

$$q=\frac{34600}{\pi\cdot0.03\cdot5}=73400\text{ W/m}^2$$

Vận tốc: $V=\dfrac{0.01/60}{\pi\cdot0.03^2/4}=0.236$ m/s.

$$Re=\frac{0.236\cdot0.03}{0.658\cdot10^{-6}}=10760>10^4$$

$$Nu=0.023\cdot10760^{0.8}\cdot4.32^{0.4}=69.4,\qquad h=\frac{0.631}{0.03}\cdot69.4=1460$$

$$T_s=65+\frac{73400}{1460}=115\text{ °C}$$`},
  {id: 'dl-5', t: 'dl', n: 'Tấm nóng trong phòng, ba cách đặt', min: 20, s: 'Ví dụ 5, slide đối lưu, trang 63 đến 67', q: T`Tấm vuông 0.6 m × 0.6 m ở 74°C trong phòng 30°C, mặt kia cách nhiệt. Tính nhiệt tỏa tự nhiên khi tấm a) đứng, b) nằm, mặt nóng hướng lên, c) nằm, mặt nóng hướng xuống.`,
   a: T`$T_f=52$°C $=325$ K: $k=0.0280$, $\nu=1.815\cdot10^{-5}$, $Pr=0.709$, $\beta=\dfrac1{325}$. Diện tích 0.36 m².

**a)** $L_c=0.6$ m:

$$Ra=\frac{9.81\cdot44\cdot0.6^3}{325\cdot(1.815\cdot10^{-5})^2}\cdot0.709=6.17\cdot10^8$$

$$Nu=0.59\,Ra^{1/4}=93.0,\qquad h=4.34,\qquad\dot Q=4.34\cdot0.36\cdot44=68.7\text{ W}$$

**b)** $L_c=\dfrac{A}{p}=\dfrac{0.36}{2.4}=0.15$ m, $Ra=9.65\cdot10^6$:

$$Nu=0.54\,Ra^{1/4}=30.1,\qquad h=5.62,\qquad\dot Q=89.0\text{ W}$$

**c)** Cùng $Ra$:

$$Nu=0.27\,Ra^{1/4}=15.0,\qquad h=2.81,\qquad\dot Q=44.5\text{ W}$$

Mặt nóng hướng xuống tỏa ít nhất, vì khí nóng bị giữ lại bên dưới tấm.`},
  {id: 'dl-6', t: 'dl', n: 'Khe không khí nằm ngang 25 mm', min: 12, s: own, q: T`{{fig:ndKhe}}

Khe không khí nằm ngang dày 25 mm, mặt dưới 100°C, mặt trên 20°C. Ở 60°C không khí có $k=0.02808$, $\nu=1.896\cdot10^{-5}$, $Pr=0.7202$. Tính hệ số dẫn nhiệt tương đương và mật độ dòng nhiệt. Nếu mặt nóng ở trên thì sao?`,
   a: T`$$Ra=\frac{9.81\cdot80\cdot0.025^3}{333\cdot(1.896\cdot10^{-5})^2}\cdot0.7202=7.38\cdot10^4$$

$Ra$ nằm giữa $10^4$ và $4\cdot10^5$:

$$Nu=0.195\,Ra^{1/4}=3.21,\qquad k_{eq}=3.21\cdot0.02808=0.0902\text{ W/(m}\cdot\text{K)}$$

$$q=\frac{0.0902}{0.025}\cdot80=289\text{ W/m}^2$$

Mặt nóng ở trên thì khí không chạy vòng, $Nu=1$:

$$q=\frac{0.02808}{0.025}\cdot80=90\text{ W/m}^2$$`},

  /* ===== Bức xạ ===== */
  {id: 'bx-1', t: 'bx', n: 'Chọn độ đen của màn chắn', min: 10, s: 'Bài tập của thầy, bức xạ, câu 3', q: T`Hai tấm phẳng lớn song song có $\varepsilon=0.8$. Cần đặt một màn có độ đen $\varepsilon_s$ ở cả hai mặt để nhiệt chỉ còn một phần mười. Tìm $\varepsilon_s$.`,
   a: T`Nhiệt còn một phần mười nghĩa là mẫu số tăng gấp 10.

Lúc đầu: $\dfrac1{0.8}+\dfrac1{0.8}-1=1.5$.

$$1.5+\left(\frac2{\varepsilon_s}-1\right)=15\Rightarrow\frac{2}{\varepsilon_s}=14.5\Rightarrow\varepsilon_s=0.138$$`},
  {id: 'bx-2', t: 'bx', n: 'Màn chắn lắp ngược mặt', min: 15, s: 'Bài tập của thầy, bức xạ, câu 5', q: T`Hai tấm lớn $\varepsilon=0.8$ ở 1000 K và 400 K. Màn chắn có một mặt $\varepsilon=0.05$, mặt kia 0.6. Thiết kế muốn mặt 0.05 quay về phía nóng, nhưng lắp nhầm. Nhiệt truyền qua có đổi không? Nhiệt độ màn thay đổi thế nào?`,
   a: T`Mẫu số cộng cả hai mặt màn nên **không phụ thuộc** mặt nào quay về đâu:

$$q=\frac{5.67\cdot10^{-8}(1000^4-400^4)}{1.5+\dfrac1{0.05}+\dfrac1{0.6}-1}=\frac{55248}{22.17}=2492\text{ W/m}^2$$

Không có màn thì $q=\dfrac{55248}{1.5}=36832$ W/m².

Nhiệt độ màn, tính từ phía nóng:

$$T_3^4=1000^4-\frac{q}{\sigma}\left(\frac1{0.8}+\frac1{\varepsilon_{3,1}}-1\right)$$

- Lắp đúng ($\varepsilon_{3,1}=0.05$): $T_3=576$ K.
- Lắp ngược ($\varepsilon_{3,1}=0.6$): $T_3=978$ K.

Nhiệt không đổi, nhưng màn nóng hơn rất nhiều nên dễ hỏng.`},
  {id: 'bx-3', t: 'bx', n: 'Hai tấm 800 K và 500 K', min: 8, s: 'Ví dụ 1, slide bức xạ, trang 42 đến 45', q: T`{{fig:ndMan}}

Hai tấm lớn song song ở 800 K ($\varepsilon=0.2$) và 500 K ($\varepsilon=0.7$). Tính nhiệt bức xạ khi a) không có màn, b) có một màn $\varepsilon=0.1$ ở cả hai mặt.`,
   a: T`$$\sigma(T_1^4-T_2^4)=5.67\cdot10^{-8}(800^4-500^4)=19680\text{ W/m}^2$$

**a)** $q=\dfrac{19680}{5+1.429-1}=3625$ W/m².

**b)** $q=\dfrac{19680}{5.429+(10+10-1)}=806$ W/m², giảm 78%.`},

  /* ===== Trao đổi nhiệt ===== */
  {id: 'td-1', t: 'td', n: 'Đun nước bằng nước địa nhiệt', min: 15, s: 'Bài tập của thầy, trao đổi nhiệt, câu 4', q: T`Thiết bị ống lồng ống ngược chiều đun nước từ 20°C lên 80°C, 1.2 kg/s, bằng nước địa nhiệt 160°C, 2 kg/s. Ống trong đường kính 1.5 cm, $U=640$. Tính chiều dài cần thiết. Lấy $c_p$ là 4180 (nước lạnh) và 4310 (nước nóng).`,
   a: T`$$\dot Q=1.2\cdot4180\cdot60=301000\text{ W}$$

$$T_{ho}=160-\frac{301000}{2\cdot4310}=125\text{ °C}$$

Ngược chiều: $\Delta T_1=160-80=80$, $\Delta T_2=125-20=105$.

$$\Delta T_{lm}=\frac{105-80}{\ln(105/80)}=92.0\text{ K}$$

$$A=\frac{301000}{640\cdot92.0}=5.11\text{ m}^2,\qquad L=\frac{A}{\pi D}=\frac{5.11}{\pi\cdot0.015}=108\text{ m}$$`},
  {id: 'td-2', t: 'td', n: 'Bình ngưng hơi nước 60°C', min: 10, s: own, q: T`Hơi nước bão hòa ngưng tụ ở 60°C ($h_{fg}=2358$ kJ/kg). Nước làm mát 5 kg/s đi từ 20°C lên 40°C, $U=2500$. Tính diện tích trao đổi nhiệt và lượng hơi ngưng mỗi giây.`,
   a: T`$$\dot Q=5\cdot4180\cdot20=418000\text{ W}$$

Hơi giữ 60°C suốt thiết bị: $\Delta T_1=60-20=40$, $\Delta T_2=60-40=20$.

$$\Delta T_{lm}=\frac{40-20}{\ln2}=28.9\text{ K},\qquad A=\frac{418000}{2500\cdot28.85}=5.80\text{ m}^2$$

$$\dot m=\frac{418}{2358}=0.177\text{ kg/s}$$`},

  /* ===== Đề kỳ 1 ===== */
  {id: 'de-11', t: 'ct', n: 'Đề kỳ 1, câu 1: chu trình cấp nhiệt hỗn hợp', min: 22, s: 'Đề cuối kỳ 1, câu 1', g: ['d1', 1], q: T`Chu trình cấp nhiệt hỗn hợp (mixed cycle) dùng 1 kg không khí: $P_1=1$ bar, $T_1=27$°C, $\varepsilon=12.7$, $\lambda=1$, $\rho=1.6$, $c_p=1.01$, $c_v=0.72$ kJ/(kg·K).

1. Vẽ chu trình trên đồ thị P–V và T–S.
2. Tính các thông số ở các điểm.
3. Tính nhiệt nhận vào và nhiệt nhả ra.
4. Tính công và hiệu suất.`,
   a: T`{{fig:ndDe11}}

**Nhận xét:** $\lambda=\dfrac{P_3}{P_2}=1$ nên điểm 3 trùng điểm 2. Chu trình trở thành **Diesel**. Hình trên đánh số lại 4 điểm. Dưới đây giữ số của chu trình hỗn hợp, từ 1 đến 5.

$$R=c_p-c_v=0.29,\qquad k=\frac{1.01}{0.72}=1.403$$

$$v_1=\frac{0.29\cdot300}{100}=0.87$$

$$ v_2=v_3=\frac{0.87}{12.7}=0.0685,\qquad v_4=1.6v_3=0.1096$$

$$T_2=300\cdot12.7^{0.403}=835\text{ K},\qquad P_2=12.7^{1.403}=35.35\text{ bar}$$

$$T_4=1.6\cdot835=1336\text{ K}$$

$$T_5=1336\left(\frac{1.6}{12.7}\right)^{0.403}=580\text{ K}$$

$$ P_5=1\cdot\frac{580}{300}=1.93\text{ bar}$$

| Điểm | P (bar) | v (m³/kg) | T (K) |
|---|---|---|---|
| 1 | 1 | $0.870$ | 300 |
| 2, 3 | $35.35$ | $0.0685$ | 835 |
| 4 | $35.35$ | $0.1096$ | 1336 |
| 5 | $1.93$ | $0.870$ | 580 |

**Nhiệt:**

$$q_1=c_v(T_3-T_2)+c_p(T_4-T_3)=0+1.01\,(1336-835)=506.0\text{ kJ/kg}$$

$$q_2=c_v(T_5-T_1)=0.72\,(580-300)=201.6\text{ kJ/kg}$$

**Công và hiệu suất:**

$$w=506.0-201.6=304.4\text{ kJ/kg},\qquad\eta=\frac{304.4}{506.0}=60.2\%$$

Thử lại bằng công thức: $\eta=1-\dfrac{1}{12.7^{0.403}}\cdot\dfrac{1.6^{1.403}-1}{1.403\cdot0.6}=60.2\%$. Khớp.`},
  {id: 'de-12', t: 'ml', n: 'Đề kỳ 1, câu 2: máy lạnh R-22', min: 20, s: 'Đề cuối kỳ 1, câu 2', g: ['d1', 1], q: T`Máy lạnh nén hơi dùng R-22, lưu lượng 3 kg/s, ngưng tụ ở 40°C, bay hơi ở −10°C. Tính enthalpy ở các điểm, năng suất bình ngưng, năng suất lạnh, công nén và COP.`,
   a: T`{{fig:ndDe12}}

Bảng R-22 (Arkema, xem bài học):

- Điểm 1, hơi bão hòa ở −10°C: $h_1=401.20$, $s_1=1.7658$, $P=354.8$ kPa.
- Điểm 3, lỏng bão hòa ở 40°C: $h_3=249.65$, $P=1533.6$ kPa. Tiết lưu nên $h_4=h_3$.
- Điểm 2: áp suất 1533.6 kPa, $s_2=s_1=1.7658$. Hơi bão hòa ở áp suất này có $h_g=416.25$, $s_g=1.6985$, vậy điểm 2 là hơi quá nhiệt.

Có bảng quá nhiệt hoặc đồ thị p–h thì tra thẳng. Không có thì ước lượng với $T_m\approx324$ K:

$$h_2\approx416.25+324\,(1.7658-1.6985)=438.1\text{ kJ/kg}$$

Tính cho 1 kg:

$$w_c=438.1-401.2=36.9,\qquad q_L=401.2-249.65=151.6$$

$$ q_H=438.1-249.65=188.5\text{ kJ/kg}$$

Nhân với 3 kg/s:

- Năng suất bình ngưng: $\dot Q_H=565$ kW.
- Năng suất lạnh: $\dot Q_L=455$ kW.
- Công nén: $\dot W=111$ kW.

$$COP=\frac{151.6}{36.9}=4.1$$

Bảng của thầy có thể dùng mốc khác nên các số h khác, nhưng công suất và COP gần như không đổi.`},
  {id: 'de-13', t: 'dn', n: 'Đề kỳ 1, câu 3: ống hai lớp cách nhiệt', min: 20, s: 'Đề cuối kỳ 1, câu 3', g: ['d1b', 1], q: T`{{fig:ndDe13}}

Ống thép $d_1/d_2=100/110$ mm, $\lambda_1=50$ W/(m·K), bọc hai lớp cách nhiệt dày 50 mm mỗi lớp, $\lambda_2=0.06$, $\lambda_3=0.12$. Mặt trong ống 250°C, mặt ngoài cùng 50°C.

1. Tính nhiệt mất trên 1 m ống và nhiệt độ mặt giữa hai lớp cách nhiệt.
2. Đổi chỗ hai lớp cách nhiệt thì các kết quả đó thay đổi thế nào?`,
   a: T`Bán kính: 50, 55, 105, 155 mm.

**1)** Tính cho 1 m ống:

$$R_1=\frac{\ln(55/50)}{2\pi\cdot50}=0.0003$$

$$ R_2=\frac{\ln(105/55)}{2\pi\cdot0.06}=1.7152$$

$$ R_3=\frac{\ln(155/105)}{2\pi\cdot0.12}=0.5165$$

$$q_l=\frac{250-50}{0.0003+1.7152+0.5165}=89.6\text{ W/m}$$

Nhiệt độ giữa hai lớp, tính từ ngoài vào:

$$t_{w3}=50+89.6\cdot0.5165=96.3\text{ °C}$$

{{fig:ndDe13D}}

**2)** Đổi chỗ: lớp trong có $\lambda=0.12$, lớp ngoài $\lambda=0.06$.

$$R_2=\frac{\ln(105/55)}{2\pi\cdot0.12}=0.8576$$

$$ R_3=\frac{\ln(155/105)}{2\pi\cdot0.06}=1.0331$$

$$q_l=\frac{200}{0.0003+0.8576+1.0331}=105.8\text{ W/m}$$

$$t_{w3}=50+105.8\cdot1.0331=159.3\text{ °C}$$

**Nhận xét:** nhiệt mất tăng 18%. Vậy nên đặt lớp cách nhiệt tốt hơn (hệ số dẫn nhiệt nhỏ) ở **bên trong**. Tuy nhiên lớp đó phải chịu được nhiệt độ cao.`},
  {id: 'de-14', t: 'dl', n: 'Đề kỳ 1, câu 4: khe không khí hẹp', min: 20, s: 'Đề cuối kỳ 1, câu 4', g: ['d1b', 1], q: T`{{fig:ndKhe}}

Lớp không khí mỏng dày $\delta=20$ mm giữa hai mặt $t_{w1}=200$°C và $t_{w2}=80$°C. Tính hệ số dẫn nhiệt tương đương và mật độ dòng nhiệt. Bề dày giảm một nửa thì hệ số dẫn nhiệt tương đương thay đổi thế nào?`,
   a: T`Đề không ghi khe nằm hay đứng. App giả thiết **khe nằm ngang, mặt nóng ở dưới** và ghi rõ vào bài.

Nhiệt độ trung bình $\dfrac{200+80}{2}=140$°C $=413$ K. Bảng A-22: $k=0.03374$, $\nu=2.745\cdot10^{-5}$, $Pr=0.7041$.

$$Ra=\frac{9.81\cdot(200-80)\cdot0.02^3}{413\cdot(2.745\cdot10^{-5})^2}\cdot0.7041=2.13\cdot10^4$$

$Ra$ nằm giữa $10^4$ và $4\cdot10^5$:

$$Nu=0.195\,Ra^{1/4}=2.36$$

$$k_{eq}=2.36\cdot0.03374=0.0795\text{ W/(m}\cdot\text{K)}$$

$$q=\frac{0.0795}{0.02}\,(200-80)=477\text{ W/m}^2$$

**Bề dày còn 10 mm:** $Ra$ tỉ lệ với $\delta^3$ nên giảm 8 lần, còn 2664. Dưới $10^4$ thì dùng công thức Hollands:

$$Nu=1+1.44\left(1-\frac{1708}{2664}\right)=1.52,\qquad k_{eq}=0.0512\text{ W/(m}\cdot\text{K)}$$

Hệ số dẫn nhiệt tương đương **giảm** khoảng 36%, vì khe hẹp thì khí khó chạy vòng. Nhưng $q=\dfrac{0.0512}{0.01}\cdot120=614$ W/m² lại tăng, vì lớp khí mỏng hơn.

**Cách khác** (công thức $\varepsilon_{td}=0.18\,(Gr\,Pr)^{0.25}$ trong nhiều giáo trình tiếng Việt, không có trong slide): 20 mm cho $k_{eq}=0.0734$, $q=440$; 10 mm cho $k_{eq}=0.0436$, tức giảm $2^{0.75}=1.68$ lần. Nên hỏi thầy dùng cách nào.`},

  /* ===== Đề kỳ 2 ===== */
  {id: 'de-21', t: 'd1', n: 'Đề kỳ 2, câu 1: đun nitơ đẳng áp', min: 15, s: 'Đề cuối kỳ 2, năm học 2025–2026, câu 1', g: ['d2', 1], q: T`0.2 kg khí nitơ được đun đẳng áp ở 100 kPa từ 300 K tới 600 K. $R=0.2968$, $c_p=1.039$, $c_v=0.743$ kJ/(kg·K).

1. Tính thể tích đầu và cuối.
2. Tính công và độ thay đổi nội năng.
3. Tính nhiệt, nhận xét dấu của các kết quả.`,
   a: T`**1)**

$$V_1=\frac{mRT_1}{P}=\frac{0.2\cdot0.2968\cdot300}{100}=0.178\text{ m}^3$$

Đẳng áp nên thể tích tỉ lệ với T: $V_2=2V_1=0.356$ m³.

**2)**

$$W_{12}=P(V_2-V_1)=100\,(0.3562-0.1781)=17.8\text{ kJ}$$

$$\Delta U=mc_v(T_2-T_1)=0.2\cdot0.743\cdot300=44.6\text{ kJ}$$

**3)**

$$Q_{12}=\Delta U+W_{12}=44.6+17.8=62.4\text{ kJ}$$

Thử lại: $Q=mc_p\Delta T=0.2\cdot1.039\cdot300=62.3$ kJ. Khớp.

**Nhận xét dấu:**

- $W>0$: khí dãn ra, sinh công.
- $\Delta U>0$: nhiệt độ tăng nên nội năng tăng.
- $Q>0$: khí nhận nhiệt. Khoảng 71% nhiệt làm khí nóng lên, 29% thành công.`},
  {id: 'de-22', t: 'ml', n: 'Đề kỳ 2, câu 2: máy lạnh R-134a', min: 18, s: 'Đề cuối kỳ 2, năm học 2025–2026, câu 2', g: ['d2', 1], q: T`Máy lạnh dùng R-134a: hơi bão hòa ở 200 kPa vào máy nén, ra ở 800 kPa, 40°C. Ra khỏi bình ngưng là lỏng bão hòa ở 800 kPa, rồi tiết lưu về 200 kPa. Lưu lượng 0.05 kg/s.

1. Vẽ chu trình trên đồ thị P–h, tìm $h_1$ đến $h_4$.
2. Tính $w_c$, $q_L$, $q_H$ và COP.
3. Tính công suất nén, năng suất lạnh và nhiệt thải (kW).`,
   a: T`**1)**

{{fig:ndDe22}}

- $h_1=244.46$: hơi bão hòa ở 200 kPa (bảng A-12).
- $h_2=276.45$: hơi quá nhiệt ở 800 kPa, 40°C (bảng A-13).
- $h_3=95.47$: lỏng bão hòa ở 800 kPa (bảng A-12).
- $h_4=h_3=95.47$: qua van tiết lưu enthalpy không đổi.

**2)**

$$w_c=276.45-244.46=32.0\text{ kJ/kg}$$

$$q_L=244.46-95.47=149.0,\qquad q_H=276.45-95.47=181.0\text{ kJ/kg}$$

$$COP=\frac{149.0}{32.0}=4.66$$

Thử lại: $149.0+32.0=181.0$. Khớp.

**3)** Nhân với 0.05 kg/s:

$$\dot W=1.60\text{ kW},\qquad\dot Q_L=7.45\text{ kW},\qquad\dot Q_H=9.05\text{ kW}$$

Dùng bảng Borgnakke thì h là 392.15, 424.86 và khoảng 243.6, các kết quả sau gần như giống.`},
  {id: 'de-23', t: 'ct', n: 'Đề kỳ 2, câu 3: chu trình Otto', min: 20, s: 'Đề cuối kỳ 2, năm học 2025–2026, câu 3', g: ['d2', 1], q: T`Chu trình Otto: $P_1=100$ kPa, $T_1=300$ K, tỉ số nén $r=11$, nhiệt cấp 750 kJ/kg, $c_v=0.718$, $R=0.287$, $k=1.4$.

1. Tính $T_2$, $T_3$, $T_4$, $p_2$, $p_3$.
2. Tính nhiệt thải, công và hiệu suất.
3. Tính áp suất trung bình (MEP). Tỉ số nén ảnh hưởng thế nào tới hiệu suất?`,
   a: T`{{fig:ndDe23}}

**1)**

$$T_2=300\cdot11^{0.4}=782.9\text{ K},\qquad p_2=100\cdot11^{1.4}=2870\text{ kPa}$$

$$T_3=T_2+\frac{q_1}{c_v}=782.9+\frac{750}{0.718}=1827.4\text{ K}$$

$$p_3=p_2\frac{T_3}{T_2}=2870\cdot\frac{1827.4}{782.9}=6700\text{ kPa}$$

$$T_4=\frac{T_3}{r^{k-1}}=\frac{1827.4}{11^{0.4}}=700.3\text{ K}$$

**2)**

$$q_2=c_v(T_4-T_1)=0.718\cdot400.3=287.4\text{ kJ/kg}$$

$$w=750-287.4=462.6\text{ kJ/kg},\qquad\eta=\frac{462.6}{750}=61.7\%$$

Thử lại: $\eta=1-\dfrac1{11^{0.4}}=61.7\%$. Khớp.

**3)**

$$v_1=\frac{0.287\cdot300}{100}=0.861\text{ m}^3\text{/kg}$$

$$MEP=\frac{w}{v_1(1-1/r)}=\frac{462.6}{0.861\,(1-1/11)}=591\text{ kPa}$$

Tăng $r$ thì hiệu suất tăng theo $\eta=1-\dfrac1{r^{k-1}}$, nhưng càng về sau tăng càng chậm. $r$ quá lớn làm $T_2$ cao, hỗn hợp xăng tự cháy sớm (kích nổ), nên động cơ xăng thực tế chỉ dùng $r$ khoảng 8 đến 12.`},
  {id: 'de-24', t: 'dn', n: 'Đề kỳ 2, câu 4: tường gạch có cách nhiệt', min: 22, s: 'Đề cuối kỳ 2, năm học 2025–2026, câu 4', g: ['d2', 1], q: T`{{fig:ndDe24}}

Tường 10 m² gồm gạch 0.12 m ($k=0.72$) ở ngoài và lớp cách nhiệt 0.04 m ($k=0.04$) ở trong. Trong nhà 25°C, $h_i=10$. Ngoài trời 35°C, $h_o=25$ W/(m²·K).

1. Vẽ mạch nhiệt trở, tính tổng nhiệt trở.
2. Tính nhiệt truyền qua tường và nhiệt độ các mặt.
3. Muốn nhiệt giảm một nửa thì lớp cách nhiệt phải dày bao nhiêu? Tính lại nhiệt độ các mặt.`,
   a: T`**1)** Từ ngoài vào trong:

$$R_o=\frac{1}{25\cdot10}=0.004,\qquad R_g=\frac{0.12}{0.72\cdot10}=0.01667$$

$$R_{cn}=\frac{0.04}{0.04\cdot10}=0.1,\qquad R_i=\frac{1}{10\cdot10}=0.01$$

$$R_t=0.004+0.01667+0.1+0.01=0.1307\text{ K/W}$$

**2)** Nhiệt đi từ ngoài vào trong:

$$\dot Q=\frac{35-25}{0.1307}=76.5\text{ W}$$

- Mặt ngoài: $35-76.5\cdot0.004=34.7$°C.
- Giữa gạch và cách nhiệt: $34.69-76.5\cdot0.01667=33.4$°C.
- Mặt trong: $33.42-76.5\cdot0.1=25.8$°C.

{{fig:ndDe24D}}

**3)** Nhiệt giảm một nửa thì tổng nhiệt trở phải gấp đôi: $R_t'=0.2613$.

$$R_{cn}'=0.2613-(0.004+0.01667+0.01)=0.2307$$

$$L'=R_{cn}'\,k\,A=0.2307\cdot0.04\cdot10=0.092\text{ m}$$

Lớp cách nhiệt phải dày khoảng 9.2 cm, hơn gấp đôi lúc đầu, vì các nhiệt trở khác không đổi.

$\dot Q'=38.3$ W. Nhiệt độ mới: mặt ngoài 34.8°C, giữa hai lớp 34.2°C, mặt trong 25.4°C.`},

  /* ===== Đề luyện 1 ===== */
  {id: 'l-11', t: 'ct', n: 'Đề luyện 1, câu 1: chu trình hỗn hợp', min: 22, s: own, q: T`Chu trình cấp nhiệt hỗn hợp: $P_1=100$ kPa, $T_1=300$ K, $\varepsilon=14$, $\lambda=1.5$, $\rho=1.4$, $c_p=1.005$, $c_v=0.718$, $k=1.4$. Vẽ chu trình, tính các điểm, nhiệt, công và hiệu suất.`,
   a: T`{{fig:ndDual}}

$$T_2=300\cdot14^{0.4}=862.1\text{ K},\qquad P_2=100\cdot14^{1.4}=4023\text{ kPa}$$

$$T_3=1.5\cdot862.1=1293.2\text{ K},\qquad P_3=P_4=1.5\cdot4023=6035\text{ kPa}$$

$$T_4=1.4\cdot1293.2=1810.5\text{ K}$$

$$T_5=1810.5\left(\frac{1.4}{14}\right)^{0.4}=720.8\text{ K}$$

$$ P_5=100\cdot\frac{720.8}{300}=240\text{ kPa}$$

$$q_1=0.718\,(1293.2-862.1)+1.005\,(1810.5-1293.2)$$

$$q_1=309.5+519.9=829.4\text{ kJ/kg}$$

$$q_2=0.718\,(720.8-300)=302.1\text{ kJ/kg}$$

$$w=829.4-302.1=527.3\text{ kJ/kg},\qquad\eta=\frac{527.3}{829.4}=63.6\%$$`},
  {id: 'l-12', t: 'ml', n: 'Đề luyện 1, câu 2: máy lạnh R-134a', min: 20, s: own, q: T`Máy lạnh lý tưởng dùng R-134a, áp suất bay hơi 160 kPa, áp suất ngưng tụ 900 kPa, lưu lượng 0.08 kg/s. Tính enthalpy ở các điểm, công suất nén, năng suất lạnh, năng suất bình ngưng và COP.`,
   a: T`{{fig:ndPh}}

Bảng A-12: $h_1=241.11$, $s_1=0.9419$ (160 kPa), $h_3=h_4=101.61$ (900 kPa).

Bảng A-13 ở 900 kPa, $s_2=0.9419$ nằm giữa 40°C ($s=0.9327$, $h=274.17$) và 50°C ($s=0.9660$, $h=284.77$):

$$h_2=274.17+10.6\cdot\frac{0.9419-0.9327}{0.9660-0.9327}=277.1\text{ kJ/kg}$$

$$w_c=277.1-241.1=36.0,\qquad q_L=241.1-101.6=139.5$$

$$ q_H=175.5\text{ kJ/kg}$$

$$COP=\frac{139.5}{36.0}=3.88$$

Nhân 0.08 kg/s: công suất nén 2.88 kW, năng suất lạnh 11.2 kW, bình ngưng 14.0 kW.`},
  {id: 'l-13', t: 'dn', n: 'Đề luyện 1, câu 3: ống có hai lớp cách nhiệt', min: 20, s: own, q: T`{{fig:ndL13}}

Ống thép $d_1/d_2=80/90$ mm, $\lambda_1=45$, bọc lớp 40 mm ($\lambda_2=0.05$) rồi lớp 30 mm ($\lambda_3=0.10$). Mặt trong 220°C, mặt ngoài cùng 40°C. Tính nhiệt mất trên 1 m ống, nhiệt độ giữa hai lớp. Đổi vật liệu hai lớp cho nhau (giữ bề dày) thì sao?`,
   a: T`Bán kính: 40, 45, 85, 115 mm.

$$R_1=\frac{\ln(45/40)}{2\pi\cdot45}=0.0004$$

$$ R_2=\frac{\ln(85/45)}{2\pi\cdot0.05}=2.0245$$

$$ R_3=\frac{\ln(115/85)}{2\pi\cdot0.1}=0.4811$$

$$q_l=\frac{220-40}{2.506}=71.8\text{ W/m}$$

$$ t_{w3}=40+71.8\cdot0.4811=74.6\text{ °C}$$

Đổi vật liệu:

$$R_2=1.0122,\qquad R_3=0.9622,\qquad q_l=\frac{180}{1.9748}=91.1\text{ W/m}$$

$$t_{w3}=40+91.1\cdot0.9622=127.7\text{ °C}$$

Nhiệt mất tăng 27%, nên lớp cách nhiệt tốt phải đặt bên trong.`},
  {id: 'l-14', t: 'dl', n: 'Đề luyện 1, câu 4: khe không khí', min: 18, s: own, q: T`{{fig:ndKhe}}

Khe không khí nằm ngang dày 30 mm, mặt dưới 60°C, mặt trên 20°C. Ở 40°C: $k=0.02662$, $\nu=1.702\cdot10^{-5}$, $Pr=0.7255$. Tính hệ số dẫn nhiệt tương đương, mật độ dòng nhiệt. Khe còn 15 mm thì sao?`,
   a: T`$$Ra=\frac{9.81\cdot40\cdot0.03^3}{313\cdot(1.702\cdot10^{-5})^2}\cdot0.7255=8.48\cdot10^4$$

$$Nu=0.195\,Ra^{1/4}=3.33,\qquad k_{eq}=3.33\cdot0.02662=0.0886$$

$$q=\frac{0.0886}{0.03}\cdot40=118\text{ W/m}^2$$

**Khe 15 mm:** $Ra$ giảm 8 lần, còn $1.06\cdot10^4$, vẫn trên $10^4$ nên dùng cùng công thức:

$$Nu=1.98,\qquad k_{eq}=0.0527,\qquad q=\frac{0.0527}{0.015}\cdot40=140\text{ W/m}^2$$

Cùng công thức thì $k_{eq}$ tỉ lệ với $L^{3/4}$, nên giảm $2^{0.75}=1.68$ lần.`},

  /* ===== Đề luyện 2 ===== */
  {id: 'l-21', t: 'd1', n: 'Đề luyện 2, câu 1: đun rồi làm lạnh không khí', min: 15, s: own, q: T`0.3 kg không khí ở 500 kPa, 400 K được đun đẳng áp tới khi thể tích gấp đôi, sau đó làm lạnh đẳng tích về 400 K. $R=0.287$, $c_v=0.718$, $c_p=1.005$. Tính thể tích các điểm, công, ΔU và nhiệt của từng quá trình, áp suất cuối. Nhận xét dấu.`,
   a: T`$$V_1=\frac{0.3\cdot0.287\cdot400}{500}=0.0689,\qquad V_2=V_3=0.1378\text{ m}^3$$

Đẳng áp, thể tích gấp đôi nên $T_2=800$ K.

**Quá trình 1–2:**

$$W_{12}=500\cdot0.0689=34.4\text{ kJ},\qquad\Delta U_{12}=0.3\cdot0.718\cdot400=86.2\text{ kJ}$$

$$Q_{12}=86.2+34.4=120.6\text{ kJ}$$

**Quá trình 2–3:** đẳng tích nên $W_{23}=0$.

$$Q_{23}=\Delta U_{23}=0.3\cdot0.718\,(400-800)=-86.2\text{ kJ}$$

$$P_3=500\cdot\frac{400}{800}=250\text{ kPa}$$

$Q_{12}>0$ là nhận nhiệt, $Q_{23}<0$ là tỏa nhiệt. Cả quá trình $\Delta U=0$ vì nhiệt độ cuối bằng nhiệt độ đầu, nên tổng nhiệt $34.4$ kJ bằng đúng tổng công.`},
  {id: 'l-22', t: 'ml', n: 'Đề luyện 2, câu 2: bơm nhiệt R-134a', min: 18, s: own, q: T`Bơm nhiệt lý tưởng dùng R-134a làm việc giữa 280 kPa và 1000 kPa, lưu lượng 0.06 kg/s. Vẽ chu trình trên đồ thị P–h, tìm $h_1$ đến $h_4$. Tính công, nhiệt sưởi, COP của bơm nhiệt và công suất từng thiết bị.`,
   a: T`{{fig:ndPh}}

Bảng A-12: $h_1=249.72$, $s_1=0.93210$, $h_3=h_4=107.32$.

Bảng A-13 ở 1000 kPa, giữa 40°C ($s=0.9179$, $h=271.71$) và 50°C ($s=0.9525$, $h=282.74$): $h_2=276.24$.

$$w_c=26.5,\qquad q_L=142.4,\qquad q_H=276.24-107.32=168.9\text{ kJ/kg}$$

$$COP_{HP}=\frac{q_H}{w_c}=\frac{168.9}{26.52}=6.37$$

Nếu tính như máy lạnh thì $COP_R=5.37$, đúng là nhỏ hơn 1 đơn vị.

Công suất: máy nén 1.59 kW, bình bay hơi 8.54 kW, sưởi 10.1 kW.`},
  {id: 'l-23', t: 'ct', n: 'Đề luyện 2, câu 3: chu trình Diesel', min: 20, s: own, q: T`Chu trình Diesel: $P_1=100$ kPa, $T_1=300$ K, $r=18$, nhiệt cấp 958.1 kJ/kg, $c_p=1.005$, $c_v=0.718$, $R=0.287$, $k=1.4$. Tính nhiệt độ và áp suất các điểm, tỉ số cắt nhiên liệu, công, hiệu suất và MEP.`,
   a: T`{{fig:ndDiesel}}

$$T_2=300\cdot18^{0.4}=953.3\text{ K},\qquad P_2=P_3=100\cdot18^{1.4}=5720\text{ kPa}$$

Diesel nhận nhiệt **đẳng áp** nên dùng $c_p$:

$$T_3=953.3+\frac{958.1}{1.005}=1906.6\text{ K},\qquad r_c=\frac{T_3}{T_2}=2$$

$$T_4=1906.6\left(\frac{2}{18}\right)^{0.4}=791.7\text{ K},\qquad P_4=100\cdot\frac{791.7}{300}=264\text{ kPa}$$

$$q_2=0.718\,(791.7-300)=353.0,\qquad w=605.0\text{ kJ/kg},\qquad\eta=63.2\%$$

$$MEP=\frac{605.0}{0.861\,(1-1/18)}=744\text{ kPa}$$`},
  {id: 'l-24', t: 'dn', n: 'Đề luyện 2, câu 4: tường nhà mùa đông', min: 22, s: own, q: T`{{fig:ndL24}}

Tường 12 m² gồm gạch 0.2 m ($k=0.8$) ở trong và lớp cách nhiệt 0.05 m ($k=0.04$) ở ngoài. Trong nhà 22°C, $h_i=10$. Ngoài trời −3°C, $h_o=25$. a) Tính tổng nhiệt trở. b) Tính nhiệt mất và nhiệt độ các mặt. c) Muốn nhiệt mất còn 40% thì lớp cách nhiệt dày bao nhiêu? Tính lại nhiệt độ các mặt.`,
   a: T`**a)** Từ trong ra ngoài:

$$R_t=\frac{1}{10\cdot12}+\frac{0.2}{0.8\cdot12}+\frac{0.05}{0.04\cdot12}+\frac{1}{25\cdot12}$$

$$R_t=0.00833+0.02083+0.10417+0.00333=0.1367\text{ K/W}$$

**b)** $\dot Q=\dfrac{22-(-3)}{0.1367}=182.9$ W.

Nhiệt độ: mặt trong 20.5°C, giữa hai lớp 16.7°C, mặt ngoài −2.4°C.

{{fig:ndL24D}}

**c)** $\dot Q'=0.4\cdot182.9=73.2$ W nên $R_t'=\dfrac{0.1367}{0.4}=0.3417$.

$$R_{cn}'=0.3417-(0.1367-0.1042)=0.3092$$

$$L'=0.3092\cdot0.04\cdot12=0.148\text{ m}$$

Nhiệt độ mới: mặt trong 21.4°C, giữa hai lớp 19.9°C, mặt ngoài −2.8°C.`},
  ].map(x => ({ ...x, a: x.a + end })));

  /* Đề: f là mã tệp ảnh đề gốc trong files, own: 1 là đề app tự soạn. */
  STUDY.papers('BDNDH', [
    { id: 'k2', name: 'Đề kỳ 2, năm học 2025–2026', min: 90, f: 'd2', about: 'Đề thật, mỗi câu 2,5 điểm. Được dùng tài liệu.', qs: [['de-21', 2.5], ['de-22', 2.5], ['de-23', 2.5], ['de-24', 2.5]] },
    { id: 'k1', name: 'Đề kỳ 1', min: 90, f: 'd1', about: 'Đề thật, mỗi câu 2,5 điểm. Được dùng tài liệu giấy.', qs: [['de-11', 2.5], ['de-12', 2.5], ['de-13', 2.5], ['de-14', 2.5]] },
    { id: 'l1', name: 'Đề luyện số 1', min: 90, own: 1, about: 'App tự soạn theo mẫu đề kỳ 1.', qs: [['l-11', 2.5], ['l-12', 2.5], ['l-13', 2.5], ['l-14', 2.5]] },
    { id: 'l2', name: 'Đề luyện số 2', min: 90, own: 1, about: 'App tự soạn theo mẫu đề kỳ 2.', qs: [['l-21', 2.5], ['l-22', 2.5], ['l-23', 2.5], ['l-24', 2.5]] },
    { id: 'l3', name: 'Đề luyện số 3', min: 90, own: 1, about: 'Ghép từ bài tập của thầy, đủ bốn dạng hay ra.', qs: [['d1-4', 2.5], ['ml-1', 2.5], ['ct-2', 2.5], ['dn-4', 2.5]] },
  ]);
}
