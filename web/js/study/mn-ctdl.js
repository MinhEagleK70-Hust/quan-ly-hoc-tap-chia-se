/* Cấu trúc dữ liệu và thuật toán của Minh Nê. Chủ đề, số trang và nội dung lấy từ bài giảng SoICT (103 trang). Câu hỏi do app soạn theo bài giảng, không phải đề cũ. */
ART.MNCTDL = () => { const P = [[44, 60], [104, 36], [160, 70], [66, 128], [126, 112], [100, 168], [168, 144]], E = [[0, 1, 1], [1, 2, 0], [0, 3, 1], [3, 4, 1], [1, 4, 0], [2, 4, 0], [4, 6, 1], [3, 5, 1], [5, 6, 0]]; return E.map(([a, b, h]) => `<path d="M${P[a]}L${P[b]}" ${h ? 'stroke-width="2.6"' : 'opacity=".4"'}/>`).join('') + P.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="var(--p)"/><circle cx="${x}" cy="${y}" r="3" fill="currentColor"/>`).join(''); }; // cây khung
STUDY.add('MNCTDL', {
  name: 'Cấu trúc dữ liệu và thuật toán', code: 'SoICT', who: 'mn', tone: 'slate', src: 'Soạn từ bài giảng', rd: 1, thy: {},
  files: { L: ['SOICT_LectureNote_NhomCM_CTDL_TT.pdf', 103] },
  topics: [
    { id: 'cx', min: 25, n: 'Thuật toán và độ phức tạp', read: [[['L', 6, 12]]] },
    { id: 'dq', min: 20, n: 'Đệ quy và đệ quy có nhớ', read: [[['L', 13, 16]]] },
    { id: 'ql', min: 40, n: 'Quay lui, nhánh và cận', read: [[['L', 16, 28]]] },
    { id: 'tt', min: 30, n: 'Tham lam và chia để trị', read: [[['L', 29, 35]]] },
    { id: 'qh', min: 30, n: 'Quy hoạch động', read: [[['L', 36, 41]]] },
    { id: 'll', min: 25, n: 'Danh sách liên kết', read: [[['L', 42, 45]]] },
    { id: 'sq', min: 25, n: 'Ngăn xếp và hàng đợi', read: [[['L', 46, 51]]] },
    { id: 'cay', min: 25, n: 'Cây và duyệt cây', read: [[['L', 52, 57]]] },
    { id: 'sx', min: 45, n: 'Sắp xếp', read: [[['L', 58, 66]]] },
    { id: 'bst', min: 30, n: 'Tìm kiếm nhị phân và cây nhị phân tìm kiếm', read: [[['L', 67, 73]]] },
    { id: 'rb', min: 45, n: 'Cây đỏ đen và bảng băm', read: [[['L', 73, 84]]] },
    { id: 'dt', min: 25, n: 'Đồ thị, DFS và BFS', read: [[['L', 85, 90]]] },
    { id: 'kd', min: 45, n: 'Kruskal và Dijkstra', read: [[['L', 91, 102]]] },
  ],
});
STUDY.quiz('MNCTDL', 'cx', [
{q: `Theo bài giảng, câu lệnh cơ bản là gì?`, a: ['Câu lệnh nằm ngoài mọi vòng lặp', 'Câu lệnh có thời gian thực hiện là hằng số, không phụ thuộc kích thước dữ liệu vào', 'Câu lệnh được thực hiện nhiều lần nhất', 'Câu lệnh chỉ gồm phép cộng và trừ'], k: 1, e: `Phép số học, so sánh, dịch chuyển dữ liệu đều là câu lệnh cơ bản. Đếm số câu lệnh cơ bản theo n được thời gian tính.`, r: ['L', 9, 9]},
{q: `Hàm Sum dưới đây thực hiện bao nhiêu câu lệnh cơ bản với dãy n phần tử?`, c: `S = 0
i = 1
while i ≤ n do
  S = S + a[i]
  i = i + 1
end while
return S`, a: ['2n + 2', '3n + 1', '3n + 4', '4n + 3'], k: 2, e: `2 lệnh gán đầu, n + 1 lần so sánh, 2n lệnh trong vòng lặp, 1 lệnh return: 2 + (n + 1) + 2n + 1 = 3n + 4.`, r: ['L', 10, 10]},
{q: `Trong hàm Sum ở trên, vì sao phép so sánh i ≤ n chạy n + 1 lần?`, a: ['Vì i bắt đầu từ 0', 'Vì có thêm một lần so sánh sai để thoát vòng lặp', 'Vì lệnh return cũng so sánh', 'Vì phần tử đầu được so sánh hai lần'], k: 1, e: `n lần đúng để vào thân vòng lặp và 1 lần sai để thoát.`, r: ['L', 10, 10]},
{q: `Với InsertionSort viết bằng vòng while trong bài giảng, dãy vào đã đúng thứ tự thì số câu lệnh cơ bản là:`, a: ['6n − 4', '3n + 4', '3n²/2 + 9n/2 − 4', 'n²'], k: 0, e: `T₁(n) = 1 + n + 5(n − 1) = 6n − 4. Vòng while bên trong chỉ so sánh 1 lần rồi dừng.`, r: ['L', 11, 11]},
{q: `Bộ dữ liệu nào làm sắp xếp chèn (thứ tự không giảm) chạy lâu nhất?`, a: ['Dãy đã sắp tăng', 'Dãy có mọi phần tử bằng nhau', 'Dãy sắp giảm dần', 'Dãy chỉ có một phần tử'], k: 2, e: `Dãy ngược thứ tự buộc mỗi phần tử phải dịch qua mọi phần tử đứng trước, tổng số lệnh bậc n².`, r: ['L', 11, 11]},
{q: `f(n) = O(g(n)) nghĩa là:`, a: ['Có c > 0 và n₀ sao cho 0 ≤ f(n) ≤ c·g(n) với mọi n ≥ n₀', 'Có c > 0 và n₀ sao cho 0 ≤ c·g(n) ≤ f(n) với mọi n ≥ n₀', 'f(n) ≤ g(n) với mọi n', 'f(n) và g(n) có độ tăng bằng nhau'], k: 0, e: `Độ tăng của f không vượt quá độ tăng của g. Đảo bất đẳng thức thì được Ω, có cả hai chiều thì được Θ.`, r: ['L', 12, 12]},
{q: `Cho f(n) = 10⁶n³ + 10n² − 200n. Khẳng định nào SAI?`, a: ['f(n) = Θ(n³)', 'f(n) = Ω(n²)', 'f(n) = O(n³ log n)', 'f(n) = O(n²)'], k: 3, e: `Độ tăng của f là n³, vượt n² nên không thể là O(n²). Ba khẳng định còn lại là ví dụ trong bài giảng.`, r: ['L', 12, 12]},
{q: `Nhược điểm nào của cách đánh giá thuật toán bằng thực nghiệm được nêu trong bài giảng?`, a: ['Thời gian chạy phụ thuộc cấu hình máy và không thử được mọi bộ dữ liệu', 'Không đo được thời gian chạy thật', 'Chỉ dùng được cho thuật toán đệ quy', 'Luôn cho kết quả lớn hơn lý thuyết'], k: 0, e: `Vì hai lý do đó, người ta đếm số câu lệnh cơ bản theo kích thước dữ liệu.`, r: ['L', 9, 9]},
{q: `Đoạn mã sau có độ phức tạp là:`, c: `for i = 1 to n do
  j = 1
  while j < n do
    j = j * 2
  end while
end for`, a: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(log n)'], k: 1, e: `Vòng while nhân đôi j nên chạy khoảng log₂n lần, vòng ngoài chạy n lần.`, r: ['L', 11, 12]},
]);
STUDY.quiz('MNCTDL', 'dq', [
{q: `Công thức đệ quy nào đúng với C(k, n), số cách chọn k phần tử từ n phần tử?`, a: ['C(k, n) = C(k−1, n−1) + C(k, n−1)', 'C(k, n) = C(k−1, n) + C(k, n−1)', 'C(k, n) = C(k−1, n−1) + C(k−1, n)', 'C(k, n) = n · C(k−1, n−1)'], k: 0, e: `Hoặc chọn phần tử 1, còn chọn k − 1 từ n − 1 phần tử; hoặc không chọn, còn chọn k từ n − 1 phần tử.`, r: ['L', 13, 13]},
{q: `Trường hợp cơ sở của hàm C(k, n) là:`, a: ['k = 0 hoặc k = n, trả về 1', 'k = 1, trả về n', 'n = 0, trả về 0', 'k = n − 1, trả về n'], k: 0, e: `Chọn 0 phần tử hoặc chọn hết đều chỉ có một cách.`, r: ['L', 13, 14]},
{q: `Gọi C(3, 5) bằng hàm đệ quy không nhớ. Lời gọi C(1, 2) xuất hiện mấy lần?`, a: ['1', '2', '3', '6'], k: 2, e: `C(3,5) gọi C(2,4) và C(3,4). Theo dõi cây lời gọi được C(1,2) xuất hiện 3 lần, đúng như Hình 2.1.`, r: ['L', 14, 15]},
{q: `C(3, 5) có giá trị bằng:`, a: ['6', '10', '15', '20'], k: 1, e: `C(3,5) = C(2,4) + C(3,4) = 6 + 4 = 10.`, r: ['L', 13, 14]},
{q: `Đệ quy có nhớ khắc phục điều gì?`, a: ['Thiếu trường hợp cơ sở', 'Hàm với cùng tham số bị tính lại nhiều lần', 'Tràn số nguyên', 'Không in được kết quả trung gian'], k: 1, e: `Lưu kết quả lần đầu vào bảng M, các lần sau chỉ đọc ra.`, r: ['L', 14, 15]},
{q: `Trong bài đệ quy có nhớ tính C(k, n), vì sao khởi tạo M bằng 0 được?`, a: ['Vì mảng trong C luôn bằng 0', 'Vì C(k, n) không bao giờ bằng 0, nên 0 báo hiệu chưa tính', 'Vì trường hợp cơ sở bằng 0', 'Vì 0 là giá trị nhỏ nhất của kiểu int'], k: 1, e: `Giá trị khởi tạo phải là giá trị hàm không bao giờ nhận, thì mới dùng làm dấu hiệu được.`, r: ['L', 15, 15]},
{q: `f(n) = f(n−1) + n, f(1) = 1. Khi tính f(6), hàm f được gọi tổng cộng mấy lần, kể cả lần đầu?`, a: ['5', '6', '7', '21'], k: 1, e: `f(6), f(5), …, f(1): 6 lần gọi. Giá trị trả về là 21.`, r: ['L', 13, 14]},
]);
STUDY.quiz('MNCTDL', 'ql', [
{q: `Trong hàm Try(k), khi k = n thì chương trình làm gì?`, a: ['Gọi Try(k + 1)', 'Gọi solution() để ghi nhận một phương án', 'Khôi phục mọi biến về 0', 'Dừng hẳn chương trình'], k: 1, e: `Đã gán đủ n biến và ràng buộc thỏa mãn, nên có một phương án hoàn chỉnh.`, r: ['L', 16, 17]},
{q: `Vì sao phải khôi phục cấu trúc dữ liệu D sau khi gọi Try(k + 1)?`, a: ['Để tiết kiệm bộ nhớ', 'Vì giá trị v hiện tại không còn được dùng khi thử giá trị khác cho Xₖ', 'Để in phương án đúng thứ tự', 'Để hàm check luôn trả về đúng'], k: 1, e: `Ví dụ liệt kê hoán vị: phải đặt lại mark[v] = 0 thì v mới dùng được ở vị trí khác.`, r: ['L', 17, 19]},
{q: `Liệt kê hoán vị của 1..n, hàm check(v, k) trả về:`, a: ['x[k] == v', 'mark[v] == 0', 'v != k', '1 trong mọi trường hợp'], k: 1, e: `mark[v] = 0 nghĩa là v chưa xuất hiện. Trả về 1 với mọi v là bài liệt kê xâu nhị phân.`, r: ['L', 19, 19]},
{q: `Liệt kê xâu nhị phân độ dài n bằng quay lui thì solution() được gọi bao nhiêu lần?`, a: ['n', '2n', 'n²', '2ⁿ'], k: 3, e: `Mỗi vị trí có 2 lựa chọn và không có ràng buộc.`, r: ['L', 18, 19]},
{q: `Liệt kê nghiệm nguyên dương của x[1] + … + x[n] = M. T là tổng các biến đã gán (x[1] đến x[k−1]). Giá trị lớn nhất nên thử cho x[k] là:`, a: ['M − T', 'M − T − n + k', 'M − n', 'M − T − k'], k: 1, e: `Còn n − k biến phía sau, mỗi biến ít nhất bằng 1, nên x[k] ≤ M − T − (n − k).`, r: ['L', 20, 21]},
{q: `Phương trình x₁ + x₂ + x₃ = 6 có bao nhiêu nghiệm nguyên dương?`, a: ['6', '10', '15', '28'], k: 1, e: `Chọn 2 vách ngăn trong 5 khe: C(2, 5) = 10. Chương trình quay lui in ra đúng 10 dòng.`, r: ['L', 20, 21]},
{q: `Trong chương trình Sudoku, ô (r, c) thuộc bảng vuông con nào?`, a: ['markS[r % 3][c % 3]', 'markS[r / 3][c / 3]', 'markS[r][c]', 'markS[c / 3][r / 3]'], k: 1, e: `Chia nguyên cho 3 được chỉ số 0, 1, 2 của bảng con theo hàng và cột.`, r: ['L', 21, 23]},
{q: `Nhánh và cận cho bài toán tìm min: khi nào thì cắt nhánh?`, a: ['Khi cận dưới g ≥ f*', 'Khi cận dưới g < f*', 'Khi phương án bộ phận có k > n/2', 'Khi cận trên lớn hơn f*'], k: 0, e: `f* là giá trị tốt nhất đã có. Mọi phương án phát triển tiếp đều ≥ g ≥ f*, không tốt hơn được.`, r: ['L', 24, 24]},
{q: `Bài toán người du lịch: đã đi qua k điểm với chi phí f, chặng rẻ nhất là Cₘ. Cận dưới là:`, a: ['f + Cₘ·(n − k)', 'f + Cₘ·(n − k + 1)', 'f + Cₘ·n', 'f + Cₘ·(n − k − 1)'], k: 1, e: `Hành trình khép kín có n chặng, đã đi k − 1 chặng, còn n − k + 1 chặng, kể cả chặng về điểm 1.`, r: ['L', 25, 25]},
{q: `TSP với n = 6, đã đi 4 điểm, f = 20, Cₘ = 3, kỷ lục f* = 29. Thuật toán làm gì?`, a: ['Cắt nhánh vì g = 29 không nhỏ hơn f*', 'Đi tiếp vì g = 26 nhỏ hơn f*', 'Đi tiếp vì g = 29 bằng f*', 'Cắt nhánh vì g = 32'], k: 0, e: `g = 20 + 3·(6 − 4 + 1) = 29. Chương trình chỉ gọi Try(k + 1) khi g < f_min.`, r: ['L', 25, 27]},
]);
STUDY.quiz('MNCTDL', 'tt', [
{q: `Đặc điểm của thuật toán tham lam theo bài giảng là:`, a: ['Luôn tìm được phương án tối ưu', 'Mỗi bước chọn một thành phần và không thay đổi quyết định đã chọn', 'Thử mọi khả năng rồi chọn tốt nhất', 'Chia bài toán thành các bài toán con độc lập'], k: 1, e: `Tham lam không quay lui, nên nhanh nhưng nói chung không đảm bảo tối ưu.`, r: ['L', 29, 30]},
{q: `Bài toán chọn nhiều đoạn không giao nhau nhất: thuật toán tham lam sắp xếp các đoạn theo:`, a: ['Đầu mút trái tăng dần', 'Độ dài tăng dần', 'Đầu mút phải không giảm', 'Số đoạn giao với nó'], k: 2, e: `Đoạn kết thúc sớm nhất chừa nhiều chỗ nhất cho các đoạn sau.`, r: ['L', 31, 31]},
{q: `Các đoạn: (1, 4), (3, 5), (0, 6), (5, 7), (8, 9), (6, 10). Theo thuật toán tham lam trong bài giảng, chọn được mấy đoạn?`, a: ['2', '3', '4', '5'], k: 1, e: `Theo đầu mút phải: chọn (1,4), bỏ (3,5), (0,6); chọn (5,7); chọn (8,9); bỏ (6,10). Được 3 đoạn.`, r: ['L', 31, 32]},
{q: `Trong thuật toán chọn đoạn, điều kiện nhận đoạn (a₁, b₁) là a₁ > last. Nếu a₁ = last thì sao?`, a: ['Nhận, vì hai đoạn chỉ chạm nhau', 'Không nhận, vì hai đoạn có điểm chung', 'Nhận nếu đoạn ngắn hơn', 'Báo lỗi dữ liệu'], k: 1, e: `Đề yêu cầu hai đoạn bất kỳ không có điểm chung, chạm đầu mút cũng là có điểm chung.`, r: ['L', 31, 32]},
{q: `Độ phức tạp của thuật toán tham lam chọn đoạn là O(n log n) vì:`, a: ['Vòng lặp chọn chạy n log n lần', 'Bước sắp xếp chiếm nhiều thời gian nhất', 'Mỗi lần chọn phải tìm kiếm nhị phân', 'Phải so sánh từng cặp đoạn'], k: 1, e: `Duyệt danh sách chỉ mất O(n), sắp xếp mất O(n log n).`, r: ['L', 32, 32]},
{q: `Ba bước của sơ đồ chia để trị là:`, a: ['Phân chia, trị, tổng hợp', 'Chọn, kiểm tra, bổ sung', 'Khởi tạo, truy hồi, truy vết', 'Gán, gọi đệ quy, khôi phục'], k: 0, e: `Các bài toán con ở đây độc lập nhau. Quy hoạch động thì các bài toán con phụ thuộc nhau.`, r: ['L', 32, 32]},
{q: `T(n) = 2T(n/2) + n. Theo định lý thợ:`, a: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(log n)'], k: 1, e: `a = 2, b = 2, k = 1. a = bᵏ nên T(n) = Θ(nᵏ log n).`, r: ['L', 35, 35]},
{q: `T(n) = 4T(n/2) + n. Theo định lý thợ:`, a: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(n² log n)'], k: 2, e: `a = 4 > bᵏ = 2 nên T(n) = Θ(n^q) với q = log₂4 = 2.`, r: ['L', 35, 35]},
{q: `T(n) = 2T(n/2) + n². Theo định lý thợ:`, a: ['Θ(n)', 'Θ(n log n)', 'Θ(n²)', 'Θ(n² log n)'], k: 2, e: `a = 2 < bᵏ = 4 nên T(n) = Θ(nᵏ) = Θ(n²).`, r: ['L', 35, 35]},
{q: `Tìm dãy con liên tiếp cực đại bằng chia để trị trên a = (−2, 5, −1, 3 | −4, 6, 2, −7). Giá trị MLR (đoạn vắt qua hai nửa) là:`, a: ['8', '9', '11', '7'], k: 2, e: `M2L = max tổng kết thúc tại phần tử 4: 3 + (−1) + 5 = 7. M2R = max tổng bắt đầu tại phần tử 5: −4 + 6 + 2 = 4. MLR = 11.`, r: ['L', 33, 34]},
]);
STUDY.quiz('MNCTDL', 'qh', [
{q: `Quy hoạch động khác chia để trị ở chỗ:`, a: ['Không dùng công thức truy hồi', 'Các bài toán con phụ thuộc nhau và lời giải được lưu lại', 'Chỉ dùng cho bài toán đếm', 'Không cần bài toán con nhỏ nhất'], k: 1, e: `Lời giải bài toán con lớn được xây từ các lời giải nhỏ đã lưu trong bộ nhớ.`, r: ['L', 36, 36]},
{q: `Bài toán dãy con liên tiếp cực đại: S(i) là trọng số lớn nhất của dãy con:`, a: ['Bắt đầu tại aᵢ', 'Kết thúc tại aᵢ', 'Nằm trong a₁..aᵢ', 'Có đúng i phần tử'], k: 1, e: `Vì buộc kết thúc tại aᵢ nên ta mới nối thêm aᵢ vào S(i − 1) được. Kết quả cuối là max của mọi S(i).`, r: ['L', 36, 36]},
{q: `Với a = (3, −5, 4, −1, 2, −6, 5), giá trị S(5) là:`, a: ['5', '3', '2', '6'], k: 0, e: `S = 3, −2, 4, 3, 5, … S(2) = −2 ≤ 0 nên S(3) = 4; S(4) = 3; S(5) = 5.`, r: ['L', 37, 37]},
{q: `Độ phức tạp của thuật toán quy hoạch động cho bài toán dãy con liên tiếp cực đại là:`, a: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'], k: 0, e: `Một vòng lặp từ 2 đến n, mỗi bước O(1). Chia để trị mất Θ(n log n).`, r: ['L', 37, 37]},
{q: `Bài toán dãy con chung dài nhất (LCS): khi Xᵢ = Yⱼ thì S[i, j] bằng:`, a: ['S[i−1, j−1] + 1', 'max{S[i−1, j], S[i, j−1]}', 'S[i−1, j] + 1', 'S[i−1, j−1]'], k: 0, e: `Hai phần tử cuối bằng nhau thì ghép vào dãy con chung của hai dãy ngắn hơn.`, r: ['L', 38, 38]},
{q: `Độ dài dãy con chung dài nhất của X = (A, B, C, B, D, A, B) và Y = (B, D, C, A, B, A) là:`, a: ['3', '4', '5', '6'], k: 1, e: `Ví dụ B, C, B, A hoặc B, D, A, B, đều dài 4. Tính bảng S[7, 6] cũng ra 4.`, r: ['L', 38, 39]},
{q: `Trong truy vết LCS, gặp T[i, j] = ‘D’ thì:`, a: ['Đưa Xᵢ vào ngăn xếp, rồi i và j cùng giảm 1', 'Chỉ giảm i', 'Chỉ giảm j', 'Dừng truy vết'], k: 0, e: `‘D’ ứng với Xᵢ = Yⱼ. ‘U’ thì giảm i, ‘L’ thì giảm j.`, r: ['L', 39, 41]},
{q: `Vì sao phần truy vết LCS dùng ngăn xếp?`, a: ['Để tiết kiệm bộ nhớ', 'Vì truy vết đi từ cuối về đầu nên cần đảo lại thứ tự', 'Vì cần lấy phần tử lớn nhất trước', 'Để tránh lặp phần tử'], k: 1, e: `Phần tử cuối của dãy con được tìm thấy đầu tiên. Lấy ra khỏi ngăn xếp thì được đúng thứ tự.`, r: ['L', 39, 41]},
{q: `Độ phức tạp thời gian của LCS với hai dãy dài n và m là:`, a: ['O(n + m)', 'O(nm)', 'O(2ⁿ)', 'O(n log m)'], k: 1, e: `Điền bảng (n + 1) × (m + 1), mỗi ô O(1).`, r: ['L', 38, 38]},
]);
STUDY.quiz('MNCTDL', 'll', [
{q: `Hai nhược điểm của mảng mà danh sách liên kết khắc phục là:`, a: ['Phải biết trước số phần tử, và phải dồn mảng khi xóa', 'Không truy cập được theo chỉ số, và chậm khi duyệt', 'Không chứa được số thực, và tốn con trỏ', 'Không sắp xếp được, và không tìm được'], k: 0, e: `Phần tử của danh sách liên kết nằm rải rác trong bộ nhớ, thêm bớt chỉ cần sửa liên kết.`, r: ['L', 42, 42]},
{q: `Thêm một phần tử vào CUỐI danh sách liên kết đơn n phần tử, chỉ có con trỏ head, mất:`, a: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], k: 2, e: `Phải duyệt tới phần tử cuối. Nếu giữ thêm con trỏ cuối thì không cần duyệt.`, r: ['L', 44, 44]},
{q: `Thêm một phần tử vào ĐẦU danh sách liên kết đơn mất:`, a: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], k: 0, e: `Tạo nút p, cho p.next = h rồi trả về p.`, r: ['L', 44, 45]},
{q: `Dòng còn thiếu trong hàm đảo ngược danh sách là:`, c: `p = h; pp = NULL; np = NULL
while p ≠ NULL do
  np = p.next
  ________
  pp = p
  p = np
end while
return pp`, a: ['p.next = pp', 'pp.next = p', 'p = pp', 'np.next = p'], k: 0, e: `Cho p trỏ ngược về phần tử đứng trước. np đã giữ phần còn lại của danh sách.`, r: ['L', 45, 45]},
{q: `Trong hàm đảo ngược, nếu bỏ dòng np = p.next và cuối vòng lặp viết p = p.next thì:`, a: ['Vẫn đúng', 'Mất phần danh sách phía sau, vì p.next đã bị đổi thành pp', 'Danh sách bị lặp hai lần', 'Chỉ sai khi danh sách rỗng'], k: 1, e: `Sau khi gán p.next = pp thì không còn đường đi tới phần tử kế tiếp cũ.`, r: ['L', 45, 45]},
{q: `Hàm reverse trả về pp chứ không trả về p vì khi vòng lặp kết thúc:`, a: ['p = NULL, còn pp trỏ vào phần tử cuối cũ, nay là đầu', 'p và pp bằng nhau', 'pp = NULL', 'p trỏ vào đầu cũ'], k: 0, e: `Vòng lặp dừng khi p = NULL, lúc đó pp là phần tử cuối cùng vừa được đảo.`, r: ['L', 45, 45]},
{q: `Mỗi nút của danh sách liên kết đôi có:`, a: ['Hai trường dữ liệu', 'Hai con trỏ, tới phần tử trước và phần tử sau', 'Hai con trỏ, đều tới phần tử sau', 'Một con trỏ tới đầu danh sách'], k: 1, e: `Nhờ đó duyệt được cả hai chiều.`, r: ['L', 43, 43]},
]);
STUDY.quiz('MNCTDL', 'sq', [
{q: `Ngăn xếp hoạt động theo nguyên tắc:`, a: ['Vào trước, ra trước (FIFO)', 'Vào sau, ra trước (LIFO)', 'Phần tử nhỏ nhất ra trước', 'Ra theo thứ tự ngẫu nhiên'], k: 1, e: `PUSH và POP cùng ở một đầu.`, r: ['L', 46, 46]},
{q: `PUSH 1, PUSH 2, POP, PUSH 3, PUSH 4, POP, POP trên ngăn xếp rỗng. Các giá trị lấy ra lần lượt là:`, a: ['1, 2, 3', '2, 4, 3', '2, 3, 4', '4, 3, 2'], k: 1, e: `Sau PUSH 1, 2 lấy ra 2; rồi PUSH 3, 4 lấy ra 4, 3. Trong ngăn xếp còn 1.`, r: ['L', 46, 46]},
{q: `Vẫn dãy lệnh đó nhưng trên hàng đợi rỗng thì các giá trị lấy ra là:`, a: ['1, 2, 3', '2, 4, 3', '1, 3, 4', '2, 3, 4'], k: 0, e: `Hàng đợi vào trước ra trước: lần lượt 1, 2, 3. Còn lại 4.`, r: ['L', 48, 48]},
{q: `Chuỗi ngoặc nào làm thuật toán Balance trả về false do ngăn xếp KHÔNG rỗng ở cuối?`, a: ['( [ ) ]', '( ( ) [ ]', '( ) )', '{ [ ] }'], k: 1, e: `( [ ) ] sai do không khớp loại, ( ) ) sai do ngăn xếp rỗng khi gặp ngoặc đóng, còn ( ( ) [ ] thừa một ngoặc mở.`, r: ['L', 47, 47]},
{q: `Khi gặp ngoặc đóng mà ngăn xếp rỗng, Balance(E):`, a: ['Bỏ qua và xét tiếp', 'Đưa ngoặc đóng vào ngăn xếp', 'Trả về false ngay', 'Trả về true'], k: 2, e: `Ngoặc đóng không có ngoặc mở tương ứng thì chuỗi chắc chắn không cân xứng.`, r: ['L', 47, 47]},
{q: `Bài toán mê cung dùng hàng đợi chứ không dùng ngăn xếp vì:`, a: ['Hàng đợi tốn ít bộ nhớ hơn', 'Hàng đợi loang theo từng lớp nên lần đầu ra khỏi mê cung là ít bước nhất', 'Ngăn xếp không chứa được cặp số', 'Hàng đợi không cần đánh dấu'], k: 1, e: `Các ô được xét theo số bước tăng dần, giống duyệt theo chiều rộng.`, r: ['L', 49, 50]},
{q: `Trong FindPath, ô được đánh dấu mark lúc nào?`, a: ['Khi được lấy ra khỏi hàng đợi', 'Ngay khi được đưa vào hàng đợi', 'Khi thoát khỏi mê cung', 'Khi là ô tường'], k: 1, e: `Đánh dấu lúc đưa vào thì mỗi ô chỉ vào hàng đợi một lần.`, r: ['L', 50, 50]},
{q: `Hàm FindPath trả về −1 khi nào?`, a: ['Khi vị trí xuất phát ở biên', 'Khi hàng đợi rỗng mà chưa ra được khỏi mê cung', 'Khi gặp ô tường đầu tiên', 'Khi ma trận là hình vuông'], k: 1, e: `Đã xét hết các ô đến được mà không ô nào dẫn ra ngoài.`, r: ['L', 50, 50]},
]);
STUDY.quiz('MNCTDL', 'cay', [
{q: `Theo bài giảng này, độ cao của một nút là:`, a: ['Số cạnh trên đường đi dài nhất tới lá', 'Số nút trên đường đi dài nhất từ nút đó đến một nút lá', 'Số nút từ gốc tới nút đó', 'Số nút con của nút đó'], k: 1, e: `Chú ý bài giảng đếm số nút, nên nút lá có độ cao 1. Nhiều sách khác đếm số cạnh.`, r: ['L', 53, 53]},
{q: `Cây có gốc 4, các con của 4 là 2, 1, 7; con của 2 là 5, 8; con của 7 là 3, 6, 9 (Hình 6.1). Duyệt theo thứ tự trước được:`, a: ['4 2 5 8 1 7 3 6 9', '5 2 8 4 1 3 7 6 9', '5 8 2 1 3 6 9 7 4', '4 2 1 7 5 8 3 6 9'], k: 0, e: `Thăm gốc rồi lần lượt từng cây con từ trái qua phải.`, r: ['L', 52, 54]},
{q: `Vẫn cây đó (gốc 4; 2, 1, 7; 2 có con 5, 8; 7 có con 3, 6, 9). Duyệt theo thứ tự giữa được:`, a: ['4 2 5 8 1 7 3 6 9', '5 2 8 4 1 3 7 6 9', '5 8 2 1 3 6 9 7 4', '5 2 8 1 4 3 7 6 9'], k: 1, e: `Duyệt cây con thứ nhất, thăm gốc, rồi duyệt các cây con còn lại. Cây con gốc 7 cho 3 7 6 9.`, r: ['L', 54, 54]},
{q: `Vẫn cây đó, duyệt theo thứ tự sau được:`, a: ['5 8 2 1 3 6 9 7 4', '5 2 8 4 1 3 7 6 9', '9 6 3 7 1 8 5 2 4', '5 8 1 3 6 9 2 7 4'], k: 0, e: `Duyệt hết các cây con rồi mới thăm gốc, nên gốc 4 đứng cuối.`, r: ['L', 54, 55]},
{q: `Trong cây ở trên, độ sâu của nút 6 theo định nghĩa của bài giảng là:`, a: ['1', '2', '3', '4'], k: 2, e: `Đường đi 4 → 7 → 6 có 3 nút.`, r: ['L', 53, 53]},
{q: `Cấu trúc biểu diễn cây tổng quát trong bài giảng dùng hai con trỏ:`, a: ['leftChild và rightChild', 'parent và firstChild', 'leftMostChild và rightSibling', 'next và prev'], k: 2, e: `Con trái nhất và anh em bên phải là đủ để lưu số con bất kỳ.`, r: ['L', 53, 53]},
{q: `Trong cây ở trên, nếu p trỏ tới nút 2 thì p.leftMostChild.rightSibling là nút:`, a: ['1', '5', '8', '7'], k: 2, e: `Con trái nhất của 2 là 5, anh em bên phải của 5 là 8.`, r: ['L', 53, 53]},
]);
STUDY.quiz('MNCTDL', 'sx', [
{q: `Sắp xếp lựa chọn dãy 5, 2, 9, 1, 6. Dãy sau bước k = 3 là:`, a: ['1, 2, 5, 9, 6', '1, 2, 9, 5, 6', '2, 5, 9, 1, 6', '1, 2, 5, 6, 9'], k: 0, e: `k = 1: đổi 5 và 1, được 1 2 9 5 6. k = 2: giữ nguyên. k = 3: đổi 9 và 5, được 1 2 5 9 6.`, r: ['L', 58, 59]},
{q: `Sắp xếp chèn dãy 7, 3, 8, 2, 5. Dãy sau bước k = 4 là:`, a: ['3, 7, 8, 2, 5', '2, 3, 7, 8, 5', '2, 3, 8, 7, 5', '2, 3, 5, 7, 8'], k: 1, e: `k = 2: 3 7 8 2 5. k = 3: giữ nguyên. k = 4: chèn 2 lên đầu, được 2 3 7 8 5.`, r: ['L', 59, 60]},
{q: `Sau lần duyệt đầu tiên của sắp xếp nổi bọt, dãy 6, 1, 4, 3, 2 trở thành:`, a: ['1, 4, 3, 2, 6', '1, 6, 3, 4, 2', '1, 2, 3, 4, 6', '1, 3, 4, 2, 6'], k: 0, e: `6 lần lượt đổi chỗ với 1, 4, 3, 2 và về cuối dãy.`, r: ['L', 60, 61]},
{q: `Nhờ đâu sắp xếp nổi bọt trong bài giảng chạy O(n) khi dãy đã sắp sẵn?`, a: ['Nhờ dùng mảng phụ', 'Nhờ cờ swapped: một lần duyệt không đổi chỗ là dừng', 'Nhờ chọn phần tử trụ tốt', 'Nhờ chia đôi dãy'], k: 1, e: `Lần duyệt đầu không có đổi chỗ nào, swapped = false nên thoát vòng repeat.`, r: ['L', 60, 61]},
{q: `Thuật toán nào có thời gian O(n²) cả trong tình huống tốt nhất?`, a: ['Sắp xếp chèn', 'Sắp xếp nổi bọt có cờ swapped', 'Sắp xếp lựa chọn', 'Sắp xếp trộn'], k: 2, e: `Lựa chọn luôn duyệt hết phần còn lại để tìm phần tử nhỏ nhất. Trang 58 của bài giảng ghi nhầm câu này thành “sắp xếp chèn”.`, r: ['L', 58, 60]},
{q: `Hàm Merge dùng điều kiện a[i] < a[j] thì lấy a[i], ngược lại lấy a[j]. Khi a[i] = a[j] thì:`, a: ['Lấy phần tử của nửa trái trước', 'Lấy phần tử của nửa phải trước, nên thứ tự các phần tử bằng nhau có thể bị đảo', 'Bỏ một trong hai phần tử', 'Vòng lặp chạy vô hạn'], k: 1, e: `Muốn giữ nguyên thứ tự các phần tử bằng nhau thì đổi thành a[i] ≤ a[j].`, r: ['L', 62, 62]},
{q: `Thời gian tính của sắp xếp trộn thỏa mãn công thức truy hồi nào?`, a: ['T(n) = T(n − 1) + O(n)', 'T(n) = 2T(n/2) + O(1)', 'T(n) = 2T(n/2) + O(n)', 'T(n) = T(n/2) + O(n)'], k: 2, e: `Hai nửa, mỗi nửa n/2 phần tử, cộng O(n) để trộn. Theo định lý thợ, T(n) = O(n log n).`, r: ['L', 61, 62]},
{q: `Partition với dãy 3, 8, 2, 5, 1, 4, 7 và phần tử trụ là phần tử ở giữa (5). Dãy sau Partition là:`, a: ['3, 2, 1, 4, 5, 7, 8', '1, 2, 3, 4, 5, 7, 8', '3, 2, 1, 4, 5, 8, 7', '4, 3, 2, 1, 5, 8, 7'], k: 0, e: `Đưa 5 về cuối: 3 8 2 7 1 4 5. Dồn các số nhỏ hơn 5 lên trước: 3 2 1 4 8 7 5. Đổi trụ về vị trí 5: 3 2 1 4 5 7 8.`, r: ['L', 62, 63]},
{q: `Dãy a[1..n] nhìn như cây nhị phân đầy đủ. Theo hàm Heapify, hai con của a[i] là:`, a: ['a[2i] và a[2i + 1]', 'a[2i + 1] và a[2i + 2]', 'a[i + 1] và a[i + 2]', 'a[i/2] và a[i/2 + 1]'], k: 0, e: `Dãy đánh số từ 1 thì con là 2i và 2i + 1, đúng như thuật toán 7.8. Trang 64 ghi 2i + 1 và 2i + 2, công thức đó dành cho dãy đánh số từ 0.`, r: ['L', 64, 65]},
{q: `BuildHeap (max-heap) trên dãy 4, 10, 3, 5, 1, 8 cho kết quả:`, a: ['10, 8, 5, 4, 3, 1', '10, 5, 8, 4, 1, 3', '10, 4, 8, 5, 1, 3', '10, 5, 3, 4, 1, 8'], k: 1, e: `i = 3: đổi 3 và 8. i = 2: giữ nguyên. i = 1: đổi 4 với 10, rồi vun tiếp đổi 4 với 5.`, r: ['L', 65, 65]},
{q: `Trong HeapSort, sau khi đổi chỗ a[1] với a[i] thì gọi:`, a: ['Heapify(a[1..i])', 'Heapify(a[1..i − 1])', 'BuildHeap(a[1..n])', 'Heapify(a[i..n])'], k: 1, e: `a[i] đã đúng vị trí nên loại khỏi phần đang xét, chỉ vun lại i − 1 phần tử đầu.`, r: ['L', 65, 66]},
]);
STUDY.quiz('MNCTDL', 'bst', [
{q: `Tìm kiếm nhị phân K = 23 trong dãy 2, 5, 8, 12, 16, 23, 38, 56, 72, 91. Các phần tử được so sánh lần lượt là:`, a: ['16, 56, 23', '16, 38, 23', '23', '12, 38, 23'], k: 0, e: `m = 5 (16), rồi đoạn 6..10 có m = 8 (56), rồi đoạn 6..7 có m = 6 (23).`, r: ['L', 68, 68]},
{q: `Tìm kiếm nhị phân đòi hỏi điều gì?`, a: ['Dãy có số phần tử là lũy thừa của 2', 'Dãy đã được sắp xếp theo khóa', 'Các khóa là số nguyên dương', 'Dãy lưu trong danh sách liên kết'], k: 1, e: `Có thứ tự thì mới loại được một nửa dãy sau mỗi lần so sánh.`, r: ['L', 67, 68]},
{q: `Dãy tăng dần có 1000 phần tử. Tìm kiếm nhị phân xét nhiều nhất bao nhiêu phần tử giữa?`, a: ['10', '32', '500', '1000'], k: 0, e: `2⁹ = 512 ≤ 1000 < 2¹⁰ = 1024 nên nhiều nhất 10 lần chia.`, r: ['L', 68, 68]},
{q: `Ưu điểm của cây nhị phân tìm kiếm so với mảng đã sắp xếp là:`, a: ['Tốn ít bộ nhớ hơn', 'Thêm và bớt khóa không phải dồn mảng', 'Luôn có độ cao log n', 'Tìm kiếm luôn mất O(1)'], k: 1, e: `Thêm bớt trên mảng tồi nhất mất O(N) vì phải dồn mảng.`, r: ['L', 69, 69]},
{q: `Chèn lần lượt 50, 30, 70, 20, 40, 60, 80, 35 vào cây nhị phân tìm kiếm rỗng. Duyệt theo thứ tự trước được:`, a: ['50 30 20 40 35 70 60 80', '20 30 35 40 50 60 70 80', '50 30 70 20 40 60 80 35', '20 35 40 30 60 80 70 50'], k: 0, e: `35 nhỏ hơn 50, lớn hơn 30, nhỏ hơn 40 nên là con trái của 40. Đáp án thứ hai là thứ tự giữa, thứ tư là thứ tự sau.`, r: ['L', 70, 71]},
{q: `Vẫn cây trên, xóa nút gốc 50 theo thuật toán RemoveRoot. Khóa mới của gốc là:`, a: ['40', '60', '70', '35'], k: 1, e: `Lấy khóa nhỏ nhất trên cây con phải, là 60.`, r: ['L', 72, 73]},
{q: `Vẫn cây ban đầu, xóa khóa 30. Khóa nào thay vào vị trí đó?`, a: ['20', '35', '40', '50'], k: 1, e: `Cây con phải của 30 có gốc 40, khóa nhỏ nhất ở đó là 35.`, r: ['L', 72, 73]},
{q: `Trong RemoveRoot, p là nút nhỏ nhất của cây con phải và pp là cha của p. Vì sao phải gán pp.leftChild = p.rightChild?`, a: ['Vì p có thể có con phải và phải giữ lại các nút đó', 'Vì p luôn có con trái', 'Để cây cân bằng', 'Để p trở thành gốc mới'], k: 0, e: `p nhỏ nhất nên không có con trái, nhưng có thể có con phải.`, r: ['L', 72, 73]},
{q: `Chèn n khóa tăng dần vào cây nhị phân tìm kiếm rỗng thì độ cao của cây (đếm theo số nút) là:`, a: ['log₂n', 'n', 'n/2', '√n'], k: 1, e: `Khóa sau luôn đi sang phải, cây thành một đường thẳng. Vì vậy mới cần cây cân bằng như cây đỏ đen.`, r: ['L', 70, 74]},
]);
STUDY.quiz('MNCTDL', 'rb', [
{q: `Điều nào KHÔNG phải tính chất của cây đỏ đen?`, a: ['Nút gốc có màu đen', 'Nút đỏ có cả hai con màu đen', 'Nút đen có cả hai con màu đỏ', 'Mọi đường đi từ một nút đến các lá chứa cùng số nút đen'], k: 2, e: `Nút đen được phép có con đen. Chỉ cấm hai nút đỏ liền nhau.`, r: ['L', 73, 73]},
{q: `Nút mới chèn vào cây đỏ đen được gán màu gì trước khi chỉnh sửa?`, a: ['Đen', 'Đỏ', 'Cùng màu với nút cha', 'Khác màu với nút cha'], k: 1, e: `Gán đỏ thì số nút đen trên mọi đường đi không đổi, chỉ có thể vi phạm quy tắc đỏ đỏ.`, r: ['L', 75, 75]},
{q: `Sau khi chèn z, nút cha p và nút cô chú u đều đỏ. Phải làm gì?`, a: ['Xoay trái quanh g', 'Đổi p và u thành đen, g thành đỏ, rồi xét tiếp với g', 'Đổi z thành đen', 'Xoay phải quanh p'], k: 1, e: `Trường hợp 3.1. Nếu g là gốc thì cuối cùng được tô đen lại.`, r: ['L', 77, 78]},
{q: `u đen, p là con phải của g, z là con trái của p. Bước đầu tiên là:`, a: ['Xoay trái quanh g', 'Xoay phải quanh g', 'Xoay phải quanh p', 'Xoay trái quanh p'], k: 2, e: `Trường hợp 3.2.2: xoay phải quanh p để đưa về 3.2.1, rồi xoay trái quanh g và đổi màu.`, r: ['L', 78, 78]},
{q: `Chèn lần lượt 10, 20, 30 vào cây đỏ đen rỗng. Kết quả là:`, a: ['Gốc 10 đen, 20 đỏ, 30 đen', 'Gốc 20 đen, 10 và 30 đỏ', 'Gốc 20 đỏ, 10 và 30 đen', 'Gốc 30 đen, 20 đỏ, 10 đen'], k: 1, e: `Khi chèn 30: p = 20 đỏ, u không có (coi là đen), p và z đều là con phải nên xoay trái quanh 10 và đổi màu.`, r: ['L', 77, 78]},
{q: `Chèn tiếp 40 vào cây ở câu trên (gốc 20 đen; 10, 30 đỏ). Kết quả là:`, a: ['10 và 30 thành đen, 20 vẫn đen, 40 đỏ', '20 thành đỏ, 40 đen', 'Xoay trái quanh 20, gốc mới là 30', '10, 30 vẫn đỏ, 40 đen'], k: 0, e: `Cô chú 10 màu đỏ nên chỉ đổi màu: 10, 30 đen, 20 đỏ; 20 là gốc nên tô đen lại.`, r: ['L', 77, 81]},
{q: `Xoay trái quanh x, gọi y là con phải của x. Sau phép xoay, con phải mới của x là:`, a: ['y', 'Con trái cũ của y', 'Con phải cũ của y', 'NULL'], k: 1, e: `Dòng 2 của thuật toán 8.6: x.right = y.left. y lên làm cha của x.`, r: ['L', 75, 76]},
{q: `Tìm một khóa trong cây đỏ đen n nút mất tồi nhất:`, a: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], k: 1, e: `Độ cao cây đỏ đen luôn là O(log n).`, r: ['L', 74, 74]},
{q: `Xung đột khóa trong bảng băm là:`, a: ['Hai khóa khác nhau có cùng giá trị hàm băm', 'Hai khóa bằng nhau', 'Bảng đã đầy', 'Khóa không phải số nguyên'], k: 0, e: `h(k₁) = h(k₂) với k₁ ≠ k₂. Xử lý bằng tạo chuỗi hoặc địa chỉ mở.`, r: ['L', 82, 82]},
{q: `Bảng băm tạo chuỗi, h(k) = k mod 5. Chèn 7, 12, 5, 22, 9. Chuỗi ở slot 2 chứa:`, a: ['7, 12', '7, 12, 22', '12, 22', '5, 9'], k: 1, e: `7, 12, 22 chia 5 đều dư 2. Số 5 ở slot 0, số 9 ở slot 4.`, r: ['L', 83, 83]},
{q: `Địa chỉ mở, dò tuyến tính, m = 7, h₁(k) = k mod 7. Chèn 10, 17, 3, 24. Khóa 24 nằm ở slot:`, a: ['3', '5', '6', '0'], k: 2, e: `Cả bốn khóa có h₁ = 3. Lần lượt vào các slot 3, 4, 5, 6.`, r: ['L', 83, 84]},
{q: `Băm kép: m = 7, h₁(k) = k mod 7, h₂(k) = 1 + (k mod 5). Bảng đã có 10. Khóa 17 vào slot:`, a: ['3', '4', '5', '6'], k: 3, e: `h₁(17) = 3 đã có 10. h₂(17) = 3, nên thử (3 + 1·3) mod 7 = 6, còn trống.`, r: ['L', 83, 84]},
{q: `Chiến lược địa chỉ trực tiếp kém hiệu quả khi nào?`, a: ['Khi có ít khóa nhưng khóa lớn nhất rất lớn', 'Khi các khóa là số nguyên nhỏ', 'Khi không có xung đột', 'Khi số khóa bằng số slot'], k: 0, e: `Phải cấp phát số slot cỡ khóa lớn nhất, phần lớn bỏ trống.`, r: ['L', 82, 82]},
]);
STUDY.quiz('MNCTDL', 'dt', [
{q: `Đồ thị có hướng gọi là liên thông yếu khi:`, a: ['Có đường đi có hướng giữa mọi cặp đỉnh', 'Bỏ hướng các cung thì được đồ thị vô hướng liên thông', 'Có đúng một đỉnh không có cung ra', 'Không có chu trình'], k: 1, e: `Có đường đi có hướng giữa mọi cặp đỉnh thì gọi là liên thông mạnh.`, r: ['L', 86, 86]},
{q: `Đồ thị vô hướng có các cạnh 1-2, 1-3, 2-4, 2-5, 3-6, 5-6. Danh sách kề xếp tăng dần. DFS từ đỉnh 1 thăm theo thứ tự:`, a: ['1 2 4 5 6 3', '1 2 3 4 5 6', '1 2 5 6 3 4', '1 3 6 5 2 4'], k: 0, e: `1 → 2 → 4, quay lại 2 → 5 → 6 → 3.`, r: ['L', 87, 87]},
{q: `Vẫn đồ thị đó, BFS từ đỉnh 1 thăm theo thứ tự:`, a: ['1 2 4 5 6 3', '1 2 3 4 5 6', '1 3 2 6 5 4', '1 2 3 6 4 5'], k: 1, e: `Từ 1 đến lớp gồm 2, 3; tiếp theo là 4, 5 (từ 2) và 6 (từ 3).`, r: ['L', 90, 90]},
{q: `Chương trình C trong bài giảng thêm đỉnh kề vào ĐẦU danh sách. Nhập các cạnh 1 2, 1 3, 2 4, 3 4 theo thứ tự đó, dfs(1) in ra:`, a: ['1 2 4 3', '1 3 4 2', '1 2 3 4', '1 4 3 2'], k: 1, e: `Thêm vào đầu nên A[1] = 3, 2 và A[4] = 3, 2. Từ 1 sang 3, sang 4, rồi sang 2.`, r: ['L', 88, 90]},
{q: `Đồ thị vô hướng n đỉnh, m cạnh, biểu diễn bằng danh sách kề. Tổng số nút trong các danh sách là:`, a: ['m', '2m', 'n + m', 'n²'], k: 1, e: `Mỗi cạnh (u, v) được thêm hai lần: addNode(u, v) và addNode(v, u).`, r: ['L', 88, 89]},
{q: `BFS dùng cấu trúc dữ liệu nào để lưu các đỉnh chờ xét?`, a: ['Ngăn xếp', 'Hàng đợi', 'Hàng đợi ưu tiên', 'Cây nhị phân tìm kiếm'], k: 1, e: `Đỉnh vào trước được xét trước nên đồ thị được thăm theo từng lớp.`, r: ['L', 90, 90]},
{q: `Trong thủ tục DFS(G) duyệt toàn bộ đồ thị, số lần gọi DFS(G, u) từ vòng lặp ngoài bằng:`, a: ['Số đỉnh', 'Số cạnh', 'Số thành phần liên thông', 'Số đỉnh trừ 1'], k: 2, e: `Mỗi lần gọi thăm hết đúng một thành phần liên thông.`, r: ['L', 87, 88]},
{q: `Đồ thị vô hướng có 7 đỉnh và các cạnh 1-2, 2-3, 4-5, 6-7. Có bao nhiêu thành phần liên thông?`, a: ['2', '3', '4', '7'], k: 1, e: `{1, 2, 3}, {4, 5}, {6, 7}.`, r: ['L', 86, 87]},
]);
STUDY.quiz('MNCTDL', 'kd', [
{q: `Kruskal duyệt các cạnh theo thứ tự nào?`, a: ['Trọng số không giảm', 'Trọng số không tăng', 'Theo đỉnh đầu', 'Theo thứ tự nhập'], k: 0, e: `Đây là thuật toán tham lam: luôn lấy cạnh nhẹ nhất không tạo chu trình.`, r: ['L', 92, 93]},
{q: `Đồ thị có các cạnh AB 4, AC 1, BC 3, BD 2, CD 5, CE 7, DE 6. Tổng trọng số cây khung nhỏ nhất là:`, a: ['10', '12', '13', '15'], k: 1, e: `Chọn AC 1, BD 2, BC 3; bỏ AB và CD vì tạo chu trình; chọn DE 6. Tổng 12.`, r: ['L', 92, 93]},
{q: `Kruskal kết thúc vòng lặp mà |T| < |V| − 1 thì kết luận:`, a: ['Có nhiều cây khung nhỏ nhất', 'Đồ thị không liên thông, không có cây khung', 'Có cạnh trọng số âm', 'Phải chạy lại từ đầu'], k: 1, e: `Cây khung luôn có đúng |V| − 1 cạnh.`, r: ['L', 92, 93]},
{q: `Kỹ thuật nén đường đi (path compression) làm gì?`, a: ['Gắn mọi nút trên đường đi lên gốc thành con trực tiếp của gốc', 'Xóa các nút trung gian', 'Đổi chỗ gốc với nút lá', 'Sắp xếp lại các cạnh'], k: 0, e: `Câu lệnh p[v] = FindSet(p[v]) làm việc đó, nên các lần tìm sau nhanh hơn.`, r: ['L', 94, 95]},
{q: `Link(x, y) khi r[x] = r[y] thì:`, a: ['y thành con của x, r[x] tăng 1', 'x thành con của y, r[y] tăng 1', 'x thành con của y, hạng giữ nguyên', 'Không hợp nhất'], k: 1, e: `Theo thuật toán 9.7: chỉ khi r[x] > r[y] thì y mới thành con của x. Hai hạng bằng nhau thì độ cao tăng thêm 1.`, r: ['L', 94, 95]},
{q: `Bốn tập đơn {1}, {2}, {3}, {4}. Gọi Link(1, 2), Link(3, 4), Link(2, 4) theo thuật toán 9.7. FindSet(1) trả về:`, a: ['1', '2', '3', '4'], k: 3, e: `p[1] = 2, p[3] = 4, rồi r[2] = r[4] = 1 nên p[2] = 4. Gốc chung là 4, hạng 2.`, r: ['L', 95, 95]},
{q: `Dijkstra yêu cầu điều kiện gì về trọng số?`, a: ['Nguyên dương', 'Không âm', 'Đôi một khác nhau', 'Nhỏ hơn số đỉnh'], k: 1, e: `Có cung âm thì đỉnh đã lấy ra khỏi F vẫn có thể có đường đi ngắn hơn.`, r: ['L', 96, 98]},
{q: `Đồ thị có hướng: s→a 4, s→b 1, b→a 2, a→c 1, b→c 5. Độ dài đường đi ngắn nhất từ s đến c là:`, a: ['4', '5', '6', '3'], k: 0, e: `s → b → a → c dài 1 + 2 + 1 = 4.`, r: ['L', 97, 98]},
{q: `Dijkstra cập nhật d[v] khi nào?`, a: ['d[v] > d[u] + c(u, v)', 'd[v] < d[u] + c(u, v)', 'd[u] > d[v] + c(u, v)', 'c(u, v) < d[v]'], k: 0, e: `Đi qua u ngắn hơn đường đang có thì gán d[v] = d[u] + c(u, v).`, r: ['L', 97, 98]},
{q: `Min-Heap lưu trong mảng đánh số từ 0. Con trái của phần tử i là phần tử:`, a: ['2i', '2i + 1', '2i + 2', 'i + 1'], k: 1, e: `Con phải là 2i + 2. Nếu đánh số từ 1 thì là 2i và 2i + 1.`, r: ['L', 98, 98]},
{q: `Min-Heap có các khóa 2, 5, 8, 9, 7 (theo thứ tự mảng). Sau khi push khóa 1, mảng là:`, a: ['1, 2, 5, 7, 8, 9', '1, 5, 2, 9, 7, 8', '2, 5, 1, 9, 7, 8', '1, 5, 8, 9, 7, 2'], k: 1, e: `Đặt 1 vào cuối, đổi với cha 8, rồi đổi với cha 2.`, r: ['L', 99, 100]},
{q: `Min-Heap có các khóa 2, 5, 8, 9, 7. Sau một lần deleteMin, mảng là:`, a: ['5, 7, 8, 9', '5, 8, 7, 9', '7, 5, 8, 9', '5, 9, 8, 7'], k: 0, e: `Đưa 7 lên gốc, đổi với con nhỏ hơn là 5. Con của vị trí mới là 9, lớn hơn 7 nên dừng.`, r: ['L', 99, 101]},
{q: `Theo bài giảng, Dijkstra dùng hàng đợi ưu tiên có độ phức tạp:`, a: ['O(|V|²)', 'O(|V| + |E| log |V|)', 'O(|V||E|)', 'O(|E|)'], k: 1, e: `Mỗi cung gây ra nhiều nhất một thao tác push tốn O(log |V|).`, r: ['L', 102, 102]},
]);
