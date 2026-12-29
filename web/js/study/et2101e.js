/* Cấu trúc dữ liệu và giải thuật, ET2101E. Chủ đề, số trang và câu hỏi lấy từ slide S01–S09 và đề các kỳ trước của giảng viên. */
STUDY.add('ET2101E', {
  name: 'Cấu trúc dữ liệu và giải thuật',
  files: {
    S01: ['S01_Introduction.pdf', 62], S02: ['S02_PsAlgorithmComplexity.pdf', 22], S03: ['S03_ArrayList.pdf', 44], S04: ['S04_LinkedList.pdf', 35], S05: ['S05_RecursiveAlgos.pdf', 38],
    S06: ['S06_Tree.pdf', 75], S07: ['S07_Sorting.pdf', 61], S08a: ['S08_Graph_I.pdf', 38], S08b: ['S08_Graph_II.pdf', 29], S09: ['S09_Searching - En.pdf', 66],
  },
  /* rd: có tab Lộ trình và Cần nhớ, vẫn giữ Câu hỏi, Tự luận, Đề cũ. min: số phút học bài. */
  rd: 1, thy: {},
  topics: [
    { id: 'cx', min: 25, n: 'Độ phức tạp thuật toán', read: [[['S02', 3, 22]]] },
    { id: 'arr', min: 20, n: 'Mảng và địa chỉ phần tử', read: [[['S03', 3, 22]]] },
    { id: 'sq', min: 30, n: 'Ngăn xếp và hàng đợi', read: [[['S03', 23, 43], ['S04', 23, 32]]] },
    { id: 'll', min: 30, n: 'Danh sách liên kết', read: [[['S04', 3, 22], ['S04', 33, 34]]] },
    { id: 'rec', min: 30, n: 'Đệ quy và quay lui', read: [[['S05', 4, 37]]] },
    { id: 'tree', min: 35, n: 'Cây và các phép duyệt', read: [[['S06', 4, 34]], [['S06', 35, 49], ['S06', 62, 75]]] },
    { id: 'bst', min: 35, n: 'Cây tìm kiếm và cây AVL', read: [[['S06', 50, 61], ['S09', 10, 21]]] },
    { id: 'sort1', min: 25, n: 'Sắp xếp chọn, nổi bọt, chèn', read: [[['S07', 4, 26]]] },
    { id: 'sort2', min: 35, n: 'Sắp xếp nhanh, trộn, vun đống', read: [[['S07', 27, 57]]] },
    { id: 'graph', min: 30, n: 'Đồ thị, BFS và DFS', read: [[['S08a', 4, 38]]] },
    { id: 'path', min: 30, n: 'Cây khung và đường đi ngắn nhất', read: [[['S08b', 3, 28]]] },
    { id: 'find', min: 30, n: 'Tìm kiếm và bảng băm', read: [[['S09', 3, 9], ['S09', 22, 52]]] },
    { id: 'str', min: 25, n: 'Tìm mẫu trong chuỗi', read: [[['S09', 53, 63]]] },
  ],
});

