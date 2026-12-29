/* TE2050E, Midterm Take-Home Exam, trang 1–3. Hình vẽ lại theo đề.
   Lời giải tự soạn theo slide chương 1–6. Đề không ghi năm, điểm hay thời gian. */
{
  const { svg, ln, ar } = STUDY.ve;
  const { f, bm, tx, dimH, dimV, beam, poly, PT, r } = STUDY.dam;
  const pin = (x, y) => `<circle cx="${x}" cy="${y}" r="5" class="w met"/>`;
  const bar = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="w met"/>`;

  f('cvG1', 'Khung treo ở E. Góc 30° đo từ phương đứng.', () => svg(304,
    bar(260, 46, 12, 216) + bar(266, 40, 144, 12) +
    ln('M141 262L266 46M266 118L338 46', 'b', 'stroke-width="4"') +
    ln('M266 262l-12 18h24ZM121 268H286', 'w') + pin(141, 262) + pin(266, 262) +
    pin(266, 118) + pin(266, 46) + pin(338, 46) + pin(410, 46) +
    ln('M244 84A44 44 0 0 0 266 90', 'e') + tx(230, 77, '30°', 'e bo') +
    tx(123, 255, 'F') + tx(287, 267, 'A') + tx(285, 128, 'B') + tx(248, 41, 'C') +
    tx(348, 69, 'D') + tx(429, 50, 'E') + ar(410, 53, 410, 136, 'e', 3) + tx(410, 157, '150 kg', 'e bo') +
    dimH(266, 338, 17, '0,6 m') + dimH(338, 410, 17, '0,6 m') +
    dimV(98, 46, 118, '0,6 m', 'end') + dimV(98, 118, 262, '1,2 m', 'end') +
    ln('M102 46H230M102 118H209', 'dm', 'stroke-dasharray="4 5"')));
  f('cvG2', 'Khe ở C được vẽ rộng hơn để dễ nhìn. Kích thước tính bằng mm.', () => svg(270,
    bar(155, 30, 330, 30) + bar(155, 210, 330, 30) + bar(295, 72, 50, 138) +
    [190, 450].map(x => bar(x - 12.5, 18, 25, 234) + bar(x - 20, 16, 40, 14) + bar(x - 20, 240, 40, 14) + tx(x, 147, 'Ø25', 'bo')).join('') +
    tx(320, 147, 'Ø50', 'bo') + tx(158, 80, 'A') + tx(158, 204, 'B') + tx(282, 86, 'C') + tx(282, 204, 'D') +
    tx(482, 80, 'E') + tx(482, 204, 'F') + ar(389, 86, 344, 66, 'e') + tx(399, 92, '0,1', 'e bo') +
    dimV(122, 30, 240, '400', 'end') + dimV(528, 72, 210, '300', 'start')));
  f('cvG3', 'B cấp công suất. A, C và D nhận công suất.', () => svg(190,
    bar(58, 84, 524, 14) + [80, 240, 400, 560].map((x, i) =>
      bar(x - 12, 58, 24, 66) + tx(x, 22, ['A','B','C','D'][i], 'bo') +
      tx(x, 46, ['−6','+15','−4','−5'][i] + ' kW', i === 1 ? 'pos bo' : 'e bo') +
      (i ? dimH(x - 160, x, 153, '600 mm') : '')).join('')));
  bm('cvG4', 'Tải tăng đến B rồi giữ nguyên trên đầu thừa.', {
    L: 6, sup: [['pin', 0], ['rol', 3]], q: [[0, 3, 0, '0 → 4 kN/m', 4], [3, 6, 4]], n: [[0, 'A'], [3, 'B']], d: [0, 3, 6],
  });
  bm('cvG5', 'Đỉnh tải cách A 3 m.', {
    L: 4.5, u: 'N', sup: [['pin', 0], ['rol', 4.5]], q: [[0, 3, 0, '0 → 300 N/m', 300], [3, 4.5, 300, '300 → 0 N/m', 0]], n: [[0, 'A'], [4.5, 'B']], d: [0, 3, 4.5],
  });
  const joint = { L: 7.5, sup: [['fix', 0], ['pin', 7.5]], q: [[0, 4.5, 0, '0 → 3 kN/m', 3]], P: [[6, 15]],
    n: [[0, 'A'], [4.5, 'B'], [7.5, 'C']], d: [0, 4.5, 6, 7.5], R: [[0, 14.25], [7.5, 7.5]], MA: -54 };
  bm('cvG6', 'Ngàm A, thanh nối ngắn tại B, gối khớp C theo hình đề.', joint);
  STUDY.fig.cvG6.svg = () => svg(178, beam(joint) + pin(64 + 512 * 4.5 / 7.5, 96));
  const tee = { L: 6, sup: [['pin', 0], ['rol', 6]], q: [[0, 3, 10], [3, 6, 10, '10 → 0 kN/m', 0]],
    n: [[0, 'A'], [4.5, 'C'], [6, 'B']], d: [0, 3, 4.5, 6] };
  f('cvG7', 'Mặt cắt chữ T. Kích thước mặt cắt tính bằng mm.', () => svg(414,
    beam(tee) + poly(PT(150, 180, 30, 30), 252.5, 376, .9) + dimH(252.5, 387.5, 196, '150') +
    dimV(410, 214, 241, '30', 'start') + dimV(230, 241, 376, '150', 'end') + dimH(306.5, 333.5, 396, '30')));
  bm('cvG8', 'Tải tam giác chỉ phủ nửa dầm sát ngàm.', {
    L: 3, sup: [['fix', 0]], P: [[3, 15]], q: [[0, 1.5, 0, '0 → 30 kN/m', 30]], n: [[0, 'A']], d: [0, 1.5, 3],
  });
  bm('cvG9', 'Đầu C bên trái, gối A và B. Giữ hệ kip và ft.', {
    L: 15, u: 'kip', lu: 'ft', sup: [['rol', 6], ['pin', 15]], q: [[0, 6, 8], [6, 15, 8, '8 → 0 kip/ft', 0]], n: [[0, 'C'], [6, 'A'], [15, 'B']], d: [0, 6, 15],
  });
  bm('cvG10', 'Tải đều trên cả dầm, kể cả đoạn BC.', {
    L: 3, sup: [['pin', 0], ['rol', 2]], q: [[0, 3, 1, 'w']], n: [[0, 'A'], [1, 'D'], [2, 'B'], [3, 'C']], d: [0, 1, 2, 3], dl: ['a', 'a', 'a'],
  });

  const list = [];
  function question(i, t, title, min, q, a) {
    const page = i < 4 ? 1 : i < 8 ? 2 : 3;
    list.push({ id: 'gk-' + i, t, n: 'Giữa kỳ · Câu ' + i + ' · ' + title, min,
      s: 'Giữa kỳ TE2050E, câu ' + i, g: ['gk', page],
      q: '{{fig:cvG' + i + '}}\n\n' + q, a: a + '\n\n*Lời giải do app tự soạn theo slide của môn học.*' });
  }

  question(1, 'keo', 'Dây treo, thanh chống và chốt cắt kép', 15, r`Khung khớp tại A treo thùng 150 kg ở E. Dây CF nghiêng 30° so với cột. AB dài 1.2 m, BC, CD và DE mỗi đoạn dài 0.6 m.

a) Tìm ứng suất pháp trung bình trong dây CF đường kính 6 mm và thanh BD đường kính 15 mm.

