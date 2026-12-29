/* Động lực học phân tích (BDDLH): 11 bài học và công thức phải nhớ, giao diện ở js/lesson.js. Soạn theo các chương của sách Hibbeler có bài thầy giao.
   r là chỗ xem lại trong sách [[mã tệp, từ trang, đến trang]], tính theo trang PDF: Statics là trang in cộng 22, Dynamics là trang in cộng 25.
   Hình nằm trong bd-dlh-hinh.js. Viết số bằng dấu chấm, hàm r tự đổi thành dấu phẩy. */
{
  const r = STUDY.dam.r;
  STUDY.lessons('BDDLH', {
    dv: { hook: 'Sai đơn vị là sai cả bài dù phương trình đúng. Sách này trộn hệ SI với hệ Anh, nên phải quen cả hai.', p: [
      { h: 'Khối lượng khác trọng lượng', r: [['st', 29, 31]], m: r`$$W=mg$$

- **Hệ SI:** đề thường cho khối lượng (kg). Nhân với 9.81 m/s² ra trọng lượng (N).
- **Hệ Anh:** đề thường cho trọng lượng (lb). Chia cho 32.2 ft/s² ra khối lượng (slug).

Lên Mặt Trăng thì $g$ đổi nên trọng lượng đổi, khối lượng giữ nguyên.` },
      { h: 'Đổi đơn vị bằng phân số', r: [['st', 31, 34]], m: r`Nhân với phân số có giá trị bằng 1, đặt sao cho đơn vị cũ triệt tiêu.

| Đổi | Bằng |
|---|---|
| 1 ft | 0.3048 m |
| 1 lb | 4.448 N |
| 1 slug | 14.59 kg |
| 1 kip | 1000 lb |
| 1 hp | 550 ft·lb/s = 746 W |

Kết quả thường viết với 3 chữ số có nghĩa.` },
    ] },

    cb: { hook: 'Một điểm đứng yên thì mọi lực tác dụng lên nó triệt tiêu nhau. Vẽ đủ lực là làm được, vẽ thiếu một lực là sai.', p: [
      { h: 'Đọc đề tiếng Anh', m: r`| Trong đề | Nghĩa |
|---|---|
| free-body diagram (FBD) | sơ đồ lực của vật đã tách riêng |
| cord, cable, chain | dây, cáp, xích: chỉ kéo |
| pulley | ròng rọc |
| spring, stiffness | lò xo, độ cứng |
| unstretched length | chiều dài tự nhiên, khi chưa dãn |
| stretch | độ dãn |
| crate, block, cylinder | thùng, khối, trụ |
| tension / compression | lực kéo / lực nén |
| smooth | nhẵn, không có ma sát |
| at constant velocity | vận tốc không đổi, tổng lực bằng 0 |` },
      { h: 'Vẽ sơ đồ lực trong bốn bước', f: 'dlFBD', r: [['st', 110, 112]], m: r`1. **Tách vật**: vẽ riêng vật hoặc điểm đang xét, bỏ hết dây, tường, mặt đất.
2. **Vẽ lực đã biết**: trọng lượng $mg$ luôn hướng thẳng xuống, cộng các lực đề cho.
3. **Thay mỗi chỗ chạm bằng một lực**: dây thì kéo ra xa vật, mặt nhẵn thì đẩy vuông góc với mặt.
4. **Ghi tên, góc và trục x, y.** Lực chưa biết thì đặt tên, chiều cứ đoán.

Kết quả ra số âm nghĩa là chiều thật ngược với chiều đã vẽ.` },
      { h: 'Dây, ròng rọc và lò xo', r: [['st', 110, 111]], m: r`- **Dây liền vắt qua ròng rọc trơn**: hai nhánh có cùng lực căng. Hai sợi dây khác nhau thì lực căng khác nhau.
- **Lò xo**: lực tỉ lệ với độ dãn, không phải với chiều dài.

$$F=ks,\qquad s=l-l_0$$` },
      { h: 'Hai phương trình cân bằng', r: [['st', 113, 116]], m: r`$$\sum F_x=0,\qquad\sum F_y=0$$

Mỗi điểm cho 2 phương trình nên tìm được 2 ẩn. Đề cho dốc 3-4-5 thì dùng thẳng $\tfrac35$, $\tfrac45$, khỏi bấm góc.

**Đề hỏi tải lớn nhất:** viết lực trong từng dây theo tải, dây nào có hệ số lớn nhất thì đứt trước. Cho dây đó bằng giới hạn.` },
      { h: 'Ví dụ tự soạn', m: r`Vật 10 kg treo ở vòng A bằng hai dây: dây 1 nằm ngang, dây 2 nghiêng 60° so với phương ngang.

$W=10\cdot9.81=98.1$ N. Sơ đồ lực của A có ba lực: $W$ xuống, $T_1$ ngang, $T_2$ nghiêng 60°.

$$\sum F_y=0:\quad T_2\sin60^\circ=98.1\Rightarrow T_2=113\text{ N}$$

$$\sum F_x=0:\quad T_1=T_2\cos60^\circ=56.6\text{ N}$$` },
    ] },

    vr: { hook: 'Vật rắn có thể quay, nên ngoài tổng lực còn phải cho tổng mômen bằng 0. Chọn đúng chỗ lấy mômen thì bài ngắn đi một nửa.', p: [
      { h: 'Chỗ tựa nào cho lực gì', f: 'dlGoi', r: [['st', 229, 233]], m: r`Chỗ tựa **cản** chuyển động nào thì sinh ra lực theo hướng đó. Cản quay thì sinh ra mômen.

| Trong không gian | Có |
|---|---|
| Khớp cầu (ball-and-socket) | 3 lực, không có mômen |
| Ổ đỡ trơn (journal bearing) | 2 lực vuông góc với trục |
| Ổ chặn (thrust bearing) | 3 lực, thêm một lực dọc trục |
| Lỗ vuông trượt dọc trục x | 2 lực và 3 mômen |

Đề ghi "bearings are in proper alignment" thì ổ đỡ không có mômen.` },
      { h: 'Bài phẳng: ba phương trình', r: [['st', 242, 248]], m: r`$$\sum F_x=0,\qquad\sum F_y=0,\qquad\sum M_A=0$$

**Lấy mômen quanh điểm có nhiều ẩn đi qua nhất.** Các ẩn đó biến mất, thường còn đúng một ẩn.

Mômen bằng lực nhân **khoảng cách vuông góc** từ điểm đó tới đường của lực. Lực nghiêng thì tách thành hai phần rồi tính từng phần.` },
      { h: 'Tải phân bố hình tam giác', m: r`Áp lực nước và đất tăng dần theo chiều sâu nên có hình tam giác. Thay bằng một lực:

$$F_R=\tfrac12w_0h$$

đặt cách **đáy** một phần ba chiều cao: $\bar y=\dfrac h3$.` },
      { h: 'Thanh chỉ chịu lực ở hai đầu', r: [['st', 252, 254]], m: r`Thanh không có lực ở giữa và bỏ qua trọng lượng gọi là **two-force member**. Lực ở hai đầu phải nằm dọc theo thanh, bằng nhau và ngược chiều. Nhờ vậy chốt A chỉ còn một ẩn thay vì hai.` },
      { h: 'Bài không gian: sáu phương trình', r: [['st', 272, 281]], m: r`1. Ghi tọa độ mọi điểm.
2. Viết lực dây dưới dạng vectơ: lấy tọa độ điểm cuối trừ điểm đầu, chia cho chiều dài, nhân với độ lớn.

$$\vec F=F\,\frac{\vec r}{|\vec r|}$$

3. Lấy mômen quanh khớp cầu trước, để ba lực ở đó biến mất.
4. Chiếu lên ba trục để tìm nốt phản lực.

Mômen của lực $\vec F$ đặt ở $\vec r=(x,y,z)$:

$$M_x=yF_z-zF_y,\quad M_y=zF_x-xF_z,\quad M_z=xF_y-yF_x$$` },
    ] },

    dh: { hook: 'Bốn đại lượng s, v, a, t nối với nhau bằng đạo hàm và tích phân. Đề cho gia tốc theo cái gì thì chọn công thức theo cái đó.', p: [
      { h: 'Đọc đề tiếng Anh', m: r`| Trong đề | Nghĩa |
|---|---|
| particle | chất điểm |
| position, displacement | vị trí, độ dời |
| velocity / speed | vận tốc (có chiều) / tốc độ |
| starts from rest | bắt đầu từ nghỉ, $v_0=0$ |
| decelerate | giảm tốc |
| total distance traveled | tổng quãng đường |
| instant | thời điểm |` },
      { h: 'Chọn công thức', r: [['dy', 30, 36]], m: r`| Đề cho | Dùng |
|---|---|
| $a$ theo $t$ | $dv=a\,dt$ rồi $ds=v\,dt$ |
| $a$ theo $s$ | $a\,ds=v\,dv$ |
| $a$ theo $v$ | $dt=\dfrac{dv}{a}$ hoặc $ds=\dfrac{v\,dv}{a}$ |
| $a$ không đổi | ba công thức ở mục dưới |

Đừng dùng công thức gia tốc không đổi khi $a$ có chứa $t$, $s$ hay $v$.` },
      { h: 'Gia tốc không đổi', r: [['dy', 33, 33]], m: r`$$v=v_0+at$$

$$s=s_0+v_0t+\tfrac12at^2$$

$$v^2=v_0^2+2a(s-s_0)$$` },
      { h: 'Quãng đường khác độ dời', m: r`Độ dời chỉ cần điểm đầu và điểm cuối. Quãng đường thì phải tìm lúc vật **đổi chiều** ($v=0$), tính vị trí ở từng mốc rồi cộng các đoạn.` },
      { h: 'Đồ thị', r: [['dy', 45, 52]], m: r`- Độ dốc của đồ thị s–t là $v$, độ dốc của đồ thị v–t là $a$.
- Diện tích dưới đồ thị a–t là độ đổi vận tốc, diện tích dưới đồ thị v–t là độ dời.

Đồ thị có nhiều đoạn thì làm từng đoạn. Giá trị cuối đoạn trước là giá trị đầu đoạn sau.` },
    ] },

    cg: { hook: 'Đường cong thì tách thành các hướng rồi làm như chuyển động thẳng. Có ba cách tách, đề gợi ý cách nào thì dùng cách đó.', p: [
      { h: 'Chọn hệ trục', m: r`| Đề có | Dùng |
|---|---|
| ném, bắn, phun nước; $x$, $y$ theo $t$ | trục x, y |
| bán kính cong, xe chạy trên đường cong | tiếp tuyến t, pháp tuyến n |
| $r$ và $\theta$, vật quay quanh một điểm | tọa độ cực r, $\theta$ |` },
      { h: 'Trục x, y và bài ném xiên', r: [['dy', 61, 70]], m: r`Mỗi trục là một chuyển động thẳng riêng, dùng chung thời gian $t$.

$$x=x_0+(v_0\cos\theta)t$$

$$y=y_0+(v_0\sin\theta)t-\tfrac12gt^2$$

**Chạm mặt đất cong** $y=f(x)$: thay $x$, $y$ theo $t$ vào phương trình mặt đất, giải ra $t$. Nhớ giữ đúng dấu của $f(x)$.` },
      { h: 'Tiếp tuyến và pháp tuyến', f: 'dlNt', r: [['dy', 81, 88]], m: r`$$a_t=\dot v,\qquad a_n=\frac{v^2}{\rho},\qquad a=\sqrt{a_t^2+a_n^2}$$

Chạy đều trên đường cong vẫn có gia tốc $a_n$, vì hướng vận tốc đang đổi.

Theo hướng t mọi công thức chuyển động thẳng đều dùng được: $a_t\,ds=v\,dv$, $v=\int a_t\,dt$.

Biết $\vec v$ và $\vec a$ theo x, y thì $a_t=\dfrac{\vec a\cdot\vec v}{v}$.` },
      { h: 'Tọa độ cực', f: 'dlRtheta', r: [['dy', 96, 103]], m: r`$$v_r=\dot r,\qquad v_\theta=r\dot\theta$$

$$a_r=\ddot r-r\dot\theta^2,\qquad a_\theta=r\ddot\theta+2\dot r\dot\theta$$

Tính $r,\dot r,\ddot r,\dot\theta,\ddot\theta$ trước, rồi thay vào một lượt. Dấu chấm trên đầu là đạo hàm theo thời gian.` },
    ] },

    rr: { hook: 'Dây không dãn, nên tổng chiều dài không đổi. Đạo hàm câu đó là ra vận tốc và gia tốc.', p: [
      { h: 'Các bước làm bài ròng rọc', r: [['dy', 110, 115]], m: r`1. Chọn **mốc cố định** (trần, sàn), đo vị trí $s$ của từng vật từ mốc, theo chiều dọc dây.
2. Viết chiều dài dây: đếm số nhánh thay đổi. Đoạn vòng qua ròng rọc không đổi nên bỏ qua.
3. Đạo hàm một lần ra liên hệ vận tốc, hai lần ra liên hệ gia tốc.

Ví dụ ròng rọc động có hai nhánh đỡ: $2s_A+s_D=l$ thì $2v_A+v_D=0$ và $2a_A+a_D=0$.

$s$ đo xuống nên kết quả âm nghĩa là đi lên.` },
      { h: 'Dây nằm nghiêng', m: r`Đoạn dây nghiêng có chiều dài $\sqrt{s^2+d^2}$, với $d$ là khoảng cách ngang không đổi.

$$\frac{d}{dt}\sqrt{s^2+d^2}=\frac{s\,v}{\sqrt{s^2+d^2}}$$

Đạo hàm lần hai thì cả $s$ và $v$ đều đổi theo $t$, đừng bỏ sót số hạng.` },
      { h: 'Vận tốc tương đối', r: [['dy', 116, 121]], m: r`$$\vec v_{A/B}=\vec v_A-\vec v_B$$

Đọc là vận tốc của A **so với** B. Hai vật cùng đi trên một đường thẳng thì chỉ cần trừ, nhớ dấu.` },
    ] },

    lg: { hook: 'Vẽ sơ đồ lực như phần tĩnh học, chỉ khác là vế phải bằng ma chứ không bằng 0.', p: [
      { h: 'Hai hình phải vẽ', f: 'dl13_6D', r: [['dy', 138, 145]], m: r`- **Free-body diagram**: mọi lực thật đang tác dụng lên vật.
- **Kinetic diagram**: chỉ có vectơ $m\vec a$.

Hai hình bằng nhau, đó chính là $\sum\vec F=m\vec a$. Đừng vẽ $ma$ chung vào sơ đồ lực, vì $ma$ không phải là lực.` },
      { h: 'Các bước làm', r: [['dy', 143, 147]], m: r`1. Vẽ sơ đồ lực, chọn trục x theo hướng chuyển động.
2. Phương vuông góc không có gia tốc: tìm $N$, rồi $F_f=\mu_kN$ **ngược chiều chuyển động**.
3. Phương chuyển động: $\sum F_x=ma_x$ ra $a$.
4. Quay lại công thức chuyển động thẳng để tìm $v$, $s$, $t$.

Hệ Anh thì $m=\dfrac{W}{32.2}$. Kéo nghiêng lên thì $N$ nhỏ hơn trọng lượng.` },
      { h: 'Hai vật nối với nhau', m: r`Vẽ sơ đồ lực **riêng cho từng vật**. Lực giữa hai vật thì bằng nhau, ngược chiều: A đè lên B bao nhiêu thì B đỡ A bấy nhiêu.

Viết $\sum F=ma$ cho từng vật rồi cộng lại để mất lực căng dây.` },
      { h: 'Chạy trên đường tròn', f: 'dl13_53D', r: [['dy', 163, 169]], m: r`Theo hướng vào tâm:

$$\sum F_n=m\frac{v^2}{\rho}$$

Không có lực nào tên là "lực hướng tâm". Lực hướng vào tâm là lực căng dây, phản lực hoặc ma sát có sẵn trên sơ đồ.` },
    ] },

    cn: { hook: 'Đề nối lực, quãng đường và vận tốc mà không nhắc tới thời gian thì dùng công và năng lượng, khỏi tính gia tốc.', p: [
      { h: 'Công của các lực', r: [['dy', 204, 208]], m: r`| Lực | Công |
|---|---|
| không đổi, lệch góc $\theta$ so với đường đi | $U=F\cos\theta\,s$ |
| thay đổi theo $s$ | $U=\int F\,ds$ |
| trọng lượng, đi lên $h$ | $U=-Wh$ |
| ma sát | $U=-F_fs$ |
| vuông góc với đường đi, như $N$ | $U=0$ |` },
      { h: 'Nguyên lý công và năng lượng', r: [['dy', 209, 214]], m: r`$$T_1+\sum U_{1-2}=T_2,\qquad T=\tfrac12mv^2$$

Vẫn phải vẽ sơ đồ lực, để tìm $N$ và biết lực nào sinh công. Chữ $T$ ở đây là động năng, không phải lực căng.` },
      { h: 'Công suất', r: [['dy', 229, 232]], m: r`$$P=\frac{U}{t}=Fv\cos\theta$$

Nâng vật lên thì chỉ tính phần vận tốc thẳng đứng. Có hiệu suất $\varepsilon$ thì công suất đưa vào bằng công suất có ích chia cho $\varepsilon$.` },
    ] },

    xl: { hook: 'Đề nối lực, thời gian và vận tốc, hoặc có va chạm, thì dùng xung lượng và động lượng.', p: [
      { h: 'Xung lượng và động lượng', r: [['dy', 262, 269]], m: r`$$mv_1+\sum\int_{t_1}^{t_2}F\,dt=mv_2$$

Viết riêng cho từng phương, nhớ dấu theo chiều dương đã chọn. Lực không đổi thì xung lượng bằng $F\,\Delta t$.` },
      { h: 'Vật chưa chuyển động ngay', f: 'dl15_15D', m: r`Lực kéo tăng dần thì vật nằm yên cho tới khi lực đủ lớn. **Tìm thời điểm đó trước**, rồi mới tích phân từ thời điểm đó.

Nhớ đếm số nhánh cáp nối vào vật: mỗi nhánh kéo bằng đúng lực căng.` },
      { h: 'Bảo toàn động lượng', f: 'dl15_35D', r: [['dy', 279, 284]], m: r`Theo phương không có lực ngoài đáng kể:

$$m_Av_{A1}+m_Bv_{B1}=m_Av_{A2}+m_Bv_{B2}$$

Hai vật dính vào nhau thì sau va chạm có cùng một vận tốc $v$. Lực va chạm giữa hai vật là nội lực nên không đưa vào.` },
    ] },

    vp: { hook: 'Vật quay quanh một trục thì công thức giống hệt chuyển động thẳng, chỉ đổi chữ. Vật vừa đi vừa quay thì dùng tâm quay tức thời.', p: [
      { h: 'Quay quanh trục cố định', r: [['dy', 347, 354]], m: r`| Chuyển động thẳng | Chuyển động quay |
|---|---|
| $s$ | $\theta$ (rad) |
| $v$ | $\omega$ (rad/s) |
| $a$ | $\alpha$ (rad/s²) |
| $a\,ds=v\,dv$ | $\alpha\,d\theta=\omega\,d\omega$ |

Điểm cách trục đoạn $r$:

$$v=\omega r,\qquad a_t=\alpha r,\qquad a_n=\omega^2r$$

Một vòng bằng $2\pi$ rad.` },
      { h: 'Puli và bánh răng', m: r`Dây không trượt, hoặc răng ăn khớp, thì hai mép có **cùng vận tốc**:

$$\omega_Ar_A=\omega_Br_B,\qquad\alpha_Ar_A=\alpha_Br_B$$

Hai bánh răng ăn khớp ngoài thì quay ngược chiều nhau. Puli nối bằng dây thì quay cùng chiều. Hai phần gắn liền nhau thì có cùng $\omega$.` },
      { h: 'Viết theo góc rồi đạo hàm', r: [['dy', 363, 367]], m: r`Dùng cho cơ cấu có thanh và con trượt (tay quay con trượt):

1. Viết vị trí con trượt theo góc $\theta$.
2. Tìm liên hệ giữa các góc từ hình.
3. Đạo hàm theo $t$, nhớ $\dfrac{d}{dt}\sin\theta=\cos\theta\,\dot\theta$.
4. Đạo hàm xong mới thay số, không thay sớm.` },
      { h: 'Vận tốc tương đối của hai điểm', r: [['dy', 371, 378]], m: r`Hai điểm A, B trên **cùng một vật rắn**:

$$\vec v_B=\vec v_A+\vec\omega\times\vec r_{B/A}$$

Phần sau có độ lớn $\omega r_{B/A}$ và vuông góc với đoạn AB.` },
      { h: 'Tâm quay tức thời', f: 'dlIc', r: [['dy', 385, 391]], m: r`Ở mỗi thời điểm có một điểm **IC** của vật đứng yên, cả vật như đang quay quanh nó.

- Biết hướng hai vận tốc: kẻ vuông góc, chỗ cắt nhau là IC.
- Bánh lăn không trượt: IC là chỗ chạm với mặt đứng yên.
- Hai vận tốc song song, ngược chiều: IC nằm giữa hai điểm, chia theo tỉ lệ vận tốc.

$$v=\omega\,r_{IC}$$

IC chỉ dùng để tính vận tốc, **không dùng để tính gia tốc**.` },
    ] },

    qt: { hook: 'Mômen quán tính cho biết vật khó quay tới mức nào. Khối lượng càng nằm xa trục thì càng khó quay.', p: [
      { h: 'Cắt thành đĩa mỏng', f: 'dlDia', r: [['dy', 434, 437]], m: r`Vật tròn xoay quanh trục x thì cắt thành đĩa bán kính $y$, dày $dx$:

$$dm=\rho\pi y^2dx,\qquad dI_x=\tfrac12y^2dm=\tfrac12\rho\pi y^4dx$$

1. Tích phân ra $m$.
2. Tích phân ra $I_x$.
3. Lấy $I_x$ chia cho $m$ để mất $\rho$, rồi viết $I_x$ theo $m$.` },
      { h: 'Bán kính quán tính và dời trục', r: [['dy', 438, 441]], m: r`$$k=\sqrt{\frac Im},\qquad I=I_G+md^2$$

Công thức sau dùng khi trục quay song song với trục qua trọng tâm G và cách nó đoạn $d$.` },
      { h: 'Các hình hay gặp', m: r`| Hình | Mômen quán tính |
|---|---|
| Đĩa, trụ, quanh trục của nó | $\tfrac12mr^2$ |
| Vành mỏng, quanh trục của nó | $mr^2$ |
| Quả cầu, quanh đường kính | $\tfrac25mr^2$ |
| Thanh mảnh, quanh trọng tâm | $\tfrac1{12}ml^2$ |
| Thanh mảnh, quanh đầu thanh | $\tfrac13ml^2$ |` },
    ] },
  });

  /* [mã, tên, công thức, ghi chú, dùng khi nào, 1 là phải thuộc] */
  STUDY.formulas('BDDLH', {
    dv: [['dv1', 'Trọng lượng', r`W=mg`, r`$g=9.81$ m/s² hoặc $32.2$ ft/s²`, 'Mọi bài có trọng lượng.', 1]],
    cb: [
      ['cb1', 'Cân bằng của một điểm', r`\sum F_x=0,\quad\sum F_y=0`, 'Vẽ sơ đồ lực trước', 'Vòng, móc, ròng rọc đứng yên hoặc chạy đều.', 1],
      ['cb2', 'Lực lò xo', r`F=k(l-l_0)`, 'Dãn thì lò xo kéo vật về phía nó', 'Có lò xo.', 1],
      ['cb3', 'Hai lò xo nối tiếp', r`\frac1{k_T}=\frac1{k_1}+\frac1{k_2}`, 'Cùng lực, độ dãn cộng lại', 'Thay hai lò xo bằng một.', 0],
    ],
    vr: [
      ['vr1', 'Cân bằng vật rắn phẳng', r`\sum F_x=0,\quad\sum F_y=0,\quad\sum M_A=0`, 'Lấy mômen quanh điểm nhiều ẩn đi qua', 'Cần trục, tường, con lăn.', 1],
      ['vr2', 'Tải tam giác', r`F_R=\tfrac12w_0h,\quad\bar y=\frac h3`, 'Đo từ đáy, chỗ tải lớn nhất', 'Áp lực nước, đất.', 1],
      ['vr3', 'Lực dây trong không gian', r`\vec F=F\,\frac{\vec r}{|\vec r|}`, 'Điểm cuối trừ điểm đầu', 'Dây cáp trong bài 3D.', 1],
      ['vr4', 'Mômen theo ba trục', r`M_x=yF_z-zF_y,\ M_y=zF_x-xF_z,\ M_z=xF_y-yF_x`, 'Tọa độ đo từ điểm lấy mômen', 'Bài 3D.', 1],
    ],
    dh: [
      ['dh1', 'Định nghĩa', r`v=\frac{ds}{dt},\quad a=\frac{dv}{dt}`, 'Đề cho theo t', 'Đạo hàm hoặc tích phân theo thời gian.', 1],
      ['dh2', 'Không có thời gian', r`a\,ds=v\,dv`, 'Đề cho a theo s', 'Nối vận tốc với vị trí.', 1],
      ['dh3', 'Gia tốc không đổi, theo t', r`v=v_0+at,\quad s=s_0+v_0t+\tfrac12at^2`, 'Chỉ khi a là hằng số', 'Phanh xe, tên lửa.', 1],
      ['dh4', 'Gia tốc không đổi, theo s', r`v^2=v_0^2+2a(s-s_0)`, 'Chỉ khi a là hằng số', 'Không cho thời gian.', 1],
    ],
    cg: [
      ['cg1', 'Ném xiên', r`x=x_0+(v_0\cos\theta)t,\quad y=y_0+(v_0\sin\theta)t-\tfrac12gt^2`, 'Trục y hướng lên', 'Đá bóng, phun nước.', 1],
      ['cg2', 'Tiếp tuyến, pháp tuyến', r`a_t=\dot v,\quad a_n=\frac{v^2}{\rho}`, r`$a=\sqrt{a_t^2+a_n^2}$`, 'Biết bán kính cong.', 1],
      ['cg3', 'Vận tốc cực', r`v_r=\dot r,\quad v_\theta=r\dot\theta`, 'Góc tính bằng radian', r`Đề cho $r$ và $\theta$.`, 1],
      ['cg4', 'Gia tốc cực', r`a_r=\ddot r-r\dot\theta^2,\quad a_\theta=r\ddot\theta+2\dot r\dot\theta`, 'Hay quên số hạng có số 2', r`Đề cho $r$ và $\theta$.`, 1],
    ],
    rr: [
      ['rr1', 'Ròng rọc động hai nhánh', r`2s_A+s_D=l\ \Rightarrow\ 2v_A+v_D=0`, 'Đếm số nhánh dây', 'Hệ ròng rọc.', 1],
      ['rr2', 'Vận tốc tương đối', r`\vec v_{A/B}=\vec v_A-\vec v_B`, 'Của A so với B', 'Đề có chữ "with respect to".', 1],
    ],
    lg: [
      ['lg1', 'Định luật II Newton', r`\sum F_x=ma_x`, r`Hệ Anh: $m=W/32.2$`, 'Có lực và gia tốc.', 1],
      ['lg2', 'Ma sát trượt', r`F_f=\mu_kN`, 'Ngược chiều chuyển động', 'Vật trượt trên mặt nhám.', 1],
      ['lg3', 'Hướng vào tâm', r`\sum F_n=m\frac{v^2}{\rho}`, 'Chiều dương hướng vào tâm', 'Vật chạy trên đường tròn.', 1],
    ],
    cn: [
      ['cn1', 'Công và năng lượng', r`\tfrac12mv_1^2+\sum U_{1-2}=\tfrac12mv_2^2`, 'Ma sát có công âm', 'Lực, quãng đường, vận tốc.', 1],
      ['cn2', 'Công của lực thay đổi', r`U=\int_{s_1}^{s_2}F\cos\theta\,ds`, r`Lực không đổi: $U=F\cos\theta\,s$`, 'F cho theo s.', 1],
      ['cn3', 'Công suất', r`P=\frac Ut=Fv\cos\theta`, '1 hp = 550 ft·lb/s', 'Động cơ, thang cuốn.', 1],
    ],
    xl: [
      ['xl1', 'Xung lượng, động lượng', r`mv_1+\sum\int_{t_1}^{t_2}F\,dt=mv_2`, 'Viết riêng từng phương', 'Lực, thời gian, vận tốc.', 1],
      ['xl2', 'Va chạm rồi dính nhau', r`m_Av_A+m_Bv_B=(m_A+m_B)v`, 'Không có lực ngoài theo phương đó', 'Hai xe đâm nhau.', 1],
    ],
    vp: [
      ['vp1', 'Chuyển động quay', r`\omega=\frac{d\theta}{dt},\quad\alpha=\frac{d\omega}{dt},\quad\alpha\,d\theta=\omega\,d\omega`, 'Góc tính bằng radian', 'Puli, bánh răng.', 1],
      ['vp2', 'Gia tốc góc không đổi', r`\omega^2=\omega_0^2+2\alpha(\theta-\theta_0)`, 'Chỉ khi α là hằng số', 'Biết số vòng quay.', 1],
      ['vp3', 'Điểm trên vật quay', r`v=\omega r,\quad a_t=\alpha r,\quad a_n=\omega^2r`, r`$a=\sqrt{a_t^2+a_n^2}$`, 'Tìm gia tốc của một điểm.', 1],
      ['vp4', 'Hai bánh ăn khớp', r`\omega_Ar_A=\omega_Br_B`, 'Hai mép có cùng vận tốc', 'Bánh răng, puli nối dây.', 1],
      ['vp5', 'Vận tốc hai điểm trên vật', r`\vec v_B=\vec v_A+\vec\omega\times\vec r_{B/A}`, 'Cùng một vật rắn', 'Vật vừa đi vừa quay.', 1],
      ['vp6', 'Tâm quay tức thời', r`v=\omega\,r_{IC}`, 'Không dùng cho gia tốc', 'Đĩa lăn, bánh răng hành tinh.', 1],
    ],
    qt: [
      ['qt1', 'Vật tròn xoay', r`dm=\rho\pi y^2dx,\quad dI_x=\tfrac12y^2dm`, 'Quay quanh trục x', 'Tính I bằng tích phân.', 1],
      ['qt2', 'Bán kính quán tính', r`k=\sqrt{\frac Im}`, r`Suy ra $I=mk^2$`, 'Đề hỏi radius of gyration.', 1],
      ['qt3', 'Dời trục song song', r`I=I_G+md^2`, 'G là trọng tâm', 'Trục quay không qua trọng tâm.', 0],
    ],
  });
}