STUDY.quiz('ET2101E', 'cx', [
{s: 'Đề cuối kỳ 20221, đề 1, câu 4', q: `Độ phức tạp O lớn của T(n) = 20n³ + 10n·log(n) + 5 là:`, a: ['O(n log n)', 'O(n³)', 'O(20n³)', 'O(n⁴)'], k: 1, e: `Giữ số hạng tăng nhanh nhất và bỏ hằng số nhân.`, r: ['S02', 15, 20]},
{s: 'Đề cuối kỳ 20221, đề 3, câu 4', q: `Độ phức tạp O lớn của T(n) = 2000·log n + 7n·log n + 5 là:`, a: ['O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'], k: 2, e: `7n·log n lấn át 2000·log n khi n đủ lớn. Hằng số 2000 không ảnh hưởng.`, r: ['S02', 15, 20]},
{q: `Vòng lặp ngoài chạy n lần, vòng lặp trong chạy số lần phụ thuộc biến ngoài. Độ phức tạp của đoạn code là:`, c: `for (int i = 1; i <= n; i++)
  for (int j = 1; j <= i; j++)
    sum++;`, a: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'], k: 2, e: `Tổng số lần lặp là 1 + 2 + … + n = n(n+1)/2, bậc hai theo n. Slide gọi đây là dependent quadratic loop.`, r: ['S02', 10, 10]},
{q: `Tìm tuần tự một giá trị trong mảng n phần tử, xác suất nằm ở mỗi vị trí như nhau. Số lần so sánh trung bình là:`, a: ['n', 'n/2', '(n+1)/2', 'log₂n'], k: 2, e: `Trung bình của 1, 2, …, n là (n+1)/2. Trường hợp tốt nhất là 1, xấu nhất là n.`, r: ['S02', 13, 13]},
{q: `f(n) = O(g(n)) nghĩa là gì?`, a: ['f(n) luôn nhỏ hơn g(n) với mọi n', 'Có hằng số C và n₀ sao cho f(n) ≤ C·g(n) với mọi n ≥ n₀', 'Có hằng số C và n₀ sao cho f(n) ≥ C·g(n) với mọi n ≥ n₀', 'f(n) và g(n) bằng nhau khi n đủ lớn'], k: 1, e: `g(n) nhân với một hằng số là chặn trên của f(n) kể từ n₀ trở đi.`, r: ['S02', 15, 15]},
{q: `Đoạn P1 có độ phức tạp O(n²), đoạn P2 có độ phức tạp O(n log n). Chạy P1 rồi chạy P2 thì độ phức tạp chung là:`, a: ['O(n²)', 'O(n³ log n)', 'O(n log n)', 'O(n² + 1)'], k: 0, e: `Quy tắc cộng: lấy max của hai độ phức tạp.`, r: ['S02', 20, 20]},
{q: `Một vòng lặp chạy n lần, mỗi lần gọi một hàm có độ phức tạp O(log n). Độ phức tạp của cả đoạn là:`, a: ['O(n + log n)', 'O(log n)', 'O(n log n)', 'O(n²)'], k: 2, e: `Quy tắc nhân: một đoạn nằm trong đoạn khác thì nhân hai độ phức tạp.`, r: ['S02', 20, 20]},
{q: `Thứ tự tăng dần về tốc độ tăng là:`, a: ['O(1), O(n), O(log n), O(n²), O(2ⁿ)', 'O(1), O(log n), O(n), O(n²), O(2ⁿ)', 'O(log n), O(1), O(n), O(2ⁿ), O(n²)', 'O(1), O(log n), O(n), O(2ⁿ), O(n²)'], k: 1, e: `Hằng số, logarit, tuyến tính, đa thức, hàm mũ.`, r: ['S02', 17, 18]},
{q: `Hạn chế nào của ký hiệu O lớn được nêu trong slide?`, a: ['Không dùng được cho thuật toán đệ quy', 'Bỏ qua các hằng số, nên O(n²) và O(100000n²) được coi như nhau', 'Chỉ dùng được khi n là số chẵn', 'Luôn cho kết quả nhỏ hơn thời gian thật'], k: 1, e: `Hai thuật toán chênh nhau 100000 lần vẫn có cùng ký hiệu O(n²).`, r: ['S02', 21, 21]},
{q: `Khối lệnh trong vòng lặp dưới đây chạy bao nhiêu lần?`, c: `for (i = 0; i < 100; i += 2) { /* khối lệnh */ }`, a: ['100', '50', '49', '7'], k: 1, e: `i nhận các giá trị 0, 2, …, 98, tức 50 giá trị. Vẫn là vòng lặp tuyến tính, f(n) = n/2.`, r: ['S02', 9, 9]},
]);

STUDY.quiz('ET2101E', 'arr', [
{s: 'Đề cuối kỳ 20221, đề 4, câu 5', q: `Mảng hai chiều kiểu short, kích thước 20×5, tên mark, đặt ở địa chỉ 1000, lưu ưu tiên theo hàng. Dùng công thức của slide (chỉ số bắt đầu từ 1), địa chỉ của phần tử [18][4] là:`, a: ['1188', '1176', '1094', '1376'], k: 1, e: `1000 + 2·(5·(18 − 1) + (4 − 1)) = 1000 + 2·88 = 1176. Đề 2025.2 đánh chỉ số từ 0, khi đó dùng 5·18 + 4. Nhớ đọc kỹ đề quy ước chỉ số từ mấy.`, r: ['S03', 10, 10]},
{q: `Ma trận M = 4 hàng, N = 6 cột, chỉ số bắt đầu từ 1, lưu ưu tiên theo cột (column-major). Phần tử hàng 3, cột 2 nằm ở ô thứ mấy?`, a: ['14', '9', '7', '11'], k: 2, e: `Theo cột: z = M(j − 1) + i = 4·1 + 3 = 7. Nếu lưu theo hàng thì z = N(i − 1) + j = 6·2 + 2 = 14.`, r: ['S03', 10, 11]},
{q: `Sau khai báo int a[10] = {1, 2, 3, 4, 5, 6}; thì a[7] bằng:`, a: ['Giá trị rác', '7', '0', 'Lỗi biên dịch'], k: 2, e: `Khởi tạo thiếu thì các phần tử còn lại được gán 0.`, r: ['S03', 15, 15]},
{s: 'Đề cuối kỳ 20221, đề 1, câu 5', q: `short arr[] = {99, 67, 78, 56, 88, 90, 34, 85}; được cấp phát ở địa chỉ 1000. Địa chỉ của arr[4] là:`, a: ['1004', '1008', '1010', '1016'], k: 1, e: `short chiếm 2 byte, chỉ số trong C bắt đầu từ 0: 1000 + 4·2 = 1008.`, r: ['S03', 5, 14]},
{s: 'Đề cuối kỳ 20221, đề 1, câu 9', q: `char str[] = "Hello"; Kích thước cấp phát cho mảng này là bao nhiêu byte?`, a: ['5', '6', '7', '4'], k: 1, e: `5 ký tự và thêm ký tự kết thúc chuỗi '\\0'.`, r: ['S03', 20, 20]},
{s: 'Đề cuối kỳ 20222, chương trình tiên tiến, đề 1, câu 4', q: `char str[] = "DataStructure"; Kích thước (byte) được cấp phát cho chuỗi này là:`, a: ['12', '13', '14', '11'], k: 2, e: `DataStructure có 13 ký tự, cộng ký tự '\\0' là 14.`, r: ['S03', 20, 20]},
{q: `int a[10]; Biểu thức sizeof(a) / sizeof(int) cho giá trị:`, a: ['40', '4', '10', '2.5'], k: 2, e: `sizeof(a) = 40 khi int chiếm 4 byte, chia cho 4 được số phần tử.`, r: ['S03', 20, 20]},
]);

STUDY.quiz('ET2101E', 'sq', [
{s: 'Đề cuối kỳ 20221, đề 4, câu 10', q: `Ngăn xếp <Đầu> 1, 4, 5, 8, 12, 3, 2, 10 <Cuối>. Thêm lần lượt 14, 9 rồi loại bỏ 3 phần tử. Ngăn xếp còn lại:`, a: ['8, 12, 3, 2, 10', '4, 5, 8, 12, 3, 2, 10', '1, 4, 5, 8, 12, 3, 2', '9, 14, 1, 4, 5, 8, 12'], k: 1, e: `Thêm và lấy đều ở đầu. Lấy ra 9, 14, 1.`, r: ['S03', 38, 43]},
{s: 'Đề cuối kỳ 20221, đề 1, câu 10', q: `Hàng đợi <Đầu> 2, 5, 9, 8, 10, 12 <Cuối>. Thêm 4, 7, 6 rồi loại bỏ 2 phần tử. Hàng đợi còn lại:`, a: ['2, 5, 9, 8, 10, 12, 4', '9, 8, 10, 12, 4, 7, 6', '6, 7, 4, 2, 5, 9, 8', '9, 8, 10, 12, 6, 7, 4'], k: 1, e: `Thêm vào cuối, lấy ra ở đầu: bỏ 2 và 5.`, r: ['S04', 28, 32]},
{q: `Cài ngăn xếp bằng mảng S và biến n là số phần tử như trong slide. Phần tử ở đỉnh ngăn xếp là:`, a: ['S[0]', 'S[1]', 'S[n − 1]', 'S[n]'], k: 2, e: `Phần tử vào sau nằm cuối mảng, chỉ số n − 1 vì mảng đếm từ 0. Push và Pop đều O(1).`, r: ['S03', 40, 43]},
]);

STUDY.quiz('ET2101E', 'll', [
{s: 'Đề cuối kỳ 20221, đề 3, câu 7', q: `Danh sách liên kết đơn có hai con trỏ Head và Tail trỏ tới nút đầu và nút cuối. Thao tác nào có thời gian phụ thuộc kích thước danh sách?`, a: ['Chèn nút mới vào đầu danh sách', 'Chèn nút mới vào cuối danh sách', 'Xóa phần tử cuối danh sách', 'Xóa phần tử đầu danh sách'], k: 2, e: `Xóa nút cuối phải tìm nút đứng trước nó để cập nhật Tail, mà danh sách đơn chỉ đi được theo một chiều từ đầu.`, r: ['S04', 16, 17]},
{s: 'Đề cuối kỳ 20221, đề 1, câu 8', q: `Danh sách liên kết nối vòng là danh sách liên kết:`, a: ['Có hai con trỏ trỏ đến nút đầu và nút cuối', 'Có con trỏ của nút cuối trỏ đến phần tử đầu tiên', 'Mỗi nút có hai con trỏ trỏ đến nút trước và nút sau', 'Có mọi nút trỏ về nút đầu'], k: 1, e: `Nút cuối không trỏ NULL mà trỏ về nút đầu, tạo thành vòng.`, r: ['S04', 5, 9]},
{q: `So sánh lưu trữ kế tiếp (mảng) và lưu trữ móc nối (danh sách liên kết), slide kết luận:`, a: ['Mảng tốt hơn cho chèn và xóa, danh sách liên kết tốt hơn cho tìm kiếm', 'Mảng tốt hơn cho tìm kiếm, danh sách liên kết tốt hơn cho chèn và xóa', 'Danh sách liên kết tốt hơn cho mọi thao tác', 'Hai cách như nhau với danh sách lớn'], k: 1, e: `Mảng truy cập trực tiếp theo chỉ số. Danh sách liên kết chèn và xóa chỉ cần đổi vài con trỏ, không phải dịch phần tử.`, r: ['S04', 33, 33]},
{q: `Slide chèn một nút Q vào trước nút P trong danh sách đơn mà không cần tìm nút đứng trước P. Cách làm là:`, a: ['Duyệt từ đầu tới P rồi quay lại', 'Chép dữ liệu của P sang Q, chèn Q ngay sau P, rồi ghi dữ liệu mới vào P', 'Đổi con trỏ của Q trỏ về đầu danh sách', 'Xóa P rồi tạo lại hai nút mới'], k: 1, e: `Chèn sau P chỉ mất O(1). Hoán đổi dữ liệu làm cho phần tử mới đứng trước về mặt nội dung.`, r: ['S04', 14, 15]},
{q: `Hàng đợi cài bằng danh sách liên kết đơn có con trỏ F (đầu) và R (cuối). Để thêm và lấy đều O(1) thì:`, a: ['Thêm ở F, lấy ở R', 'Thêm ở R, lấy ở F', 'Thêm và lấy đều ở F', 'Thêm và lấy đều ở R'], k: 1, e: `Lấy ở R sẽ cần nút đứng trước R, phải duyệt cả danh sách. Lấy ở F chỉ cần cho F trỏ sang nút kế tiếp.`, r: ['S04', 28, 32]},
]);

STUDY.quiz('ET2101E', 'rec', [
{q: `Hàm A gọi hàm B, hàm B lại gọi hàm A. Đây là:`, a: ['Đệ quy trực tiếp', 'Đệ quy gián tiếp', 'Quay lui', 'Vòng lặp lồng nhau'], k: 1, e: `Đệ quy trực tiếp là hàm tự gọi chính nó. Đi vòng qua hàm khác là gián tiếp.`, r: ['S05', 14, 14]},
{q: `Bài toán Tháp Hà Nội với N = 5 đĩa cần ít nhất bao nhiêu lần chuyển?`, a: ['10', '25', '31', '32'], k: 2, e: `Số lần chuyển là 2ᴺ − 1 = 31. Muốn chuyển N đĩa phải chuyển N − 1 đĩa hai lần và đĩa lớn nhất một lần.`, r: ['S05', 24, 27]},
{q: `Vì sao xử lý đệ quy cần ngăn xếp?`, a: ['Vì lời gọi sau cùng phải được hoàn thành trước tiên', 'Vì lời gọi đầu tiên phải được hoàn thành trước tiên', 'Vì ngăn xếp tốn ít bộ nhớ hơn vòng lặp', 'Vì các lời gọi có kích thước khác nhau'], k: 0, e: `Thứ tự xử lý ở giai đoạn quay lui ngược với giai đoạn gọi, tức là vào sau ra trước.`, r: ['S05', 16, 18]},
{q: `So với cách không đệ quy, nhược điểm của thủ tục đệ quy là:`, a: ['Dài hơn và khó hiểu hơn', 'Tốn bộ nhớ hơn và có thể tràn ngăn xếp', 'Không giải được bài toán chia để trị', 'Không có trường hợp cơ sở'], k: 1, e: `Đệ quy ngắn gọn, dễ hiểu, nhưng mỗi lời gọi chiếm chỗ trên ngăn xếp.`, r: ['S05', 20, 20]},
{q: `Trong thuật toán quay lui đặt 8 con hậu, khi hàng thứ i không còn cột nào đặt được thì thuật toán:`, a: ['Dừng và báo vô nghiệm', 'Bỏ trống hàng i và sang hàng i + 1', 'Quay lại hàng i − 1 và thử cột khác', 'Xếp lại từ hàng 1'], k: 2, e: `Quay lui một bước, bỏ lựa chọn gần nhất rồi thử lựa chọn tiếp theo. Bài 8 hậu có 92 lời giải.`, r: ['S05', 28, 33]},
]);

STUDY.quiz('ET2101E', 'tree', [
{s: 'Đề cuối kỳ 20222, chương trình tiên tiến, đề 1, câu 5 và 6', q: `Dựng cây nhị phân theo từng mức từ mảng A = {30, 11, 9, 21, 15, 8, 45, 24}. Duyệt cây theo thứ tự giữa cho kết quả nào?`, a: ['24, 21, 11, 15, 30, 8, 9, 45', '30, 11, 21, 24, 15, 9, 8, 45', '24, 21, 15, 11, 8, 45, 9, 30', '8, 9, 11, 15, 21, 24, 30, 45'], k: 0, e: `Gốc 30; con 11, 9; con của 11 là 21, 15; con của 9 là 8, 45; con trái của 21 là 24. Đáp án thứ hai là duyệt trước, thứ ba là duyệt sau.`, r: ['S06', 32, 38]},
{q: `Theo công thức trong slide S(T) = 2^(h+1) − 1, cây nhị phân đầy đủ với h = 3 có bao nhiêu nút?`, a: ['7', '8', '15', '16'], k: 2, e: `2⁴ − 1 = 15: các mức có 1, 2, 4, 8 nút.`, r: ['S06', 31, 31]},
{q: `Cây bậc d = 3 có N = 10 nút, mỗi nút chứa sẵn 3 con trỏ tới con. Có bao nhiêu con trỏ NULL?`, a: ['20', '21', '29', '30'], k: 1, e: `N(d − 1) + 1 = 10·2 + 1 = 21. Có 30 con trỏ, 9 con trỏ được dùng cho 9 nút không phải gốc.`, r: ['S06', 66, 66]},
{q: `Lưu cây nhị phân hoàn chỉnh bằng mảng, đánh số nút từ 1. Cha và hai con của nút số 7 là:`, a: ['Cha 3, con 14 và 15', 'Cha 3, con 13 và 14', 'Cha 4, con 14 và 15', 'Cha 2, con 8 và 9'], k: 0, e: `Con của nút i là 2i và 2i + 1, cha là i/2 lấy phần nguyên. Khi đánh số từ 0 (như phần vun đống) thì con là 2i + 1 và 2i + 2.`, r: ['S06', 34, 36]},
{q: `Chuyển cây tổng quát sang cây nhị phân tương đương theo quy tắc:`, a: ['Con trái nhất thành con trái, anh em kề bên phải thành con phải', 'Con trái nhất thành con phải, anh em kề bên phải thành con trái', 'Hai con đầu giữ nguyên, bỏ các con còn lại', 'Mỗi nút giữ con lớn nhất và nhỏ nhất'], k: 0, e: `Nhờ vậy mỗi nút chỉ cần hai con trỏ dù cây gốc có bậc bất kỳ.`, r: ['S06', 67, 71]},
{q: `Duyệt cây theo từng mức (level-order) cần dùng cấu trúc phụ nào?`, a: ['Ngăn xếp', 'Hàng đợi', 'Bảng băm', 'Không cần cấu trúc nào'], k: 1, e: `Nút được thăm trước thì các con của nó cũng được xét trước.`, r: ['S06', 40, 41]},
]);

STUDY.quiz('ET2101E', 'bst', [
{q: `Chèn lần lượt 50, 30, 70, 20, 40, 60, 80 vào cây tìm kiếm rồi xóa 50 theo cách trong code của slide (thay bằng nút lớn nhất của cây con trái). Duyệt trước cho kết quả nào?`, a: ['60, 30, 20, 40, 70, 80', '40, 30, 20, 70, 60, 80', '30, 20, 40, 70, 60, 80', '40, 20, 30, 70, 60, 80'], k: 1, e: `Nút lớn nhất của cây con trái là 40. Đáp án đầu là khi thay bằng nút nhỏ nhất của cây con phải (60). Nếu đề không nói rõ thì cả hai cách đều hợp lệ.`, r: ['S06', 58, 61]},
{q: `Chèn một dãy đã sắp xếp tăng dần gồm n phần tử vào cây tìm kiếm thường. Tìm kiếm trên cây thu được có độ phức tạp xấu nhất là:`, a: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], k: 2, e: `Cây suy biến thành danh sách, tìm kiếm giống tìm tuần tự.`, r: ['S09', 14, 14]},
{s: 'Đề cuối kỳ 20222, chương trình tiên tiến, đề 1, câu 1 và 2', q: `Dựng cây tìm kiếm từ A = {30, 45, 21, 14, 23, 8, 12, 7}. Duyệt cây theo thứ tự trước cho kết quả nào?`, a: ['30, 21, 14, 8, 7, 12, 23, 45', '7, 8, 12, 14, 21, 23, 30, 45', '7, 12, 8, 14, 23, 21, 45, 30', '30, 21, 14, 23, 8, 12, 7, 45'], k: 0, e: `Gốc 30; nhánh trái 21(14(8(7, 12), –), 23); nhánh phải 45.`, r: ['S06', 37, 57]},
]);