b) Hai chốt A và D có đường kính lần lượt 6 và 10 mm, đều chịu cắt kép. Tìm ứng suất cắt trung bình của từng chốt.`,
    r`**1. Cân bằng toàn khung.** Lấy gia tốc trọng trường 9.81 m/s². Trọng lượng $W=150\cdot9.81=1471.5$ N. Chỉ thành phần ngang của lực căng $T$ gây mô men quanh A.

$$1.8T\sin30^\circ=1.2W\Rightarrow T=1962\text{ N}$$

**2. Tách CDE.** BD nghiêng 45°. Lực nén $F$ đẩy D lên và sang phải. Lấy mô men quanh C.

$$0.6F\sin45^\circ=1.2W\Rightarrow F=4162.03\text{ N}$$

Với đường kính $d$ (mm), tiết diện $A=\pi d^2/4$ (mm²). Chia lực dọc (N) cho diện tích để được ứng suất pháp (MPa).

$$\sigma_{CF}=\frac{1962}{9\pi}=69.39,\quad \sigma_{BD}=-\frac{4162.03}{56.25\pi}=-23.55$$

Dây chịu kéo, thanh chịu nén.

**3. Hai chốt.** Phản lực ngang và đứng tại A là $A_x=T\sin30^\circ$ và $A_y=W+T\cos30^\circ$ (N). Hợp lực $R_A=\sqrt{A_x^2+A_y^2}=3318.94$ N. Chốt D truyền lực F. Mỗi mặt cắt chịu nửa lực, nên ứng suất cắt tính bằng MPa là

