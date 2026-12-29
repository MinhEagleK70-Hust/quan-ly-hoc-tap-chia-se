/* CH1019E, thư mục đề thi hóa, mỗi ảnh một trang. 0,9,11 trùng 3,5,8.
   Mỗi cặp Việt và Anh nạp sau en.js. Giữ thứ tự để giữ mã de01…de20. */
(()=>{
  const C=STUDY.c.BDHHDC;
  STUDY.enUi({'Có 20 câu từ ảnh đề thi. Xem Đề cũ để luyện cả bộ hoặc theo nhóm 4 câu.':'The exam photos contain 20 questions. Practise the full collection or sets of four under Past papers.'});
  STUDY.en({
    rpn9jo:'The table counts **81 assigned exercises**. The 20 exam questions are separate and include kinetics and electrochemistry.',
    '1oh94me':'Practice set on atomic structure, periodicity and bonding from the assigned exercises.',
    '12wrx1o':'Practice set on thermochemistry, entropy, equilibrium, acids, bases and solubility products.',
    '1wred2n':'Practice set with the first half from Part 1 and the second from Part II.',
    l0tl0o:'Practice set with more explanation questions than set 3.'
  });
  const pair=(vi,en)=>{EN.h[enKey(vi)]=en;return vi};
  const pics=[
  "att.-91C6TDxaHXR1Elgp5e7C7z92xnNA8EbLeScWLmOfJA.jpg",
  "att.0UnGw-Fzse05Jy5cygskrxKKA7gkFYFYEP-Jo38BT5Y.jpg",
  "att.8uQsRvKzU9CqbEV_mVfjUgcaINzUA1OjmMHk7BgY9t0.jpg",
  "att.AMvjiPPXzh_1Sa5A5zq78sSmC3DyfqOqUJDTqwf1GwY.jpg",
  "att.c3e23hAPwkaUuKnXqNxoSGagsPvTRNJ5ouxoB9yVc2Y.jpg",
  "att.D_bHG3-KrLhxQj70mRmIuPajj0f_3NrkBftg9f-oz9w.jpg",
  "att.jfFEiE_8TZLdXAywZxwVcRcrKuauBB-Ik-QKU6wdv9I.jpg",
  "att.JVhf2pedOVi9bl6ThW2CwnV3pxBJH_uwmycb46sc7sU.jpg",
  "att.KHwRSEraOA1mMTg_8KARbGOFyQEBjqyJSG4eWaZHaB8.jpg",
  "att.odfYD_j2wBebWVEVzw0w2WCmBcSReSOA16ueKiQgSUs.jpg",
  "att.Svm9jpS7h7izZ5O5nMjPDmN6tI3tk2-tEjr17MDiB1Y.jpg",
  "att.xMODtfQkQNP_uZsR9Bq0FPoUb_Die7dQqvg58wDZGxs.jpg"
];
  const rows=[
    ["en",3,[6],
      ["Điều kiện tạo etanol","Ethanol formation"],
      ["C₂H₄(g) + H₂O(g) ⇌ C₂H₅OH(g). Theo thứ tự etilen, etanol, nước, ΔH°f (kJ/mol) là 52,3 / −235,3 / −241,8 và S° (J/mol·K) là 219,5 / 282,0 / 188,7. Xác định hiệu ứng nhiệt và khoảng nhiệt độ tự diễn biến chuẩn nếu ΔH°, ΔS° không đổi.","C₂H₄(g) + H₂O(g) ⇌ C₂H₅OH(g). For ethylene, ethanol and water respectively, ΔH°f (kJ/mol) is 52.3 / −235.3 / −241.8 and S° (J/mol·K) is 219.5 / 282.0 / 188.7. Find the heat effect and spontaneous temperature range at standard conditions assuming constant ΔH° and ΔS°."],
      ["Lấy sản phẩm trừ chất phản ứng. ΔH° = −235,3 − 52,3 + 241,8 = −45,8 kJ/mol nên tỏa nhiệt. ΔS° = 282 − 219,5 − 188,7 = −126,2 J/(mol·K). Đổi sang kJ, ΔG° = −45,8 + 0,1262T < 0 khi T < 362,9 K. Tại ngưỡng này ΔG° = 0.","Products minus reactants gives ΔH° = −235.3 − 52.3 + 241.8 = −45.8 kJ/mol, exothermic. ΔS° = 282 − 219.5 − 188.7 = −126.2 J/(mol·K). In kJ, ΔG° = −45.8 + 0.1262T < 0 for T < 362.9 K. At the threshold ΔG° = 0."]],
    ["cb",2,[6],
      ["Cân bằng tạo CO₂","CO₂ equilibrium"],
      ["2CO + O₂ ⇌ 2CO₂ (khí), ΔH° = −565,96 kJ, Kc = 5,1. Ban đầu có CO 0,02 M và O₂ 0,01 M. Tính nồng độ cân bằng và chọn nhiệt độ, áp suất để tăng lượng CO₂.","2CO + O₂ ⇌ 2CO₂ (gases), ΔH° = −565.96 kJ, Kc = 5.1. Start with 0.02 M CO and 0.01 M O₂. Find equilibrium concentrations and conditions favouring CO₂."],
      ["Gọi x M là lượng O₂ đã phản ứng trên mỗi lít. Kc = (2x)²/[(0,02−2x)²(0,01−x)] = 5,1. Nghiệm 0 < x < 0,01 là 0,001706. CO còn 0,01659 M, O₂ còn 0,008294 M, CO₂ đạt 0,003412 M. Hạ nhiệt độ vì tỏa nhiệt, nén tăng áp vì số mol khí giảm từ 3 xuống 2.","Let x M be O₂ consumed. Kc = (2x)²/[(0.02−2x)²(0.01−x)] = 5.1. The root in (0, 0.01) is 0.001706. CO, O₂ and CO₂ reach 0.01659, 0.008294 and 0.003412 M. Cool the exothermic system and compress it because gas moles decrease from 3 to 2."]],
    ["dk",2.5,[2],
      ["Phân hủy SO₂Cl₂","SO₂Cl₂ decomposition"],
      ["SO₂Cl₂ → SO₂ + Cl₂ có k = 2,2×10⁻⁵ s⁻¹ ở 320 °C. Sau bao lâu 23% SO₂Cl₂ đã phân hủy?","SO₂Cl₂ → SO₂ + Cl₂ has k = 2.2×10⁻⁵ s⁻¹ at 320 °C. How long does 23% decomposition take?"],
      ["Đơn vị s⁻¹ cho biết phản ứng bậc một. Phần còn lại là 1 − 0,23 = 0,77. Từ C/C₀ = exp(−kt), t = −ln(0,77)/(2,2×10⁻⁵) ≈ 11 880 s ≈ 3,30 giờ.","The unit s⁻¹ indicates first order. The fraction remaining is 0.77. From C/C₀ = exp(−kt), t = −ln(0.77)/(2.2×10⁻⁵) ≈ 11,880 s ≈ 3.30 h."]],
    ["ab",4,[2],
      ["NH₄Cl và kết tủa PbI₂","NH₄Cl and PbI₂ precipitation"],
      ["Tính pH NH₄Cl 0,1 M với Kb(NH₃) = 1,8×10⁻⁵. Trộn hai thể tích bằng nhau Pb(NO₃)₂ 0,02 M và NaI 0,01 M. PbI₂ có kết tủa khi Ksp = 1,35×10⁻⁸ không?","Find the pH of 0.1 M NH₄Cl given Kb(NH₃) = 1.8×10⁻⁵. Mix equal volumes of 0.02 M Pb(NO₃)₂ and 0.01 M NaI. Does PbI₂ precipitate if Ksp = 1.35×10⁻⁸?"],
      ["Ở 25 °C, Ka(NH₄⁺) = 10⁻¹⁴/Kb = 5,56×10⁻¹⁰. [H⁺] ≈ √(0,1Ka) = 7,45×10⁻⁶ M nên pH ≈ 5,13. Sau trộn mỗi nồng độ giảm một nửa. Q = [Pb²⁺][I⁻]² = 0,01×0,005² = 2,5×10⁻⁷ > Ksp, có kết tủa.","At 25 °C, Ka(NH₄⁺) = 10⁻¹⁴/Kb = 5.56×10⁻¹⁰. [H⁺] ≈ √(0.1Ka) = 7.45×10⁻⁶ M, pH ≈ 5.13. Mixing halves both concentrations. Q = [Pb²⁺][I⁻]² = 0.01×0.005² = 2.5×10⁻⁷ > Ksp, so PbI₂ precipitates."]],
    ["dh",3,[2],
      ["Điện cực bạc và pin hiđro","Silver and hydrogen cell"],
      ["Ag trong dung dịch AgCl bão hòa ở 25 °C, Ksp = 1,6×10⁻¹⁰, E°(Ag⁺/Ag) = 0,80 V. Tính thế khử, ghép với điện cực hiđro chuẩn. Viết sơ đồ, phản ứng, tính suất điện động và hằng số cân bằng.","Ag in saturated AgCl at 25 °C, Ksp = 1.6×10⁻¹⁰, E°(Ag⁺/Ag) = 0.80 V. Find the reduction potential, pair with a standard hydrogen electrode, give cell notation, reaction, emf and equilibrium constant."],
      ["[Ag⁺] = √Ksp = 1,265×10⁻⁵ M. E = 0,80 + 0,05916 lg[Ag⁺] = 0,510 V. Bạc là catot. Pt | H₂(1 bar) | H⁺(a=1) ‖ Ag⁺(bão hòa) | Ag. Suất điện động = 0,510 − 0 = 0,510 V. Với H₂ + 2Ag⁺ ⇌ 2H⁺ + 2Ag, lg K = 2×0,80/0,05916 nên K ≈ 1,11×10²⁷. Nếu viết với 2AgCl rắn thay 2Ag⁺ và thêm 2Cl⁻ ở phải, K mới = K(Ksp)² ≈ 2,85×10⁷.","[Ag⁺] = √Ksp = 1.265×10⁻⁵ M. E = 0.80 + 0.05916 log[Ag⁺] = 0.510 V. Silver is the cathode. Pt | H₂(1 bar) | H⁺(a=1) ‖ Ag⁺(sat.) | Ag. Emf = 0.510 V. For H₂ + 2Ag⁺ ⇌ 2H⁺ + 2Ag, log K = 2×0.80/0.05916, so K ≈ 1.11×10²⁷. Replacing 2Ag⁺ with 2AgCl(s) and adding 2Cl⁻ to the right gives K′ = K(Ksp)² ≈ 2.85×10⁷."]],
    ["dk",3,[2,7],
      ["Áp suất sau 19,7 phút","Pressure after 19.7 min"],
      ["Ban đầu chỉ có CH₃CHO ở 750 K, phân hủy bậc một thành hai khí. Áp suất tổng từ 212,5 lên 255,0 mmHg sau 19,7 phút. Tìm k, chu kỳ bán hủy và Ea nếu k ở 850 K là 0,724 phút⁻¹.","Pure CH₃CHO at 750 K decomposes by first-order kinetics into two gases. Total pressure rises from 212.5 to 255.0 mmHg in 19.7 min. Find k, half-life and Ea if k at 850 K is 0.724 min⁻¹."],
      ["Ảnh ghi CH₄ + CO₂, không bảo toàn O. Dùng CH₄ + CO như câu 20. Ở T, V cố định, 1 mol thành 2 mol nên áp suất riêng còn 2P₀ − P = 170 mmHg. k = ln(212,5/170)/19,7 = 0,01133 phút⁻¹. t½ = ln2/k = 61,2 phút. Ea = 8,314 ln(0,724/k)/(1/750 − 1/850) ≈ 220,4 kJ/mol sau đổi đơn vị.","The printed CH₄ + CO₂ violates oxygen balance. Use CH₄ + CO as in Q20. At constant T and V, one mole gives two, so remaining partial pressure is 2P₀ − P = 170 mmHg. k = ln(212.5/170)/19.7 = 0.01133 min⁻¹. t½ = ln2/k = 61.2 min. Ea = 8.314 ln(0.724/k)/(1/750 − 1/850) ≈ 220.4 kJ/mol after unit conversion."]],
    ["ab",4,[7],
      ["Natri axetat và Mg(OH)₂","Sodium acetate and Mg(OH)₂"],
      ["Tính pH CH₃COONa 0,02 M với Ka = 1,75×10⁻⁵ của axit axetic. Trộn thể tích bằng nhau MgSO₄ 0,05 M và NaOH 0,01 M. Mg(OH)₂ có kết tủa không nếu Ksp = 1,5×10⁻¹¹?","Find the pH of 0.02 M CH₃COONa given acetic acid Ka = 1.75×10⁻⁵. Mix equal volumes of 0.05 M MgSO₄ and 0.01 M NaOH. Does Mg(OH)₂ precipitate if Ksp = 1.5×10⁻¹¹?"],
      ["Ở 25 °C, Kb = 10⁻¹⁴/Ka = 5,71×10⁻¹⁰. [OH⁻] ≈ √(0,02Kb) = 3,38×10⁻⁶ M. pH = 14 + lg[OH⁻] ≈ 8,53. Sau pha loãng, Q = 0,025×0,005² = 6,25×10⁻⁷ > Ksp nên kết tủa Mg(OH)₂.","At 25 °C, Kb = 10⁻¹⁴/Ka = 5.71×10⁻¹⁰. [OH⁻] ≈ √(0.02Kb) = 3.38×10⁻⁶ M. pH = 14 + log[OH⁻] ≈ 8.53. After dilution Q = 0.025×0.005² = 6.25×10⁻⁷ > Ksp, so Mg(OH)₂ precipitates."]],
    ["dk",3,[7],
      ["Áp suất sau 8,6 phút","Pressure after 8.6 min"],
      ["CH₃CHO tinh khiết phân hủy bậc một ở 750 K. Áp suất tổng tăng từ 212,5 lên 233,7 mmHg sau 8,6 phút. Tính k, t½ và k ở 850 K nếu Ea = 216,4 kJ/mol.","Pure CH₃CHO decomposes by first-order kinetics at 750 K. Total pressure rises from 212.5 to 233.7 mmHg in 8.6 min. Find k, t½ and k at 850 K given Ea = 216.4 kJ/mol."],
      ["Như câu 6, ảnh ghi CO₂ thay vì CO. Với CH₃CHO → CH₄ + CO ở T, V cố định, áp suất CH₃CHO = 425 − 233,7 = 191,3 mmHg. k = ln(212,5/191,3)/8,6 = 0,01222 phút⁻¹. t½ = ln2/k = 56,72 phút. k₂ = k exp[(216400/8,314)(1/750 − 1/850)] ≈ 0,725 phút⁻¹.","As in Q6, CO₂ is printed instead of CO. For CH₃CHO → CH₄ + CO at fixed T and V, CH₃CHO pressure is 425 − 233.7 = 191.3 mmHg. k = ln(212.5/191.3)/8.6 = 0.01222 min⁻¹. t½ = ln2/k = 56.72 min. k₂ = k exp[(216400/8.314)(1/750 − 1/850)] ≈ 0.725 min⁻¹."]],
    ["cb",3.5,[8],
      ["Phân hủy NOCl","NOCl decomposition"],
      ["2NOCl ⇌ Cl₂ + 2NO (khí). Theo thứ tự NOCl, Cl₂, NO ở 298 K, ΔH°f = 51,71 / 0 / 90,37 và ΔG°f = 66,08 / 0 / 86,69 kJ/mol. Tìm ΔH°, ΔG°, chiều chuẩn. Ở 500 K, Kp = 0,0163, ban đầu chỉ có NOCl 1 atm. Tìm áp suất Cl₂ và cách đổi áp để tăng phân hủy.","2NOCl ⇌ Cl₂ + 2NO (gases). At 298 K for NOCl, Cl₂, NO, ΔH°f = 51.71 / 0 / 90.37 and ΔG°f = 66.08 / 0 / 86.69 kJ/mol. Find ΔH°, ΔG° and standard direction. At 500 K Kp = 0.0163, initially pure NOCl at 1 atm. Find Cl₂ pressure and the pressure change favouring decomposition."],
      ["ΔH° = 2(90,37−51,71) = 77,32 kJ/mol, thu nhiệt. ΔG° = 2(86,69−66,08) = 41,22 kJ/mol, ưu tiên chiều nghịch ở trạng thái chuẩn. Bình cứng, đặt pCl₂ = x atm. Khi đó pNO = 2x và pNOCl = 1−2x. Giải 4x³/(1−2x)² = 0,0163 với 0 < x < 0,5 được x = 0,13055 atm. Giảm áp bằng tăng thể tích ưu tiên phía 3 mol khí.","ΔH° = 2(90.37−51.71) = 77.32 kJ/mol, endothermic. ΔG° = 2(86.69−66.08) = 41.22 kJ/mol, reverse under standard conditions. At fixed volume let pCl₂ = x atm, pNO = 2x and pNOCl = 1−2x. Solve 4x³/(1−2x)² = 0.0163 for 0 < x < 0.5 to get x = 0.13055 atm. Expansion favours the three-mole side."]],
    ["cb",3.5,[8,5],
      ["Tổng hợp metanol","Methanol synthesis"],
      ["CO + 2H₂ ⇌ CH₃OH (khí). Theo thứ tự trên, nhiệt đốt cháy chuẩn = −282,99 / −285,8 / −763,86 và ΔG°f = −137,17 / 0 / −162,00 kJ/mol tại 298 K. Tính ΔH°, ΔG°, chiều chuẩn. Ở 550 K, Kc = 2,14, ban đầu chỉ CO và H₂ đều 1 M. Tìm nồng độ metanol và cách đổi áp để tăng hiệu suất.","CO + 2H₂ ⇌ CH₃OH (gases). In this order combustion enthalpies = −282.99 / −285.8 / −763.86 and ΔG°f = −137.17 / 0 / −162.00 kJ/mol at 298 K. Find ΔH°, ΔG° and standard direction. At 550 K Kc = 2.14, initially CO and H₂ only, both 1 M. Find methanol concentration and favourable pressure change."],
      ["Dùng nhiệt đốt cháy, lấy chất đầu trừ sản phẩm. ΔH° = −282,99 − 571,60 + 763,86 = −90,73 kJ/mol, tỏa nhiệt. ΔG° = −162 + 137,17 = −24,83 kJ/mol, thuận. Đặt x = [CH₃OH]. Giải x/[(1−x)(1−2x)²] = 2,14 với 0 < x < 0,5 được 0,28448 M. Nén tăng áp vì 3 mol khí tạo 1 mol.","For combustion data subtract products from reactants. ΔH° = −282.99 − 571.60 + 763.86 = −90.73 kJ/mol, exothermic. ΔG° = −162 + 137.17 = −24.83 kJ/mol, forward. With x = [CH₃OH], solve x/[(1−x)(1−2x)²] = 2.14 for 0 < x < 0.5 to get 0.28448 M. Compress because 3 gas moles become 1."]],
    ["kt",2,[5],
      ["Độ tan BaSO₄","BaSO₄ solubility"],
      ["Ksp(BaSO₄) = 10⁻¹⁰. Tìm độ tan ở 25 °C trong nước và trong BaCl₂ 0,1 M.","Ksp(BaSO₄) = 10⁻¹⁰. Find solubility at 25 °C in water and in 0.1 M BaCl₂."],
      ["Mỗi mol muối cho một mol mỗi ion. Trong nước s² = 10⁻¹⁰ nên s = 10⁻⁵ M. Trong BaCl₂, (0,1+s)s = 10⁻¹⁰, s ≈ 10⁻⁹ M vì s rất nhỏ so với 0,1 M.","One mole of each ion is released per mole of salt. In water s² = 10⁻¹⁰ gives s = 10⁻⁵ M. In BaCl₂, (0.1+s)s = 10⁻¹⁰, so s ≈ 10⁻⁹ M since s is negligible relative to 0.1 M."]],
    ["dk",2,[5],
      ["Bậc phản ứng ở 325 và 425 °C","Order at 325 and 425 °C"],
      ["A + B → C + D. Tại 325 và 425 °C, k lần lượt là 0,5 và 1,3 L mol⁻¹ s⁻¹. Tìm bậc phản ứng và Ea.","A + B → C + D. At 325 and 425 °C, k is 0.5 and 1.3 L mol⁻¹ s⁻¹ respectively. Find the order and Ea."],
      ["Đơn vị k là M⁻¹ s⁻¹, suy ra bậc tổng 2, chưa biết từng bậc riêng. Đổi sang kelvin. Ea = 8,314 ln(1,3/0,5)/(1/598,15 − 1/698,15) = 33 175 J/mol ≈ 33,17 kJ/mol.","The unit M⁻¹ s⁻¹ gives overall order 2, not individual orders. Convert to kelvin. Ea = 8.314 ln(1.3/0.5)/(1/598.15 − 1/698.15) = 33,175 J/mol ≈ 33.17 kJ/mol."]],
    ["nh",2.5,[3],
      ["Nhiệt phân MgO","MgO decomposition"],
      ["MgO(r) → Mg(r) + ½O₂(k). ΔH°f(MgO) = −601,7 kJ/mol. Theo thứ tự trên S° = 26,9 / 32,7 / 205,1 và Cp = 37,2 / 24,8 / 29,4 J/(mol·K). Xét ΔG° ở 25 °C và tính ΔH° ở 670 °C.","MgO(s) → Mg(s) + ½O₂(g). ΔH°f(MgO) = −601.7 kJ/mol. In order S° = 26.9 / 32.7 / 205.1 and Cp = 37.2 / 24.8 / 29.4 J/(mol·K). Evaluate ΔG° at 25 °C and ΔH° at 670 °C."],
      ["ΔH°₂₉₈ = 601,7 kJ/mol. ΔS° = 32,7 + 205,1/2 − 26,9 = 108,35 J/(mol·K). ΔG° = 601,7 − 298×0,10835 = 569,41 kJ/mol, không tự diễn biến thuận ở trạng thái chuẩn. ΔCp = 24,8 + 14,7 − 37,2 = 2,3 J/(mol·K). Giữ pha như đề, bỏ qua chuyển pha và coi Cp không đổi, ΔH° ≈ 601,7 + 0,0023×645 = 603,18 kJ/mol.","ΔH°₂₉₈ = 601.7 kJ/mol. ΔS° = 32.7 + 205.1/2 − 26.9 = 108.35 J/(mol·K). ΔG° = 601.7 − 298×0.10835 = 569.41 kJ/mol, not spontaneous forward at standard conditions. ΔCp = 24.8 + 14.7 − 37.2 = 2.3 J/(mol·K). Assuming constant Cp and no phase changes as in the data, ΔH° ≈ 601.7 + 0.0023×645 = 603.18 kJ/mol."]],
    ["kt",2,[3],
      ["Độ tan PbCrO₄","PbCrO₄ solubility"],
      ["Ở 25 °C, Ksp(PbCrO₄) = 1,34×10⁻⁷ theo đề. Tìm độ tan trong nước và trong Pb(NO₃)₂ 0,1 M.","At 25 °C use the given Ksp(PbCrO₄) = 1.34×10⁻⁷. Find solubility in water and in 0.1 M Pb(NO₃)₂."],
      ["Trong nước [Pb²⁺] = [CrO₄²⁻] = s. Suy ra s = √Ksp = 3,66×10⁻⁴ M. Trong dung dịch có ion chung Pb²⁺, (0,1+s)s = Ksp nên s ≈ Ksp/0,1 = 1,34×10⁻⁶ M.","In water [Pb²⁺] = [CrO₄²⁻] = s. Thus s = √Ksp = 3.66×10⁻⁴ M. With common Pb²⁺, (0.1+s)s = Ksp, giving s ≈ Ksp/0.1 = 1.34×10⁻⁶ M."]],
    ["dk",2,[4],
      ["Arrhenius ở 30 và 40 °C","Arrhenius at 30 and 40 °C"],
      ["A + B → C + D. Tại 30 và 40 °C, k lần lượt là 5,43×10⁻⁸ và 2,43×10⁻⁷ L mol⁻¹ s⁻¹. Tìm bậc và Ea.","A + B → C + D. At 30 and 40 °C, k is 5.43×10⁻⁸ and 2.43×10⁻⁷ L mol⁻¹ s⁻¹. Find order and Ea."],
      ["Đơn vị M⁻¹ s⁻¹ suy ra bậc tổng 2. T₂ > T₁ và k₂ > k₁ nên Ea dương. Ea = 8,314 ln(24,3/5,43)/(1/303,15 − 1/313,15) ≈ 118 274 J/mol = 118,27 kJ/mol.","The unit M⁻¹ s⁻¹ implies overall order 2. T₂ > T₁ and k₂ > k₁ give positive Ea. Ea = 8.314 ln(24.3/5.43)/(1/303.15 − 1/313.15) ≈ 118,274 J/mol = 118.27 kJ/mol."]],
    ["cb",2.5,[4],
      ["Cân bằng Haber","Haber equilibrium"],
      ["N₂ + 3H₂ ⇌ 2NH₃ (khí), ΔH° = −92 kJ/mol. Tại 450 °C, Kp = 4,5×10⁻⁵. Bình kín 10 L có 1 mol N₂ và 3 mol H₂, có xúc tác. Tìm nồng độ cân bằng và ảnh hưởng của nhiệt độ, áp suất.","N₂ + 3H₂ ⇌ 2NH₃ (gases), ΔH° = −92 kJ/mol. At 450 °C, Kp = 4.5×10⁻⁵. A sealed 10 L vessel initially contains 1 mol N₂ and 3 mol H₂ with catalyst. Find equilibrium concentrations and effects of temperature and pressure."],
      ["Δn = −2 nên Kc = Kp(RT)² ≈ 0,15845 với R = 0,082057 L·atm/(mol·K), T = 723,15 K. Gọi x M là N₂ đã phản ứng. Giải 4x²/[27(0,1−x)⁴] = 0,15845 được x = 0,008633 M. N₂ còn 0,09137 M, H₂ còn 0,2741 M và NH₃ là 0,01727 M. Hạ nhiệt độ và tăng áp ưu tiên chiều tỏa nhiệt, giảm số mol khí. Xúc tác không đổi cân bằng.","Δn = −2 gives Kc = Kp(RT)² ≈ 0.15845 using R = 0.082057 L·atm/(mol·K), T = 723.15 K. Let x M of N₂ react. Solve 4x²/[27(0.1−x)⁴] = 0.15845 for x = 0.008633 M. N₂, H₂ and NH₃ reach 0.09137, 0.2741 and 0.01727 M. Cooling and compression favour the exothermic side with fewer gas moles. Catalysts do not shift equilibrium."]],
    ["en",3.5,[4,10],
      ["Oxi hóa anđehit","Aldehyde oxidation"],
      ["CH₃CHO(k) + ½O₂(k) ⇌ CH₃COOH(l). Theo thứ tự trên ΔH°f = −166,35 / 0 / −484,20 kJ/mol, S° = 265,70 / 205,03 / 159,80 J/(mol·K). Tính ΔH°, ΔS° ở 298 K, coi không đổi. Tìm ΔG°, K và nhận xét chiều phản ứng ở 310 K.","CH₃CHO(g) + ½O₂(g) ⇌ CH₃COOH(l). In order ΔH°f = −166.35 / 0 / −484.20 kJ/mol, S° = 265.70 / 205.03 / 159.80 J/(mol·K). Find ΔH° and ΔS° at 298 K, assumed constant. Find ΔG°, K and discuss direction at 310 K."],
      ["ΔH° = −484,20 + 166,35 = −317,85 kJ/mol. ΔS° = 159,80 − 265,70 − 205,03/2 = −208,415 J/(mol·K). ΔG°₃₁₀ = −317,85 + 310×0,208415 ≈ −253,24 kJ/mol. K = exp(253241,35/(8,314×310)) ≈ 4,70×10⁴². Tạo axit rất thuận lợi về nhiệt động ở điều kiện chuẩn. Trong cơ thể, chiều thực còn tùy hoạt độ và tốc độ phụ thuộc enzyme.","ΔH° = −484.20 + 166.35 = −317.85 kJ/mol. ΔS° = 159.80 − 265.70 − 205.03/2 = −208.415 J/(mol·K). ΔG°₃₁₀ = −317.85 + 310×0.208415 ≈ −253.24 kJ/mol. K = exp(253241.35/(8.314×310)) ≈ 4.70×10⁴². Acid formation is thermodynamically favoured under standard conditions. Actual direction depends on activities and biological rates depend on enzymes."]],
    ["dk",2.5,[10],
      ["Hệ số nhiệt độ","Temperature coefficient"],
      ["Ở 20 và 25 °C, k lần lượt là 5,1 và 5,6 phút⁻¹. Xác định bậc, Ea và hệ số nhiệt độ cho mỗi 10 °C.","At 20 and 25 °C, k is 5.1 and 5.6 min⁻¹. Find order, Ea and the temperature coefficient per 10 °C."],
      ["Đơn vị phút⁻¹ cho bậc một. Ea = 8,314 ln(5,6/5,1)/(1/293,15 − 1/298,15) ≈ 13 592 J/mol. Với cùng nồng độ và coi hệ số không đổi, γ = (5,6/5,1)^(10/5) ≈ 1,206.","The unit min⁻¹ gives first order. Ea = 8.314 ln(5.6/5.1)/(1/293.15 − 1/298.15) ≈ 13,592 J/mol. At equal concentrations with a constant coefficient, γ = (5.6/5.1)^(10/5) ≈ 1.206."]],
    ["ab",2,[10],
      ["NH₄NO₃ và độ tan trong đệm","NH₄NO₃ and solubility in a buffer"],
      ["Ở 25 °C tính pH NH₄NO₃ 0,1 M với pKb(NH₃) = 4,75. Tính độ tan Pb(OH)₂ trong đệm pH = 12, Ksp = 1,4×10⁻²⁰.","At 25 °C find the pH of 0.1 M NH₄NO₃ given pKb(NH₃) = 4.75. Find Pb(OH)₂ solubility in a pH 12 buffer, Ksp = 1.4×10⁻²⁰."],
      ["pKa(NH₄⁺) = 14 − 4,75 = 9,25. Với axit yếu pH ≈ (9,25 − lg 0,1)/2 = 5,125. Đệm giữ [OH⁻] = 10⁻² M. Bỏ qua tạo phức, s = [Pb²⁺] = Ksp/[OH⁻]² = 1,4×10⁻¹⁶ M.","pKa(NH₄⁺) = 14 − 4.75 = 9.25. For a weak acid pH ≈ (9.25 − log 0.1)/2 = 5.125. The buffer fixes [OH⁻] = 10⁻² M. Neglecting complex formation, s = [Pb²⁺] = Ksp/[OH⁻]² = 1.4×10⁻¹⁶ M."]],
    ["dk",2,[1],
      ["Tốc độ đầu của CH₃CHO","Initial rates for CH₃CHO"],
      ["CH₃CHO → CH₄ + CO. Ở 480 °C, ba nồng độ đầu (M) là 1,75×10⁻³ / 3,50×10⁻³ / 7,00×10⁻³ với tốc độ (M/s) 2,06×10⁻¹¹ / 8,24×10⁻¹¹ / 3,30×10⁻¹⁰. Ở 525 °C, 3,50×10⁻³ M cho 1,26×10⁻¹⁰ M/s. Tìm bậc, k, luật tốc độ ở 480 °C và t½ của thí nghiệm 2.","CH₃CHO → CH₄ + CO. At 480 °C initial concentrations (M) 1.75×10⁻³ / 3.50×10⁻³ / 7.00×10⁻³ give rates (M/s) 2.06×10⁻¹¹ / 8.24×10⁻¹¹ / 3.30×10⁻¹⁰. At 525 °C, 3.50×10⁻³ M gives 1.26×10⁻¹⁰ M/s. Find order, k and rate law at 480 °C and half-life for run 2."],
      ["Dòng dẫn ghi 25 và 50 °C, dùng bảng và yêu cầu 480 °C. So hai lần đầu, tăng đôi nồng độ làm tốc độ gấp 4, suy ra bậc 2. v = k[CH₃CHO]². k = 8,24×10⁻¹¹/(0,0035)² = 6,73×10⁻⁶ L/(mol·s). t½ = 1/(kC₀) ≈ 4,25×10⁷ s. Không ghép hai nhiệt độ để tìm bậc.","The introduction says 25 and 50 °C. Use the table and requested 480 °C. Doubling concentration quadruples the rate in runs 1 and 2, giving order 2. v = k[CH₃CHO]². k = 8.24×10⁻¹¹/(0.0035)² = 6.73×10⁻⁶ L/(mol·s). t½ = 1/(kC₀) ≈ 4.25×10⁷ s. Compare runs at the same temperature."]],
  ];
  const list=rows.map(([t,points,images,title,q,a],i)=>{
    const no=i+1, source=images.map(k=>pics[k]).join(' + ');
    return {id:'de'+String(no).padStart(2,'0'),t,min:Math.ceil(points*4),
      n:pair('Đề thi · Câu '+no+' · '+title[0],'Exam · Q'+no+' · '+title[1]),
      s:pair('Câu '+no+' · '+points+' điểm · Lời giải tự soạn · Trang 1 · '+source,'Q'+no+' · '+points+' points · App solution · Page 1 · '+source),
      q:pair(...q),a:pair(...a)};
  });
  STUDY.essay('BDHHDC',list);
  C.files.anh=['CH1019E · 9 JPG',9];
  const qs=list.map((e,i)=>[e.id,rows[i][1]]);
  const about=pair('Thời gian do app gợi ý. Giữ điểm từng câu trên ảnh, quy kết quả về thang 10. Lời giải tự soạn.','Suggested time. Original question weights, total scaled to 10. Solutions by the app.');
  C.papers.push({id:'anh20',name:pair('Bộ câu hỏi thi · Câu 1–20','Exam collection · Q1–20'),min:218,about,f:'anh',qs});
  for(let i=0;i<20;i+=4) C.papers.push({id:'anh'+(i+1),own:1,
    name:pair('Luyện đề ảnh · Câu '+(i+1)+'–'+(i+4),'Photo practice · Q'+(i+1)+'–'+(i+4)),
    min:list.slice(i,i+4).reduce((s,e)=>s+e.min,0),about,qs:qs.slice(i,i+4)});
  for(const [id,n,hook] of [
    ['dk',pair('Đề thi: Động học hóa học','Exam: Chemical kinetics'),pair('Đọc đơn vị của k trước. Chỉ so sánh tốc độ đầu ở cùng nhiệt độ.','Read the units of k first. Compare initial rates only at the same temperature.')],
    ['dh',pair('Đề thi: Điện hóa học','Exam: Electrochemistry'),pair('Từ độ tan tìm nồng độ ion, từ nồng độ tìm thế điện cực.','Use solubility to get the ion concentration, then calculate electrode potential.')]
  ]){
    C.files[id]=[pics[2],1];
    C.topics.push({id,n,min:20,read:[[[id,1]]]});
    C.les[id]={hook,p:[]};
  }
  const sym=(f,v,e,u)=>[f,pair(v,e),u];
  const rate=[sym('k','hằng số tốc độ','rate constant','s⁻¹, min⁻¹, L/(mol·s)'),sym('t','thời gian','time','s, min'),sym('C_0,C','nồng độ đầu và hiện tại','initial and current concentration','mol/L'),sym('t_{1/2}','chu kỳ bán hủy','half-life','s, min')];
  const temp=sym('T_1,T_2','nhiệt độ tuyệt đối','absolute temperatures','K');
  function add(t,id,n,f,w,sy){
    C.fml.push({t,id,n,f,w,v:'',sy,k:1});
    C.les[t].p.push({h:n,m:'$$'+f+'$$\n\n'+w,sy});
  }
  add('dk','dk1',pair('Phản ứng bậc một','First order'),String.raw`kt=\ln\frac{C_0}{C},\quad t_{1/2}=\frac{\ln 2}{k}`,pair('Câu 3, 6, 8. Khi một phân tử khí cho hai phân tử ở nhiệt độ và thể tích cố định, áp suất riêng còn lại bằng hai lần áp suất đầu trừ áp suất tổng.','Q3, 6, 8. For one gas molecule giving two at fixed temperature and volume, remaining partial pressure is twice initial pressure minus total pressure.'),rate);
  add('dk','dk2',pair('Phản ứng bậc hai của một chất','Second order in one reactant'),String.raw`v=kC^2,\quad t_{1/2}=\frac1{kC_0}`,pair('Câu 20. Nếu tăng gấp đôi nồng độ làm tốc độ tăng gấp bốn thì số mũ của nồng độ là 2.','Q20. If doubling concentration quadruples rate, the concentration exponent is 2.'),[...rate,sym('v','tốc độ phản ứng','reaction rate','mol/(L·s)')]);
  add('dk','dk3',pair('Phương trình Arrhenius','Arrhenius equation'),String.raw`\ln\frac{k_2}{k_1}=\frac{E_a}{R}(\frac1{T_1}-\frac1{T_2})`,pair('Câu 6, 8, 12, 15, 18. Đổi nhiệt độ sang kelvin, dùng hai hằng số tốc độ cùng đơn vị.','Q6, 8, 12, 15, 18. Use kelvin and matching rate constant units.'),[rate[0],temp,sym('E_a','năng lượng hoạt hóa','activation energy','J/mol'),sym('R','hằng số khí 8,314','gas constant 8.314','J/(mol·K)')]);
  add('dh','dh1',pair('Thế khử và cân bằng ở 25 °C','Reduction potential and equilibrium at 25 °C'),String.raw`E=E^o+0.05916\log[Ag^+],\quad \log K=\frac{n E^o_{cell}}{0.05916}`,pair('Câu 5. Với bạc, dùng nồng độ gần đúng thay hoạt độ. Lấy thế catot trừ thế anot. Tính K từ suất điện động chuẩn của đúng phản ứng.','Q5. Approximate silver activity by concentration. Subtract anode potential from cathode potential. Use standard emf for the chosen reaction to find K.'),[sym('E,E^o','thế khử thực và chuẩn','actual and standard reduction potentials','V'),sym('[Ag^+]','nồng độ ion bạc','silver ion concentration','mol/L'),sym('E^o_{cell}','suất điện động chuẩn','standard cell emf','V'),sym('n','số electron trao đổi','electron count',''),sym('K','hằng số cân bằng','equilibrium constant','')]);
  add('nh','nhExam',pair('Hiệu chỉnh nhiệt phản ứng','Correcting enthalpy for temperature'),String.raw`\Delta H_2=\Delta H_1+\Delta C_p(T_2-T_1)`,pair('Câu 13. Lấy tổng nhiệt dung sản phẩm trừ chất đầu theo hệ số. Chỉ áp dụng khi nhiệt dung coi như không đổi và không chuyển pha.','Q13. Subtract reactant heat capacities from products with coefficients. Assume constant heat capacities and no phase transitions.'),[C.sy.dH,temp,sym(String.raw`\Delta C_p`,'biến thiên nhiệt dung đẳng áp','change in constant-pressure heat capacity','kJ/(mol·K)')]);
  const groups={nh:[1,9,10,13,17],en:[1,9,10,13,17],cb:[2,9,10,16,17],ab:[4,7,19],kt:[4,5,7,11,14,19],dk:[3,6,8,12,15,18,20],dh:[5]};
  for(const [t,ns] of Object.entries(groups)){
    const nums=ns.join(', ');
    C.mx.t[t]=pair('Đề ảnh · Câu '+nums,'Exam photos · Q'+nums);
    C.les[t].p.push({h:pair('Luyện theo đề thi','Exam practice'),m:C.mx.t[t],drill:ns.map(n=>list[n-1].id)});
  }
})();