STUDY.quiz('ET2101E', 'sort1', [
{q: `Sắp xếp chọn trên dãy n = 10 phần tử luôn cần bao nhiêu phép so sánh?`, a: ['9', '10', '45', '100'], k: 2, e: `n(n − 1)/2 = 45, không phụ thuộc dãy ban đầu đã có thứ tự hay chưa.`, r: ['S07', 9, 13]},
{q: `Dãy ban đầu đã sắp xếp đúng thứ tự. Sắp xếp chèn cần bao nhiêu phép so sánh và đổi chỗ?`, a: ['n − 1 so sánh, 0 đổi chỗ', 'n(n − 1)/2 so sánh, 0 đổi chỗ', 'n so sánh, n đổi chỗ', '0 so sánh, 0 đổi chỗ'], k: 0, e: `Mỗi phần tử chỉ so với phần tử đứng ngay trước rồi dừng. Đây là trường hợp tốt nhất.`, r: ['S07', 25, 25]},
{s: 'Đề cuối kỳ 20221', q: `Sắp xếp chọn dãy [5, 9, 7, 8, 6, 4, 10, 3]. Trạng thái sau 3 bước lặp đầu tiên là:`, a: ['3, 4, 5, 8, 6, 9, 10, 7', '3, 4, 5, 6, 7, 8, 9, 10', '3, 4, 7, 8, 6, 9, 10, 5', '5, 7, 8, 9, 6, 4, 10, 3'], k: 0, e: `Bước 1: 5↔3 → 3 9 7 8 6 4 10 5. Bước 2: 9↔4 → 3 4 7 8 6 9 10 5. Bước 3: 7↔5 → 3 4 5 8 6 9 10 7.`, r: ['S07', 9, 12]},
{s: 'Đề cuối kỳ 20221, đề 2, câu 14', q: `Sắp xếp nổi bọt dãy [3, 4, 1, 5, 7, 2, 8, 9, 0, 6]. Trạng thái sau 2 bước lặp đầu tiên là:`, a: ['0, 3, 4, 1, 5, 7, 2, 8, 9, 6', '0, 1, 3, 4, 2, 5, 7, 6, 8, 9', '3, 1, 4, 5, 2, 7, 0, 6, 8, 9', '0, 1, 2, 3, 4, 5, 6, 7, 8, 9'], k: 1, e: `Mỗi lượt đi từ cuối lên đầu. Lượt 1: 0, 3, 4, 1, 5, 7, 2, 8, 9, 6. Lượt 2 đưa 1 lên và kéo 2, 6 lên theo.`, r: ['S07', 14, 18]},
{s: 'Đề cuối kỳ 20222, chương trình tiên tiến, đề 2, câu 8', q: `Mảng đã được sắp xếp sẵn. Thuật toán nào cho hiệu năng tốt nhất?`, a: ['Merge sort', 'Quick sort', 'Heap sort', 'Insertion sort'], k: 3, e: `Sắp xếp chèn chỉ cần n − 1 phép so sánh. Quick sort với chốt là phần tử đầu lại rơi vào trường hợp xấu nhất O(n²).`, r: ['S07', 25, 25]},
{s: 'Đề cuối kỳ 20221, đề 2, câu 1', q: `Dãy khóa {5, 3, 6, 4, 0, 8, 1, 2, 9, 7}. Trạng thái nào sau đây sai khi chạy sắp xếp chọn?`, a: ['{0, 3, 6, 4, 5, 8, 1, 2, 9, 7}', '{0, 1, 6, 4, 5, 8, 3, 2, 7, 9}', '{0, 1, 2, 4, 5, 8, 3, 6, 9, 7}', '{0, 1, 2, 3, 5, 8, 4, 6, 9, 7}'], k: 1, e: `Sau bước 2 phải là {0, 1, 6, 4, 5, 8, 3, 2, 9, 7}. Hai số 9 và 7 ở cuối chưa thể đổi chỗ ở bước này.`, r: ['S07', 9, 12]},
{q: `Sắp xếp nổi bọt trong slide dừng sớm khi nào?`, a: ['Khi phần tử nhỏ nhất đã về đầu', 'Khi một lượt duyệt không có phép đổi chỗ nào', 'Khi đã duyệt n/2 lượt', 'Không bao giờ dừng sớm'], k: 1, e: `Không có đổi chỗ nghĩa là mọi cặp kề nhau đều đúng thứ tự, dãy đã sắp xong.`, r: ['S07', 14, 19]},
]);