$$\tau_A=\frac{3318.94}{2\cdot9\pi}=58.69,\quad \tau_D=\frac{4162.03}{2\cdot25\pi}=26.50$$`);

  question(2, 'hk', 'Bu lông thép và thanh nhôm có khe hở', 20, r`Hai bu lông thép A992 (AB và EF, dài 400 mm, đường kính 25 mm) nối hai tấm cứng AE và BF. Thanh nhôm 6061-T6 ở giữa dài 300 mm, đường kính 50 mm. Lúc 30 °C, đầu C cách tấm trên 0.1 mm. Tìm ứng suất pháp trong các bu lông và thanh nhôm khi nhiệt độ lên 130 °C.`,
    r`**1. Kiểm tra tiếp xúc.** Đề không kèm bảng vật liệu. Lấy ví dụ với hệ số nở dài của thép và nhôm lần lượt là 12 và 23 phần triệu mỗi °C (slide chương 2, trang 16). Dùng mô đun đàn hồi 200 và 70 GPa như bài 2.50 trong app (sách Mechanics of Materials, trang 59). Coi hai tấm cứng không đổi chiều dày. Nếu thầy cho bảng riêng, thay số theo bảng đó.

Với mức tăng nhiệt 100 °C, độ nở tự do (mm) bằng hệ số nở dài nhân mức tăng nhiệt và chiều dài ban đầu.

$$\delta_s=12\cdot10^{-6}\cdot100\cdot400=0.48$$

$$\delta_a=23\cdot10^{-6}\cdot100\cdot300=0.69$$

Nhôm nở hơn thép 0.21 mm. Trừ khe 0.1 mm còn **0.11 mm** phải bù bằng biến dạng đàn hồi.

**2. Cân bằng tấm.** Gọi $\sigma_s$ là ứng suất kéo của mỗi bu lông và $\sigma_a$ là ứng suất của nhôm (MPa). Diện tích nhôm gấp 4 lần một bu lông. Hai bu lông cùng kéo nên $\sigma_a=-\sigma_s/2$.

**3. Tương thích.** Độ dãn thêm của thép cộng độ ngắn lại của nhôm bằng 0.11 mm. Đổi mô đun sang MPa.

$$\frac{400\sigma_s}{200000}+\frac{300\sigma_s}{2\cdot70000}=0.11$$

Mỗi bu lông chịu **kéo 26.55 MPa**. Thanh nhôm chịu **nén 13.28 MPa** theo các giả thiết trên.`);

  question(3, 'xo', 'Trục truyền công suất qua bốn bánh răng', 20, r`Trục tròn đặc A992 quay 600 vòng/phút, ứng suất cắt cho phép 75 MPa. B cấp 15 kW, các bánh A, C, D lấy lần lượt 6, 4, 5 kW. Mỗi đoạn AB, BC, CD dài 600 mm.

a) Tìm đường kính nhỏ nhất theo điều kiện bền, đến mm. Tính góc xoắn của A so với D ở đường kính đã chọn.

b) Nếu góc xoắn tương đối giữa hai bánh bất kỳ không vượt quá 0.05 rad, cần đường kính tối thiểu bao nhiêu mm?`,
    r`**1. Tìm mô men trong từng đoạn.** Tần số $f=600/60=10$ vòng/s. Với công suất $P$ (W), mô men $T=P/(2\pi f)$ (N·m). Chọn chiều mô men tại B là dương, cắt trục và lấy đối của tổng mô men ngoài bên trái.

| Đoạn | Công suất có dấu (kW) | T (N·m) |
|---|---|---|
| AB | 6 | 95.49 |
| BC | 6 − 15 = −9 | −143.24 |
| CD | 6 − 15 + 4 = −5 | −79.58 |

**2. Điều kiện bền.** Đoạn BC quyết định. Đổi mô men ra N·mm, đường kính $d$ tính bằng mm.

$$d^3\ge\frac{16\cdot143239.45}{75\pi}\Rightarrow d\ge21.35$$

Chọn **22 mm** vì 21 mm cho 78.77 MPa, vượt giới hạn.

**3. Góc xoắn.** Đề không cho mô đun cắt. Dùng $G=80000$ MPa như ví dụ thép ở slide chương 3, trang 7. Với mô men quán tính cực $J=\pi d^4/32$ (mm⁴), mỗi đoạn dài $L$ (mm) góp góc $TL/(GJ)$ (rad), dùng T theo N·mm.

