/* Bài tập tính và thiết kế môn IT3420, IT3421. Đề là bài tập cuối chương của giáo trình v1.2. Giáo trình chỉ có đáp số (chương 1 đến 4), lời giải do Claude soạn và đã tính lại. Chỗ nào lệch với đáp số trong sách thì ghi rõ trong bài. */
STUDY.essay('MN3420', [
{id: 'b1-1', t: 'rlc', n: 'Bài 1.1: dòng qua R4', min: 6, s: 'Bài tập 1.1', q: `V_{S} = 5 V. R₁ = 560 Ω mắc thẳng giữa A và C. R₂ = 330 Ω nối A với B. R₃ = 330 Ω và R₄ = 560 Ω cùng nối B với C. Tìm dòng qua R₄.`, g: ['E', 26], a: `R₃ // R₄ = 330 · 560/890 = 207,6 Ω

Dòng qua R₂: I₂ = 5/(330 + 207,6) = 9,30 mA

Chia dòng: I₄ = I₂ · R₃/(R₃ + R₄) = 9,30 · 330/890 = **3,45 mA**

R₁ mắc song song với nguồn nên không ảnh hưởng. Khớp đáp số trong sách.`},
{id: 'b1-2', t: 'rlc', n: 'Bài 1.2: mạch tương đương Thevenin', min: 8, s: 'Bài tập 1.2', q: `V_{S} = 10 V nối tiếp R₁ = 1 kΩ đến nút C. Từ C xuống B có R₂ = 470 Ω nối tiếp R₃ = 220 Ω. Từ C đến A có R₄ = 1 kΩ. Tìm R_{TH} và V_{TH} nhìn từ A, B.`, g: ['E', 26], a: `**V_{TH}.** Để hở A, B thì không có dòng qua R₄, nên V_{AB} = V_{CB}:

V_{TH} = 10 · 690/(1000 + 690) = **4,08 V**

**R_{TH}.** Ngắn mạch nguồn: R₄ nối tiếp với R₁ // (R₂ + R₃):

R_{TH} = 1 + (1 · 0,69)/(1,69) = 1 + 0,408 = **1,41 kΩ**

Khớp đáp số trong sách.`},
{id: 'b1-3', t: 'rlc', n: 'Bài 1.3: mạch hai nguồn', min: 8, s: 'Bài tập 1.3', q: `R₁ = 2 kΩ, R₂ = 4 kΩ, R₃ = 8 kΩ, V₁ = 5 V, V₂ = 3 V. Tìm dòng qua R₃. Chú ý chiều cực của V₂ trong hình.`, g: ['E', 27], a: `Trong Hình 1.15, vạch dài (cực dương) của V₂ ở phía đất, nên đầu trên của V₂ có điện áp −3 V.

Phương trình nút tại điểm nối ba điện trở:

(V − 5)/2 + (V + 3)/4 + V/8 = 0

4V − 20 + 2V + 6 + V = 0, suy ra V = 2 V

I₃ = 2/8 = **0,25 mA**

Khớp đáp số trong sách. Nếu nhìn nhầm chiều V₂ thì ra 0,464 mA.`},
{id: 'b1-4', t: 'rlc', n: 'Bài 1.4 và 1.5: nạp tụ', min: 12, s: 'Bài tập 1.4 và 1.5', q: `1. V = 50 V, R = 8,2 kΩ, C = 0,01 µF, tụ chưa nạp. Tính v_{C} tại t = 50 ms và phác đồ thị v_{C}, i_{C}.
2. V = 100 V, R = 100 kΩ, C = 0,01 µF. Sau bao lâu i_{C} còn 0,5 mA?`, g: ['E', 27], a: `Công thức nạp: v_{C} = V(1 − e^(−t/τ)), i_{C} = (V/R)·e^(−t/τ), τ = RC.

**Câu 1.** τ = 8200 · 0,01·10⁻⁶ = 82 µs.

- Với t = 50 ms như đề: t lớn hơn τ khoảng 600 lần, tụ đã nạp đầy, v_{C} = **50 V**.
- Đáp số trong sách là 22,8 V. Giá trị này ứng với t = 50 **µs**: 50(1 − e^(−50/82)) = 22,8 V. Có lẽ đề ghi nhầm ms thay cho µs, và hình cũng ghi µΩ thay cho µF.

Đồ thị: v_{C} tăng từ 0 lên 50 V theo hàm mũ. i_{C} giảm từ 50/8,2k = 6,1 mA về 0. Sau 5τ = 410 µs coi như xong.

**Câu 2.** τ = 1 ms, dòng ban đầu 1 mA.

0,5 = e^(−t/τ), t = τ·ln2 = **0,69 ms**. Khớp đáp số.`},
{id: 'b1-6', t: 'rlc', n: 'Bài 1.6: nạp rồi xả cuộn cảm', min: 12, s: 'Bài tập 1.6', q: `E = 50 V, R₁ = 2 kΩ nối tiếp L = 4 H, R₂ = 3 kΩ song song với cả nhánh đó, phía sau công tắc. Đóng công tắc 1 ms rồi mở 0,5 ms. Tìm i_{L} tại t = 1,5 ms.`, g: ['E', 28], a: `**Đóng công tắc.** Nhánh R₁-L nối thẳng vào nguồn, τ = L/R₁ = 4/2000 = 2 ms.

i_{L}(1 ms) = (50/2000)(1 − e^(−0,5)) = 25 · 0,3935 = 9,84 mA

**Mở công tắc.** L xả qua R₁ và R₂ nối tiếp, τ′ = 4/5000 = 0,8 ms.

i_{L}(1,5 ms) = 9,84 · e^(−0,5/0,8) = 9,84 · 0,535 = **5,27 mA**

Sách ghi 5,26 mA, lệch do làm tròn.`},
{id: 'b2-2', t: 'mdi', n: 'Bài 2.2: đỉnh điện áp ra của chỉnh lưu cầu', min: 6, s: 'Bài tập 2.2', q: `Mạch chỉnh lưu cầu bốn diode, biến áp 1:1, điện áp vào đỉnh 25 V, Vγ = 0,7 V. Tìm điện áp ra lớn nhất trên R_{L}.`, g: ['E', 52], a: `Nửa chu kỳ dương, dòng đi qua D₁, R_{L}, D₂. Nửa chu kỳ âm, dòng đi qua D₄, R_{L}, D₃. Lúc nào cũng có **hai** diode nối tiếp trên đường dẫn.

V_{O(đỉnh)} = 25 − 2 · 0,7 = **23,6 V**

Sách ghi 24,3 V, tức là chỉ trừ một diode. Con số đó đúng cho mạch dùng 2 diode và biến áp có điểm giữa. Nên hỏi lại giảng viên nếu gặp câu này trong bài tập nộp.`},
{id: 'b2-4', t: 'mdi', n: 'Bài 2.4: hai đầu vào qua hai diode', min: 12, s: 'Bài tập 2.4', q: `V₁, V₂ mỗi đầu qua 0,5 kΩ và diode (Vγ = 0,6 V, r_{f} = 0) đến V_{O}, tải 9,5 kΩ xuống đất. Tìm I_{D1}, I_{D2}, V_{O} khi:

1. V₁ = 10 V, V₂ = 0
2. V₁ = 5 V, V₂ = 0
3. V₁ = 10 V, V₂ = 5 V
4. V₁ = V₂ = 10 V`, g: ['E', 53], a: `**Câu 1.** Giả thiết D₁ dẫn, D₂ khóa: I_{D1} = (10 − 0,6)/10 = **0,94 mA**, V_{O} = **8,93 V**. Kiểm tra D₂: 0 − 8,93 < 0,6 nên khóa, đúng.

**Câu 2.** I_{D1} = 4,4/10 = **0,44 mA**, V_{O} = **4,18 V**, I_{D2} = 0.

**Câu 3.** Như câu 1, vì 5 − 8,93 < 0,6 nên D₂ vẫn khóa.

**Câu 4.** Hai nhánh giống nhau, mỗi nhánh dòng I: 10 = 0,5·I + 0,6 + 9,5·2I

I = 9,4/19,5 = **0,482 mA**, V_{O} = 9,5 · 0,964 = **9,16 V**

Khớp đáp số. Mạch này là cổng OR dùng diode.`},
{id: 'b2-5', t: 'mdi', n: 'Bài 2.5: ba diode', min: 18, s: 'Bài tập 2.5', q: `Nguồn 10 V qua 9,5 kΩ đến V_{O}. Từ V_{O} có D₁ rồi 0,5 kΩ đến V₁, D₂ rồi 0,5 kΩ đến V₂. D₃ nối từ nguồn 5 V (Anode) đến V_{O} (Cathode). Vγ = 0,6 V. Tìm các dòng và V_{O} khi:

1. V₁ = V₂ = 0
2. V₁ = V₂ = 5 V
3. V₁ = 5 V, V₂ = 0
4. V₁ = 5 V, V₂ = 2 V`, g: ['E', 54], a: `Khi D₃ dẫn, V_{O} bị giữ ở 5 − 0,6 = 4,4 V và I = (10 − 4,4)/9,5 = 0,589 mA.

**Câu 1.** Cả ba dẫn. I_{D1} = I_{D2} = (4,4 − 0,6)/0,5 = **7,6 mA**. I_{D3} = 15,2 − 0,589 = **14,6 mA** > 0, đúng giả thiết.

**Câu 2.** Nếu D₃ dẫn thì V_{O} = 4,4 V, nhỏ hơn 5 + 0,6 nên D₁, D₂ khóa và I_{D3} = −0,589 mA, vô lý. Vậy D₃ khóa, D₁ và D₂ dẫn:

I = (10 − 0,6 − 5)/(9,5 + 0,25) = **0,451 mA**, I_{D1} = I_{D2} = **0,226 mA**, V_{O} = 10 − 9,5 · 0,4513 = **5,71 V** (sách ghi 5,72 V).

**Câu 3.** D₁ khóa vì 4,4 − 5 < 0,6. I_{D2} = **7,6 mA**, I_{D3} = 7,6 − 0,589 = **7,01 mA**, V_{O} = 4,4 V.

**Câu 4.** D₁ khóa. I_{D2} = (4,4 − 0,6 − 2)/0,5 = **3,6 mA**, I_{D3} = **3,01 mA**, V_{O} = 4,4 V.`},
{id: 'b2-6', t: 'mdi', n: 'Bài 2.6: hai diode, hai ngưỡng', min: 12, s: 'Bài tập 2.6', q: `v_{S} nối đến V_{O} qua hai nhánh song song: 5 kΩ nối tiếp D₁ (Vγ = 0,7 V), và 5 kΩ. Từ V_{O} xuống đất có 500 Ω, song song với D₂ (Vγ = 0,6 V) nối tiếp 500 Ω. Tìm I_{D1}, I_{D2} khi v_{S} = 5 V và v_{S} = −5 V.`, g: ['E', 54], a: `**v_{S} = 5 V.** Giả thiết cả hai dẫn. Phương trình nút tại V_{O}:

(5 − 0,7 − V_{O})/5 + (5 − V_{O})/5 = V_{O}/0,5 + (V_{O} − 0,6)/0,5

1,86 − 0,4V_{O} = 4V_{O} − 1,2, suy ra V_{O} = 3,06/4,4 = 0,695 V

I_{D1} = (4,3 − 0,695)/5 = **0,72 mA**, I_{D2} = (0,695 − 0,6)/0,5 = **0,19 mA**. Cả hai dương nên giả thiết đúng.

Sách ghi 0,86 mA và 0,2 mA. Số 0,86 = 4,3/5 chỉ đúng khi bỏ qua V_{O}. Thử lại bằng định luật Kirchhoff thì cặp 0,72 và 0,19 mới cân bằng.

**v_{S} = −5 V.** V_{O} âm, D₁ phân cực ngược, D₂ cũng khóa: I_{D1} = I_{D2} = **0**.`},
{id: 'b2-7', t: 'mdi', n: 'Bài 2.7: đặc tính truyền từng đoạn', min: 18, s: 'Bài tập 2.7', q: `v_{I} qua R₁ = 4 kΩ đến v_{O}. Từ v_{O} xuống đất có ba nhánh: D₁ và 8 kΩ; D₂, 6 kΩ và nguồn 1 V; D₃, 4 kΩ và nguồn 2 V. Vγ = 0,7 V. Tìm v_{O} khi v_{I} = 0,5; 1,5; 3; 5 V.`, g: ['E', 55], a: `D₁ dẫn khi v_{O} > 0,7 V, D₂ khi v_{O} > 1,7 V, D₃ khi v_{O} > 2,7 V.

**v_{I} = 0,5 V.** Không diode nào dẫn: v_{O} = **0,5 V**.

**v_{I} = 1,5 V.** D₁ dẫn: (1,5 − v_{O})/4 = (v_{O} − 0,7)/8, v_{O} = 3,7/3 = **1,23 V**.

**v_{I} = 3 V.** D₁, D₂ dẫn: (3 − v_{O})/4 = (v_{O} − 0,7)/8 + (v_{O} − 1,7)/6, v_{O} = 26,9/13 = **2,07 V**.

**v_{I} = 5 V.** Cả ba dẫn, thêm (v_{O} − 2,7)/4 vào vế phải: v_{O} = 55,1/19 = **2,9 V**.

Mỗi trường hợp phải kiểm lại ngưỡng: 1,23 < 1,7; 2,07 < 2,7; 2,9 > 2,7. Khớp đáp số.`},
{id: 'b3-1', t: 'bjt', n: 'Bài 3.1: transistor pnp', min: 12, s: 'Bài tập 3.1', q: `V+ = 3,3 V nối vào E. R_{B} = 150 kΩ, R_{C} = 5 kΩ xuống đất. V_{EB(on)} = 0,7 V, V_{EC(sat)} = 0,2 V, β = 110. Tìm I_{B}, I_{C}, I_{E}, V_{EC} khi V_{BB} = 2 V và khi V_{BB} = 1 V.`, g: ['E', 86], a: `**V_{BB} = 2 V.** I_{B} = (3,3 − 0,7 − 2)/150k = **4 µA**. Giả thiết tích cực thuận: I_{C} = 110 · 4 = **0,44 mA**, I_{E} = **0,444 mA**, V_{EC} = 3,3 − 0,44 · 5 = **1,1 V** > 0,2, đúng.

**V_{BB} = 1 V.** I_{B} = 1,6/150k = **10,7 µA**. Nếu tích cực thuận thì I_{C} = 1,17 mA, V_{EC} = −2,57 V, vô lý. Vậy bão hòa:

V_{EC} = **0,2 V**, I_{C} = (3,3 − 0,2)/5k = **0,62 mA**, I_{E} = **0,631 mA**.

Kiểm tra: I_{C}/I_{B} = 58 < 110, đúng là bão hòa.`},
{id: 'b3-2', t: 'bjt', n: 'Bài 3.2: mạch đảo và biên bão hòa', min: 12, s: 'Bài tập 3.2', q: `V_{CC} = 5 V, R_{C} = 440 Ω, R_{B} = 640 Ω, V_{BE(on)} = 0,7 V, V_{CE(sat)} = 0,2 V, β = 50.

1. V_{I} = 0,2 V: tìm V_{O}, I_{B}, I_{C}, P_{T}.
2. V_{I} = 3,6 V: tìm V_{O}, I_{B}, I_{C}, P_{T}.
3. Tìm V_{I} để V_{BC} = 0 và P_{T} khi đó.`, g: ['E', 86], a: `**Câu 1.** V_{I} < 0,7 V nên khóa: I_{B} = I_{C} = 0, V_{O} = **5 V**, P_{T} = 0.

**Câu 2.** I_{B} = (3,6 − 0,7)/0,64 = **4,53 mA**. βI_{B} = 227 mA, lớn hơn mức mạch cho phép nên bão hòa:

I_{C} = (5 − 0,2)/0,44 = **10,9 mA**, V_{O} = **0,2 V**, P_{T} = 4,53 · 0,7 + 10,9 · 0,2 = **5,35 mW**

**Câu 3.** V_{BC} = 0 nghĩa là V_{CE} = V_{BE} = 0,7 V, vẫn dùng được I_{C} = βI_{B}:

I_{C} = 4,3/0,44 = 9,77 mA, I_{B} = 0,195 mA, V_{I} = 0,7 + 0,195 · 0,64 = **0,825 V**

P_{T} = 9,77 · 0,7 + 0,195 · 0,7 = **6,98 mW**`},
{id: 'b3-3', t: 'bjt', n: 'Bài 3.3: hai nguồn và đường tải', min: 12, s: 'Bài tập 3.3', q: `V+ = 1,8 V, V− = −1,8 V, R_{C} = 7 kΩ, R_{E} = 3 kΩ, R_{B} = 560 kΩ, V_{BB} = 1 V, V_{BE(on)} = 0,7 V, β = 75. Tìm I_{B}, I_{C}, I_{E}, V_{CE} và phương trình đường tải.`, g: ['E', 87], a: `**Vòng B-E:** 1 = I_{B}·R_{B} + 0,7 + (1 + β)I_{B}·R_{E} − 1,8

I_{B} = (1 − 0,7 + 1,8)/(560 + 76 · 3) = 2,1/788k = **2,665 µA**

I_{C} = 75 · 2,665 = **0,2 mA**, I_{E} = 76 · 2,665 = **0,203 mA**

**Vòng C-E:** V_{CE} = 3,6 − 0,2 · 7 − 0,203 · 3 = **1,59 V**

**Đường tải:** I_{E} = (76/75)I_{C} nên V_{CE} = 3,6 − I_{C}(7 + 3,04) = **3,6 − 10,04·I_{C}** (mA, V).

Hai điểm để vẽ: (V_{CE} = 3,6 V, I_{C} = 0) và (V_{CE} = 0, I_{C} = 0,359 mA).`},
{id: 'b3-45', t: 'bjt', n: 'Bài 3.4 và 3.5: tính ngược β và mạch pnp', min: 12, s: 'Bài tập 3.4 và 3.5', q: `1. npn, B nối đất, V+ = 3,3 V, R_{C} = 4 kΩ, R_{E} = 10 kΩ, V− = −3,3 V, V_{BE(on)} = 0,7 V, V_{C} = 2,27 V. Tìm I_{B}, I_{C}, I_{E}, β, α.
2. pnp, B nối đất, V+ = 5 V, R_{E} = 8 kΩ, R_{C} = 4 kΩ, V− = −5 V, |V_{BE}| = 0,7 V, β = 85. Tìm I_{B}, I_{C}, I_{E}, V_{EC}.`, g: ['E', 88], a: `**Câu 1.** I_{C} = (3,3 − 2,27)/4 = **0,2575 mA**. V_{E} = −0,7 V nên I_{E} = (−0,7 + 3,3)/10 = **0,26 mA**.

I_{B} = I_{E} − I_{C} = **2,5 µA**, β = **103**, α = I_{C}/I_{E} = **0,9904**

**Câu 2.** V_{E} = 0,7 V, I_{E} = (5 − 0,7)/8 = **0,5375 mA**

I_{B} = I_{E}/86 = **6,25 µA**, I_{C} = 85 · I_{B} = **0,531 mA**

V_{C} = −5 + 0,531 · 4 = −2,875 V, V_{EC} = 0,7 + 2,875 = **3,575 V**`},
{id: 'b3-11', t: 'amp', n: 'Bài 3.11: hệ số khuếch đại mạch E chung', min: 12, s: 'Bài tập 3.11', q: `V_{CC} = 5 V, V_{BB} = 1,025 V, R_{B} = 100 kΩ, R_{C} = 6 kΩ, V_{BE(on)} = 0,7 V, β = 150, V_{A} = 150 V.

1. Tìm g_{m}, r_{π}, r_{o}.
2. Tìm A_{v}.`, g: ['E', 91], a: `**Một chiều.** I_{BQ} = (1,025 − 0,7)/100k = 3,25 µA, I_{CQ} = 150 · 3,25 = 0,4875 mA. V_{CE} = 5 − 2,93 = 2,07 V, tích cực thuận.

**Câu 1**

- g_{m} = 0,4875/0,026 = **18,75 mA/V**
- r_{π} = 0,026/3,25 µA = **8 kΩ**
- r_{o} = 150/0,4875 = **308 kΩ**

**Câu 2.** R_{C} // r_{o} = 5,885 kΩ

A_{v} = −18,75 · 5,885 · 8/(8 + 100) = **−8,17**

Khớp đáp số. Dòng “I_{CQ} = 0,5 mA, V_{CEQ} = 3,99 V” ở cuối đáp số bài này là của bài 3.8 bị in lặp.`},
{id: 'b3-12', t: 'amp', n: 'Bài 3.12: khuếch đại pnp, trở kháng vào ra', min: 15, s: 'Bài tập 3.12', q: `pnp, V_{CC} = 3,3 V vào E, V_{BB} = 2,455 V, R_{B} = 80 kΩ, R_{C} = 7 kΩ, V_{EB(on)} = 0,7 V, β = 110, V_{A} = 80 V. Tìm I_{CQ}, V_{ECQ}, g_{m}, r_{π}, r_{o}, A_{v}, R_{i}, R_{o}.`, g: ['E', 92], a: `I_{BQ} = (3,3 − 0,7 − 2,455)/80k = 1,81 µA

- I_{CQ} = **0,2 mA**, V_{ECQ} = 3,3 − 0,2 · 7 = **1,9 V**
- g_{m} = 0,2/0,026 = **7,69 mA/V**
- r_{π} = 110 · 0,026/0,2 = **14,3 kΩ**
- r_{o} = 80/0,2 = **400 kΩ**
- A_{v} = −g_{m}(R_{C} // r_{o})·r_{π}/(r_{π} + R_{B}) = −7,69 · 6,88 · 14,3/94,3 = **−8,02**
- R_{i} = R_{B} + r_{π} = **94,3 kΩ**
- R_{o} = R_{C} // r_{o} = **6,88 kΩ**`},
{id: 'b3-13', t: 'bjt', n: 'Bài 3.13 và 3.14: transistor làm công tắc', min: 12, s: 'Bài tập 3.13 và 3.14', q: `1. npn điều khiển LED: V_{CC} = 5 V, LED Vγ = 1,5 V, I_{C1} = 15 mA, V_{CE(sat)} = 0,2 V, khi v_{I1} = 5 V thì I_{C1}/I_{B1} = 50. Tìm R_{C} và R_{B}.
2. pnp điều khiển động cơ: V_{CC} = 12 V, I_{C2} = 2 A, khi v_{I2} = 0 thì I_{C2}/I_{B2} = 25, V_{EB(on)} = 0,7 V. Tìm R_{B}.`, g: ['E', 92], a: `**Câu 1.** R_{C} = (5 − 1,5 − 0,2)/15 mA = **220 Ω**

I_{B1} = 15/50 = 0,3 mA, R_{B} = (5 − 0,7)/0,3 mA = **14,3 kΩ**

**Câu 2.** I_{B2} = 2/25 = 80 mA, R_{B} = (12 − 0,7)/0,08 = **141 Ω**

Tỉ số 50 nhỏ hơn β = 80 (và 25 nhỏ hơn 40) để chắc chắn transistor bão hòa.`},
{id: 'b3-15', t: 'bjt', n: 'Bài 3.15: cổng logic hai transistor', min: 10, s: 'Bài tập 3.15', q: `Hai npn chung R_{C} = 600 Ω lên 5 V, mỗi cực B qua R_{B} = 950 Ω đến V₁, V₂. V_{BE(on)} = 0,7 V, β = 40, V_{CE(sat)} = 0,2 V. Tìm các dòng và V_{O} cho bốn tổ hợp 0 V, 5 V. Đây là cổng gì?`, g: ['E', 93], a: `Sách ghi đáp số “TBD”, phần dưới là lời giải của app.

Đầu vào 5 V: I_{B} = (5 − 0,7)/0,95 = 4,53 mA. Dòng lớn nhất qua R_{C} là (5 − 0,2)/0,6 = 8 mA, nhỏ hơn βI_{B} nên transistor bão hòa.

| V₁ | V₂ | I_{B1} | I_{B2} | I_{R} | V_{O} |
|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 5 V |
| 5 | 0 | 4,53 mA | 0 | 8 mA (qua Q₁) | 0,2 V |
| 0 | 5 | 0 | 4,53 mA | 8 mA (qua Q₂) | 0,2 V |
| 5 | 5 | 4,53 mA | 4,53 mA | 8 mA (mỗi bên 4 mA) | 0,2 V |

Đầu ra chỉ cao khi cả hai đầu vào thấp: đây là cổng **NOR**.`},
{id: 'b4-12', t: 'opa', n: 'Bài 4.1 và 4.2: thiết kế mạch đảo', min: 10, s: 'Bài tập 4.1 và 4.2', q: `1. Thiết kế mạch đảo A_{v} = −25, dòng trên mọi điện trở tối đa 10 µA khi v_{I} trong khoảng ±25 mV. Tìm R₁, R₂ và dải v_{O}.
2. Mạch đảo A_{v} = −12, R₂ = 240 kΩ. Tìm R₁, rồi tìm i₁ khi v_{I} = −0,15 V và +0,25 V.`, g: ['E', 109], a: `**Câu 1.** Dòng lớn nhất i₁ = 25 mV/R₁ ≤ 10 µA nên R₁ ≥ 2,5 kΩ. Chọn R₁ = **2,5 kΩ**, R₂ = 25 · 2,5 = **62,5 kΩ**.

v_{O} = −25·v_{I}, từ **−0,625 V đến +0,625 V**.

**Câu 2.** R₁ = 240/12 = **20 kΩ**.

- v_{I} = −0,15 V: i₁ = **−7,5 µA**
- v_{I} = 0,25 V: i₁ = **12,5 µA**`},
{id: 'b4-4', t: 'opa', n: 'Bài 4.4: xếp chồng', min: 10, s: 'Bài tập 4.4', q: `R₁ = 5 kΩ từ đầu đảo xuống đất, R₂ = 70 kΩ hồi tiếp. v_{I1} qua R_{a} = 25 kΩ và v_{I2} qua R_{b} = 50 kΩ cùng vào đầu không đảo. Tìm v_{O} theo v_{I1}, v_{I2}.`, g: ['E', 110], a: `Hệ số không đảo: 1 + 70/5 = 15.

- Chỉ có v_{I1} (v_{I2} nối đất): v₊ = v_{I1} · 50/75 = (2/3)v_{I1}, v_{O1} = 10·v_{I1}
- Chỉ có v_{I2} (v_{I1} nối đất): v₊ = v_{I2} · 25/75 = (1/3)v_{I2}, v_{O2} = 5·v_{I2}

v_{O} = **10·v_{I1} + 5·v_{I2}**`},
{id: 'b4-56', t: 'opa', n: 'Bài 4.5 và 4.6: mạch không đảo', min: 12, s: 'Bài tập 4.5 và 4.6', q: `1. v_{I} qua R₃ vào đầu không đảo, R₄ từ đó xuống đất, R₁ và R₂ như mạch không đảo. Tìm A_{v}. Với R₄ = 50 kΩ, R₃ = 25 kΩ, tìm R₁, R₂ để A_{v} = 6, điện trở tối đa 200 kΩ.
2. Thiết kế mạch không đảo A_{v} = 10, điện trở lớn nhất 180 kΩ.
3. Thiết kế mạch không đảo A_{v} = 5, dòng tối đa 100 µA, v_{O} trong ±5 V.`, g: ['E', 110], a: `**Câu 1.** v₊ = v_{I}·R₄/(R₃ + R₄) nên A_{v} = (1 + R₂/R₁) · R₄/(R₃ + R₄).

6 = (1 + R₂/R₁) · 2/3, suy ra R₂/R₁ = 8. Chọn R₂ = **200 kΩ**, R₁ = **25 kΩ**.

**Câu 2.** R₂/R₁ = 9: R₂ = **180 kΩ**, R₁ = **20 kΩ**.

**Câu 3.** Dòng qua R₁ và R₂ là v_{O}/(R₁ + R₂) ≤ 100 µA nên R₁ + R₂ ≥ 50 kΩ. R₂/R₁ = 4: R₁ = **10 kΩ**, R₂ = **40 kΩ**.`},
{id: 'b4-79', t: 'opa', n: 'Bài 4.7, 4.8, 4.9: mạch cộng và vi sai', min: 12, s: 'Bài tập 4.7 đến 4.9', q: `1. Mạch cộng R₁ = 20 kΩ, R₂ = 40 kΩ, R₃ = 50 kΩ, R_{F} = 200 kΩ. Tính v_{O} khi v_{I1} = −0,25 mV, v_{I2} = 0,3 mV, v_{I3} = −0,5 mV.
2. Thiết kế mạch lấy trung bình cộng 3 tín hiệu, điện trở vào lớn nhất có thể, không quá 1 MΩ.
3. Thiết kế mạch vi sai có hệ số 7,5.`, g: ['E', 111], a: `**Câu 1.** v_{O} = −(10·v_{I1} + 5·v_{I2} + 4·v_{I3}) = −(−2,5 + 1,5 − 2) = **3 mV**

**Câu 2.** R_{F}/R = 1/3. Chọn R₁ = R₂ = R₃ = **1 MΩ**, R_{F} = **333 kΩ**. Mạch này cho −(v₁ + v₂ + v₃)/3, muốn dấu dương thì thêm một mạch đảo hệ số −1.

**Câu 3.** R₂/R₁ = R₄/R₃ = 7,5. Chọn R₁ = R₃ = **20 kΩ**, R₂ = R₄ = **150 kΩ**. Đánh số theo Hình 4.8. Đáp số trong sách viết cặp 20 kΩ là R₁, R₂, tức là đánh số khác hình.`},
{id: 'b4-10', t: 'opa', n: 'Bài 4.10 và 4.11: ghép nhiều op-amp', min: 12, s: 'Bài tập 4.10 và 4.11', q: `1. Hình 4.12: 1,2 V qua mạch lặp, rồi vào mạch không đảo có 50 kΩ xuống đất và 220 kΩ hồi tiếp. Tìm v_{O} và i_{O} qua điện trở 50 kΩ.
2. Hình 4.13: v₁ qua mạch lặp rồi 20 kΩ; v₂ qua mạch đảo (10 kΩ, 50 kΩ) rồi 30 kΩ; cộng bằng mạch đảo hồi tiếp 60 kΩ. Tìm v_{O} theo v₁, v₂.`, g: ['E', 112], a: `**Câu 1.** Mạch lặp giữ 1,2 V. i_{O} = 1,2/50k = **24 µA**.

v_{O} = 1,2(1 + 220/50) = **6,48 V**

Sách ghi v_{O} = 6 V. Với 220 kΩ như trong hình thì phải là 6,48 V, giá trị 6 V ứng với hồi tiếp 200 kΩ.

**Câu 2.** Ngõ ra mạch đảo của v₂ là −5·v₂.

v_{O} = −(60/20)v₁ − (60/30)(−5v₂) = **−3v₁ + 10v₂**

Sách ghi v_{O} = 10 V nhưng đề không cho giá trị v₁, v₂. Đề bài 4.11 cũng ghi nhầm là Hình 4.12.`},
{id: 'b5-12', t: 'num', n: 'Bài 5.1 và 5.2: đổi hệ và tính nhị phân', min: 15, s: 'Bài tập 5.1 và 5.2', q: `1. Đổi sang thập phân: 110011.11; 101010.01; 1000001.111; 1111000.101; 1011100.10101; 1110001.1010; 1011010.1010; 1111111.11111.
2. Tính: 10 + 10; 100 − 11; 100 + 11; 1111 − 11; 1110 × 1110; 1111 × 1100; 1010 ÷ 10; 1111 ÷ 101.`, g: ['E', 126], a: `**Câu 1**

- 51,75
- 42,25
- 65,875
- 120,625
- 92,65625
- 113,625
- 90,625
- 127,96875

**Câu 2**

- 10 + 10 = 100
- 100 − 11 = 1
- 100 + 11 = 111
- 1111 − 11 = 1100
- 1110 × 1110 = 11000100 (14 · 14 = 196)
- 1111 × 1100 = 10110100 (15 · 12 = 180)
- 1010 ÷ 10 = 101
- 1111 ÷ 101 = 11

Sách không in đáp số chương 5, kết quả trên đã kiểm bằng máy.`},
{id: 'b5-3', t: 'num', n: 'Bài 5.3: đọc số có dấu', min: 8, s: 'Bài tập 5.3', q: `Tìm giá trị thập phân:

- Dấu lượng: 10011001 và 01110100
- Bù 1: 01110100 và 10111111
- Bù 2: 01110100 và 10111111`, g: ['E', 127], a: `Bit đầu bằng 0 thì cả ba cách đọc giống nhau: 01110100 = **+116**.

- Dấu lượng 10011001: dấu âm, độ lớn 0011001 = 25, giá trị **−25**.
- Bù 1 của 10111111: đảo bit được 01000000 = 64, giá trị **−64**.
- Bù 2 của 10111111: đảo bit rồi cộng 1 được 01000001 = 65, giá trị **−65**.

Cách nhẩm bù 2: −128 + 63 = −65.`},
{id: 'b5-45', t: 'num', n: 'Bài 5.4 và 5.5: dấu chấm động và BCD', min: 12, s: 'Bài tập 5.4 và 5.5', q: `1. Tìm giá trị của hai số chấm động độ chính xác đơn:

'''
1 10000001 01001001110001000000000
0 11001100 10000111110010000000000
'''

2. Đổi BCD sang thập phân: 10000000; 001000110111; 001101000110; 0001011010000011.`, g: ['E', 127], a: `**Câu 1a.** Dấu âm. Mũ 10000001 = 129, trừ 127 được 2.

Giá trị = −1.01001001110001₂ × 2² = −101.001001110001₂ = **−5,152587890625**

**Câu 1b.** Dấu dương. Mũ 11001100 = 204, trừ 127 được 77.

Giá trị = 1.1000011111001₂ × 2⁷⁷ ≈ **2,3127 × 10²³**

**Câu 2.** Tách từng nhóm 4 bit: **80**; **237**; **346**; **1683**.`},
{id: 'b6-23', t: 'boo', n: 'Bài 6.2 và 6.3: chứng minh và DeMorgan', min: 15, s: 'Bài tập 6.2b, 6.2c, 6.3a, 6.3b', q: `Dấu ′ là phủ định.

1. Chứng minh AA′B + ABC′ + ABB′ = ABC′.
2. Chứng minh ABC + (AB)′ + (ABC)′D = ABC + (AB)′ + D.
3. Khai triển [AB′(C + D′)]′.
4. Khai triển [AB(CD + EF)]′.`, g: ['E', 138], a: `**Câu 1.** AA′ = 0 và BB′ = 0 nên hai số hạng đầu và cuối bằng 0.

**Câu 2.** Dùng X + X′D = X + D với X = ABC: ABC + (ABC)′D = ABC + D. Cộng thêm (AB)′ là xong.

**Câu 3.** A′ + B + (C + D′)′ = **A′ + B + C′D**

**Câu 4.** A′ + B′ + (CD + EF)′ = A′ + B′ + (CD)′(EF)′ = **A′ + B′ + (C′ + D′)(E′ + F′)**`},
{id: 'b6-4', t: 'kmp', n: 'Bài 6.4: K-map dạng SoP', min: 20, s: 'Bài tập 6.4', q: `Tối giản theo SoP bằng K-map:

1. A + BC′ + CD
2. A′B′C′D′ + A′B′C′D + ABCD + ABCD′
3. A′B(C′ + D′) + AB(C′D′ + C′D) + AB′C′D
4. (A′B′ + AB′)(CD + CD′)
5. A′B′ + AB′ + C′D′ + CD′`, g: ['E', 138], a: `1. **A + BC′ + CD**, đã tối giản
2. **A′B′C′ + ABC**
3. Các ô 1: 4, 5, 6, 9, 12, 13. Gom {4, 5, 12, 13}, {4, 6}, {9, 13}: **BC′ + A′BD′ + AC′D**
4. **B′C**
5. **B′ + D′**

Sách không in đáp số chương 6, các kết quả trên đã so bảng thật với biểu thức gốc.`},
{id: 'b6-5', t: 'kmp', n: 'Bài 6.5: K-map dạng PoS', min: 15, s: 'Bài tập 6.5a đến 6.5d', q: `Tối giản theo PoS bằng K-map (gom các ô 0):

1. (A + B + C)(A′ + B′ + C′)(A + B′ + C)
2. (X + Y′)(X′ + Z)(X + Y′ + Z′)(X′ + Y′ + Z)
3. A(B + C′)(A′ + C)(A + B′ + C)(A′ + B + C′)
4. (A + B′)(A + C′)(A′ + B′ + C)`, g: ['E', 138], a: `1. Ô 0: 0, 2, 7. Gom {0, 2}: **(A + C)(A′ + B′ + C′)**
2. Hai thừa số sau bị hấp thụ: **(X + Y′)(X′ + Z)**
3. A(A′ + C) = AC, rồi C(B + C′) = BC: **ABC**
4. Ô 0: 1, 2, 3, 6. Gom {1, 3} và {2, 6}: **(A + C′)(B′ + C)**

Câu e trong sách có thừa số (B + C′+) bị in thiếu nên không đưa vào đây.`},
{id: 'b7-1', t: 'cmb', n: 'Bài 7.1: mạch cộng trừ n bit', min: 12, s: 'Bài tập 7.1', q: `Xây dựng mạch cộng và trừ hai số n bit từ bộ cộng toàn phần, có một đầu vào chọn phép tính. Giải thích cách trừ và cách phát hiện tràn số.`, g: ['E', 145], a: `Dùng đầu vào M: M = 0 là cộng, M = 1 là trừ.

- Bộ FA thứ i nhận Aᵢ và Bᵢ ⊕ M. Khi M = 1, cổng XOR đảo bit của B.
- Nhớ vào của FA₀ nối với M. Khi M = 1, cộng thêm 1.
- Nhớ ra của mỗi FA nối vào nhớ vào của FA kế tiếp.

Khi M = 1, mạch tính A + B′ + 1, tức A cộng bù 2 của B, bằng A − B. Nhớ ra cuối cùng được bỏ qua.

**Tràn số** (số có dấu): V = Cₙ ⊕ Cₙ₋₁. Tương đương với việc hai số hạng cùng dấu mà kết quả khác dấu.

Tổng cộng n bộ FA và n cổng XOR, thêm một XOR nếu cần báo tràn.`},
{id: 'b7-7', t: 'cmb', n: 'Bài 7.7: một hàm, bốn cách thực hiện', min: 25, s: 'Bài tập 7.7', q: `F(A, B, C, D) = Σ(0, 1, 4, 6, 9, 13, 14). Thực hiện bằng:

1. MUX 8-1
2. MUX 4-1
3. Bộ giải mã 3-8
4. Bộ giải mã 2-4`, g: ['E', 157], a: `**Câu 1.** Chọn S₂S₁S₀ = ABC, đầu vào là hàm của D:

| ABC | Minterm có mặt | Đầu vào |
|---|---|---|
| 000 | 0, 1 | I₀ = 1 |
| 001 | không | I₁ = 0 |
| 010 | 4 | I₂ = D′ |
| 011 | 6 | I₃ = D′ |
| 100 | 9 | I₄ = D |
| 101 | không | I₅ = 0 |
| 110 | 13 | I₆ = D |
| 111 | 14 | I₇ = D′ |

**Câu 2.** Chọn S₁S₀ = AB:

- I₀ = C′ (0, 1)
- I₁ = D′ (4, 6)
- I₂ = C′D (9)
- I₃ = C′D + CD′ = C ⊕ D (13, 14)

**Câu 3.** Dùng hai bộ 3-8 ghép thành 4-16: đầu vào B, C, D chung, A nối vào chân cho phép (A′ cho bộ thứ nhất, A cho bộ thứ hai). F là OR của các đầu ra 0, 1, 4, 6 của bộ thứ nhất và 1, 5, 6 của bộ thứ hai.

**Câu 4.** Dùng năm bộ 2-4: một bộ giải mã AB, bốn đầu ra của nó cho phép bốn bộ giải mã CD. F là OR của các đầu ra ứng với bảy minterm.`},
{id: 'b8-3', t: 'fsm', n: 'Bài 8.3: kiểm tra số bit 1 chẵn hay lẻ', min: 15, s: 'Bài tập 8.3', q: `Thiết kế mạch ra 1 khi số bit 1 đã nhận là số lẻ, ra 0 trong trường hợp còn lại. Làm cả Moore và Mealy.`, g: ['E', 183], a: `Hai trạng thái: E (chẵn, Q = 0, trạng thái đầu) và O (lẻ, Q = 1). Cần 1 flip-flop.

| Q | X | Q⁺ | Z Moore | Z Mealy |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 1 | 1 | 1 |
| 1 | 1 | 0 | 1 | 0 |

- Hàm chuyển trạng thái: Q⁺ = Q ⊕ X. Dùng T flip-flop thì T = X, dùng D flip-flop thì D = Q ⊕ X.
- Moore: Z = **Q**, đầu ra ổn định, chậm hơn một nhịp clock.
- Mealy: Z = **Q ⊕ X**, đổi ngay khi X đổi.`},
{id: 'b8-4', t: 'fsm', n: 'Bài 8.4: phát hiện chuỗi 10001', min: 25, s: 'Bài tập 8.4', q: `Thiết kế máy trạng thái phát hiện chuỗi 10001 trong dòng bit đưa vào từng bit. Vẽ bảng chuyển trạng thái cho Moore và Mealy, nêu số flip-flop.`, g: ['E', 183], a: `Trạng thái ghi phần đầu dài nhất của 10001 đã khớp.

| Trạng thái | Đã khớp | X = 0 | X = 1 | Z Moore |
|---|---|---|---|---|
| S0 | chưa có | S0 | S1 | 0 |
| S1 | 1 | S2 | S1 | 0 |
| S2 | 10 | S3 | S1 | 0 |
| S3 | 100 | S4 | S1 | 0 |
| S4 | 1000 | S0 | S5 | 0 |
| S5 | 10001 | S2 | S1 | 1 |

**Moore:** 6 trạng thái, cần 3 flip-flop, Z = 1 ở S5.

**Mealy:** bỏ S5. Ở S4, X = 1 thì về S1 và ra Z = 1. Còn 5 trạng thái, vẫn cần 3 flip-flop.

Bảng trên cho phép hai chuỗi chồng nhau, ví dụ 100010001 báo hai lần. Nếu hiểu đề là “đã từng xuất hiện thì giữ mức 1” thì cho S5 quay về chính nó với mọi đầu vào.

Kiểm thử: 1100010 cho Z = 1 ngay sau bit thứ sáu.`},
{id: 'b8-5', t: 'fsm', n: 'Bài 8.5: hiển thị 2-0-2-3 trên LED 7 thanh', min: 25, s: 'Bài tập 8.5', q: `Thiết kế mạch hiển thị lần lượt 2, 0, 2, 3, 2, 0, 2, 3… trên LED 7 thanh Cathode chung. Reset = 1 thì bắt đầu từ số 2 đầu tiên. Dùng D flip-flop, máy Moore.`, g: ['E', 184], a: `Số 2 xuất hiện hai lần với số kế tiếp khác nhau nên cần **4 trạng thái**, 2 flip-flop.

| Q₁Q₀ | Hiển thị | Kế tiếp | a b c d e f g |
|---|---|---|---|
| 00 | 2 | 01 | 1 1 0 1 1 0 1 |
| 01 | 0 | 10 | 1 1 1 1 1 1 0 |
| 10 | 2 | 11 | 1 1 0 1 1 0 1 |
| 11 | 3 | 00 | 1 1 1 1 0 0 1 |

Cathode chung nên thanh sáng khi đầu ra bằng 1.

**Hàm chuyển trạng thái:** D₁ = Q₁ ⊕ Q₀, D₀ = Q₀′ (bộ đếm 2 bit).

**Hàm đầu ra**

- a = b = d = 1
- c = Q₀
- e = (Q₁Q₀)′
- f = Q₁′Q₀
- g = Q₁ + Q₀′

Reset đưa Q₁Q₀ về 00. Mạch không có đầu vào nào ngoài clock và reset nên máy Mealy cho cùng kết quả với Moore.`},
]);
