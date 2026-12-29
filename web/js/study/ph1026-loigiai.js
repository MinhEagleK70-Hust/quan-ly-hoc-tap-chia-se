/* PH1026: lời giải chi tiết các câu lý thuyết, hai bản Việt và Anh. Nguồn: PH1026_Tom_tat_va_loi_giai.pdf; bản tiếng Anh dịch từ đó.
   Mỗi chủ đề: vi, en = { S: tóm tắt, A: lời giải câu A, B: lời giải câu B, b: tên phần B } viết bằng Markdown.
   {{fig:tên}} đứng riêng một dòng là chỗ đặt hình trong fig: [hình tiếng Việt, hình tiếng Anh, chú thích Việt, chú thích Anh]. Màu hình theo biến trong app.css (.pf). */
{
  const r = String.raw;
  STUDY.detail('PH1026', {
    vd: {
      vi: { b: r`chắn tĩnh điện`, S: r`
- Vật dẫn có điện tích tự do. Cân bằng tĩnh điện là khi các điện tích này không còn chuyển động có hướng.
- Bên trong vật dẫn $\vec E=0$; ở bề mặt $\vec E$ vuông góc với mặt; điện tích dư chỉ nằm trên bề mặt; toàn vật là một khối đẳng thế.
- Sát mặt ngoài: $E=\sigma/\varepsilon_0$. Chỗ càng nhọn, $\sigma$ càng lớn, điện trường càng mạnh.
`, A: r`
### 1. Điều kiện cân bằng tĩnh điện

- Tại mọi điểm bên trong vật dẫn: $\vec E_{\text{trong}}=0$.
- Tại mọi điểm trên bề mặt: thành phần tiếp tuyến $E_t=0$, tức $\vec E$ vuông góc với bề mặt.

Nếu một trong hai điều kiện không thỏa, electron tự do chịu lực $\vec F=q\vec E$ và sẽ chuyển động, nên vật chưa cân bằng.

### 2. Phân bố điện tích

Lấy một mặt Gauss kín bất kỳ nằm hoàn toàn bên trong vật dẫn. Vì $\vec E=0$ tại mọi điểm trên mặt đó:

$$\oint\vec E\cdot d\vec A=0=\frac{q_{\text{trong}}}{\varepsilon_0}\ \Rightarrow\ q_{\text{trong}}=0$$

Mặt Gauss có thể lấy sát bề mặt vật dẫn tùy ý, nên điện tích dư chỉ có thể nằm trên bề mặt. Mật độ $\sigma$ nói chung không đều: lớn ở chỗ lồi, nhọn và nhỏ ở chỗ phẳng, lõm.

### 3. Vì sao điện trường vuông góc với bề mặt?

Phân tích $\vec E$ tại bề mặt thành $E_n$ (pháp tuyến) và $E_t$ (tiếp tuyến). Nếu $E_t\ne 0$, lực $qE_t$ kéo điện tích chạy dọc bề mặt, trái với giả thiết cân bằng. Vậy $E_t=0$ và chỉ còn $E_n$. Thành phần $E_n$ không làm điện tích rời vật vì lực liên kết ở bề mặt giữ chúng lại.

### 4. Chứng minh $E=\sigma/\varepsilon_0$

{{fig:gauss}}

Chọn mặt Gauss là hình trụ rất nhỏ, đáy diện tích $\Delta A$, trục vuông góc với bề mặt, một đáy ngay ngoài và một đáy ngay trong vật dẫn. Thông lượng gồm ba phần:

- Đáy trong: bằng 0 vì $\vec E=0$.
- Mặt bên: bằng 0 vì phần ngoài có $\vec E$ song song với mặt bên, phần trong có $\vec E=0$.
- Đáy ngoài: $E\,\Delta A$ vì $\vec E$ vuông góc với đáy.

Điện tích nằm trong hình trụ là $\sigma\,\Delta A$. Theo định luật Gauss:

$$E\,\Delta A=\frac{\sigma\,\Delta A}{\varepsilon_0}\ \Rightarrow\ E=\frac{\sigma}{\varepsilon_0}$$

$\vec E$ hướng ra ngoài nếu $\sigma>0$ và hướng vào vật nếu $\sigma<0$. Kết quả này gấp đôi điện trường $\sigma/2\varepsilon_0$ của một mặt phẳng tích điện mỏng, vì ở vật dẫn toàn bộ thông lượng chỉ đi ra một phía.
`, B: r`
### 1. Nguyên lý hoạt động

1. Đặt vỏ kim loại vào điện trường ngoài $\vec E_0$. Electron tự do bị đẩy ngược chiều $\vec E_0$.
2. Một mặt của vỏ thừa electron (âm), mặt đối diện thiếu electron (dương). Đó là điện tích cảm ứng.
3. Điện tích cảm ứng tạo ra trường $\vec E_{\text{cư}}$ ngược chiều $\vec E_0$ bên trong vỏ.
4. Quá trình chỉ dừng khi $\vec E_0+\vec E_{\text{cư}}=0$ trong kim loại và trong khoang rỗng.

Khoang rỗng không chứa điện tích có $E=0$ vì vỏ là mặt đẳng thế. Nếu trong khoang có đường sức thì nó phải đi từ điểm này sang điểm khác của vỏ, kéo theo hai điểm đó chênh lệch điện thế, mâu thuẫn với tính đẳng thế.

### 2. Bảo vệ người và thiết bị

- **Lồng Faraday, máy bay, ô tô:** khi bị sét đánh, dòng điện chủ yếu chạy trên vỏ kim loại bên ngoài; bên trong gần như đẳng thế nên người ngồi trong ít bị nguy hiểm.
- **Phòng MRI:** vỏ đồng chặn sóng vô tuyến (RF) bên ngoài làm nhiễu tín hiệu rất yếu của máy, đồng thời giữ sóng RF của máy không lọt ra ngoài.
- **Thiết bị điện tử:** hộp kim loại và cáp bọc lưới giảm nhiễu lên mạch.

### 3. Giới hạn cần nêu

- Với trường biến thiên, sóng chỉ bị chặn tốt khi vỏ dày hơn độ sâu thấm $\delta=\sqrt{2/(\mu\sigma_c\omega)}$ ($\sigma_c$ là độ dẫn điện) và lỗ hở nhỏ hơn nhiều so với bước sóng.
- Vỏ đồng, nhôm không chặn được từ trường tĩnh; muốn chắn từ trường tĩnh phải dùng vật liệu từ thẩm cao như mu-metal.
- Vỏ không nối đất chỉ bảo vệ bên trong khỏi trường ngoài. Muốn điện tích bên trong không ảnh hưởng ra ngoài thì phải nối đất vỏ.
` },
      en: { b: r`Electrostatic shielding`, S: r`
- A conductor contains free charges. Electrostatic equilibrium means these charges no longer have any net motion.
- Inside the conductor $\vec E=0$; at the surface $\vec E$ is perpendicular to it; excess charge lies only on the surface; the whole body is an equipotential.
- Just outside the surface: $E=\sigma/\varepsilon_0$. The sharper the point, the larger $\sigma$ and the stronger the field.
`, A: r`
### 1. Conditions for electrostatic equilibrium

- At every point inside the conductor: $\vec E_{\text{in}}=0$.
- At every point on the surface: the tangential component $E_t=0$, that is, $\vec E$ is perpendicular to the surface.

If either condition fails, the free electrons feel a force $\vec F=q\vec E$ and will move, so the conductor is not yet in equilibrium.

### 2. Charge distribution

Take any closed Gaussian surface lying entirely inside the conductor. Since $\vec E=0$ at every point of that surface:

$$\oint\vec E\cdot d\vec A=0=\frac{q_{\text{in}}}{\varepsilon_0}\ \Rightarrow\ q_{\text{in}}=0$$

The Gaussian surface can be taken as close to the conductor surface as we like, so excess charge can only lie on the surface. The density $\sigma$ is generally not uniform: it is large at convex, sharp places and small at flat or concave places.

### 3. Why is the electric field perpendicular to the surface?

Resolve $\vec E$ at the surface into $E_n$ (normal) and $E_t$ (tangential). If $E_t\ne 0$, the force $qE_t$ drives charge along the surface, which contradicts equilibrium. So $E_t=0$ and only $E_n$ remains. The component $E_n$ does not pull charge off the conductor because binding forces at the surface hold it there.

### 4. Derivation of $E=\sigma/\varepsilon_0$

{{fig:gauss}}

Choose a very small Gaussian cylinder with end area $\Delta A$ and its axis perpendicular to the surface, with one end just outside and one end just inside the conductor. The flux has three parts:

- Inner end: zero because $\vec E=0$.
- Side: zero because $\vec E$ is parallel to the side outside the conductor, and $\vec E=0$ inside.
- Outer end: $E\,\Delta A$ because $\vec E$ is perpendicular to the end.

The charge inside the cylinder is $\sigma\,\Delta A$. By Gauss's law:

$$E\,\Delta A=\frac{\sigma\,\Delta A}{\varepsilon_0}\ \Rightarrow\ E=\frac{\sigma}{\varepsilon_0}$$

$\vec E$ points outward if $\sigma>0$ and into the conductor if $\sigma<0$. This result is twice the field $\sigma/2\varepsilon_0$ of a thin charged sheet, because for a conductor all the flux leaves on one side only.
`, B: r`
### 1. Operating principle

1. Place a metal enclosure in an external field $\vec E_0$. Free electrons are pushed opposite to $\vec E_0$.
2. One side of the enclosure gains electrons (negative) and the opposite side loses electrons (positive). These are induced charges.
3. The induced charges create a field $\vec E_{\text{ind}}$ opposite to $\vec E_0$ inside the enclosure.
4. The process stops only when $\vec E_0+\vec E_{\text{ind}}=0$ in the metal and in the empty cavity.

An empty cavity with no charge has $E=0$ because the enclosure is an equipotential. If there were a field line in the cavity, it would have to run from one point of the wall to another, so those two points would have different potentials. This contradicts the equipotential property.

### 2. Protecting people and equipment

- **Faraday cage, aircraft, car:** when lightning strikes, the current flows mainly on the outer metal shell; the inside is nearly an equipotential, so the people inside are in little danger.
- **MRI room:** the copper enclosure blocks outside radio waves (RF) that would disturb the very weak signal of the scanner, and also keeps the scanner's own RF waves from escaping.
- **Electronic devices:** metal cases and shielded cables reduce the noise on circuits.

### 3. Limits worth stating

- For time-varying fields, waves are blocked well only when the wall is thicker than the skin depth $\delta=\sqrt{2/(\mu\sigma_c\omega)}$ ($\sigma_c$ is the conductivity) and the openings are much smaller than the wavelength.
- Copper and aluminium enclosures do not block a static magnetic field; that needs a high-permeability material such as mu-metal.
- An ungrounded enclosure only protects its inside from external fields. To stop charges inside from affecting the outside, the enclosure must be grounded.
` },
    },
    dt: {
      vi: { b: r``, S: r`
- Lực tĩnh điện là lực thế: công không phụ thuộc đường đi. $W_{a\to b}=-\Delta U=-q_0\Delta V$, với $V=U/q_0$. Ở chủ đề này $U$ là thế năng, không phải hiệu điện thế.
- $\vec E=-\nabla V$: điện trường hướng theo chiều điện thế giảm nhanh nhất, độ lớn bằng tốc độ giảm theo khoảng cách. Trong trường đều $E=|\Delta V|/d$.
- Điện thế là vô hướng nên cộng đại số, dễ tính hơn cộng vectơ điện trường.
`, A: r`
### 1. Công, thế năng, điện thế và ý nghĩa dấu trừ

$$W_{a\to b}=\int_a^b q_0\vec E\cdot d\vec l=-(U_b-U_a)=-q_0(V_b-V_a)$$

- $W>0$: lực điện sinh công dương, thế năng giảm và chuyển thành động năng (giống vật rơi).
- $W<0$: điện tích đi ngược chiều lực điện, thế năng tăng, ngoại lực phải cung cấp năng lượng.
- Điện tích dương tự di chuyển về nơi $V$ thấp; điện tích âm tự di chuyển về nơi $V$ cao. Cả hai trường hợp thế năng $U$ đều giảm.

### 2. Liên hệ điện trường – điện thế

Từ $dV=-\vec E\cdot d\vec l$, xét dịch chuyển dọc trục x: $dV=-E_x\,dx$. Do đó:

$$E_x=-\frac{\partial V}{\partial x},\quad E_y=-\frac{\partial V}{\partial y},\quad E_z=-\frac{\partial V}{\partial z}\quad\text{hay}\quad\vec E=-\nabla V$$

**Ý nghĩa vật lý:** $\nabla V$ chỉ hướng điện thế tăng nhanh nhất, nên $-\nabla V$ chỉ hướng giảm nhanh nhất. Độ lớn $E$ là số vôn thay đổi trên mỗi mét theo hướng đó (đơn vị V/m). Mặt đẳng thế càng sít nhau thì điện trường càng mạnh, và $\vec E$ luôn vuông góc với mặt đẳng thế.

### 3. So sánh điện thế và điện trường

| | Điện trường $\vec E$ | Điện thế $V$ |
|---|---|---|
| Loại đại lượng | Vectơ | Vô hướng |
| Đặc trưng cho | Lực trên một đơn vị điện tích | Thế năng trên một đơn vị điện tích |
| Đơn vị | V/m = N/C | V = J/C |
| Gốc | Giá trị xác định duy nhất | Phụ thuộc cách chọn gốc; chỉ $\Delta V$ có ý nghĩa đo được |
| Điện tích điểm | $E=\frac{k|q|}{r^2}$ | $V=\frac{kq}{r}$ |
| Chồng chất | $\vec E=\sum\vec E_i$ (cộng vectơ) | $V=\sum V_i$ (cộng đại số) |

**Lợi thế của điện thế:** với hệ nhiều điện tích, chỉ cần cộng các số $kq_i/r_i$ (hoặc tính tích phân $\int k\,dq/r$), sau đó lấy đạo hàm để được $\vec E$. Cách này tránh phải chiếu từng vectơ lên các trục. Lưu ý phải biết $V$ trong lân cận điểm xét chứ không chỉ tại một điểm: $V=0$ tại một điểm không có nghĩa là $E=0$ tại đó.

### 4. Vật dẫn cân bằng là vật đẳng thế

Với hai điểm $a$, $b$ bất kỳ của vật dẫn:

$$V_a-V_b=\int_a^b\vec E\cdot d\vec l$$

- Đường đi nằm trong vật dẫn: $\vec E=0$ nên tích phân bằng 0.
- Đường đi nằm trên bề mặt: $\vec E\perp  d\vec l$ (không có thành phần tiếp tuyến) nên $\vec E\cdot d\vec l=0$, tích phân cũng bằng 0.

Vậy $V_a=V_b$ với mọi cặp điểm: toàn bộ vật dẫn là khối đẳng thế.
`, B: r`
### 1. ECG và EEG: đo trực tiếp hiệu điện thế

Khi tế bào cơ tim hoặc nơron hoạt động, ion dịch chuyển qua màng tạo ra các vùng tích điện trái dấu, có thể mô hình hóa gần đúng bằng lưỡng cực điện. Trong cơ thể dẫn điện, coi gần đúng là môi trường đồng nhất rộng vô hạn có độ dẫn $\sigma_c$, một lưỡng cực dòng có mômen $p_I$ tạo ra điện thế:

$$V=\frac{p_I\,\cos\theta}{4\pi\sigma_c r^2}$$

- $V$ phụ thuộc độ lớn, hướng ($\theta$) và khoảng cách ($r$) tới nguồn. Vì vậy đo hiệu điện thế giữa nhiều cặp điện cực cho biết nguồn mạnh hay yếu, hướng nào và thay đổi ra sao theo thời gian.
- ECG có biên độ cỡ 1 mV. Dạng sóng P, QRS, T phản ánh sự khử cực và tái cực của tâm nhĩ, tâm thất, từ đó phát hiện rối loạn nhịp hoặc thiếu máu cơ tim.
- EEG chỉ cỡ 10–100 µV vì nguồn yếu và hộp sọ dẫn điện kém. Tín hiệu là tổng của rất nhiều nơron hoạt động đồng bộ.
- Phải đo hiệu điện thế bằng bộ khuếch đại vi sai để loại nhiễu chung (ví dụ nhiễu lưới điện 50 Hz). Từ điện thế bề mặt suy ngược ra nguồn không cho nghiệm duy nhất, nên cần nhiều điện cực và mô hình bổ sung.

### 2. Màn hình cảm ứng điện dung

- Dưới mặt kính có lưới điện cực hàng và cột; mỗi giao điểm là một tụ nhỏ.
- Ngón tay là vật dẫn. Khi lại gần, nó lấy bớt đường sức giữa hàng và cột nên điện dung tương hỗ tại đó **giảm**; còn điện dung của từng điện cực so với đất **tăng**.
- Mạch phát xung vào từng hàng và đo điện tích $\Delta Q=\Delta C\cdot V$ ở từng cột. Giao điểm có thay đổi lớn nhất là vị trí chạm; nội suy các ô lân cận cho vị trí chính xác hơn khoảng cách giữa các điện cực.

| | ECG/EEG | Màn hình điện dung |
|---|---|---|
| Đại lượng đo | Hiệu điện thế có sẵn trên da | Thay đổi điện dung $\Delta C$ |
| Nguồn tín hiệu | Cơ thể tự phát ra (đo thụ động) | Thiết bị phát điện áp kích thích (đo chủ động) |
| Tiếp xúc | Điện cực áp vào da | Qua lớp kính cách điện |
| Kết quả | Hoạt động của tim, não theo thời gian | Tọa độ ngón tay |

### 3. Lớp oxide trong FET và bộ nhớ flash

Coi lớp oxide mỏng là tụ phẳng có điện trường đều:

$$E_{ox}=\frac{V_{ox}}{d}$$

với $V_{ox}$ là phần điện áp rơi trên oxide. Ví dụ $V_{ox}=1$ V, $d=1{,}2$ nm cho $E_{ox}\approx 8{,}3\times10^{8}$ V/m, rất gần ngưỡng đánh thủng của SiO₂ (cỡ $10^9$ V/m), dù điện áp chỉ 1 V.

**Ảnh hưởng của độ dày và điện áp**

- Tăng $V$ hoặc giảm $d$ đều làm $E_{ox}$ tăng.
- **Chui hầm trực tiếp** (oxide mỏng dưới khoảng 3 nm): xác suất $T\ \sim\ e^{-2\kappa d}$ với $\kappa=\sqrt{2m^*\phi}/\hbar$. Với SiO₂, cứ mỏng đi khoảng 0,2 nm thì dòng rò tăng cỡ 10 lần.
- **Chui hầm Fowler–Nordheim** (trường mạnh): điện trường làm nghiêng hàng rào thế, bề dày hiệu dụng hẹp lại, $J\ \sim\ AE^2e^{-B/E}$. Bộ nhớ flash dùng chính cơ chế này để đưa electron vào hoặc ra khỏi cổng nổi khi ghi, xóa. Khi không cấp điện áp, oxide phải đủ dày (khoảng 7–10 nm trong flash cổng nổi) để giữ điện tích nhiều năm.

**Vì sao phải kiểm soát điện trường ở kích thước nano?**

- Nếu thu nhỏ $d$ mà không giảm $V$ tương ứng, $E$ tăng, dẫn đến dòng rò lớn, tốn điện khi chờ, nóng chip.
- Trường mạnh tạo dần các khuyết tật; khi chúng nối thành đường dẫn thì oxide bị **đánh thủng**, thường không phục hồi được.
- **Giải pháp dùng điện môi high-κ** (ví dụ HfO₂ có $\kappa_r\approx 20$–25 so với 3,9 của SiO₂): điện dung trên một đơn vị diện tích là $C/A=\kappa_r\varepsilon_0/d$. Tăng $\kappa_r$ khoảng 5 lần thì có thể tăng $d$ khoảng 5 lần mà giữ nguyên $C/A$, tức vẫn điều khiển kênh dẫn tốt như cũ, trong khi điện trường và dòng chui hầm giảm mạnh (dù hàng rào thế của HfO₂ thấp hơn SiO₂).
` },
      en: { b: r``, S: r`
- The electrostatic force is conservative: its work does not depend on the path. $W_{a\to b}=-\Delta U=-q_0\Delta V$, with $V=U/q_0$. In this topic $U$ is potential energy, not voltage.
- $\vec E=-\nabla V$: the field points where the potential decreases fastest, and its magnitude is the rate of decrease with distance. In a uniform field $E=|\Delta V|/d$.
- Potential is a scalar, so it adds algebraically, which is easier than adding field vectors.
`, A: r`
### 1. Work, potential energy, potential and the meaning of the minus sign

$$W_{a\to b}=\int_a^b q_0\vec E\cdot d\vec l=-(U_b-U_a)=-q_0(V_b-V_a)$$

- $W>0$: the electric force does positive work, and potential energy decreases and becomes kinetic energy (like a falling body).
- $W<0$: the charge moves against the electric force, potential energy increases, and an external force must supply energy.
- A positive charge moves by itself towards lower $V$; a negative charge moves by itself towards higher $V$. In both cases the potential energy $U$ decreases.

### 2. Relationship between field and potential

From $dV=-\vec E\cdot d\vec l$, consider a displacement along the x axis: $dV=-E_x\,dx$. Therefore:

$$E_x=-\frac{\partial V}{\partial x},\quad E_y=-\frac{\partial V}{\partial y},\quad E_z=-\frac{\partial V}{\partial z}\quad\text{or}\quad\vec E=-\nabla V$$

**Physical meaning:** $\nabla V$ points where the potential increases fastest, so $-\nabla V$ points where it decreases fastest. The magnitude $E$ is the number of volts of change per metre in that direction (unit V/m). The closer the equipotential surfaces, the stronger the field, and $\vec E$ is always perpendicular to the equipotential surfaces.

### 3. Comparing potential and field

| | Electric field $\vec E$ | Potential $V$ |
|---|---|---|
| Type of quantity | Vector | Scalar |
| Describes | Force per unit charge | Potential energy per unit charge |
| Unit | V/m = N/C | V = J/C |
| Reference | Has one definite value | Depends on the chosen zero; only $\Delta V$ can be measured |
| Point charge | $E=\frac{k|q|}{r^2}$ | $V=\frac{kq}{r}$ |
| Superposition | $\vec E=\sum\vec E_i$ (vector sum) | $V=\sum V_i$ (algebraic sum) |

**Advantage of potential:** for a system of many charges, just add the numbers $kq_i/r_i$ (or evaluate the integral $\int k\,dq/r$), then differentiate to get $\vec E$. This avoids resolving every vector along the axes. Note that $V$ must be known in the neighbourhood of the point, not only at the point itself: $V=0$ at a point does not mean $E=0$ there.

### 4. A conductor in equilibrium is an equipotential body

For any two points $a$, $b$ of the conductor:

$$V_a-V_b=\int_a^b\vec E\cdot d\vec l$$

- Path inside the conductor: $\vec E=0$, so the integral is zero.
- Path along the surface: $\vec E\perp d\vec l$ (no tangential component), so $\vec E\cdot d\vec l=0$ and the integral is also zero.

So $V_a=V_b$ for every pair of points: the whole conductor is an equipotential body.
`, B: r`
### 1. ECG and EEG: direct measurement of potential difference

When heart muscle cells or neurons are active, ions move across the cell membranes and create regions of opposite charge, which can be modelled approximately as an electric dipole. In the conducting body, treated approximately as an infinite uniform medium of conductivity $\sigma_c$, a current dipole of moment $p_I$ produces the potential:

$$V=\frac{p_I\,\cos\theta}{4\pi\sigma_c r^2}$$

- $V$ depends on the strength of the source, its direction ($\theta$) and its distance ($r$). So measuring the potential difference between several pairs of electrodes tells us how strong the source is, which way it points and how it changes with time.
- An ECG has an amplitude of about 1 mV. The P, QRS and T waves reflect depolarization and repolarization of the atria and ventricles, which reveals rhythm disorders or lack of blood supply to the heart.
- An EEG is only about 10–100 µV because the source is weak and the skull conducts poorly. The signal is the sum of very many neurons acting in synchrony.
- The potential difference must be measured with a differential amplifier to remove common noise (for example 50 Hz mains noise). Working back from surface potentials to the source has no unique solution, so many electrodes and an additional model are needed.

### 2. Capacitive touchscreen

- Under the glass there is a grid of row and column electrodes; each crossing is a small capacitor.
- A finger is a conductor. When it comes close, it takes some of the field lines between row and column, so the mutual capacitance there **decreases**, while the capacitance of each electrode to ground **increases**.
- The circuit sends pulses into each row and measures the charge $\Delta Q=\Delta C\cdot V$ on each column. The crossing with the largest change is the touch position; interpolating between neighbouring cells gives a position finer than the electrode spacing.

| | ECG/EEG | Capacitive screen |
|---|---|---|
| Measured quantity | Potential difference already present on the skin | Change in capacitance $\Delta C$ |
| Signal source | The body itself (passive measurement) | The device applies a driving voltage (active measurement) |
| Contact | Electrodes placed on the skin | Through insulating glass |
| Result | Heart or brain activity over time | Finger coordinates |

### 3. Oxide layer in FETs and flash memory

Treat the thin oxide layer as a parallel-plate capacitor with a uniform field:

$$E_{ox}=\frac{V_{ox}}{d}$$

where $V_{ox}$ is the part of the voltage that drops across the oxide. For example, $V_{ox}=1$ V and $d=1.2$ nm give $E_{ox}\approx 8.3\times10^{8}$ V/m, very close to the breakdown field of SiO₂ (about $10^9$ V/m), although the voltage is only 1 V.

**Effect of thickness and voltage**

- Increasing $V$ or decreasing $d$ makes $E_{ox}$ larger.
- **Direct tunnelling** (oxide thinner than about 3 nm): the probability is $T\ \sim\ e^{-2\kappa d}$ with $\kappa=\sqrt{2m^*\phi}/\hbar$. For SiO₂, each reduction of about 0.2 nm raises the leakage current about 10 times.
- **Fowler–Nordheim tunnelling** (strong field): the field tilts the potential barrier and makes it effectively thinner, $J\ \sim\ AE^2e^{-B/E}$. Flash memory uses this very mechanism to move electrons into or out of the floating gate when writing and erasing. With no voltage applied, the oxide must be thick enough (about 7–10 nm in floating-gate flash) to hold the charge for many years.

**Why must the field be controlled at nanometre size?**

- If $d$ is reduced without reducing $V$ in proportion, $E$ increases, which leads to a large leakage current, wasted standby power and a hot chip.
- A strong field gradually creates defects; when they join into a conducting path the oxide **breaks down**, usually permanently.
- **The solution is a high-κ dielectric** (for example HfO₂ with $\kappa_r\approx 20$–25, compared with 3.9 for SiO₂): the capacitance per unit area is $C/A=\kappa_r\varepsilon_0/d$. If $\kappa_r$ is about 5 times larger, $d$ can be about 5 times larger with the same $C/A$. The channel is still controlled just as well, while the field and the tunnelling current fall sharply (even though the potential barrier of HfO₂ is lower than that of SiO₂).
` },
    },
    tu: {
      vi: { b: r``, S: r`
- Tụ phẳng chân không: $C=\varepsilon_0A/d$, $E=V/d=\sigma/\varepsilon_0$.
- Năng lượng: $U=\frac{Q^2}{2C}=\frac{1}{2}CV^2=\frac{1}{2}QV$.
- Mật độ năng lượng: $u=\frac{1}{2}\varepsilon_0E^2$ (J/m³), đúng cho mọi điện trường trong chân không.
`, A: r`
### 1. Dẫn ra mật độ năng lượng

Để đưa thêm $dq$ lên tụ đang có điện tích $q$ cần công $dW=v\,dq=\frac{q}{C}dq$. Tổng công từ 0 đến $Q$ là năng lượng tích trữ:

$$U=\int_0^Q\frac{q}{C}\,dq=\frac{Q^2}{2C}=\frac{1}{2}CV^2$$

Thay $C=\varepsilon_0A/d$ và $V=Ed$ (trường đều vì bỏ qua hiệu ứng mép):

$$U=\frac{1}{2}\cdot\frac{\varepsilon_0A}{d}\cdot(Ed)^2=\frac{1}{2}\varepsilon_0E^2\,(Ad)$$

$Ad$ chính là thể tích vùng có điện trường, nên:

$$u=\frac{U}{Ad}=\frac{1}{2}\varepsilon_0E^2$$

Nếu có điện môi tuyến tính thì thay $\varepsilon_0$ bằng $\kappa\varepsilon_0$.

### 2. Ý nghĩa vật lý

$u$ là năng lượng chứa trong một đơn vị thể tích không gian có điện trường. $u$ chỉ phụ thuộc $E$ tại điểm đó và tỉ lệ với $E^2$: trường mạnh gấp đôi thì mật độ năng lượng gấp bốn. Với trường không đều, $U=\int\frac{1}{2}\varepsilon_0E^2\,dV_{tt}$ lấy trên toàn thể tích.

### 3. Vì sao có thể coi năng lượng nằm trong điện trường?

- **Công thức chỉ còn $E$ và thể tích.** Kích thước bản, điện tích, điện dung không còn xuất hiện. Nơi nào có $E$ thì nơi đó có năng lượng.
- **Thí nghiệm tưởng tượng kéo xa hai bản.** Ngắt tụ khỏi nguồn ($Q$ không đổi, nên $E$ không đổi) rồi kéo một bản thêm $\Delta d$. Lực hút giữa hai bản là $F=\frac{1}{2}QE$, nên công cần thực hiện là
$$W=\frac{1}{2}QE\,\Delta d=\frac{1}{2}(\varepsilon_0EA)E\,\Delta d=\frac{1}{2}\varepsilon_0E^2\,(A\,\Delta d)$$
Công này đúng bằng $u$ nhân với phần thể tích điện trường mới tạo ra. Điện tích trên bản không đổi, chỉ có vùng điện trường lớn thêm.
- **Sóng điện từ** mang năng lượng qua chân không, nơi không có điện tích nào. Điều này cho thấy trường thực sự mang năng lượng.
`, B: r`
### 1. So sánh siêu tụ và pin sạc

| | Siêu tụ điện | Pin sạc (Li-ion) |
|---|---|---|
| Cơ chế | Chủ yếu tĩnh điện: ion bám lên bề mặt điện cực xốp tạo lớp điện kép | Phản ứng hóa học: ion Li⁺ đi vào và ra khỏi vật liệu điện cực |
| Tốc độ nạp, xả | Vài giây đến vài phút | Thường hàng chục phút đến vài giờ |
| Mật độ năng lượng | Thấp, cỡ 5–10 Wh/kg | Cao, cỡ 150–250 Wh/kg |
| Mật độ công suất | Rất cao, tới cỡ 10 kW/kg | Thấp hơn, thường cỡ 0,3–3 kW/kg |
| Tuổi thọ | Cỡ $10^6$ chu kỳ | Cỡ $10^3$ chu kỳ |
| Điện áp khi xả | Giảm tuyến tính theo điện tích, $V=Q/C$ | Gần như không đổi |

Siêu tụ có điện dung rất lớn vì $C\ \sim\ \varepsilon A/d$ với diện tích $A$ cực lớn (than hoạt tính cỡ 1000 m²/g) và $d$ chỉ cỡ nanomet. Điện áp mỗi ngăn bị giới hạn khoảng 2,7 V để không phân hủy chất điện phân, nên năng lượng $\frac{1}{2}CV^2$ vẫn thấp hơn pin. Các con số trên là cỡ độ lớn điển hình, thay đổi theo sản phẩm.

### 2. Vì sao siêu tụ hợp với ứng dụng cần năng lượng nhanh?

- Không phải chờ phản ứng hóa học hay khuếch tán trong chất rắn, và điện trở trong $R$ rất nhỏ nên hằng số thời gian $\tau=RC$ ngắn, công suất tối đa $P_{max}=V^2/4R$ lớn.
- **Ví dụ:** tụ 3000 F, 2,7 V chứa $U=\frac{1}{2}\cdot3000\cdot2{,}7^2\approx 10{,}9$ kJ (khoảng 3 Wh). Với $R=0{,}3$ mΩ, $P_{max}\approx 6$ kW.
- Ứng dụng: tăng tốc, khởi động động cơ, thu năng lượng khi phanh. Trên xe, siêu tụ gánh các đỉnh công suất, còn pin cung cấp năng lượng cho quãng đường dài.

### 3. Lưu trữ bit trong ô nhớ DRAM

Mỗi ô gồm **một transistor và một tụ** (1T1C). Tụ cỡ 10 fF; có điện tích là bit 1, không có điện tích là bit 0.

- **Ghi:** mở transistor, đường bit nạp tụ lên $V_{DD}$ (bit 1) hoặc xả về 0 (bit 0), rồi đóng transistor để giữ điện tích.
- **Đọc:** nạp trước đường bit tới $V_{DD}/2$, mở transistor. Điện tích chia sẻ làm điện áp đường bit lệch một lượng nhỏ
$$\Delta V=\left(V_S-\frac{V_{DD}}{2}\right)\frac{C_S}{C_S+C_{BL}}$$
với $V_S$, $C_S$ là điện áp và điện dung của ô nhớ, $C_{BL}$ là điện dung đường bit. Bộ khuếch đại nhận biết dấu của $\Delta V$ để kết luận 1 hay 0. Việc đọc làm mất điện tích nên phải ghi lại ngay.
- **Làm tươi (refresh):** điện tích bị rò nên phải ghi lại định kỳ, thường mỗi 64 ms. Vì thế DRAM là bộ nhớ "động" và mất dữ liệu khi mất điện.
` },
      en: { b: r``, S: r`
- Parallel-plate capacitor in vacuum: $C=\varepsilon_0A/d$, $E=V/d=\sigma/\varepsilon_0$.
- Energy: $U=\frac{Q^2}{2C}=\frac{1}{2}CV^2=\frac{1}{2}QV$.
- Energy density: $u=\frac{1}{2}\varepsilon_0E^2$ (J/m³), valid for any electric field in vacuum.
`, A: r`
### 1. Deriving the energy density

To add a charge $dq$ to a capacitor that already holds charge $q$ takes work $dW=v\,dq=\frac{q}{C}dq$. The total work from 0 to $Q$ is the stored energy:

$$U=\int_0^Q\frac{q}{C}\,dq=\frac{Q^2}{2C}=\frac{1}{2}CV^2$$

Substitute $C=\varepsilon_0A/d$ and $V=Ed$ (uniform field because edge effects are neglected):

$$U=\frac{1}{2}\cdot\frac{\varepsilon_0A}{d}\cdot(Ed)^2=\frac{1}{2}\varepsilon_0E^2\,(Ad)$$

$Ad$ is exactly the volume of the region containing the field, so:

$$u=\frac{U}{Ad}=\frac{1}{2}\varepsilon_0E^2$$

With a linear dielectric, replace $\varepsilon_0$ by $\kappa\varepsilon_0$.

### 2. Physical meaning

$u$ is the energy contained in a unit volume of space where there is an electric field. $u$ depends only on $E$ at that point and is proportional to $E^2$: a field twice as strong gives four times the energy density. For a non-uniform field, $U=\int\frac{1}{2}\varepsilon_0E^2\,d\tau$ taken over the whole volume.

### 3. Why can the energy be considered to be stored in the electric field?

- **The formula contains only $E$ and the volume.** The plate size, charge and capacitance no longer appear. Wherever there is $E$, there is energy.
- **Thought experiment: pulling the plates apart.** Disconnect the capacitor from the source ($Q$ is constant, so $E$ is constant), then pull one plate a further $\Delta d$. The attraction between the plates is $F=\frac{1}{2}QE$, so the work needed is
$$W=\frac{1}{2}QE\,\Delta d=\frac{1}{2}(\varepsilon_0EA)E\,\Delta d=\frac{1}{2}\varepsilon_0E^2\,(A\,\Delta d)$$
This work is exactly $u$ times the volume of the new field region. The charge on the plates has not changed; only the field region has grown.
- **Electromagnetic waves** carry energy through vacuum, where there are no charges. This shows that the field really does carry energy.
`, B: r`
### 1. Comparing supercapacitors and rechargeable batteries

| | Supercapacitor | Rechargeable battery (Li-ion) |
|---|---|---|
| Mechanism | Mainly electrostatic: ions gather on the surface of porous electrodes and form an electric double layer | Chemical reaction: Li⁺ ions move into and out of the electrode material |
| Charge and discharge time | A few seconds to a few minutes | Usually tens of minutes to a few hours |
| Energy density | Low, about 5–10 Wh/kg | High, about 150–250 Wh/kg |
| Power density | Very high, up to about 10 kW/kg | Lower, usually about 0.3–3 kW/kg |
| Lifetime | About $10^6$ cycles | About $10^3$ cycles |
| Voltage during discharge | Falls linearly with charge, $V=Q/C$ | Almost constant |

A supercapacitor has a very large capacitance because $C\ \sim\ \varepsilon A/d$ with a huge area $A$ (activated carbon, about 1000 m²/g) and $d$ of only about a nanometre. The voltage of each cell is limited to about 2.7 V so that the electrolyte does not decompose, so the energy $\frac{1}{2}CV^2$ is still lower than that of a battery. These figures are typical orders of magnitude and vary between products.

### 2. Why do supercapacitors suit applications that need energy quickly?

- There is no waiting for chemical reactions or for diffusion in a solid, and the internal resistance $R$ is very small, so the time constant $\tau=RC$ is short and the maximum power $P_{max}=V^2/4R$ is large.
- **Example:** a 3000 F, 2.7 V capacitor stores $U=\frac{1}{2}\cdot3000\cdot2.7^2\approx 10.9$ kJ (about 3 Wh). With $R=0.3$ mΩ, $P_{max}\approx 6$ kW.
- Applications: acceleration, engine starting, energy recovery during braking. In a vehicle, the supercapacitor handles the power peaks while the battery supplies energy for the long distance.

### 3. Storing a bit in a DRAM cell

Each cell has **one transistor and one capacitor** (1T1C). The capacitor is about 10 fF; charged means bit 1, uncharged means bit 0.

- **Write:** turn on the transistor, the bit line charges the capacitor to $V_{DD}$ (bit 1) or discharges it to 0 (bit 0), then turn off the transistor to hold the charge.
- **Read:** precharge the bit line to $V_{DD}/2$ and turn on the transistor. Charge sharing shifts the bit-line voltage by a small amount
$$\Delta V=\left(V_S-\frac{V_{DD}}{2}\right)\frac{C_S}{C_S+C_{BL}}$$
where $V_S$, $C_S$ are the voltage and capacitance of the cell and $C_{BL}$ is the bit-line capacitance. An amplifier senses the sign of $\Delta V$ to decide 1 or 0. Reading destroys the stored charge, so it must be written back at once.
- **Refresh:** the charge leaks away, so it must be rewritten regularly, usually every 64 ms. That is why DRAM is called "dynamic" memory and loses its data when power is removed.
` },
    },
    mg: {
      vi: { b: r`khối phổ kế`, S: r`
- Lực Lorentz: $\vec F=q(\vec E+\vec v\times\vec B)$. Độ lớn phần từ: $F_B=|q|vB\,\sin\theta$.
- Lực từ luôn vuông góc với $\vec v$ nên không sinh công, chỉ làm đổi hướng.
- $\vec v\perp \vec B$ đều: quỹ đạo tròn, $r=mv/(|q|B)$, chu kỳ $T=2\pi m/(|q|B)$ không phụ thuộc $v$ (khi $v\ll c$).
`, A: r`
### 1. Biểu thức lực Lorentz

$$\vec F=q\vec E+q\,\vec v\times\vec B$$

$\vec v$ là vận tốc của hạt so với hệ quy chiếu trong đó đo $\vec E$ và $\vec B$. Chiều của $\vec v\times\vec B$ xác định theo quy tắc bàn tay phải; với $q<0$ thì đảo chiều.

### 2. So sánh tác dụng của điện trường và từ trường

| | Điện trường | Từ trường |
|---|---|---|
| Hạt đứng yên | Có lực $q\vec E$ | Không có lực (vì $v=0$) |
| Hạt chuyển động | Lực vẫn là $q\vec E$, không phụ thuộc $\vec v$ | Lực $q\vec v\times\vec B$; bằng 0 nếu $\vec v\parallel\vec B$ |
| Hướng lực | Song song với $\vec E$ | Vuông góc với cả $\vec v$ và $\vec B$ |
| Công và động năng | Có thể sinh công, đổi tốc độ | Không sinh công, tốc độ không đổi |
| Quỹ đạo trong trường đều | Parabol (hoặc thẳng) | Tròn hoặc xoắn ốc (thẳng nếu $\vec v\parallel\vec B$) |

Lực từ không sinh công vì công suất $P=q(\vec v\times\vec B)\cdot\vec v=0$.

### 3. Hai người quan sát

Giả sử trong phòng thí nghiệm chỉ có từ trường $\vec B$ và hạt chuyển động với vận tốc $\vec v$.

- **Người đứng yên trong phòng** thấy hạt chuyển động, nên giải thích hạt bị lệch do **lực từ** $q\vec v\times\vec B$.
- **Người chuyển động cùng hạt** (tại thời điểm xét) thấy hạt đứng yên, $v'=0$, nên lực từ bằng 0. Nhưng hạt vẫn bị gia tốc. Vậy người này phải kết luận có **điện trường** trong hệ của mình. Khi $v\ll c$:

$$\vec{E'}\approx\vec E+\vec v\times\vec B\ \Rightarrow\ \vec{F'}=q\vec{E'}\approx\vec F$$

Cả hai dự đoán cùng một hiện tượng, chỉ khác cách gọi phần nào là điện, phần nào là từ. Kết luận: điện trường và từ trường là hai mặt của **một trường điện từ thống nhất**; cách chia thành $\vec E$ và $\vec B$ phụ thuộc hệ quy chiếu. Ở vận tốc lớn, phép biến đổi chính xác theo thuyết tương đối có thêm hệ số $\gamma$.
`, B: r`
### 1. Dẫn ra bán kính quỹ đạo

Vì $\vec v\perp \vec B$, lực từ có độ lớn $F=|q|vB$ và luôn vuông góc với $\vec v$. Tốc độ không đổi, lực luôn hướng về một tâm, nên ion chuyển động tròn đều. Lực từ đóng vai trò lực hướng tâm:

$$|q|vB=\frac{mv^2}{r}\ \Rightarrow\ r=\frac{mv}{|q|B}$$

$r$ tăng khi $m$ hoặc $v$ tăng, và giảm khi $|q|$ hoặc $B$ tăng.

### 2. Xác định khối lượng ion không cần cân

Từ công thức trên $m=|q|Br/v$. Biết $B$, đo $r$ từ vị trí ion đập vào đầu thu (cách khe vào $2r$), còn vận tốc xác định theo một trong hai cách:

- **Bộ lọc vận tốc:** vùng có $\vec E\perp \vec B_1$; chỉ ion có $qE=qvB_1$, tức $v=E/B_1$, đi thẳng qua khe. Khi đó $\frac{m}{|q|}=\frac{B_1Br}{E}$.
- **Gia tốc bằng hiệu điện thế** $V$: $|q|V=\frac{1}{2}mv^2$. Khử $v$ được

$$\frac{m}{|q|}=\frac{B^2r^2}{2V}$$

**Ví dụ:** ion ¹²C⁺ và ¹³C⁺ gia tốc qua 2000 V, vào từ trường 0,2 T. Từ $r=\frac{1}{B}\sqrt{\frac{2mV}{q}}$ ta có $r_{12}\approx 11{,}15$ cm và $r_{13}\approx 11{,}61$ cm. Hai điểm chạm cách nhau $2\Delta r\approx 9$ mm, tách được dễ dàng.

**Lưu ý**

- Phép đo cho **tỉ số** $m/|q|$. Muốn có $m$ phải biết điện tích ion, thường là $e$ với ion hóa một lần.
- Phương pháp dựa trên **quán tính** của ion (định luật II Newton), không dựa trên trọng lực như cân; trọng lực của ion nhỏ không đáng kể so với lực từ.
- Phải làm trong chân không để ion không va chạm với phân tử khí.
` },
      en: { b: r`Mass spectrometer`, S: r`
- Lorentz force: $\vec F=q(\vec E+\vec v\times\vec B)$. Magnitude of the magnetic part: $F_B=|q|vB\,\sin\theta$.
- The magnetic force is always perpendicular to $\vec v$, so it does no work and only changes the direction of motion.
- $\vec v\perp\vec B$ in a uniform field: circular path, $r=mv/(|q|B)$, period $T=2\pi m/(|q|B)$, independent of $v$ (when $v\ll c$).
`, A: r`
### 1. Expression for the Lorentz force

$$\vec F=q\vec E+q\,\vec v\times\vec B$$

$\vec v$ is the velocity of the particle relative to the frame in which $\vec E$ and $\vec B$ are measured. The direction of $\vec v\times\vec B$ is given by the right-hand rule; for $q<0$ the direction is reversed.

### 2. Comparing the effects of electric and magnetic fields

| | Electric field | Magnetic field |
|---|---|---|
| Stationary particle | Force $q\vec E$ | No force (because $v=0$) |
| Moving particle | The force is still $q\vec E$, independent of $\vec v$ | Force $q\vec v\times\vec B$; zero if $\vec v\parallel\vec B$ |
| Direction of force | Parallel to $\vec E$ | Perpendicular to both $\vec v$ and $\vec B$ |
| Work and kinetic energy | Can do work and change the speed | Does no work, speed is constant |
| Path in a uniform field | Parabola (or straight line) | Circle or helix (straight line if $\vec v\parallel\vec B$) |

The magnetic force does no work because its power is $P=q(\vec v\times\vec B)\cdot\vec v=0$.

### 3. Two observers

Suppose that in the laboratory there is only a magnetic field $\vec B$ and the particle moves with velocity $\vec v$.

- **The observer at rest in the laboratory** sees a moving particle, and explains its deflection by the **magnetic force** $q\vec v\times\vec B$.
- **The observer moving with the particle** (at that instant) sees the particle at rest, $v'=0$, so the magnetic force is zero. But the particle still accelerates. So this observer must conclude that there is an **electric field** in their frame. When $v\ll c$:

$$\vec{E'}\approx\vec E+\vec v\times\vec B\ \Rightarrow\ \vec{F'}=q\vec{E'}\approx\vec F$$

Both predict the same event and differ only in which part they call electric and which part magnetic. Conclusion: electric and magnetic fields are two aspects of **one electromagnetic field**; how it splits into $\vec E$ and $\vec B$ depends on the reference frame. At high speed, the exact relativistic transformation has an extra factor $\gamma$.
`, B: r`
### 1. Deriving the radius of the path

Since $\vec v\perp\vec B$, the magnetic force has magnitude $F=|q|vB$ and is always perpendicular to $\vec v$. The speed is constant and the force always points to one centre, so the ion moves in uniform circular motion. The magnetic force is the centripetal force:

$$|q|vB=\frac{mv^2}{r}\ \Rightarrow\ r=\frac{mv}{|q|B}$$

$r$ increases when $m$ or $v$ increases, and decreases when $|q|$ or $B$ increases.

### 2. Finding the ion mass without a balance

From the formula above, $m=|q|Br/v$. $B$ is known, $r$ is measured from the place where the ion hits the detector (at distance $2r$ from the entrance slit), and the speed is found in one of two ways:

- **Velocity selector:** a region with $\vec E\perp\vec B_1$; only ions with $qE=qvB_1$, that is $v=E/B_1$, go straight through the slit. Then $\frac{m}{|q|}=\frac{B_1Br}{E}$.
- **Acceleration through a potential difference** $V$: $|q|V=\frac{1}{2}mv^2$. Eliminating $v$ gives

$$\frac{m}{|q|}=\frac{B^2r^2}{2V}$$

**Example:** ¹²C⁺ and ¹³C⁺ ions are accelerated through 2000 V and enter a 0.2 T field. From $r=\frac{1}{B}\sqrt{\frac{2mV}{q}}$ we get $r_{12}\approx 11.15$ cm and $r_{13}\approx 11.61$ cm. The two hit points are $2\Delta r\approx 9$ mm apart, so they are easily separated.

**Notes**

- The measurement gives the **ratio** $m/|q|$. To get $m$, the ion charge must be known, usually $e$ for single ionization.
- The method relies on the **inertia** of the ion (Newton's second law), not on gravity as a balance does; the weight of the ion is negligible compared with the magnetic force.
- It must be done in vacuum so that ions do not collide with gas molecules.
` },
    },
    cu: {
      vi: { b: r`phanh dòng Foucault`, S: r`
- Faraday: $ℰ=-\frac{d\Phi_B}{dt}$. Dấu trừ là định luật Lenz: dòng cảm ứng chống lại sự biến thiên từ thông sinh ra nó.
- Từ trường biến thiên sinh điện trường xoáy, đường sức khép kín, không phải trường thế.
- Vật dẫn chuyển động trong từ trường không đều có dòng Foucault, gây lực hãm; động năng biến thành nhiệt.
`, A: r`
### 1. So sánh hai loại điện trường

| | Điện trường tĩnh | Điện trường cảm ứng |
|---|---|---|
| Nguồn gốc | Điện tích đứng yên | Từ trường biến thiên theo thời gian |
| Đường sức | Hở: đi ra từ điện tích dương, đi vào điện tích âm | Khép kín, bao quanh vùng có $\vec B$ biến thiên |
| Lưu số theo đường kín | $\oint\vec E\cdot d\vec l=0$ | $\oint\vec E\cdot d\vec l=-\frac{d\Phi_B}{dt}$, nói chung khác 0 |
| Tính chất thế | Là trường thế; công không phụ thuộc đường đi | Không phải trường thế; công phụ thuộc đường đi |
| Điện thế vô hướng | Có: $\vec E=-\nabla V$ | Không thể biểu diễn chỉ bằng $-\nabla V$ |

Điểm chung: cả hai đều tác dụng lực $\vec F=q\vec E$ lên điện tích, kể cả điện tích đứng yên.

### 2. Vì sao điện trường cảm ứng không phải trường thế?

Định luật Faraday cho một đường cong kín đứng yên:

$$\oint\vec E\cdot d\vec l=-\frac{d\Phi_B}{dt}$$

Công của điện trường khi đưa điện tích $q$ đi hết một vòng là

$$W=q\oint\vec E\cdot d\vec l=-q\frac{d\Phi_B}{dt}$$

Trường thế đòi hỏi công theo mọi đường kín bằng 0. Khi từ thông qua vòng biến thiên, $W\ne 0$, nên trường không phải trường thế.

Lập luận bằng phản chứng: nếu có điện thế $V$ đơn trị với $\vec E=-\nabla V$ thì đi một vòng về điểm đầu phải có $\oint\vec E\cdot d\vec l=V_{\text{đầu}}-V_{\text{cuối}}=0$, mâu thuẫn với định luật Faraday. Chính vì đi một vòng vẫn nhận được năng lượng mà điện trường cảm ứng duy trì được dòng điện trong mạch kín, như trong máy phát và máy biến áp.
`, B: r`
### 1. Sự hình thành dòng Foucault và lực hãm

{{fig:eddy}}

Xét tấm kim loại chuyển động sang phải qua vùng từ trường hướng vào trong trang giấy:

1. **Faraday:** phần tấm đang đi vào vùng từ trường có từ thông tăng; phần đang đi ra có từ thông giảm. Cả hai đều xuất hiện suất điện động cảm ứng, tạo các dòng điện khép kín trong lòng tấm.
2. **Lenz:** ở phía đi vào, dòng chạy ngược chiều kim đồng hồ để tạo từ trường hướng ra, chống lại sự tăng. Ở phía đi ra, dòng chạy cùng chiều kim đồng hồ để chống lại sự giảm.
3. **Lực hãm:** trong vùng từ trường cả hai vòng đều có dòng hướng lên. Lực $\vec F=I\vec L\times\vec B$ lên dòng này hướng sang trái, **ngược chiều chuyển động**.

Nếu lực cùng chiều chuyển động thì tấm sẽ tự tăng tốc và vừa sinh nhiệt vừa tăng động năng, trái với bảo toàn năng lượng.

### 2. Ảnh hưởng của từ trường và tốc độ

Mô hình đơn giản: vùng từ trường có bề rộng $L$ (theo phương vuông góc với $\vec v$), điện trở hiệu dụng của đường dòng là $R$:

$$ℰ=BLv,\quad I=\frac{BLv}{R},\quad F=BIL=\frac{B^2L^2}{R}v$$

{{fig:brake}}

- **Từ trường:** $F\propto B^2$. Tăng $B$ gấp đôi thì lực hãm gấp bốn, vì $B$ vừa quyết định dòng cảm ứng vừa quyết định lực lên dòng đó. Dùng nam châm điện có thể điều chỉnh lực phanh qua dòng kích từ.
- **Tốc độ thấp:** $F\propto v$. Khi $v\to 0$ thì $F\to 0$, nên phanh Foucault **không giữ được xe đứng yên**; vẫn cần phanh cơ khí để dừng hẳn.
- **Tốc độ cao:** từ trường của chính dòng Foucault trở nên đáng kể, đẩy từ trường ngoài ra khỏi tấm. Lực đạt cực đại tại tốc độ tới hạn $v_c$ rồi giảm dần, gần đúng theo $F=F_{max}\frac{2v/v_c}{1+(v/v_c)^2}$.
- **Vật liệu:** điện trở suất nhỏ (đồng, nhôm) cho dòng lớn, lực hãm mạnh ở tốc độ thấp. Xẻ rãnh tấm kim loại cắt đường dòng nên lực giảm mạnh.

### 3. So sánh với phanh tái sinh

| | Phanh Foucault | Phanh tái sinh (xe điện) |
|---|---|---|
| Chuyển hóa năng lượng | Động năng → điện năng của dòng Foucault → **nhiệt** (Joule) trong tấm hoặc ray | Động năng → điện năng (động cơ chạy như máy phát) → **hóa năng** trong pin |
| Thu hồi năng lượng | Không | Có một phần; còn lại mất do điện trở, ma sát, bộ biến đổi và pin |
| Ưu điểm | Đơn giản, không tiếp xúc, không mòn má phanh, tốt ở tốc độ cao | Tiết kiệm năng lượng, tăng quãng đường |
| Hạn chế | Phải tản nhiệt; yếu ở tốc độ thấp | Phụ thuộc khả năng nhận điện của pin; yếu ở tốc độ rất thấp |

Điểm chung: cả hai dựa trên cảm ứng điện từ và định luật Lenz. Khác nhau ở chỗ dòng cảm ứng bị tiêu tán ngay trong kim loại hay được dẫn ra mạch ngoài để tích trữ.
` },
      en: { b: r`Eddy-current braking`, S: r`
- Faraday: $ℰ=-\frac{d\Phi_B}{dt}$. The minus sign is Lenz's law: the induced current opposes the change in flux that produces it.
- A changing magnetic field creates an induced electric field with closed field lines, which is not conservative.
- A conductor moving through a non-uniform magnetic field has eddy currents, which cause a braking force; kinetic energy becomes heat.
`, A: r`
### 1. Comparing the two kinds of electric field

| | Electrostatic field | Induced electric field |
|---|---|---|
| Origin | Charges at rest | Magnetic field changing with time |
| Field lines | Open: leave positive charges and enter negative charges | Closed loops around the region where $\vec B$ changes |
| Circulation around a closed path | $\oint\vec E\cdot d\vec l=0$ | $\oint\vec E\cdot d\vec l=-\frac{d\Phi_B}{dt}$, generally not zero |
| Conservative property | Conservative; work does not depend on the path | Not conservative; work depends on the path |
| Scalar potential | Yes: $\vec E=-\nabla V$ | Cannot be written as $-\nabla V$ alone |

In common: both exert a force $\vec F=q\vec E$ on a charge, even a charge at rest.

### 2. Why is an induced electric field non-conservative?

Faraday's law for a stationary closed path:

$$\oint\vec E\cdot d\vec l=-\frac{d\Phi_B}{dt}$$

The work done by the field when a charge $q$ goes once around the loop is

$$W=q\oint\vec E\cdot d\vec l=-q\frac{d\Phi_B}{dt}$$

A conservative field requires the work around every closed path to be zero. When the flux through the loop changes, $W\ne 0$, so the field is not conservative.

Proof by contradiction: if there were a single-valued potential $V$ with $\vec E=-\nabla V$, then going once around back to the starting point would give $\oint\vec E\cdot d\vec l=V_{\text{start}}-V_{\text{end}}=0$, which contradicts Faraday's law. It is exactly because a charge still gains energy in one full loop that an induced field can keep a current flowing in a closed circuit, as in generators and transformers.
`, B: r`
### 1. How eddy currents and the braking force arise

{{fig:eddy}}

Consider a metal plate moving to the right through a region of magnetic field pointing into the page:

1. **Faraday:** the part of the plate entering the field has increasing flux; the part leaving has decreasing flux. Both have an induced emf, which drives closed currents inside the plate.
2. **Lenz:** on the entering side the current flows counterclockwise to create a field out of the page, opposing the increase. On the leaving side the current flows clockwise to oppose the decrease.
3. **Braking force:** inside the field region both loops carry current upward. The force $\vec F=I\vec L\times\vec B$ on this current points to the left, **opposite to the motion**.

If the force were along the motion, the plate would speed up by itself while producing both heat and more kinetic energy, which violates energy conservation.

### 2. Effect of magnetic field and speed

Simple model: the field region has width $L$ (perpendicular to $\vec v$) and the effective resistance of the current path is $R$:

$$ℰ=BLv,\quad I=\frac{BLv}{R},\quad F=BIL=\frac{B^2L^2}{R}v$$

{{fig:brake}}

- **Magnetic field:** $F\propto B^2$. Doubling $B$ gives four times the braking force, because $B$ determines both the induced current and the force on that current. With an electromagnet, the braking force can be adjusted through the excitation current.
- **Low speed:** $F\propto v$. When $v\to 0$, $F\to 0$, so an eddy-current brake **cannot hold a vehicle at rest**; a mechanical brake is still needed to stop completely.
- **High speed:** the field of the eddy currents themselves becomes significant and pushes the external field out of the plate. The force reaches a maximum at a critical speed $v_c$ and then falls, approximately as $F=F_{max}\frac{2v/v_c}{1+(v/v_c)^2}$.
- **Material:** low resistivity (copper, aluminium) gives large currents and strong braking at low speed. Cutting slots in the plate breaks the current paths, so the force drops sharply.

### 3. Comparison with regenerative braking

| | Eddy-current brake | Regenerative brake (electric vehicle) |
|---|---|---|
| Energy conversion | Kinetic energy → electrical energy of eddy currents → **heat** (Joule) in the plate or rail | Kinetic energy → electrical energy (motor works as a generator) → **chemical energy** in the battery |
| Energy recovery | None | Partial; the rest is lost in resistance, friction, converter and battery |
| Advantages | Simple, no contact, no pad wear, good at high speed | Saves energy, increases range |
| Limits | Heat must be removed; weak at low speed | Depends on how much power the battery can accept; weak at very low speed |

In common: both rely on electromagnetic induction and Lenz's law. The difference is whether the induced current is dissipated in the metal itself or led to an external circuit for storage.
` },
    },
    rl: {
      vi: { b: r`hệ số phẩm chất`, S: r`
- Mạch RLC nối tiếp không nguồn và hệ khối lượng – lò xo – cản nhớt có cùng dạng phương trình vi phân.
- $L$ và $C$ tích trữ, trao đổi năng lượng; $R$ tiêu tán năng lượng thành nhiệt.
- Hệ số phẩm chất $Q=\frac{\omega_0L}{R}=\frac{\omega_0}{\Delta\omega}$: $Q$ lớn thì ít tổn hao, băng hẹp, đáp ứng chậm. Trong chủ đề này $q$ là điện tích, $Q$ là hệ số phẩm chất.
`, A: r`
### 1. Thiết lập phương trình vi phân

**Mạch RLC:** theo định luật Kirchhoff, tổng điện áp quanh mạch không nguồn bằng 0:

$$L\frac{di}{dt}+Ri+\frac{q}{C}=0,\quad i=\frac{dq}{dt}\ \Rightarrow\ L\frac{d^2q}{dt^2}+R\frac{dq}{dt}+\frac{q}{C}=0$$

**Hệ cơ:** vật khối lượng $m$ chịu lực đàn hồi $-kx$ và lực cản nhớt $-bv$. Theo định luật II Newton:

$$m\frac{d^2x}{dt^2}=-kx-b\frac{dx}{dt}\ \Rightarrow\ m\frac{d^2x}{dt^2}+b\frac{dx}{dt}+kx=0$$

### 2. So sánh và đại lượng tương ứng

Hai phương trình giống hệt nhau về dạng toán học, chỉ khác ký hiệu:

| Mạch điện | Hệ cơ học |
|---|---|
| Điện tích $q$ | Li độ $x$ |
| Dòng điện $i=dq/dt$ | Vận tốc $v=dx/dt$ |
| Độ tự cảm $L$ (quán tính điện) | Khối lượng $m$ |
| Điện trở $R$ | Hệ số cản $b$ |
| Nghịch đảo điện dung $1/C$ | Độ cứng $k$ |
| Năng lượng từ $\frac{1}{2}Li^2$ | Động năng $\frac{1}{2}mv^2$ |
| Năng lượng điện $\frac{q^2}{2C}$ | Thế năng đàn hồi $\frac{1}{2}kx^2$ |
| $\omega_0=\frac{1}{\sqrt{LC}}$ | $\omega_0=\sqrt{\frac{k}{m}}$ |

**Nghiệm khi cản yếu** ($R<2\sqrt{L/C}$):

$$q(t)=q_0e^{-Rt/2L}\,\cos(\omega't+\varphi),\quad\omega'=\sqrt{\frac{1}{LC}-\frac{R^2}{4L^2}}$$

Tương tự cho hệ cơ: biên độ giảm theo $e^{-bt/2m}$, với $\omega'=\sqrt{\frac{k}{m}-\frac{b^2}{4m^2}}$.

- $R<2\sqrt{L/C}$: dao động tắt dần (underdamped).
- $R=2\sqrt{L/C}$: tắt dần tới hạn (critically damped), về cân bằng nhanh nhất mà không dao động.
- $R>2\sqrt{L/C}$: quá cản (overdamped), không dao động, về cân bằng chậm.

### 3. Vai trò của R, L, C

- **C** tích trữ năng lượng trong **điện trường**, $\frac{q^2}{2C}$; đóng vai trò "lò xo" kéo hệ về cân bằng.
- **L** tích trữ năng lượng trong **từ trường**, $\frac{1}{2}Li^2$; chống lại sự thay đổi dòng, nên khi tụ đã hết điện tích dòng vẫn tiếp tục chạy và nạp ngược tụ.
- **R** không tích trữ mà **tiêu tán** năng lượng thành nhiệt. Nhân phương trình mạch với $i$:

$$\frac{d}{dt}\left(\frac{1}{2}Li^2+\frac{q^2}{2C}\right)=-Ri^2\le 0$$

Năng lượng chuyển qua lại giữa $C$ và $L$, mỗi chu kỳ mất một phần trên $R$. Tốc độ tắt được quyết định bởi $R/2L$: $R$ lớn thì tắt nhanh, $L$ lớn thì tắt chậm. $C$ (cùng với $L$) quyết định tần số. Nếu $R=0$, dao động duy trì mãi với tần số $\omega_0$.
`, B: r`
### 1. Định nghĩa và các mối liên hệ

$$Q=2\pi\frac{E_{\text{tích trữ}}}{E_{\text{mất trong 1 chu kỳ}}}$$

tức $2\pi$ lần tỉ số giữa năng lượng tích trữ và năng lượng mất đi trong một chu kỳ tại cộng hưởng. Với mạch RLC nối tiếp:

$$Q=\frac{\omega_0L}{R}=\frac{1}{R}\sqrt{\frac{L}{C}}$$

- **Tổn hao:** $R$ nhỏ thì mỗi chu kỳ mất ít năng lượng, $Q$ lớn.
- **Tắt dần:** hệ số suy giảm tỉ đối $\zeta=\frac{1}{2Q}$. Khi $Q\gg 1$, năng lượng giảm theo $e^{-t/\tau}$ với $\tau=\frac{L}{R}=\frac{Q}{\omega_0}$. Dao động chỉ xảy ra khi $Q>\frac{1}{2}$.
- **Băng thông** (giữa hai điểm nửa công suất): $\Delta\omega=\frac{R}{L}=\frac{\omega_0}{Q}$, hay $\Delta f=\frac{f_0}{Q}$.

Từ đó $\tau\cdot\Delta\omega=1$: **băng càng hẹp thì đáp ứng càng chậm**, không thể có cả hai cùng lúc.

{{fig:reson}}

### 2. Ảnh hưởng của việc tăng hoặc giảm Q

| | Tăng $Q$ | Giảm $Q$ |
|---|---|---|
| Chọn lọc tần số | Tốt: đỉnh nhọn, băng hẹp | Kém: đỉnh thoải, băng rộng |
| Thời gian lưu năng lượng | Dài | Ngắn |
| Tốc độ đáp ứng | Chậm: cần nhiều chu kỳ để đạt biên độ ổn định | Nhanh |

**Ví dụ tại** $f_0=5$ GHz: $Q=100$ cho $\Delta f=50$ MHz, $\tau\approx 3{,}2$ ns. $Q=10^6$ cho $\Delta f=5$ kHz, $\tau\approx 32$ µs.

### 3. Vì sao mỗi ứng dụng cần Q khác nhau?

- **Máy thu radio AM:** kênh rộng khoảng 10 kHz quanh sóng mang 1 MHz, cần $Q\ \sim\ 100$. $Q$ quá thấp thì lẫn đài bên cạnh; quá cao thì cắt mất phần rìa của tín hiệu âm thanh.
- **5G/6G:** kênh rộng (tới 100 MHz ở dải dưới 7 GHz) để truyền dữ liệu nhanh. Mạch phải cho cả kênh đi qua nên $Q$ tổng cộng của mạch cộng hưởng không được quá cao. Tuy vậy, từng phần tử trong bộ lọc vẫn cần $Q$ riêng cao để ít tổn hao và sườn lọc dốc.
- **Máy tính lượng tử siêu dẫn:** bộ cộng hưởng lưu trữ cần $Q$ rất cao (từ $10^6$ trở lên) để giữ trạng thái lượng tử lâu. Ngược lại, bộ cộng hưởng đọc qubit dùng $Q$ thấp hơn (cỡ $10^3$–$10^4$) để lấy tín hiệu ra nhanh trước khi qubit mất kết hợp.
- **Giảm chấn, mạch xung:** cần $Q$ thấp để dao động tắt nhanh.

Kết luận: không có $Q$ "tốt nhất"; giá trị phù hợp là sự cân bằng giữa chọn lọc, thời gian lưu năng lượng và tốc độ.
` },
      en: { b: r`Quality factor`, S: r`
- A source-free series RLC circuit and a mass–spring–viscous damper system have differential equations of the same form.
- $L$ and $C$ store and exchange energy; $R$ dissipates energy as heat.
- Quality factor $Q=\frac{\omega_0L}{R}=\frac{\omega_0}{\Delta\omega}$: a large $Q$ means small loss, a narrow band and a slow response. In this topic $q$ is charge and $Q$ is the quality factor.
`, A: r`
### 1. Setting up the differential equations

**RLC circuit:** by Kirchhoff's loop rule, the total voltage around a source-free circuit is zero:

$$L\frac{di}{dt}+Ri+\frac{q}{C}=0,\quad i=\frac{dq}{dt}\ \Rightarrow\ L\frac{d^2q}{dt^2}+R\frac{dq}{dt}+\frac{q}{C}=0$$

**Mechanical system:** a mass $m$ feels the spring force $-kx$ and the viscous force $-bv$. By Newton's second law:

$$m\frac{d^2x}{dt^2}=-kx-b\frac{dx}{dt}\ \Rightarrow\ m\frac{d^2x}{dt^2}+b\frac{dx}{dt}+kx=0$$

### 2. Comparison and corresponding quantities

The two equations have exactly the same mathematical form; only the symbols differ:

| Electric circuit | Mechanical system |
|---|---|
| Charge $q$ | Displacement $x$ |
| Current $i=dq/dt$ | Velocity $v=dx/dt$ |
| Inductance $L$ (electrical inertia) | Mass $m$ |
| Resistance $R$ | Damping coefficient $b$ |
| Reciprocal of capacitance $1/C$ | Spring constant $k$ |
| Magnetic energy $\frac{1}{2}Li^2$ | Kinetic energy $\frac{1}{2}mv^2$ |
| Electric energy $\frac{q^2}{2C}$ | Elastic potential energy $\frac{1}{2}kx^2$ |
| $\omega_0=\frac{1}{\sqrt{LC}}$ | $\omega_0=\sqrt{\frac{k}{m}}$ |

**Solution for light damping** ($R<2\sqrt{L/C}$):

$$q(t)=q_0e^{-Rt/2L}\,\cos(\omega't+\varphi),\quad\omega'=\sqrt{\frac{1}{LC}-\frac{R^2}{4L^2}}$$

Similarly for the mechanical system: the amplitude falls as $e^{-bt/2m}$, with $\omega'=\sqrt{\frac{k}{m}-\frac{b^2}{4m^2}}$.

- $R<2\sqrt{L/C}$: underdamped, oscillation with decreasing amplitude.
- $R=2\sqrt{L/C}$: critically damped, returns to equilibrium fastest without oscillating.
- $R>2\sqrt{L/C}$: overdamped, no oscillation, returns to equilibrium slowly.

### 3. Roles of R, L and C

- **C** stores energy in the **electric field**, $\frac{q^2}{2C}$; it acts as the "spring" that pulls the system back to equilibrium.
- **L** stores energy in the **magnetic field**, $\frac{1}{2}Li^2$; it opposes changes in current, so when the capacitor is empty the current keeps flowing and charges the capacitor the other way.
- **R** stores nothing and **dissipates** energy as heat. Multiply the circuit equation by $i$:

$$\frac{d}{dt}\left(\frac{1}{2}Li^2+\frac{q^2}{2C}\right)=-Ri^2\le 0$$

Energy moves back and forth between $C$ and $L$, and part of it is lost in $R$ in each cycle. The damping rate is set by $R/2L$: a large $R$ damps quickly, a large $L$ damps slowly. $C$ (together with $L$) sets the frequency. If $R=0$, the oscillation continues forever at frequency $\omega_0$.
`, B: r`
### 1. Definition and relationships

$$Q=2\pi\frac{E_{\text{stored}}}{E_{\text{lost per cycle}}}$$

that is, $2\pi$ times the ratio of the energy stored to the energy lost in one cycle at resonance. For a series RLC circuit:

$$Q=\frac{\omega_0L}{R}=\frac{1}{R}\sqrt{\frac{L}{C}}$$

- **Dissipation:** a small $R$ means little energy lost per cycle and a large $Q$.
- **Damping:** the damping ratio is $\zeta=\frac{1}{2Q}$. When $Q\gg 1$, the energy falls as $e^{-t/\tau}$ with $\tau=\frac{L}{R}=\frac{Q}{\omega_0}$. Oscillation occurs only when $Q>\frac{1}{2}$.
- **Bandwidth** (between the two half-power points): $\Delta\omega=\frac{R}{L}=\frac{\omega_0}{Q}$, or $\Delta f=\frac{f_0}{Q}$.

It follows that $\tau\cdot\Delta\omega=1$: **the narrower the band, the slower the response**; you cannot have both at once.

{{fig:reson}}

### 2. Effect of increasing or decreasing Q

| | Increase $Q$ | Decrease $Q$ |
|---|---|---|
| Frequency selectivity | Good: sharp peak, narrow band | Poor: flat peak, wide band |
| Energy storage time | Long | Short |
| Response speed | Slow: many cycles needed to reach a steady amplitude | Fast |

**Example at** $f_0=5$ GHz: $Q=100$ gives $\Delta f=50$ MHz, $\tau\approx 3.2$ ns. $Q=10^6$ gives $\Delta f=5$ kHz, $\tau\approx 32$ µs.

### 3. Why do different applications need different Q?

- **AM radio receiver:** the channel is about 10 kHz wide around a 1 MHz carrier, so $Q\ \sim\ 100$ is needed. If $Q$ is too low, neighbouring stations mix in; if it is too high, the edges of the audio signal are cut off.
- **5G/6G:** the channel is wide (up to 100 MHz below 7 GHz) to send data fast. The circuit must let the whole channel through, so the total $Q$ of the resonant circuit must not be too high. However, each element in the filter still needs a high $Q$ of its own for small loss and steep filter edges.
- **Superconducting quantum computer:** a storage resonator needs a very high $Q$ (from $10^6$ up) to keep the quantum state for a long time. In contrast, the resonator that reads the qubit uses a lower $Q$ (about $10^3$–$10^4$) to get the signal out quickly before the qubit loses coherence.
- **Shock absorbers, pulse circuits:** a low $Q$ is needed so that oscillations die out quickly.

Conclusion: there is no "best" $Q$; the right value balances selectivity, energy storage time and speed.
` },
    },
    kh: {
      vi: { b: r`thoát khí qua lỗ nhỏ (effusion)`, S: r`
- Áp suất: $p=\frac{1}{3}nm\langle v^2\rangle$, với $n$ là mật độ số phân tử, dấu ngoặc nhọn chỉ giá trị trung bình.
- Nhiệt độ: $\frac{1}{2}m\langle v^2\rangle=\frac{3}{2}kT$.
- Phân bố Maxwell: $f(v)=4\pi\left(\frac{m}{2\pi kT}\right)^{3/2}v^2e^{-mv^2/2kT}$.
- $v_{mp}=\sqrt{\frac{2kT}{m}}$, $v_{avg}=\sqrt{\frac{8kT}{\pi m}}$, $v_{rms}=\sqrt{\frac{3kT}{m}}$. Thông lượng thoát qua lỗ nhỏ: $\Phi=\frac{1}{4}n\,v_{avg}$.
`, A: r`
### 1. Các giả thiết của mô hình

1. Khí gồm rất nhiều phân tử giống nhau, chuyển động hỗn loạn không ngừng, mọi hướng như nhau.
2. Kích thước phân tử rất nhỏ so với khoảng cách giữa chúng (coi là chất điểm).
3. Các phân tử không tương tác, trừ khi va chạm.
4. Va chạm giữa các phân tử và với thành bình là hoàn toàn đàn hồi, thời gian va chạm rất ngắn.
5. Chuyển động tuân theo các định luật Newton.

### 2. Ý nghĩa vi mô của nhiệt độ tuyệt đối

Từ va chạm với thành bình, mô hình cho $pV=\frac{1}{3}Nm\langle v^2\rangle$. So với phương trình trạng thái $pV=NkT$:

$$\langle K_{tt}\rangle=\frac{1}{2}m\langle v^2\rangle=\frac{3}{2}kT$$

Nhiệt độ tuyệt đối là thước đo **động năng tịnh tiến trung bình** của phân tử. Ở cùng nhiệt độ, mọi khí lý tưởng có cùng $\langle K_{tt}\rangle$, nên phân tử nhẹ chuyển động nhanh hơn. $T$ là tính chất thống kê của cả tập hợp, không có nghĩa với một phân tử riêng lẻ.

### 3. Vì sao có một phân bố tốc độ liên tục?

- **Va chạm trao đổi năng lượng.** Dù ban đầu mọi phân tử có cùng tốc độ, chỉ sau vài va chạm (đa số là lệch tâm) có phân tử nhanh lên, có phân tử chậm lại. Trạng thái "một tốc độ" không tồn tại lâu.
- **Rất nhiều cách phân chia vận tốc** cho cùng tổng năng lượng, tức cùng nhiệt độ. Trạng thái cân bằng là phân bố ứng với số cách phân chia nhiều nhất, và đó là phân bố Maxwell.

Hình dạng của $f(v)$ là tích của hai yếu tố: $4\pi v^2$ (số trạng thái vận tốc có tốc độ quanh $v$, tăng theo $v$) và $e^{-mv^2/2kT}$ (xác suất có năng lượng lớn, giảm nhanh theo $v$). Vì vậy đường cong bắt đầu từ 0, đạt đỉnh rồi giảm với đuôi dài về phía tốc độ cao.

{{fig:maxwell}}

### 4. So sánh $v_{mp}$ và $v_{rms}$

| | $v_{mp}$ | $v_{rms}$ |
|---|---|---|
| Định nghĩa | Tốc độ tại đỉnh, $df/dv=0$ | $\sqrt{\langle v^2\rangle}$ |
| Giá trị | $\sqrt{2kT/m}\approx 1{,}414\sqrt{kT/m}$ | $\sqrt{3kT/m}\approx 1{,}732\sqrt{kT/m}$ |
| Ý nghĩa | Tốc độ có xác suất lớn nhất | Tốc độ ứng với động năng trung bình |
| Dùng cho | Vị trí đỉnh, thang tốc độ của phân bố | $\langle K\rangle=\frac{1}{2}mv_{rms}^2$, $p=\frac{1}{3}nmv_{rms}^2$ |

- **Tìm** $v_{mp}$: $\frac{d}{dv}\left(v^2e^{-mv^2/2kT}\right)=0\Rightarrow 2v-\frac{mv^3}{kT}=0\Rightarrow v_{mp}=\sqrt{\frac{2kT}{m}}$.
- **Liên quan tới thoát khí:** có thể viết $f(v)\propto v^2e^{-v^2/v_{mp}^2}$, nên $v_{mp}$ là thang đo cho biết phần đuôi tốc độ cao nhiều hay ít. Tỉ lệ phân tử vượt một tốc độ ngưỡng $v_0$ (ví dụ tốc độ thoát khỏi hành tinh) phụ thuộc chủ yếu vào $v_0/v_{mp}$.
- **Vì sao** $v_{rms}$ **gắn với động năng và áp suất:** cả hai đại lượng đều tỉ lệ với $\langle v^2\rangle$ chứ không phải với $\langle v\rangle$.

> **Hai điểm trong đề nên hiểu cho chính xác.** (1) Đề gọi $v_{mp}$ là một "average", nhưng $v_{mp}$ là *mode* (giá trị có xác suất lớn nhất), không phải giá trị trung bình. (2) Thông lượng thoát qua lỗ nhỏ được tính bằng $v_{avg}$, không phải $v_{mp}$. $v_{mp}$ chỉ liên quan vì nó quy định thang tốc độ. Phân tử thoát ra có phân bố $\propto v^3e^{-v^2/v_{mp}^2}$, đỉnh ở $\sqrt{3kT/m}$, nhanh hơn phân tử trong bình.

### 5. Vì sao $v_{mp}<v_{avg}<v_{rms}$?

- $v_{avg}<v_{rms}$: phương sai luôn dương, $\langle v^2\rangle-\langle v\rangle^2>0$, vì các phân tử không cùng một tốc độ.
- $v_{mp}<v_{avg}$: phân bố lệch phải, đuôi dài ở tốc độ cao kéo giá trị trung bình về bên phải đỉnh.
- Tính trực tiếp: $\sqrt{2}:\sqrt{8/\pi}:\sqrt{3}\approx 1{,}414:1{,}596:1{,}732$. Ví dụ N₂ ở 300 K: khoảng 422, 476 và 517 m/s.
`, B: r`
### 1. Vì sao tốc độ thoát tỉ lệ với mật độ và tốc độ trung bình?

Lỗ phải nhỏ hơn nhiều so với quãng đường tự do trung bình, khi đó phân tử bay qua lỗ từng cái một và không làm xáo trộn cân bằng trong bình. Trong thời gian $dt$, phân tử có tốc độ $v$, bay lệch góc $\theta$ so với pháp tuyến, sẽ qua lỗ diện tích $A$ nếu nằm trong hình trụ xiên thể tích $Av\,\cos\theta\,dt$. Lấy trung bình theo mọi hướng (chỉ nửa số phân tử bay về phía lỗ) cho thừa số $\frac{1}{4}$:

$$\Phi=\frac{1}{A}\frac{dN}{dt}=\frac{1}{4}n\,v_{avg}=\frac{p}{\sqrt{2\pi mkT}}$$

Càng đông phân tử ($n$ lớn) và bay càng nhanh ($v_{avg}$ lớn) thì càng nhiều phân tử tới lỗ mỗi giây.

**Khí nhẹ thoát nhanh hơn:** cùng $T$ thì cùng động năng trung bình, nên $v_{avg}\propto 1/\sqrt{M}$. Với cùng $n$ và $T$, tức cùng áp suất (định luật Graham):

$$\frac{\Phi_1}{\Phi_2}=\sqrt{\frac{M_2}{M_1}}$$

Ví dụ He thoát nhanh hơn N₂ khoảng $\sqrt{28/4}\approx 2{,}65$ lần.

### 2. Ảnh hưởng của nhiệt độ và khối lượng mol

| Điều kiện | Phụ thuộc của $\Phi$ | Khi tăng $T$ |
|---|---|---|
| Giữ $n$ không đổi (bình kín, thể tích cố định) | $\Phi\propto n\sqrt{T/M}$ | Tăng |
| Giữ $p$ không đổi | $\Phi\propto p/\sqrt{MT}$ | Giảm, vì $n=p/kT$ giảm nhanh hơn $v_{avg}$ tăng |

**Đọc tín hiệu máy dò rò chân không**

- Thường dùng **heli**: nhẹ nên qua khe nhanh, trơ, và chỉ có khoảng 5 ppm trong không khí nên nền nhiễu thấp.
- Tín hiệu heli phải quy đổi khi muốn biết độ rò của không khí. Trong chế độ dòng phân tử, ở cùng điều kiện, $q_{\text{khí}}\approx q_{He}\sqrt{4/29}\approx 0{,}37\,q_{He}$.
- Cùng một lỗ, tín hiệu thay đổi khi nhiệt độ hoặc loại khí thay đổi. Vì vậy phải hiệu chuẩn máy và ghi rõ loại khí, nhiệt độ, chênh áp. Tín hiệu tăng không nhất thiết là lỗ to ra.

### 3. Vì sao chỉ biết áp suất là chưa đủ?

- $\Phi=p/\sqrt{2\pi mkT}$ phụ thuộc cả $m$ và $T$. Hai bình cùng áp suất nhưng khác khí hoặc khác nhiệt độ có tốc độ thoát khác nhau.
- Trong hỗn hợp, áp suất tổng không cho biết thành phần; mỗi khí thoát theo áp suất riêng phần và khối lượng của nó.
- Khả năng **tách** phụ thuộc tỉ số khối lượng. Với ²³⁵UF₆ và ²³⁸UF₆, hệ số tách lý tưởng mỗi tầng chỉ là $\sqrt{352/349}\approx 1{,}0043$, nên cần hàng nghìn tầng, dù áp suất là bao nhiêu.
- Công thức chỉ đúng khi lỗ nhỏ hơn quãng đường tự do trung bình; áp suất cao thì dòng chuyển sang chảy nhớt và quy luật khác đi.

**Vì sao phải dùng phân bố Maxwell thay cho một tốc độ?** Phân tử nhanh tới lỗ thường xuyên hơn, nên thông lượng là trung bình có trọng số theo $v$ trên toàn phân bố: $\Phi=\frac{n}{4}\int_0^\infty vf(v)\,dv$. Nếu dùng nhầm $v_{rms}$ thì sai khoảng 8,5%. Dùng một tốc độ duy nhất cũng không giải thích được vì sao phân tử thoát ra có động năng trung bình $2kT$, lớn hơn $\frac{3}{2}kT$ của khí trong bình.
` },
      en: { b: r`Effusion through a small hole`, S: r`
- Pressure: $p=\frac{1}{3}nm\langle v^2\rangle$, where $n$ is the number density of molecules and angle brackets mean the average value.
- Temperature: $\frac{1}{2}m\langle v^2\rangle=\frac{3}{2}kT$.
- Maxwell distribution: $f(v)=4\pi\left(\frac{m}{2\pi kT}\right)^{3/2}v^2e^{-mv^2/2kT}$.
- $v_{mp}=\sqrt{\frac{2kT}{m}}$, $v_{avg}=\sqrt{\frac{8kT}{\pi m}}$, $v_{rms}=\sqrt{\frac{3kT}{m}}$. Flux through a small hole: $\Phi=\frac{1}{4}n\,v_{avg}$.
`, A: r`
### 1. Assumptions of the model

1. The gas consists of very many identical molecules in constant random motion, with all directions equally likely.
2. The molecules are very small compared with the distance between them (treated as points).
3. The molecules do not interact except during collisions.
4. Collisions between molecules and with the walls are perfectly elastic and last a very short time.
5. The motion obeys Newton's laws.

### 2. Microscopic meaning of absolute temperature

From collisions with the walls, the model gives $pV=\frac{1}{3}Nm\langle v^2\rangle$. Comparing with the equation of state $pV=NkT$:

$$\langle K_{tr}\rangle=\frac{1}{2}m\langle v^2\rangle=\frac{3}{2}kT$$

Absolute temperature measures the **average translational kinetic energy** of the molecules. At the same temperature all ideal gases have the same $\langle K_{tr}\rangle$, so lighter molecules move faster. $T$ is a statistical property of the whole collection and has no meaning for a single molecule.

### 3. Why is there a continuous speed distribution?

- **Collisions exchange energy.** Even if all molecules started with the same speed, after a few collisions (most of them off-centre) some would be faster and some slower. A "single speed" state does not last.
- **There are very many ways to share out velocities** for the same total energy, that is, the same temperature. The equilibrium state is the distribution with the largest number of ways, and that is the Maxwell distribution.

The shape of $f(v)$ is a product of two factors: $4\pi v^2$ (the number of velocity states with speed near $v$, which grows with $v$) and $e^{-mv^2/2kT}$ (the probability of having a large energy, which falls quickly with $v$). So the curve starts from 0, reaches a peak and then falls with a long tail at high speeds.

{{fig:maxwell}}

### 4. Comparing $v_{mp}$ and $v_{rms}$

| | $v_{mp}$ | $v_{rms}$ |
|---|---|---|
| Definition | Speed at the peak, $df/dv=0$ | $\sqrt{\langle v^2\rangle}$ |
| Value | $\sqrt{2kT/m}\approx 1.414\sqrt{kT/m}$ | $\sqrt{3kT/m}\approx 1.732\sqrt{kT/m}$ |
| Meaning | The most probable speed | The speed corresponding to the average kinetic energy |
| Used for | Position of the peak, speed scale of the distribution | $\langle K\rangle=\frac{1}{2}mv_{rms}^2$, $p=\frac{1}{3}nmv_{rms}^2$ |

- **Finding** $v_{mp}$: $\frac{d}{dv}\left(v^2e^{-mv^2/2kT}\right)=0\Rightarrow 2v-\frac{mv^3}{kT}=0\Rightarrow v_{mp}=\sqrt{\frac{2kT}{m}}$.
- **Link to escape:** we can write $f(v)\propto v^2e^{-v^2/v_{mp}^2}$, so $v_{mp}$ is the scale that tells how large the high-speed tail is. The fraction of molecules above a threshold speed $v_0$ (for example the escape speed of a planet) depends mainly on $v_0/v_{mp}$.
- **Why** $v_{rms}$ **goes with kinetic energy and pressure:** both quantities are proportional to $\langle v^2\rangle$, not to $\langle v\rangle$.

> **Two points in the question to understand precisely.** (1) The question calls $v_{mp}$ an "average", but $v_{mp}$ is the *mode* (the most probable value), not a mean. (2) The flux through a small hole is calculated with $v_{avg}$, not $v_{mp}$. $v_{mp}$ matters only because it sets the speed scale. The escaping molecules have a distribution $\propto v^3e^{-v^2/v_{mp}^2}$, with its peak at $\sqrt{3kT/m}$, faster than the molecules in the container.

### 5. Why is $v_{mp}<v_{avg}<v_{rms}$?

- $v_{avg}<v_{rms}$: the variance is always positive, $\langle v^2\rangle-\langle v\rangle^2>0$, because the molecules do not all have the same speed.
- $v_{mp}<v_{avg}$: the distribution is skewed to the right; the long high-speed tail pulls the mean to the right of the peak.
- Direct calculation: $\sqrt{2}:\sqrt{8/\pi}:\sqrt{3}\approx 1.414:1.596:1.732$. For example, N₂ at 300 K: about 422, 476 and 517 m/s.
`, B: r`
### 1. Why is the effusion rate proportional to number density and mean speed?

The hole must be much smaller than the mean free path, so that molecules pass through one at a time without disturbing the equilibrium in the container. In a time $dt$, a molecule with speed $v$ moving at angle $\theta$ to the normal passes through a hole of area $A$ if it lies in a slanted cylinder of volume $Av\,\cos\theta\,dt$. Averaging over all directions (only half of the molecules move towards the hole) gives the factor $\frac{1}{4}$:

$$\Phi=\frac{1}{A}\frac{dN}{dt}=\frac{1}{4}n\,v_{avg}=\frac{p}{\sqrt{2\pi mkT}}$$

The more molecules there are (large $n$) and the faster they move (large $v_{avg}$), the more of them reach the hole each second.

**Lighter gases effuse faster:** the same $T$ means the same average kinetic energy, so $v_{avg}\propto 1/\sqrt{M}$. At the same $n$ and $T$, that is, the same pressure (Graham's law):

$$\frac{\Phi_1}{\Phi_2}=\sqrt{\frac{M_2}{M_1}}$$

For example, He effuses faster than N₂ by about $\sqrt{28/4}\approx 2.65$ times.

### 2. Effect of temperature and molar mass

| Condition | Dependence of $\Phi$ | When $T$ increases |
|---|---|---|
| Constant $n$ (closed container, fixed volume) | $\Phi\propto n\sqrt{T/M}$ | Increases |
| Constant $p$ | $\Phi\propto p/\sqrt{MT}$ | Decreases, because $n=p/kT$ falls faster than $v_{avg}$ rises |

**Reading the signal of a vacuum leak detector**

- **Helium** is usually used: it is light so it passes through a leak quickly, it is inert, and air contains only about 5 ppm of it, so the background is low.
- A helium signal must be converted to find the leak rate of air. In molecular flow, under the same conditions, $q_{\text{air}}\approx q_{He}\sqrt{4/29}\approx 0.37\,q_{He}$.
- For the same hole, the signal changes when the temperature or the gas changes. So the detector must be calibrated, and the gas, temperature and pressure difference must be recorded. A larger signal does not necessarily mean a larger hole.

### 3. Why is pressure alone not enough?

- $\Phi=p/\sqrt{2\pi mkT}$ depends on both $m$ and $T$. Two containers at the same pressure but with different gases or temperatures have different effusion rates.
- In a mixture, the total pressure does not tell the composition; each gas effuses according to its own partial pressure and mass.
- The ability to **separate** depends on the mass ratio. For ²³⁵UF₆ and ²³⁸UF₆ the ideal separation factor per stage is only $\sqrt{352/349}\approx 1.0043$, so thousands of stages are needed, whatever the pressure.
- The formula holds only when the hole is smaller than the mean free path; at high pressure the flow becomes viscous and follows a different law.

**Why use the Maxwell distribution instead of a single speed?** Faster molecules reach the hole more often, so the flux is an average weighted by $v$ over the whole distribution: $\Phi=\frac{n}{4}\int_0^\infty vf(v)\,dv$. Using $v_{rms}$ by mistake gives an error of about 8.5%. A single speed also cannot explain why the escaping molecules have an average kinetic energy of $2kT$, larger than the $\frac{3}{2}kT$ of the gas in the container.
` },
    },
    nd: {
      vi: { b: r`nén khí và động cơ`, S: r`
- $\Delta U=Q-W$, với $Q>0$ khi hệ **nhận** nhiệt, $W>0$ khi hệ **sinh** công, $W=\int p\,dV$.
- Khí lý tưởng: $U$ chỉ phụ thuộc $T$, $\Delta U=nC_V\Delta T$ (ở chủ đề này $n$ là số mol).
- Đẳng nhiệt: $pV=$ const. Đoạn nhiệt thuận nghịch: $pV^\gamma=$ const, $TV^{\gamma-1}=$ const.
`, A: r`
### 1. Phát biểu định luật I

Năng lượng không tự sinh ra hay mất đi. Độ biến thiên nội năng của hệ bằng nhiệt nhận vào trừ đi công hệ thực hiện:

$$\Delta U=Q-W$$

| Đại lượng | Dương (+) | Âm (−) |
|---|---|---|
| $Q$ | Hệ nhận nhiệt | Hệ tỏa nhiệt |
| $W$ | Hệ sinh công (giãn nở) | Hệ nhận công (bị nén) |
| $\Delta U$ | Nội năng tăng, khí nóng lên | Nội năng giảm, khí lạnh đi |

$U$ là hàm trạng thái (chỉ phụ thuộc trạng thái đầu, cuối), còn $Q$ và $W$ phụ thuộc đường đi của quá trình. Nhiều giáo trình tiếng Việt viết $\Delta U=A+Q$ với $A$ là công hệ **nhận** được; hai cách tương đương vì $A=-W$. Khi làm bài cần ghi rõ quy ước mình dùng.

### 2. So sánh giãn đẳng nhiệt và giãn đoạn nhiệt thuận nghịch

{{fig:pv}}

| | Đẳng nhiệt | Đoạn nhiệt |
|---|---|---|
| Điều kiện | $T$ không đổi, tiếp xúc nguồn nhiệt | $Q=0$, cách nhiệt hoặc rất nhanh |
| $\Delta U$ | 0 | $nC_V(T_2-T_1)<0$ |
| Công $W$ | $nRT\,\ln\frac{V_2}{V_1}$ | $nC_V(T_1-T_2)=\frac{p_1V_1-p_2V_2}{\gamma-1}$ |
| Năng lượng sinh công lấy từ | **Nhiệt nhận từ nguồn**, $Q=W$ | **Nội năng của khí**, $W=-\Delta U$ |
| Nhiệt độ | Không đổi | Giảm |
| Cùng $V_1\to V_2$ | Công lớn hơn | Công nhỏ hơn |

### 3. Giải thích sự thay đổi nhiệt độ

- **Đẳng nhiệt:** khí giãn và đẩy pit-tông, phân tử mất bớt năng lượng khi va vào pit-tông đang lùi. Quá trình đủ chậm nên nhiệt từ nguồn bù lại ngay, nội năng và nhiệt độ giữ nguyên.
- **Đoạn nhiệt:** không có nhiệt bù vào. Khí phải dùng nội năng để sinh công, $\Delta U=-W<0$, động năng trung bình của phân tử giảm nên $T$ giảm.

### 4. So sánh độ dốc

- Đẳng nhiệt, $pV=$ const: $\left(\frac{dp}{dV}\right)_T=-\frac{p}{V}$
- Đoạn nhiệt, $pV^\gamma=$ const: $\left(\frac{dp}{dV}\right)_S=-\gamma\frac{p}{V}$

Vì $\gamma=C_p/C_V>1$, tại cùng một điểm đường đoạn nhiệt **dốc hơn** $\gamma$ lần. Nguyên nhân: khi giãn đẳng nhiệt, áp suất giảm chỉ do thể tích tăng; khi giãn đoạn nhiệt, không có trao đổi nhiệt nên nhiệt độ cũng giảm, làm áp suất giảm thêm.
`, B: r`
### 1. Vì sao nén đoạn nhiệt làm khí nóng lên?

Khi nén nhanh, $Q\approx 0$ và khí nhận công nên $W<0$. Định luật I cho $\Delta U=-W>0$: toàn bộ công nén chuyển thành nội năng, nhiệt độ tăng:

$$T_2=T_1\left(\frac{V_1}{V_2}\right)^{\gamma-1}=T_1\left(\frac{p_2}{p_1}\right)^{(\gamma-1)/\gamma}$$

### 2. Vì sao làm mát giữa các tầng giảm công và giảm nhiệt độ ra?

Công kỹ thuật của máy nén liên tục, tính cho một lượng khí đi qua, là $\int_{p_1}^{p_2}V\,dp$: diện tích giữa đường nén và trục $p$. Khí nóng chiếm thể tích lớn hơn ở cùng áp suất, nên tốn nhiều công hơn để nén. Làm mát giữa các tầng đưa khí về gần $T_1$, thể tích giảm, đường nén bậc thang tiến gần đường đẳng nhiệt và diện tích nhỏ lại. Tầng sau bắt đầu từ nhiệt độ thấp nên nhiệt độ ra cũng thấp hơn.

{{fig:comp}}

**Ví dụ:** nén không khí ($\gamma=1{,}4$) từ 1 bar, 300 K lên 9 bar, quá trình lý tưởng:

| Cách nén | Nhiệt độ ra | Công (kJ/kg) |
|---|---|---|
| Một tầng, đoạn nhiệt | 562 K (289 °C) | 263 |
| Hai tầng (1→3→9 bar), làm mát về 300 K | 411 K (137 °C) | 222 (giảm khoảng 16%) |
| Đẳng nhiệt (giới hạn lý tưởng) | 300 K | 189 |

Với hai tầng, áp suất trung gian tối ưu là $p_i=(p_1p_2)^{1/2}$, khi đó hai tầng tốn công bằng nhau.

### 3. Ảnh hưởng của đường đi, truyền nhiệt và tỉ số nén

- **Đường đi:** cùng $p_1\to p_2$, công của máy nén theo thứ tự đẳng nhiệt < đa biến < đoạn nhiệt. Đa biến là quá trình $pV^k=$ const với $1<k<\gamma$.
- **Truyền nhiệt:** lấy càng nhiều nhiệt ra khi nén thì công càng ít và khí ra càng nguội. Nén nhanh, ít tản nhiệt thì gần đoạn nhiệt.
- **Tỉ số nén:** càng lớn thì công và nhiệt độ ra càng cao, lợi ích của việc chia tầng càng rõ. Nhiệt độ quá cao làm phân hủy dầu bôi trơn và hại vật liệu.
- **Trong động cơ:** nén đoạn nhiệt lý tưởng với tỉ số thể tích $r=18$ (diesel) đưa khí từ 300 K lên khoảng 950 K, đủ để nhiên liệu tự cháy. Động cơ xăng thì phải giới hạn $r$ để tránh kích nổ.

### 4. Đánh đổi kỹ thuật

| | Kỳ giãn nở trong động cơ | Nén khí nhiều tầng |
|---|---|---|
| Mục tiêu | Lấy ra nhiều công nhất | Tốn ít công nhất |
| Mong muốn | Gần **đoạn nhiệt**: giữ nhiệt trong khí | Gần **đẳng nhiệt**: lấy nhiệt ra |
| Lý do | Nhiệt mất qua thành xi-lanh là năng lượng không thành công | Khí nguội có thể tích nhỏ, dễ nén |
| Giới hạn | Vẫn phải làm mát để bảo vệ vật liệu và dầu | Bộ làm mát tốn chi phí, chỗ đặt, gây sụt áp và ngưng tụ nước |

Hai yêu cầu trái ngược nhưng cùng một nguyên tắc: **giữ nhiệt khi khí đang sinh công, lấy nhiệt ra khi khí đang nhận công**. Số tầng nén được chọn sao cho phần công tiết kiệm được vẫn lớn hơn chi phí thêm thiết bị. Nếu khí nén được dùng ngay để đốt, như trong tuabin khí, làm mát giữa tầng lại khiến phải thêm nhiên liệu để nung khí, nên cần cân nhắc cả chu trình.
` },
      en: { b: r`Gas compression and engines`, S: r`
- $\Delta U=Q-W$, with $Q>0$ when the system **receives** heat, $W>0$ when the system **does** work, $W=\int p\,dV$.
- Ideal gas: $U$ depends only on $T$, $\Delta U=nC_V\Delta T$ (in this topic $n$ is the number of moles).
- Isothermal: $pV=$ const. Reversible adiabatic: $pV^\gamma=$ const, $TV^{\gamma-1}=$ const.
`, A: r`
### 1. Statement of the first law

Energy is neither created nor destroyed. The change in internal energy of a system equals the heat it receives minus the work it does:

$$\Delta U=Q-W$$

| Quantity | Positive (+) | Negative (−) |
|---|---|---|
| $Q$ | System receives heat | System gives off heat |
| $W$ | System does work (expands) | Work is done on the system (compressed) |
| $\Delta U$ | Internal energy rises, gas gets hotter | Internal energy falls, gas gets colder |

$U$ is a state function (it depends only on the initial and final states), while $Q$ and $W$ depend on the path of the process. Many Vietnamese textbooks write $\Delta U=A+Q$, where $A$ is the work done **on** the system; the two forms are equivalent because $A=-W$. State clearly which convention you use.

### 2. Comparing reversible isothermal and adiabatic expansion

{{fig:pv}}

| | Isothermal | Adiabatic |
|---|---|---|
| Condition | $T$ constant, in contact with a heat reservoir | $Q=0$, insulated or very fast |
| $\Delta U$ | 0 | $nC_V(T_2-T_1)<0$ |
| Work $W$ | $nRT\,\ln\frac{V_2}{V_1}$ | $nC_V(T_1-T_2)=\frac{p_1V_1-p_2V_2}{\gamma-1}$ |
| Energy for the work comes from | **Heat from the reservoir**, $Q=W$ | **Internal energy of the gas**, $W=-\Delta U$ |
| Temperature | Constant | Decreases |
| Same $V_1\to V_2$ | More work | Less work |

### 3. Explaining the temperature change

- **Isothermal:** the gas expands and pushes the piston; molecules lose some energy when they hit the retreating piston. The process is slow enough that heat from the reservoir makes up for this at once, so internal energy and temperature stay the same.
- **Adiabatic:** no heat comes in to make up for it. The gas must use its internal energy to do work, $\Delta U=-W<0$, the average kinetic energy of the molecules falls, so $T$ falls.

### 4. Comparing the slopes

- Isothermal, $pV=$ const: $\left(\frac{dp}{dV}\right)_T=-\frac{p}{V}$
- Adiabatic, $pV^\gamma=$ const: $\left(\frac{dp}{dV}\right)_S=-\gamma\frac{p}{V}$

Since $\gamma=C_p/C_V>1$, at the same point the adiabat is **steeper** by a factor of $\gamma$. The reason: in isothermal expansion the pressure falls only because the volume increases; in adiabatic expansion there is no heat exchange, so the temperature also falls and lowers the pressure further.
`, B: r`
### 1. Why does adiabatic compression heat the gas?

In fast compression, $Q\approx 0$ and work is done on the gas, so $W<0$. The first law gives $\Delta U=-W>0$: all the compression work becomes internal energy and the temperature rises:

$$T_2=T_1\left(\frac{V_1}{V_2}\right)^{\gamma-1}=T_1\left(\frac{p_2}{p_1}\right)^{(\gamma-1)/\gamma}$$

### 2. Why does cooling between stages reduce the work and the outlet temperature?

The technical work of a continuous compressor, for a given amount of gas passing through, is $\int_{p_1}^{p_2}V\,dp$: the area between the compression curve and the $p$ axis. Hot gas takes up more volume at the same pressure, so it costs more work to compress. Cooling between stages brings the gas back to near $T_1$, its volume shrinks, the stepped compression curve comes closer to the isotherm and the area becomes smaller. The next stage starts from a lower temperature, so the outlet temperature is also lower.

{{fig:comp}}

**Example:** compressing air ($\gamma=1.4$) from 1 bar, 300 K to 9 bar, ideal processes:

| Compression method | Outlet temperature | Work (kJ/kg) |
|---|---|---|
| One stage, adiabatic | 562 K (289 °C) | 263 |
| Two stages (1→3→9 bar), cooled back to 300 K | 411 K (137 °C) | 222 (about 16% less) |
| Isothermal (ideal limit) | 300 K | 189 |

With two stages, the best intermediate pressure is $p_i=(p_1p_2)^{1/2}$, and then both stages take equal work.

### 3. Effect of path, heat transfer and compression ratio

- **Path:** for the same $p_1\to p_2$, the compressor work increases in the order isothermal < polytropic < adiabatic. A polytropic process is $pV^k=$ const with $1<k<\gamma$.
- **Heat transfer:** the more heat is removed during compression, the less work is needed and the cooler the outlet gas. Fast compression with little heat loss is close to adiabatic.
- **Compression ratio:** a larger ratio raises both the work and the outlet temperature, and makes staging more worthwhile. Too high a temperature breaks down the lubricating oil and damages materials.
- **In engines:** ideal adiabatic compression with a volume ratio $r=18$ (diesel) takes the gas from 300 K to about 950 K, enough for the fuel to ignite by itself. Petrol engines must limit $r$ to avoid knocking.

### 4. Engineering trade-off

| | Expansion stroke in an engine | Multistage gas compression |
|---|---|---|
| Goal | Get the most work out | Use the least work |
| Desired process | Close to **adiabatic**: keep the heat in the gas | Close to **isothermal**: take the heat out |
| Reason | Heat lost through the cylinder wall is energy that does not become work | Cool gas has a small volume and is easy to compress |
| Limits | Cooling is still needed to protect the materials and oil | Intercoolers cost money and space, and cause pressure drop and water condensation |

The two requirements are opposite but follow one principle: **keep heat in while the gas is doing work, take heat out while work is being done on the gas**. The number of stages is chosen so that the work saved is still worth more than the extra equipment. If the compressed gas is used at once for combustion, as in a gas turbine, intercooling means more fuel is needed to heat the gas, so the whole cycle must be considered.
` },
    },
  }, {
    gauss: [r`<svg viewBox="0 0 440 175" class="pf" role="img" aria-hidden="true"><defs><marker id="pf-gauss-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--pr)"/></marker></defs><rect x="20" y="95" width="400" height="75" fill="var(--pm)"/><line x1="20" y1="95" x2="420" y2="95" stroke="var(--ink)" stroke-width="2"/><text x="40" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><text x="70" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><text x="100" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><text x="130" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><text x="160" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><text x="280" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><text x="310" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><text x="340" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><text x="370" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><text x="400" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><path d="M185 60V130A35 9 0 0 0 255 130V60" fill="var(--pb1)" stroke="var(--pb)" stroke-width="1.5"/><ellipse cx="220" cy="60" rx="35" ry="9" fill="var(--pb1)" stroke="var(--pb)" stroke-width="1.5"/><line x1="200" y1="58" x2="200" y2="18" stroke="var(--pr)" stroke-width="2" marker-end="url(#pf-gauss-r)"/><line x1="220" y1="58" x2="220" y2="18" stroke="var(--pr)" stroke-width="2" marker-end="url(#pf-gauss-r)"/><line x1="240" y1="58" x2="240" y2="18" stroke="var(--pr)" stroke-width="2" marker-end="url(#pf-gauss-r)"/><text x="262" y="30" fill="var(--pr)" text-anchor="start" font-size="13">E = σ/ε₀</text><text x="262" y="64" fill="var(--pb)" text-anchor="start" font-size="13">đáy ngoài ΔA</text><text x="30" y="150" fill="var(--ink)" text-anchor="start" font-size="13">vật dẫn: E = 0</text><text x="262" y="140" fill="var(--pb)" text-anchor="start" font-size="13">đáy trong</text></svg>`,
      r`<svg viewBox="0 0 440 175" class="pf" role="img" aria-hidden="true"><defs><marker id="pf-gauss-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--pr)"/></marker></defs><rect x="20" y="95" width="400" height="75" fill="var(--pm)"/><line x1="20" y1="95" x2="420" y2="95" stroke="var(--ink)" stroke-width="2"/><text x="40" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><text x="70" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><text x="100" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><text x="130" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><text x="160" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><text x="280" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><text x="310" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><text x="340" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><text x="370" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><text x="400" y="91" fill="var(--pr)" text-anchor="middle" font-size="15">+</text><path d="M185 60V130A35 9 0 0 0 255 130V60" fill="var(--pb1)" stroke="var(--pb)" stroke-width="1.5"/><ellipse cx="220" cy="60" rx="35" ry="9" fill="var(--pb1)" stroke="var(--pb)" stroke-width="1.5"/><line x1="200" y1="58" x2="200" y2="18" stroke="var(--pr)" stroke-width="2" marker-end="url(#pf-gauss-r)"/><line x1="220" y1="58" x2="220" y2="18" stroke="var(--pr)" stroke-width="2" marker-end="url(#pf-gauss-r)"/><line x1="240" y1="58" x2="240" y2="18" stroke="var(--pr)" stroke-width="2" marker-end="url(#pf-gauss-r)"/><text x="262" y="30" fill="var(--pr)" text-anchor="start" font-size="13">E = σ/ε₀</text><text x="262" y="64" fill="var(--pb)" text-anchor="start" font-size="13">outer end ΔA</text><text x="30" y="150" fill="var(--ink)" text-anchor="start" font-size="13">conductor: E = 0</text><text x="262" y="140" fill="var(--pb)" text-anchor="start" font-size="13">inner end</text></svg>`,
      r`Mặt Gauss hình trụ nhỏ cắt qua bề mặt vật dẫn`,
      r`Small Gaussian cylinder cutting through the conductor surface`],
    eddy: [r`<svg viewBox="0 0 500 192" class="pf" role="img" aria-hidden="true"><defs><marker id="pf-eddy-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--pr)"/></marker><marker id="pf-eddy-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs><rect x="20" y="40" width="400" height="130" fill="var(--pm)" stroke="var(--soft)"/><rect x="150" y="25" width="140" height="160" fill="var(--pb1)" stroke="var(--pb)" stroke-dasharray="5 4"/><text x="165" y="48" fill="var(--pb)" text-anchor="middle" font-size="14">×</text><text x="165" y="110" fill="var(--pb)" text-anchor="middle" font-size="14">×</text><text x="165" y="172" fill="var(--pb)" text-anchor="middle" font-size="14">×</text><text x="220" y="48" fill="var(--pb)" text-anchor="middle" font-size="14">×</text><text x="220" y="110" fill="var(--pb)" text-anchor="middle" font-size="14">×</text><text x="220" y="172" fill="var(--pb)" text-anchor="middle" font-size="14">×</text><text x="275" y="48" fill="var(--pb)" text-anchor="middle" font-size="14">×</text><text x="275" y="110" fill="var(--pb)" text-anchor="middle" font-size="14">×</text><text x="275" y="172" fill="var(--pb)" text-anchor="middle" font-size="14">×</text><path d="M195 135V75Q195 60 180 60H105Q90 60 90 75V135Q90 150 105 150H180Q195 150 195 135" fill="none" stroke="var(--pr)" stroke-width="2"/><path d="M245 135V75Q245 60 260 60H335Q350 60 350 75V135Q350 150 335 150H260Q245 150 245 135" fill="none" stroke="var(--pr)" stroke-width="2"/><line x1="195" y1="120" x2="195" y2="90" stroke="var(--pr)" stroke-width="2" marker-end="url(#pf-eddy-r)"/><line x1="245" y1="120" x2="245" y2="90" stroke="var(--pr)" stroke-width="2" marker-end="url(#pf-eddy-r)"/><line x1="90" y1="90" x2="90" y2="120" stroke="var(--pr)" stroke-width="2" marker-end="url(#pf-eddy-r)"/><line x1="350" y1="90" x2="350" y2="120" stroke="var(--pr)" stroke-width="2" marker-end="url(#pf-eddy-r)"/><text x="105" y="100" fill="var(--ink)" text-anchor="start" font-size="12">đi vào:</text><text x="105" y="116" fill="var(--ink)" text-anchor="start" font-size="12">Φ tăng</text><text x="338" y="100" fill="var(--ink)" text-anchor="end" font-size="12">đi ra:</text><text x="338" y="116" fill="var(--ink)" text-anchor="end" font-size="12">Φ giảm</text><line x1="425" y1="80" x2="485" y2="80" stroke="var(--ink)" stroke-width="2.5" marker-end="url(#pf-eddy-k)"/><text x="455" y="72" fill="var(--ink)" text-anchor="middle" font-size="15">v</text><line x1="485" y1="130" x2="425" y2="130" stroke="var(--pr)" stroke-width="2.5" marker-end="url(#pf-eddy-r)"/><text x="455" y="150" fill="var(--pr)" text-anchor="middle" font-size="13">F hãm</text><text x="220" y="18" fill="var(--pb)" text-anchor="middle" font-size="12">vùng từ trường B (hướng vào trang giấy)</text></svg>`,
      r`<svg viewBox="0 0 500 192" class="pf" role="img" aria-hidden="true"><defs><marker id="pf-eddy-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--pr)"/></marker><marker id="pf-eddy-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs><rect x="20" y="40" width="400" height="130" fill="var(--pm)" stroke="var(--soft)"/><rect x="150" y="25" width="140" height="160" fill="var(--pb1)" stroke="var(--pb)" stroke-dasharray="5 4"/><text x="165" y="48" fill="var(--pb)" text-anchor="middle" font-size="14">×</text><text x="165" y="110" fill="var(--pb)" text-anchor="middle" font-size="14">×</text><text x="165" y="172" fill="var(--pb)" text-anchor="middle" font-size="14">×</text><text x="220" y="48" fill="var(--pb)" text-anchor="middle" font-size="14">×</text><text x="220" y="110" fill="var(--pb)" text-anchor="middle" font-size="14">×</text><text x="220" y="172" fill="var(--pb)" text-anchor="middle" font-size="14">×</text><text x="275" y="48" fill="var(--pb)" text-anchor="middle" font-size="14">×</text><text x="275" y="110" fill="var(--pb)" text-anchor="middle" font-size="14">×</text><text x="275" y="172" fill="var(--pb)" text-anchor="middle" font-size="14">×</text><path d="M195 135V75Q195 60 180 60H105Q90 60 90 75V135Q90 150 105 150H180Q195 150 195 135" fill="none" stroke="var(--pr)" stroke-width="2"/><path d="M245 135V75Q245 60 260 60H335Q350 60 350 75V135Q350 150 335 150H260Q245 150 245 135" fill="none" stroke="var(--pr)" stroke-width="2"/><line x1="195" y1="120" x2="195" y2="90" stroke="var(--pr)" stroke-width="2" marker-end="url(#pf-eddy-r)"/><line x1="245" y1="120" x2="245" y2="90" stroke="var(--pr)" stroke-width="2" marker-end="url(#pf-eddy-r)"/><line x1="90" y1="90" x2="90" y2="120" stroke="var(--pr)" stroke-width="2" marker-end="url(#pf-eddy-r)"/><line x1="350" y1="90" x2="350" y2="120" stroke="var(--pr)" stroke-width="2" marker-end="url(#pf-eddy-r)"/><text x="105" y="100" fill="var(--ink)" text-anchor="start" font-size="12">entering:</text><text x="105" y="116" fill="var(--ink)" text-anchor="start" font-size="12">Φ rises</text><text x="338" y="100" fill="var(--ink)" text-anchor="end" font-size="12">leaving:</text><text x="338" y="116" fill="var(--ink)" text-anchor="end" font-size="12">Φ falls</text><line x1="425" y1="80" x2="485" y2="80" stroke="var(--ink)" stroke-width="2.5" marker-end="url(#pf-eddy-k)"/><text x="455" y="72" fill="var(--ink)" text-anchor="middle" font-size="15">v</text><line x1="485" y1="130" x2="425" y2="130" stroke="var(--pr)" stroke-width="2.5" marker-end="url(#pf-eddy-r)"/><text x="455" y="150" fill="var(--pr)" text-anchor="middle" font-size="13">F brake</text><text x="220" y="18" fill="var(--pb)" text-anchor="middle" font-size="12">magnetic field B (into the page)</text></svg>`,
      r`Dòng Foucault (đỏ) trong tấm kim loại chuyển động sang phải`,
      r`Eddy currents (red) in a metal plate moving to the right`],
    brake: [r`<svg viewBox="0 0 460 172" class="pf" role="img" aria-hidden="true"><defs><marker id="pf-brake-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs><line x1="50" y1="150" x2="440" y2="150" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-brake-k)"/><line x1="50" y1="150" x2="50" y2="20" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-brake-k)"/><text x="440" y="168" fill="var(--ink)" text-anchor="end" font-size="13">tốc độ v</text><text x="58" y="28" fill="var(--ink)" text-anchor="start" font-size="13">lực hãm F</text><polyline points="50.0,150.0 52.2,143.4 54.5,136.8 56.8,130.4 59.0,124.0 61.2,117.7 63.5,111.6 65.8,105.8 68.0,100.1 70.2,94.6 72.5,89.4 74.8,84.5 77.0,79.9 79.2,75.5 81.5,71.5 83.8,67.7 86.0,64.2 88.2,61.0 90.5,58.0 92.8,55.4 95.0,52.9 97.2,50.8 99.5,48.9 101.8,47.2 104.0,45.7 106.2,44.4 108.5,43.3 110.8,42.4 113.0,41.7 115.2,41.1 117.5,40.6 119.8,40.3 122.0,40.1 124.2,40.0 126.5,40.0 128.8,40.1 131.0,40.3 133.2,40.6 135.5,40.9 137.8,41.3 140.0,41.8 142.2,42.3 144.5,42.9 146.8,43.5 149.0,44.1 151.2,44.8 153.5,45.5 155.8,46.2 158.0,46.9 160.2,47.7 162.5,48.5 164.8,49.2 167.0,50.0 169.2,50.9 171.5,51.7 173.8,52.5 176.0,53.3 178.2,54.1 180.5,55.0 182.8,55.8 185.0,56.6 187.2,57.4 189.5,58.2 191.8,59.1 194.0,59.9 196.2,60.7 198.5,61.5 200.7,62.3 203.0,63.1 205.2,63.8 207.5,64.6 209.8,65.4 212.0,66.1 214.2,66.9 216.5,67.6 218.8,68.4 221.0,69.1 223.2,69.8 225.5,70.5 227.8,71.2 230.0,71.9 232.2,72.6 234.5,73.3 236.7,73.9 239.0,74.6 241.2,75.2 243.5,75.9 245.8,76.5 248.0,77.1 250.2,77.7 252.5,78.3 254.8,78.9 257.0,79.5 259.2,80.1 261.5,80.7 263.8,81.3 266.0,81.8 268.2,82.4 270.5,82.9 272.8,83.5 275.0,84.0 277.2,84.5 279.5,85.0 281.8,85.6 284.0,86.1 286.2,86.6 288.5,87.0 290.8,87.5 293.0,88.0 295.2,88.5 297.5,88.9 299.8,89.4 302.0,89.9 304.2,90.3 306.5,90.7 308.8,91.2 311.0,91.6 313.2,92.0 315.5,92.4 317.7,92.9 320.0,93.3 322.2,93.7 324.5,94.1 326.8,94.5 329.0,94.8 331.2,95.2 333.5,95.6 335.8,96.0 338.0,96.3 340.2,96.7 342.5,97.1 344.8,97.4 347.0,97.8 349.2,98.1 351.5,98.5 353.8,98.8 356.0,99.1 358.2,99.5 360.5,99.8 362.8,100.1 365.0,100.4 367.2,100.7 369.5,101.1 371.8,101.4 374.0,101.7 376.2,102.0 378.5,102.3 380.8,102.6 383.0,102.8 385.2,103.1 387.5,103.4 389.7,103.7 392.0,104.0 394.2,104.2 396.5,104.5 398.8,104.8 401.0,105.0 403.2,105.3 405.5,105.6 407.7,105.8 410.0,106.1" fill="none" stroke="var(--pr)" stroke-width="2"/><polyline points="50.0,150.0 50.2,149.3 50.5,148.6 50.7,147.9 50.9,147.2 51.2,146.6 51.4,145.9 51.6,145.2 51.9,144.5 52.1,143.8 52.3,143.1 52.6,142.4 52.8,141.8 53.0,141.1 53.3,140.4 53.5,139.7 53.8,139.0 54.0,138.3 54.2,137.6 54.5,136.9 54.7,136.2 54.9,135.6 55.2,134.9 55.4,134.2 55.6,133.5 55.9,132.8 56.1,132.1 56.3,131.4 56.6,130.8 56.8,130.1 57.0,129.4 57.3,128.7 57.5,128.0 57.7,127.3 58.0,126.6 58.2,125.9 58.4,125.2 58.7,124.6 58.9,123.9 59.1,123.2 59.4,122.5 59.6,121.8 59.8,121.1 60.1,120.4 60.3,119.8 60.5,119.1 60.8,118.4 61.0,117.7 61.2,117.0 61.5,116.3 61.7,115.6 62.0,114.9 62.2,114.2 62.4,113.6 62.7,112.9 62.9,112.2 63.1,111.5 63.4,110.8 63.6,110.1 63.8,109.4 64.1,108.8 64.3,108.1 64.5,107.4 64.8,106.7 65.0,106.0 65.2,105.3 65.5,104.6 65.7,103.9 65.9,103.2 66.2,102.6 66.4,101.9 66.6,101.2 66.9,100.5 67.1,99.8 67.3,99.1 67.6,98.4 67.8,97.8 68.0,97.1 68.3,96.4 68.5,95.7 68.8,95.0 69.0,94.3 69.2,93.6 69.5,92.9 69.7,92.2 69.9,91.6 70.2,90.9 70.4,90.2 70.6,89.5 70.9,88.8 71.1,88.1 71.3,87.4 71.6,86.8 71.8,86.1 72.0,85.4 72.3,84.7 72.5,84.0 72.7,83.3 73.0,82.6 73.2,81.9 73.4,81.2 73.7,80.6 73.9,79.9 74.1,79.2 74.4,78.5 74.6,77.8 74.8,77.1 75.1,76.4 75.3,75.8 75.5,75.1 75.8,74.4 76.0,73.7 76.2,73.0 76.5,72.3 76.7,71.6 77.0,70.9 77.2,70.2 77.4,69.6 77.7,68.9 77.9,68.2 78.1,67.5 78.4,66.8 78.6,66.1 78.8,65.4 79.1,64.8 79.3,64.1 79.5,63.4 79.8,62.7 80.0,62.0 80.2,61.3 80.5,60.6 80.7,59.9 80.9,59.2 81.2,58.6 81.4,57.9 81.6,57.2 81.9,56.5 82.1,55.8 82.3,55.1 82.6,54.4 82.8,53.8 83.0,53.1 83.3,52.4 83.5,51.7 83.8,51.0 84.0,50.3 84.2,49.6 84.5,48.9 84.7,48.2 84.9,47.6 85.2,46.9 85.4,46.2 85.6,45.5 85.9,44.8 86.1,44.1 86.3,43.4 86.6,42.8 86.8,42.1 87.0,41.4 87.3,40.7 87.5,40.0" fill="none" stroke="var(--soft)" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="125" y1="150" x2="125" y2="40" stroke="var(--soft)" stroke-width="1" stroke-dasharray="3 3"/><text x="125" y="167" fill="var(--ink)" text-anchor="middle" font-size="13">v<tspan dy='3' font-size='10'>c</tspan></text><text x="135" y="34" fill="var(--ink)" text-anchor="start" font-size="13">F<tspan dy='3' font-size='10'>max</tspan></text><text x="137" y="111.5" fill="var(--soft)" text-anchor="start" font-size="12">nét đứt: F ∝ v khi v nhỏ</text></svg>`,
      r`<svg viewBox="0 0 460 172" class="pf" role="img" aria-hidden="true"><defs><marker id="pf-brake-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs><line x1="50" y1="150" x2="440" y2="150" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-brake-k)"/><line x1="50" y1="150" x2="50" y2="20" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-brake-k)"/><text x="440" y="168" fill="var(--ink)" text-anchor="end" font-size="13">speed v</text><text x="58" y="28" fill="var(--ink)" text-anchor="start" font-size="13">force F</text><polyline points="50.0,150.0 52.2,143.4 54.5,136.8 56.8,130.4 59.0,124.0 61.2,117.7 63.5,111.6 65.8,105.8 68.0,100.1 70.2,94.6 72.5,89.4 74.8,84.5 77.0,79.9 79.2,75.5 81.5,71.5 83.8,67.7 86.0,64.2 88.2,61.0 90.5,58.0 92.8,55.4 95.0,52.9 97.2,50.8 99.5,48.9 101.8,47.2 104.0,45.7 106.2,44.4 108.5,43.3 110.8,42.4 113.0,41.7 115.2,41.1 117.5,40.6 119.8,40.3 122.0,40.1 124.2,40.0 126.5,40.0 128.8,40.1 131.0,40.3 133.2,40.6 135.5,40.9 137.8,41.3 140.0,41.8 142.2,42.3 144.5,42.9 146.8,43.5 149.0,44.1 151.2,44.8 153.5,45.5 155.8,46.2 158.0,46.9 160.2,47.7 162.5,48.5 164.8,49.2 167.0,50.0 169.2,50.9 171.5,51.7 173.8,52.5 176.0,53.3 178.2,54.1 180.5,55.0 182.8,55.8 185.0,56.6 187.2,57.4 189.5,58.2 191.8,59.1 194.0,59.9 196.2,60.7 198.5,61.5 200.7,62.3 203.0,63.1 205.2,63.8 207.5,64.6 209.8,65.4 212.0,66.1 214.2,66.9 216.5,67.6 218.8,68.4 221.0,69.1 223.2,69.8 225.5,70.5 227.8,71.2 230.0,71.9 232.2,72.6 234.5,73.3 236.7,73.9 239.0,74.6 241.2,75.2 243.5,75.9 245.8,76.5 248.0,77.1 250.2,77.7 252.5,78.3 254.8,78.9 257.0,79.5 259.2,80.1 261.5,80.7 263.8,81.3 266.0,81.8 268.2,82.4 270.5,82.9 272.8,83.5 275.0,84.0 277.2,84.5 279.5,85.0 281.8,85.6 284.0,86.1 286.2,86.6 288.5,87.0 290.8,87.5 293.0,88.0 295.2,88.5 297.5,88.9 299.8,89.4 302.0,89.9 304.2,90.3 306.5,90.7 308.8,91.2 311.0,91.6 313.2,92.0 315.5,92.4 317.7,92.9 320.0,93.3 322.2,93.7 324.5,94.1 326.8,94.5 329.0,94.8 331.2,95.2 333.5,95.6 335.8,96.0 338.0,96.3 340.2,96.7 342.5,97.1 344.8,97.4 347.0,97.8 349.2,98.1 351.5,98.5 353.8,98.8 356.0,99.1 358.2,99.5 360.5,99.8 362.8,100.1 365.0,100.4 367.2,100.7 369.5,101.1 371.8,101.4 374.0,101.7 376.2,102.0 378.5,102.3 380.8,102.6 383.0,102.8 385.2,103.1 387.5,103.4 389.7,103.7 392.0,104.0 394.2,104.2 396.5,104.5 398.8,104.8 401.0,105.0 403.2,105.3 405.5,105.6 407.7,105.8 410.0,106.1" fill="none" stroke="var(--pr)" stroke-width="2"/><polyline points="50.0,150.0 50.2,149.3 50.5,148.6 50.7,147.9 50.9,147.2 51.2,146.6 51.4,145.9 51.6,145.2 51.9,144.5 52.1,143.8 52.3,143.1 52.6,142.4 52.8,141.8 53.0,141.1 53.3,140.4 53.5,139.7 53.8,139.0 54.0,138.3 54.2,137.6 54.5,136.9 54.7,136.2 54.9,135.6 55.2,134.9 55.4,134.2 55.6,133.5 55.9,132.8 56.1,132.1 56.3,131.4 56.6,130.8 56.8,130.1 57.0,129.4 57.3,128.7 57.5,128.0 57.7,127.3 58.0,126.6 58.2,125.9 58.4,125.2 58.7,124.6 58.9,123.9 59.1,123.2 59.4,122.5 59.6,121.8 59.8,121.1 60.1,120.4 60.3,119.8 60.5,119.1 60.8,118.4 61.0,117.7 61.2,117.0 61.5,116.3 61.7,115.6 62.0,114.9 62.2,114.2 62.4,113.6 62.7,112.9 62.9,112.2 63.1,111.5 63.4,110.8 63.6,110.1 63.8,109.4 64.1,108.8 64.3,108.1 64.5,107.4 64.8,106.7 65.0,106.0 65.2,105.3 65.5,104.6 65.7,103.9 65.9,103.2 66.2,102.6 66.4,101.9 66.6,101.2 66.9,100.5 67.1,99.8 67.3,99.1 67.6,98.4 67.8,97.8 68.0,97.1 68.3,96.4 68.5,95.7 68.8,95.0 69.0,94.3 69.2,93.6 69.5,92.9 69.7,92.2 69.9,91.6 70.2,90.9 70.4,90.2 70.6,89.5 70.9,88.8 71.1,88.1 71.3,87.4 71.6,86.8 71.8,86.1 72.0,85.4 72.3,84.7 72.5,84.0 72.7,83.3 73.0,82.6 73.2,81.9 73.4,81.2 73.7,80.6 73.9,79.9 74.1,79.2 74.4,78.5 74.6,77.8 74.8,77.1 75.1,76.4 75.3,75.8 75.5,75.1 75.8,74.4 76.0,73.7 76.2,73.0 76.5,72.3 76.7,71.6 77.0,70.9 77.2,70.2 77.4,69.6 77.7,68.9 77.9,68.2 78.1,67.5 78.4,66.8 78.6,66.1 78.8,65.4 79.1,64.8 79.3,64.1 79.5,63.4 79.8,62.7 80.0,62.0 80.2,61.3 80.5,60.6 80.7,59.9 80.9,59.2 81.2,58.6 81.4,57.9 81.6,57.2 81.9,56.5 82.1,55.8 82.3,55.1 82.6,54.4 82.8,53.8 83.0,53.1 83.3,52.4 83.5,51.7 83.8,51.0 84.0,50.3 84.2,49.6 84.5,48.9 84.7,48.2 84.9,47.6 85.2,46.9 85.4,46.2 85.6,45.5 85.9,44.8 86.1,44.1 86.3,43.4 86.6,42.8 86.8,42.1 87.0,41.4 87.3,40.7 87.5,40.0" fill="none" stroke="var(--soft)" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="125" y1="150" x2="125" y2="40" stroke="var(--soft)" stroke-width="1" stroke-dasharray="3 3"/><text x="125" y="167" fill="var(--ink)" text-anchor="middle" font-size="13">v<tspan dy='3' font-size='10'>c</tspan></text><text x="135" y="34" fill="var(--ink)" text-anchor="start" font-size="13">F<tspan dy='3' font-size='10'>max</tspan></text><text x="137" y="111.5" fill="var(--soft)" text-anchor="start" font-size="12">dashed: F ∝ v at low v</text></svg>`,
      r`Lực hãm theo tốc độ: tăng tuyến tính, đạt cực đại rồi giảm`,
      r`Braking force against speed: rises linearly, reaches a maximum, then falls`],
    reson: [r`<svg viewBox="0 0 470 182" class="pf" role="img" aria-hidden="true"><defs><marker id="pf-reson-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs><line x1="50" y1="160" x2="450" y2="160" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-reson-k)"/><line x1="50" y1="160" x2="50" y2="18" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-reson-k)"/><text x="450" y="178" fill="var(--ink)" text-anchor="end" font-size="13">ω/ω₀</text><text x="58" y="26" fill="var(--ink)" text-anchor="start" font-size="13">công suất (chuẩn hóa)</text><polyline points="50.0,153.9 52.4,153.6 54.7,153.4 57.1,153.1 59.5,152.8 61.9,152.5 64.2,152.2 66.6,151.9 69.0,151.6 71.4,151.3 73.8,150.9 76.1,150.5 78.5,150.1 80.9,149.7 83.2,149.3 85.6,148.9 88.0,148.4 90.4,148.0 92.8,147.5 95.1,146.9 97.5,146.4 99.9,145.8 102.2,145.2 104.6,144.6 107.0,144.0 109.4,143.3 111.8,142.6 114.1,141.8 116.5,141.0 118.9,140.2 121.2,139.3 123.6,138.4 126.0,137.5 128.4,136.5 130.8,135.5 133.1,134.4 135.5,133.2 137.9,132.0 140.2,130.7 142.6,129.4 145.0,128.0 147.4,126.5 149.8,125.0 152.1,123.4 154.5,121.7 156.9,119.9 159.2,118.0 161.6,116.0 164.0,113.9 166.4,111.8 168.8,109.5 171.1,107.1 173.5,104.7 175.9,102.1 178.2,99.4 180.6,96.6 183.0,93.6 185.4,90.6 187.8,87.5 190.1,84.3 192.5,81.0 194.9,77.6 197.2,74.2 199.6,70.7 202.0,67.2 204.4,63.7 206.8,60.2 209.1,56.8 211.5,53.4 213.9,50.1 216.2,47.0 218.6,44.0 221.0,41.3 223.4,38.7 225.8,36.5 228.1,34.6 230.5,32.9 232.9,31.7 235.3,30.7 237.6,30.2 240.0,30.0 242.4,30.2 244.7,30.7 247.1,31.6 249.5,32.8 251.9,34.3 254.3,36.1 256.6,38.1 259.0,40.3 261.4,42.7 263.8,45.2 266.1,47.9 268.5,50.6 270.9,53.5 273.2,56.3 275.6,59.2 278.0,62.1 280.4,65.0 282.8,67.8 285.1,70.7 287.5,73.4 289.9,76.1 292.2,78.8 294.6,81.4 297.0,83.9 299.4,86.3 301.8,88.7 304.1,90.9 306.5,93.1 308.9,95.3 311.2,97.3 313.6,99.3 316.0,101.2 318.4,103.0 320.7,104.8 323.1,106.4 325.5,108.1 327.9,109.6 330.2,111.1 332.6,112.6 335.0,113.9 337.4,115.3 339.8,116.5 342.1,117.8 344.5,119.0 346.9,120.1 349.3,121.2 351.6,122.2 354.0,123.2 356.4,124.2 358.8,125.1 361.1,126.0 363.5,126.9 365.9,127.7 368.2,128.5 370.6,129.3 373.0,130.1 375.4,130.8 377.8,131.5 380.1,132.1 382.5,132.8 384.9,133.4 387.2,134.0 389.6,134.6 392.0,135.2 394.4,135.7 396.8,136.2 399.1,136.7 401.5,137.2 403.9,137.7 406.2,138.2 408.6,138.6 411.0,139.0 413.4,139.5 415.7,139.9 418.1,140.3 420.5,140.6 422.9,141.0 425.2,141.4 427.6,141.7 430.0,142.1" fill="none" stroke="var(--soft)" stroke-width="2" stroke-dasharray="6 4"/><polyline points="50.0,159.9 50.9,159.9 51.9,159.9 52.8,159.8 53.8,159.8 54.7,159.8 55.7,159.8 56.6,159.8 57.6,159.8 58.5,159.8 59.5,159.8 60.4,159.8 61.4,159.8 62.3,159.8 63.3,159.8 64.2,159.8 65.2,159.8 66.1,159.8 67.1,159.8 68.0,159.8 69.0,159.8 69.9,159.8 70.9,159.8 71.8,159.8 72.8,159.8 73.8,159.8 74.7,159.8 75.7,159.8 76.6,159.8 77.6,159.8 78.5,159.8 79.5,159.8 80.4,159.8 81.4,159.7 82.3,159.7 83.2,159.7 84.2,159.7 85.2,159.7 86.1,159.7 87.1,159.7 88.0,159.7 89.0,159.7 89.9,159.7 90.9,159.7 91.8,159.7 92.8,159.7 93.7,159.7 94.6,159.7 95.6,159.7 96.6,159.7 97.5,159.7 98.4,159.7 99.4,159.6 100.4,159.6 101.3,159.6 102.2,159.6 103.2,159.6 104.1,159.6 105.1,159.6 106.0,159.6 107.0,159.6 107.9,159.6 108.9,159.6 109.8,159.6 110.8,159.6 111.8,159.5 112.7,159.5 113.6,159.5 114.6,159.5 115.5,159.5 116.5,159.5 117.5,159.5 118.4,159.5 119.3,159.5 120.3,159.5 121.2,159.4 122.2,159.4 123.2,159.4 124.1,159.4 125.0,159.4 126.0,159.4 127.0,159.4 127.9,159.4 128.9,159.4 129.8,159.3 130.8,159.3 131.7,159.3 132.7,159.3 133.6,159.3 134.6,159.3 135.5,159.2 136.5,159.2 137.4,159.2 138.4,159.2 139.3,159.2 140.2,159.2 141.2,159.1 142.1,159.1 143.1,159.1 144.1,159.1 145.0,159.1 145.9,159.0 146.9,159.0 147.9,159.0 148.8,159.0 149.8,158.9 150.7,158.9 151.7,158.9 152.6,158.8 153.5,158.8 154.5,158.8 155.5,158.8 156.4,158.7 157.3,158.7 158.3,158.7 159.2,158.6 160.2,158.6 161.1,158.5 162.1,158.5 163.1,158.5 164.0,158.4 164.9,158.4 165.9,158.3 166.8,158.3 167.8,158.2 168.8,158.2 169.7,158.1 170.7,158.1 171.6,158.0 172.6,157.9 173.5,157.9 174.4,157.8 175.4,157.7 176.4,157.7 177.3,157.6 178.2,157.5 179.2,157.4 180.2,157.3 181.1,157.2 182.0,157.1 183.0,157.0 184.0,156.9 184.9,156.8 185.8,156.7 186.8,156.5 187.8,156.4 188.7,156.3 189.6,156.1 190.6,156.0 191.6,155.8 192.5,155.6 193.4,155.4 194.4,155.2 195.4,155.0 196.3,154.8 197.2,154.6 198.2,154.3 199.2,154.0 200.1,153.7 201.0,153.4 202.0,153.1 203.0,152.7 203.9,152.4 204.8,151.9 205.8,151.5 206.8,151.0 207.7,150.5 208.7,149.9 209.6,149.3 210.5,148.6 211.5,147.9 212.4,147.1 213.4,146.2 214.3,145.3 215.3,144.2 216.2,143.1 217.2,141.8 218.2,140.4 219.1,138.8 220.1,137.0 221.0,135.1 222.0,132.9 222.9,130.4 223.8,127.7 224.8,124.6 225.8,121.1 226.7,117.1 227.7,112.7 228.6,107.7 229.5,102.1 230.5,95.8 231.5,88.9 232.4,81.4 233.3,73.3 234.3,64.8 235.3,56.3 236.2,48.1 237.1,40.8 238.1,35.0 239.1,31.3 240.0,30.0 240.9,31.3 241.9,35.0 242.8,40.7 243.8,47.8 244.7,55.7 245.7,64.0 246.7,72.3 247.6,80.1 248.5,87.5 249.5,94.2 250.4,100.3 251.4,105.8 252.3,110.7 253.3,115.1 254.3,119.0 255.2,122.5 256.1,125.5 257.1,128.3 258.0,130.8 259.0,133.0 259.9,135.0 260.9,136.7 261.9,138.4 262.8,139.8 263.8,141.1 264.7,142.3 265.6,143.4 266.6,144.4 267.6,145.3 268.5,146.1 269.5,146.9 270.4,147.6 271.4,148.3 272.3,148.9 273.2,149.4 274.2,149.9 275.1,150.4 276.1,150.9 277.1,151.3 278.0,151.7 279.0,152.0 279.9,152.4 280.8,152.7 281.8,153.0 282.8,153.2 283.7,153.5 284.7,153.8 285.6,154.0 286.6,154.2 287.5,154.4 288.4,154.6 289.4,154.8 290.3,155.0 291.3,155.1 292.2,155.3 293.2,155.5 294.2,155.6 295.1,155.7 296.0,155.9 297.0,156.0 297.9,156.1 298.9,156.2 299.9,156.3 300.8,156.4 301.8,156.5 302.7,156.6 303.6,156.7 304.6,156.8 305.5,156.9 306.5,157.0 307.4,157.1 308.4,157.1 309.4,157.2 310.3,157.3 311.2,157.3 312.2,157.4 313.1,157.5 314.1,157.5 315.1,157.6 316.0,157.6 317.0,157.7 317.9,157.7 318.9,157.8 319.8,157.8 320.7,157.9 321.7,157.9 322.7,158.0 323.6,158.0 324.6,158.0 325.5,158.1 326.4,158.1 327.4,158.2 328.3,158.2 329.3,158.2 330.2,158.3 331.2,158.3 332.2,158.3 333.1,158.4 334.1,158.4 335.0,158.4 335.9,158.4 336.9,158.5 337.8,158.5 338.8,158.5 339.8,158.5 340.7,158.6 341.7,158.6 342.6,158.6 343.6,158.6 344.5,158.7 345.4,158.7 346.4,158.7 347.3,158.7 348.3,158.7 349.3,158.8 350.2,158.8 351.1,158.8 352.1,158.8 353.0,158.8 354.0,158.9 354.9,158.9 355.9,158.9 356.9,158.9 357.8,158.9 358.8,158.9 359.7,159.0 360.6,159.0 361.6,159.0 362.6,159.0 363.5,159.0 364.5,159.0 365.4,159.0 366.4,159.0 367.3,159.1 368.2,159.1 369.2,159.1 370.2,159.1 371.1,159.1 372.1,159.1 373.0,159.1 373.9,159.1 374.9,159.2 375.8,159.2 376.8,159.2 377.8,159.2 378.7,159.2 379.7,159.2 380.6,159.2 381.6,159.2 382.5,159.2 383.4,159.2 384.4,159.2 385.3,159.3 386.3,159.3 387.2,159.3 388.2,159.3 389.2,159.3 390.1,159.3 391.1,159.3 392.0,159.3 392.9,159.3 393.9,159.3 394.8,159.3 395.8,159.3 396.8,159.3 397.7,159.4 398.6,159.4 399.6,159.4 400.5,159.4 401.5,159.4 402.4,159.4 403.4,159.4 404.4,159.4 405.3,159.4 406.2,159.4 407.2,159.4 408.1,159.4 409.1,159.4 410.1,159.4 411.0,159.4 412.0,159.4 412.9,159.5 413.9,159.5 414.8,159.5 415.7,159.5 416.7,159.5 417.7,159.5 418.6,159.5 419.6,159.5 420.5,159.5 421.4,159.5 422.4,159.5 423.3,159.5 424.3,159.5 425.2,159.5 426.2,159.5 427.2,159.5 428.1,159.5 429.1,159.5 430.0,159.5" fill="none" stroke="var(--pb)" stroke-width="2"/><line x1="240.0" y1="160" x2="240.0" y2="30" stroke="var(--soft)" stroke-width="0.8" stroke-dasharray="3 3"/><text x="240.0" y="177" fill="var(--ink)" text-anchor="middle" font-size="13">1</text><text x="262.8" y="121.0" fill="var(--pb)" text-anchor="start" font-size="13">Q = 20</text><text x="335.0" y="101.5" fill="var(--soft)" text-anchor="start" font-size="13">Q = 3</text></svg>`,
      r`<svg viewBox="0 0 470 182" class="pf" role="img" aria-hidden="true"><defs><marker id="pf-reson-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs><line x1="50" y1="160" x2="450" y2="160" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-reson-k)"/><line x1="50" y1="160" x2="50" y2="18" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-reson-k)"/><text x="450" y="178" fill="var(--ink)" text-anchor="end" font-size="13">ω/ω₀</text><text x="58" y="26" fill="var(--ink)" text-anchor="start" font-size="13">power (normalized)</text><polyline points="50.0,153.9 52.4,153.6 54.7,153.4 57.1,153.1 59.5,152.8 61.9,152.5 64.2,152.2 66.6,151.9 69.0,151.6 71.4,151.3 73.8,150.9 76.1,150.5 78.5,150.1 80.9,149.7 83.2,149.3 85.6,148.9 88.0,148.4 90.4,148.0 92.8,147.5 95.1,146.9 97.5,146.4 99.9,145.8 102.2,145.2 104.6,144.6 107.0,144.0 109.4,143.3 111.8,142.6 114.1,141.8 116.5,141.0 118.9,140.2 121.2,139.3 123.6,138.4 126.0,137.5 128.4,136.5 130.8,135.5 133.1,134.4 135.5,133.2 137.9,132.0 140.2,130.7 142.6,129.4 145.0,128.0 147.4,126.5 149.8,125.0 152.1,123.4 154.5,121.7 156.9,119.9 159.2,118.0 161.6,116.0 164.0,113.9 166.4,111.8 168.8,109.5 171.1,107.1 173.5,104.7 175.9,102.1 178.2,99.4 180.6,96.6 183.0,93.6 185.4,90.6 187.8,87.5 190.1,84.3 192.5,81.0 194.9,77.6 197.2,74.2 199.6,70.7 202.0,67.2 204.4,63.7 206.8,60.2 209.1,56.8 211.5,53.4 213.9,50.1 216.2,47.0 218.6,44.0 221.0,41.3 223.4,38.7 225.8,36.5 228.1,34.6 230.5,32.9 232.9,31.7 235.3,30.7 237.6,30.2 240.0,30.0 242.4,30.2 244.7,30.7 247.1,31.6 249.5,32.8 251.9,34.3 254.3,36.1 256.6,38.1 259.0,40.3 261.4,42.7 263.8,45.2 266.1,47.9 268.5,50.6 270.9,53.5 273.2,56.3 275.6,59.2 278.0,62.1 280.4,65.0 282.8,67.8 285.1,70.7 287.5,73.4 289.9,76.1 292.2,78.8 294.6,81.4 297.0,83.9 299.4,86.3 301.8,88.7 304.1,90.9 306.5,93.1 308.9,95.3 311.2,97.3 313.6,99.3 316.0,101.2 318.4,103.0 320.7,104.8 323.1,106.4 325.5,108.1 327.9,109.6 330.2,111.1 332.6,112.6 335.0,113.9 337.4,115.3 339.8,116.5 342.1,117.8 344.5,119.0 346.9,120.1 349.3,121.2 351.6,122.2 354.0,123.2 356.4,124.2 358.8,125.1 361.1,126.0 363.5,126.9 365.9,127.7 368.2,128.5 370.6,129.3 373.0,130.1 375.4,130.8 377.8,131.5 380.1,132.1 382.5,132.8 384.9,133.4 387.2,134.0 389.6,134.6 392.0,135.2 394.4,135.7 396.8,136.2 399.1,136.7 401.5,137.2 403.9,137.7 406.2,138.2 408.6,138.6 411.0,139.0 413.4,139.5 415.7,139.9 418.1,140.3 420.5,140.6 422.9,141.0 425.2,141.4 427.6,141.7 430.0,142.1" fill="none" stroke="var(--soft)" stroke-width="2" stroke-dasharray="6 4"/><polyline points="50.0,159.9 50.9,159.9 51.9,159.9 52.8,159.8 53.8,159.8 54.7,159.8 55.7,159.8 56.6,159.8 57.6,159.8 58.5,159.8 59.5,159.8 60.4,159.8 61.4,159.8 62.3,159.8 63.3,159.8 64.2,159.8 65.2,159.8 66.1,159.8 67.1,159.8 68.0,159.8 69.0,159.8 69.9,159.8 70.9,159.8 71.8,159.8 72.8,159.8 73.8,159.8 74.7,159.8 75.7,159.8 76.6,159.8 77.6,159.8 78.5,159.8 79.5,159.8 80.4,159.8 81.4,159.7 82.3,159.7 83.2,159.7 84.2,159.7 85.2,159.7 86.1,159.7 87.1,159.7 88.0,159.7 89.0,159.7 89.9,159.7 90.9,159.7 91.8,159.7 92.8,159.7 93.7,159.7 94.6,159.7 95.6,159.7 96.6,159.7 97.5,159.7 98.4,159.7 99.4,159.6 100.4,159.6 101.3,159.6 102.2,159.6 103.2,159.6 104.1,159.6 105.1,159.6 106.0,159.6 107.0,159.6 107.9,159.6 108.9,159.6 109.8,159.6 110.8,159.6 111.8,159.5 112.7,159.5 113.6,159.5 114.6,159.5 115.5,159.5 116.5,159.5 117.5,159.5 118.4,159.5 119.3,159.5 120.3,159.5 121.2,159.4 122.2,159.4 123.2,159.4 124.1,159.4 125.0,159.4 126.0,159.4 127.0,159.4 127.9,159.4 128.9,159.4 129.8,159.3 130.8,159.3 131.7,159.3 132.7,159.3 133.6,159.3 134.6,159.3 135.5,159.2 136.5,159.2 137.4,159.2 138.4,159.2 139.3,159.2 140.2,159.2 141.2,159.1 142.1,159.1 143.1,159.1 144.1,159.1 145.0,159.1 145.9,159.0 146.9,159.0 147.9,159.0 148.8,159.0 149.8,158.9 150.7,158.9 151.7,158.9 152.6,158.8 153.5,158.8 154.5,158.8 155.5,158.8 156.4,158.7 157.3,158.7 158.3,158.7 159.2,158.6 160.2,158.6 161.1,158.5 162.1,158.5 163.1,158.5 164.0,158.4 164.9,158.4 165.9,158.3 166.8,158.3 167.8,158.2 168.8,158.2 169.7,158.1 170.7,158.1 171.6,158.0 172.6,157.9 173.5,157.9 174.4,157.8 175.4,157.7 176.4,157.7 177.3,157.6 178.2,157.5 179.2,157.4 180.2,157.3 181.1,157.2 182.0,157.1 183.0,157.0 184.0,156.9 184.9,156.8 185.8,156.7 186.8,156.5 187.8,156.4 188.7,156.3 189.6,156.1 190.6,156.0 191.6,155.8 192.5,155.6 193.4,155.4 194.4,155.2 195.4,155.0 196.3,154.8 197.2,154.6 198.2,154.3 199.2,154.0 200.1,153.7 201.0,153.4 202.0,153.1 203.0,152.7 203.9,152.4 204.8,151.9 205.8,151.5 206.8,151.0 207.7,150.5 208.7,149.9 209.6,149.3 210.5,148.6 211.5,147.9 212.4,147.1 213.4,146.2 214.3,145.3 215.3,144.2 216.2,143.1 217.2,141.8 218.2,140.4 219.1,138.8 220.1,137.0 221.0,135.1 222.0,132.9 222.9,130.4 223.8,127.7 224.8,124.6 225.8,121.1 226.7,117.1 227.7,112.7 228.6,107.7 229.5,102.1 230.5,95.8 231.5,88.9 232.4,81.4 233.3,73.3 234.3,64.8 235.3,56.3 236.2,48.1 237.1,40.8 238.1,35.0 239.1,31.3 240.0,30.0 240.9,31.3 241.9,35.0 242.8,40.7 243.8,47.8 244.7,55.7 245.7,64.0 246.7,72.3 247.6,80.1 248.5,87.5 249.5,94.2 250.4,100.3 251.4,105.8 252.3,110.7 253.3,115.1 254.3,119.0 255.2,122.5 256.1,125.5 257.1,128.3 258.0,130.8 259.0,133.0 259.9,135.0 260.9,136.7 261.9,138.4 262.8,139.8 263.8,141.1 264.7,142.3 265.6,143.4 266.6,144.4 267.6,145.3 268.5,146.1 269.5,146.9 270.4,147.6 271.4,148.3 272.3,148.9 273.2,149.4 274.2,149.9 275.1,150.4 276.1,150.9 277.1,151.3 278.0,151.7 279.0,152.0 279.9,152.4 280.8,152.7 281.8,153.0 282.8,153.2 283.7,153.5 284.7,153.8 285.6,154.0 286.6,154.2 287.5,154.4 288.4,154.6 289.4,154.8 290.3,155.0 291.3,155.1 292.2,155.3 293.2,155.5 294.2,155.6 295.1,155.7 296.0,155.9 297.0,156.0 297.9,156.1 298.9,156.2 299.9,156.3 300.8,156.4 301.8,156.5 302.7,156.6 303.6,156.7 304.6,156.8 305.5,156.9 306.5,157.0 307.4,157.1 308.4,157.1 309.4,157.2 310.3,157.3 311.2,157.3 312.2,157.4 313.1,157.5 314.1,157.5 315.1,157.6 316.0,157.6 317.0,157.7 317.9,157.7 318.9,157.8 319.8,157.8 320.7,157.9 321.7,157.9 322.7,158.0 323.6,158.0 324.6,158.0 325.5,158.1 326.4,158.1 327.4,158.2 328.3,158.2 329.3,158.2 330.2,158.3 331.2,158.3 332.2,158.3 333.1,158.4 334.1,158.4 335.0,158.4 335.9,158.4 336.9,158.5 337.8,158.5 338.8,158.5 339.8,158.5 340.7,158.6 341.7,158.6 342.6,158.6 343.6,158.6 344.5,158.7 345.4,158.7 346.4,158.7 347.3,158.7 348.3,158.7 349.3,158.8 350.2,158.8 351.1,158.8 352.1,158.8 353.0,158.8 354.0,158.9 354.9,158.9 355.9,158.9 356.9,158.9 357.8,158.9 358.8,158.9 359.7,159.0 360.6,159.0 361.6,159.0 362.6,159.0 363.5,159.0 364.5,159.0 365.4,159.0 366.4,159.0 367.3,159.1 368.2,159.1 369.2,159.1 370.2,159.1 371.1,159.1 372.1,159.1 373.0,159.1 373.9,159.1 374.9,159.2 375.8,159.2 376.8,159.2 377.8,159.2 378.7,159.2 379.7,159.2 380.6,159.2 381.6,159.2 382.5,159.2 383.4,159.2 384.4,159.2 385.3,159.3 386.3,159.3 387.2,159.3 388.2,159.3 389.2,159.3 390.1,159.3 391.1,159.3 392.0,159.3 392.9,159.3 393.9,159.3 394.8,159.3 395.8,159.3 396.8,159.3 397.7,159.4 398.6,159.4 399.6,159.4 400.5,159.4 401.5,159.4 402.4,159.4 403.4,159.4 404.4,159.4 405.3,159.4 406.2,159.4 407.2,159.4 408.1,159.4 409.1,159.4 410.1,159.4 411.0,159.4 412.0,159.4 412.9,159.5 413.9,159.5 414.8,159.5 415.7,159.5 416.7,159.5 417.7,159.5 418.6,159.5 419.6,159.5 420.5,159.5 421.4,159.5 422.4,159.5 423.3,159.5 424.3,159.5 425.2,159.5 426.2,159.5 427.2,159.5 428.1,159.5 429.1,159.5 430.0,159.5" fill="none" stroke="var(--pb)" stroke-width="2"/><line x1="240.0" y1="160" x2="240.0" y2="30" stroke="var(--soft)" stroke-width="0.8" stroke-dasharray="3 3"/><text x="240.0" y="177" fill="var(--ink)" text-anchor="middle" font-size="13">1</text><text x="262.8" y="121.0" fill="var(--pb)" text-anchor="start" font-size="13">Q = 20</text><text x="335.0" y="101.5" fill="var(--soft)" text-anchor="start" font-size="13">Q = 3</text></svg>`,
      r`Đường cộng hưởng: Q càng lớn, đỉnh càng nhọn`,
      r`Resonance curves: the larger Q, the sharper the peak`],
    maxwell: [r`<svg viewBox="0 0 470 190" class="pf" role="img" aria-hidden="true"><defs><marker id="pf-maxwell-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs><line x1="50" y1="165" x2="450" y2="165" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-maxwell-k)"/><line x1="50" y1="165" x2="50" y2="18" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-maxwell-k)"/><text x="450" y="183" fill="var(--ink)" text-anchor="end" font-size="13">v</text><text x="58" y="26" fill="var(--ink)" text-anchor="start" font-size="13">f(v)</text><polyline points="50.0,165.0 52.3,164.8 54.7,164.4 57.0,163.6 59.4,162.4 61.7,161.0 64.0,159.3 66.4,157.3 68.7,155.0 71.1,152.4 73.4,149.6 75.7,146.5 78.1,143.2 80.4,139.7 82.8,136.0 85.1,132.1 87.4,128.1 89.8,124.0 92.1,119.8 94.5,115.4 96.8,111.0 99.1,106.6 101.5,102.1 103.8,97.6 106.2,93.2 108.5,88.8 110.8,84.4 113.2,80.2 115.5,76.0 117.9,71.9 120.2,68.0 122.5,64.2 124.9,60.6 127.2,57.2 129.6,54.0 131.9,50.9 134.2,48.1 136.6,45.5 138.9,43.2 141.3,41.1 143.6,39.2 145.9,37.5 148.3,36.1 150.6,35.0 153.0,34.1 155.3,33.5 157.6,33.1 160.0,32.9 162.3,33.0 164.7,33.3 167.0,33.9 169.3,34.6 171.7,35.6 174.0,36.8 176.4,38.2 178.7,39.7 181.0,41.4 183.4,43.3 185.7,45.4 188.1,47.6 190.4,49.9 192.7,52.3 195.1,54.9 197.4,57.5 199.8,60.2 202.1,63.0 204.4,65.9 206.8,68.8 209.1,71.7 211.5,74.7 213.8,77.7 216.1,80.7 218.5,83.7 220.8,86.7 223.2,89.7 225.5,92.7 227.8,95.6 230.2,98.5 232.5,101.4 234.9,104.2 237.2,107.0 239.5,109.7 241.9,112.3 244.2,114.9 246.6,117.4 248.9,119.8 251.2,122.2 253.6,124.4 255.9,126.6 258.3,128.8 260.6,130.8 262.9,132.8 265.3,134.7 267.6,136.5 270.0,138.2 272.3,139.9 274.6,141.5 277.0,143.0 279.3,144.4 281.7,145.8 284.0,147.1 286.3,148.3 288.7,149.4 291.0,150.5 293.4,151.6 295.7,152.5 298.0,153.4 300.4,154.3 302.7,155.1 305.1,155.9 307.4,156.6 309.7,157.2 312.1,157.8 314.4,158.4 316.8,158.9 319.1,159.4 321.4,159.9 323.8,160.3 326.1,160.7 328.5,161.1 330.8,161.4 333.1,161.7 335.5,162.0 337.8,162.3 340.2,162.5 342.5,162.8 344.8,163.0 347.2,163.2 349.5,163.3 351.9,163.5 354.2,163.6 356.5,163.8 358.9,163.9 361.2,164.0 363.6,164.1 365.9,164.2 368.2,164.3 370.6,164.3 372.9,164.4 375.3,164.5 377.6,164.5 379.9,164.6 382.3,164.6 384.6,164.7 387.0,164.7 389.3,164.7 391.6,164.8 394.0,164.8 396.3,164.8 398.7,164.8 401.0,164.9 403.3,164.9 405.7,164.9 408.0,164.9 410.4,164.9 412.7,164.9 415.0,164.9 417.4,164.9 419.7,164.9 422.1,165.0 424.4,165.0" fill="none" stroke="var(--pb)" stroke-width="2"/><line x1="160.30865786510142" y1="165" x2="160.30865786510142" y2="32.91360314363408" stroke="var(--pr)" stroke-width="1.4"/><line x1="174.46999148524702" y1="165" x2="174.46999148524702" y2="37.03188124684917" stroke="var(--pg)" stroke-width="1.4"/><line x1="185.09996299037243" y1="165" x2="185.09996299037243" y2="44.82832586346551" stroke="var(--pv)" stroke-width="1.4"/><text x="146.30865786510142" y="182" fill="var(--pr)" text-anchor="middle" font-size="12">v<tspan dy='3' font-size='9'>mp</tspan></text><text x="175.488" y="182" fill="var(--pg)" text-anchor="middle" font-size="12">v<tspan dy='3' font-size='9'>avg</tspan></text><text x="205.09996299037243" y="182" fill="var(--pv)" text-anchor="middle" font-size="12">v<tspan dy='3' font-size='9'>rms</tspan></text><text x="284" y="120.0" fill="var(--soft)" text-anchor="start" font-size="12">đuôi tốc độ cao</text></svg>`,
      r`<svg viewBox="0 0 470 190" class="pf" role="img" aria-hidden="true"><defs><marker id="pf-maxwell-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs><line x1="50" y1="165" x2="450" y2="165" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-maxwell-k)"/><line x1="50" y1="165" x2="50" y2="18" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-maxwell-k)"/><text x="450" y="183" fill="var(--ink)" text-anchor="end" font-size="13">v</text><text x="58" y="26" fill="var(--ink)" text-anchor="start" font-size="13">f(v)</text><polyline points="50.0,165.0 52.3,164.8 54.7,164.4 57.0,163.6 59.4,162.4 61.7,161.0 64.0,159.3 66.4,157.3 68.7,155.0 71.1,152.4 73.4,149.6 75.7,146.5 78.1,143.2 80.4,139.7 82.8,136.0 85.1,132.1 87.4,128.1 89.8,124.0 92.1,119.8 94.5,115.4 96.8,111.0 99.1,106.6 101.5,102.1 103.8,97.6 106.2,93.2 108.5,88.8 110.8,84.4 113.2,80.2 115.5,76.0 117.9,71.9 120.2,68.0 122.5,64.2 124.9,60.6 127.2,57.2 129.6,54.0 131.9,50.9 134.2,48.1 136.6,45.5 138.9,43.2 141.3,41.1 143.6,39.2 145.9,37.5 148.3,36.1 150.6,35.0 153.0,34.1 155.3,33.5 157.6,33.1 160.0,32.9 162.3,33.0 164.7,33.3 167.0,33.9 169.3,34.6 171.7,35.6 174.0,36.8 176.4,38.2 178.7,39.7 181.0,41.4 183.4,43.3 185.7,45.4 188.1,47.6 190.4,49.9 192.7,52.3 195.1,54.9 197.4,57.5 199.8,60.2 202.1,63.0 204.4,65.9 206.8,68.8 209.1,71.7 211.5,74.7 213.8,77.7 216.1,80.7 218.5,83.7 220.8,86.7 223.2,89.7 225.5,92.7 227.8,95.6 230.2,98.5 232.5,101.4 234.9,104.2 237.2,107.0 239.5,109.7 241.9,112.3 244.2,114.9 246.6,117.4 248.9,119.8 251.2,122.2 253.6,124.4 255.9,126.6 258.3,128.8 260.6,130.8 262.9,132.8 265.3,134.7 267.6,136.5 270.0,138.2 272.3,139.9 274.6,141.5 277.0,143.0 279.3,144.4 281.7,145.8 284.0,147.1 286.3,148.3 288.7,149.4 291.0,150.5 293.4,151.6 295.7,152.5 298.0,153.4 300.4,154.3 302.7,155.1 305.1,155.9 307.4,156.6 309.7,157.2 312.1,157.8 314.4,158.4 316.8,158.9 319.1,159.4 321.4,159.9 323.8,160.3 326.1,160.7 328.5,161.1 330.8,161.4 333.1,161.7 335.5,162.0 337.8,162.3 340.2,162.5 342.5,162.8 344.8,163.0 347.2,163.2 349.5,163.3 351.9,163.5 354.2,163.6 356.5,163.8 358.9,163.9 361.2,164.0 363.6,164.1 365.9,164.2 368.2,164.3 370.6,164.3 372.9,164.4 375.3,164.5 377.6,164.5 379.9,164.6 382.3,164.6 384.6,164.7 387.0,164.7 389.3,164.7 391.6,164.8 394.0,164.8 396.3,164.8 398.7,164.8 401.0,164.9 403.3,164.9 405.7,164.9 408.0,164.9 410.4,164.9 412.7,164.9 415.0,164.9 417.4,164.9 419.7,164.9 422.1,165.0 424.4,165.0" fill="none" stroke="var(--pb)" stroke-width="2"/><line x1="160.30865786510142" y1="165" x2="160.30865786510142" y2="32.91360314363408" stroke="var(--pr)" stroke-width="1.4"/><line x1="174.46999148524702" y1="165" x2="174.46999148524702" y2="37.03188124684917" stroke="var(--pg)" stroke-width="1.4"/><line x1="185.09996299037243" y1="165" x2="185.09996299037243" y2="44.82832586346551" stroke="var(--pv)" stroke-width="1.4"/><text x="146.30865786510142" y="182" fill="var(--pr)" text-anchor="middle" font-size="12">v<tspan dy='3' font-size='9'>mp</tspan></text><text x="175.488" y="182" fill="var(--pg)" text-anchor="middle" font-size="12">v<tspan dy='3' font-size='9'>avg</tspan></text><text x="205.09996299037243" y="182" fill="var(--pv)" text-anchor="middle" font-size="12">v<tspan dy='3' font-size='9'>rms</tspan></text><text x="284" y="120.0" fill="var(--soft)" text-anchor="start" font-size="12">high-speed tail</text></svg>`,
      r`Phân bố tốc độ Maxwell và ba tốc độ đặc trưng (đúng tỉ lệ)`,
      r`Maxwell speed distribution and the three characteristic speeds (to scale)`],
    pv: [r`<svg viewBox="0 0 460 192" class="pf" role="img" aria-hidden="true"><defs><marker id="pf-pv-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs><line x1="50" y1="170" x2="440" y2="170" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-pv-k)"/><line x1="50" y1="170" x2="50" y2="20" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-pv-k)"/><text x="440" y="188" fill="var(--ink)" text-anchor="end" font-size="13">V</text><text x="58" y="28" fill="var(--ink)" text-anchor="start" font-size="13">p</text><polyline points="94.0,45.0 95.6,46.8 97.3,48.6 98.9,50.4 100.6,52.1 102.2,53.7 103.9,55.3 105.5,56.9 107.2,58.4 108.8,59.9 110.5,61.3 112.2,62.7 113.8,64.1 115.5,65.4 117.1,66.7 118.8,68.0 120.4,69.2 122.0,70.4 123.7,71.6 125.4,72.7 127.0,73.8 128.6,74.9 130.3,76.0 131.9,77.1 133.6,78.1 135.2,79.1 136.9,80.1 138.6,81.0 140.2,82.0 141.9,82.9 143.5,83.8 145.1,84.7 146.8,85.5 148.5,86.4 150.1,87.2 151.8,88.0 153.4,88.8 155.1,89.6 156.7,90.4 158.3,91.1 160.0,91.9 161.7,92.6 163.3,93.3 164.9,94.0 166.6,94.7 168.2,95.4 169.9,96.0 171.6,96.7 173.2,97.3 174.8,98.0 176.5,98.6 178.2,99.2 179.8,99.8 181.4,100.4 183.1,100.9 184.8,101.5 186.4,102.1 188.0,102.6 189.7,103.2 191.4,103.7 193.0,104.2 194.7,104.7 196.3,105.2 197.9,105.7 199.6,106.2 201.2,106.7 202.9,107.2 204.5,107.7 206.2,108.1 207.8,108.6 209.5,109.0 211.1,109.5 212.8,109.9 214.4,110.3 216.1,110.8 217.8,111.2 219.4,111.6 221.0,112.0 222.7,112.4 224.3,112.8 226.0,113.2 227.6,113.6 229.3,113.9 230.9,114.3 232.6,114.7 234.2,115.1 235.9,115.4 237.5,115.8 239.2,116.1 240.8,116.5 242.5,116.8 244.2,117.1 245.8,117.5 247.4,117.8 249.1,118.1 250.7,118.5 252.4,118.8 254.1,119.1 255.7,119.4 257.3,119.7 259.0,120.0 260.6,120.3 262.3,120.6 263.9,120.9 265.6,121.2 267.2,121.5 268.9,121.7 270.5,122.0 272.2,122.3 273.8,122.6 275.5,122.8 277.1,123.1 278.8,123.4 280.4,123.6 282.1,123.9 283.8,124.1 285.4,124.4 287.0,124.6 288.7,124.9 290.3,125.1 292.0,125.4 293.6,125.6 295.3,125.8 296.9,126.1 298.6,126.3 300.2,126.5 301.9,126.7 303.6,127.0 305.2,127.2 306.8,127.4 308.5,127.6 310.1,127.8 311.8,128.1 313.4,128.3 315.1,128.5 316.8,128.7 318.4,128.9 320.1,129.1 321.7,129.3 323.3,129.5 325.0,129.7 326.6,129.9 328.3,130.1 329.9,130.3 331.6,130.4 333.2,130.6 334.9,130.8 336.6,131.0 338.2,131.2 339.8,131.4 341.5,131.5 343.1,131.7 344.8,131.9 346.4,132.1 348.1,132.2 349.8,132.4 351.4,132.6 353.1,132.7 354.7,132.9 356.3,133.1 358.0,133.2" fill="none" stroke="var(--pb)" stroke-width="2.2"/><polyline points="94.0,45.0 95.6,47.6 97.3,50.1 98.9,52.5 100.6,54.8 102.2,57.0 103.9,59.2 105.5,61.3 107.2,63.3 108.8,65.3 110.5,67.2 112.2,69.1 113.8,70.9 115.5,72.6 117.1,74.3 118.8,75.9 120.4,77.5 122.0,79.0 123.7,80.5 125.4,82.0 127.0,83.4 128.6,84.8 130.3,86.1 131.9,87.5 133.6,88.7 135.2,90.0 136.9,91.2 138.6,92.3 140.2,93.5 141.9,94.6 143.5,95.7 145.1,96.8 146.8,97.8 148.5,98.8 150.1,99.8 151.8,100.8 153.4,101.7 155.1,102.6 156.7,103.5 158.3,104.4 160.0,105.3 161.7,106.1 163.3,106.9 164.9,107.7 166.6,108.5 168.2,109.3 169.9,110.0 171.6,110.8 173.2,111.5 174.8,112.2 176.5,112.9 178.2,113.6 179.8,114.2 181.4,114.9 183.1,115.5 184.8,116.2 186.4,116.8 188.0,117.4 189.7,118.0 191.4,118.5 193.0,119.1 194.7,119.7 196.3,120.2 197.9,120.7 199.6,121.3 201.2,121.8 202.9,122.3 204.5,122.8 206.2,123.3 207.8,123.8 209.5,124.2 211.1,124.7 212.8,125.2 214.4,125.6 216.1,126.1 217.8,126.5 219.4,126.9 221.0,127.3 222.7,127.7 224.3,128.2 226.0,128.6 227.6,128.9 229.3,129.3 230.9,129.7 232.6,130.1 234.2,130.5 235.9,130.8 237.5,131.2 239.2,131.5 240.8,131.9 242.5,132.2 244.2,132.5 245.8,132.9 247.4,133.2 249.1,133.5 250.7,133.8 252.4,134.1 254.1,134.5 255.7,134.8 257.3,135.0 259.0,135.3 260.6,135.6 262.3,135.9 263.9,136.2 265.6,136.5 267.2,136.7 268.9,137.0 270.5,137.3 272.2,137.5 273.8,137.8 275.5,138.1 277.1,138.3 278.8,138.6 280.4,138.8 282.1,139.0 283.8,139.3 285.4,139.5 287.0,139.7 288.7,140.0 290.3,140.2 292.0,140.4 293.6,140.6 295.3,140.9 296.9,141.1 298.6,141.3 300.2,141.5 301.9,141.7 303.6,141.9 305.2,142.1 306.8,142.3 308.5,142.5 310.1,142.7 311.8,142.9 313.4,143.1 315.1,143.3 316.8,143.5 318.4,143.6 320.1,143.8 321.7,144.0 323.3,144.2 325.0,144.4 326.6,144.5 328.3,144.7 329.9,144.9 331.6,145.0 333.2,145.2 334.9,145.4 336.6,145.5 338.2,145.7 339.8,145.8 341.5,146.0 343.1,146.2 344.8,146.3 346.4,146.5 348.1,146.6 349.8,146.8 351.4,146.9 353.1,147.0 354.7,147.2 356.3,147.3 358.0,147.5" fill="none" stroke="var(--pr)" stroke-width="2.2"/><circle cx="94.0" cy="45" r="3.5"/><text x="101.0" y="40" fill="var(--ink)" text-anchor="start" font-size="12">trạng thái đầu</text><text x="226.0" y="104.18181818181819" fill="var(--pb)" text-anchor="start" font-size="12">đẳng nhiệt: T không đổi, Q = W</text><text x="107.20000000000002" y="145.0" fill="var(--pr)" text-anchor="start" font-size="12">đoạn nhiệt:</text><text x="107.20000000000002" y="160.0" fill="var(--pr)" text-anchor="start" font-size="12">Q = 0, T giảm</text></svg>`,
      r`<svg viewBox="0 0 460 192" class="pf" role="img" aria-hidden="true"><defs><marker id="pf-pv-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs><line x1="50" y1="170" x2="440" y2="170" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-pv-k)"/><line x1="50" y1="170" x2="50" y2="20" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-pv-k)"/><text x="440" y="188" fill="var(--ink)" text-anchor="end" font-size="13">V</text><text x="58" y="28" fill="var(--ink)" text-anchor="start" font-size="13">p</text><polyline points="94.0,45.0 95.6,46.8 97.3,48.6 98.9,50.4 100.6,52.1 102.2,53.7 103.9,55.3 105.5,56.9 107.2,58.4 108.8,59.9 110.5,61.3 112.2,62.7 113.8,64.1 115.5,65.4 117.1,66.7 118.8,68.0 120.4,69.2 122.0,70.4 123.7,71.6 125.4,72.7 127.0,73.8 128.6,74.9 130.3,76.0 131.9,77.1 133.6,78.1 135.2,79.1 136.9,80.1 138.6,81.0 140.2,82.0 141.9,82.9 143.5,83.8 145.1,84.7 146.8,85.5 148.5,86.4 150.1,87.2 151.8,88.0 153.4,88.8 155.1,89.6 156.7,90.4 158.3,91.1 160.0,91.9 161.7,92.6 163.3,93.3 164.9,94.0 166.6,94.7 168.2,95.4 169.9,96.0 171.6,96.7 173.2,97.3 174.8,98.0 176.5,98.6 178.2,99.2 179.8,99.8 181.4,100.4 183.1,100.9 184.8,101.5 186.4,102.1 188.0,102.6 189.7,103.2 191.4,103.7 193.0,104.2 194.7,104.7 196.3,105.2 197.9,105.7 199.6,106.2 201.2,106.7 202.9,107.2 204.5,107.7 206.2,108.1 207.8,108.6 209.5,109.0 211.1,109.5 212.8,109.9 214.4,110.3 216.1,110.8 217.8,111.2 219.4,111.6 221.0,112.0 222.7,112.4 224.3,112.8 226.0,113.2 227.6,113.6 229.3,113.9 230.9,114.3 232.6,114.7 234.2,115.1 235.9,115.4 237.5,115.8 239.2,116.1 240.8,116.5 242.5,116.8 244.2,117.1 245.8,117.5 247.4,117.8 249.1,118.1 250.7,118.5 252.4,118.8 254.1,119.1 255.7,119.4 257.3,119.7 259.0,120.0 260.6,120.3 262.3,120.6 263.9,120.9 265.6,121.2 267.2,121.5 268.9,121.7 270.5,122.0 272.2,122.3 273.8,122.6 275.5,122.8 277.1,123.1 278.8,123.4 280.4,123.6 282.1,123.9 283.8,124.1 285.4,124.4 287.0,124.6 288.7,124.9 290.3,125.1 292.0,125.4 293.6,125.6 295.3,125.8 296.9,126.1 298.6,126.3 300.2,126.5 301.9,126.7 303.6,127.0 305.2,127.2 306.8,127.4 308.5,127.6 310.1,127.8 311.8,128.1 313.4,128.3 315.1,128.5 316.8,128.7 318.4,128.9 320.1,129.1 321.7,129.3 323.3,129.5 325.0,129.7 326.6,129.9 328.3,130.1 329.9,130.3 331.6,130.4 333.2,130.6 334.9,130.8 336.6,131.0 338.2,131.2 339.8,131.4 341.5,131.5 343.1,131.7 344.8,131.9 346.4,132.1 348.1,132.2 349.8,132.4 351.4,132.6 353.1,132.7 354.7,132.9 356.3,133.1 358.0,133.2" fill="none" stroke="var(--pb)" stroke-width="2.2"/><polyline points="94.0,45.0 95.6,47.6 97.3,50.1 98.9,52.5 100.6,54.8 102.2,57.0 103.9,59.2 105.5,61.3 107.2,63.3 108.8,65.3 110.5,67.2 112.2,69.1 113.8,70.9 115.5,72.6 117.1,74.3 118.8,75.9 120.4,77.5 122.0,79.0 123.7,80.5 125.4,82.0 127.0,83.4 128.6,84.8 130.3,86.1 131.9,87.5 133.6,88.7 135.2,90.0 136.9,91.2 138.6,92.3 140.2,93.5 141.9,94.6 143.5,95.7 145.1,96.8 146.8,97.8 148.5,98.8 150.1,99.8 151.8,100.8 153.4,101.7 155.1,102.6 156.7,103.5 158.3,104.4 160.0,105.3 161.7,106.1 163.3,106.9 164.9,107.7 166.6,108.5 168.2,109.3 169.9,110.0 171.6,110.8 173.2,111.5 174.8,112.2 176.5,112.9 178.2,113.6 179.8,114.2 181.4,114.9 183.1,115.5 184.8,116.2 186.4,116.8 188.0,117.4 189.7,118.0 191.4,118.5 193.0,119.1 194.7,119.7 196.3,120.2 197.9,120.7 199.6,121.3 201.2,121.8 202.9,122.3 204.5,122.8 206.2,123.3 207.8,123.8 209.5,124.2 211.1,124.7 212.8,125.2 214.4,125.6 216.1,126.1 217.8,126.5 219.4,126.9 221.0,127.3 222.7,127.7 224.3,128.2 226.0,128.6 227.6,128.9 229.3,129.3 230.9,129.7 232.6,130.1 234.2,130.5 235.9,130.8 237.5,131.2 239.2,131.5 240.8,131.9 242.5,132.2 244.2,132.5 245.8,132.9 247.4,133.2 249.1,133.5 250.7,133.8 252.4,134.1 254.1,134.5 255.7,134.8 257.3,135.0 259.0,135.3 260.6,135.6 262.3,135.9 263.9,136.2 265.6,136.5 267.2,136.7 268.9,137.0 270.5,137.3 272.2,137.5 273.8,137.8 275.5,138.1 277.1,138.3 278.8,138.6 280.4,138.8 282.1,139.0 283.8,139.3 285.4,139.5 287.0,139.7 288.7,140.0 290.3,140.2 292.0,140.4 293.6,140.6 295.3,140.9 296.9,141.1 298.6,141.3 300.2,141.5 301.9,141.7 303.6,141.9 305.2,142.1 306.8,142.3 308.5,142.5 310.1,142.7 311.8,142.9 313.4,143.1 315.1,143.3 316.8,143.5 318.4,143.6 320.1,143.8 321.7,144.0 323.3,144.2 325.0,144.4 326.6,144.5 328.3,144.7 329.9,144.9 331.6,145.0 333.2,145.2 334.9,145.4 336.6,145.5 338.2,145.7 339.8,145.8 341.5,146.0 343.1,146.2 344.8,146.3 346.4,146.5 348.1,146.6 349.8,146.8 351.4,146.9 353.1,147.0 354.7,147.2 356.3,147.3 358.0,147.5" fill="none" stroke="var(--pr)" stroke-width="2.2"/><circle cx="94.0" cy="45" r="3.5"/><text x="101.0" y="40" fill="var(--ink)" text-anchor="start" font-size="12">initial state</text><text x="226.0" y="104.18181818181819" fill="var(--pb)" text-anchor="start" font-size="12">isothermal: T constant, Q = W</text><text x="107.20000000000002" y="145.0" fill="var(--pr)" text-anchor="start" font-size="12">adiabatic:</text><text x="107.20000000000002" y="160.0" fill="var(--pr)" text-anchor="start" font-size="12">Q = 0, T falls</text></svg>`,
      r`Giãn đẳng nhiệt và đoạn nhiệt từ cùng trạng thái đầu (γ = 1,4)`,
      r`Isothermal and adiabatic expansion from the same initial state (γ = 1.4)`],
    comp: [r`<svg viewBox="0 0 460 205" class="pf" role="img" aria-hidden="true"><defs><marker id="pf-comp-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--pb)"/></marker><marker id="pf-comp-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs><polygon points="209.7,132.5 206.0,130.8 202.5,129.0 199.2,127.2 196.0,125.5 193.0,123.8 190.2,122.0 187.5,120.2 184.9,118.5 182.4,116.8 180.0,115.0 177.8,113.2 175.6,111.5 173.5,109.8 171.5,108.0 169.5,106.2 167.7,104.5 165.9,102.8 164.1,101.0 162.5,99.2 160.9,97.5 159.3,95.8 157.8,94.0 156.3,92.2 154.9,90.5 153.6,88.8 152.2,87.0 151.0,85.2 149.7,83.5 148.5,81.8 147.3,80.0 146.2,78.2 145.1,76.5 144.0,74.8 142.9,73.0 141.9,71.2 140.9,69.5 140.0,67.8 139.0,66.0 138.1,64.2 137.2,62.5 136.3,60.8 135.4,59.0 134.6,57.2 133.8,55.5 133.0,53.8 132.2,52.0 131.4,50.2 130.7,48.5 130.0,46.8 129.3,45.0 128.6,43.2 127.9,41.5 127.2,39.8 126.5,38.0 125.9,36.2 125.3,34.5 124.6,32.8 124.0,31.0 123.4,29.2 122.9,27.5 103.2,27.5 103.7,29.2 104.1,31.0 104.5,32.8 105.0,34.5 105.4,36.2 105.9,38.0 106.4,39.8 106.9,41.5 107.4,43.2 107.9,45.0 108.4,46.8 109.0,48.5 109.5,50.2 110.1,52.0 110.6,53.8 111.2,55.5 111.8,57.2 112.4,59.0 113.1,60.8 113.7,62.5 114.4,64.2 115.0,66.0 115.7,67.8 116.4,69.5 117.2,71.2 117.9,73.0 118.7,74.8 119.5,76.5 120.3,78.2 121.1,80.0 122.0,81.8 122.9,83.5 123.8,85.2 124.7,87.0 125.7,88.8 126.7,90.5 127.7,92.2 128.8,94.0 129.9,95.8 131.0,97.5 132.2,99.2 133.4,101.0 134.7,102.8 136.0,104.5 137.3,106.2 138.7,108.0 140.2,109.8 141.7,111.5 143.3,113.2 145.0,115.0 146.7,116.8 148.5,118.5 150.4,120.2 152.4,122.0 154.5,123.8 156.7,125.5 159.0,127.2 161.4,129.0 164.0,130.8 166.7,132.5" fill="var(--pg1)"/><line x1="50" y1="185" x2="440" y2="185" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-comp-k)"/><line x1="50" y1="185" x2="50" y2="14" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-comp-k)"/><text x="440" y="203" fill="var(--ink)" text-anchor="end" font-size="13">V</text><text x="58" y="22" fill="var(--ink)" text-anchor="start" font-size="13">p</text><polyline points="400.0,167.5 381.3,166.1 364.8,164.7 350.1,163.3 337.0,161.9 325.2,160.5 314.5,159.1 304.8,157.7 295.8,156.3 287.6,154.9 280.0,153.5 273.0,152.1 266.4,150.7 260.3,149.3 254.6,147.9 249.3,146.5 244.3,145.1 239.5,143.7 235.1,142.3 230.9,140.9 226.9,139.5 223.1,138.1 219.5,136.7 216.1,135.3 212.8,133.9 209.7,132.5 206.7,131.1 203.9,129.7 201.1,128.3 198.5,126.9 196.0,125.5 193.6,124.1 191.3,122.7 189.1,121.3 186.9,119.9 184.9,118.5 182.9,117.1 181.0,115.7 179.1,114.3 177.3,112.9 175.6,111.5 173.9,110.1 172.3,108.7 170.7,107.3 169.2,105.9 167.7,104.5 166.2,103.1 164.8,101.7 163.5,100.3 162.2,98.9 160.9,97.5 159.6,96.1 158.4,94.7 157.2,93.3 156.1,91.9 154.9,90.5 153.8,89.1 152.8,87.7 151.7,86.3 150.7,84.9 149.7,83.5 148.7,82.1 147.8,80.7 146.9,79.3 146.0,77.9 145.1,76.5 144.2,75.1 143.4,73.7 142.5,72.3 141.7,70.9 140.9,69.5 140.1,68.1 139.4,66.7 138.6,65.3 137.9,63.9 137.2,62.5 136.5,61.1 135.8,59.7 135.1,58.3 134.4,56.9 133.8,55.5 133.1,54.1 132.5,52.7 131.9,51.3 131.3,49.9 130.7,48.5 130.1,47.1 129.5,45.7 129.0,44.3 128.4,42.9 127.9,41.5 127.3,40.1 126.8,38.7 126.3,37.3 125.8,35.9 125.3,34.5 124.8,33.1 124.3,31.7 123.8,30.3 123.3,28.9 122.9,27.5" fill="none" stroke="var(--pr)" stroke-width="2"/><polyline points="400.0,167.5 374.1,166.1 351.7,164.7 332.3,163.3 315.2,161.9 300.0,160.5 286.5,159.1 274.4,157.7 263.4,156.3 253.5,154.9 244.4,153.5 236.2,152.1 228.6,150.7 221.6,149.3 215.1,147.9 209.1,146.5 203.5,145.1 198.3,143.7 193.4,142.3 188.9,140.9 184.6,139.5 180.6,138.1 176.8,136.7 173.2,135.3 169.9,133.9 166.7,132.5 163.6,131.1 160.8,129.7 158.0,128.3 155.4,126.9 152.9,125.5 150.6,124.1 148.3,122.7 146.2,121.3 144.1,119.9 142.1,118.5 140.2,117.1 138.4,115.7 136.6,114.3 135.0,112.9 133.3,111.5 131.8,110.1 130.3,108.7 128.8,107.3 127.4,105.9 126.1,104.5 124.8,103.1 123.5,101.7 122.3,100.3 121.1,98.9 120.0,97.5 118.9,96.1 117.8,94.7 116.8,93.3 115.8,91.9 114.8,90.5 113.9,89.1 112.9,87.7 112.1,86.3 111.2,84.9 110.3,83.5 109.5,82.1 108.7,80.7 107.9,79.3 107.2,77.9 106.5,76.5 105.7,75.1 105.0,73.7 104.3,72.3 103.7,70.9 103.0,69.5 102.4,68.1 101.8,66.7 101.2,65.3 100.6,63.9 100.0,62.5 99.4,61.1 98.9,59.7 98.3,58.3 97.8,56.9 97.3,55.5 96.8,54.1 96.3,52.7 95.8,51.3 95.3,49.9 94.9,48.5 94.4,47.1 94.0,45.7 93.5,44.3 93.1,42.9 92.7,41.5 92.3,40.1 91.9,38.7 91.5,37.3 91.1,35.9 90.7,34.5 90.3,33.1 90.0,31.7 89.6,30.3 89.2,28.9 88.9,27.5" fill="none" stroke="var(--soft)" stroke-width="1.5" stroke-dasharray="5 4"/><polyline points="166.7,132.5 165.0,131.4 163.4,130.4 161.9,129.3 160.4,128.3 159.0,127.2 157.6,126.2 156.2,125.2 154.9,124.1 153.7,123.0 152.4,122.0 151.2,121.0 150.0,119.9 148.9,118.8 147.8,117.8 146.7,116.8 145.7,115.7 144.7,114.7 143.7,113.6 142.7,112.6 141.7,111.5 140.8,110.5 139.9,109.4 139.0,108.4 138.2,107.3 137.3,106.2 136.5,105.2 135.7,104.1 134.9,103.1 134.1,102.0 133.4,101.0 132.7,99.9 131.9,98.9 131.2,97.8 130.5,96.8 129.9,95.8 129.2,94.7 128.5,93.6 127.9,92.6 127.3,91.5 126.7,90.5 126.1,89.5 125.5,88.4 124.9,87.3 124.3,86.3 123.8,85.2 123.2,84.2 122.7,83.1 122.1,82.1 121.6,81.1 121.1,80.0 120.6,78.9 120.1,77.9 119.6,76.9 119.1,75.8 118.7,74.8 118.2,73.7 117.8,72.7 117.3,71.6 116.9,70.5 116.4,69.5 116.0,68.5 115.6,67.4 115.2,66.4 114.8,65.3 114.4,64.2 114.0,63.2 113.6,62.2 113.2,61.1 112.8,60.1 112.4,59.0 112.1,58.0 111.7,56.9 111.3,55.8 111.0,54.8 110.6,53.8 110.3,52.7 109.9,51.7 109.6,50.6 109.3,49.5 109.0,48.5 108.6,47.4 108.3,46.4 108.0,45.3 107.7,44.3 107.4,43.2 107.1,42.2 106.8,41.2 106.5,40.1 106.2,39.1 105.9,38.0 105.6,36.9 105.4,35.9 105.1,34.8 104.8,33.8 104.5,32.8 104.3,31.7 104.0,30.7 103.7,29.6 103.5,28.5 103.2,27.5" fill="none" stroke="var(--pb)" stroke-width="2.2"/><line x1="209.6861124415902" y1="132.5" x2="166.66666666666666" y2="132.5" stroke="var(--pb)" stroke-width="2.2" marker-end="url(#pf-comp-b)"/><text x="44" y="31.5" fill="var(--ink)" text-anchor="end" font-size="12">9</text><text x="44" y="136.5" fill="var(--ink)" text-anchor="end" font-size="12">3</text><text x="44" y="171.5" fill="var(--ink)" text-anchor="end" font-size="12">1</text><text x="176.0" y="74.75" fill="var(--pr)" text-anchor="start" font-size="12">đoạn nhiệt một tầng</text><text x="225.0" y="127.5" fill="var(--pb)" text-anchor="start" font-size="12">làm mát giữa tầng</text><text x="176.0" y="48.5" fill="var(--pg)" text-anchor="start" font-size="12">vùng xanh lá: công tiết kiệm được</text><text x="197.0" y="161.375" fill="var(--soft)" text-anchor="end" font-size="12">đẳng nhiệt</text></svg>`,
      r`<svg viewBox="0 0 460 205" class="pf" role="img" aria-hidden="true"><defs><marker id="pf-comp-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--pb)"/></marker><marker id="pf-comp-k" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="var(--ink)"/></marker></defs><polygon points="209.7,132.5 206.0,130.8 202.5,129.0 199.2,127.2 196.0,125.5 193.0,123.8 190.2,122.0 187.5,120.2 184.9,118.5 182.4,116.8 180.0,115.0 177.8,113.2 175.6,111.5 173.5,109.8 171.5,108.0 169.5,106.2 167.7,104.5 165.9,102.8 164.1,101.0 162.5,99.2 160.9,97.5 159.3,95.8 157.8,94.0 156.3,92.2 154.9,90.5 153.6,88.8 152.2,87.0 151.0,85.2 149.7,83.5 148.5,81.8 147.3,80.0 146.2,78.2 145.1,76.5 144.0,74.8 142.9,73.0 141.9,71.2 140.9,69.5 140.0,67.8 139.0,66.0 138.1,64.2 137.2,62.5 136.3,60.8 135.4,59.0 134.6,57.2 133.8,55.5 133.0,53.8 132.2,52.0 131.4,50.2 130.7,48.5 130.0,46.8 129.3,45.0 128.6,43.2 127.9,41.5 127.2,39.8 126.5,38.0 125.9,36.2 125.3,34.5 124.6,32.8 124.0,31.0 123.4,29.2 122.9,27.5 103.2,27.5 103.7,29.2 104.1,31.0 104.5,32.8 105.0,34.5 105.4,36.2 105.9,38.0 106.4,39.8 106.9,41.5 107.4,43.2 107.9,45.0 108.4,46.8 109.0,48.5 109.5,50.2 110.1,52.0 110.6,53.8 111.2,55.5 111.8,57.2 112.4,59.0 113.1,60.8 113.7,62.5 114.4,64.2 115.0,66.0 115.7,67.8 116.4,69.5 117.2,71.2 117.9,73.0 118.7,74.8 119.5,76.5 120.3,78.2 121.1,80.0 122.0,81.8 122.9,83.5 123.8,85.2 124.7,87.0 125.7,88.8 126.7,90.5 127.7,92.2 128.8,94.0 129.9,95.8 131.0,97.5 132.2,99.2 133.4,101.0 134.7,102.8 136.0,104.5 137.3,106.2 138.7,108.0 140.2,109.8 141.7,111.5 143.3,113.2 145.0,115.0 146.7,116.8 148.5,118.5 150.4,120.2 152.4,122.0 154.5,123.8 156.7,125.5 159.0,127.2 161.4,129.0 164.0,130.8 166.7,132.5" fill="var(--pg1)"/><line x1="50" y1="185" x2="440" y2="185" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-comp-k)"/><line x1="50" y1="185" x2="50" y2="14" stroke="var(--ink)" stroke-width="1.3" marker-end="url(#pf-comp-k)"/><text x="440" y="203" fill="var(--ink)" text-anchor="end" font-size="13">V</text><text x="58" y="22" fill="var(--ink)" text-anchor="start" font-size="13">p</text><polyline points="400.0,167.5 381.3,166.1 364.8,164.7 350.1,163.3 337.0,161.9 325.2,160.5 314.5,159.1 304.8,157.7 295.8,156.3 287.6,154.9 280.0,153.5 273.0,152.1 266.4,150.7 260.3,149.3 254.6,147.9 249.3,146.5 244.3,145.1 239.5,143.7 235.1,142.3 230.9,140.9 226.9,139.5 223.1,138.1 219.5,136.7 216.1,135.3 212.8,133.9 209.7,132.5 206.7,131.1 203.9,129.7 201.1,128.3 198.5,126.9 196.0,125.5 193.6,124.1 191.3,122.7 189.1,121.3 186.9,119.9 184.9,118.5 182.9,117.1 181.0,115.7 179.1,114.3 177.3,112.9 175.6,111.5 173.9,110.1 172.3,108.7 170.7,107.3 169.2,105.9 167.7,104.5 166.2,103.1 164.8,101.7 163.5,100.3 162.2,98.9 160.9,97.5 159.6,96.1 158.4,94.7 157.2,93.3 156.1,91.9 154.9,90.5 153.8,89.1 152.8,87.7 151.7,86.3 150.7,84.9 149.7,83.5 148.7,82.1 147.8,80.7 146.9,79.3 146.0,77.9 145.1,76.5 144.2,75.1 143.4,73.7 142.5,72.3 141.7,70.9 140.9,69.5 140.1,68.1 139.4,66.7 138.6,65.3 137.9,63.9 137.2,62.5 136.5,61.1 135.8,59.7 135.1,58.3 134.4,56.9 133.8,55.5 133.1,54.1 132.5,52.7 131.9,51.3 131.3,49.9 130.7,48.5 130.1,47.1 129.5,45.7 129.0,44.3 128.4,42.9 127.9,41.5 127.3,40.1 126.8,38.7 126.3,37.3 125.8,35.9 125.3,34.5 124.8,33.1 124.3,31.7 123.8,30.3 123.3,28.9 122.9,27.5" fill="none" stroke="var(--pr)" stroke-width="2"/><polyline points="400.0,167.5 374.1,166.1 351.7,164.7 332.3,163.3 315.2,161.9 300.0,160.5 286.5,159.1 274.4,157.7 263.4,156.3 253.5,154.9 244.4,153.5 236.2,152.1 228.6,150.7 221.6,149.3 215.1,147.9 209.1,146.5 203.5,145.1 198.3,143.7 193.4,142.3 188.9,140.9 184.6,139.5 180.6,138.1 176.8,136.7 173.2,135.3 169.9,133.9 166.7,132.5 163.6,131.1 160.8,129.7 158.0,128.3 155.4,126.9 152.9,125.5 150.6,124.1 148.3,122.7 146.2,121.3 144.1,119.9 142.1,118.5 140.2,117.1 138.4,115.7 136.6,114.3 135.0,112.9 133.3,111.5 131.8,110.1 130.3,108.7 128.8,107.3 127.4,105.9 126.1,104.5 124.8,103.1 123.5,101.7 122.3,100.3 121.1,98.9 120.0,97.5 118.9,96.1 117.8,94.7 116.8,93.3 115.8,91.9 114.8,90.5 113.9,89.1 112.9,87.7 112.1,86.3 111.2,84.9 110.3,83.5 109.5,82.1 108.7,80.7 107.9,79.3 107.2,77.9 106.5,76.5 105.7,75.1 105.0,73.7 104.3,72.3 103.7,70.9 103.0,69.5 102.4,68.1 101.8,66.7 101.2,65.3 100.6,63.9 100.0,62.5 99.4,61.1 98.9,59.7 98.3,58.3 97.8,56.9 97.3,55.5 96.8,54.1 96.3,52.7 95.8,51.3 95.3,49.9 94.9,48.5 94.4,47.1 94.0,45.7 93.5,44.3 93.1,42.9 92.7,41.5 92.3,40.1 91.9,38.7 91.5,37.3 91.1,35.9 90.7,34.5 90.3,33.1 90.0,31.7 89.6,30.3 89.2,28.9 88.9,27.5" fill="none" stroke="var(--soft)" stroke-width="1.5" stroke-dasharray="5 4"/><polyline points="166.7,132.5 165.0,131.4 163.4,130.4 161.9,129.3 160.4,128.3 159.0,127.2 157.6,126.2 156.2,125.2 154.9,124.1 153.7,123.0 152.4,122.0 151.2,121.0 150.0,119.9 148.9,118.8 147.8,117.8 146.7,116.8 145.7,115.7 144.7,114.7 143.7,113.6 142.7,112.6 141.7,111.5 140.8,110.5 139.9,109.4 139.0,108.4 138.2,107.3 137.3,106.2 136.5,105.2 135.7,104.1 134.9,103.1 134.1,102.0 133.4,101.0 132.7,99.9 131.9,98.9 131.2,97.8 130.5,96.8 129.9,95.8 129.2,94.7 128.5,93.6 127.9,92.6 127.3,91.5 126.7,90.5 126.1,89.5 125.5,88.4 124.9,87.3 124.3,86.3 123.8,85.2 123.2,84.2 122.7,83.1 122.1,82.1 121.6,81.1 121.1,80.0 120.6,78.9 120.1,77.9 119.6,76.9 119.1,75.8 118.7,74.8 118.2,73.7 117.8,72.7 117.3,71.6 116.9,70.5 116.4,69.5 116.0,68.5 115.6,67.4 115.2,66.4 114.8,65.3 114.4,64.2 114.0,63.2 113.6,62.2 113.2,61.1 112.8,60.1 112.4,59.0 112.1,58.0 111.7,56.9 111.3,55.8 111.0,54.8 110.6,53.8 110.3,52.7 109.9,51.7 109.6,50.6 109.3,49.5 109.0,48.5 108.6,47.4 108.3,46.4 108.0,45.3 107.7,44.3 107.4,43.2 107.1,42.2 106.8,41.2 106.5,40.1 106.2,39.1 105.9,38.0 105.6,36.9 105.4,35.9 105.1,34.8 104.8,33.8 104.5,32.8 104.3,31.7 104.0,30.7 103.7,29.6 103.5,28.5 103.2,27.5" fill="none" stroke="var(--pb)" stroke-width="2.2"/><line x1="209.6861124415902" y1="132.5" x2="166.66666666666666" y2="132.5" stroke="var(--pb)" stroke-width="2.2" marker-end="url(#pf-comp-b)"/><text x="44" y="31.5" fill="var(--ink)" text-anchor="end" font-size="12">9</text><text x="44" y="136.5" fill="var(--ink)" text-anchor="end" font-size="12">3</text><text x="44" y="171.5" fill="var(--ink)" text-anchor="end" font-size="12">1</text><text x="176.0" y="74.75" fill="var(--pr)" text-anchor="start" font-size="12">one-stage adiabatic</text><text x="225.0" y="127.5" fill="var(--pb)" text-anchor="start" font-size="12">intercooling</text><text x="176.0" y="48.5" fill="var(--pg)" text-anchor="start" font-size="12">green area: work saved</text><text x="197.0" y="161.375" fill="var(--soft)" text-anchor="end" font-size="12">isothermal</text></svg>`,
      r`Nén 1 → 9 bar: hai tầng có làm mát so với một tầng (p tính bằng bar)`,
      r`Compression 1 → 9 bar: two stages with intercooling against one stage (p in bar)`],
  });
}
