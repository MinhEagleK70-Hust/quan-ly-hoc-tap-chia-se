/* PH1026 Vật lý đại cương II: bài học, công thức và khung trả lời lý thuyết.
   Soạn từ PH1026-Materials.pdf (slide), Assignment.pdf (phiếu bài tập) và PH1026_Reduced_Theoretical_Topics (8 chủ đề lý thuyết 20261).
   Thứ tự chủ đề là thứ tự nên học: ngắn và dễ gỡ điểm đứng trước. no là số chủ đề trong tệp lý thuyết của thầy.
   Bài học: hook (một câu mở đầu), p các phần {h, m (markdown), f (mã hình trong ph1026-hinh.js), x: 1 nếu là phần học thêm}. */
{
  const r = String.raw;
  STUDY.add('PH1026', {
    name: 'Vật lý đại cương II', src: 'Câu do app soạn theo slide và phiếu bài tập',
    files: { bg: ['PH1026-Materials.pdf', 237], bt: ['Assignment.pdf', 30], ct: ['PH1026_Reduced_Theoretical_Topics_Bloom_20261_Student_version.pdf', 5] },
    topics: [
      { id: 'mc', n: 'Dòng điện một chiều', no: 0, min: 15, read: [[['bg', 62, 85]]] },
      { id: 'tu', n: 'Tụ điện và năng lượng điện trường', no: 3, min: 20, read: [[['bg', 48, 61]]] },
      { id: 'mg', n: 'Từ trường và lực từ', no: 4, min: 25, read: [[['bg', 86, 121]]] },
      { id: 'nd', n: 'Nhiệt động lực học', no: 8, min: 25, read: [[['bg', 195, 237]]] },
      { id: 'kh', n: 'Khí lý tưởng và phân bố Maxwell', no: 7, min: 20, read: [[['bg', 181, 194]]] },
      { id: 'vd', n: 'Điện trường và vật dẫn', no: 1, min: 25, read: [[['bg', 1, 35]]] },
      { id: 'dt', n: 'Điện thế', no: 2, min: 25, read: [[['bg', 36, 47]]] },
      { id: 'cu', n: 'Cảm ứng điện từ', no: 5, min: 25, read: [[['bg', 122, 140]]] },
      { id: 'rl', n: 'Mạch RLC và dao động', no: 6, min: 25, read: [[['bg', 141, 180]]] },
    ],
  });

  STUDY.lessons('PH1026', {
    mc: { hook: 'Phần này gần giống Vật lý 11. Không nằm trong 8 chủ đề lý thuyết, nhưng dễ lấy điểm trắc nghiệm nên học trước cho quen tay.', p: [
      { h: 'Ba đại lượng, nghĩ như nước chảy trong ống', m: r`- **Hiệu điện thế** $V$ (vôn) là độ chênh mực nước. Có chênh thì nước mới chảy.
- **Dòng điện** $I$ (ampe) là lượng nước chảy qua mỗi giây.
- **Điện trở** $R$ (ôm) là độ hẹp của ống.

Chênh nhiều thì chảy mạnh, ống hẹp thì chảy yếu: $$V = IR$$` },
      { h: 'Nối tiếp và song song', f: 'mach', m: r`Nối tiếp thì cộng thẳng các điện trở. Song song thì cộng nghịch đảo.

Mẹo kiểm tra: mắc song song thì điện trở chung luôn **nhỏ hơn** điện trở nhỏ nhất. Ví dụ 6 Ω song song 3 Ω được $\frac{6\cdot3}{6+3} = 2$ Ω.` },
      { h: 'Nguồn thật và công suất', m: r`Nguồn thật có điện trở trong $r$, nên khi có dòng chạy thì hiệu điện thế hai cực bị hụt một chút: $$V_{ab} = \mathcal{E} - Ir$$

Công suất tỏa ra trên điện trở: $P = VI = I^2R = \dfrac{V^2}{R}$. Đề cho gì thì chọn dạng có thứ đó.` },
      { h: 'Điện trở của dây dẫn', m: r`$$R = \frac{\rho L}{A}$$ Dây dài thì $R$ lớn, dây to thì $R$ nhỏ. $\rho$ là điện trở suất, chỉ phụ thuộc chất liệu và nhiệt độ. Nhớ: $A = \pi r^2$, đề cho **đường kính** thì chia đôi trước.` },
      { h: 'Mạch RC', x: 1, m: r`Tụ sạc qua điện trở thì không đầy ngay. Hằng số thời gian là $\tau = RC$. Sau một $\tau$ tụ sạc được khoảng 63%, sau $5\tau$ coi như đầy.` },
    ] },
    tu: { hook: 'Tụ điện là hai tấm kim loại đặt sát nhau mà không chạm. Nó giữ điện tích, và giữ luôn năng lượng ở khoảng trống ở giữa.', p: [
      { h: 'Điện dung là sức chứa', f: 'tu', m: r`Mỗi vôn nhét được bao nhiêu điện tích thì đó là điện dung: $$C = \frac{Q}{V}\qquad C = \frac{\varepsilon_0 A}{d}$$

Bản to thì chứa nhiều, để xa nhau thì chứa ít. $C$ **không** phụ thuộc $Q$ hay $V$, giống như cái xô 5 lít vẫn là 5 lít dù đang rỗng.` },
      { h: 'Năng lượng của tụ', m: r`$$U = \tfrac12 CV^2 = \tfrac12 QV = \frac{Q^2}{2C}$$ Tăng $V$ gấp đôi thì năng lượng tăng **gấp bốn**, vì $V$ bình phương.` },
      { h: 'Mật độ năng lượng, suy ra trong 3 dòng', m: r`Đây là câu chứng minh ngắn nhất trong 8 chủ đề, nên học thuộc.

1. Tụ phẳng: $C = \dfrac{\varepsilon_0 A}{d}$ và $V = Ed$.
2. Thay vào $U = \tfrac12 CV^2 = \tfrac12\cdot\dfrac{\varepsilon_0 A}{d}\cdot(Ed)^2 = \tfrac12\varepsilon_0E^2\cdot(Ad)$.
3. $Ad$ là thể tích giữa hai bản. Chia đi thì được $$u = \tfrac12\varepsilon_0E^2$$

Kết quả chỉ còn $E$, không còn dấu vết của cái tụ. Vậy năng lượng nằm trong **điện trường**, không nằm trên hai tấm kim loại.` },
      { h: 'Ghép tụ', m: r`Ngược với điện trở. Song song thì cộng thẳng: $C = C_1 + C_2$. Nối tiếp thì cộng nghịch đảo: $\frac1C = \frac1{C_1} + \frac1{C_2}$. Các tụ nối tiếp có **cùng điện tích** $Q$.` },
      { h: 'Nhét chất điện môi vào giữa', m: r`Điện dung tăng $K$ lần: $C = KC_0$. Rồi xem tụ còn nối nguồn không:

- **Đã tháo nguồn**: $Q$ giữ nguyên, nên $V$ giảm $K$ lần.
- **Vẫn nối nguồn**: $V$ giữ nguyên, nên $Q$ tăng $K$ lần.` },
      { h: 'Dùng ở đâu: siêu tụ và DRAM', m: r`- **Siêu tụ** giữ điện tích ngay trên bề mặt điện cực, không cần phản ứng hóa học. Nên sạc xả rất nhanh, bền, nhưng chứa được ít năng lượng hơn pin cùng khối lượng. Hợp với việc thu năng lượng phanh và tăng tốc.
- **DRAM** dùng một tụ tí hon cho mỗi bit: có điện là 1, không có điện là 0. Tụ rò điện nên phải nạp lại liên tục, gọi là refresh.` },
    ] },
    mg: { hook: 'Từ trường chỉ đẩy điện tích đang chạy, và luôn đẩy ngang. Vì vậy nó bẻ cong đường bay chứ không làm hạt nhanh lên.', p: [
      { h: 'Lực Lorentz', f: 'lorentz', m: r`$$\vec F = q(\vec E + \vec v\times\vec B)$$ Phần $q\vec E$ là lực điện, phần $q\vec v\times\vec B$ là lực từ, độ lớn $|q|vB\sin\varphi$ với $\varphi$ là góc giữa $\vec v$ và $\vec B$.

- Đứng yên thì lực từ bằng 0. Bay song song với $\vec B$ thì cũng bằng 0.
- Hướng: xòe bàn tay phải, bốn ngón từ $\vec v$ gập về $\vec B$, ngón cái chỉ lực lên điện tích **dương**. Điện tích âm thì ngược lại.` },
      { h: 'So sánh nhanh', m: r`| | Lực điện | Lực từ |
|---|---|---|
| Hạt đứng yên | Có | Không |
| Hạt đang chạy | Có | Có, trừ khi chạy song song $\vec B$ |
| Hướng | Dọc theo $\vec E$ | Vuông góc với cả $\vec v$ và $\vec B$ |
| Đổi tốc độ | Được | Không, vì không sinh công |` },
      { h: 'Bay vòng tròn và máy khối phổ', f: 'khoi', m: r`Hạt bay vuông góc với $\vec B$ thì lực từ luôn chỉ vào tâm, nên hạt chạy tròn đều. Định luật II Newton: $$|q|vB = \frac{mv^2}{r}\;\Rightarrow\; r = \frac{mv}{|q|B}$$

Biết $q$, $v$, $B$ rồi đo $r$ là ra khối lượng: $m = \dfrac{|q|Br}{v}$. Đó là cách cân một ion mà không cần cái cân.` },
      { h: 'Hai người quan sát', m: r`Người đứng ở phòng thí nghiệm thấy điện tích đang chạy, nên nói: có **lực từ**.

Người chạy cùng với điện tích thấy nó đứng yên, nên với họ lực từ bằng 0. Nhưng hạt vẫn bị lệch, vậy họ phải kết luận là có **điện trường**, cỡ $\vec E' \approx \vec v\times\vec B$.

Cả hai đều đúng. Điện trường và từ trường là hai mặt của một thứ, chia phần thế nào tùy người nhìn.` },
      { h: 'Dòng điện sinh ra từ trường', m: r`- Quanh dây thẳng dài: $B = \dfrac{\mu_0I}{2\pi r}$. Ra xa gấp đôi thì yếu đi một nửa.
- Trong lòng ống dây: $B = \mu_0nI$, với $n$ là số vòng trên mỗi mét.
- Đặt dây có dòng điện vào từ trường thì dây bị đẩy: $F = ILB\sin\varphi$.
- Hai dây song song, dòng **cùng chiều thì hút nhau**, ngược chiều thì đẩy nhau.` },
      { h: 'Chu kỳ quay', x: 1, m: r`$T = \dfrac{2\pi m}{|q|B}$. Không có $v$ trong đó: hạt chạy nhanh thì vòng rộng hơn, nhưng thời gian một vòng vẫn thế. Máy gia tốc cyclotron chạy được nhờ điều này.` },
    ] },
    nd: { hook: 'Cả phần này là một cuốn sổ thu chi năng lượng. Nhiệt vào là thu, công sinh ra là chi, nội năng là tiền còn trong ví.', p: [
      { h: 'Định luật I', f: 'so', m: r`$$\Delta U = Q - W$$
- $Q > 0$ khi khí **nhận** nhiệt.
- $W > 0$ khi khí **giãn ra** và đẩy pít-tông.
- Với khí lý tưởng, $U$ chỉ phụ thuộc nhiệt độ: $\Delta U = nC_V\Delta T$. Nóng lên thì $U$ tăng.

> Slide trang 199–202 có chỗ viết $\Delta U = Q + W$, khi đó $W$ là công người ta làm **lên** khí. Phiếu bài tập dùng công do khí sinh ra. Khi viết bài, ghi rõ quy ước ngay dòng đầu.` },
      { h: 'Bốn quá trình', m: r`| Quá trình | Cái gì không đổi | Hệ quả |
|---|---|---|
| Đẳng tích | $V$ | $W = 0$, $Q = \Delta U$ |
| Đẳng áp | $p$ | $W = p(V_2 - V_1)$ |
| Đẳng nhiệt | $T$ | $\Delta U = 0$, $Q = W = nRT\ln\frac{V_2}{V_1}$ |
| Đoạn nhiệt | không trao đổi nhiệt | $Q = 0$, $W = -\Delta U$ |` },
      { h: 'Giãn đẳng nhiệt và giãn đoạn nhiệt', f: 'pv', m: r`Câu hay hỏi: tiền để sinh công lấy ở đâu?

- **Đẳng nhiệt**: nhiệt từ ngoài vào bao nhiêu thì đem sinh công bấy nhiêu. Ví không đổi nên $T$ không đổi.
- **Đoạn nhiệt**: không ai cho tiền, khí phải rút ví ra tiêu. $U$ giảm nên $T$ giảm.

Đường đoạn nhiệt **dốc hơn**, vì khi giãn thì áp suất giảm do thể tích tăng, lại giảm thêm do khí nguội đi.` },
      { h: 'Vì sao máy nén phải làm mát giữa chừng', f: 'nen', m: r`Nén đoạn nhiệt thì người ta đẩy công vào khí mà nhiệt không thoát được, nên khí nóng lên. Khí nóng có áp suất cao, càng khó nén tiếp.

Làm mát giữa hai cấp nén thì quá trình gần với đẳng nhiệt hơn: tốn ít công hơn, khí ra cũng bớt nóng.

Động cơ thì ngược lại. Lúc khí **giãn** để sinh công, để nhiệt thoát ra là phí. Vậy nên giãn thì giữ nhiệt, nén thì xả nhiệt.` },
      { h: 'Máy nhiệt', m: r`Máy lấy nhiệt $Q_H$ từ nguồn nóng, sinh công $W$, thải $Q_C$ ra nguồn lạnh. Hiệu suất: $$e = \frac{W}{Q_H} = 1 - \frac{Q_C}{Q_H}$$ Cao nhất có thể là máy Carnot: $e = 1 - \dfrac{T_C}{T_H}$, nhiệt độ phải đổi sang **Kelvin**.

Định luật II: không có máy nào chạy theo chu trình mà biến hết nhiệt thành công. Luôn phải thải bớt.` },
      { h: 'Đoạn nhiệt bằng công thức', x: 1, m: r`$pV^\gamma$ không đổi, hoặc $TV^{\gamma-1}$ không đổi, với $\gamma = C_p/C_V$. Khí đơn nguyên tử có $C_V = \tfrac32R$, $\gamma = 5/3$. Khí hai nguyên tử có $C_V = \tfrac52R$, $\gamma = 7/5$. Luôn có $C_p = C_V + R$.` },
    ] },
    kh: { hook: 'Hãy tưởng tượng hàng tỉ viên bi bay loạn xạ và đập vào thành hộp. Áp suất là tiếng gõ của chúng, nhiệt độ là độ hăng của chúng.', p: [
      { h: 'Phương trình trạng thái', m: r`$$pV = nRT = NkT$$ $n$ là số mol, $N$ là số phân tử. $T$ luôn tính bằng **Kelvin**: $T = t + 273$. Quên đổi là lỗi mất điểm hay gặp nhất của chương này.` },
      { h: 'Bốn giả thiết của mô hình', m: r`1. Rất nhiều phân tử giống nhau, ở xa nhau so với kích thước của chúng.
2. Chuyển động hỗn loạn theo mọi hướng.
3. Không hút, không đẩy nhau, trừ lúc va chạm.
4. Va chạm đàn hồi, không mất năng lượng. Va vào thành thì sinh ra áp suất.` },
      { h: 'Nhiệt độ thật ra là gì', m: r`$$\tfrac12 m\,\overline{v^2} = \tfrac32kT$$ Nhiệt độ đo **động năng tịnh tiến trung bình** của một phân tử. Hai khí khác nhau ở cùng nhiệt độ thì động năng trung bình bằng nhau, nên phân tử nhẹ phải bay nhanh hơn.` },
      { h: 'Vì sao có nhiều tốc độ khác nhau', f: 'maxwell', m: r`Phân tử va nhau liên tục, đứa được thêm năng lượng, đứa mất bớt. Tổng thì cố định, nhưng có vô số cách chia. Vì vậy tốc độ trải thành một đường cong liên tục, gọi là phân bố Maxwell.

Ba tốc độ cần nhớ, theo thứ tự tăng dần: $v_{mp} < v_{avg} < v_{rms}$. Hệ số trước $\sqrt{kT/m}$ là 1,41; 1,60; 1,73. Đường cong có cái đuôi dài bên phải nên trung bình bị kéo lên cao hơn đỉnh.` },
      { h: 'Khí thoát qua lỗ nhỏ', f: 'lo', m: r`Số phân tử thoát ra mỗi giây trên mỗi đơn vị diện tích: $$\Phi = \tfrac14 n\,v_{avg}$$ Ở đây $n$ là số phân tử trong mỗi mét khối. Hai khí cùng $T$ và cùng $n$ thì khí nhẹ thoát nhanh hơn, tỉ lệ $\sqrt{M_2/M_1}$. Vì thế người ta dò chỗ rò bằng **heli**.

Chỉ biết áp suất thì chưa đủ. Vì $n = p/kT$ nên $\Phi = \dfrac{p}{\sqrt{2\pi mkT}}$: cùng áp suất mà khác nhiệt độ hay khác loại khí thì dòng thoát ra vẫn khác.` },
    ] },
    vd: { hook: 'Trong kim loại, electron đi lại tự do. Còn điện trường thì chúng còn chạy. Khi chúng đứng yên hẳn, điện trường bên trong phải bằng 0.', p: [
      { h: 'Điện tích và điện trường', m: r`Hai điện tích cùng dấu đẩy nhau, trái dấu hút nhau: $$F = \frac{k|q_1q_2|}{r^2},\quad k = 9\times10^9$$ Điện trường là lực tính cho mỗi culông: $E = F/q$. Quanh một điện tích điểm $E = \dfrac{k|q|}{r^2}$, hướng ra xa điện tích dương và hướng vào điện tích âm. Ra xa gấp đôi thì yếu đi **bốn lần**.` },
      { h: 'Vật dẫn cân bằng tĩnh điện', f: 'vatdan', m: r`Cân bằng nghĩa là điện tích không chạy nữa. Từ đó suy ra hết:

- Bên trong $E = 0$. Nếu khác 0 thì electron còn chạy.
- Điện tích thừa nằm hết ở **mặt ngoài**.
- Tại mặt, $\vec E$ **vuông góc** với mặt. Nếu nghiêng thì phần nằm dọc theo mặt sẽ kéo điện tích trượt đi.
- Đầu nhọn có nhiều điện tích hơn, điện trường mạnh hơn.` },
      { h: 'Định luật Gauss và E = σ/ε₀', f: 'hop', m: r`Gauss nói: tổng điện trường xuyên ra khỏi một mặt kín chỉ phụ thuộc điện tích bên trong. $$\oint\vec E\cdot d\vec A = \frac{Q_{\text{trong}}}{\varepsilon_0}$$

Áp dụng cho hộp trụ nhỏ như hình:

1. Nắp dưới ở trong kim loại, $E = 0$, không có gì xuyên qua.
2. Mặt bên song song với $\vec E$, cũng bằng 0.
3. Chỉ còn nắp trên: $EA$. Điện tích bên trong hộp là $\sigma A$.
4. $EA = \dfrac{\sigma A}{\varepsilon_0}$, vậy $E = \dfrac{\sigma}{\varepsilon_0}$.` },
      { h: 'Lồng Faraday', f: 'long', m: r`Đặt hộp kim loại vào điện trường, điện tích tự do dồn về hai phía cho tới khi điện trường bên trong bằng 0. Vì vậy:

- **Phòng chụp MRI** bọc kim loại để sóng radio bên ngoài không lọt vào làm nhiễu ảnh.
- **Máy bay** bị sét đánh thì dòng điện chạy trên vỏ, người bên trong an toàn.
- **Thiết bị điện tử** có vỏ kim loại để chống nhiễu.

Lưới cũng được, miễn lỗ nhỏ hơn nhiều so với bước sóng.` },
      { h: 'Vài điện trường tính bằng Gauss', x: 1, m: r`- Dây dài tích điện: $E = \dfrac{\lambda}{2\pi\varepsilon_0r}$.
- Tấm phẳng rất rộng, cách điện: $E = \dfrac{\sigma}{2\varepsilon_0}$. Chỉ bằng nửa so với mặt vật dẫn, vì điện trường tỏa ra cả hai phía.
- Vỏ cầu tích điện đều: bên trong $E = 0$, bên ngoài giống như mọi điện tích dồn về tâm.` },
    ] },
    dt: { hook: 'Điện thế giống độ cao trên bản đồ. Biết độ cao mọi chỗ thì biết hòn bi sẽ lăn về đâu.', p: [
      { h: 'Công, thế năng và điện thế', m: r`$$W_{a\to b} = -\Delta U = -q_0\Delta V$$ Dấu trừ nói rằng: lực điện sinh công dương thì thế năng **giảm**, giống hòn đá rơi thì độ cao giảm.

Điện thế là thế năng tính cho mỗi culông: $V = U/q_0$, đơn vị vôn. Quanh điện tích điểm: $V = \dfrac{kq}{r}$, chỉ có $r$, không bình phương.` },
      { h: 'Từ điện thế ra điện trường', f: 'doi', m: r`$$E_x = -\frac{\partial V}{\partial x}\qquad \vec E = -\nabla V$$ $\nabla V$ là độ dốc. Điện trường chỉ về phía $V$ **giảm nhanh nhất**, độ lớn bằng độ dốc.

Trường hợp hay dùng nhất là hai bản phẳng: $E = V/d$.` },
      { h: 'So sánh E và V', m: r`| | Điện trường $\vec E$ | Điện thế $V$ |
|---|---|---|
| Loại | Vectơ, có hướng | Số, không có hướng |
| Đơn vị | V/m hoặc N/C | V |
| Nhiều điện tích | Cộng vectơ, phải chiếu | Cộng số bình thường |

Vì cộng số dễ hơn, người ta tính $V$ trước rồi lấy đạo hàm để ra $\vec E$.` },
      { h: 'Vật dẫn là khối đẳng thế', m: r`Bên trong $E = 0$, trên mặt không có thành phần dọc theo mặt. Vậy đẩy một điện tích đi giữa hai điểm bất kỳ của vật dẫn không tốn công, $\Delta V = 0$. Cả khối kim loại có **cùng một điện thế**.` },
      { h: 'Điện tim và màn hình cảm ứng', m: r`- **ECG, EEG**: tim và não tạo ra dòng ion nhỏ, làm điện thế trên da thay đổi. Dán điện cực ở vài chỗ rồi đo **hiệu điện thế** giữa chúng theo thời gian là biết tim, não đang hoạt động ra sao.
- **Màn hình điện dung**: ngón tay là vật dẫn, chạm vào thì **điện dung tại chỗ đó thay đổi**. Lưới điện cực dò xem chỗ nào đổi. Nó không đo điện thế của cơ thể.` },
      { h: 'Lớp oxit trong transistor', f: 'oxit', m: r`Điện trường trong lớp oxit là $E = V/d$. Lớp càng mỏng thì $E$ càng lớn, dù điện áp nhỏ.

- $E$ lớn: electron chui xuyên qua (tunnelling), sinh **dòng rò**.
- $E$ quá lớn: lớp oxit bị **đánh thủng**, hỏng linh kiện.
- Cách chữa: dùng chất có hằng số điện môi cao (high-k). Vì $C = K\varepsilon_0A/d$, tăng $K$ thì làm lớp dày hơn mà điện dung vẫn giữ nguyên.` },
    ] },
    cu: { hook: 'Từ trường đứng yên thì không có gì xảy ra. Từ trường qua vòng dây thay đổi thì có dòng điện. Máy phát điện chạy bằng ý này.', p: [
      { h: 'Từ thông và định luật Faraday', f: 'thanh', m: r`Từ thông là lượng từ trường chui qua vòng dây: $\Phi_B = BA\cos\varphi$, với $\varphi$ là góc giữa $\vec B$ và **pháp tuyến** của vòng. $$\mathcal{E} = -N\frac{d\Phi_B}{dt}$$ Chỉ sự **thay đổi** mới đáng kể: đổi $B$, đổi diện tích, hoặc xoay vòng dây.

Thanh dài $L$ chạy vuông góc với $\vec B$ thì $\mathcal{E} = BLv$.` },
      { h: 'Định luật Lenz', m: r`Dòng cảm ứng luôn **chống lại sự thay đổi** đã sinh ra nó. Từ thông đang tăng thì nó tạo từ trường ngược lại, đang giảm thì nó bù thêm. Dấu trừ trong công thức nói đúng điều đó.` },
      { h: 'Hai loại điện trường', f: 'haitruong', m: r`| | Trường tĩnh điện | Trường cảm ứng |
|---|---|---|
| Do đâu | Điện tích đứng yên | Từ trường thay đổi |
| Đường sức | Từ dương sang âm | Vòng khép kín |
| Đi hết một vòng | $\oint\vec E\cdot d\vec l = 0$ | $\oint\vec E\cdot d\vec l = -\dfrac{d\Phi_B}{dt}$ |
| Bảo toàn | Có | Không |
| Có điện thế $V$ | Có | Không |` },
      { h: 'Vì sao trường cảm ứng không bảo toàn', m: r`Trường bảo toàn thì đi một vòng về chỗ cũ, tổng công phải bằng 0. Faraday nói $\oint\vec E\cdot d\vec l = -\dfrac{d\Phi_B}{dt}$, từ thông đang đổi nên vế phải khác 0. Đi một vòng mà lời hoặc lỗ năng lượng thì không thể gán cho mỗi điểm một "độ cao" cố định. Vậy nên không có $V$.` },
      { h: 'Phanh điện từ', f: 'phanh', m: r`1. Tấm kim loại chạy qua vùng từ trường, từ thông qua từng mảng của nó thay đổi.
2. Có suất điện động, sinh ra các dòng xoáy trong tấm: **dòng Foucault**.
3. Theo Lenz, lực từ lên các dòng này kéo ngược lại chuyển động.

$B$ mạnh hơn hoặc chạy nhanh hơn thì phanh mạnh hơn. Ở tốc độ vừa phải $F$ tỉ lệ với $B^2v$. Gần dừng thì $v$ nhỏ, lực gần bằng 0, nên vẫn cần phanh ma sát để dừng hẳn.

Năng lượng đi đâu? Phanh Foucault biến động năng thành **nhiệt** trong tấm kim loại. Phanh tái sinh trên xe điện biến động năng thành **điện nạp lại pin**.` },
      { h: 'Máy phát điện', x: 1, m: r`Cuộn $N$ vòng quay đều trong từ trường: $\mathcal{E} = NBA\omega\sin\omega t$. Lớn nhất là $NBA\omega$.` },
    ] },
    rl: { hook: 'Điện tích trong mạch RLC lắc qua lắc lại y như vật nặng gắn lò xo. Hiểu cái lò xo là hiểu cái mạch.', p: [
      { h: 'Hai hệ, một phương trình', f: 'doirlc', m: r`Mạch: cộng điện áp cả vòng bằng 0, với $i = \dfrac{dq}{dt}$. $$L\frac{d^2q}{dt^2} + R\frac{dq}{dt} + \frac{q}{C} = 0$$ Lò xo có cản: định luật II Newton. $$m\frac{d^2x}{dt^2} + b\frac{dx}{dt} + kx = 0$$` },
      { h: 'Bảng tương ứng', m: r`| Mạch điện | Cơ học | Vai trò |
|---|---|---|
| $L$ | khối lượng $m$ | quán tính, giữ năng lượng từ $\tfrac12Li^2$ |
| $1/C$ | độ cứng $k$ | kéo về, tụ giữ năng lượng điện $\dfrac{q^2}{2C}$ |
| $R$ | hệ số cản $b$ | làm mất năng lượng thành nhiệt |
| $q$ | vị trí $x$ | |
| $i$ | vận tốc $v$ | |

Không có $R$ thì dao động mãi với $\omega_0 = \dfrac{1}{\sqrt{LC}}$. Có $R$ thì biên độ nhỏ dần.` },
      { h: 'Hệ số phẩm chất Q', f: 'tatdan', m: r`$$Q = \frac{\omega_0L}{R} = \frac{1}{R}\sqrt{\frac LC} = \frac{\omega_0}{\Delta\omega}$$ $Q$ cho biết mạch giữ năng lượng tốt cỡ nào. Trong công thức này $Q$ là hệ số phẩm chất, không phải điện tích.

- **Q cao**: mất ít năng lượng, rung lâu, dải tần hẹp, chọn đúng một đài. Đổi lại phản ứng chậm.
- **Q thấp**: tắt nhanh, dải tần rộng, phản ứng nhanh.

Máy thu radio và mạch của máy tính lượng tử cần $Q$ cao. Đường truyền dữ liệu nhanh như 5G cần dải tần rộng, nên $Q$ vừa phải.` },
      { h: 'Mạch điện xoay chiều', m: r`Cuộn cảm cản dòng tần số cao, tụ cản dòng tần số thấp: $$X_L = \omega L\qquad X_C = \frac{1}{\omega C}$$ Tổng trở của mạch nối tiếp: $Z = \sqrt{R^2 + (X_L - X_C)^2}$ và $V = IZ$.

Khi $X_L = X_C$ thì **cộng hưởng**: $Z = R$ là nhỏ nhất, dòng điện lớn nhất.` },
      { h: 'Sóng điện từ và mạch RL', x: 1, m: r`- Sóng điện từ chạy với $c = 3\times10^8$ m/s, $c = f\lambda$, và $E = cB$.
- Mạch có cuộn cảm và điện trở thì dòng tăng dần, hằng số thời gian $\tau = L/R$.
- Suất điện động tự cảm: $\mathcal{E} = -L\dfrac{di}{dt}$.` },
    ] },
  });

  /* Công thức: [mã, tên, công thức, nghĩa ký hiệu và đơn vị, dùng khi nào, 1 nếu là công thức cốt lõi]. Thêm mới thì ghi mã mới, không đổi mã cũ. */
  STUDY.formulas('PH1026', {
    mc: [
      ['mc1', 'Định luật Ohm', r`V = IR`, r`$V$ (V), $I$ (A), $R$ (Ω)`, 'Biết hai trong ba thứ: hiệu điện thế, dòng điện, điện trở.', 1],
      ['mc2', 'Điện trở nối tiếp', r`R = R_1 + R_2`, 'Các điện trở có cùng dòng điện.', 'Các điện trở mắc nối đuôi nhau, tìm điện trở chung.', 1],
      ['mc3', 'Điện trở song song', r`\frac1R = \frac1{R_1} + \frac1{R_2}`, 'Các điện trở có cùng hiệu điện thế.', 'Các điện trở chung hai đầu, tìm điện trở chung.', 1],
      ['mc4', 'Công suất điện', r`P = VI = I^2R = \frac{V^2}{R}`, r`$P$ (W)`, 'Tìm điện trở tỏa bao nhiêu nhiệt mỗi giây.', 1],
      ['mc5', 'Nguồn có điện trở trong', r`V_{ab} = \mathcal{E} - Ir`, r`$\mathcal{E}$ suất điện động (V), $r$ điện trở trong (Ω)`, 'Tìm hiệu điện thế hai cực của pin khi đang có dòng chạy.'],
      ['mc6', 'Điện trở của dây', r`R = \frac{\rho L}{A}`, r`$\rho$ (Ω·m), $L$ chiều dài (m), $A$ tiết diện (m²)`, 'Đề cho chiều dài và đường kính dây.'],
      ['mc7', 'Hằng số thời gian RC', r`\tau = RC`, r`$\tau$ (s). Sau $\tau$ tụ sạc được 63%.`, 'Tụ sạc hoặc xả qua điện trở, hỏi nhanh hay chậm.'],
    ],
    tu: [
      ['tu1', 'Điện dung', r`C = \frac{Q}{V}`, r`$C$ (F), $Q$ (C), $V$ (V)`, 'Biết tụ và hiệu điện thế, tìm điện tích trên bản.', 1],
      ['tu2', 'Tụ phẳng', r`C = \frac{K\varepsilon_0A}{d}`, r`$A$ diện tích bản (m²), $d$ khoảng cách (m), $K = 1$ nếu là không khí, $\varepsilon_0 = 8{,}85\times10^{-12}$`, 'Đề cho kích thước hai bản tụ.', 1],
      ['tu3', 'Năng lượng của tụ', r`U = \tfrac12CV^2 = \frac{Q^2}{2C}`, r`$U$ (J)`, 'Hỏi tụ đang giữ bao nhiêu năng lượng.', 1],
      ['tu4', 'Mật độ năng lượng điện trường', r`u = \tfrac12\varepsilon_0E^2`, r`$u$ (J/m³), $E$ (V/m)`, 'Hỏi năng lượng trong mỗi mét khối của điện trường.', 1],
      ['tu5', 'Tụ song song', r`C = C_1 + C_2`, 'Các tụ có cùng hiệu điện thế.', 'Các tụ chung hai đầu, tìm điện dung chung.'],
      ['tu6', 'Tụ nối tiếp', r`\frac1C = \frac1{C_1} + \frac1{C_2}`, 'Các tụ có cùng điện tích.', 'Các tụ mắc nối đuôi nhau, tìm điện dung chung.'],
    ],
    mg: [
      ['mg1', 'Lực Lorentz', r`\vec F = q(\vec E + \vec v\times\vec B)`, r`$B$ (T), $v$ (m/s). Lực từ có độ lớn $|q|vB\sin\varphi$.`, 'Hạt mang điện bay trong vùng có cả điện trường và từ trường.', 1],
      ['mg2', 'Bán kính quỹ đạo tròn', r`r = \frac{mv}{|q|B}`, r`$m$ (kg), $r$ (m)`, 'Hạt bay vuông góc với từ trường, hoặc bài máy khối phổ.', 1],
      ['mg3', 'Lực từ lên dây dẫn', r`F = ILB\sin\varphi`, r`$L$ chiều dài dây (m), $\varphi$ góc giữa dây và $\vec B$`, 'Dây có dòng điện đặt trong từ trường.', 1],
      ['mg4', 'Từ trường của dây thẳng dài', r`B = \frac{\mu_0I}{2\pi r}`, r`$\mu_0 = 4\pi\times10^{-7}$, $r$ khoảng cách tới dây`, 'Tìm từ trường ở gần một dây dài.', 1],
      ['mg5', 'Từ trường trong ống dây', r`B = \mu_0nI`, r`$n$ số vòng trên mỗi mét`, 'Tìm từ trường trong lòng một cuộn dây dài.'],
      ['mg6', 'Chu kỳ quay trong từ trường', r`T = \frac{2\pi m}{|q|B}`, 'Không phụ thuộc tốc độ.', 'Hỏi hạt quay một vòng mất bao lâu.'],
      ['mg7', 'Bộ chọn vận tốc', r`v = \frac EB`, 'Lực điện và lực từ triệt tiêu nhau.', 'Hạt đi thẳng qua vùng có điện trường vuông góc từ trường.'],
    ],
    nd: [
      ['nd1', 'Định luật I', r`\Delta U = Q - W`, r`$Q > 0$ khi khí nhận nhiệt, $W > 0$ khi khí giãn ra`, 'Biết hai trong ba thứ: nhiệt, công, nội năng.', 1],
      ['nd2', 'Nội năng khí lý tưởng', r`\Delta U = nC_V\Delta T`, r`$C_V = \tfrac32R$ đơn nguyên tử, $\tfrac52R$ hai nguyên tử, $R = 8{,}314$`, 'Biết nhiệt độ thay đổi, tìm nội năng thay đổi.', 1],
      ['nd3', 'Công đẳng áp', r`W = p(V_2 - V_1)`, r`$p$ (Pa), $V$ (m³)`, 'Khí giãn ra ở áp suất không đổi.', 1],
      ['nd4', 'Công đẳng nhiệt', r`W = nRT\ln\frac{V_2}{V_1}`, r`$T$ (K). Khi đó $\Delta U = 0$ nên $Q = W$.`, 'Khí giãn ra ở nhiệt độ không đổi.', 1],
      ['nd5', 'Hiệu suất máy nhiệt', r`e = \frac{W}{Q_H} = 1 - \frac{Q_C}{Q_H}`, r`$Q_H$ nhiệt nhận từ nguồn nóng, $Q_C$ nhiệt thải ra`, 'Biết nhiệt nhận và nhiệt thải của động cơ.', 1],
      ['nd6', 'Hiệu suất Carnot', r`e = 1 - \frac{T_C}{T_H}`, 'Nhiệt độ tính bằng Kelvin.', 'Hỏi hiệu suất cao nhất giữa hai nhiệt độ.', 1],
      ['nd7', 'Quá trình đoạn nhiệt', r`pV^\gamma = \text{const}`, r`$\gamma = C_p/C_V$, và $TV^{\gamma-1}$ cũng không đổi`, 'Khí giãn hoặc nén mà không trao đổi nhiệt.'],
      ['nd8', 'Nhiệt dung đẳng áp', r`C_p = C_V + R`, 'Đẳng áp tốn nhiệt hơn vì còn phải sinh công.', 'Tìm nhiệt của quá trình đẳng áp.'],
    ],
    kh: [
      ['kh1', 'Phương trình trạng thái', r`pV = nRT`, r`$p$ (Pa), $V$ (m³), $T$ (K), $R = 8{,}314$`, 'Khí có áp suất, thể tích, nhiệt độ. Tìm một thứ còn thiếu.', 1],
      ['kh2', 'Động năng trung bình', r`\tfrac12m\overline{v^2} = \tfrac32kT`, r`$k = 1{,}38\times10^{-23}$ J/K`, 'Hỏi ý nghĩa của nhiệt độ, hoặc động năng của một phân tử.', 1],
      ['kh3', 'Tốc độ căn quân phương', r`v_{rms} = \sqrt{\frac{3RT}{M}}`, r`$M$ khối lượng mol tính bằng **kg/mol**`, 'Tính tốc độ dùng cho động năng và áp suất.', 1],
      ['kh4', 'Tốc độ có xác suất lớn nhất', r`v_{mp} = \sqrt{\frac{2RT}{M}}`, r`Đỉnh của đường cong Maxwell. Còn $v_{avg} = \sqrt{8RT/\pi M}$.`, 'Hỏi tốc độ ở đỉnh đường cong Maxwell.'],
      ['kh5', 'Dòng khí thoát qua lỗ nhỏ', r`\Phi = \tfrac14nv_{avg} = \frac{p}{\sqrt{2\pi mkT}}`, r`$n$ số phân tử trong 1 m³, $\Phi$ số phân tử qua 1 m² mỗi giây`, 'Khí rò qua lỗ rất nhỏ.'],
    ],
    vd: [
      ['vd1', 'Định luật Coulomb', r`F = \frac{k|q_1q_2|}{r^2}`, r`$k = 9\times10^9$`, 'Lực giữa hai điện tích điểm.', 1],
      ['vd2', 'Điện trường của điện tích điểm', r`E = \frac{k|q|}{r^2}`, r`$E$ (N/C hoặc V/m)`, 'Điện trường ở cách một điện tích một khoảng cho trước.', 1],
      ['vd3', 'Lực điện', r`\vec F = q\vec E`, r`$q < 0$ thì lực ngược chiều $\vec E$`, 'Biết điện trường, tìm lực lên điện tích đặt ở đó.', 1],
      ['vd4', 'Định luật Gauss', r`\oint\vec E\cdot d\vec A = \frac{Q_{\text{trong}}}{\varepsilon_0}`, 'Chỉ tính điện tích nằm trong mặt kín.', 'Hỏi thông lượng qua mặt kín, hoặc vật có dạng đối xứng.', 1],
      ['vd5', 'Điện trường sát mặt vật dẫn', r`E = \frac{\sigma}{\varepsilon_0}`, r`$\sigma$ điện tích trên mỗi m² (C/m²)`, 'Tìm điện trường ngay bên ngoài một mặt kim loại.', 1],
      ['vd6', 'Điện trường của dây dài', r`E = \frac{\lambda}{2\pi\varepsilon_0r}`, r`$\lambda$ điện tích trên mỗi mét`, 'Dây dài tích điện đều.'],
    ],
    dt: [
      ['dt1', 'Công, thế năng, điện thế', r`W_{a\to b} = -\Delta U = -q\Delta V`, 'Lực điện sinh công dương thì thế năng giảm.', 'Điện tích đi từ điểm này sang điểm kia, hỏi công.', 1],
      ['dt2', 'Điện thế của điện tích điểm', r`V = \frac{kq}{r}`, r`Giữ dấu của $q$. Chỉ có $r$, không bình phương.`, 'Điện thế ở cách một điện tích một khoảng cho trước.', 1],
      ['dt3', 'Điện trường từ điện thế', r`E_x = -\frac{\partial V}{\partial x}`, r`Dạng đầy đủ $\vec E = -\nabla V$`, 'Đề cho hàm V(x), hỏi điện trường.', 1],
      ['dt4', 'Điện trường đều giữa hai bản', r`E = \frac Vd`, r`$d$ khoảng cách hai bản (m)`, 'Hai bản phẳng song song, hoặc lớp oxit mỏng.', 1],
      ['dt5', 'Thế năng hai điện tích', r`U = \frac{kq_1q_2}{r}`, 'Cùng dấu thì dương, trái dấu thì âm.', 'Năng lượng tương tác giữa hai điện tích.'],
    ],
    cu: [
      ['cu1', 'Từ thông', r`\Phi_B = BA\cos\varphi`, r`$\Phi_B$ (Wb), $\varphi$ góc giữa $\vec B$ và pháp tuyến`, 'Hỏi lượng từ trường xuyên qua một vòng dây.', 1],
      ['cu2', 'Định luật Faraday', r`\mathcal{E} = -N\frac{d\Phi_B}{dt}`, r`$N$ số vòng, $\mathcal{E}$ (V)`, 'Từ thông thay đổi, tìm suất điện động.', 1],
      ['cu3', 'Thanh chuyển động', r`\mathcal{E} = BLv`, r`$\vec B$, thanh và $\vec v$ vuông góc nhau`, 'Thanh kim loại trượt trong từ trường.', 1],
      ['cu4', 'Điện trường cảm ứng', r`\oint\vec E\cdot d\vec l = -\frac{d\Phi_B}{dt}`, 'Khác 0 nên trường này không bảo toàn.', 'Chứng minh điện trường cảm ứng không bảo toàn.', 1],
      ['cu5', 'Máy phát điện', r`\mathcal{E} = NBA\omega\sin\omega t`, r`$\omega$ tốc độ quay (rad/s)`, 'Cuộn dây quay đều trong từ trường.'],
    ],
    rl: [
      ['rl1', 'Phương trình mạch RLC', r`L\frac{d^2q}{dt^2} + R\frac{dq}{dt} + \frac qC = 0`, r`Giống $m\ddot x + b\dot x + kx = 0$`, 'Viết phương trình dao động của mạch không có nguồn.', 1],
      ['rl2', 'Tần số góc riêng', r`\omega_0 = \frac{1}{\sqrt{LC}}`, r`$f_0 = \omega_0/2\pi$`, 'Tìm tần số cộng hưởng của mạch.', 1],
      ['rl3', 'Hệ số phẩm chất', r`Q = \frac{\omega_0L}{R} = \frac{\omega_0}{\Delta\omega}`, r`$\Delta\omega$ độ rộng dải cộng hưởng`, 'Hỏi mạch chọn lọc tần số tốt hay kém, tắt nhanh hay chậm.', 1],
      ['rl4', 'Năng lượng của cuộn cảm', r`U = \tfrac12LI^2`, r`$L$ (H), $I$ (A)`, 'Hỏi cuộn cảm đang giữ bao nhiêu năng lượng.', 1],
      ['rl5', 'Cảm kháng và dung kháng', r`X_L = \omega L,\quad X_C = \frac1{\omega C}`, 'Đơn vị Ω.', 'Cuộn cảm hoặc tụ trong mạch xoay chiều.'],
      ['rl6', 'Tổng trở', r`Z = \sqrt{R^2 + (X_L - X_C)^2}`, r`$V = IZ$. Cộng hưởng thì $Z = R$.`, 'Mạch xoay chiều có đủ R, L, C nối tiếp.'],
      ['rl7', 'Suất điện động tự cảm', r`\mathcal{E} = -L\frac{di}{dt}`, 'Dòng thay đổi càng nhanh thì càng lớn.', 'Dòng điện qua cuộn cảm đang thay đổi.'],
      ['rl8', 'Sóng điện từ', r`c = f\lambda,\quad E = cB`, r`$c = 3\times10^8$ m/s`, 'Biết tần số, tìm bước sóng.'],
    ],
  });

  /* Khung trả lời lý thuyết. Mỗi chủ đề ba ý a, b, c theo Question A và B của thầy, ==...== là từ khóa cần thuộc.
     Mỗi dòng: [câu viết vào bài, giải thích tiếng Việt]. */
  STUDY.theory('PH1026', {
    tu: [
      { q: 'Suy ra mật độ năng lượng điện trường từ năng lượng của tụ phẳng', en: 'Derive the energy density of the electric field from the energy stored in the capacitor.', p: [
        [r`The energy stored in the capacitor is $U = \tfrac12CV^2$.`, 'Năng lượng của tụ.'],
        [r`For a ==parallel-plate== capacitor in vacuum, $C = \varepsilon_0A/d$ and $V = Ed$.`, 'Tụ phẳng, chân không.'],
        [r`Substituting: $U = \tfrac12\varepsilon_0E^2(Ad)$.`, 'Thay C và V vào.'],
        [r`$Ad$ is the ==volume between the plates==, so $u = \dfrac{U}{Ad} = \tfrac12\varepsilon_0E^2$.`, 'Chia cho thể tích giữa hai bản.'] ] },
      { q: 'Ý nghĩa của mật độ năng lượng. Vì sao nói năng lượng nằm trong điện trường?', en: 'Explain the physical meaning of the energy density and why the energy is stored in the field.', p: [
        ['Energy density is the ==energy per unit volume== of the field, in J/m³.', 'Năng lượng trong mỗi mét khối điện trường.'],
        [r`It depends ==only on E==, not on the size of the plates.`, 'Công thức cuối không còn A và d.'],
        ['The field fills the space between the plates, so the energy is stored ==in the field==.', 'Chỗ nào có điện trường thì chỗ đó có năng lượng.'],
        ['The same formula holds for ==any electric field== in vacuum.', 'Không cần có tụ, sóng điện từ cũng mang năng lượng như vậy.'] ] },
      { q: 'So sánh siêu tụ với pin sạc. Tụ lưu bit trong DRAM thế nào?', en: 'Compare supercapacitors with batteries, and explain how a DRAM cell stores a bit.', p: [
        ['A supercapacitor stores energy ==electrostatically==, as charge on the electrode surfaces.', 'Chỉ dồn điện tích lên bề mặt.'],
        ['A battery stores energy ==chemically==, and the reactions are slower.', 'Pin phải chờ phản ứng hóa học.'],
        ['So a supercapacitor charges and discharges ==much faster==, but has a ==lower energy density==.', 'Nhanh hơn nhưng chứa ít hơn.'],
        ['It suits short bursts of power: ==regenerative braking== and acceleration.', 'Thu năng lượng lúc phanh, xả ra lúc tăng tốc.'],
        ['In DRAM, a ==charged== capacitor is 1 and an ==uncharged== one is 0. A transistor is the switch.', 'Mỗi bit là một tụ và một công tắc.'],
        ['The charge leaks, so the cell must be ==refreshed== regularly.', 'Tụ rò nên phải nạp lại liên tục.'] ] },
    ],
    mg: [
      { q: 'Viết lực Lorentz. So sánh tác dụng của điện trường và từ trường lên hạt đứng yên và hạt chuyển động', en: 'State the Lorentz force. Compare the effects of E and B on stationary and moving charges.', p: [
        [r`$\vec F = q(\vec E + \vec v\times\vec B)$.`, 'Lực điện cộng lực từ.'],
        ['The electric force acts on ==both stationary and moving== charges, along the field.', 'Đứng yên hay chạy đều bị đẩy, dọc theo E.'],
        ['The magnetic force acts ==only on moving== charges, ==perpendicular== to both v and B.', 'Chỉ hạt đang chạy, và đẩy ngang.'],
        ['The magnetic force does ==no work==: it changes the direction, not the speed.', 'Lực vuông góc vận tốc nên không sinh công.'] ] },
      { q: 'Hai người quan sát, một đứng yên và một chạy cùng hạt, mô tả lực khác nhau ra sao?', en: 'How do a laboratory observer and an observer moving with the particle describe the force?', p: [
        [r`The laboratory observer sees a moving charge, so there is a ==magnetic force== $q\vec v\times\vec B$.`, 'Người đứng yên thấy lực từ.'],
        ['For the observer moving with the particle, the charge is ==at rest==, so the magnetic force is zero.', 'Người chạy cùng thấy v = 0.'],
        [r`The particle still accelerates, so this observer finds an ==electric field== $\vec E' \approx \vec v\times\vec B$.`, 'Hạt vẫn lệch, nên phải có điện trường.'],
        ['E and B are two parts of ==one electromagnetic field==. The split depends on the observer.', 'Hai mặt của một thứ, tùy người nhìn.'] ] },
      { q: 'Máy khối phổ: suy ra bán kính quỹ đạo và cách tìm khối lượng ion', en: 'Mass spectrometer: derive r in terms of m, q, v, B and explain how to find the mass.', p: [
        ['The force is always perpendicular to v, so the ion moves in ==uniform circular motion==.', 'Lực hướng tâm, chuyển động tròn đều.'],
        [r`Newton's second law: $|q|vB = \dfrac{mv^2}{r}$.`, 'Lực từ bằng khối lượng nhân gia tốc hướng tâm.'],
        [r`So $r = \dfrac{mv}{|q|B}$.`, 'Rút gọn một v.'],
        ['With the same q, v and B, a ==heavier ion== moves in a ==larger circle==.', 'Nặng hơn thì vòng rộng hơn.'],
        [r`Measure r, then calculate $m = \dfrac{|q|Br}{v}$. No balance is needed.`, 'Đo r rồi tính ra m.'] ] },
    ],
    nd: [
      { q: 'Phát biểu định luật I và quy ước dấu của Q, W, ΔU', en: 'State the First Law as an energy-accounting principle, with a clear sign convention.', p: [
        [r`$\Delta U = Q - W$: the change in internal energy equals the ==heat added== minus the ==work done by the gas==.`, 'Nội năng tăng bằng nhiệt nhận trừ công sinh ra.'],
        [r`$Q > 0$ when heat ==enters== the gas. $W > 0$ when the gas ==expands==.`, 'Ghi quy ước dấu ra giấy.'],
        [r`For an ideal gas, $\Delta U = nC_V\Delta T$ depends ==only on temperature==.`, 'Nóng lên thì ΔU dương.'],
        ['It is the law of ==conservation of energy==.', 'Bản chất là bảo toàn năng lượng.'] ] },
      { q: 'So sánh giãn đẳng nhiệt và giãn đoạn nhiệt của khí lý tưởng trên đồ thị p-V', en: 'Compare a reversible isothermal expansion and a reversible adiabatic expansion on a pV diagram.', p: [
        [r`Isothermal: T is constant, $\Delta U = 0$, so $Q = W$. The energy comes from ==heat absorbed== from the surroundings.`, 'Nhiệt vào bao nhiêu sinh công bấy nhiêu.'],
        [r`Adiabatic: $Q = 0$, so $W = -\Delta U$. The energy comes from the ==internal energy==.`, 'Khí lấy năng lượng của chính mình.'],
        ['So in the adiabatic expansion the temperature ==decreases==.', 'Nội năng giảm thì nguội đi.'],
        [r`Isothermal: $pV = \text{const}$. Adiabatic: $pV^\gamma = \text{const}$ with $\gamma > 1$.`, 'Phương trình của hai đường.'],
        ['The adiabatic curve is ==steeper==, because no heat enters to keep the temperature up.', 'Áp suất tụt nhanh hơn vì khí còn bị nguội.'] ] },
      { q: 'Vì sao nén đoạn nhiệt làm khí nóng lên, và làm mát giữa các cấp nén có lợi gì?', en: 'Why does adiabatic compression heat the gas, and why does intercooling reduce the work?', p: [
        [r`In adiabatic compression $Q = 0$ and $W < 0$, so $\Delta U > 0$ and the gas ==heats up==.`, 'Công đẩy vào mà nhiệt không thoát ra được.'],
        ['A hotter gas has a higher pressure, so further compression needs ==more work==.', 'Khí nóng khó nén hơn.'],
        ['Cooling between stages removes heat, so the process is ==closer to isothermal==.', 'Gần đường đẳng nhiệt hơn.'],
        ['The result is ==less work== and a ==lower outlet temperature==.', 'Tốn ít công, khí ra bớt nóng.'],
        ['Trade-off: keep heat ==in during expansion== of an engine, take heat ==out during compression==.', 'Giãn thì giữ nhiệt, nén thì xả nhiệt.'] ] },
    ],
    kh: [
      { q: 'Các giả thiết của mô hình khí lý tưởng và ý nghĩa của nhiệt độ', en: 'State the assumptions of the kinetic-molecular model and the microscopic meaning of temperature.', p: [
        ['The gas has a ==large number of identical molecules==, far apart compared with their size.', 'Rất nhiều, giống nhau, ở xa nhau.'],
        ['They move in ==random== directions and exert ==no forces== on each other between collisions.', 'Bay loạn, không hút đẩy nhau.'],
        ['All collisions are ==elastic==. Collisions with the walls cause the pressure.', 'Va chạm không mất năng lượng.'],
        [r`$\tfrac12m\overline{v^2} = \tfrac32kT$: temperature measures the ==average translational kinetic energy==.`, 'Nhiệt độ là động năng tịnh tiến trung bình.'] ] },
      { q: 'Vì sao có phân bố tốc độ Maxwell? So sánh v_mp và v_rms', en: 'Why is there a continuous speed distribution? Compare the most probable speed and the rms speed.', p: [
        ['Collisions ==exchange energy== between molecules, so they have different speeds.', 'Va nhau nên đứa nhanh đứa chậm.'],
        ['The same total energy can be shared in ==many ways==, so the speeds form a ==continuous distribution==.', 'Có vô số cách chia cùng một tổng năng lượng.'],
        [r`$v_{mp} = \sqrt{2kT/m}$ is the ==peak== of the curve. Molecules much faster than this escape first.`, 'Tốc độ có nhiều phân tử nhất, làm mốc khi xét khí thoát ra.'],
        [r`$v_{rms} = \sqrt{3kT/m}$ gives the average ==kinetic energy== and the ==pressure==.`, 'Dùng để tính động năng, áp suất.'],
        [r`$v_{mp} < v_{avg} < v_{rms}$ because the curve has a ==long tail== at high speeds.`, 'Đuôi dài bên phải kéo trung bình lên.'] ] },
      { q: 'Khí thoát qua lỗ nhỏ: phụ thuộc gì, vì sao chỉ biết áp suất là chưa đủ?', en: 'Effusion through a small hole: what does the rate depend on, and why is pressure alone insufficient?', p: [
        [r`A molecule escapes when it hits the hole, so the flux is $\Phi = \tfrac14nv_{avg}$: ==number density== times ==mean speed==.`, 'Nhiều phân tử hơn, bay nhanh hơn thì thoát nhiều hơn.'],
        ['At the same temperature, ==lighter molecules== move faster and effuse faster. So ==helium== is used to find leaks.', 'Cùng nhiệt độ, khí nhẹ thoát nhanh hơn.'],
        [r`Since $n = p/kT$, $\Phi = \dfrac{p}{\sqrt{2\pi mkT}}$. The same pressure gives ==different fluxes== at different T or M.`, 'Cùng áp suất mà khác T, M thì dòng khác nhau.'],
        ['So a leak detector must be ==calibrated== for the gas and the temperature.', 'Máy dò phải hiệu chuẩn theo khí và nhiệt độ.'],
        ['The flux is an average over ==all speeds==, so the Maxwell distribution is needed, not one speed.', 'Phải tính trung bình trên mọi tốc độ.'] ] },
    ],
    vd: [
      { q: 'Điều kiện cân bằng tĩnh điện, phân bố điện tích và điện trường của vật dẫn', en: 'State the conditions for electrostatic equilibrium, the charge distribution and the field of a conductor.', p: [
        ['The charges do not move, so ==E = 0 inside== the conductor.', 'Còn điện trường thì electron còn chạy.'],
        ['All excess charge is on the ==outer surface==.', 'Bên trong E = 0 nên theo Gauss điện tích bằng 0.'],
        ['The charge density is larger at ==sharp points==.', 'Đầu nhọn dày điện tích hơn.'],
        ['At the surface E is ==perpendicular==. A parallel component would make the charges move.', 'Nếu nghiêng thì điện tích trượt dọc mặt.'] ] },
      { q: 'Dùng định luật Gauss suy ra E = σ/ε₀ ở sát mặt vật dẫn', en: 'Using Gauss’s law, derive the field just outside a conductor.', p: [
        ['Take a small ==cylinder== with area A that crosses the surface.', 'Hộp trụ nhỏ cắt ngang mặt.'],
        ['Inner face: ==E = 0==, no flux. Side: ==E is parallel to it==, no flux.', 'Nắp trong và mặt bên đều bằng 0.'],
        [r`Outer face: the flux is $EA$. The enclosed charge is $\sigma A$.`, 'Chỉ còn nắp ngoài.'],
        [r`Gauss's law: $EA = \dfrac{\sigma A}{\varepsilon_0}$, so $E = \dfrac{\sigma}{\varepsilon_0}$.`, 'Rút gọn A.'] ] },
      { q: 'Nguyên lý lồng Faraday và ứng dụng', en: 'Explain electrostatic shielding and how conducting enclosures protect people and equipment.', p: [
        ['The external field pushes the free charges, and they ==redistribute== on the outer surface.', 'Điện tích tự do dồn về hai phía.'],
        ['The field of these charges ==cancels== the external field inside, so ==E = 0==.', 'Hai điện trường triệt tiêu nhau.'],
        ['==MRI room==: outside radio noise cannot enter and disturb the image.', 'Không bị nhiễu sóng radio.'],
        ['==Aircraft==: lightning current flows on the outer skin, passengers are safe.', 'Dòng sét chạy ngoài vỏ.'],
        ['==Electronics==: a metal case blocks interference. Holes must be much smaller than the ==wavelength==.', 'Vỏ kim loại chống nhiễu, lỗ phải nhỏ.'] ] },
    ],
    dt: [
      { q: 'Quan hệ giữa công, thế năng, điện thế và giữa E với V', en: 'Relate work, potential energy and potential. State the relation between E and V.', p: [
        [r`$W_{a\to b} = -\Delta U = -q_0\Delta V$. When the field does ==positive work==, the potential energy ==decreases==.`, 'Ý nghĩa dấu trừ.'],
        [r`Potential is the ==potential energy per unit charge==: $V = U/q_0$.`, 'Thế năng của mỗi culông.'],
        [r`$E_x = -\dfrac{\partial V}{\partial x}$ and $\vec E = -\nabla V$.`, 'Điện trường là độ dốc, có dấu trừ.'],
        ['E points in the direction of the ==steepest decrease== of V. Its magnitude is the ==rate of change== of V with distance.', 'Chỉ về phía xuống dốc nhanh nhất.'] ] },
      { q: 'So sánh E và V. Vì sao vật dẫn cân bằng là khối đẳng thế?', en: 'Compare E and V. Show that a conductor in equilibrium is an equipotential body.', p: [
        ['E is a ==vector==. V is a ==scalar==.', 'Một cái có hướng, một cái là số.'],
        ['For many charges, E must be added ==as vectors==, but V is added ==as numbers==. So we find V first, then E.', 'Cộng số dễ hơn cộng vectơ.'],
        ['In a conductor ==E = 0== inside, and there is ==no tangential field== on the surface.', 'Bên trong bằng 0, trên mặt không có phần dọc.'],
        [r`So no work is needed to move a charge between two points: $\Delta V = 0$. It is an ==equipotential body==.`, 'Mọi điểm cùng điện thế.'] ] },
      { q: 'Điện tim, màn hình cảm ứng và lớp oxit của transistor', en: 'Apply potential to ECG/EEG, capacitive touchscreens and the oxide layer of a FET.', p: [
        ['ECG/EEG: electrodes on the skin measure ==potential differences== produced by the heart or the brain.', 'Đo hiệu điện thế trên da theo thời gian.'],
        ['Touchscreen: a finger changes the ==local capacitance==. The grid of electrodes finds the position.', 'Đo điện dung, không đo điện thế cơ thể.'],
        [r`FET oxide: $E = V/d$. A ==thinner oxide== or a ==higher voltage== gives a larger field.`, 'Mỏng hơn hoặc áp cao hơn thì E lớn hơn.'],
        ['A large field causes ==tunnelling==, leakage current and finally ==breakdown==.', 'Rò rồi đánh thủng.'],
        ['A ==high-k dielectric== allows a thicker layer with the ==same capacitance==, so less leakage.', 'Lớp dày hơn mà điện dung không giảm.'] ] },
    ],
    cu: [
      { q: 'So sánh điện trường tĩnh và điện trường cảm ứng', en: 'Compare an electrostatic field with an induced electric field.', p: [
        ['Origin: ==charges at rest== against a ==changing magnetic field==.', 'Nguồn gốc.'],
        ['Field lines: from ==positive to negative== charges against ==closed loops==.', 'Đường sức.'],
        [r`Circulation: $\oint\vec E\cdot d\vec l = 0$ against $\oint\vec E\cdot d\vec l = -\dfrac{d\Phi_B}{dt}$.`, 'Đi hết một vòng.'],
        ['The electrostatic field is ==conservative== and has a potential V. The induced field is ==non-conservative== and has no scalar potential.', 'Bảo toàn và điện thế.'] ] },
      { q: 'Dùng định luật Faraday giải thích vì sao trường cảm ứng không bảo toàn', en: 'Using Faraday’s law, explain why an induced electric field is non-conservative.', p: [
        [r`Faraday's law: $\oint\vec E\cdot d\vec l = -\dfrac{d\Phi_B}{dt}$.`, 'Viết công thức trước.'],
        ['The left side is the ==work per unit charge== around a closed path.', 'Công khi đi hết một vòng.'],
        ['For a conservative field this work must be ==zero==.', 'Trường bảo toàn thì bằng 0.'],
        ['When the flux changes it is ==not zero==, so the field is non-conservative and the work ==depends on the path==.', 'Khác 0 nên không bảo toàn.'] ] },
      { q: 'Phanh dòng Foucault hoạt động thế nào? So với phanh tái sinh', en: 'Explain eddy-current braking, the effect of B and speed, and compare it with regenerative braking.', p: [
        ['The plate moves through the field, so the ==flux changes== and an emf drives ==eddy currents== in the plate.', 'Faraday: từ thông đổi thì có dòng xoáy.'],
        ['By ==Lenz’s law== the force on these currents ==opposes the motion==.', 'Lenz: lực kéo ngược lại.'],
        [r`A stronger B or a higher speed gives a larger force. At moderate speed $F \propto B^2v$.`, 'B mạnh hoặc chạy nhanh thì phanh mạnh.'],
        ['There is no contact and no wear, but the force ==goes to zero== when the speed is small.', 'Không mòn, nhưng gần dừng thì yếu.'],
        ['Eddy brake: kinetic energy becomes ==heat==. Regenerative brake: it becomes ==electrical energy in the battery==.', 'Một bên thành nhiệt, một bên nạp lại pin.'] ] },
    ],
    rl: [
      { q: 'Lập phương trình của mạch RLC và của con lắc lò xo có cản, chỉ ra các đại lượng tương ứng', en: 'Establish and compare the differential equations of the RLC circuit and the damped oscillator.', p: [
        [r`Loop rule, with $i = dq/dt$: $L\dfrac{d^2q}{dt^2} + R\dfrac{dq}{dt} + \dfrac qC = 0$.`, 'Tổng điện áp trong vòng bằng 0.'],
        [r`Newton's second law: $m\dfrac{d^2x}{dt^2} + b\dfrac{dx}{dt} + kx = 0$.`, 'Lực lò xo và lực cản.'],
        [r`The two equations have the ==same form==: $L\leftrightarrow m$, $R\leftrightarrow b$, $1/C\leftrightarrow k$, $q\leftrightarrow x$, $i\leftrightarrow v$.`, 'Năm cặp tương ứng.'] ] },
      { q: 'Vai trò của R, L, C trong việc giữ, làm mất năng lượng và tắt dần', en: 'Explain the roles of R, L and C in energy storage, dissipation and damping.', p: [
        [r`C stores ==electric energy== $\dfrac{q^2}{2C}$, like the spring.`, 'Giống lò xo bị nén.'],
        [r`L stores ==magnetic energy== $\tfrac12Li^2$, like the moving mass.`, 'Giống động năng.'],
        [r`R turns energy into ==heat== at the rate $i^2R$, like friction.`, 'Giống lực cản.'],
        [r`Without R the circuit oscillates forever with $\omega_0 = 1/\sqrt{LC}$. With R the amplitude ==decreases exponentially==.`, 'R càng lớn thì tắt càng nhanh.'] ] },
      { q: 'Hệ số phẩm chất Q là gì? Q cao, Q thấp dùng ở đâu?', en: 'Define Q and explain its effect on selectivity, storage time and response speed.', p: [
        [r`$Q = 2\pi\dfrac{\text{energy stored}}{\text{energy lost per cycle}} = \dfrac{\omega_0L}{R} = \dfrac{\omega_0}{\Delta\omega}$.`, 'Định nghĩa theo năng lượng, theo mạch và theo dải tần.'],
        ['High Q: ==small loss==, light damping, ==narrow bandwidth==, good ==selectivity==.', 'Mất ít, chọn tần số tốt.'],
        ['High Q stores energy longer but ==responds slowly==. Low Q responds fast.', 'Giữ lâu thì phản ứng chậm.'],
        ['Radio receivers and quantum computers need ==high Q==. Fast data links such as 5G need ==wider bandwidth==, so lower Q.', 'Tùy việc mà chọn Q.'] ] },
    ],
  });
}
