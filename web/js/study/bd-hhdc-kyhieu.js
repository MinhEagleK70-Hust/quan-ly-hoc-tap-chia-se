/* Ý nghĩa và đơn vị của các ký hiệu trong công thức Hóa học đại cương (BDHHDC). Nạp sau bd-hhdc-lythuyet.js. Cách khai báo ghi ở đầu bd-chvl-kyhieu.js. */
{
  const R = String.raw;
  STUDY.syms('BDHHDC', {
    E: ['E', 'năng lượng của photon', 'J'], h: ['h', 'hằng số Planck, 6,626·10⁻³⁴', 'J·s'], nu: [R`\nu`, 'tần số', 's⁻¹'], c: ['c', 'tốc độ ánh sáng, 2,998·10⁸', 'm/s'], la: [R`\lambda`, 'bước sóng', 'm'],
    En: ['E_n', 'năng lượng của electron ở mức n', 'J'], RH: ['R_H', 'hằng số Rydberg, 2,18·10⁻¹⁸', 'J'], Z: ['Z', 'số hiệu nguyên tử, số proton', ''], n: ['n', 'số lượng tử chính', ''], dE: [R`\Delta E`, 'chênh lệch năng lượng giữa hai mức', 'J'], nf: ['n_f', 'mức cuối', ''], ni: ['n_i', 'mức đầu', ''], A: ['A', 'số khối', ''], N: ['N', 'số nơtron', ''],
    m: ['m', 'khối lượng của hạt', 'kg'], v: ['v', 'vận tốc của hạt', 'm/s'], dx: [R`\Delta x`, 'độ bất định của vị trí', 'm'], dv: [R`\Delta v_x`, 'độ bất định của vận tốc', 'm/s'], psi: [R`\psi`, 'hàm sóng', ''], H: ['H', 'toán tử Hamilton', ''], Ee: ['E', 'năng lượng toàn phần của electron', 'J'], l: ['l', 'số lượng tử phụ', ''], ml: ['m_l', 'số lượng tử từ', ''], ms: ['m_s', 'số lượng tử spin', ''],
    Ze: ['Z_{eff}', 'điện tích hạt nhân hiệu dụng', ''], si: [R`\sigma`, 'hằng số chắn', ''], I1: ['I_1', 'năng lượng ion hóa thứ nhất', 'J'], EA: ['EA', 'ái lực electron', 'kJ/mol'],
    dX: [R`\Delta\chi`, 'hiệu độ âm điện', ''], XA: [R`\chi_A,\,\chi_B`, 'độ âm điện của hai nguyên tử', ''], Db: [R`\bar D`, 'năng lượng liên kết trung bình', 'kJ/mol'], D3: [R`D_1,\,D_2,\,D_3`, 'năng lượng cắt từng liên kết', 'kJ/mol'],
    Ns: [R`N_\sigma`, 'số liên kết σ của nguyên tử giữa', ''], Nl: ['N_{lp}', 'số cặp electron riêng của nguyên tử giữa', ''], Nb: ['N_b', 'số electron ở MO liên kết', ''], Na: ['N_a', 'số electron ở MO phản liên kết', ''],
    dU: [R`\Delta U`, 'biến thiên nội năng', 'J'], q: ['q', 'nhiệt hệ nhận vào', 'J'], w: ['w', 'công môi trường sinh lên hệ', 'J'], Q: ['Q', 'nhiệt của lượng chất đang xét', 'kJ'], nm: ['n', 'số mol', 'mol'], mg: ['m', 'khối lượng chất', 'g'], M: ['M', 'khối lượng mol', 'g/mol'], dH: [R`\Delta H`, 'biến thiên enthalpy', 'kJ/mol'], dHf: [R`\Delta H_f^o`, 'nhiệt tạo thành chuẩn', 'kJ/mol'], ns: ['n', 'hệ số của chất trong phương trình', ''], D: ['D', 'năng lượng liên kết', 'kJ/mol'],
    dS: [R`\Delta S`, 'biến thiên entropy', 'J/(mol·K)'], So: ['S^o', 'entropy chuẩn', 'J/(mol·K)'], dG: [R`\Delta G`, 'biến thiên năng lượng Gibbs', 'kJ/mol'], T: ['T', 'nhiệt độ tuyệt đối', 'K'],
    Kc: ['K_c', 'hằng số cân bằng theo nồng độ', ''], Kp: ['K_p', 'hằng số cân bằng theo áp suất', ''], ABCD: [R`[\text{A}],\,[\text{B}],\,[\text{C}],\,[\text{D}]`, 'nồng độ lúc cân bằng', 'mol/L'], abcd: [R`a,\,b,\,c,\,d`, 'hệ số trong phương trình', ''], Rk: ['R', 'hằng số khí, 0,0821', 'L·atm/(mol·K)'], dn: [R`\Delta n`, 'số mol khí sau trừ trước', ''], Qc: ['Q', 'tích nồng độ lúc đang xét', ''],
    Hp: [R`[\text{H}^+]`, 'nồng độ ion H⁺', 'mol/L'], OH: [R`[\text{OH}^-]`, 'nồng độ ion OH⁻', 'mol/L'], Kw: ['K_w', 'tích số ion của nước', ''], Ka: ['K_a', 'hằng số axit', ''], Kb: ['K_b', 'hằng số bazơ', ''], C: ['C', 'nồng độ ban đầu', 'mol/L'], al: [R`\alpha`, 'phần trăm điện ly', '%'], pK: [R`\text{p}K_a`, 'âm log của hằng số axit', ''], HA: [R`[\text{HA}],\,[\text{A}^-]`, 'nồng độ axit và bazơ liên hợp', 'mol/L'],
    P: ['P', 'áp suất ngoài', 'atm'], dV: [R`\Delta V`, 'biến thiên thể tích', 'L'], Rj: ['R', 'hằng số khí, 8,314', 'J/(mol·K)'], dGo: [R`\Delta G^o`, 'biến thiên năng lượng Gibbs chuẩn', 'kJ/mol'], dGf: [R`\Delta G_f^o`, 'năng lượng Gibbs tạo thành chuẩn', 'kJ/mol'], K: ['K', 'hằng số cân bằng', ''], Kn: [R`K'`, 'hằng số của phương trình mới', ''], nk: ['n', 'số nhân vào hệ số', ''], A2: [R`[\text{A}^{2-}]`, 'nồng độ ion sau nấc hai', 'mol/L'], K2: ['K_{a2}', 'hằng số axit của nấc hai', ''], K1: ['K_{a1}', 'hằng số axit của nấc một', ''],
    Ks: ['K_{sp}', 'tích số tan', ''], s: ['s', 'độ tan', 'mol/L'], AB: [R`[\text{A}],\,[\text{B}]`, 'nồng độ hai ion', 'mol/L'], mn: [R`m,\,n`, 'số ion mỗi loại trong công thức', ''], Ci: ['C', 'nồng độ ion chung có sẵn', 'mol/L'],
  }, {
    nt1: 'E h nu c la', nt2: 'En RH Z n', nt3: 'dE RH nf ni', nt4: 'A Z N',
    lt1: 'la nu c', lt2: 'la h m v', lt3: 'dx dv h m', lt4: 'n l',
    ce1: 'Ze Z si', ce2: 'n l', bt1: 'I1 RH Ze n', lk1: 'dX XA', lk2: 'Db D3', lh1: 'Ns Nl', mo1: 'Nb Na',
    nh1: 'dU q w', nh2: 'Q nm mg M dH', nh3: 'dH dHf ns', nh4: 'dH D', nh5: 'w P dV', nh6: 'dU dH Rj T dn', en3: 'T dH dS', en4: 'dGo dGf ns', en5: 'dGo Rj T K', cb3: 'Kn K nk', ab7: 'A2 K2', kt3: 's Ks', en1: 'dS So ns', en2: 'dG dH T dS',
    cb1: 'Kc ABCD abcd', cb2: 'Kp Kc Rk T dn', ab1: 'Hp', ab2: 'Hp OH', ab3: 'Hp Ka C', ab4: 'OH Kb Kw Ka C', ab5: 'pK', ab6: 'pK', kt1: 'Ks AB mn', kt2: 'Ks s Ci',
    'nt/Số hiệu nguyên tử, số khối, đồng vị': 'A Z N', 'nt/Ba tiên đề của Bohr': 'En RH n Z dE h nu c la', 'nt/Quang phổ của hydro': 'dE RH nf ni',
    'lt/Ánh sáng là sóng và là hạt': 'la nu c E h', 'lt/Sóng de Broglie và nguyên lý bất định': 'la h m v dx dv', 'lt/Hàm sóng và phương trình Schrödinger': 'H psi Ee n', 'lt/Bốn số lượng tử': 'n l ml ms',
    'ce/Năng lượng orbital khi có nhiều electron': 'Ze Z si', 'ce/Thứ tự điền': 'n l', 'bt/Năng lượng ion hóa': 'I1 RH Ze n', 'bt/Ái lực electron': 'EA',
    'lk/Độ âm điện, liên kết ion và cộng hóa trị': 'dX XA', 'mo/Bậc liên kết và từ tính': 'Nb Na',
    'nh/Nguyên lý thứ nhất': 'dU q w', 'nh/Enthalpy và lượng chất': 'Q nm dH mg M', 'nh/Nhiệt tạo thành và định luật Hess': 'dH dHf ns', 'nh/Tính theo năng lượng liên kết': 'dH D',
    'en/Entropy': 'dS So ns', 'en/Năng lượng Gibbs': 'dG dH T dS', 'cb/Hằng số cân bằng': 'Kc Kp ABCD abcd Rk T dn', 'cb/Đoán chiều phản ứng': 'Qc Kc',
    'ab/pH và tích số ion của nước': 'Kw Hp OH', 'ab/Axit yếu': 'Ka Hp HA C al', 'ab/Muối và bazơ yếu': 'Kb Ka Kw OH C pK', 'ab/Dung dịch đệm': 'pK',
    'nh/Công giãn nở, ΔU và ΔH': 'w P dV dU dH Rj T dn', 'en/Nhiệt độ đổi chiều': 'T dH dS', 'en/Tính ΔG° từ bảng': 'dGo dGf ns', 'en/ΔG và hằng số cân bằng': 'dG dGo Rj T Qc K', 'cb/K đổi theo cách viết phương trình': 'Kn K nk', 'ab/Axit nhiều nấc': 'K1 K2 C', 'kt/Đổi giữa tích số tan và độ tan': 'Ks s', 'kt/pH ảnh hưởng tới độ tan': 's Ks OH',
    'kt/Tích số tan và độ tan': 'Ks AB mn s', 'kt/Khi nào có kết tủa': 'Qc Ks', 'kt/Hiệu ứng ion chung': 's Ks Ci',
  });
}