STUDY.quiz('ET2101E', 'sort2', [
{q: `Quick sort lấy phần tử đầu làm chốt. Trường hợp xấu nhất xảy ra khi nào và có độ phức tạp bao nhiêu?`, a: ['Dãy ngẫu nhiên, O(n log n)', 'Dãy đã sắp xếp sẵn, O(n²)', 'Dãy có số phần tử lẻ, O(n²)', 'Chốt luôn ở giữa, O(n)'], k: 1, e: `Chốt là phần tử nhỏ nhất nên một bên rỗng, bên kia còn n − 1 phần tử: T(n) = T(n − 1) + O(n).`, r: ['S07', 37, 37]},
{q: `Công thức đệ quy T(n) = 2T(n/2) + n của merge sort cho độ phức tạp:`, a: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'], k: 1, e: `Có log₂n mức chia, mỗi mức trộn tổng cộng n phần tử. Cả trường hợp xấu nhất lẫn trung bình đều như vậy.`, r: ['S07', 43, 43]},
{q: `Merge sort dãy 14, 12, 13, 15, 17, 11, 16 theo code trong slide. Ngay trước lần trộn cuối cùng, dãy là:`, a: ['12, 13, 14, 15, 11, 16, 17', '12, 14, 13, 15, 11, 17, 16', '11, 12, 13, 14, 15, 16, 17', '14, 12, 13, 15, 11, 16, 17'], k: 0, e: `m = 3 nên nửa trái có 4 phần tử (12, 13, 14, 15), nửa phải có 3 phần tử (11, 16, 17). Lần trộn cuối ghép hai nửa.`, r: ['S07', 41, 42]},
{q: `Phân đoạn lần đầu dãy 13, 12, 14, 15, 11, 17, 16 với chốt là 13 thì được:`, a: ['12, 11, 13, 14, 15, 17, 16', '11, 12, 13, 15, 14, 17, 16', '11, 12, 13, 14, 15, 16, 17', '12, 13, 11, 14, 15, 17, 16'], k: 1, e: `i dừng ở 14, j dừng ở 11, đổi chỗ: 13, 12, 11, 15, 14, 17, 16. i dừng ở 15, j dừng ở 11. Đổi chốt với 11.`, r: ['S07', 35, 35]},
{q: `Vun đống dãy 5, 9, 13, 15, 3, 11, 19, 7, 17 thành max-heap theo slide thì được:`, a: ['19, 17, 13, 15, 3, 11, 5, 7, 9', '19, 17, 15, 13, 11, 9, 7, 5, 3', '19, 15, 13, 17, 3, 11, 5, 7, 9', '19, 17, 13, 9, 3, 11, 5, 7, 15'], k: 0, e: `Vun từ chỉ số 3 về 0: 15↔17; 13↔19; 9↔17 rồi 9↔15; 5↔19 rồi 5↔13.`, r: ['S07', 45, 53]},
{q: `Dãy N = 9 phần tử, chỉ số từ 0. Thủ tục tạo đống ban đầu bắt đầu vun từ nút nào?`, a: ['Nút 0', 'Nút 3', 'Nút 4', 'Nút 8'], k: 1, e: `Bắt đầu từ N/2 − 1 = 3, nút trong cuối cùng. Các nút sau đó là lá nên đã là đống.`, r: ['S07', 45, 53]},
{s: 'Đề cuối kỳ 20222, chương trình tiên tiến', q: `Trong các thuật toán sắp xếp sau, thuật toán nào dùng phần tử chốt (pivot)?`, a: ['Merge sort', 'Heap sort', 'Quick sort', 'Insertion sort'], k: 2, e: `Quick sort chia dãy thành hai phần quanh chốt rồi sắp từng phần.`, r: ['S07', 28, 34]},
]);

const CTTT = `     1   2   3   4   5   6
1    -  11   -  13   2   3
2    1   -   6   -  12   -
3    -   -   -   -  14   -
4    -   8   4   -   -   -
5    -   -  16  10   -  15
6    5   -   7   -   9   -`, CTTTS = 'Đề cuối kỳ 20222, chương trình tiên tiến';
STUDY.quiz('ET2101E', 'graph', [
{q: `Đồ thị vô hướng đầy đủ có 8 đỉnh thì có bao nhiêu cạnh?`, a: ['16', '28', '56', '64'], k: 1, e: `n(n − 1)/2 = 8·7/2 = 28.`, r: ['S08a', 9, 9]},
{s: CTTTS, q: `Đồ thị có hướng cho bởi ma trận trọng số (hàng là đỉnh đi, cột là đỉnh đến). Bậc vào của đỉnh 1 và bậc ra của đỉnh 5 lần lượt là:`, c: CTTT, a: ['2 và 3', '4 và 3', '2 và 4', '3 và 2'], k: 0, e: `Bậc vào đếm số cạnh ở cột 1: từ 2 và 6. Bậc ra đếm số cạnh ở hàng 5: tới 3, 4, 6.`, r: ['S08a', 11, 11]},
{s: CTTTS, q: `Duyệt đồ thị dưới đây theo chiều rộng từ đỉnh 1, đỉnh kề xét theo số tăng dần. Thứ tự thăm là:`, c: CTTT, a: ['1, 2, 3, 5, 4, 6', '1, 2, 4, 5, 6, 3', '1, 5, 6, 2, 4, 3', '1, 2, 3, 4, 5, 6'], k: 1, e: `Đỉnh 1 kề với 2, 4, 5, 6. Sau đó đỉnh 2 thêm 3. Đáp án đầu tiên là thứ tự duyệt theo chiều sâu.`, r: ['S08a', 22, 26]},
{q: `Cấu trúc phụ của BFS và DFS lần lượt là:`, a: ['Ngăn xếp và hàng đợi', 'Hàng đợi và ngăn xếp', 'Đều dùng hàng đợi', 'Đều dùng ngăn xếp'], k: 1, e: `BFS thăm hết đỉnh kề trước (vào trước ra trước). DFS đi sâu rồi quay lui (vào sau ra trước).`, r: ['S08a', 22, 22]},
{q: `Ma trận kề của đồ thị vô hướng đơn (không có khuyên) có tính chất nào?`, a: ['Đối xứng và đường chéo chính bằng 0', 'Tam giác trên', 'Mỗi hàng có đúng một số 1', 'Đường chéo chính bằng 1'], k: 0, e: `Có cạnh u–v thì cũng có v–u nên ma trận đối xứng. Không có khuyên nên đường chéo bằng 0.`, r: ['S08a', 18, 18]},
{q: `Độ phức tạp thời gian của BFS trên đồ thị có |V| đỉnh, |E| cạnh là:`, a: ['O(|V|)', 'O(|E| · |V|)', 'O(|E| + |V|)', 'O(log |V|)'], k: 2, e: `Trường hợp xấu nhất, mỗi đỉnh và mỗi cạnh được xét một lần.`, r: ['S08a', 28, 28]},
]);

STUDY.quiz('ET2101E', 'path', [
{s: CTTTS, q: `Dùng Dijkstra trên đồ thị có hướng dưới đây. Đường đi ngắn nhất từ đỉnh 1 tới đỉnh 3 dài bao nhiêu?`, c: CTTT, a: ['17', '18', '10', '16'], k: 2, e: `1 → 6 (3) → 3 (7), tổng 10. Các đường khác: qua 4 là 13 + 4 = 17, qua 5 là 2 + 16 = 18, qua 2 là 11 + 6 = 17.`, r: ['S08b', 13, 26]},
{s: CTTTS, q: `Chạy Dijkstra từ đỉnh 1 trên đồ thị dưới đây. Thứ tự các đỉnh được đưa vào cụm là:`, c: CTTT, a: ['1, 5, 6, 3, 2, 4', '1, 2, 4, 5, 6, 3', '1, 5, 6, 2, 3, 4', '1, 6, 5, 3, 4, 2'], k: 0, e: `d(5) = 2, d(6) = 3, d(3) = 3 + 7 = 10, d(2) = 11, d(4) = 2 + 10 = 12.`, r: ['S08b', 13, 26]},
{q: `Giải thuật Dijkstra chỉ áp dụng được khi đồ thị:`, a: ['Vô hướng', 'Có trọng số dương', 'Không có chu trình', 'Đầy đủ'], k: 1, e: `Đỉnh đã đưa vào cụm được coi là xong. Nếu có cạnh âm thì khoảng cách đó vẫn có thể giảm tiếp, kết quả sẽ sai.`, r: ['S08b', 13, 13]},
{q: `Đồ thị vô hướng liên thông có 12 đỉnh và 30 cạnh. Mọi cây khung của nó có bao nhiêu cạnh?`, a: ['11', '12', '18', '30'], k: 0, e: `Cây khung chứa tất cả n đỉnh, không có chu trình, nên có n − 1 cạnh.`, r: ['S08b', 3, 5]},
{q: `Trong Kruskal, cạnh có trọng số nhỏ nhất đang xét bị bỏ qua khi:`, a: ['Trọng số của nó lớn hơn trung bình', 'Hai đầu của nó đã nằm trong cùng một cây', 'Một đầu của nó chưa thuộc cây nào', 'Có cạnh khác cùng trọng số'], k: 1, e: `Hai đầu đã nối với nhau thì thêm cạnh này sẽ tạo chu trình.`, r: ['S08b', 6, 11]},
]);

STUDY.quiz('ET2101E', 'find', [
{q: `Hàm băm phép chia h(x) = x mod 97. Giá trị băm của khóa 1234 là:`, a: ['12', '34', '70', '97'], k: 2, e: `97·12 = 1164, dư 70. Slide khuyên chọn M là số nguyên tố.`, r: ['S09', 33, 33]},
{q: `Bảng băm 10 ô, h(k) = k mod 10, giải quyết đụng độ bằng dò tuyến tính. Chèn lần lượt 72, 27, 36, 24, 63, 81, 92, 101. Khóa 101 nằm ở ô nào?`, a: ['1', '5', '8', '9'], k: 2, e: `92 đụng ở ô 2, 3, 4 nên vào ô 5. 101 bắt đầu ở ô 1, các ô 1 đến 7 đều có khóa, nên vào ô 8.`, r: ['S09', 42, 43]},
{q: `Bảng băm móc nối (chaining) 9 ô, h(k) = k mod 9. Chèn 7, 24, 18, 52, 36, 54, 11, 23. Danh sách ở ô 0 gồm các khóa nào?`, a: ['18, 36, 54', '7, 52', '18, 54', '24, 36'], k: 0, e: `18, 36, 54 chia hết cho 9. Ô 7 chứa 7 và 52, ô 6 chứa 24, ô 2 chứa 11, ô 5 chứa 23.`, r: ['S09', 48, 50]},
{q: `Bảng băm 100 ô, phương pháp gấp (folding): chia khóa thành các phần 2 chữ số rồi cộng, bỏ nhớ. Giá trị băm của 5678 là:`, a: ['34', '78', '26', '134'], k: 0, e: `56 + 78 = 134, bỏ chữ số nhớ còn 34. Với 321: 32 + 1 = 33. Với 34567: 34 + 56 + 7 = 97.`, r: ['S09', 38, 39]},
{q: `Với h(k) = k mod 7, cặp khóa nào đụng độ?`, a: ['123 và 543', '123 và 321', '234 và 345', '432 và 678'], k: 0, e: `123 mod 7 = 4 và 543 mod 7 = 4. Trong ví dụ của slide còn có 321 và 678 cùng bằng 6.`, r: ['S09', 40, 40]},
{q: `Nhược điểm chính của dò tuyến tính là:`, a: ['Không tìm được khóa đã chèn', 'Các khóa dồn thành cụm, làm tăng khả năng đụng độ tiếp', 'Cần thêm danh sách liên kết ở mỗi ô', 'Chỉ dùng được khi khóa là số chẵn'], k: 1, e: `Slide gọi là clustering và đề xuất dò bậc hai để giảm.`, r: ['S09', 45, 46]},
{q: `Rehashing làm gì khi bảng băm gần đầy?`, a: ['Xóa bớt các khóa cũ nhất', 'Tạo bảng mới lớn gấp đôi và băm lại toàn bộ khóa sang bảng mới', 'Đổi sang tìm kiếm tuần tự', 'Sắp xếp lại các khóa tăng dần'], k: 1, e: `Thao tác này đơn giản nhưng tốn kém nên không làm thường xuyên.`, r: ['S09', 47, 47]},
{q: `So với dò tuyến tính, cách móc nối (chaining) có ưu điểm:`, a: ['Không cần con trỏ', 'Không bị dồn cụm và vẫn dùng được khi số khóa nhiều hơn số ô', 'Tìm kiếm luôn mất đúng một phép so sánh', 'Dùng ít bộ nhớ hơn trong mọi trường hợp'], k: 1, e: `Đổi lại phải lưu con trỏ và duyệt danh sách ở mỗi ô.`, r: ['S09', 48, 51]},
]);

STUDY.quiz('ET2101E', 'str', [
{q: `Tìm mẫu dài m trong văn bản dài n. Độ phức tạp của brute-force và KMP lần lượt là:`, a: ['O(m + n) và O(m × n)', 'O(m × n) và O(m + n)', 'O(n²) và O(log n)', 'O(n) và O(m)'], k: 1, e: `Brute-force có thể so lại m ký tự ở mỗi vị trí. KMP không quay lui trong văn bản.`, r: ['S09', 54, 54]},
{q: `Hàm BFSearch trong slide trả về vị trí đầu tiên tìm thấy (đếm từ 0), hoặc −1. Với V = "the rain in spain" và P = "ain" thì kết quả là:`, a: ['4', '5', '14', '−1'], k: 1, e: `"the " chiếm vị trí 0 đến 3, r ở vị trí 4, nên "ain" bắt đầu ở vị trí 5.`, r: ['S09', 55, 57]},
{q: `KMP nhanh hơn brute-force nhờ:`, a: ['Sắp xếp văn bản trước khi tìm', 'Dùng lại phần đã khớp ở lần so sánh trước, thông qua hàm failure', 'So sánh mẫu từ phải sang trái', 'Băm mẫu thành số nguyên'], k: 1, e: `Hàm failure cho biết phần nào của lần so sánh vừa hỏng còn dùng lại được.`, r: ['S09', 58, 58]},
{q: `Cho P = abacade. Chuỗi nào là hậu tố (suffix) của P?`, a: ['aba', 'cad', 'ade', 'bac'], k: 2, e: `Hậu tố là P[i..m−1], kéo dài tới ký tự cuối. "aba" là tiền tố.`, r: ['S09', 58, 58]},
{q: `Mẫu P = "ABACABD". Đã khớp 6 ký tự đầu "ABACAB" thì gặp ký tự sai. Phần dài nhất vừa là tiền tố thật sự vừa là hậu tố của đoạn đã khớp có độ dài:`, a: ['0', '1', '2', '3'], k: 2, e: `"AB" vừa đứng đầu vừa đứng cuối "ABACAB". KMP so tiếp từ ký tự thứ 3 của mẫu, không phải so lại từ đầu.`, r: ['S09', 58, 63]},
{q: `Trường hợp nào brute-force tốn nhiều phép so sánh nhất với mẫu dài 4?`, a: ['V = "ABCDEFGH", P = "WXYZ"', 'V = "AAAAAAAA", P = "AAAB"', 'V = "ABCDABCD", P = "ABCD"', 'V = "BBBBBBBB", P = "AAAA"'], k: 1, e: `Ở mỗi vị trí phải so đủ 4 ký tự mới biết sai, đúng trường hợp xấu nhất m × n.`, r: ['S09', 54, 57]},
{q: `Hàm prefixFunction của slide tính p(i) là độ dài tiền tố dài nhất cũng là hậu tố của P[0..i]. Với P = abaaba, dãy p là:`, a: ['0 0 1 1 2 3', '0 1 1 2 2 3', '0 0 0 1 2 3', '1 0 1 1 2 3'], k: 0, e: `Ở i = 5, "aba" vừa đứng đầu vừa đứng cuối "abaaba" nên p = 3.`, r: ['S09', 60, 60]},
{q: `Mẫu P = abaaba. Đã khớp "abaab" thì gặp ký tự sai. KMP so tiếp từ ký tự nào của mẫu (đếm từ 0)?`, a: ['P[0]', 'P[1]', 'P[2]', 'P[4]'], k: 2, e: `"ab" là tiền tố dài nhất cũng là hậu tố của "abaab", dài 2. Hai ký tự này không phải so lại.`, r: ['S09', 59, 60]},
]);
