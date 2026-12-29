/* Điện tử cho Công nghệ thông tin (Minh Nê): 12 bài học của tab Lộ trình và thẻ của tab Cần nhớ, giao diện ở js/lesson.js. Soạn từ giáo trình v1.2, r là trang xem lại.
   Hình dt_... ở mn-it3420-hinh.js. Chỗ giáo trình in nhầm thì bài học dùng bản đúng và ghi rõ trang. Dấu ′ là phủ định, giống phần câu hỏi. */
{
  const r = (s, ...v) => String.raw(s, ...v).replace(/´/g, '`');

  STUDY.lessons('MN3420', {
    rlc: { hook: 'Ba linh kiện này không tự sinh ra năng lượng, nhưng mạch nào cũng có. Hiểu chúng làm gì lúc vừa bật nguồn và lúc đã ổn định là đủ giải phần lớn bài tập.', p: [
      { h: 'Điện trở và cách đọc trị số', f: 'dt_vach', r: [['E', 13, 15]], m: r`**Điện trở** cản dòng điện và biến điện thành nhiệt. Đơn vị ôm (Ω).

**Loại 4 vạch**: hai vạch đầu là hai chữ số, vạch ba là số mũ của 10, vạch bốn là sai số. Kéo hình để tự đọc.

**Loại dán**: chữ R, K, M đứng ở chỗ dấu phẩy. 4K7 là 4,7 kΩ.

Dùng để: hạn dòng, chia áp, phân cực transistor. Nhớ chọn đủ **công suất**, nếu không sẽ cháy.` },
      { h: 'Tụ điện: nạp rồi thì chặn một chiều', f: 'dt_rc', r: [['E', 15, 19]], m: r`**Tụ điện** gồm hai bản dẫn, ở giữa là chất cách điện. Tích năng lượng trong điện trường. Đơn vị fara (F).

**Đọc số**: 104 nghĩa là $10\times10^4$ pF = 100 nF. Hai số đầu là giá trị, số thứ ba là số chữ số 0, tính theo pF.

| Lúc | Tụ giống như | Dòng |
|---|---|---|
| Vừa đóng mạch | dây dẫn | lớn nhất, $E/R$ |
| Đã nạp đầy | hở mạch | 0 |

Công thức để làm bài tập (tụ lúc đầu rỗng), với $\tau=RC$:

$$v_C=E\left(1-e^{-t/\tau}\right),\qquad i_C=\frac ER\,e^{-t/\tau}$$

Sau $5\tau$ coi như xong. **Điện áp trên tụ không nhảy đột ngột.**` },
      { h: 'Cuộn cảm: ngược lại với tụ', f: 'dt_rl', r: [['E', 20, 24]], m: r`**Cuộn cảm** là dây quấn nhiều vòng, tích năng lượng trong từ trường. Đơn vị henry (H).

| Lúc | Cuộn cảm giống như | Dòng |
|---|---|---|
| Vừa đóng mạch | hở mạch | 0 |
| Đã ổn định | dây dẫn | $E/R$ |

$$i_L=\frac ER\left(1-e^{-t/\tau}\right),\qquad \tau=\frac LR$$

**Dòng qua cuộn cảm không nhảy đột ngột.** Ngắt mạch bất ngờ thì điện áp vọt lên rất cao, có thể đánh lửa. Vì vậy cần đường cho dòng đi tiếp: thêm điện trở, hoặc diode dập xung. Kéo hình sang "Mở" để thấy điện áp −20 V.` },
      { h: 'Một chiều, xoay chiều: nhớ bằng một bảng', r: [['E', 19, 19], ['E', 24, 24], ['E', 77, 77]], m: r`| | Một chiều (đã ổn định) | Xoay chiều tần số cao |
|---|---|---|
| **Tụ** | hở mạch | gần như dây dẫn |
| **Cuộn cảm** | dây dẫn | gần như hở mạch |

Bảng này dùng lại ở mọi chương sau: khi phân tích một chiều thì xóa tụ đi, khi phân tích xoay chiều thì thay tụ bằng dây.` },
      { h: 'Mạch Thevenin', f: 'dt_the', r: [['E', 72, 73], ['E', 27, 27]], m: r`Một mạch nhiều nguồn, nhiều điện trở, nhìn từ hai điểm A và B, luôn thay được bằng **một nguồn nối tiếp một điện trở**.

1. Tháo tải khỏi A, B.
2. $V_{TH}$ là điện áp giữa A và B khi để hở.
3. $R_{TH}$ là điện trở nhìn từ A, B sau khi **ngắn mạch nguồn áp**, hở mạch nguồn dòng.

Giáo trình trình bày ở chương transistor, nhưng bài tập 1.2 đã cần dùng.` },
    ] },
    dio: { hook: 'Diode giống cửa một chiều: đẩy đúng chiều thì mở, đẩy ngược thì đóng. Cái khó là nó không theo định luật Ôm, nên phải có cách tính riêng.', p: [
      { h: 'Bán dẫn loại p và loại n', r: [['E', 30, 32]], m: r`Silic nguyên chất dẫn điện kém. Người ta pha thêm tạp chất:

| Loại | Pha | Hạt dẫn đa số |
|---|---|---|
| **p** | Boron, 3 electron ngoài cùng | lỗ trống |
| **n** | Phốt-pho, 5 electron ngoài cùng | electron tự do |

Chú thích Hình 2.2 (trang 31) ghi ngược hai loại. Phần chữ bên dưới hình ghi đúng: Boron tạo loại p **thiếu** electron, Phốt-pho tạo loại n **thừa** electron.` },
      { h: 'Tiếp giáp pn: thuận thì dẫn, ngược thì không', f: 'dt_pn', r: [['E', 32, 34]], m: r`Ghép p với n thì ở chỗ ghép có một **vùng nghèo** không còn hạt dẫn.

- **Phân cực thuận**: p dương hơn n. Vùng nghèo hẹp lại, dẫn điện.
- **Phân cực ngược**: n dương hơn p. Vùng nghèo rộng ra, không dẫn.

**Diode** chính là một tiếp giáp pn. Đầu p là **Anode (A)**, đầu n là **Cathode (K)**. Trong ký hiệu, mũi tên chỉ chiều dòng từ A sang K.` },
      { h: 'Đặc tính V-A', f: 'dt_va', r: [['E', 34, 36]], m: r`$$i_D=I_S\left(e^{v_D/(nV_T)}-1\right)$$

$I_S$ là dòng rò rất nhỏ, $V_T=0{,}026$ V ở nhiệt độ phòng, $n$ từ 1 đến 2.

- Dưới ngưỡng $V_\gamma$: dòng gần như bằng 0. Silic khoảng 0,7 V, germani khoảng 0,3 V.
- Vượt ngưỡng: dòng tăng rất nhanh, điện áp gần như đứng yên.
- Ngược quá mức $V_{BR}$: **đánh thủng**.

Trang 35 viết mũ là $v_D/(nkT)$, thiếu điện tích electron. Trang 39 viết đúng dạng $v_D/(nV_T)$.` },
      { h: 'Tìm điểm làm việc bằng cách thử dần', f: 'dt_lap', r: [['E', 38, 41]], m: r`Mạch gồm nguồn, điện trở và diode nối tiếp:

$$V_I=I_SR\left(e^{V_D/V_T}-1\right)+V_D$$

$V_D$ nằm cả trong mũ lẫn ngoài mũ nên không giải thẳng được. Hai cách:

- **Lặp**: chọn $V_D$, tính vế phải, so với $V_I$, chỉnh lại.
- **Đồ thị**: vẽ đường tải $I_D=(V_I-V_D)/R$ và đặc tính diode, giao điểm là **Q**.

**Ví dụ 2.1 giáo trình** ra $V_D=0{,}619$ V, $I_D=2{,}19$ mA. Hình 2.13 (trang 41) ghi 0,22 mA là in nhầm, đúng là khoảng 2,2 mA.` },
      { h: 'Mô hình tuyến tính: cách dùng khi đi thi', r: [['E', 36, 36], ['E', 41, 42]], m: r`Thay đường cong bằng hai đoạn thẳng:

| Trạng thái | Diode thay bằng |
|---|---|
| **Khóa** ($V_D<V_\gamma$) | hở mạch, $I_D=0$ |
| **Dẫn** | nguồn $V_\gamma$ nối tiếp $r_f$ (thường lấy $r_f=0$) |

Diode lý tưởng là trường hợp $V_\gamma=0$.

**Ví dụ tự soạn**: nguồn 5 V, điện trở 2 kΩ, $V_\gamma=0{,}7$ V. Diode dẫn, $I_D=(5-0{,}7)/2=2{,}15$ mA. So với 2,19 mA tính kỹ ở trên thì lệch chưa tới 2%.` },
      { h: 'Có thêm tín hiệu xoay chiều nhỏ', f: 'dt_xc', r: [['E', 42, 45]], m: r`Bốn bước, sau này transistor cũng y như vậy:

1. **Một chiều**: cho nguồn xoay chiều bằng 0, tìm $I_{DQ}$.
2. **Thay mô hình**: nguồn một chiều thành dây dẫn, diode thành điện trở $r_d=\dfrac{V_T}{I_{DQ}}$.
3. **Xoay chiều**: giải mạch chỉ có tín hiệu nhỏ.
4. **Cộng** hai kết quả.

Chỉ đúng khi tín hiệu **nhỏ hơn nhiều** so với nguồn một chiều.

Ví dụ 2.3 trang 45 ghi $r_d=31{,}8$ Ω. Tính lại $0{,}026/0{,}88$ mA $=29{,}5$ Ω. Kết quả cuối không đổi vì $r_d$ quá nhỏ so với 5 kΩ.` },
    ] },
    mdi: { hook: 'Cái sạc điện thoại biến điện xoay chiều thành một chiều. Bên trong là vài con diode và một cái tụ. Bài này xem từng mạch nhỏ đó làm gì với hình sin.', p: [
      { h: 'Năm mạch, nhìn dạng sóng là nhớ', f: 'dt_cl', r: [['E', 45, 48]], m: r`Kéo hình để xem từng mạch.

| Mạch | Làm gì | Mức ra |
|---|---|---|
| Nửa chu kỳ | giữ nửa dương | $V_{đỉnh}-V_\gamma$ |
| Cầu 4 diode | lật nửa âm lên | $V_{đỉnh}-2V_\gamma$ |
| Tụ lọc | lấp chỗ trũng | gần phẳng |
| Hạn chế | cắt phần vượt ngưỡng | tối đa $V_B+V_\gamma$ |
| Dịch | đẩy cả sóng lên hoặc xuống | $v_O=v_I-v_C$ |` },
      { h: 'Chỉnh lưu: đếm số diode trên đường đi', r: [['E', 46, 46]], m: r`Mẹo tính đỉnh: lần theo dòng điện từ nguồn qua tải rồi về nguồn, **gặp mấy diode thì trừ mấy lần $V_\gamma$**.

- Nửa chu kỳ: 1 diode.
- Cả chu kỳ dùng 2 diode, biến áp có điểm giữa: 1 diode.
- Cầu 4 diode: 2 diode.

**Ví dụ tự soạn**: đỉnh 12 V, $V_\gamma=0{,}7$ V. Nửa chu kỳ ra 11,3 V. Cầu ra 10,6 V.` },
      { h: 'Mạch nhiều diode: đoán rồi kiểm', f: 'dt_3d', r: [['E', 48, 51]], m: r`Không nhìn ra ngay diode nào dẫn thì làm theo bốn bước:

1. **Giả thiết** mỗi diode dẫn hoặc khóa.
2. **Thay**: dẫn thành nguồn $V_\gamma$, khóa thành hở mạch. Giải mạch.
3. **Kiểm**:

| Đã đoán | Đúng nếu |
|---|---|
| Dẫn | $I_D\ge0$ |
| Khóa | $V_D\le V_\gamma$ |

4. Sai chỗ nào **đổi** chỗ đó, giải lại.

Hình chạy hết ví dụ 2.4 của giáo trình.` },
      { h: 'Vài mẹo đoán nhanh', r: [['E', 48, 51]], m: r`Phần này tự soạn, rút ra từ cách giải ở trên.

- Nhiều diode chung **Cathode**: con có Anode **cao nhất** thường dẫn, các con kia khóa.
- Nhiều diode chung **Anode**: con có Cathode **thấp nhất** thường dẫn.
- Có dòng âm thì khóa đúng diode đó, đừng đổi hết cả loạt.
- Luôn viết bước kiểm tra vào bài làm. Thiếu bước này thì chưa chứng minh được đáp số.

**Ví dụ tự soạn**: $V_1=5$ V và $V_2=2$ V, mỗi đầu qua một diode ($V_\gamma=0{,}7$ V) tới đầu ra chung có điện trở xuống đất. $D_1$ dẫn, $V_O=4{,}3$ V. Trên $D_2$ là $2-4{,}3=-2{,}3$ V nên $D_2$ khóa. Đúng.` },
    ] },
    bjt: { hook: 'Transistor là cái van: một dòng rất nhỏ ở chân B điều khiển dòng lớn từ C xuống E. Mở nửa chừng thì khuếch đại, đóng mở hẳn thì thành công tắc, cũng là viên gạch của máy tính.', p: [
      { h: 'Cấu tạo và bốn chế độ', f: 'dt_vung', r: [['E', 57, 62]], m: r`Ba lớp bán dẫn, ba chân: **B** (nền), **C** (thu), **E** (phát). Có hai loại npn và pnp. Mũi tên trong ký hiệu nằm ở chân E, chỉ chiều dòng điện.

Hai tiếp giáp B-E và B-C, mỗi cái thuận hoặc ngược, nên có bốn chế độ. Hai chế độ **khóa** và **bão hòa** dùng làm công tắc, **tích cực thuận** dùng để khuếch đại.

Trang 58 viết dòng của npn đi từ E sang C. Đó là chiều **electron** chạy. Dòng điện theo quy ước đi ngược lại: từ C xuống E.` },
      { h: 'Ba dòng điện', r: [['E', 60, 61]], m: r`Ở chế độ tích cực thuận:

$$I_C=\beta I_B,\qquad I_E=I_B+I_C=(\beta+1)I_B,\qquad I_C=\alpha I_E$$

Suy ra $\alpha=\dfrac{\beta}{\beta+1}$, luôn hơi nhỏ hơn 1.

$I_E=I_B+I_C$ thì **lúc nào cũng đúng**. Còn $I_C=\beta I_B$ **chỉ đúng ở tích cực thuận**.` },
      { h: 'Giải mạch E chung', f: 'dt_ce', r: [['E', 63, 64]], m: r`Đi theo hai vòng:

1. **Vòng B-E**: $I_B=\dfrac{V_{BB}-V_{BE(on)}}{R_B}$
2. $I_C=\beta I_B$
3. **Vòng C-E**: $V_{CE}=V_{CC}-I_CR_C$
4. Công suất: $P_T=I_BV_{BE}+I_CV_{CE}$

**Ví dụ 3.1 giáo trình**: $I_B=15$ µA, $I_C=3$ mA, $V_{CE}=4$ V, $P_T\approx12$ mW. Kéo hình tăng $V_{BB}$ hoặc $R_C$ để thấy Q trượt lên cho tới khi bão hòa.` },
      { h: 'Đoán chế độ rồi kiểm', f: 'dt_bh', r: [['E', 66, 68]], m: r`Giống hệt cách làm với diode:

1. Đoán **tích cực thuận**, tính $I_B,I_C,V_{CE}$.
2. $I_B<0$ thì là **khóa**.
3. $V_{CE}<V_{CE(sat)}$ thì là **bão hòa**. Đặt lại $V_{CE}=0{,}2$ V rồi tính $I_C=\dfrac{V_{CC}-0{,}2}{R_C}$.
4. Kiểm bão hòa: $\dfrac{I_C}{I_B}<\beta$.

Ví dụ 3.3 trang 67, 68 in $I_B$ là 33,5 µA rồi 3,32 µA. Đúng là **33,2 µA** ở mọi chỗ, đáp số còn lại không đổi.` },
      { h: 'Transistor pnp', r: [['E', 64, 66]], m: r`Mọi thứ lật ngược: E nối lên nguồn dương, dòng đi từ E xuống C. Công thức giữ nguyên nhưng đổi thứ tự chỉ số: $V_{EB}$, $V_{EC}$.

**Ví dụ 3.2 giáo trình**: $V^+=5$ V, $V_{BB}=1{,}5$ V, $R_B=580$ kΩ, $V_{EB(on)}=0{,}6$ V, $\beta=100$. Cần $V_{EC}=2{,}5$ V.

- $I_B=\dfrac{5-0{,}6-1{,}5}{580}=5$ µA, $I_C=0{,}5$ mA.
- $R_C=\dfrac{5-2{,}5}{0{,}5}=5$ kΩ.

Trang 66 in mẫu số là 5, đúng phải là 0,5 (mA). Kết quả 5 kΩ thì đúng.` },
      { h: 'Phân cực: giữ Q đứng yên', f: 'dt_beta', r: [['E', 68, 75]], m: r`Transistor cùng loại vẫn có $\beta$ rất khác nhau. Mạch tốt là mạch mà đổi $\beta$ thì Q ít chạy.

**Một điện trở $R_B$**: $I_B$ cố định nên $I_C$ tăng đúng theo $\beta$. Không ổn định, $R_B$ lại rất lớn (cỡ MΩ).

**Chia áp $R_1,R_2$ và có $R_E$**: đổi sang Thevenin rồi tính

$$V_{TH}=\frac{R_2}{R_1+R_2}V_{CC},\quad R_{TH}=\frac{R_1R_2}{R_1+R_2},\quad I_B=\frac{V_{TH}-V_{BE(on)}}{R_{TH}+(1+\beta)R_E}$$

Chọn $R_{TH}\ll(1+\beta)R_E$ thì $I_E\approx\dfrac{V_{TH}-V_{BE(on)}}{R_E}$, gần như không còn $\beta$.

**Ví dụ 3.5**: $V_{TH}=1{,}79$ V, $R_{TH}=10$ kΩ, $I_B=21{,}6$ µA, $I_C=2{,}16$ mA, $V_{CE}=4{,}81$ V.` },
    ] },
    amp: { hook: 'Micro chỉ cho vài milivôn, loa cần cả vôn. Mạch E chung nhân tín hiệu lên hàng chục lần. Bài này chỉ cách tính đúng con số đó.', p: [
      { h: 'Vì sao tín hiệu phải nhỏ', f: 'dt_sn', r: [['E', 76, 76]], m: r`Nguồn một chiều đặt Q ở **giữa** vùng tích cực thuận. Tín hiệu nhỏ làm $v_{CE}$ nhấp nhô quanh Q.

Tín hiệu quá lớn thì đỉnh chạm vùng khóa, đáy chạm vùng bão hòa: **méo**. Kéo biên độ trong hình để thấy lúc nào bắt đầu bị cắt.` },
      { h: 'Bốn bước', r: [['E', 77, 77]], m: r`| Bước | Nguồn một chiều | Nguồn xoay chiều | Tụ |
|---|---|---|---|
| 1. Một chiều, tìm Q | giữ | cho bằng 0 | hở mạch |
| 2. Thay transistor bằng mô hình π | ngắn mạch nguồn áp | giữ | dây dẫn |
| 3. Giải mạch tín hiệu nhỏ, tìm $A_v$ | | | |
| 4. Cộng hai kết quả | | | |

Bước 1 phải ra **tích cực thuận**. Nếu không, mạch không khuếch đại được.` },
      { h: 'Mô hình π và hệ số khuếch đại', f: 'dt_pi', r: [['E', 78, 81]], m: r`$$r_\pi=\frac{V_T}{I_{BQ}}=\frac{\beta V_T}{I_{CQ}},\qquad g_m=\frac{I_{CQ}}{V_T}$$

Mạch E chung, $R_B$ nối tiếp ở đầu vào:

$$A_v=-g_mR_C\cdot\frac{r_\pi}{r_\pi+R_B}$$

Nhớ theo hai khúc: **chia áp** ở đầu vào, rồi **$-g_mR_C$** ở đầu ra. Dấu trừ là ngược pha.

Tự kiểm: $g_mr_\pi=\beta$. Trong ví dụ: $38{,}5\times2{,}6=100$, khớp.` },
      { h: 'Hiệu ứng Early', r: [['E', 81, 83]], m: r`Điện áp C tăng thì lớp nền bị thu hẹp, $I_C$ tăng nhẹ thay vì nằm ngang. Trong mô hình, thêm một điện trở giữa C và E:

$$r_o=\frac{V_A}{I_{CQ}},\qquad A_v=-g_m(R_C\,\text{//}\,r_o)\frac{r_\pi}{r_\pi+R_B}$$

$R_C\,\text{//}\,r_o$ nhỏ hơn $R_C$ nên $|A_v|$ **giảm**. Ví dụ: từ 11,4 còn 10,2.

Trang 83 in mẫu số là 5 + 50, đúng là 6 + 50. Kết quả −10,2 vẫn đúng.` },
      { h: 'Transistor làm công tắc', r: [['E', 83, 84]], m: r`Không phải lúc nào cũng khuếch đại. Trong mạch điều khiển và mạch số, transistor nhảy giữa hai đầu:

| Đầu vào | Transistor | Tải |
|---|---|---|
| thấp | khóa | tắt |
| cao | bão hòa | chạy |

Mạch E chung lấy ra ở C chính là **cổng đảo**: vào thấp ra cao, vào cao ra thấp.

Muốn chắc chắn bão hòa thì cho $I_B$ lớn hơn mức cần: $I_B>I_C/\beta$.` },
    ] },
    opa: { hook: 'Op-amp gói cả mạch khuếch đại vào một con chip. Giải bài không cần biết bên trong, chỉ cần hai quy tắc.', p: [
      { h: 'Op-amp lý tưởng', r: [['E', 100, 101]], m: r`Hai chân vào: **đảo (−)** và **không đảo (+)**, một chân ra, hai chân nguồn $V^+$ và $V^-$.

$$v_O=A_{od}(v_+-v_-)$$

Lý tưởng: trở kháng vào vô cùng lớn, trở kháng ra bằng 0, $A_{od}$ vô cùng lớn.

Thực tế đầu ra **không vượt được nguồn**. Chạm gần $V^+$ hoặc $V^-$ là **bão hòa**.` },
      { h: 'Hai quy tắc vàng', r: [['E', 102, 104], ['E', 108, 109]], m: r`Khi có **hồi tiếp âm** (dây nối từ đầu ra về chân −):

1. **Không có dòng** đi vào hai chân.
2. **Hai chân bằng điện áp**: $v_+=v_-$.

Nếu chân + nối đất thì chân − cũng 0 V, gọi là **đất ảo**.

Cách giải mọi bài: tìm $v_+$, gán $v_-=v_+$, rồi viết dòng vào bằng dòng ra tại nút chân −.

**Mạch đảo**: chân − là 0 V nên $\dfrac{v_I-0}{R_1}=\dfrac{0-v_O}{R_2}$, suy ra $v_O=-\dfrac{R_2}{R_1}v_I$.

Trang 103 có một dòng in thiếu dấu trừ, công thức cuối trang thì đúng.` },
      { h: 'Sáu mạch cơ bản', f: 'dt_op', r: [['E', 102, 108]], m: r`Kéo hình để xem từng mạch và công thức. Phân biệt nhanh bằng chỗ đưa tín hiệu vào:

- Vào chân **−** qua điện trở: đảo, có dấu trừ.
- Vào chân **+**: không đảo, hệ số luôn từ 1 trở lên.
- Vào cả hai: vi sai.
- Không có dây hồi tiếp: so sánh.

**Ví dụ tự soạn**: $R_1=10$ kΩ, $R_2=50$ kΩ. Mạch đảo: $A_v=-5$. Mạch không đảo: $A_v=1+5=6$.` },
      { h: 'Nhớ kiểm tra bão hòa', f: 'dt_tt', r: [['E', 101, 101]], m: r`Tính xong $v_O$ phải so với nguồn. Nếu vượt thì đáp số là mức nguồn, không phải số vừa tính.

Trong hình, đoạn nghiêng là vùng khuếch đại, hai đoạn ngang là bão hòa. Hệ số càng lớn thì khoảng đầu vào dùng được càng hẹp.` },
      { h: 'Bộ so sánh', f: 'dt_ss', r: [['E', 106, 107]], m: r`Không có hồi tiếp nên chênh lệch rất nhỏ cũng bị nhân lên cực lớn, đầu ra luôn chạm một trong hai mức.

- $v_+>v_-$: ra bão hòa dương.
- $v_+<v_-$: ra bão hòa âm.

Đổi mức ngưỡng bằng $V_{REF}$. Đây là cách biến tín hiệu liên tục thành 0 và 1, cầu nối sang phần số.` },
      { h: 'Nhiều đầu vào: xếp chồng', r: [['E', 105, 108]], m: r`Cho lần lượt từng đầu vào hoạt động, các đầu khác nối đất, rồi cộng.

**Ví dụ tự soạn**: mạch cộng $R_F=100$ kΩ, $R_1=20$ kΩ, $R_2=50$ kΩ, $v_1=0{,}2$ V, $v_2=-0{,}5$ V.

- Do $v_1$: $-\frac{100}{20}\cdot0{,}2=-1$ V.
- Do $v_2$: $-\frac{100}{50}\cdot(-0{,}5)=+1$ V.
- Tổng: $v_O=0$ V.

**Vi sai** cũng là xếp chồng: $v_1$ thấy mạch đảo, $v_2$ thấy chia áp rồi mạch không đảo.` },
    ] },
    num: { hook: 'Máy chỉ có 0 và 1 nhưng phải viết được số lẻ, số âm và số cực lớn. Mỗi chuyện có một mẹo, và phần này gần như chắc chắn có trong đề vì tính là ra điểm.', p: [
      { h: 'Đổi về hệ 10', r: [['E', 115, 116]], m: r`Mỗi chữ số nhân với trọng số của vị trí: bên trái dấu phẩy là $r^0,r^1,r^2\dots$, bên phải là $r^{-1},r^{-2}\dots$

**Ví dụ giáo trình**

- $(1101{,}0101)_2=8+4+1+0{,}25+0{,}0625=13{,}3125$
- $(1BF)_{16}=1\cdot256+11\cdot16+15=447$

Nên thuộc: $2^{-1}=0{,}5$; $2^{-2}=0{,}25$; $2^{-3}=0{,}125$; $2^{-4}=0{,}0625$.` },
      { h: 'Đổi từ hệ 10 sang hệ khác', f: 'dt_doi', r: [['E', 116, 117]], m: r`- **Phần nguyên**: chia liên tiếp cho $r$, đọc số dư **từ dưới lên**.
- **Phần lẻ**: nhân liên tiếp với $r$, lấy phần nguyên, đọc **từ trên xuống**.

Phần lẻ có thể không bao giờ về 0, khi đó dừng ở số bit đề yêu cầu.

Trang 117 in nhầm $(1100{,}0101)_{10}$, cơ số đúng là 2.` },
      { h: 'Hệ 2, 8, 16: gom nhóm', r: [['E', 117, 118]], m: r`Một chữ số hệ 8 là **3 bit**, hệ 16 là **4 bit**. Gom từ dấu phẩy ra hai phía, thiếu thì thêm 0.

- $1100110001{,}0111_2\to001\,100\,110\,001{,}011\,100\to1461{,}34_8$
- $375{,}2_8\to1111\,1101{,}0100\to FD{,}4_{16}$

**BCD** thì khác: đổi **từng chữ số thập phân** thành 4 bit. 237 là 0010 0011 0111. Sáu tổ hợp từ 1010 đến 1111 không dùng.` },
      { h: 'Số âm: ba cách viết', f: 'dt_am', r: [['E', 118, 120]], m: r`| Cách | Tạo số âm | Dải với $n$ bit | Số 0 |
|---|---|---|---|
| Dấu lượng | đổi bit dấu thành 1 | $\pm(2^{n-1}-1)$ | hai cách viết |
| Bù 1 | đảo mọi bit | $\pm(2^{n-1}-1)$ | hai cách viết |
| **Bù 2** | bù 1 rồi cộng 1 | $-2^{n-1}$ đến $2^{n-1}-1$ | một cách viết |

Máy tính dùng **bù 2**.

**Đọc một số bù 2**: bit đầu có trọng số **âm**. 1111 0111 là $-128+64+32+16+4+2+1=-9$.

Mẹo tính bù 2 nhanh: đi từ phải sang, giữ nguyên đến hết số 1 đầu tiên, rồi đảo phần còn lại.` },
      { h: 'Cộng, trừ và tràn số', f: 'dt_tran', r: [['E', 120, 122]], m: r`**Trừ là cộng với bù 2**: $A-B=A+(-B)$. Bit nhớ cuối cùng bỏ đi.

**Tràn số** khi kết quả vượt dải. Dấu hiệu: hai số **cùng dấu** mà tổng lại **khác dấu**. Hai số trái dấu thì không bao giờ tràn.

Kéo hình qua bốn phép cộng, hai phép đầu đúng, hai phép sau tràn.` },
      { h: 'Dấu chấm động', f: 'dt_float', r: [['E', 120, 120]], m: r`Độ chính xác đơn, 32 bit: 1 bit dấu **S**, 8 bit mũ **E**, 23 bit định trị **F**.

$$N=(-1)^S\times1{,}F\times2^{E-127}$$

Hai chỗ dễ quên: trừ **127** ở số mũ, và thêm **số 1 ngầm** trước F.` },
    ] },
    boo: { hook: 'Mỗi cổng logic là một câu hỏi có, không. Ghép vài cổng lại là ra bộ cộng, bộ nhớ, rồi cả con chip.', p: [
      { h: 'Bảy cổng logic', f: 'dt_cong', r: [['E', 122, 123]], m: r`Kéo hình để đổi cổng và đầu vào.

Cách nhớ: vòng tròn nhỏ ở đầu ra là **đảo**. NAND là AND có vòng tròn, NOR là OR có vòng tròn, XNOR là XOR có vòng tròn.

| A | B | AND | OR | XOR |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 |` },
      { h: 'Các luật hay dùng', r: [['E', 130, 131]], m: r`Dấu ′ là phủ định, dấu + là OR, viết liền là AND.

| Luật | |
|---|---|
| Với hằng số | $A+0=A$, $A+1=1$, $A\cdot0=0$, $A\cdot1=A$ |
| Với chính nó | $A+A=A$, $AA=A$, $A+A'=1$, $AA'=0$ |
| **Hấp thụ** | $A+AB=A$ |
| **Hấp thụ có bù** | $A+A'B=A+B$ |
| **Phân phối** | $(A+B)(A+C)=A+BC$ |

Ba dòng cuối lạ nhất so với đại số thường, cũng dùng nhiều nhất khi rút gọn.` },
      { h: 'DeMorgan', f: 'dt_dm', r: [['E', 132, 132]], m: r`$$(AB)'=A'+B',\qquad(A+B)'=A'B'$$

Câu nhớ: **bẻ gạch, đổi dấu**. Áp dụng từ ngoài vào trong, mỗi lần một lớp.

**Ví dụ tự soạn**: $(A+BC')'=A'\cdot(BC')'=A'(B'+C)$.

Nhờ luật này, chỉ cần một loại cổng NAND, hoặc một loại NOR, là làm được mọi mạch.` },
      { h: 'Bù khác đối ngẫu', r: [['E', 131, 131]], m: r`| | Đổi AND với OR | Đổi 0 với 1 | Đảo từng biến |
|---|---|---|---|
| **Biểu thức bù** | có | có | **có** |
| **Biểu thức đối ngẫu** | có | có | **không** |

**Ví dụ giáo trình**: $A'B+AB'$ có bù là $(A+B')(A'+B)$, có đối ngẫu là $(A'+B)(A+B')$. Ở đây hai kết quả tình cờ giống nhau, chỉ khác thứ tự viết, nên đừng lấy ví dụ này mà nghĩ bù với đối ngẫu là một.

**Bảng thật** của hàm $n$ biến có $2^n$ hàng.` },
      { h: 'Vi mạch số', r: [['E', 123, 125]], m: r`Vài điều hay hỏi lý thuyết:

- Mật độ: SSI dưới 10 cổng, MSI 10 đến 100, LSI 100 đến 1000, VLSI $10^3$ đến $10^6$, ULSI trên $10^6$ cổng mỗi chip.
- Họ dùng BJT: RTL, DTL, TTL, ECL. Họ dùng transistor trường: MOS, **CMOS** (tốn ít điện nhất).
- Mức TTL ở đầu vào: 0 đến 0,8 V là mức 0, 2,5 đến 5 V là mức 1.
- Mã chip: 74LS08 là AND, 74LS32 là OR, 74LS04 là NOT, 74LS00 là NAND, 74LS02 là NOR.` },
    ] },
    kmp: { hook: 'Cùng một chức năng, mạch ít cổng hơn thì rẻ hơn, nhanh hơn, ít nóng hơn. Bìa Karnaugh giúp nhìn ra dạng ngắn nhất bằng mắt.', p: [
      { h: 'Minterm, maxterm, SoP, PoS', r: [['E', 133, 134]], m: r`- **SoP**: tổng các tích, gom chỗ hàm bằng **1**. $F=\sum(\dots)$.
- **PoS**: tích các tổng, gom chỗ hàm bằng **0**. $F=\prod(\dots)$.

Với hàng 101 (A = 1, B = 0, C = 1):

| | Quy tắc | Viết |
|---|---|---|
| minterm $m_5$ | 1 để nguyên, 0 thêm phẩy | $AB'C$ |
| maxterm $M_5$ | **ngược lại** | $A'+B+C'$ |

Số trong $\sum$ và số trong $\prod$ bù nhau: $\sum(1,4,7)=\prod(0,2,3,5,6)$.

Bảng ví dụ 6.7 trang 133 in $m_1=ABC'$, đúng là $m_1=A'B'C$.` },
      { h: 'Rút gọn bằng đại số', r: [['E', 132, 133]], m: r`Dùng các luật ở bài trước. **Ví dụ 6.6 giáo trình**:

$$AB+A(B+C)+B(B+C)$$

1. Nhân ra: $AB+AB+AC+B+BC$
2. $B+BC=B$, còn $AB+AC+B$
3. $AB+B=B$, còn $B+AC$

Cách này nhanh khi biểu thức ngắn, nhưng khó biết đã ngắn nhất chưa.` },
      { h: 'Bìa Karnaugh', f: 'dt_kmap', r: [['E', 134, 136]], m: r`1. Kẻ bảng, hàng và cột theo thứ tự **00, 01, 11, 10**.
2. Điền 1 và X.
3. Gom ô 1 thành nhóm **1, 2, 4, 8, 16** ô hình chữ nhật, càng to càng tốt. X muốn dùng thì dùng.
4. Mỗi nhóm giữ lại biến **không đổi** trong nhóm.

Mép trái liền mép phải, mép trên liền mép dưới, bốn góc là một nhóm.

| Nhóm (4 biến) | Tích còn |
|---|---|
| 1 ô | 4 biến |
| 2 ô | 3 biến |
| 4 ô | 2 biến |
| 8 ô | 1 biến |` },
      { h: 'Dạng PoS: gom số 0', f: 'dt_kpos', r: [['E', 134, 135], ['E', 138, 138]], m: r`Làm y như trên nhưng gom ô 0, và viết **tổng** với quy tắc ngược: biến bằng 0 để nguyên, bằng 1 thì thêm phẩy. Rồi nhân các tổng lại.

Cách khác, dễ hơn nếu hay nhầm dấu: gom ô 0 như SoP để được $F'$, rồi dùng DeMorgan đảo lại.` },
      { h: 'Lỗi hay gặp', r: [['E', 134, 135]], m: r`Phần này tự soạn.

- Xếp cột 00, 01, **10, 11**: sai thứ tự là sai cả bài.
- Gom 3 hoặc 6 ô.
- Để nhóm nhỏ trong khi còn mở rộng được. Một ô được dùng nhiều lần, cứ gom to.
- Bỏ sót một ô 1.
- Lập nhóm chỉ toàn X, thừa một tích vô ích.` },
      { h: 'Quine-McCluskey', f: 'dt_qm', r: [['E', 135, 136]], m: r`K-map chỉ tiện tới khoảng 5 biến. Nhiều hơn thì dùng cách này, máy tính làm được.

1. Viết các minterm bằng nhị phân, xếp nhóm theo số bit 1.
2. Ghép hai số ở hai nhóm cạnh nhau nếu **khác đúng một bit**, chỗ khác ghi gạch.
3. Lặp tới khi không ghép được nữa.
4. Chọn ít tích nhất mà phủ hết các minterm.` },
    ] },
    cmb: { hook: 'Mạch tổ hợp không có trí nhớ: đầu vào thế nào, đầu ra thế ấy. Phép cộng, phép so sánh, việc chọn đường tín hiệu trong CPU đều từ đây.', p: [
      { h: 'Bảy bước thiết kế', r: [['E', 140, 141]], m: r`1. Phát biểu bài toán.
2. Xác định đầu vào, đầu ra.
3. Diễn giải quan hệ giữa chúng.
4. **Lập bảng thật.**
5. Viết hàm Boole.
6. **Tối giản.**
7. Vẽ mạch.

**Ví dụ tự soạn**: ba người bỏ phiếu, đèn sáng khi từ hai người trở lên đồng ý. Bảng thật cho $F=\sum(3,5,6,7)$, tối giản ra $F=AB+BC+AC$: ba cổng AND, một cổng OR.` },
      { h: 'Bộ cộng', f: 'dt_fa', r: [['E', 142, 145]], m: r`**Bán phần (HA)**, cộng hai bit: $S=A\oplus B$, $C=AB$.

**Toàn phần (FA)**, thêm bit nhớ vào:

$$S=A\oplus B\oplus C_{in},\qquad C_{out}=AB+BC_{in}+AC_{in}$$

Một FA ghép từ **hai HA và một cổng OR**. Nối $n$ khối FA thành bộ cộng $n$ bit, nhớ ra của khối trước là nhớ vào của khối sau.

**Trừ**: đảo mọi bit của B và cho nhớ vào đầu tiên bằng 1, tức là cộng với bù 2. Mỗi bit B qua một cổng XOR với chân chọn phép tính là có mạch cộng trừ.` },
      { h: 'So sánh', f: 'dt_ssl', r: [['E', 145, 147]], m: r`**Đơn giản**, chỉ biết bằng hay khác: mỗi cặp bit qua một cổng **XNOR**, rồi AND tất cả.

**Đầy đủ**, thêm lớn hơn và nhỏ hơn. Với một cặp bit:

$$G_i=A_iB_i',\qquad E_i=(A_i\oplus B_i)',\qquad L_i=A_i'B_i$$

Nhiều bit thì xét **từ bit cao nhất**, bit đầu tiên khác nhau quyết định kết quả.

Trang 145, 146 phần chữ ghi XOR ra 1 khi hai bit giống nhau. Đó là **XNOR**. Hình 7.9 và công thức 7.8 thì đúng.` },
      { h: 'Ghép kênh, dùng làm hàm bất kỳ', f: 'dt_mux', r: [['E', 147, 150]], m: r`**MUX** chọn một trong nhiều đầu vào đưa ra. $2^m$ đầu vào cần $m$ chân chọn.

$$Y=I_0S_1'S_0'+I_1S_1'S_0+I_2S_1S_0'+I_3S_1S_0$$

**Làm hàm logic bằng MUX**

- $n$ biến với MUX $2^n$-1: đầu vào có trong $\sum$ nối 1, còn lại nối 0.
- $n$ biến với MUX nhỏ hơn một nửa: $n-1$ biến vào chân chọn, biến còn lại đưa vào $I$. Với mỗi $I$, xét F khi biến đó bằng 0 và 1: ra 0, 1, biến, hoặc bù của biến.` },
      { h: 'Phân kênh, mã hóa, giải mã', f: 'dt_gm', r: [['E', 150, 155]], m: r`| Mạch | Vào | Ra |
|---|---|---|
| **DeMUX** | 1 tín hiệu và chân chọn | đưa ra 1 trong $n$ đường |
| **Mã hóa** | 1 trong $2^n$ đường bật | mã $n$ bit |
| **Giải mã** | mã $n$ bit | bật 1 trong $2^n$ đường |

**Mã hóa ưu tiên**: nhiều đầu vào cùng bật thì lấy đầu ưu tiên cao nhất. Loại 4-2 có $A=D_2+D_3$, $B=D_1D_2'+D_3$.

**Làm hàm bằng giải mã**: mỗi đầu ra của bộ giải mã là một minterm. OR các đầu ra có trong $\sum$ lại là xong, không cần tối giản.` },
    ] },
    ffl: { hook: 'Mạch tổ hợp quên ngay sau khi tính. Flip-flop giữ được đúng một bit cho tới nhịp sau, và cả bộ nhớ máy tính lớn lên từ đó.', p: [
      { h: 'Mạch có nhớ và xung clock', r: [['E', 160, 161]], m: r`**Mạch tuần tự**: đầu ra phụ thuộc cả đầu vào hiện tại **và quá khứ**. Gồm cổng logic và phần tử nhớ.

**Flip-flop** nhớ 1 bit, có hai đầu ra Q và Q′. Có $n$ flip-flop thì nhớ được $2^n$ trạng thái.

**Clock** là nhịp chung. Flip-flop chỉ cập nhật vào lúc nhất định: theo mức cao, mức thấp, **sườn lên** (0 sang 1) hoặc **sườn xuống** (1 sang 0). Trong ký hiệu, tam giác nhỏ là theo sườn, có thêm vòng tròn là sườn xuống.` },
      { h: 'Bốn loại', f: 'dt_ff', r: [['E', 161, 165]], m: r`| Loại | Khi có sườn clock |
|---|---|
| **RS** | S = 1 đặt lên 1, R = 1 xóa về 0, cả hai 0 thì giữ. **Cả hai 1: cấm** |
| **JK** | như RS (J là S, K là R), nhưng cả hai 1 thì **lật** |
| **T** | T = 1 thì lật, T = 0 thì giữ |
| **D** | Q nhận đúng giá trị D |

Trang 161 ghi khi S = R = 0 thì Q = 0. Đúng ra là Q **giữ nguyên** giá trị cũ, như bảng ở Hình 8.3 trang 162.` },
      { h: 'Cách vẽ dạng sóng Q', r: [['E', 162, 165]], m: r`1. Kẻ đường dọc qua **mọi sườn tích cực** của clock. Đề hay đổi giữa sườn lên và sườn xuống, đọc kỹ.
2. Tại mỗi đường, đọc đầu vào **ngay trước** sườn.
3. Tra bảng, vẽ Q mới, kéo ngang tới đường kế tiếp.

Giữa hai đường, Q không đổi, dù đầu vào nhảy lên xuống thế nào.

T = 1 mãi thì Q đổi trạng thái mỗi sườn: tần số Q bằng **một nửa** tần số clock.` },
      { h: 'Bảng kích thích: hỏi ngược', f: 'dt_kt', r: [['E', 165, 166]], m: r`Bảng thường: biết đầu vào, hỏi Q sau. **Bảng kích thích**: biết Q trước và Q sau, hỏi phải đưa gì vào.

Đây là bảng dùng khi thiết kế mạch tuần tự ở bài sau.

Không cần học thuộc, suy ra được. Ví dụ JK từ 0 lên 1: có thể thiết lập (1, 0) hoặc lật (1, 1), nên J = 1, K tùy ý.

Hai cái nhớ ngay: $D=Q^+$ và $T=Q\oplus Q^+$.` },
    ] },
    fsm: { hook: 'Máy bán hàng phải nhớ bạn đã bỏ bao nhiêu tiền. Vẽ nó thành vài vòng tròn và mũi tên, làm theo tám bước là ra mạch điện thật.', p: [
      { h: 'Máy trạng thái', f: 'dt_f3', r: [['E', 166, 168]], m: r`**Vòng tròn** là trạng thái, tức điều máy cần nhớ. **Mũi tên** là chuyển trạng thái khi nhận đầu vào.

Hỏi đúng câu này là vẽ được: *để quyết định bước sau, máy cần nhớ gì về quá khứ?* Máy chia hết cho 3 không cần nhớ cả dãy số, chỉ cần nhớ **số dư**, nên có ba trạng thái.

Lập sơ đồ xong, kiểm hai điều: mỗi trạng thái có đủ mũi tên cho **mọi** giá trị đầu vào, và có trạng thái bắt đầu.` },
      { h: 'Moore và Mealy', r: [['E', 168, 170]], m: r`| | Moore | Mealy |
|---|---|---|
| Đầu ra phụ thuộc | chỉ trạng thái | trạng thái **và** đầu vào |
| Ghi đầu ra ở | trong vòng tròn, A/0 | trên mũi tên, 1/0 |
| Số trạng thái | thường nhiều hơn | thường ít hơn |
| Đầu ra đổi | theo nhịp clock | ngay khi đầu vào đổi |

Nhìn chỗ ghi đầu ra là biết ngay loại nào. Hai dòng cuối là nhận xét thêm, không có trong giáo trình.` },
      { h: 'Phát hiện chuỗi', f: 'dt_101', r: [['E', 169, 170], ['E', 183, 183]], m: r`Dạng bài hay gặp (bài tập 8.4 là chuỗi 10001). Cách làm:

1. Mỗi trạng thái là **phần đầu của chuỗi đã khớp được**: chưa có gì, có 1, có 10.
2. Khớp thêm thì tiến.
3. Không khớp thì lùi về trạng thái giữ được **nhiều nhất** phần đã khớp, không phải lúc nào cũng về đầu.

Trong hình: đang ở S1 (có 1) mà nhận 1 thì vẫn ở S1, vì số 1 mới cũng là khởi đầu tốt.

Mealy cần số trạng thái bằng độ dài chuỗi, Moore cần thêm một.` },
      { h: 'Thiết kế: máy bán hàng', f: 'dt_ban', r: [['E', 171, 178]], m: r`Tám bước của giáo trình, áp vào máy bán hàng 15 xu:

1. **Mô tả**: vào N (5 xu), D (10 xu), ra Y (mở).
2. **Sơ đồ và bảng chuyển trạng thái**: 0, 5, 10, 15 xu.
3. **Mã hóa**: 00, 01, 10, 11.
4. **Số flip-flop**: 4 trạng thái nên cần 2.
5. **Loại**: chọn D, vì $D=Q^+$.
6. **Viết hàm** cho $D_1,D_0,Y$. D = N = 1 không xảy ra nên ghi X.
7. **Tối giản bằng K-map**:

$$D_1=D+Q_1+NQ_0,\quad D_0=N'Q_0+NQ_0'+DQ_1+NQ_1,\quad Y=Q_1Q_0$$

8. **Vẽ mạch**.

Công thức số flip-flop: $n$ nhỏ nhất sao cho $2^n\ge$ số trạng thái.` },
      { h: 'Bộ đếm', f: 'dt_dem', r: [['E', 177, 180]], m: r`Đếm nhị phân có quy luật: Q₀ lật mỗi xung, Q₁ lật khi Q₀ từ 1 về 0, cứ thế lên. Mỗi tầng chia đôi tần số.

| | Không đồng bộ | Đồng bộ |
|---|---|---|
| Clock | chỉ vào FF0, tầng sau lấy Q tầng trước | vào mọi flip-flop |
| Mạch | đơn giản | phức tạp hơn |
| Trễ | **cộng dồn** qua từng tầng | nhỏ, đều nhau |
| Hợp với | tần số thấp, ít bit | tần số cao |

Bộ đếm đồng bộ dùng JK: $J_0=K_0=1$, $J_1=K_1=Q_0$, $J_2=K_2=Q_1Q_0$, $J_3=K_3=Q_2Q_1Q_0$. Tức là chỉ lật khi **mọi bit thấp hơn đều bằng 1**.` },
      { h: 'Thanh ghi dịch', f: 'dt_dich', r: [['E', 180, 182]], m: r`Các D flip-flop nối đuôi nhau, chung clock. Mỗi nhịp, cả hàng dịch một ô.

| Loại | Vào | Ra |
|---|---|---|
| **SISO** | từng bit | từng bit |
| **SIPO** | từng bit | cùng lúc |
| **PISO** | cùng lúc | từng bit |
| **PIPO** | cùng lúc | cùng lúc |

Chữ S là *serial* (lần lượt), P là *parallel* (cùng lúc). I là vào, O là ra.

PISO có thêm MUX 2-1 trước mỗi flip-flop: chân Shift/Load = 0 thì nạp cả hàng, = 1 thì dịch.` },
    ] },
  });

  STUDY.formulas('MN3420', {
    rlc: [
      ['rlc1', 'Vạch màu điện trở', r`$ab\times10^c$ Ω, với $a,b,c$ là số của ba vạch đầu`, 'Đen 0, nâu 1, đỏ 2, cam 3, vàng 4, lục 5, lam 6, tím 7, xám 8, trắng 9', 'Đọc điện trở 4 vạch', 1],
      ['rlc2', 'Mã 3 số trên tụ', r`$ab\times10^c$ **pF**`, '104 là 100 nF', 'Đọc tụ gốm'],
      ['rlc3', 'Hằng số thời gian', r`$\tau=RC$ và $\tau=\dfrac LR$`, r`Xong sau khoảng $5\tau$`, 'Mạch có tụ hoặc cuộn cảm, vừa đóng ngắt', 1],
      ['rlc4', 'Nạp tụ', r`$v_C=E(1-e^{-t/\tau})$, $\;i_C=\dfrac ERe^{-t/\tau}$`, 'Tụ lúc đầu chưa nạp', 'Tính điện áp, dòng tại thời điểm t', 1],
      ['rlc5', 'Đóng mạch cuộn cảm', r`$i_L=\dfrac ER(1-e^{-t/\tau})$, $\;v_L=Ee^{-t/\tau}$`, 'Lúc đầu chưa có dòng', 'Tính dòng, điện áp tại thời điểm t'],
      ['rlc6', 'Lúc đầu và lúc ổn định', 'Tụ: dây dẫn rồi hở mạch. Cuộn cảm: hở mạch rồi dây dẫn', 'Nguồn một chiều', 'Vẽ mạch tương đương', 1],
      ['rlc7', 'Thevenin', r`$V_{TH}$: áp hở mạch giữa A, B. $R_{TH}$: điện trở nhìn từ A, B khi ngắn mạch nguồn áp`, 'Nguồn dòng thì hở mạch', 'Thay mạch phức tạp bằng một nguồn, một trở', 1],
    ],
    dio: [
      ['dio1', 'Loại p, loại n', 'p: pha Boron, thừa lỗ trống. n: pha Phốt-pho, thừa electron', '', 'Câu hỏi lý thuyết'],
      ['dio2', 'Phân cực thuận', r`Anode (p) dương hơn Cathode (n), vượt $V_\gamma$ thì dẫn`, r`Silic khoảng 0,7 V, germani 0,3 V`, 'Xét diode dẫn hay khóa', 1],
      ['dio3', 'Phương trình diode', r`$i_D=I_S\left(e^{v_D/(nV_T)}-1\right)$`, r`$V_T=0{,}026$ V, $n$ từ 1 đến 2`, 'Phương pháp lặp'],
      ['dio4', 'Đường tải', r`$I_D=\dfrac{V_I-V_D}{R}$`, 'Giao với đặc tính diode là Q', 'Phương pháp đồ thị'],
      ['dio5', 'Mô hình từng đoạn', r`Khóa: hở mạch. Dẫn: nguồn $V_\gamma$ (và $r_f$ nếu có)`, '', 'Giải nhanh mọi mạch diode', 1],
      ['dio6', 'Điện trở khuếch tán', r`$r_d=\dfrac{V_T}{I_{DQ}}$`, 'Tín hiệu xoay chiều phải nhỏ', 'Mạch tương đương xoay chiều của diode', 1],
    ],
    mdi: [
      ['mdi1', 'Đỉnh ra của chỉnh lưu', r`Nửa chu kỳ: $V_p-V_\gamma$. Cầu: $V_p-2V_\gamma$`, r`$V_p$ là đỉnh ở thứ cấp biến áp`, 'Tính điện áp ra lớn nhất', 1],
      ['mdi2', 'Mạch hạn chế', r`Đầu ra bị chặn ở $V_B+V_\gamma$`, r`Diode nối tiếp nguồn $V_B$`, 'Vẽ dạng sóng ra'],
      ['mdi3', 'Mạch dịch', r`$v_O=v_I-v_C$`, 'Giữ nguyên hình dạng sóng', 'Vẽ dạng sóng ra'],
      ['mdi4', 'Kiểm giả thiết', r`Đoán dẫn: đúng khi $I_D\ge0$. Đoán khóa: đúng khi $V_D\le V_\gamma$`, '', 'Mạch nhiều diode', 1],
    ],
    bjt: [
      ['bjt1', 'Bốn chế độ', 'B-E, B-C: thuận/ngược là tích cực thuận, thuận/thuận là bão hòa, ngược/ngược là khóa, ngược/thuận là tích cực ngược', '', 'Nhận chế độ', 1],
      ['bjt2', 'Ba dòng điện', r`$I_C=\beta I_B$, $\;I_E=(\beta+1)I_B$, $\;\alpha=\dfrac{\beta}{\beta+1}$`, 'Chỉ ở tích cực thuận', 'Có một dòng, tìm hai dòng kia', 1],
      ['bjt3', 'Mạch E chung', r`$I_B=\dfrac{V_{BB}-V_{BE(on)}}{R_B}$, $\;V_{CE}=V_{CC}-I_CR_C$`, r`Có $R_E$ thì cộng thêm $(1+\beta)R_E$ ở mẫu`, 'Tìm Q', 1],
      ['bjt4', 'Bão hòa', r`$I_C=\dfrac{V_{CC}-V_{CE(sat)}}{R_C}<\beta I_B$`, r`$V_{CE(sat)}\approx0{,}2$ V`, r`Khi tính ra $V_{CE}$ quá nhỏ hoặc âm`, 1],
      ['bjt5', 'Công suất trên transistor', r`$P_T=I_BV_{BE}+I_CV_{CE}$`, '', 'Đề hỏi công suất tiêu thụ'],
      ['bjt6', 'Phân cực chia áp', r`$V_{TH}=\dfrac{R_2V_{CC}}{R_1+R_2}$, $\;R_{TH}=\dfrac{R_1R_2}{R_1+R_2}$, $\;I_B=\dfrac{V_{TH}-V_{BE}}{R_{TH}+(1+\beta)R_E}$`, r`$R_2$ là trở nối xuống đất`, 'Mạch có hai trở ở chân B', 1],
      ['bjt7', 'Q ổn định', r`$R_{TH}\ll(1+\beta)R_E$`, r`Khi đó $I_E\approx\dfrac{V_{TH}-V_{BE}}{R_E}$`, 'Thiết kế ít phụ thuộc β'],
    ],
    amp: [
      ['amp1', 'Tham số mô hình π', r`$g_m=\dfrac{I_{CQ}}{V_T}$, $\;r_\pi=\dfrac{\beta V_T}{I_{CQ}}$`, r`$g_mr_\pi=\beta$`, 'Sau khi có dòng tĩnh', 1],
      ['amp2', 'Hệ số khuếch đại E chung', r`$A_v=-g_mR_C\dfrac{r_\pi}{r_\pi+R_B}$`, r`$R_B$ nối tiếp ở chân B, không có $R_E$`, r`Tính $A_v$`, 1],
      ['amp3', 'Hiệu ứng Early', r`$r_o=\dfrac{V_A}{I_{CQ}}$, thay $R_C$ bằng $R_C\,\text{//}\,r_o$`, r`Làm $|A_v|$ giảm`, r`Đề cho $V_A$`, 1],
      ['amp4', 'Đổi mạch sang xoay chiều', 'Nguồn áp một chiều: dây dẫn. Nguồn dòng: hở. Tụ: dây dẫn. Cuộn cảm: hở', '', 'Vẽ mạch tín hiệu nhỏ', 1],
    ],
    opa: [
      ['opa1', 'Hai quy tắc vàng', r`Dòng vào hai chân bằng 0, và $v_+=v_-$`, 'Quy tắc sau chỉ đúng khi có hồi tiếp âm và chưa bão hòa', 'Giải mọi mạch op-amp', 1],
      ['opa2', 'Khuếch đại đảo', r`$A_v=-\dfrac{R_2}{R_1}$`, r`$R_2$ là trở hồi tiếp`, 'Tín hiệu vào chân −', 1],
      ['opa3', 'Khuếch đại không đảo', r`$A_v=1+\dfrac{R_2}{R_1}$`, r`$R_1$ nối đất`, 'Tín hiệu vào chân +', 1],
      ['opa4', 'Mạch lặp', r`$v_O=v_I$`, 'Trở kháng vào lớn, ra nhỏ', 'Đệm giữa nguồn yếu và tải nặng'],
      ['opa5', 'Mạch cộng', r`$v_O=-R_F\left(\dfrac{v_1}{R_1}+\dfrac{v_2}{R_2}+\dots\right)$`, '', 'Nhiều tín hiệu vào chân −', 1],
      ['opa6', 'Vi sai', r`$v_O=\dfrac{R_2}{R_1}(v_2-v_1)$`, r`Khi $\dfrac{R_1}{R_2}=\dfrac{R_3}{R_4}$`, 'Khuếch đại hiệu hai tín hiệu'],
      ['opa7', 'So sánh', r`$v_+>v_-$ ra mức dương, ngược lại ra mức âm`, 'Không có hồi tiếp', 'Phát hiện vượt ngưỡng'],
    ],
    num: [
      ['num1', 'Đổi từ hệ 10', 'Phần nguyên: chia, đọc dư từ dưới lên. Phần lẻ: nhân, đọc từ trên xuống', '', 'Đổi sang hệ 2, 8, 16', 1],
      ['num2', 'Gom nhóm bit', 'Hệ 8: 3 bit. Hệ 16: 4 bit. Gom từ dấu phẩy ra hai phía', '', 'Đổi giữa hệ 2, 8, 16', 1],
      ['num3', 'Bù 2', r`Đảo mọi bit rồi cộng 1. Dải $-2^{n-1}$ đến $2^{n-1}-1$`, 'Bit đầu có trọng số âm', 'Viết và đọc số âm', 1],
      ['num4', 'Tràn số', 'Hai số cùng dấu, tổng khác dấu', 'Trái dấu thì không tràn', 'Kiểm phép cộng bù 2', 1],
      ['num5', 'Số chấm động 32 bit', r`$(-1)^S\times1{,}F\times2^{E-127}$`, '1 bit dấu, 8 bit mũ, 23 bit định trị', 'Đọc hoặc viết số float', 1],
      ['num6', 'BCD', 'Mỗi chữ số thập phân viết bằng 4 bit', 'Không dùng 1010 đến 1111', 'Đồng hồ, đèn 7 thanh'],
    ],
    boo: [
      ['boo1', 'Hấp thụ', r`$A+AB=A$, $\;A+A'B=A+B$`, '', 'Rút gọn', 1],
      ['boo2', 'Phân phối', r`$(A+B)(A+C)=A+BC$`, '', 'Rút gọn, đổi PoS sang SoP', 1],
      ['boo3', 'DeMorgan', r`$(AB)'=A'+B'$, $\;(A+B)'=A'B'$`, 'Bẻ gạch, đổi dấu', 'Bỏ dấu phủ định dài', 1],
      ['boo4', 'XOR, XNOR', r`$A\oplus B=A'B+AB'$, $\;(A\oplus B)'=AB+A'B'$`, 'XOR: khác nhau ra 1', 'Bộ cộng, so sánh', 1],
      ['boo5', 'Cổng vạn năng', 'NAND một mình, hoặc NOR một mình, làm được mọi mạch', '', 'Đề yêu cầu chỉ dùng một loại cổng'],
    ],
    kmp: [
      ['kmp1', 'Minterm, maxterm', r`minterm: 0 thêm phẩy, viết tích. maxterm: 1 thêm phẩy, viết tổng`, '', 'Viết dạng chuẩn', 1],
      ['kmp2', 'SoP và PoS', r`Chỉ số trong $\sum$ và $\prod$ bù nhau`, '', 'Đổi qua lại hai dạng', 1],
      ['kmp3', 'Gom nhóm K-map', r`Nhóm $2^k$ ô bỏ được $k$ biến. Thứ tự 00, 01, 11, 10`, 'Mép liền mép, bốn góc là một nhóm', 'Tối giản tới 4, 5 biến', 1],
      ['kmp4', 'Ô X', 'Dùng làm 1 nếu giúp nhóm to hơn, không thì bỏ', 'Không cần phủ hết ô X', 'Có tổ hợp không xảy ra'],
      ['kmp5', 'Quine-McCluskey', 'Ghép hai số khác đúng một bit, lặp đến khi không ghép được', '', 'Hàm nhiều biến'],
    ],
    cmb: [
      ['cmb1', 'Bộ cộng bán phần', r`$S=A\oplus B$, $\;C=AB$`, '', 'Cộng hai bit', 1],
      ['cmb2', 'Bộ cộng toàn phần', r`$S=A\oplus B\oplus C_{in}$, $\;C_{out}=AB+BC_{in}+AC_{in}$`, 'Hai HA và một OR', 'Cộng nhiều bit', 1],
      ['cmb3', 'So sánh một bit', r`$G=AB'$, $\;E=(A\oplus B)'$, $\;L=A'B$`, 'Nhiều bit: xét từ bit cao nhất', 'Mạch so sánh'],
      ['cmb4', 'MUX làm hàm logic', r`Biến vào chân chọn, đầu vào $I_i$ nối 1 nếu $i$ có trong $\sum$`, r`$2^m$ đầu vào cần $m$ chân chọn`, 'Thực hiện hàm bằng MUX', 1],
      ['cmb5', 'Giải mã làm hàm logic', r`OR các đầu ra có trong $\sum$`, 'Mỗi đầu ra là một minterm', 'Thực hiện hàm bằng bộ giải mã', 1],
      ['cmb6', 'Mã hóa ưu tiên 4-2', r`$A=D_2+D_3$, $\;B=D_1D_2'+D_3$`, r`$D_3$ ưu tiên cao nhất`, 'Nhiều đầu vào cùng bật'],
    ],
    ffl: [
      ['ffl1', 'RS', 'S đặt, R xóa, 00 giữ, **11 cấm**', 'Tích cực mức cao', 'Vẽ dạng sóng', 1],
      ['ffl2', 'JK', '00 giữ, 10 đặt, 01 xóa, **11 lật**', '', 'Vẽ dạng sóng', 1],
      ['ffl3', 'T và D', r`T: 1 lật, 0 giữ. D: $Q^+=D$`, '', 'Vẽ dạng sóng', 1],
      ['ffl4', 'Kích thích', r`$D=Q^+$, $\;T=Q\oplus Q^+$. JK: 0 sang 0 là 0x, 0 sang 1 là 1x, 1 sang 0 là x1, 1 sang 1 là x0`, '', 'Thiết kế mạch tuần tự', 1],
      ['ffl5', 'Chia đôi tần số', r`T = 1, hoặc $D=Q'$: tần số Q bằng nửa clock`, '', 'Bộ đếm, chia tần'],
    ],
    fsm: [
      ['fsm1', 'Moore, Mealy', 'Moore: ra theo trạng thái. Mealy: ra theo trạng thái và đầu vào', 'Nhìn chỗ ghi đầu ra trên sơ đồ', 'Nhận loại máy', 1],
      ['fsm2', 'Số flip-flop', r`$n$ nhỏ nhất sao cho $2^n\ge$ số trạng thái`, '', 'Bước 4 khi thiết kế', 1],
      ['fsm3', 'Thứ tự thiết kế', 'Mô tả, sơ đồ và bảng, mã hóa, số flip-flop, loại, viết hàm, tối giản, vẽ mạch', '', 'Bài thiết kế mạch tuần tự', 1],
      ['fsm4', 'Bộ đếm đồng bộ JK', r`$J_k=K_k=Q_{k-1}\cdots Q_1Q_0$, $\;J_0=K_0=1$`, 'Lật khi mọi bit thấp hơn bằng 1', 'Vẽ bộ đếm n bit', 1],
      ['fsm5', 'Đồng bộ hay không', 'Không đồng bộ: mạch đơn giản, trễ cộng dồn. Đồng bộ: mọi flip-flop chung clock', '', 'So sánh hai loại bộ đếm'],
      ['fsm6', 'Bốn thanh ghi dịch', 'SISO, SIPO, PISO, PIPO: S là từng bit, P là cùng lúc', 'n bit vào nối tiếp cần n nhịp', 'Nhận loại thanh ghi'],
    ],
  });
}