Tính góc từng bánh so với A. Đơn vị chung là góc do 1 kW trên một đoạn, $u=10^6\cdot600/(20\pi GJ)$ rad. A, B, C, D lần lượt có góc $0,6u,-3u,-8u$.

a) Với 22 mm, góc của A so với D là $8u=0.04152$ rad theo chiều dương đã chọn.

b) Cặp B và D chênh nhiều nhất, $14u\le0.05$. Thay J theo d được $d\ge24.16$ mm. Chọn **25 mm**. Kiểm tra lại, 24 mm cho 0.05131 rad, còn 25 mm cho 0.04358 rad.`);

  question(4, 'nl', 'Dầm có đầu thừa và tải tam giác', 15, r`Dầm tựa tại A và B, nhịp AB dài 3 m. Tải tăng đều từ 0 ở A lên 4 kN/m ở B, rồi giữ 4 kN/m trên đầu thừa dài 3 m. Vẽ biểu đồ lực cắt V và mô men uốn M.`,
    r`**1. Phản lực.** Tải tam giác tương đương 6 kN cách A 2 m. Tải đều tương đương 12 kN cách A 4.5 m. Lấy mô men quanh A rồi cân bằng lực đứng.

$$3R_B=6\cdot2+12\cdot4.5\Rightarrow R_B=22\text{ kN}$$

Phản lực $R_A=18-22=-4$ kN hướng xuống. Giữ dấu âm này khi cắt dầm.

**2. Cắt từng đoạn.** Đo $x$ từ A (m), V tính bằng kN và M bằng kN·m. Trên AB, tải đến mặt cắt có hợp lực $2x^2/3$ cách mặt cắt $x/3$.

$$V=-4-\frac{2x^2}{3},\quad M=-4x-\frac{2x^3}{9}$$

Tại B, V nhảy từ −10 lên 12, M liên tục bằng −18. Trên đầu thừa, lấy phần bên phải dài $z=6-x$ (m).

$$V=4z,\quad M=-2z^2$$

Ở đầu tự do, V và M cùng về 0.

{{fig:cvG4D}}`);

  question(5, 'nl', 'Tải tam giác đổi độ dốc', 15, r`Dầm hai gối AB dài 4.5 m. Tải tăng tuyến tính từ 0 ở A tới 300 N/m tại điểm cách A 3 m rồi giảm tuyến tính về 0 ở B. Viết V và M theo tọa độ x từ A, sau đó vẽ hai biểu đồ.`,
    r`**1. Phản lực.** Tách tải ở đỉnh thành hai tam giác. Hợp lực 450 N và 225 N cách A lần lượt 2 m và 3.5 m.

$$4.5R_B=450\cdot2+225\cdot3.5\Rightarrow R_B=375\text{ N}$$

Phản lực $R_A=675-375=300$ N.

**2. Cắt dầm.** Dùng x theo m, V theo N, M theo N·m. Khi $0\le x\le3$, tải bên trái là tam giác cao $100x$ N/m, có hợp lực $50x^2$ N.

$$V=300-50x^2,\quad M=300x-\frac{50x^3}{3}$$

Khi $3\le x\le4.5$, lấy phần bên phải dài $z=4.5-x$ (m), hợp lực tải là $100z^2$ N.

$$V=-375+100z^2,\quad M=375z-\frac{100z^3}{3}$$

Hai đoạn khớp ở $x=3$ với V = −150 N và M = 450 N·m. Giải $V=0$ được $x=\sqrt6$ m, mô men lớn nhất bằng **489.90 N·m**.

{{fig:cvG5D}}`);

  question(6, 'nl', 'Dầm ghép có thanh nối tại B', 15, r`Hai dầm AB và BC nối bằng thanh ngắn tại B. Trên AB dài 4.5 m, tải tam giác tăng từ 0 tới 3 kN/m. Lực 15 kN đặt giữa BC dài 3 m. Vẽ biểu đồ V và M.

*Lưu ý về đề gốc. Lời văn ghi gối tại A và B, nhưng hình vẽ đặt ngàm tại A, thanh nối tại B và gối khớp tại C. Bài này theo hình.*`,
    r`**1. Tách BC.** Thanh nối đứng chỉ truyền lực đứng, mô men tại B bằng 0. Tải giữa nhịp nên B và C cùng đẩy BC lên 7.5 kN. Ngược lại, B ép AB xuống 7.5 kN.

