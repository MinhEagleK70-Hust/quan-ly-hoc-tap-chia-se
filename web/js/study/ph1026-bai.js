/* PH1026: câu trắc nghiệm và bài tính. Đề thi nằm ở ph1026-de.js.
   Trắc nghiệm viết gọn [câu hỏi, đáp án đúng, sai, sai, sai, giải thích, mã hình nếu có]. App tự xáo thứ tự khi hiện. Câu mới thêm vào CUỐI danh sách. */
{
  const r = String.raw, Q = ([q, a, b, c, d, e, f]) => ({ q, a: [a, b, c, d], k: 0, e, ...(f && { f }) });
  const B = {
    mc: [
      ['Ba điện trở 6 Ω mắc nối tiếp. Điện trở tương đương là', '18 Ω', '2 Ω', '6 Ω', '9 Ω', 'Nối tiếp thì cộng thẳng: 6 + 6 + 6 = 18 Ω.'],
      ['Điện trở 6 Ω mắc song song với 3 Ω. Điện trở tương đương là', '2 Ω', '9 Ω', '4,5 Ω', '0,5 Ω', r`$\frac{6\cdot3}{6+3} = 2$ Ω. Song song thì luôn nhỏ hơn điện trở nhỏ nhất.`],
      ['Dòng 2 A chạy qua điện trở 5 Ω. Công suất tỏa nhiệt là', '20 W', '10 W', '2,5 W', '50 W', r`$P = I^2R = 4\cdot5 = 20$ W.`],
      [r`Pin có $\mathcal{E} = 12$ V, điện trở trong 1 Ω, nối với điện trở 5 Ω. Dòng điện là`, '2 A', '2,4 A', '12 A', '0,5 A', r`$I = \frac{\mathcal{E}}{R + r} = \frac{12}{6} = 2$ A. Quên cộng điện trở trong thì ra 2,4 A.`],
      [r`Pin có $\mathcal{E} = 12$ V, điện trở trong 1 Ω, đang cấp dòng 2 A. Hiệu điện thế giữa hai cực là`, '10 V', '12 V', '2 V', '14 V', r`$V_{ab} = \mathcal{E} - Ir = 12 - 2\cdot1 = 10$ V.`],
      ['Kéo dài một dây dẫn gấp đôi mà tiết diện giữ nguyên thì điện trở', 'tăng gấp đôi', 'giảm một nửa', 'không đổi', 'tăng gấp bốn', r`$R = \rho L/A$, $L$ gấp đôi thì $R$ gấp đôi.`],
      ['Hai điện trở khác nhau mắc song song thì luôn có cùng', 'hiệu điện thế', 'dòng điện', 'công suất', 'nhiệt tỏa ra', 'Chúng chung hai đầu nên cùng hiệu điện thế. Cùng dòng điện là khi mắc nối tiếp.', 'mach'],
      ['Đơn vị của điện trở suất là', 'Ω·m', 'Ω/m', 'Ω', 'Ω·m²', r`Từ $R = \rho L/A$ suy ra $\rho = RA/L$, đơn vị Ω·m²/m = Ω·m.`],
      ['Bóng đèn ghi 60 W, 120 V. Điện trở khi sáng bình thường là', '240 Ω', '2 Ω', '0,5 Ω', '7200 Ω', r`$R = V^2/P = 14400/60 = 240$ Ω.`],
      ['Mạch có R = 2 kΩ và C = 5 μF. Hằng số thời gian là', '10 ms', '10 s', '2,5 ms', '0,4 ms', r`$\tau = RC = 2000\cdot5\times10^{-6} = 0{,}01$ s = 10 ms.`],
      ['Suất điện động của pin là', 'năng lượng pin cấp cho mỗi culông điện tích', 'lực pin đẩy lên mỗi electron', 'số electron pin sinh ra mỗi giây', 'điện trở bên trong pin', 'Tên có chữ "động" nhưng nó không phải lực. Đơn vị là vôn, tức J/C.'],
    ],
    tu: [
      ['Tụ phẳng không khí, tăng khoảng cách hai bản gấp đôi thì điện dung', 'giảm một nửa', 'tăng gấp đôi', 'không đổi', 'giảm bốn lần', r`$C = \varepsilon_0A/d$, $d$ gấp đôi thì $C$ còn một nửa.`, 'tu'],
      ['Tụ 5 μF nối vào nguồn 12 V. Điện tích trên mỗi bản là', '60 μC', '2,4 μC', '17 μC', '720 μC', r`$Q = CV = 5\cdot12 = 60$ μC.`],
      ['Tụ 5 μF nối vào nguồn 12 V. Năng lượng của tụ là', '360 μJ', '720 μJ', '30 μJ', '60 μJ', r`$U = \frac12CV^2 = \frac12\cdot5\cdot144 = 360$ μJ. Quên $\frac12$ thì ra 720.`],
      ['Mật độ năng lượng của điện trường trong chân không là', r`$\frac12\varepsilon_0E^2$`, r`$\varepsilon_0E$`, r`$\frac12CV^2$`, r`$\sigma/\varepsilon_0$`, r`$\frac12CV^2$ là năng lượng của cả tụ, chưa chia thể tích.`],
      ['Hai tụ 4 μF và 6 μF mắc song song. Điện dung tương đương là', '10 μF', '2,4 μF', '24 μF', '5 μF', 'Tụ song song thì cộng thẳng, ngược với điện trở.'],
      ['Hai tụ 4 μF và 6 μF mắc nối tiếp. Điện dung tương đương là', '2,4 μF', '10 μF', '24 μF', '5 μF', r`$\frac{4\cdot6}{4+6} = 2{,}4$ μF.`],
      ['Hiệu điện thế trên một tụ tăng gấp đôi thì năng lượng của tụ', 'tăng gấp bốn', 'tăng gấp đôi', 'không đổi', 'tăng gấp tám', r`$U = \frac12CV^2$, có $V$ bình phương.`],
      ['Tụ đã sạc rồi tháo khỏi nguồn. Nhét chất điện môi K = 3 vào kín khoảng giữa thì hiệu điện thế', 'giảm 3 lần', 'tăng 3 lần', 'không đổi', 'giảm 9 lần', r`$Q$ không đổi, $C$ tăng 3 lần, nên $V = Q/C$ giảm 3 lần.`],
      ['Tụ vẫn nối với pin, nhét chất điện môi K vào thì', 'điện tích tăng K lần, hiệu điện thế giữ nguyên', 'điện tích giữ nguyên, hiệu điện thế giảm K lần', 'cả hai giữ nguyên', 'điện tích giảm K lần, hiệu điện thế giữ nguyên', 'Pin giữ V cố định. C tăng K lần thì Q = CV tăng K lần.'],
      ['Điện trường mạnh lên gấp 3 thì mật độ năng lượng', 'tăng 9 lần', 'tăng 3 lần', 'tăng 6 lần', 'không đổi', r`$u = \frac12\varepsilon_0E^2$ tỉ lệ với $E^2$.`],
      ['So với pin sạc, siêu tụ hơn ở chỗ', 'sạc và xả nhanh hơn nhiều', 'chứa nhiều năng lượng hơn trên mỗi kg', 'giữ hiệu điện thế không đổi khi xả', 'giữ điện được lâu hơn khi để không', 'Siêu tụ chỉ dồn điện tích lên bề mặt, không chờ phản ứng hóa học. Về mật độ năng lượng thì pin hơn.'],
      ['Ô nhớ DRAM phải được làm tươi liên tục vì', 'điện tích trên tụ rò dần', 'tụ bị nóng lên', 'transistor phải nghỉ', 'điện dung của tụ giảm dần', 'Tụ rất nhỏ, điện tích rò đi thì mất bit 1, nên phải nạp lại.'],
    ],
    mg: [
      ['Một proton đứng yên trong từ trường đều. Lực từ lên nó', 'bằng 0', 'hướng theo từ trường', 'vuông góc với từ trường', 'hướng ngược từ trường', r`$F = |q|vB\sin\varphi$, $v = 0$ nên $F = 0$.`, 'lorentz'],
      ['Một electron bay song song với đường sức từ trường đều. Nó sẽ', 'bay thẳng với tốc độ không đổi', 'bay theo vòng tròn', 'chậm dần', 'nhanh dần', r`$\vec v$ song song $\vec B$ thì $\sin\varphi = 0$, không có lực.`],
      ['Hạt bay tròn trong từ trường đều. Tốc độ tăng gấp đôi thì bán kính', 'tăng gấp đôi', 'giảm một nửa', 'không đổi', 'tăng gấp bốn', r`$r = \frac{mv}{|q|B}$ tỉ lệ với $v$.`],
      ['Từ trường đều không làm thay đổi đại lượng nào của hạt mang điện đang bay?', 'Động năng', 'Vectơ vận tốc', 'Hướng bay', 'Vectơ động lượng', 'Lực từ vuông góc vận tốc nên không sinh công. Tốc độ và động năng giữ nguyên, chỉ hướng thay đổi.'],
      [r`Proton ($q = 1{,}6\times10^{-19}$ C) bay với $v = 3\times10^5$ m/s vuông góc với từ trường 2 T. Lực từ là`, r`$9{,}6\times10^{-14}$ N`, r`$4{,}8\times10^{-14}$ N`, r`$9{,}6\times10^{-19}$ N`, '0 N', r`$F = qvB = 1{,}6\times10^{-19}\cdot3\times10^5\cdot2 = 9{,}6\times10^{-14}$ N.`],
      ['Ra xa một dây dẫn thẳng dài gấp đôi khoảng cách thì từ trường', 'giảm một nửa', 'giảm bốn lần', 'không đổi', 'tăng gấp đôi', r`$B = \frac{\mu_0I}{2\pi r}$ tỉ lệ nghịch với $r$, không phải $r^2$.`],
      ['Từ trường trong lòng ống dây dài phụ thuộc vào', 'dòng điện và số vòng trên mỗi mét', 'dòng điện và bán kính ống', 'bán kính và chiều dài ống', 'chỉ số vòng dây', r`$B = \mu_0nI$, không có bán kính.`],
      ['Hai dây song song có dòng điện cùng chiều thì', 'hút nhau', 'đẩy nhau', 'không tác dụng lên nhau', 'xoay vuông góc với nhau', 'Cùng chiều hút, ngược chiều đẩy. Ngược với điện tích.'],
      ['Trong máy khối phổ, hai ion có cùng điện tích và tốc độ. Ion nặng gấp đôi có bán kính quỹ đạo', 'lớn gấp đôi', 'nhỏ bằng một nửa', 'bằng nhau', 'lớn gấp bốn', r`$r = \frac{mv}{|q|B}$ tỉ lệ với $m$.`, 'khoi'],
      ['Dây dài 0,5 m có dòng 4 A đặt vuông góc với từ trường 0,2 T. Lực từ lên dây là', '0,4 N', '0,8 N', '10 N', '0,1 N', r`$F = ILB = 4\cdot0{,}5\cdot0{,}2 = 0{,}4$ N.`],
      ['Một người chạy cùng vận tốc với một điện tích đang bay trong từ trường. Người đó giải thích lực lên điện tích là do', 'điện trường', 'từ trường', 'trọng trường', 'không có lực nào', 'Với người này điện tích đứng yên nên lực từ bằng 0. Hạt vẫn bị lệch, vậy phải có điện trường.'],
      ['Đơn vị tesla bằng', 'N/(A·m)', 'N/C', 'V·m', 'A/m', r`Từ $F = ILB$ suy ra $B = F/(IL)$.`],
    ],
    nd: [
      ['Khí nhận 500 J nhiệt và sinh công 200 J. Nội năng của khí', 'tăng 300 J', 'tăng 700 J', 'giảm 300 J', 'tăng 200 J', r`$\Delta U = Q - W = 500 - 200 = 300$ J.`, 'so'],
      ['Khí lý tưởng giãn đẳng nhiệt thì', r`$\Delta U = 0$ và $Q = W$`, r`$Q = 0$ và $W = -\Delta U$`, r`$W = 0$ và $Q = \Delta U$`, r`$Q = 0$ và $\Delta U = 0$`, 'Nhiệt độ không đổi thì nội năng không đổi, nhiệt vào bao nhiêu sinh công bấy nhiêu.'],
      ['Quá trình đoạn nhiệt là quá trình', 'không trao đổi nhiệt với bên ngoài', 'có nhiệt độ không đổi', 'không sinh công', 'có áp suất không đổi', 'Đoạn nhiệt là cắt đường nhiệt, Q = 0. Nhiệt độ vẫn thay đổi.'],
      ['Nén đoạn nhiệt một khối khí thì nhiệt độ', 'tăng, vì công nén biến thành nội năng', 'giảm, vì khí mất nhiệt', 'không đổi, vì Q = 0', 'tăng, vì khí nhận nhiệt', r`$Q = 0$, $W < 0$ nên $\Delta U = -W > 0$.`],
      [r`Khí giãn ở áp suất không đổi $2\times10^5$ Pa từ 0,01 m³ lên 0,03 m³. Công khí sinh ra là`, '4000 J', '6000 J', '2000 J', '8000 J', r`$W = p(V_2 - V_1) = 2\times10^5\cdot0{,}02 = 4000$ J.`],
      ['Trên đồ thị p-V, qua cùng một điểm, đường đoạn nhiệt so với đường đẳng nhiệt thì', 'dốc hơn', 'thoải hơn', 'trùng nhau', 'luôn nằm ngang', 'Khi giãn đoạn nhiệt khí còn bị nguội nên áp suất tụt nhanh hơn.', 'pv'],
      ['Động cơ nhận 800 J từ nguồn nóng và thải 600 J mỗi chu trình. Hiệu suất là', '25%', '75%', '33%', '57%', r`$e = 1 - \frac{600}{800} = 0{,}25$.`],
      ['Máy Carnot chạy giữa 500 K và 300 K có hiệu suất', '40%', '60%', '67%', '25%', r`$e = 1 - \frac{300}{500} = 0{,}4$.`],
      ['Khí trong bình kín thể tích không đổi được đun nóng. Công khí sinh ra là', '0', 'bằng nhiệt nhận vào', 'bằng độ tăng nội năng', 'âm', 'Thể tích không đổi thì không đẩy được gì, W = 0.'],
      ['Định luật II nhiệt động lực học nói rằng một máy chạy theo chu trình không thể', 'biến hoàn toàn nhiệt nhận được thành công', 'sinh công từ nhiệt', 'thải nhiệt ra nguồn lạnh', 'có hiệu suất dưới 100%', 'Luôn phải thải bớt nhiệt cho nguồn lạnh.'],
      ['Làm mát khí giữa hai cấp nén giúp', 'giảm công cần để nén', 'tăng nhiệt độ khí ra', 'làm quá trình gần với đoạn nhiệt hơn', 'tăng nội năng của khí', 'Quá trình gần đẳng nhiệt hơn nên tốn ít công hơn.', 'nen'],
      ['Nội năng của một lượng khí lý tưởng chỉ phụ thuộc vào', 'nhiệt độ', 'thể tích', 'áp suất', 'hình dạng bình', r`$\Delta U = nC_V\Delta T$.`],
    ],
    kh: [
      ['Nhiệt độ tuyệt đối của khí tăng gấp đôi thì động năng tịnh tiến trung bình của phân tử', 'tăng gấp đôi', r`tăng $\sqrt2$ lần`, 'tăng gấp bốn', 'không đổi', r`$\frac12m\overline{v^2} = \frac32kT$, tỉ lệ thẳng với $T$.`],
      [r`Nhiệt độ tuyệt đối tăng gấp đôi thì $v_{rms}$`, r`tăng $\sqrt2$ lần`, 'tăng gấp đôi', 'tăng gấp bốn', 'không đổi', r`$v_{rms} = \sqrt{3RT/M}$, có căn.`],
      ['Thứ tự đúng của ba tốc độ trong phân bố Maxwell là', r`$v_{mp} < v_{avg} < v_{rms}$`, r`$v_{rms} < v_{avg} < v_{mp}$`, r`$v_{avg} < v_{mp} < v_{rms}$`, r`$v_{mp} < v_{rms} < v_{avg}$`, 'Hệ số lần lượt là 1,41; 1,60; 1,73.', 'maxwell'],
      ['Đỉnh của đường cong phân bố Maxwell ứng với', 'tốc độ có xác suất lớn nhất', 'tốc độ trung bình', 'tốc độ căn quân phương', 'tốc độ lớn nhất của phân tử', r`Đỉnh là $v_{mp}$, mp là most probable.`],
      ['Hiđro và oxi ở cùng nhiệt độ. Phân tử hiđro có', 'cùng động năng trung bình nhưng bay nhanh hơn', 'động năng trung bình lớn hơn', 'cùng tốc độ trung bình', 'động năng trung bình nhỏ hơn', 'Cùng T thì cùng động năng trung bình. Nhẹ hơn nên phải nhanh hơn.'],
      ['27 °C đổi sang Kelvin là', '300 K', '246 K', '27 K', '327 K', 'Cộng 273.'],
      ['Khí trong bình kín thể tích không đổi, nhiệt độ từ 300 K lên 600 K. Áp suất', 'tăng gấp đôi', 'giảm một nửa', 'không đổi', r`tăng $\sqrt2$ lần`, r`$pV = nRT$, $V$ và $n$ cố định thì $p$ tỉ lệ với $T$.`],
      ['Tăng nhiệt độ thì đường cong Maxwell', 'thấp xuống, bè ra và dịch sang phải', 'cao lên và hẹp lại', 'dịch sang trái', 'giữ nguyên hình dạng', 'Diện tích dưới đường cong không đổi, nên bè ra thì phải thấp xuống.'],
      ['Ở cùng nhiệt độ và cùng số phân tử trong mỗi mét khối, khí nào thoát qua lỗ nhỏ nhanh nhất?', 'Heli (4 g/mol)', 'Nitơ (28 g/mol)', 'Oxi (32 g/mol)', 'CO₂ (44 g/mol)', 'Nhẹ nhất thì bay nhanh nhất, nên heli được dùng để dò chỗ rò.', 'lo'],
      ['Theo mô hình động học, áp suất khí sinh ra do', 'phân tử va chạm với thành bình', 'phân tử đẩy nhau', 'phân tử hút thành bình', 'trọng lượng của khí', 'Va chạm đàn hồi với thành truyền động lượng cho thành.'],
      ['Câu nào không phải là giả thiết của mô hình khí lý tưởng?', 'Các phân tử luôn hút nhau mạnh', 'Va chạm là đàn hồi', 'Phân tử chuyển động hỗn loạn', 'Phân tử ở xa nhau so với kích thước của chúng', 'Mô hình coi như phân tử không tác dụng lực lên nhau, trừ lúc va chạm.'],
      [r`Số phân tử thoát qua lỗ nhỏ mỗi giây tỉ lệ với`, 'số phân tử trong mỗi mét khối nhân tốc độ trung bình', 'chỉ áp suất', 'khối lượng phân tử', 'bình phương nhiệt độ', r`$\Phi = \frac14nv_{avg}$.`],
    ],
    vd: [
      ['Điện trường bên trong vật dẫn ở cân bằng tĩnh điện', 'bằng 0', r`bằng $\sigma/\varepsilon_0$`, 'hướng ra ngoài', 'phụ thuộc hình dạng vật', 'Nếu khác 0 thì electron tự do còn chạy, chưa cân bằng.', 'vatdan'],
      [r`Điện trường ngay sát bên ngoài mặt vật dẫn có mật độ điện tích $\sigma$ là`, r`$\sigma/\varepsilon_0$`, r`$\sigma/2\varepsilon_0$`, '0', r`$\varepsilon_0\sigma$`, r`$\sigma/2\varepsilon_0$ là của tấm cách điện rất rộng, không phải vật dẫn.`, 'hop'],
      ['Điện tích thừa trên một vật dẫn cân bằng nằm ở', 'mặt ngoài', 'tâm vật', 'đều khắp thể tích', 'mặt trong của lỗ rỗng', 'Các điện tích cùng dấu đẩy nhau ra xa nhất có thể.'],
      ['Khoảng cách giữa hai điện tích điểm tăng gấp đôi thì lực giữa chúng', 'giảm bốn lần', 'giảm một nửa', 'không đổi', 'tăng gấp bốn', r`$F = k|q_1q_2|/r^2$.`],
      ['Điện trường cách điện tích điểm 2 nC một đoạn 0,3 m là', '200 N/C', '60 N/C', '2000 N/C', '20 N/C', r`$E = \frac{9\times10^9\cdot2\times10^{-9}}{0{,}09} = 200$ N/C.`],
      ['Mặt kín chứa điện tích +3q và −3q. Thông lượng điện trường qua mặt đó là', '0', r`$3q/\varepsilon_0$`, r`$6q/\varepsilon_0$`, r`$-3q/\varepsilon_0$`, 'Gauss chỉ quan tâm tổng điện tích bên trong, ở đây bằng 0.'],
      ['Tại mặt vật dẫn cân bằng, điện trường', 'vuông góc với mặt', 'song song với mặt', 'nghiêng 45° so với mặt', 'bằng 0', 'Nếu có thành phần song song thì điện tích sẽ trượt dọc theo mặt.'],
      ['Điện tích điểm ở tâm một mặt cầu. Tăng bán kính mặt cầu gấp đôi thì thông lượng qua mặt', 'không đổi', 'giảm bốn lần', 'tăng gấp bốn', 'tăng gấp đôi', 'Thông lượng chỉ phụ thuộc điện tích bên trong.'],
      ['Lồng Faraday che được điện trường ngoài vì', 'điện tích tự do phân bố lại và triệt tiêu điện trường bên trong', 'kim loại hấp thụ hết điện trường thành nhiệt', 'vỏ kim loại không có điện tích', 'không khí bên trong cách điện', 'Điện tích dồn về hai phía vỏ tạo điện trường ngược lại, tổng bên trong bằng 0.', 'long'],
      ['Electron đặt trong điện trường đều hướng sang phải sẽ bị đẩy', 'sang trái', 'sang phải', 'lên trên', 'không bị đẩy', r`$\vec F = q\vec E$ với $q < 0$ nên ngược chiều $\vec E$.`],
      ['Trên một vật dẫn tích điện có hình quả lê, điện trường mạnh nhất ở', 'đầu nhọn', 'đầu tù', 'bên trong', 'như nhau khắp mặt', 'Đầu nhọn có mật độ điện tích lớn hơn. Cột thu lôi dùng ý này.'],
      [r`Mặt vật dẫn có $\sigma = 8{,}85\times10^{-9}$ C/m². Điện trường sát mặt là`, '1000 V/m', '500 V/m', '100 V/m', '8,85 V/m', r`$E = \sigma/\varepsilon_0 = \frac{8{,}85\times10^{-9}}{8{,}85\times10^{-12}} = 1000$ V/m.`],
    ],
    dt: [
      ['Điện trường luôn chỉ về phía', 'điện thế giảm nhanh nhất', 'điện thế tăng nhanh nhất', 'điện thế không đổi', 'điện tích dương gần nhất', r`$\vec E = -\nabla V$, dấu trừ nghĩa là xuống dốc.`, 'doi'],
      ['Hai bản phẳng cách nhau 2 cm có hiệu điện thế 100 V. Điện trường giữa hai bản là', '5000 V/m', '50 V/m', '200 V/m', '2 V/m', r`$E = V/d = 100/0{,}02 = 5000$ V/m. Nhớ đổi cm sang m.`],
      [r`Điện thế $V(x) = 3x^2$ (V, x tính bằng m). Điện trường $E_x$ tại x = 2 m là`, '−12 V/m', '12 V/m', '−6 V/m', '−24 V/m', r`$E_x = -\frac{dV}{dx} = -6x = -12$ V/m.`],
      ['Ưu điểm của điện thế so với điện trường khi có nhiều điện tích là', 'cộng như số bình thường, không cần chiếu vectơ', 'luôn dương', 'không phụ thuộc khoảng cách', 'đo được bằng ampe kế', 'V là số, nên chỉ việc cộng lại.'],
      [r`Proton ($q = 1{,}6\times10^{-19}$ C) đi qua hiệu điện thế 100 V. Độ lớn công của lực điện là`, r`$1{,}6\times10^{-17}$ J`, r`$1{,}6\times10^{-21}$ J`, r`$6{,}25\times10^{20}$ J`, '100 J', r`$W = q\Delta V = 1{,}6\times10^{-19}\cdot100$.`],
      ['Công của lực điện khi điện tích đi dọc một mặt đẳng thế là', '0', 'dương', 'âm', 'tùy dấu điện tích', r`$W = -q\Delta V$, mà $\Delta V = 0$.`],
      ['Một khối kim loại ở cân bằng tĩnh điện thì điện thế', 'bằng nhau tại mọi điểm của nó', 'bằng 0 ở bên trong, khác 0 ở mặt', 'lớn nhất ở tâm', 'lớn nhất ở đầu nhọn', 'E = 0 bên trong nên V không đổi. Không đổi, chứ không phải bằng 0.'],
      ['Điện thế cách điện tích điểm 4 nC một đoạn 2 m là', '18 V', '9 V', '36 V', '72 V', r`$V = \frac{kq}{r} = \frac{9\times10^9\cdot4\times10^{-9}}{2} = 18$ V.`],
      ['Lớp oxit của transistor mỏng đi một nửa, điện áp giữ nguyên. Điện trường trong lớp oxit', 'tăng gấp đôi', 'giảm một nửa', 'không đổi', 'tăng gấp bốn', r`$E = V/d$.`, 'oxit'],
      ['Màn hình cảm ứng điện dung tìm vị trí ngón tay bằng cách đo', 'thay đổi điện dung tại chỗ chạm', 'điện thế của cơ thể', 'áp lực của ngón tay', 'nhiệt độ của ngón tay', 'Ngón tay là vật dẫn, lại gần làm điện dung chỗ đó thay đổi.'],
      ['Dùng chất có hằng số điện môi cao làm lớp cách điện của transistor để', 'làm lớp dày hơn mà vẫn giữ điện dung, bớt dòng rò', 'tăng điện trường trong lớp cách điện', 'làm lớp cách điện dẫn điện', 'giảm điện dung', r`$C = K\varepsilon_0A/d$, $K$ lớn thì $d$ được phép lớn.`],
      ['Lực điện sinh công dương lên một điện tích thì thế năng của nó', 'giảm', 'tăng', 'không đổi', 'bằng 0', r`$W = -\Delta U$.`],
    ],
    cu: [
      ['Trong vòng dây chỉ có suất điện động cảm ứng khi', 'từ thông qua vòng thay đổi', 'có từ trường mạnh qua vòng', 'vòng dây nằm yên trong từ trường đều', 'vòng dây có điện trở nhỏ', 'Từ trường mạnh mà không đổi thì vẫn không có gì.', 'thanh'],
      ['Cuộn 100 vòng, từ thông qua mỗi vòng đổi 0,02 Wb trong 0,5 s. Suất điện động trung bình là', '4 V', '0,04 V', '1 V', '100 V', r`$\mathcal{E} = N\frac{\Delta\Phi}{\Delta t} = 100\cdot\frac{0{,}02}{0{,}5} = 4$ V.`],
      ['Theo định luật Lenz, dòng cảm ứng có chiều sao cho nó', 'chống lại sự thay đổi từ thông', 'luôn ngược chiều từ trường ngoài', 'làm từ thông tăng thêm', 'cùng chiều với dòng điện sinh ra từ trường', 'Chống lại sự thay đổi, không phải chống lại từ trường.'],
      ['Thanh dài 0,5 m chạy 4 m/s vuông góc với từ trường 0,2 T. Suất điện động là', '0,4 V', '4 V', '0,1 V', '1,6 V', r`$\mathcal{E} = BLv = 0{,}2\cdot0{,}5\cdot4 = 0{,}4$ V.`],
      ['Đường sức của điện trường cảm ứng', 'là các vòng khép kín', 'đi từ điện tích dương sang âm', 'luôn là đường thẳng', 'không tồn tại nếu không có dây dẫn', 'Trường này sinh ra do từ trường thay đổi, không có điện tích để bắt đầu và kết thúc.', 'haitruong'],
      [r`Với điện trường tĩnh, $\oint\vec E\cdot d\vec l$ theo một vòng kín bằng`, '0', r`$-d\Phi_B/dt$`, r`$Q/\varepsilon_0$`, r`$\mu_0I$`, 'Trường tĩnh điện bảo toàn. Ba lựa chọn kia là Faraday, Gauss và Ampère.'],
      ['Phanh dòng Foucault biến động năng của tàu thành', 'nhiệt trong tấm kim loại', 'điện năng nạp vào pin', 'thế năng của tàu', 'năng lượng của nam châm', 'Nạp lại pin là phanh tái sinh.', 'phanh'],
      ['Ở tốc độ vừa phải, tốc độ tấm kim loại tăng gấp đôi thì lực phanh Foucault', 'tăng gấp đôi', 'không đổi', 'giảm một nửa', 'tăng gấp bốn', r`$F \propto B^2v$. Nếu $B$ gấp đôi thì lực mới gấp bốn.`],
      ['Từ thông qua vòng dây phẳng lớn nhất khi mặt phẳng vòng dây', 'vuông góc với từ trường', 'song song với từ trường', 'nghiêng 45°', 'nằm ngang', r`$\Phi = BA\cos\varphi$ với $\varphi$ là góc giữa $\vec B$ và pháp tuyến, lớn nhất khi pháp tuyến cùng hướng $\vec B$.`],
      ['Phanh Foucault không dừng hẳn được tàu vì', 'lực phanh giảm về 0 khi tốc độ nhỏ', 'nam châm mất từ tính khi phanh', 'tấm kim loại bị nóng', 'dòng Foucault đổi chiều', 'Không chạy thì từ thông không đổi, không có dòng xoáy.'],
      ['Không thể định nghĩa điện thế cho điện trường cảm ứng vì', 'công của nó phụ thuộc đường đi', 'nó quá yếu', 'nó không tác dụng lực lên điện tích', 'nó chỉ có trong kim loại', 'Trường không bảo toàn thì không gán được một giá trị V cho mỗi điểm.'],
      ['Đơn vị vêbe (Wb) bằng', 'T·m²', 'T/m²', 'V/s', 'A·m', r`$\Phi = BA$.`],
    ],
    rl: [
      ['So mạch RLC với vật nặng gắn lò xo, độ tự cảm L đóng vai trò của', 'khối lượng', 'độ cứng lò xo', 'hệ số cản', 'vị trí', 'L là quán tính của dòng điện.', 'doirlc'],
      ['Trong mạch RLC, phần tử làm mất năng lượng của dao động là', 'điện trở', 'cuộn cảm', 'tụ điện', 'cả cuộn cảm và tụ', r`$R$ biến năng lượng thành nhiệt $i^2R$. L và C chỉ giữ rồi trả lại.`],
      ['Tần số góc riêng của mạch LC là', r`$\frac{1}{\sqrt{LC}}$`, r`$\sqrt{LC}$`, r`$\frac{1}{LC}$`, r`$\frac{L}{R}$`, r`$L/R$ là hằng số thời gian của mạch RL.`],
      ['Điện dung tăng gấp bốn thì tần số riêng của mạch LC', 'giảm một nửa', 'giảm bốn lần', 'tăng gấp đôi', 'không đổi', r`$\omega_0 = 1/\sqrt{LC}$, có căn.`],
      ['Cuộn cảm 2 H có dòng 3 A chạy qua. Năng lượng của nó là', '9 J', '18 J', '6 J', '3 J', r`$U = \frac12LI^2 = \frac12\cdot2\cdot9 = 9$ J.`],
      ['Mạch cộng hưởng có Q cao thì', 'dải tần hẹp, chọn lọc tốt', 'dải tần rộng, phản ứng nhanh', 'tắt dao động rất nhanh', 'mất nhiều năng lượng mỗi chu kỳ', r`$Q = \omega_0/\Delta\omega$, Q lớn thì $\Delta\omega$ nhỏ.`, 'tatdan'],
      ['Tăng điện trở R của mạch RLC nối tiếp thì hệ số phẩm chất Q', 'giảm, dao động tắt nhanh hơn', 'tăng, dao động lâu hơn', 'không đổi', 'giảm, dao động lâu hơn', r`$Q = \omega_0L/R$.`],
      ['Tần số tăng gấp đôi thì cảm kháng của cuộn dây', 'tăng gấp đôi', 'giảm một nửa', 'không đổi', 'tăng gấp bốn', r`$X_L = \omega L$. Dung kháng thì ngược lại, giảm một nửa.`],
      [r`Mạch nối tiếp có R = 30 Ω, $X_L$ = 80 Ω, $X_C$ = 40 Ω. Tổng trở là`, '50 Ω', '150 Ω', '70 Ω', '30 Ω', r`$Z = \sqrt{30^2 + 40^2} = 50$ Ω.`],
      ['Khi mạch RLC nối tiếp cộng hưởng thì', r`$X_L = X_C$ và $Z = R$`, r`$X_L = R$`, r`$Z = 0$`, 'dòng điện nhỏ nhất', 'Hai phần kháng triệt tiêu, tổng trở nhỏ nhất, dòng lớn nhất.'],
      ['Sóng radio 100 MHz có bước sóng', '3 m', '0,3 m', '30 m', '300 m', r`$\lambda = c/f = \frac{3\times10^8}{10^8} = 3$ m.`],
      ['Hằng số thời gian của mạch gồm cuộn cảm L và điện trở R là', r`$L/R$`, r`$R/L$`, r`$LR$`, r`$1/\sqrt{LR}$`, 'Cuộn cảm càng lớn thì dòng tăng càng chậm, R càng lớn thì càng nhanh ổn định.'],
    ],
  };
  for (const [t, L] of Object.entries(B)) STUDY.quiz('PH1026', t, L.map(Q));

  /* Bài tính. Bài có số kiểu 24.51(51) là bài trong Assignment.pdf, đề dịch gọn lại. a viết theo khung: đề cho gì, công thức, thay số, đáp số. */
  const as = (n, p) => ({ s: `Phiếu bài tập, bài ${n}`, g: ['bt', p, p] }), own = { s: 'Bài app tự soạn' };
  STUDY.essay('PH1026', [
    { id: 'mc-1', t: 'mc', n: 'Điện trở trong và suất điện động của pin', min: 12, ...as('25.65(69)', 8),
      q: r`Hiệu điện thế giữa hai cực của một pin là **8,4 V** khi pin phát dòng 1,50 A (dòng trong pin đi từ cực âm sang cực dương). Khi dòng 3,50 A chạy **ngược lại** thì hiệu điện thế là **9,4 V**.

a) Tìm điện trở trong.

b) Tìm suất điện động.`,
      a: r`**Công thức.** Pin phát điện: $V = \mathcal{E} - Ir$. Pin đang được sạc (dòng ngược): $V = \mathcal{E} + Ir$.

**Thay số.**
- $8{,}4 = \mathcal{E} - 1{,}50r$
- $9{,}4 = \mathcal{E} + 3{,}50r$

**a)** Trừ hai dòng: $1{,}0 = 5{,}0r$, vậy $r = 0{,}20$ Ω.

**b)** $\mathcal{E} = 8{,}4 + 1{,}50\cdot0{,}20 = 8{,}7$ V.` },
    { id: 'mc-2', t: 'mc', n: 'Điện trở suất của dây dẫn', min: 10, ...as('25.53(57)', 8),
      q: r`Dây dẫn tiết diện tròn, **đường kính** 2,50 mm, dài 14,0 m, điện trở 0,104 Ω.

a) Tìm điện trở suất.

b) Điện trường trong dây là 1,28 V/m. Tìm dòng điện.`,
      a: r`**a)** Công thức $R = \dfrac{\rho L}{A}$, suy ra $\rho = \dfrac{RA}{L}$.

Bán kính là $1{,}25\times10^{-3}$ m, nên $A = \pi r^2 = 4{,}91\times10^{-6}$ m².

$\rho = \dfrac{0{,}104\cdot4{,}91\times10^{-6}}{14{,}0} = 3{,}65\times10^{-8}$ Ω·m.

**b)** Hiệu điện thế hai đầu dây: $V = EL = 1{,}28\cdot14{,}0 = 17{,}9$ V. Dòng: $I = \dfrac VR = \dfrac{17{,}9}{0{,}104} \approx 172$ A.` },
    { id: 'tu-1', t: 'tu', n: 'Tụ phẳng nối pin 12 V', min: 12, ...as('24.51(51)', 7),
      q: r`Tụ phẳng không khí có hai bản **vuông cạnh 16 cm**, cách nhau 9,4 mm, nối với pin 12 V. Tìm:

a) điện dung,

b) điện tích trên mỗi bản,

c) điện trường giữa hai bản,

d) năng lượng của tụ.`,
      a: r`**Đổi đơn vị trước.** $A = 0{,}16^2 = 0{,}0256$ m², $d = 9{,}4\times10^{-3}$ m.

**a)** $C = \dfrac{\varepsilon_0A}{d} = \dfrac{8{,}85\times10^{-12}\cdot0{,}0256}{9{,}4\times10^{-3}} = 2{,}4\times10^{-11}$ F.

**b)** $Q = CV = 2{,}4\times10^{-11}\cdot12 = 2{,}9\times10^{-10}$ C.

**c)** $E = \dfrac Vd = \dfrac{12}{9{,}4\times10^{-3}} = 1{,}3\times10^3$ V/m.

**d)** $U = \tfrac12CV^2 = \tfrac12\cdot2{,}4\times10^{-11}\cdot144 = 1{,}7\times10^{-9}$ J.` },
    { id: 'tu-2', t: 'tu', n: 'Ba tụ nối tiếp rồi mắc lại song song', min: 15, ...as('24.61(61)', 7),
      q: r`Ba tụ 8,4 μF, 8,4 μF và 4,2 μF mắc nối tiếp vào 36 V.

a) Tìm điện tích trên tụ 4,2 μF.

b) Tìm tổng năng lượng của ba tụ.

c) Tháo ra mà không làm mất điện tích, rồi mắc song song, các bản dương nối với nhau. Tìm hiệu điện thế.

d) Tìm tổng năng lượng lúc này.`,
      a: r`**a)** Nối tiếp: $\dfrac1C = \dfrac1{8{,}4} + \dfrac1{8{,}4} + \dfrac1{4{,}2} = \dfrac{4}{8{,}4}$, vậy $C = 2{,}1$ μF. Các tụ nối tiếp có cùng điện tích: $Q = CV = 2{,}1\cdot36 = 75{,}6 \approx 76$ μC.

**b)** $U = \tfrac12CV^2 = \tfrac12\cdot2{,}1\times10^{-6}\cdot36^2 = 1{,}36\times10^{-3}$ J.

**c)** Tổng điện tích là $3\cdot75{,}6 = 226{,}8$ μC. Song song: $C' = 8{,}4 + 8{,}4 + 4{,}2 = 21$ μF. Vậy $V' = \dfrac{226{,}8}{21} = 10{,}8$ V.

**d)** $U' = \tfrac12C'V'^2 = \tfrac12\cdot21\times10^{-6}\cdot10{,}8^2 = 1{,}22\times10^{-3}$ J. Ít hơn trước vì một phần mất đi khi điện tích chạy từ tụ này sang tụ kia.` },
    { id: 'tu-3', t: 'tu', n: 'Nhét chất điện môi vào tụ', min: 8, ...as('24.65(65), ý a', 7),
      q: 'Tụ phẳng không khí được sạc rồi **tháo khỏi pin**. Vôn kế chỉ 45,0 V. Nhét chất điện môi lấp đầy khoảng giữa thì vôn kế chỉ 11,5 V. Tìm hằng số điện môi.',
      a: r`**Nhận xét.** Đã tháo pin nên $Q$ không đổi.

**Công thức.** $Q = C_0V_0 = CV$ và $C = KC_0$, suy ra $K = \dfrac{V_0}{V}$.

**Thay số.** $K = \dfrac{45{,}0}{11{,}5} = 3{,}91$.` },
    { id: 'mg-1', t: 'mg', n: 'Tìm khối lượng ion bằng máy khối phổ', min: 12, ...own,
      q: r`Ion mang điện tích $q = 1{,}6\times10^{-19}$ C bay với $v = 2{,}0\times10^5$ m/s vào vùng từ trường $B = 0{,}50$ T, vuông góc với $\vec B$. Bán kính quỹ đạo đo được là 8,3 cm.

a) Viết biểu thức của $r$ theo $m$, $v$, $q$, $B$.

b) Tìm khối lượng ion.

c) Ion nặng gấp đôi thì bán kính là bao nhiêu?`,
      a: r`**a)** Lực từ đóng vai lực hướng tâm: $qvB = \dfrac{mv^2}{r}$, suy ra $r = \dfrac{mv}{qB}$.

**b)** $m = \dfrac{qBr}{v} = \dfrac{1{,}6\times10^{-19}\cdot0{,}50\cdot0{,}083}{2{,}0\times10^5} = 3{,}3\times10^{-26}$ kg.

**c)** $r$ tỉ lệ với $m$ nên bán kính là 16,6 cm.` },
    { id: 'mg-2', t: 'mg', n: 'Máy gia tốc cyclotron', min: 15, ...as('27.57(57), ý a và b', 10),
      q: r`Cyclotron có từ trường 0,85 T, bán kính lớn nhất 0,40 m. Proton có $q = 1{,}60\times10^{-19}$ C, $m = 1{,}67\times10^{-27}$ kg.

a) Tìm động năng lớn nhất của proton, tính bằng J và eV.

b) Tìm thời gian proton quay một vòng ở bán kính đó.`,
      a: r`**a)** Từ $r = \dfrac{mv}{qB}$ suy ra $v = \dfrac{qBr}{m} = \dfrac{1{,}60\times10^{-19}\cdot0{,}85\cdot0{,}40}{1{,}67\times10^{-27}} = 3{,}26\times10^7$ m/s.

$K = \tfrac12mv^2 = \tfrac12\cdot1{,}67\times10^{-27}\cdot(3{,}26\times10^7)^2 = 8{,}9\times10^{-13}$ J.

Đổi sang eV: chia cho $1{,}60\times10^{-19}$, được $5{,}5\times10^6$ eV = 5,5 MeV.

**b)** $T = \dfrac{2\pi r}{v} = \dfrac{2\pi\cdot0{,}40}{3{,}26\times10^7} = 7{,}7\times10^{-8}$ s.` },
    { id: 'mg-3', t: 'mg', n: 'Lực từ của dây dẫn lên electron', min: 10, ...as('28.47(52)', 14),
      q: r`Dây thẳng dài có dòng 2,50 A. Một electron cách dây 4,50 cm đang bay **thẳng về phía dây** với tốc độ $6{,}00\times10^4$ m/s. Tìm độ lớn và hướng của lực từ lên electron.`,
      a: r`**Bước 1.** Từ trường tại chỗ electron: $B = \dfrac{\mu_0I}{2\pi r} = \dfrac{4\pi\times10^{-7}\cdot2{,}50}{2\pi\cdot0{,}045} = 1{,}11\times10^{-5}$ T.

**Bước 2.** $\vec B$ vòng quanh dây nên vuông góc với $\vec v$: $F = |q|vB = 1{,}60\times10^{-19}\cdot6{,}00\times10^4\cdot1{,}11\times10^{-5} = 1{,}07\times10^{-19}$ N.

**Hướng.** Lấy dòng điện hướng lên, electron ở bên phải dây và bay sang trái. Tại đó $\vec B$ đi vào trang giấy, $\vec v\times\vec B$ hướng xuống. Electron mang điện âm nên lực đảo lại, hướng lên: **cùng chiều dòng điện**.` },
    { id: 'nd-1', t: 'nd', n: 'Khí đơn nguyên tử giãn gấp đôi thể tích', min: 15, ...as('19.61(63)', 26),
      q: r`Khí lý tưởng **đơn nguyên tử** giãn chậm tới gấp đôi thể tích, sinh công 300 J. Tìm nhiệt khí nhận và độ thay đổi nội năng nếu quá trình là:

a) đẳng nhiệt,

b) đoạn nhiệt,

c) đẳng áp.`,
      a: r`Dùng $\Delta U = Q - W$ với $W = 300$ J cho cả ba ý.

**a) Đẳng nhiệt.** $\Delta U = 0$, vậy $Q = W = 300$ J.

**b) Đoạn nhiệt.** $Q = 0$, vậy $\Delta U = -W = -300$ J.

**c) Đẳng áp.** $W = p\Delta V = nR\Delta T = 300$ J. Đơn nguyên tử có $C_V = \tfrac32R$, nên $\Delta U = \tfrac32nR\Delta T = \tfrac32\cdot300 = 450$ J. Vậy $Q = \Delta U + W = 750$ J.

Hai ý đầu chỉ cần nhớ định nghĩa là xong.` },
    { id: 'nd-2', t: 'nd', n: 'Hai đường đi từ a tới b', min: 12, ...as('19.43(41), ý a và b', 26),
      q: r`Đi từ trạng thái a tới b theo đường acb, hệ nhận 90,0 J nhiệt và sinh công 60,0 J.

a) Theo đường adb hệ sinh công 15,0 J. Hệ nhận bao nhiêu nhiệt?

b) Hệ quay từ b về a theo đường cong, độ lớn công là 35,0 J. Hệ nhận hay tỏa nhiệt, bao nhiêu?`,
      a: r`**Ý chính.** $\Delta U$ chỉ phụ thuộc điểm đầu và điểm cuối, không phụ thuộc đường đi.

Từ đường acb: $\Delta U_{ab} = Q - W = 90{,}0 - 60{,}0 = 30{,}0$ J.

**a)** Vẫn từ a tới b nên $\Delta U = 30{,}0$ J. $Q = \Delta U + W = 30{,}0 + 15{,}0 = 45{,}0$ J.

**b)** Đi ngược nên $\Delta U = -30{,}0$ J. Khí bị nén nên $W = -35{,}0$ J. $Q = -30{,}0 - 35{,}0 = -65{,}0$ J. Dấu âm nghĩa là hệ **tỏa** 65,0 J.` },
    { id: 'nd-3', t: 'nd', n: 'Máy bơm nhiệt Carnot', min: 10, ...as('20.41(42), ý a và b', 28),
      q: r`Mùa đông ngoài trời −5,0 °C, trong nhà 17 °C. Máy bơm nhiệt chạy theo chu trình Carnot lý tưởng.

a) Mỗi jun điện đưa được bao nhiêu jun nhiệt vào nhà?

b) Nếu sưởi bằng điện trở thì cần bao nhiêu điện để có cùng lượng nhiệt đó?`,
      a: r`**Đổi sang Kelvin.** $T_C = 268$ K, $T_H = 290$ K.

**a)** Với máy Carnot, $\dfrac{Q_H}{W} = \dfrac{T_H}{T_H - T_C} = \dfrac{290}{22} \approx 13{,}2$. Mỗi jun điện đưa 13,2 J nhiệt vào nhà.

**b)** Điện trở biến 1 J điện thành 1 J nhiệt, nên cần 13,2 J điện.` },
    { id: 'kh-1', t: 'kh', n: 'Tốc độ phân tử nitơ ở 27 °C', min: 8, ...as('18.71(75)', 24),
      q: r`Tốc độ âm thanh trong không khí ở 27 °C là khoảng 350 m/s. Để so sánh, tính:

a) $v_{rms}$ của phân tử nitơ ($M = 28{,}0$ g/mol),

b) giá trị căn quân phương của $v_x$.`,
      a: r`**Đổi đơn vị.** $T = 300$ K, $M = 0{,}0280$ kg/mol.

**a)** $v_{rms} = \sqrt{\dfrac{3RT}{M}} = \sqrt{\dfrac{3\cdot8{,}314\cdot300}{0{,}0280}} = 517$ m/s.

**b)** Ba hướng x, y, z như nhau nên $\overline{v_x^2} = \tfrac13\overline{v^2}$. Vậy $(v_x)_{rms} = \dfrac{517}{\sqrt3} = 298$ m/s.

Cả hai cùng cỡ với tốc độ âm thanh.` },
    { id: 'kh-2', t: 'kh', n: 'Lượng khí propan đã dùng', min: 15, ...as('18.55(55)', 24),
      q: r`Bình trụ cao 1,00 m, đường kính trong 0,120 m chứa propan ($M = 44{,}1$ g/mol) ở 22,0 °C. Áp suất **đo trên đồng hồ** giảm từ $1{,}30\times10^6$ Pa xuống $2{,}50\times10^5$ Pa, nhiệt độ không đổi. Tìm khối lượng propan đã dùng.`,
      a: r`**Thể tích.** $V = \pi r^2h = \pi\cdot0{,}060^2\cdot1{,}00 = 0{,}0113$ m³. **Nhiệt độ.** $T = 295$ K.

**Công thức.** $pV = nRT$ nên $\Delta n = \dfrac{\Delta p\,V}{RT}$. Áp suất đồng hồ kém áp suất thật đúng một áp suất khí quyển, lấy hiệu thì phần đó tự mất.

$\Delta n = \dfrac{(1{,}30\times10^6 - 2{,}50\times10^5)\cdot0{,}0113}{8{,}314\cdot295} = 4{,}84$ mol.

**Đáp số.** $m = 4{,}84\cdot44{,}1 = 214$ g, tức khoảng 0,214 kg.` },
    { id: 'vd-1', t: 'vd', n: 'Vỏ cầu tích điện tác dụng lực lên điện tích điểm', min: 10, ...as('22.43(49)', 3),
      q: r`Điện tích $-Q$ phân bố đều trên một vỏ cầu mỏng cách điện bán kính $R$. Tìm lực (độ lớn và hướng) lên điện tích điểm dương $q$ đặt cách tâm một đoạn $r$ khi:

a) $r > R$,

b) $r < R$.`,
      a: r`**Dùng Gauss** với mặt cầu bán kính $r$ cùng tâm: $E\cdot4\pi r^2 = \dfrac{Q_{\text{trong}}}{\varepsilon_0}$.

**a)** Ngoài vỏ: bên trong mặt Gauss có $-Q$. Vậy $E = \dfrac{Q}{4\pi\varepsilon_0r^2}$ và $$F = \frac{qQ}{4\pi\varepsilon_0r^2}$$ Hướng **vào tâm**, vì trái dấu thì hút.

**b)** Trong vỏ: mặt Gauss không chứa điện tích nào, $E = 0$, nên $F = 0$.` },
    { id: 'vd-2', t: 'vd', n: 'Tìm điện tích chưa biết trên trục x', min: 15, ...as('21.85', 2),
      q: r`Điện tích 12,0 nC ở gốc tọa độ, điện tích chưa biết $q$ ở x = 3,00 m, điện tích −16,0 nC ở x = 5,00 m. Tại x = 8,00 m điện trường tổng là 12,0 N/C theo chiều +x. Tìm $q$.`,
      a: r`**Công thức.** $E = \dfrac{kq}{r^2}$. Điểm xét ở bên phải mọi điện tích, nên điện tích dương cho $E$ hướng +x, điện tích âm cho $E$ hướng −x.

**Từng phần.**
- Điện tích 12,0 nC, cách 8 m: $\dfrac{9\times10^9\cdot12\times10^{-9}}{64} = 1{,}69$ N/C.
- Điện tích −16,0 nC, cách 3 m: $-\dfrac{9\times10^9\cdot16\times10^{-9}}{9} = -16{,}0$ N/C.

**Cộng lại.** $1{,}69 + E_q - 16{,}0 = 12{,}0$, vậy $E_q = 26{,}3$ N/C, dương nên $q$ dương.

**Đáp số.** $q = \dfrac{E_qr^2}{k} = \dfrac{26{,}3\cdot5{,}00^2}{9\times10^9} = 7{,}31\times10^{-8}$ C = +73,1 nC.` },
    { id: 'dt-1', t: 'dt', n: 'Công, điện thế và điện trường của một hạt', min: 12, ...as('23.49(53)', 5),
      q: r`Hạt có điện tích +7,60 nC ở trong điện trường đều **hướng sang trái**. Ngoài lực điện còn một lực khác. Thả từ nghỉ, hạt đi **sang phải** 8,00 cm. Lực khác đó sinh công $6{,}50\times10^{-5}$ J và hạt có động năng $4{,}35\times10^{-5}$ J.

a) Tìm công của lực điện.

b) Điện thế điểm đầu so với điểm cuối là bao nhiêu?

c) Tìm độ lớn điện trường.`,
      a: r`**a)** Tổng công bằng độ tăng động năng: $W_E + 6{,}50\times10^{-5} = 4{,}35\times10^{-5}$. Vậy $W_E = -2{,}15\times10^{-5}$ J. Âm vì lực điện hướng sang trái còn hạt đi sang phải.

**b)** $W_E = q(V_a - V_b)$, nên $V_a - V_b = \dfrac{-2{,}15\times10^{-5}}{7{,}60\times10^{-9}} = -2{,}83\times10^3$ V. Điểm đầu **thấp hơn** điểm cuối 2830 V.

**c)** $E = \dfrac{|V_a - V_b|}{d} = \dfrac{2830}{0{,}0800} = 3{,}54\times10^4$ V/m.` },
    { id: 'dt-2', t: 'dt', n: 'Điện trường trong lớp oxit', min: 8, ...own,
      q: r`Lớp SiO₂ của một transistor dày 2,0 nm, điện áp đặt vào là 1,2 V.

a) Tìm điện trường trong lớp oxit.

b) Ngưỡng đánh thủng vào khoảng $1{,}0\times10^9$ V/m. Điện áp nào thì tới ngưỡng?

c) Muốn điện trường giảm một nửa mà điện dung không đổi thì đổi vật liệu và độ dày thế nào?`,
      a: r`**a)** $E = \dfrac Vd = \dfrac{1{,}2}{2{,}0\times10^{-9}} = 6{,}0\times10^8$ V/m.

**b)** $V = Ed = 1{,}0\times10^9\cdot2{,}0\times10^{-9} = 2{,}0$ V.

**c)** Làm dày gấp đôi thì $E = V/d$ còn một nửa. $C = \dfrac{K\varepsilon_0A}{d}$ muốn giữ nguyên thì $K$ cũng phải gấp đôi. Đó là lý do dùng chất điện môi high-k.` },
    { id: 'cu-1', t: 'cu', n: 'Cuộn dây trong từ trường thay đổi', min: 15, ...as('29.45', 16),
      q: r`Cuộn dây tròn bán kính 0,500 m, 20 vòng, điện trở 1,57 Ω, đặt vuông góc với từ trường đều. $B$ tăng đều từ 0 tới 0,800 T trong 0,500 s đầu, giữ nguyên tới t = 1,00 s, rồi giảm đều về 0 lúc t = 2,00 s.

a) Tìm độ lớn dòng cảm ứng trong từng khoảng thời gian.

b) Hai dòng ở khoảng đầu và khoảng cuối có cùng chiều không?`,
      a: r`**Công thức.** $\mathcal{E} = NA\left|\dfrac{dB}{dt}\right|$, $I = \dfrac{\mathcal{E}}{R}$, với $A = \pi\cdot0{,}500^2 = 0{,}785$ m².

**a)**
- 0 đến 0,500 s: $\dfrac{dB}{dt} = 1{,}60$ T/s, $\mathcal{E} = 20\cdot0{,}785\cdot1{,}60 = 25{,}1$ V, $I = 16{,}0$ A.
- 0,500 đến 1,00 s: $B$ không đổi, $I = 0$.
- 1,00 đến 2,00 s: $\left|\dfrac{dB}{dt}\right| = 0{,}800$ T/s, $\mathcal{E} = 12{,}6$ V, $I = 8{,}00$ A.

**b)** Ngược chiều. Lúc đầu từ thông tăng, lúc sau từ thông giảm, theo Lenz hai dòng phải ngược nhau.` },
    { id: 'cu-2', t: 'cu', n: 'Thanh quay trong từ trường', min: 12, ...as('29.63(63), ý a và b', 17),
      q: r`Thanh mảnh dài 0,240 m quay 8,80 rad/s quanh trục qua **một đầu**, mặt phẳng quay vuông góc với từ trường 0,650 T.

a) Tìm suất điện động trong thanh.

b) Tìm hiệu điện thế giữa hai đầu thanh.`,
      a: r`**Ý chính.** Mỗi điểm của thanh có tốc độ khác nhau: $v = \omega r$. Tốc độ trung bình là $\tfrac12\omega L$, nên $$\mathcal{E} = BL\cdot\tfrac12\omega L = \tfrac12B\omega L^2$$

**a)** $\mathcal{E} = \tfrac12\cdot0{,}650\cdot8{,}80\cdot0{,}240^2 = 0{,}165$ V.

**b)** Mạch hở, không có dòng nên hiệu điện thế hai đầu bằng đúng suất điện động: 0,165 V.` },
    { id: 'rl-1', t: 'rl', n: 'Độ tự cảm của cuộn dây', min: 12, ...as('30.47, ý a và b', 19),
      q: r`Dòng qua cuộn dây tăng đều từ 0, sau 12,0 s đạt 48,0 A. Suất điện động cảm ứng có độ lớn 30,0 V.

a) Tìm độ tự cảm.

b) Tìm tổng từ thông qua cuộn khi dòng là 48,0 A.

c) Tính thêm: năng lượng của cuộn lúc đó.`,
      a: r`**a)** $|\mathcal{E}| = L\left|\dfrac{di}{dt}\right|$ với $\dfrac{di}{dt} = \dfrac{48{,}0}{12{,}0} = 4{,}00$ A/s. Vậy $L = \dfrac{30{,}0}{4{,}00} = 7{,}50$ H.

**b)** Tổng từ thông $N\Phi = Li = 7{,}50\cdot48{,}0 = 360$ Wb.

**c)** $U = \tfrac12Li^2 = \tfrac12\cdot7{,}50\cdot48{,}0^2 = 8{,}64\times10^3$ J.` },
    { id: 'rl-2', t: 'rl', n: 'Mạch RLC nối tiếp với nguồn 120 V', min: 15, ...as('31.59(61), ý a đến c', 22),
      q: r`Mạch RLC nối tiếp có nguồn biên độ 120 V, $R = 80{,}0$ Ω, $X_C = 480$ Ω. Biên độ điện áp trên tụ là 360 V. Tìm:

a) biên độ dòng điện,

b) tổng trở,

c) hai giá trị có thể có của $X_L$.`,
      a: r`**a)** $V_C = IX_C$, vậy $I = \dfrac{360}{480} = 0{,}750$ A.

**b)** $Z = \dfrac VI = \dfrac{120}{0{,}750} = 160$ Ω.

**c)** $Z^2 = R^2 + (X_L - X_C)^2$, vậy $X_L - X_C = \pm\sqrt{160^2 - 80^2} = \pm139$ Ω. Suy ra $X_L = 619$ Ω hoặc $341$ Ω.` },
  ]);
}
