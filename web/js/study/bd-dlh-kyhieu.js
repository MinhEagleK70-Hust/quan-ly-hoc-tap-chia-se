/* Ý nghĩa và đơn vị của các ký hiệu trong công thức Động lực học phân tích (BDDLH). Nạp sau bd-dlh-lythuyet.js. Cách khai báo ghi ở đầu bd-chvl-kyhieu.js.
   Đơn vị ghi theo hệ SI. Đề dùng hệ Anh thì đổi m thành ft, kg thành slug, N thành lb. */
{
  const R = String.raw;
  STUDY.syms('BDDLH', {
    W: ['W', 'trọng lượng', 'N'], m: ['m', 'khối lượng', 'kg'], g: ['g', 'gia tốc trọng trường, 9,81', 'm/s²'],
    sF: [R`\sum F_x,\,\sum F_y`, 'tổng các lực theo từng phương', 'N'], sMA: [R`\sum M_A`, 'tổng mômen quanh điểm A', 'N·m'],
    Fs: ['F', 'lực lò xo', 'N'], ks: ['k', 'độ cứng lò xo, là lực để dãn thêm 1 m', 'N/m'], sd: ['s', 'độ dãn', 'm'], l: ['l', 'chiều dài lúc này', 'm'], l0: ['l_0', 'chiều dài tự nhiên, khi chưa dãn', 'm'],
    kT: ['k_T', 'độ cứng của lò xo thay thế', 'N/m'], k12: [R`k_1,\,k_2`, 'độ cứng của từng lò xo', 'N/m'],
    FR: ['F_R', 'một lực thay cho cả tải phân bố', 'N'], w0: ['w_0', 'tải phân bố ở đáy, là lực trên mỗi mét', 'N/m'], h: ['h', 'chiều cao phần có tải', 'm'], yb: [R`\bar y`, 'khoảng cách từ đáy tới lực thay thế', 'm'],
    Fv: [R`\vec F`, 'vectơ lực', 'N'], F: ['F', 'độ lớn của lực', 'N'], rv: [R`\vec r`, 'vectơ đi dọc theo dây', 'm'],
    Mx: [R`M_x,\,M_y,\,M_z`, 'mômen quanh từng trục', 'N·m'], xyz: [R`x,\,y,\,z`, 'tọa độ điểm đặt lực', 'm'], Fx: [R`F_x,\,F_y,\,F_z`, 'ba thành phần của lực', 'N'],
    s: ['s', 'vị trí trên đường đi', 'm'], v: ['v', 'vận tốc', 'm/s'], a: ['a', 'gia tốc', 'm/s²'], t: ['t', 'thời gian', 's'], v0: ['v_0', 'vận tốc ban đầu', 'm/s'], s0: ['s_0', 'vị trí ban đầu', 'm'],
    x: [R`x,\,y`, 'tọa độ của vật', 'm'], x0: [R`x_0,\,y_0`, 'tọa độ lúc đầu', 'm'], th0: [R`\theta`, 'góc ném so với phương ngang', 'độ'],
    at: ['a_t', 'gia tốc tiếp tuyến, làm đổi độ lớn vận tốc', 'm/s²'], an: ['a_n', 'gia tốc pháp tuyến, hướng vào tâm cong', 'm/s²'], vd: [R`\dot v`, 'đạo hàm của vận tốc theo thời gian', 'm/s²'], rho: [R`\rho`, 'bán kính cong của đường đi', 'm'],
    vv: [R`\vec v,\,\vec a`, 'vectơ vận tốc và vectơ gia tốc', 'm/s, m/s²'],
    vr: [R`v_r,\,v_\theta`, 'vận tốc theo hướng r và hướng θ', 'm/s'], ar: [R`a_r,\,a_\theta`, 'gia tốc theo hướng r và hướng θ', 'm/s²'], r: ['r', 'khoảng cách từ gốc O tới vật', 'm'], rd: [R`\dot r,\,\ddot r`, 'đạo hàm lần một và lần hai của r', 'm/s, m/s²'], td: [R`\dot\theta,\,\ddot\theta`, 'vận tốc góc và gia tốc góc của bán kính r', 'rad/s, rad/s²'],
    sA: [R`s_A,\,s_D`, 'vị trí của A và D, đo từ mốc cố định', 'm'], ld: ['l', 'chiều dài phần dây thay đổi', 'm'], vA: [R`v_A,\,v_D`, 'vận tốc của A và D', 'm/s'], aA: [R`a_A,\,a_D`, 'gia tốc của A và D', 'm/s²'], dn: ['d', 'khoảng cách ngang, không đổi', 'm'],
    vAB: [R`\vec v_{A/B}`, 'vận tốc của A so với B', 'm/s'], vAv: [R`\vec v_A,\,\vec v_B`, 'vận tốc của A và B so với mặt đất', 'm/s'],
    sFx: [R`\sum F_x`, 'tổng các lực theo hướng chuyển động', 'N'], sFv: [R`\sum\vec F`, 'tổng các lực', 'N'], ax: ['a_x', 'gia tốc theo hướng đó', 'm/s²'], Ff: ['F_f', 'lực ma sát', 'N'], mu: [R`\mu_k`, 'hệ số ma sát trượt', ''], N: ['N', 'phản lực vuông góc với mặt', 'N'], sFn: [R`\sum F_n`, 'tổng các lực hướng vào tâm', 'N'],
    v12: [R`v_1,\,v_2`, 'vận tốc lúc đầu và lúc sau', 'm/s'], U12: [R`\sum U_{1-2}`, 'tổng công của các lực', 'J'], Tk: ['T', 'động năng', 'J'], U: ['U', 'công của lực', 'J'], thF: [R`\theta`, 'góc giữa lực và hướng chuyển động', 'độ'], ss: ['s', 'quãng đường đi được', 'm'], hh: ['h', 'độ cao đi lên', 'm'], P: ['P', 'công suất', 'W'], epsi: [R`\varepsilon`, 'hiệu suất', ''],
    t12: [R`t_1,\,t_2`, 'lúc bắt đầu và lúc kết thúc', 's'], dt: [R`\Delta t`, 'khoảng thời gian lực tác dụng', 's'], mAB: [R`m_A,\,m_B`, 'khối lượng của A và B', 'kg'], vAB1: [R`v_A,\,v_B`, 'vận tốc của A và B trước va chạm', 'm/s'], vc: ['v', 'vận tốc chung sau va chạm', 'm/s'], v4: [R`v_{A1},\,v_{A2}`, 'vận tốc của A trước và sau va chạm', 'm/s'],
    om: [R`\omega`, 'vận tốc góc', 'rad/s'], al: [R`\alpha`, 'gia tốc góc', 'rad/s²'], th: [R`\theta`, 'góc quay', 'rad'], om0: [R`\omega_0,\,\theta_0`, 'vận tốc góc và góc lúc đầu', 'rad/s, rad'], rq: ['r', 'khoảng cách từ trục quay tới điểm', 'm'], omA: [R`\omega_A,\,\omega_B`, 'vận tốc góc của hai bánh', 'rad/s'], alA: [R`\alpha_A,\,\alpha_B`, 'gia tốc góc của hai bánh', 'rad/s²'], rA: [R`r_A,\,r_B`, 'bán kính của hai bánh', 'm'],
    rBA: [R`\vec r_{B/A}`, 'vectơ từ A tới B', 'm'], omv: [R`\vec\omega`, 'vectơ vận tốc góc, vuông góc với mặt phẳng', 'rad/s'], rIC: [R`r_{IC}`, 'khoảng cách từ tâm quay tức thời tới điểm', 'm'],
    dm: ['dm', 'khối lượng của một đĩa mỏng', 'kg'], rh: [R`\rho`, 'khối lượng riêng', 'kg/m³'], yd: ['y', 'bán kính đĩa', 'm'], dx: ['dx', 'bề dày đĩa', 'm'], dI: ['dI_x', 'mômen quán tính của một đĩa', 'kg·m²'], I: ['I', 'mômen quán tính khối lượng', 'kg·m²'], kq: ['k', 'bán kính quán tính', 'm'], IG: ['I_G', 'mômen quán tính quanh trục qua trọng tâm', 'kg·m²'], dd: ['d', 'khoảng cách giữa hai trục', 'm'],
    rh2: ['r', 'bán kính của hình', 'm'], ll: ['l', 'chiều dài thanh', 'm'],
  }, {
    dv1: 'W m g', cb1: 'sF', cb2: 'Fs ks l l0', cb3: 'kT k12', vr1: 'sF sMA', vr2: 'FR w0 h yb', vr3: 'Fv F rv', vr4: 'Mx xyz Fx',
    dh1: 'v s t a', dh2: 'a s v', dh3: 'v v0 a t s s0', dh4: 'v v0 a s s0', cg1: 'x x0 v0 th0 t g', cg2: 'at an vd v rho', cg3: 'vr rd r td', cg4: 'ar r rd td',
    rr1: 'sA ld vA', rr2: 'vAB vAv', lg1: 'sFx m ax', lg2: 'Ff mu N', lg3: 'sFn m v rho', cn1: 'm v12 U12', cn2: 'U F thF ss', cn3: 'P U t F v thF',
    xl1: 'm v12 F t12', xl2: 'mAB vAB1 vc', vp1: 'om th t al', vp2: 'om om0 al th', vp3: 'v om rq at al an', vp4: 'omA rA', vp5: 'vAv omv rBA', vp6: 'v om rIC',
    qt1: 'dm rh yd dx dI', qt2: 'kq I m', qt3: 'I IG m dd',
    'dv/Khối lượng khác trọng lượng': 'W m g', 'cb/Dây, ròng rọc và lò xo': 'Fs ks sd l l0', 'cb/Hai phương trình cân bằng': 'sF',
    'vr/Bài phẳng: ba phương trình': 'sF sMA', 'vr/Tải phân bố hình tam giác': 'FR w0 h yb', 'vr/Bài không gian: sáu phương trình': 'Fv F rv Mx xyz Fx',
    'dh/Chọn công thức': 'a t s v', 'dh/Gia tốc không đổi': 'v v0 a t s s0', 'cg/Trục x, y và bài ném xiên': 'x x0 v0 th0 t g', 'cg/Tiếp tuyến và pháp tuyến': 'at an a vd v rho vv', 'cg/Tọa độ cực': 'vr ar r rd td',
    'rr/Các bước làm bài ròng rọc': 'sA ld vA aA', 'rr/Dây nằm nghiêng': 's dn v t', 'rr/Vận tốc tương đối': 'vAB vAv',
    'lg/Hai hình phải vẽ': 'sFv m vv', 'lg/Các bước làm': 'Ff mu N sFx m ax W', 'lg/Chạy trên đường tròn': 'sFn m v rho',
    'cn/Công của các lực': 'U F thF ss W hh Ff', 'cn/Nguyên lý công và năng lượng': 'Tk U12 m v', 'cn/Công suất': 'P U t F v thF epsi',
    'xl/Xung lượng và động lượng': 'm v12 F t12 dt', 'xl/Bảo toàn động lượng': 'mAB v4',
    'vp/Quay quanh trục cố định': 'th om al v rq at an', 'vp/Puli và bánh răng': 'omA alA rA', 'vp/Vận tốc tương đối của hai điểm': 'vAv omv rBA', 'vp/Tâm quay tức thời': 'v om rIC',
    'qt/Cắt thành đĩa mỏng': 'dm rh yd dx dI', 'qt/Bán kính quán tính và dời trục': 'kq I m IG dd', 'qt/Các hình hay gặp': 'm rh2 ll',
  });
}