**2. Xét AB.** Tải tam giác tương đương 6.75 kN cách A 3 m. Phản lực đứng tại A bằng $6.75+7.5=14.25$ kN. Mô men phản lực ngược chiều kim đồng hồ bằng $6.75\cdot3+7.5\cdot4.5=54$ kN·m.

**3. Vẽ biểu đồ.** Đo x từ A theo m, V theo kN và M theo kN·m. Trên AB, mô men trong tại ngàm là −54.

$$V=14.25-\frac{x^2}{3},\quad M=-54+14.25x-\frac{x^3}{9}$$

Tại B, V = 7.5 và M = 0. Trên BC, V bằng 7.5 tới giữa nhịp rồi giảm xuống −7.5. M tăng thẳng từ 0 tới $7.5\cdot1.5=11.25$ rồi giảm thẳng về 0 tại C.

{{fig:cvG6D}}`);

  question(7, 'uon', 'Ứng suất cắt lớn nhất trong dầm chữ T', 20, r`Dầm AB dài 6 m chịu tải đều 10 kN/m trên 3 m đầu, sau đó tải giảm tuyến tính về 0 tại B. Cánh trên rộng 150 mm, dày 30 mm. Bụng cao 150 mm bên dưới cánh, dày 30 mm. Tìm ứng suất cắt lớn nhất tại tiết diện có trị tuyệt đối lực cắt lớn nhất.`,
    r`**1. Chọn tiết diện.** Hai phần tải có hợp lực 30 và 15 kN, cách A lần lượt 1.5 và 4 m. Phản lực tại B bằng $(30\cdot1.5+15\cdot4)/6=17.5$ kN. Phản lực tại A bằng 27.5 kN. Lực cắt giảm dọc nhịp nên trị tuyệt đối lớn nhất **ngay bên phải A**, bằng 27500 N.

**2. Trục trung hòa và mô men quán tính.** Cánh và bụng đều có diện tích 4500 mm². Tâm từng phần cách đáy 165 và 75 mm nên trục trung hòa cách đáy 120 mm, nằm trong bụng. Dời trục mỗi phần 45 mm, được mô men quán tính I (mm⁴).

$$I=\frac{150\cdot30^3+30\cdot150^3}{12}+2\cdot4500\cdot45^2=27000000$$

**3. Tại trục trung hòa.** Phần dưới trục rộng 30 mm, cao 120 mm, có tâm cách trục 60 mm. Mô men tĩnh $Q=30\cdot120\cdot60=216000$ mm³. Bề rộng tại chỗ cắt là $b=30$ mm.

$$\tau_{max}=\frac{|V|Q}{Ib}=\frac{27500\cdot216000}{27000000\cdot30}=7.33\text{ MPa}$$`);

  question(8, 'tp', 'Độ võng lớn nhất của dầm ngàm', 20, r`Dầm ngàm tại A dài 3 m, chịu lực 15 kN ở đầu tự do. Trên 1.5 m đầu, tải tăng tuyến tính từ 0 tại A tới 30 kN/m rồi ngừng. Mô đun đàn hồi E = 200 GPa và mô men quán tính I = 65 triệu mm⁴. Tính độ võng lớn nhất.`,
    r`**1. Phản lực và đơn vị.** Dùng x từ A theo m, mô men M theo kN·m, chuyển vị v dương hướng lên. Độ cứng uốn $EI=13000$ kN·m². Tải tam giác tương đương 22.5 kN cách A 1 m. Phản lực đứng là 37.5 kN và mô men phản lực là $22.5+15\cdot3=67.5$ kN·m.

**2. Viết mô men.** Đặt $z=\langle x-1.5\rangle$ (m), bằng 0 trước điểm ngừng tải và bằng $x-1.5$ sau đó. Để triệt tiêu phần tải kéo dài quá 1.5 m, cộng lại một tải đều và một tải tam giác hướng lên.

$$M=-67.5+37.5x-\frac{10x^3}{3}+15z^2+\frac{10z^3}{3}$$

**3. Tích phân hai lần.** Tại ngàm, cả góc xoay $v'$ (rad) và độ võng v (m) bằng 0 nên hai hằng số đều bằng 0.

$$EI v'=-67.5x+18.75x^2-\frac{5x^4}{6}+5z^3+\frac{5z^4}{6}$$

