/* Tính toán khoa học của Minh Nê. Chủ đề, số trang và ví dụ lấy từ 8 tệp slide chương 0, 2 đến 8. Chương 1 (Matlab) không làm vì người dùng chọn bỏ. Câu hỏi do app soạn theo slide, không phải đề cũ.
   Các tệp đi kèm: mn-ttkh-hinh.js (hình), mn-ttkh-lythuyet.js (bài học, cần nhớ), mn-ttkh-tuluan.js (bài làm tay), mn-ttkh-dienbang.js (chạy từng bước, điền bảng). */
ART.MNTTKH = () => `<path d="M26 150H180M44 176V26" opacity=".4"/><path d="M36 168C86 164 128 120 162 34" stroke-width="2.6"/><path d="M158 44L112 150M112 128L84 160" opacity=".55" stroke-dasharray="3 5"/><path d="M158 44V150M112 128V150" opacity=".4"/><circle cx="158" cy="44" r="5" fill="currentColor"/><circle cx="112" cy="128" r="5" fill="currentColor"/><circle cx="92" cy="150" r="7" fill="var(--p)"/><circle cx="92" cy="150" r="3" fill="currentColor"/>`; // Newton trượt về nghiệm
STUDY.add('MNTTKH', {
  name: 'Tính toán khoa học', code: 'SoICT', who: 'mn', tone: 'slate', src: 'Soạn từ slide',
  files: {
    c0: ['Chương_0_Mở_đầu.pdf', 18], c2: ['Chương_2_Giải_Hệ_Phương_Trình_Tuyến_Tính.pdf', 83], c3: ['Chương_3_Đường_Cong_Khớp.pdf', 61], c4: ['Chương_4_Giải_Phương_Trình_Phi_Tuyến.pdf', 66],
    c5: ['Chương_5_Tính_gần_đúng_Đạo_hàm_và_Tích_phân.pdf', 31], c6: ['Chương_6_-_Phương_Trình_Vi_Phân.pdf', 35], c7: ['Chương_7_Các_Phương_Pháp_Cực_Tiểu_Không_Ràng_Buộc.pdf', 65], c8: ['Chương_8_Quy_Hoạch_Tuyến_Tính.pdf', 162],
  },
  /* rd: có tab Lộ trình và Cần nhớ. min: số phút học bài. */
  rd: 1, thy: {},
  topics: [
    { id: 'ss', min: 20, n: 'Sai số và điều kiện của bài toán', read: [[['c0', 7, 17]]] },
    { id: 'ge', min: 40, n: 'Khử Gauss và phân tích LU', read: [[['c2', 10, 41]], [['c2', 42, 58]]] },
    { id: 'ch', min: 30, n: 'Chuẩn, số điều kiện và sai số nghiệm', read: [[['c2', 59, 82]]] },
    { id: 'nh', min: 40, n: 'Nội suy Lagrange và spline', read: [[['c3', 5, 25]], [['c3', 26, 46]]] },
    { id: 'hq', min: 25, n: 'Hồi quy bình phương tối thiểu', read: [[['c3', 47, 60]]] },
    { id: 'cd', min: 30, n: 'Phương pháp chia đôi và dây cung', read: [[['c4', 5, 24]]] },
    { id: 'nt', min: 40, n: 'Newton, cát tuyến, lặp và Bairstow', read: [[['c4', 25, 45]], [['c4', 46, 63]]] },
    { id: 'dh', min: 25, n: 'Tính gần đúng đạo hàm', read: [[['c5', 4, 14]]] },
    { id: 'tp', min: 30, n: 'Tính gần đúng tích phân', read: [[['c5', 15, 30]]] },
    { id: 'vp', min: 45, n: 'Phương trình vi phân: Euler và Runge-Kutta', read: [[['c6', 5, 20]], [['c6', 21, 31]]] },
    { id: 'ct', min: 35, n: 'Cực tiểu một biến', read: [[['c7', 10, 26]], [['c7', 28, 36]]] },
    { id: 'gd', min: 40, n: 'Gradient và Newton nhiều biến', read: [[['c7', 38, 64]]] },
    { id: 'dh1', min: 60, n: 'Quy hoạch tuyến tính và đơn hình', read: [[['c8', 6, 51]], [['c8', 54, 94]]] },
    { id: 'hp', min: 50, n: 'Đơn hình hai pha và đối ngẫu', read: [[['c8', 95, 118]], [['c8', 119, 162]]] },
  ],
});
{
  const T = String.raw, Q = (t, L) => STUDY.quiz('MNTTKH', t, L.map(([q, a, k, e, r]) => ({ q, a, k, e, r })));
  Q('ss', [
    [T`Coi Trái Đất là hình cầu tròn trịa để tính diện tích là gây ra loại sai số nào?`, ['Sai số dữ liệu đầu vào', 'Sai số mô hình', 'Sai số rút gọn', 'Sai số làm tròn'], 1, 'Ta đã lý tưởng hóa bài toán khi lập mô hình, nên đó là sai số mô hình.', ['c0', 8, 9]],
    [T`Dừng một chuỗi vô hạn sau 10 số hạng gây ra loại sai số nào?`, ['Sai số làm tròn', 'Sai số mô hình', 'Sai số rút gọn', 'Sai số dữ liệu đầu vào'], 2, 'Sai số rút gọn xuất hiện khi phải ngắt một quá trình vô hạn.', ['c0', 8, 8]],
    [T`$x=200$ được xấp xỉ bằng $\hat x=198$. Sai số tương đối là bao nhiêu?`, ['0,01', '2', '0,02', '0,99'], 0, T`$\dfrac{|198-200|}{200}=0{,}01$. Số 2 là sai số tuyệt đối.`, ['c0', 10, 10]],
    [T`Sai số tương đối của một xấp xỉ là $3\cdot10^{-4}$. Theo định nghĩa trong slide, xấp xỉ đó đúng tương đối đến mấy chữ số?`, ['r = 3', 'r = 4', 'r = 5', 'r = 2'], 1, T`$0{,}5\cdot10^{-4}<3\cdot10^{-4}\le5\cdot10^{-4}$ nên $r=4$.`, ['c0', 10, 11]],
    [T`Bài toán có điều kiện tồi là bài toán thế nào?`, ['Không có nghiệm', 'Thuật toán chạy rất chậm', 'Sai số nhỏ trong dữ liệu dẫn đến sai số lớn trong lời giải', 'Dữ liệu vào quá nhiều'], 2, 'Điều kiện nói về bản thân bài toán: lời giải nhạy tới mức nào với dữ liệu vào.', ['c0', 12, 12]],
    [T`Khái niệm ổn định số nói về điều gì?`, ['Về thuật toán, khi có sai số làm tròn', 'Về dữ liệu đo đạc', 'Về mô hình toán học', 'Về tốc độ của máy tính'], 0, 'Thuật toán không ổn định nếu sai số làm tròn có thể dẫn đến sai số lớn trong kết quả. Còn điều kiện tốt hay tồi là chuyện của bài toán.', ['c0', 14, 14]],
    [T`Độ chính xác máy $\varepsilon_M$ cho biết điều gì?`, ['Số lớn nhất máy lưu được', 'Số phép tính mỗi giây', 'Chặn trên của sai số tuyệt đối', 'Chặn trên của sai số tương đối khi biểu diễn một số thực trong máy'], 3, T`$\dfrac{|fl(x)-x|}{|x|}\le\varepsilon_M$. Đây là giới hạn của sai số tương đối mà ta có thể mong đợi.`, ['c0', 13, 13]],
  ]);
  Q('ge', [
    [T`Khử $x_1$ ở phương trình $-3x_1+2x_2+6x_3=4$ nhờ phương trình trụ $10x_1-7x_2=7$. Nhân tử bằng bao nhiêu?`, ['0,3', '−0,3', '−3,33', '7'], 1, T`Nhân tử = hệ số cần khử chia cho phần tử trụ: $-3/10=-0{,}3$.`, ['c2', 21, 21]],
    [T`Vì sao cần đổi dòng để phần tử trụ có trị tuyệt đối lớn?`, ['Để số phép tính ít đi', 'Để ma trận thành đối xứng', 'Để nhân tử không quá lớn, sai số làm tròn không bị phóng to', 'Để định thức dương'], 2, 'Trụ gần 0 làm nhân tử rất lớn. Sai số làm tròn bị nhân lên theo. Chọn trụ lớn nhất thì mọi nhân tử có trị tuyệt đối không quá 1.', ['c2', 41, 48]],
    [T`Phân tích LU có đổi dòng thỏa hệ thức nào?`, ['LU = PA', 'LU = AP', 'PL = UA', 'UL = A'], 0, 'P ghi lại các lần đổi dòng của A, nên P đứng bên trái A.', ['c2', 25, 25]],
    [T`Đã có $LU=PA$. Giải $Ax=b$ theo thứ tự nào?`, ['Giải Ux = b rồi Ly = x', 'Giải Ly = b rồi Ux = Pb', 'Giải Ly = Pb rồi Ux = y', 'Giải Ux = Pb rồi Ly = x'], 2, T`$Ax=b\Rightarrow PAx=Pb\Rightarrow L(Ux)=Pb$. Đặt $y=Ux$: khử xuôi tìm y, rồi thế ngược tìm x.`, ['c2', 39, 39]],
    [T`Vectơ hoán vị $p=[2\;4\;3\;1]$ nghĩa là gì?`, ['Dòng 1 của PX là dòng 2 của X', 'Dòng 2 của PX là dòng 1 của X', 'Cột 1 đổi với cột 2', 'Nhân dòng 1 với 2'], 0, 'Phần tử thứ i của p cho biết dòng thứ i của PX lấy từ dòng nào của X.', ['c2', 28, 29]],
    [T`Giải hệ tam giác trên $Ux=b$ bắt đầu từ đâu?`, ['Phương trình đầu tiên', 'Phương trình có hệ số lớn nhất', 'Phương trình bất kỳ', 'Phương trình cuối cùng'], 3, 'Phương trình cuối chỉ còn một ẩn nên tính được ngay, rồi thay dần lên trên.', ['c2', 31, 32]],
    [T`Trong bốn bộ nhân tử sau, bộ nào không thể xuất hiện khi luôn chọn trụ có trị tuyệt đối lớn nhất?`, ['0,5 và −0,3', '1 và 0', '−1 và 0,25', '2,5 và −0,1'], 3, 'Trụ lớn nhất cột thì mọi nhân tử có trị tuyệt đối không quá 1. Nhân tử 2,5 là dấu hiệu quên đổi dòng.', ['c2', 41, 48]],
  ]);
  Q('ch', [
    [T`Cho $x=(3,-4,0)$. $\|x\|_1$, $\|x\|_2$, $\|x\|_\infty$ lần lượt bằng`, ['7; 5; 4', '−1; 5; 3', '5; 7; 4', '7; 25; 4'], 0, T`$3+4=7$, $\sqrt{9+16}=5$, số lớn nhất về trị tuyệt đối là 4.`, ['c2', 63, 63]],
    [T`$\|A\|_\infty$ của ma trận bằng`, ['Tổng trị tuyệt đối theo cột, lấy lớn nhất', 'Phần tử lớn nhất', 'Tổng trị tuyệt đối theo dòng, lấy lớn nhất', 'Căn của tổng bình phương'], 2, 'Chuẩn vô cùng đi theo dòng, chuẩn 1 đi theo cột, căn tổng bình phương là chuẩn Frobenius.', ['c2', 66, 66]],
    [T`Số điều kiện của ma trận A là`, [T`$\|A\|/\|A^{-1}\|$`, T`$\|A\|\cdot\|A^{-1}\|$`, T`$\det A$`, T`$1/\det A$`], 1, T`$\mathrm{cond}(A)=\|A\|\cdot\|A^{-1}\|$, quy ước bằng $\infty$ khi A suy biến.`, ['c2', 67, 67]],
    [T`$D=\mathrm{diag}(100;\,1;\,0{,}01)$. $\mathrm{cond}(D)$ bằng`, ['1', '100', '101,01', '10000'], 3, T`Ma trận đường chéo: $\dfrac{\max|d_i|}{\min|d_i|}=\dfrac{100}{0{,}01}=10^4$. Chú ý $\det D=1$ mà số điều kiện vẫn lớn.`, ['c2', 69, 69]],
    [T`Khẳng định nào sai?`, [T`$\mathrm{cond}(I)=1$`, T`$\mathrm{cond}(\alpha A)=\mathrm{cond}(A)$ với $\alpha\ne0$`, 'Định thức gần 0 thì chắc chắn số điều kiện lớn', T`$\mathrm{cond}(A)\ge1$ với mọi A`], 2, T`$A=0{,}01\,I$ có định thức rất nhỏ nhưng $\mathrm{cond}(A)=1$. Định thức không đo được mức gần suy biến.`, ['c2', 68, 69]],
    [T`$\mathrm{cond}(A)=500$, vế phải bị lệch tương đối $0{,}1\%$. Nghiệm lệch tương đối nhiều nhất là`, ['0,1%', '5%', '50%', '500%'], 2, T`$\dfrac{\|\Delta x\|}{\|x\|}\le\mathrm{cond}(A)\dfrac{\|\Delta b\|}{\|b\|}=500\times0{,}1\%=50\%$.`, ['c2', 71, 72]],
    [T`Dữ liệu đúng 16 chữ số, $\mathrm{cond}(A)\approx10^6$. Nghiệm tính được còn đúng khoảng mấy chữ số?`, ['16', '10', '6', '22'], 1, T`Mất khoảng $\log_{10}\mathrm{cond}(A)=6$ chữ số, còn khoảng 10.`, ['c2', 74, 74]],
  ]);
  Q('nh', [
    [T`Có bao nhiêu đa thức bậc không quá 3 đi qua 4 điểm có hoành độ khác nhau?`, ['Không có', 'Đúng một', 'Bốn', 'Vô số'], 1, 'Định lý duy nhất: N + 1 nút phân biệt cho đúng một đa thức nội suy bậc không quá N.', ['c3', 13, 13]],
    [T`Hàm cơ sở Lagrange $V_1(x)$ của ba nút 0, 1, 2 là`, [T`$\dfrac{(x-1)(x-2)}{2}$`, T`$x(x-2)$`, T`$-x(x-2)$`, T`$\dfrac{x(x-1)}{2}$`], 2, T`Bỏ nút 1: $\dfrac{(x-0)(x-2)}{(1-0)(1-2)}=-x(x-2)$. Thử lại: tại $x=1$ được 1, tại 0 và 2 được 0.`, ['c3', 16, 17]],
    [T`Giá trị $V_2(x_2)$ và $V_2(x_0)$ bằng`, ['1 và 0', '0 và 1', '1 và 1', 'Tùy bộ dữ liệu'], 0, 'Hàm cơ sở bằng 1 ở nút của mình và bằng 0 ở mọi nút khác.', ['c3', 16, 16]],
    [T`Ba điểm (−1; 0), (0; 1), (1; 3). Đa thức nội suy là`, [T`$1+x+x^2$`, T`$1+1{,}5x+0{,}5x^2$`, T`$1+2x$`, T`$0{,}5+1{,}5x+x^2$`], 1, T`Thử $x=0$ được 1, $x=1$ được 3, $x=-1$ được $1-1{,}5+0{,}5=0$.`, ['c3', 14, 14]],
    [T`Nhiều điểm cách đều mà dùng một đa thức bậc cao thì hay gặp chuyện gì?`, ['Đường cong dao động mạnh ở gần hai đầu', 'Đường cong không đi qua các điểm', 'Không tính được', 'Sai số luôn bằng 0'], 0, 'Phần L(x) trong công thức sai số nhỏ ở tâm và tăng dần ra biên. Vì vậy người ta dùng spline.', ['c3', 24, 24]],
    [T`Spline tuyến tính đi qua (0; 1) và (1; 3). Trên đoạn đó $S(x)$ bằng`, [T`$3x+1$`, T`$x+1$`, T`$2x+3$`, T`$2x+1$`], 3, T`Hệ số góc $\dfrac{3-1}{1-0}=2$, nên $S=1+2(x-0)$.`, ['c3', 31, 31]],
    [T`Tại nút nằm trong, spline bậc ba phải liên tục tới mức nào?`, ['Chỉ giá trị hàm', 'Giá trị và đạo hàm cấp một', 'Giá trị, đạo hàm cấp một và cấp hai', 'Cả đạo hàm cấp ba'], 2, 'Liên tục cả đạo hàm cấp một và cấp hai nên nhìn trơn. Điều kiện biên thêm vào cho đủ số phương trình.', ['c3', 36, 38]],
    [T`Điều kiện biên tự nhiên của spline bậc ba là`, ['Đạo hàm cấp một ở hai đầu bằng 0', 'Đạo hàm cấp hai ở hai đầu bằng 0', 'Giá trị ở hai đầu bằng nhau', 'Đạo hàm cấp ba liên tục ở nút thứ hai'], 1, T`$p_1''(x_0)=0$ và $p_N''(x_N)=0$.`, ['c3', 38, 38]],
  ]);
  Q('hq', [
    [T`Hồi quy khác nội suy ở chỗ nào?`, ['Hồi quy bắt buộc đi qua mọi điểm', 'Hồi quy không cần đi qua các điểm, chỉ cần tổng sai số nhỏ nhất', 'Hồi quy chỉ dùng cho 2 điểm', 'Hồi quy luôn cho đường cong bậc ba'], 1, 'Dữ liệu đo có nhiễu nên không ép đường cong đi qua từng điểm.', ['c3', 47, 48]],
    [T`Bình phương tối thiểu tìm m, b để đại lượng nào nhỏ nhất?`, [T`$\sum(f_i-(mx_i+b))$`, T`$\max|f_i-(mx_i+b)|$`, T`$\sum(f_i-(mx_i+b))^2$`, T`$\sum x_if_i$`], 2, 'Tổng bình phương các độ lệch theo phương thẳng đứng.', ['c3', 48, 48]],
    [T`Dữ liệu x: 1, 3, 4, 5 và f: 2, 4, 3, 1. Hệ phương trình cho m, b là`, [T`$51m+13b=31$ và $13m+4b=10$`, T`$13m+51b=31$ và $4m+13b=10$`, T`$51m+13b=10$ và $13m+4b=31$`, T`$51m+4b=31$ và $13m+13b=10$`], 0, T`$\sum x^2=51$, $\sum x=13$, $\sum xf=31$, $\sum f=10$, $N=4$.`, ['c3', 50, 51]],
    [T`Đường hồi quy tuyến tính luôn đi qua điểm nào?`, ['Điểm đầu tiên', 'Gốc tọa độ', 'Điểm có f lớn nhất', T`Điểm $(\bar x;\bar f)$, trung bình của x và của f`], 3, T`Chia phương trình $m\sum x_i+Nb=\sum f_i$ cho N được $m\bar x+b=\bar f$.`, ['c3', 50, 50]],
    [T`Khớp $y=a_0+a_1x+a_2x^2$ thì hệ phương trình chuẩn có mấy ẩn và cần tổng lũy thừa của x tới bậc mấy?`, ['3 ẩn, bậc 4', '3 ẩn, bậc 2', '2 ẩn, bậc 4', '4 ẩn, bậc 3'], 0, T`Ẩn là $a_0,a_1,a_2$. Phần tử cuối của ma trận là $\sum x_i^{2M}$ với $M=2$, tức bậc 4.`, ['c3', 53, 55]],
    [T`Sai số cực đại $E_\infty$ của một đường cong khớp là`, ['Trung bình các trị tuyệt đối của độ lệch', 'Trị tuyệt đối lớn nhất của độ lệch', 'Căn của trung bình bình phương', 'Tổng các độ lệch'], 1, T`$E_\infty=\max|f(x_k)-y_k|$, $E_1$ là trung bình trị tuyệt đối, $E_2$ là căn của trung bình bình phương.`, ['c3', 47, 47]],
  ]);
  Q('cd', [
    [T`Đoạn nào là khoảng phân ly nghiệm của $f(x)=x^2-2$?`, ['[0; 1]', '[2; 3]', '[1; 2]', '[−1; 1]'], 2, T`$f(1)=-1$, $f(2)=2$ trái dấu.`, ['c4', 6, 6]],
    [T`Đang có [a; c], điểm giữa b. Nếu $f(a)f(b)<0$ thì khoảng mới là`, ['[a; b]', '[b; c]', '[a; c]', 'Dừng lại'], 0, 'f đổi dấu giữa a và b nên nghiệm nằm ở đó.', ['c4', 13, 14]],
    [T`Chia đôi trên [0; 2] với độ chính xác $\varepsilon=0{,}01$. Cần ít nhất mấy lần chia?`, ['6', '7', '8', '200'], 2, T`$n\ge\log_2\dfrac{2}{0{,}01}=\log_2200\approx7{,}64$ nên $n=8$. Bảng trong slide có 9 dòng vì dòng đầu là khoảng ban đầu.`, ['c4', 13, 15]],
    [T`Phương pháp chia đôi không tìm được nghiệm trong trường hợp nào?`, ['Hàm không có công thức', 'Nghiệm kép, đồ thị chạm trục rồi quay lại', 'Hàm giảm', 'Khoảng phân ly dài'], 1, 'Nghiệm kép không làm f đổi dấu nên không có khoảng phân ly nghiệm.', ['c4', 17, 18]],
    [T`Hội tụ của phương pháp chia đôi thuộc loại nào?`, ['Tuyến tính', 'Trên tuyến tính', 'Bình phương', 'Bậc ba'], 0, 'Mỗi lần sai số còn một nửa, tức r = 1 với hằng số 1/2.', ['c4', 9, 16]],
    [T`Phương pháp dây cung chọn điểm b thế nào?`, ['Trung điểm của [a; c]', 'Chỗ tiếp tuyến tại a cắt trục hoành', 'Chỗ đường thẳng nối (a; f(a)) và (c; f(c)) cắt trục hoành', 'Điểm có f nhỏ nhất'], 2, T`$b=\dfrac{a f(c)-c f(a)}{f(c)-f(a)}$.`, ['c4', 21, 22]],
    [T`$f(1)=-2$, $f(2)=4$. Bước đầu của phương pháp dây cung trên [1; 2] cho b bằng`, ['1,5', '1,6667', '1,25', '1,3333'], 3, T`$b=\dfrac{1\cdot4-2\cdot(-2)}{4-(-2)}=\dfrac86=1{,}3333$.`, ['c4', 22, 22]],
  ]);
  Q('nt', [
    [T`Một bước Newton cho $f(x)=x^2-2$ từ $x_0=4$ cho $x_1$ bằng`, ['2,25', '1,75', '6,25', '2'], 0, T`$x_1=4-\dfrac{14}{8}=2{,}25$.`, ['c4', 33, 33]],
    [T`Newton hội tụ bậc mấy khi xuất phát đủ gần nghiệm đơn?`, ['r = 1', 'r ≈ 1,618', 'r = 2', 'r = 3'], 2, 'Bình phương: số chữ số đúng tăng khoảng gấp đôi sau mỗi bước.', ['c4', 30, 30]],
    [T`Phương pháp cát tuyến hơn Newton ở điểm nào?`, ['Hội tụ nhanh hơn', 'Không cần tính đạo hàm', 'Luôn hội tụ', 'Chỉ cần một điểm xuất phát'], 1, 'Thay đạo hàm bằng độ dốc qua hai điểm gần nhất. Đổi lại cần hai điểm khởi tạo và hội tụ bậc khoảng 1,618.', ['c4', 38, 40]],
    [T`Với $f(x)=\mathrm{sign}(x-a)\sqrt{|x-a|}$, phương pháp Newton`, ['Hội tụ bình phương', 'Hội tụ sau một bước', 'Phân kỳ ra vô cùng', 'Nhảy qua nhảy lại giữa hai điểm đối xứng qua a'], 3, 'Tiếp tuyến tại điểm nào cũng cắt trục hoành ở điểm đối xứng qua a, nên lặp mãi.', ['c4', 34, 35]],
    [T`Lặp $x_{k+1}=g(x_k)$ hội tụ tới điểm bất động khi quanh điểm đó`, [T`$|g'(x)|<1$`, T`$g'(x)>1$`, T`$g(x)=0$`, T`$g'(x)=1$`], 0, 'Mỗi bước khoảng cách tới điểm bất động co lại theo hệ số |g′|.', ['c4', 56, 56]],
    [T`Giải $x^2-x-2=0$ quanh nghiệm 2. Chọn g nào thì hội tụ?`, [T`$g=x^2-2$`, T`$g=\sqrt{x+2}$`, 'Cả hai', 'Không hàm nào'], 1, T`$g'(2)=4$ với $x^2-2$ nên chạy xa. $g'(2)=\dfrac1{2\sqrt4}=0{,}25$ với $\sqrt{x+2}$ nên hội tụ.`, ['c4', 52, 56]],
    [T`Phương pháp Bairstow dùng để làm gì?`, ['Giải mọi phương trình phi tuyến', 'Tính đạo hàm của đa thức', T`Tìm nhân tử bậc hai $x^2+px+q$ của một đa thức`, 'Tìm khoảng phân ly nghiệm'], 2, T`Chỉnh p, q để phần dư $b_0+b_1x$ bằng 0. Nhờ nhân tử bậc hai mà tìm được cả nghiệm phức.`, ['c4', 59, 63]],
    [T`Phương pháp nào cần biết khoảng phân ly nghiệm?`, ['Newton và cát tuyến', 'Lặp và Bairstow', 'Newton và lặp', 'Chia đôi và dây cung'], 3, 'Xem bảng tổng kết: chỉ chia đôi và dây cung ghi Có ở cột khoảng phân ly.', ['c4', 63, 63]],
  ]);
  Q('dh', [
    [T`Công thức sai phân thuận là`, [T`$\dfrac{f(x)-f(x-h)}h$`, T`$\dfrac{f(x+h)-f(x)}h$`, T`$\dfrac{f(x+h)-f(x-h)}{2h}$`, T`$\dfrac{f(x+h)-f(x-h)}h$`], 1, 'Thuận dùng điểm phía trước, ngược dùng điểm phía sau.', ['c5', 5, 5]],
    [T`$f(1)=2$, $f(1{,}1)=2{,}42$, $f(0{,}9)=1{,}62$. Sai phân trung tâm cho $f'(1)$ bằng`, ['4,2', '3,8', '4', '8'], 2, T`$\dfrac{2{,}42-1{,}62}{0{,}2}=4$.`, ['c5', 10, 10]],
    [T`Sai số rút gọn của sai phân trung tâm có bậc`, [T`$O(h^2)$`, T`$O(h)$`, T`$O(h^3)$`, T`$O(1)$`], 0, 'Các số hạng h bậc lẻ trong khai triển Taylor triệt tiêu, còn lại h². Thuận và ngược chỉ có O(h).', ['c5', 11, 11]],
    [T`Vì sao không nên lấy h thật nhỏ?`, ['Vì công thức không còn đúng', 'Vì tính lâu hơn', 'Vì sai số rút gọn tăng', 'Vì sai số làm tròn tăng, tỉ lệ với 1/h'], 3, 'Hai giá trị hàm gần bằng nhau bị trừ rồi chia cho số rất nhỏ. Với sai phân thuận, h tốt nhất khoảng √ε.', ['c5', 6, 8]],
    [T`Giảm h đi 10 lần (còn xa mức sai số làm tròn) thì sai số của sai phân trung tâm giảm khoảng`, ['10 lần', '100 lần', '1000 lần', 'Không đổi'], 1, 'Sai số tỉ lệ h² nên giảm 10² = 100 lần. Bảng so sánh trong slide thể hiện đúng điều này.', ['c5', 12, 12]],
    [T`Công thức gần đúng của $f''(x)$ là`, [T`$\dfrac{f(x+h)-f(x-h)}{h^2}$`, T`$\dfrac{f(x+h)+f(x-h)}{2h}$`, T`$\dfrac{f(x+h)-2f(x)+f(x-h)}{h^2}$`, T`$\dfrac{f(x+h)-2f(x)+f(x-h)}{2h}$`], 2, 'Cộng hai khai triển Taylor tại x + h và x − h rồi rút f″.', ['c5', 13, 13]],
  ]);
  Q('tp', [
    [T`Công thức hình thang một khoảng cho $\int_0^2x^2dx$ bằng`, ['8/3', '4', '2', '8'], 1, T`$\dfrac{f(0)+f(2)}2\cdot(2-0)=\dfrac{0+4}2\cdot2=4$. Giá trị đúng là 8/3.`, ['c5', 24, 24]],
    [T`Trong công thức hình thang mở rộng, các điểm ở giữa có hệ số`, ['1', '4', '2', 'xen kẽ 4 và 2'], 2, 'Mỗi điểm giữa thuộc hai hình thang nên tính hai lần.', ['c5', 27, 27]],
    [T`Dãy hệ số của Simpson 1/3 mở rộng với n = 6 là`, ['1, 4, 2, 4, 2, 4, 1', '1, 2, 2, 2, 2, 2, 1', '1, 3, 3, 2, 3, 3, 1', '1, 4, 4, 2, 4, 4, 1'], 0, 'Chỉ số lẻ hệ số 4, chỉ số chẵn ở giữa hệ số 2.', ['c5', 29, 29]],
    [T`Điều kiện để dùng Simpson 1/3 mở rộng là`, ['n chia hết cho 3', 'n là số lẻ', 'n bất kỳ', 'n là số chẵn'], 3, 'Mỗi parabol cần hai khoảng liền nhau nên n phải chẵn.', ['c5', 28, 29]],
    [T`Tăng n gấp đôi thì sai số của hình thang mở rộng giảm khoảng`, ['4 lần', '2 lần', '16 lần', '8 lần'], 0, 'Sai số tỉ lệ h². Simpson 1/3 tỉ lệ h⁴ nên giảm khoảng 16 lần.', ['c5', 23, 25]],
    [T`Simpson 1/3 tính đúng tuyệt đối tích phân của`, ['mọi hàm', 'chỉ hàm bậc nhất', 'đa thức bậc không quá 3', 'đa thức bậc không quá 5'], 2, 'Sai số có đạo hàm cấp bốn, mà đạo hàm cấp bốn của đa thức bậc 3 bằng 0.', ['c5', 23, 28]],
    [T`Công thức Newton-Cotes được dựng bằng cách nào?`, ['Lấy đạo hàm của f', 'Thay f bằng đa thức nội suy trên lưới cách đều rồi tích phân đa thức đó', 'Chọn điểm ngẫu nhiên', 'Giải phương trình vi phân'], 1, 'Bậc 1 ra hình thang, bậc 2 ra Simpson 1/3, bậc 3 ra Simpson 3/8.', ['c5', 20, 23]],
  ]);
  Q('vp', [
    [T`Công thức Euler thuận là`, [T`$y_{n+1}=y_n+hf(y_{n+1},t_{n+1})$`, T`$y_{n+1}=y_n+hf(y_n,t_n)$`, T`$y_{n+1}=y_n+\frac h2f(y_n,t_n)$`, T`$y_{n+1}=hf(y_n,t_n)$`], 1, 'Dùng độ dốc ở điểm đang đứng. Vế phải dùng yₙ₊₁ là Euler ngược, một công thức ẩn.', ['c6', 10, 11]],
    [T`$y'=t+y$, $y(0)=1$, $h=0{,}1$. Euler thuận cho $y(0{,}1)$ bằng`, ['1,1', '1,01', '1,11', '1,2'], 0, T`$1+0{,}1\cdot(0+1)=1{,}1$.`, ['c6', 11, 11]],
    [T`Với $y'=-\alpha y$, Euler thuận mất ổn định khi`, [T`$\alpha h<1$`, T`$\alpha h=1$`, T`$1<\alpha h<2$`, T`$\alpha h>2$`], 3, T`Mỗi bước nhân với $1-\alpha h$. Khi $\alpha h>2$ thì $|1-\alpha h|>1$, biên độ tăng dần.`, ['c6', 13, 13]],
    [T`Giảm h đi 10 lần thì sai số toàn cục của Euler thuận giảm khoảng`, ['100 lần', '1000 lần', '10 lần', 'Không giảm'], 2, 'Sai số địa phương cỡ h², cộng dồn 1/h bước thì sai số toàn cục cỡ h.', ['c6', 20, 20]],
    [T`Đổi $y''-0{,}05y'+0{,}15y=0$ về hệ bậc nhất với $z=y'$ thì phương trình thứ hai là`, [T`$z'=0{,}05z-0{,}15y$`, T`$z'=-0{,}05z+0{,}15y$`, T`$z'=y$`, T`$z'=0{,}15z-0{,}05y$`], 0, T`$y''=0{,}05y'-0{,}15y$, thay $y'=z$. Phương trình thứ nhất là $y'=z$.`, ['c6', 14, 15]],
    [T`Trong Runge-Kutta bậc 2 của slide, $k_2$ bằng`, [T`$hf(y_n,t_n)$`, T`$hf(y_n+k_1,t_{n+1})$`, T`$hf(y_n+\frac12k_1,t_{n+1})$`, T`$hf(y_{n+1},t_n)$`], 1, T`Đi thử một bước Euler rồi đo độ dốc ở đó. Sau cùng lấy $\frac12(k_1+k_2)$.`, ['c6', 22, 24]],
    [T`Hệ số của $k_1,k_2,k_3,k_4$ trong Runge-Kutta bậc 4 loại 1/3 là`, ['1/4, 1/4, 1/4, 1/4', '1/8, 3/8, 3/8, 1/8', '1/6, 1/3, 1/3, 1/6', '1/6, 1/6, 1/3, 1/3'], 2, 'Tức là (k₁ + 2k₂ + 2k₃ + k₄)/6. Bộ 1/8, 3/8, 3/8, 1/8 là loại 3/8.', ['c6', 29, 30]],
    [T`Euler ngược khác Euler thuận ở chỗ`, ['Phải giải một phương trình để tìm yₙ₊₁', 'Không cần giá trị ban đầu', 'Đi từ cuối về đầu', 'Sai số bậc cao hơn hẳn'], 0, T`$y_{n+1}=y_n+hf(y_{n+1},t_{n+1})$ có ẩn ở cả hai vế. Bù lại nó ổn định hơn.`, ['c6', 18, 20]],
  ]);
  Q('ct', [
    [T`Điều kiện cần để $x^0$ là cực tiểu địa phương của hàm khả vi là`, [T`$f(x^0)=0$`, T`$\nabla f(x^0)=0$`, T`$\nabla f(x^0)>0$`, T`$f''(x^0)=0$`], 1, 'Điểm thỏa điều kiện này gọi là điểm dừng. Điểm dừng chưa chắc là cực tiểu.', ['c7', 22, 22]],
    [T`Hessian tại điểm dừng là $\begin{pmatrix}2&1\\1&2\end{pmatrix}$. Điểm đó là`, ['Cực đại', 'Điểm yên ngựa', 'Cực tiểu địa phương', 'Chưa kết luận được'], 2, 'Định thức con chính: 2 > 0 và 2·2 − 1·1 = 3 > 0 nên Hessian xác định dương.', ['c7', 24, 25]],
    [T`Hàm đơn cực tiểu trên [a; b], thử $x_1<x_2$ thấy $f(x_1)<f(x_2)$. Đoạn mới là`, [T`$[a;x_2]$`, T`$[x_1;b]$`, T`$[x_1;x_2]$`, T`$[a;x_1]$`], 0, 'Cực tiểu không thể nằm bên phải x₂.', ['c7', 28, 29]],
    [T`Trong sơ đồ chia đôi tìm cực tiểu, hai điểm thử đặt ở đâu?`, ['Ở 1/3 và 2/3 đoạn', 'Ở 0,382 và 0,618 đoạn', 'Ở hai đầu mút', 'Sát hai bên trung điểm, cách nhau e'], 3, T`$x_{1,2}=a+\dfrac{b-a}2\mp\dfrac e2$. Mỗi lần khoảng còn khoảng một nửa nhưng tốn hai lần tính hàm.`, ['c7', 30, 31]],
    [T`Lợi thế của lát cắt vàng so với sơ đồ chia đôi là`, ['Không cần hàm đơn cực trị', 'Từ bước thứ hai mỗi bước chỉ tính thêm một giá trị hàm', 'Tìm được cực trị toàn cục của mọi hàm', 'Khoảng giảm một nửa mỗi bước'], 1, 'Một trong hai điểm thử trùng điểm cũ nên dùng lại được giá trị hàm.', ['c7', 34, 36]],
    [T`Lát cắt vàng trên [0; 10], bước đầu có $x_1,x_2$ bằng`, ['3,82 và 6,18', '4 và 6', '3,33 và 6,67', '6,18 và 8,54'], 0, T`$0{,}382\cdot10$ và $0{,}618\cdot10$.`, ['c7', 34, 36]],
    [T`Phương pháp Fibonacci cần biết trước điều gì?`, ['Đạo hàm của f', 'Giá trị cực tiểu', 'Số bước N', 'Hessian'], 2, 'Tỉ lệ chia ở mỗi bước phụ thuộc N qua các số Fibonacci.', ['c7', 33, 33]],
  ]);
  Q('gd', [
    [T`Hướng giảm nhanh nhất của f tại x là`, [T`$\nabla f(x)$`, T`$-\nabla f(x)$`, T`$H(x)$`, 'Hướng của trục có đạo hàm bằng 0'], 1, 'Gradient chỉ hướng tăng nhanh nhất, nên đi ngược lại.', ['c7', 41, 42]],
    [T`$f=(3x_1-9)^2+(4x_2-10)^2$. $\nabla f$ tại (1; 2) bằng`, ['(−36; −16)', '(−12; −4)', '(36; 16)', '(−6; −2)'], 0, T`$6(3\cdot1-9)=-36$ và $8(4\cdot2-10)=-16$.`, ['c7', 64, 64]],
    [T`Thủ tục chọn bước thứ hai trong slide làm gì khi điều kiện giảm chưa thỏa?`, ['Tăng α gấp đôi', 'Đổi hướng', 'Chia đôi α rồi thử lại', 'Dừng thuật toán'], 2, T`Điều kiện: $f(u)-f(x^k)\le-\varepsilon\alpha\|\nabla f(x^k)\|^2$.`, ['c7', 43, 43]],
    [T`Phương pháp gradient hội tụ chậm khi nào?`, ['Khi đường mức là các vòng tròn', 'Khi f là hàm bậc nhất', 'Khi xuất phát đúng cực tiểu', 'Khi đường mức là elip rất dẹt'], 3, T`Đường đi zigzag. Ví dụ slide $\frac12(x_1^2+\gamma x_2^2)$ với γ lớn hoặc rất nhỏ thì chậm.`, ['c7', 46, 46]],
    [T`Phương pháp Newton nhiều biến cập nhật theo công thức`, [T`$x^{k+1}=x^k-[f''(x^k)]^{-1}\nabla f(x^k)$`, T`$x^{k+1}=x^k-\alpha\nabla f(x^k)$`, T`$x^{k+1}=x^k-f''(x^k)\nabla f(x^k)$`, T`$x^{k+1}=x^k+\nabla f(x^k)$`], 0, 'Khi làm tay thì giải hệ H·d = −∇f rồi cộng d vào.', ['c7', 48, 49]],
    [T`Newton đi tới cực tiểu của hàm bậc hai có Hessian xác định dương sau mấy bước?`, ['Vô số bước', 'Một bước', 'n bước', 'Tùy điểm xuất phát'], 1, 'Khai triển Taylor bậc hai của hàm bậc hai là chính nó, nên giải một lần là đúng.', ['c7', 48, 51]],
    [T`Phương pháp tìm kiếm theo tọa độ làm gì ở mỗi bước?`, ['Đi ngược gradient', 'Giải hệ với Hessian', 'Cực tiểu hóa theo từng biến một, giữ các biến khác cố định', 'Chọn điểm ngẫu nhiên'], 2, 'Không cần đạo hàm, lần lượt đi dọc từng trục.', ['c7', 56, 60]],
  ]);
  Q('dh1', [
    [T`Bài toán dạng chính tắc trong slide có`, ['Ràng buộc ≥, biến không âm', 'Ràng buộc =, biến không âm, hàm mục tiêu min', 'Ràng buộc ≤, biến tự do', 'Chỉ hai biến'], 1, 'Dạng chuẩn trong slide mới là ràng buộc ≥. Mọi bài đều đưa được về dạng chính tắc.', ['c8', 9, 18]],
    [T`Đưa $x_1+2x_2\le6$ về đẳng thức`, [T`$x_1+2x_2+x_3=6$, $x_3\ge0$`, T`$x_1+2x_2-x_3=6$, $x_3\ge0$`, T`$x_1+2x_2=6$`, T`$x_1+2x_2+x_3=6$, $x_3$ tùy ý`], 0, 'Dấu ≤ thì cộng biến bù. Dấu ≥ thì trừ biến bù.', ['c8', 13, 16]],
    [T`Bài max $13x_1+23x_2$ trong slide có các đỉnh (0; 32), (12; 28), (26; 14), (34; 0). Giá trị lớn nhất là`, ['736', '660', '800', '442'], 2, T`Tại (12; 28): $13\cdot12+23\cdot28=156+644=800$.`, ['c8', 29, 34]],
    [T`Trong bảng đơn hình của bài min, phương án là tối ưu khi`, [T`Mọi $\Delta_j\ge0$`, 'Cột phương án bằng 0', T`Có $\Delta_j=0$`, T`Mọi $\Delta_j\le0$`], 3, T`Slide định nghĩa $\Delta_j=\sum c_ix_{ij}-c_j$ và bài toán min nên tiêu chuẩn là $\Delta_j\le0$. Sách khác có thể đổi dấu.`, ['c8', 57, 60]],
    [T`Dòng $\Delta$ là 301; 108; −432; 0; 0; 198; 0. Cột xoay là`, ['A₁', 'A₂', 'A₃', 'A₆'], 0, 'Chọn Δ dương lớn nhất, 301.', ['c8', 78, 87]],
    [T`Cột phương án (9; 2; 6), cột xoay (1; 3; 1). Dòng xoay là`, ['Dòng 1', 'Dòng 2', 'Dòng 3', 'Không có'], 1, T`$\theta=9;\;2/3;\;6$. Nhỏ nhất là 2/3 ở dòng 2.`, ['c8', 79, 87]],
    [T`Cột xoay không có số dương nào thì kết luận`, ['Phương án đã tối ưu', 'Bài toán vô nghiệm', 'Hàm mục tiêu không bị chặn dưới, bài toán không có phương án tối ưu', 'Phải chọn cột khác'], 2, 'Có thể tăng biến đó mãi mà không biến cơ sở nào âm, f giảm vô hạn.', ['c8', 61, 62]],
    [T`Dòng xoay (2; 3; 1; −4), phần tử xoay là 3. Dòng xoay mới là`, ['(2; 1; 1; −4)', '(6; 9; 3; −12)', '(−1; 0; −2; −7)', '(2/3; 1; 1/3; −4/3)'], 3, 'Chia cả dòng cho phần tử xoay, kể cả cột phương án.', ['c8', 80, 83]],
  ]);
  Q('hp', [
    [T`Pha 1 của thuật toán đơn hình hai pha giải bài toán nào?`, ['Bài toán gốc', 'Min tổng các biến giả', 'Bài toán đối ngẫu', 'Max tổng các biến giả'], 1, 'Mục đích là tìm một phương án cơ sở chấp nhận được để bắt đầu.', ['c8', 97, 100]],
    [T`Pha 1 kết thúc với giá trị tối ưu bằng 3. Kết luận`, ['Bài gốc không có phương án chấp nhận được', 'Bài gốc có giá trị tối ưu 3', 'Chuyển sang pha 2', 'Bài gốc không bị chặn'], 0, 'Không thể đưa mọi biến giả về 0 nên các ràng buộc gốc mâu thuẫn nhau.', ['c8', 101, 104]],
    [T`Bắt đầu pha 2 phải làm gì với bảng cuối của pha 1?`, ['Giữ nguyên cả bảng', 'Chỉ đổi cột phương án', 'Bỏ các cột biến giả, thay lại hệ số cⱼ của bài gốc và tính lại dòng Δ', 'Làm lại từ đầu'], 2, 'Phần thân bảng giữ nguyên, chỉ hàm mục tiêu thay đổi.', ['c8', 105, 108]],
    [T`Bài gốc: min $c^Tx$, $Ax=b$, $x\ge0$. Bài đối ngẫu là`, [T`min $b^Ty$, $A^Ty\ge c$`, T`max $c^Ty$, $Ay\le b$`, T`max $b^Ty$, $Ay=c$`, T`max $b^Ty$, $A^Ty\le c$, y tùy ý`], 3, 'Ràng buộc đẳng thức cho biến đối ngẫu không bị ràng buộc dấu.', ['c8', 124, 130]],
    [T`Định lý đối ngẫu yếu nói: với x chấp nhận được của bài min và y chấp nhận được của bài đối ngẫu thì`, [T`$c^Tx\ge b^Ty$`, T`$c^Tx\le b^Ty$`, T`$c^Tx=b^Ty$`, T`$x=y$`], 0, 'Giá trị bài đối ngẫu luôn là cận dưới của bài min. Bằng nhau thì cả hai cùng tối ưu.', ['c8', 136, 140]],
    [T`Theo điều kiện độ lệch bù, nếu $x_j^*>0$ thì`, [T`$y_j^*=0$`, 'Ràng buộc đối ngẫu thứ j xảy ra dấu bằng', T`$c_j=0$`, 'Ràng buộc đối ngẫu thứ j là bất đẳng thức chặt'], 1, T`$x_j(c_j-\sum_ia_{ij}y_i)=0$, thừa số đầu khác 0 thì thừa số sau bằng 0.`, ['c8', 146, 150]],
    [T`Ví dụ Klee và Minty cho thấy điều gì?`, ['Đơn hình luôn chạy trong thời gian đa thức', 'Đơn hình không bao giờ dừng', 'Có bài toán làm đơn hình phải đi qua số bước tăng theo hàm mũ', 'Đối ngẫu mạnh không đúng'], 2, 'Trường hợp xấu nhất là hàm mũ, dù trong thực tế thuật toán chạy rất nhanh.', ['c8', 117, 118]],
  ]);
}