$$EI v=-33.75x^2+6.25x^3-\frac{x^5}{6}+\frac{5z^4}{4}+\frac{z^5}{6}$$

Vì mô men không đổi dấu nên dầm võng nhiều nhất ở đầu tự do. Thay $x=3$, $z=1.5$ được $v=-167.90625/13000$ m, tức **12.92 mm xuống**.`);

  question(9, 'tp', 'Đầu thừa bên trái và tải giảm dần', 20, r`Đầu C nhô 6 ft về bên trái gối A, hai gối A và B cách nhau 9 ft. Tải đều 8 kip/ft trên CA rồi giảm tuyến tính từ 8 kip/ft tại A về 0 tại B. Độ cứng uốn EI không đổi. Tìm chuyển vị tại C và góc xoay tại A.`,
    r`**1. Phản lực.** Chọn x từ C sang phải (ft). Hai hợp lực là 48 kip bên trái A và 36 kip bên phải A, mỗi lực cách A 3 ft. Lấy mô men quanh A.

$$9R_B+48\cdot3-36\cdot3=0$$

Vậy $R_B=-4$ kip và $R_A=88$ kip. Gối khớp B giữ dầm xuống.

**2. Tích phân.** Dùng $z=\langle x-6\rangle$ (ft), bằng 0 trên CA và bằng $x-6$ trên AB. Mô men M (kip·ft) gồm tải đều kéo dài, phản lực A và phần tải tam giác bù lại.

$$M=-4x^2+88z+\frac{4z^3}{27}$$

Với EI theo kip·ft², $v$ là chuyển vị hướng lên (ft), $v'$ là góc xoay (rad). Hằng số $C_1$ theo kip·ft² và $C_2$ theo kip·ft³.

$$EI v'=-\frac{4x^3}{3}+44z^2+\frac{z^4}{27}+C_1$$

$$EI v=-\frac{x^4}{3}+\frac{44z^3}{3}+\frac{z^5}{135}+C_1x+C_2$$

**3. Điều kiện hai gối.** Đặt $v(6)=v(15)=0$.

$$6C_1+C_2=432,\quad 15C_1+C_2=5745.6$$

Suy ra $C_1=590.4$ và $C_2=-3110.4$. Thay x = 0 vào chuyển vị, x = 6 vào góc xoay.

$$v_C=-\frac{3110.4}{EI}\text{ ft},\quad \theta_A=\frac{302.4}{EI}\text{ rad}$$

C đi xuống, tiết diện tại A xoay ngược chiều kim đồng hồ.`);

  question(10, 'tp', 'Góc xoay và độ võng của đầu thừa C', 20, r`Dầm có hai gối A và B, AB dài 2a và đầu thừa BC dài a. Toàn dầm chịu tải đều w hướng xuống. Độ cứng uốn EI không đổi. Tìm góc xoay và độ võng tại C.`,
    r`**1. Phản lực.** Dùng a và tọa độ x từ A theo m, tải w theo kN/m, độ cứng EI theo kN·m². Hợp lực $3wa$ đặt cách A một đoạn $3a/2$. Lấy mô men quanh A rồi cân bằng lực đứng, được phản lực (kN).

$$R_B=\frac{9wa}{4},\quad R_A=\frac{3wa}{4}$$

**2. Tích phân.** Đặt $z=\langle x-2a\rangle$ (m), bằng 0 trên AB và bằng $x-2a$ trên BC. M là mô men uốn (kN·m), v là chuyển vị dương hướng lên (m), $v'$ là góc xoay (rad).

$$M=\frac{3wax}{4}-\frac{wx^2}{2}+\frac{9waz}{4}$$

$$EI v'=\frac{3wax^2}{8}-\frac{wx^3}{6}+\frac{9waz^2}{8}+C_1$$

$$EI v=\frac{wax^3}{8}-\frac{wx^4}{24}+\frac{3waz^3}{8}+C_1x+C_2$$

**3. Điều kiện hai gối.** Tại A, $v(0)=0$ nên $C_2=0$ (kN·m³). Tại B, $v(2a)=0$ nên $C_1=-wa^3/6$ (kN·m²).

Thay $x=3a$ và $z=a$ tại C.

$$\theta_C=-\frac{wa^3}{6EI},\quad v_C=-\frac{wa^4}{8EI}$$

Đầu C xoay theo chiều kim đồng hồ và võng xuống.`);

  STUDY.essay('BDCHVL', list);
}
