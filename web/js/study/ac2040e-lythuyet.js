/* AC2040E Cơ sở dữ liệu: 13 bài học của tab Lộ trình và thẻ của tab Cần nhớ, giao diện ở js/lesson.js.
   Soạn từ slide môn học c1 đến c8. r là chỗ xem lại trong slide [[mã tệp, từ trang, đến trang]].
   "Ví dụ slide" lấy đề từ slide, lời giải do app soạn. "Ví dụ tự soạn" là app soạn cả đề lẫn lời giải.
   Mỗi bài: hook, p các phần {h, m (markdown), f (mã hình trong ac2040e-hinh.js), r, x: 1 nếu là phần học thêm}.
   Trong m và thẻ: ´mã´ là chữ kiểu mã, ~~~ mở và đóng khối mã, __khóa__ là gạch chân, σ_{…} là chỉ số dưới. */
{
  const r = (s, ...v) => String.raw(s, ...v).replace(/´/g, '`');

  STUDY.lessons('AC2040E', {
    ov: { hook: 'Vì sao không cất dữ liệu trong vài tệp Excel cho xong? Bài này trả lời câu đó và giới thiệu người gác cổng của dữ liệu.', p: [
      { h: 'Dữ liệu, thông tin, cơ sở dữ liệu', r: [['c1', 5, 8], ['c1', 22, 22]], m: r`- **Dữ liệu** là các giá trị thô: 8, "An", 2026.
- **Thông tin** = dữ liệu + ý nghĩa: An được 8 điểm môn CSDL.
- **Cơ sở dữ liệu** (CSDL): tập dữ liệu có tổ chức, liên quan với nhau, phục vụ nhiều người dùng.
- **Hệ quản trị CSDL** (DBMS): phần mềm tạo, lưu và khai thác CSDL. Ví dụ MySQL, Oracle, SQL Server.
- **Hệ CSDL** = người dùng + ứng dụng + DBMS + CSDL + phần cứng.

Hay nhầm: MySQL là **DBMS**, không phải cơ sở dữ liệu.` },
      { h: 'Quản lý bằng tệp có gì dở', r: [['c1', 9, 10]], m: r`Mỗi ứng dụng giữ tệp riêng thì sẽ gặp:

1. **Dư thừa và không nhất quán**: cùng một địa chỉ nằm ở nhiều tệp, sửa chỗ này quên chỗ kia.
2. **Khó truy cập**: mỗi câu hỏi mới phải viết chương trình mới.
3. **Dữ liệu bị cô lập** trong nhiều tệp, nhiều định dạng.
4. **Khó giữ ràng buộc**, ví dụ điểm phải từ 0 đến 10.
5. **Mất dữ liệu** khi có sự cố, hoặc khi nhiều người cùng sửa.
6. **Ứng dụng phụ thuộc vào cấu trúc tệp**: đổi tệp là phải sửa chương trình.` },
      { h: 'DBMS làm được gì', r: [['c1', 11, 13]], m: r`- Lưu dữ liệu lâu dài và truy cập hiệu quả khối lượng lớn.
- Hỗ trợ ít nhất một **mô hình dữ liệu**.
- **Độc lập dữ liệu**: đổi cách lưu mà không phải sửa ứng dụng.
- Quản lý **giao dịch**, nhiều người dùng cùng lúc.
- **Phân quyền** và **phục hồi** sau sự cố.

**Người quản trị CSDL** (DBA) định nghĩa lược đồ, chọn cách lưu, phân quyền và đặt ràng buộc.` },
      { h: 'Bên trong DBMS', f: 'dbarch', r: [['c1', 14, 18]], m: r`Ba khối chính, nhớ theo việc: **hiểu** câu lệnh, **giữ** an toàn, **cất** xuống đĩa.

Bộ xử lý truy vấn làm ba bước: dịch câu SQL sang đại số quan hệ, chọn kế hoạch rẻ nhất, rồi thực hiện.` },
      { h: 'Các kiểu hệ thống', f: 'dbtier', r: [['c1', 23, 28]], m: r`- **Tập trung**: dữ liệu ở một nơi. Gồm máy cá nhân, máy chủ trung tâm, khách và chủ.
- **Phân tán**: dữ liệu ở nhiều nơi. **Đồng nhất** khi các nơi dùng cùng một DBMS, **không đồng nhất** khi khác nhau.

Ứng dụng nói chuyện với DBMS bằng SQL nhúng trong mã, hoặc qua chuẩn chung như **ODBC**, **JDBC**.` },
      { h: 'Ba bước làm một CSDL', r: [['c1', 29, 29]], m: r`1. **Khảo sát và phân tích** yêu cầu.
2. **Thiết kế và xây dựng**: vẽ ER, chuyển thành bảng, chuẩn hóa, viết SQL.
3. **Triển khai**: chạy thật, theo dõi và chỉnh sửa.

Cả môn học đi theo đúng thứ tự của bước 2.` },
    ] },

    er: { hook: 'Trước khi tạo bảng, hãy vẽ ra xem thế giới cần lưu có những gì và chúng dính với nhau thế nào.', p: [
      { h: 'Thực thể và thuộc tính', f: 'dbatt', r: [['c2', 6, 12]], m: r`- **Thực thể**: một đối tượng phân biệt được, như một sinh viên. **Tập thực thể**: nhiều đối tượng cùng loại, vẽ hình **chữ nhật**.
- **Thuộc tính**: đặc điểm của thực thể, vẽ hình **bầu dục**.
- **Khóa**: thuộc tính, hoặc nhóm thuộc tính, phân biệt được từng thực thể. Vẽ **gạch chân**.` },
      { h: 'Liên kết và lực lượng', f: 'dbcard', r: [['c2', 13, 18]], m: r`**Liên kết** nối các tập thực thể, vẽ hình **thoi**. **Bậc** là số tập tham gia: 2 là hai ngôi, 3 là ba ngôi.

Xác định 1 hay N bằng **hai câu hỏi**, mỗi câu bắt đầu bằng chữ "một":

1. **Một** People có tối đa mấy Car? Nhiều, nên ghi N cạnh Car.
2. **Một** Car thuộc tối đa mấy People? Một, nên ghi 1 cạnh People.

Liên kết có thể nối một tập với chính nó (**đệ quy**). Khi đó phải ghi vai trò ở mỗi đầu, ví dụ chuyến bay đến và chuyến bay đi.` },
      { h: 'Tham gia toàn bộ hay một phần', f: 'dbpart', r: [['c2', 23, 23], ['c2', 27, 27]], m: r`- **Toàn bộ**: phần tử nào cũng phải tham gia. Vẽ **nét đôi**.
- **Một phần**: có thể không tham gia. Vẽ **nét đơn**.

Ký hiệu **(min, max)** ghi cả hai thông tin: min = 0 là một phần, min = 1 là toàn bộ.

Trong hình: không phải nhân viên nào cũng làm trưởng phòng nên là (0, 1), nhưng phòng nào cũng có đúng một trưởng phòng nên là (1, 1).

**Cẩn thận:** (min, max) đặt cạnh thực thể mà nó đếm, ngược với cách ghi 1 : N. Phòng có (1, N) nhân viên thì chữ (1, N) đứng cạnh **Department**.` },
      { h: 'Thuộc tính đặt ở liên kết', r: [['c2', 19, 20]], m: r`Có thông tin không thuộc riêng bên nào. Ví dụ điểm chỉ có khi một sinh viên học một môn, nên nằm ở liên kết giữa hai bên.

- Liên kết **N : N**: bắt buộc để ở liên kết.
- Liên kết **1 : N**: có thể chuyển sang phía N.
- Liên kết **1 : 1**: có thể chuyển sang một trong hai phía.` },
      { h: 'Thực thể yếu', f: 'dbweak', r: [['c2', 24, 24]], m: r`**Thực thể yếu** không tự phân biệt được, phải nhờ khóa của thực thể chủ. Vẽ **chữ nhật viền đôi**, nối với chủ qua **hình thoi viền đôi**.

Nó luôn tham gia **toàn bộ**. Thuộc tính phân biệt trong phạm vi một chủ gọi là **khóa riêng** (khóa bộ phận), vẽ gạch chân nét đứt.` },
      { h: 'Nên là thực thể hay thuộc tính', r: [['c2', 25, 26]], m: r`Lấy địa chỉ làm ví dụ:

- Để làm **thuộc tính** khi mỗi người chỉ có một địa chỉ và ta chỉ cần đọc nó ra.
- Tách thành **thực thể** khi một người có nhiều địa chỉ, hoặc cần tìm theo thành phố, hoặc nhiều người chung địa chỉ.

**Làm bài vẽ ER từ đoạn văn:**

1. Danh từ quan trọng thành thực thể, chi tiết của nó thành thuộc tính.
2. Động từ nối hai danh từ thành liên kết.
3. Gạch chân khóa cho từng thực thể.
4. Hỏi hai câu "một" để ghi 1 hay N.
5. Chữ "phải", "luôn", "ít nhất một" là dấu hiệu tham gia toàn bộ.` },
    ] },

    eer: { hook: 'Ba công cụ thêm cho những tình huống mà hình chữ nhật và hình thoi thường không tả nổi.', p: [
      { h: 'Quan hệ is-a: cha và con', f: 'dbisa', r: [['c2', 31, 34]], m: r`Nhóm con (subclass) **thừa hưởng** mọi thuộc tính và liên kết của nhóm cha (superclass), rồi có thêm thuộc tính riêng.

- **Chuyên biệt hóa**: đi từ cha xuống con. **Tổng quát hóa**: gom các con thành cha.

Có hai câu hỏi độc lập với nhau:

| Câu hỏi | Trả lời |
|---|---|
| Một phần tử thuộc được nhiều nhóm con không? | được: **o** (chồng nhau), không: **d** (tách rời) |
| Phần tử nào cũng phải thuộc nhóm con? | phải: **toàn bộ** (nét đôi), không: **một phần** (nét đơn) |

Vì độc lập nên có tất cả 4 kiểu kết hợp.` },
      { h: 'Đa kế thừa', r: [['c2', 35, 35]], m: r`Một nhóm con có thể có **nhiều cha**. Trong slide, Student Assistant vừa là Staff vừa là Student, nên thừa hưởng thuộc tính của cả hai.` },
      { h: 'Liên kết bậc ba', f: 'dbtern', r: [['c2', 29, 30]], m: r`Cố định **hai** thực thể rồi hỏi thực thể thứ ba có mấy.

Với một dự án và một linh kiện, chỉ có **một** nhà cung cấp, nên ghi 1 cạnh SUPPLIER.

**Không thay được bằng ba liên kết hai ngôi.** Biết S cung cấp cho dự án J, S bán được linh kiện P, và J dùng P, vẫn chưa kết luận được S cung cấp P cho J.` },
      { h: 'Kết tập', f: 'dbagg', r: [['c2', 36, 37]], m: r`ER không cho nối một liên kết với một liên kết khác. **Kết tập** gói cả liên kết cùng các thực thể của nó thành một khối, rồi coi khối đó như một thực thể.

Trong slide, nhân viên tư vấn cho một **khoản vay cụ thể của một khách hàng**, tức là cho cả cặp, nên phải gói customer, borrower và loan lại trước khi nối với employee.` },
    ] },

    rel: { hook: 'Mọi thứ đều là bảng. Khóa giúp tìm đúng một dòng và nối các bảng với nhau.', p: [
      { h: 'Bảng, dòng, cột', r: [['c3', 3, 8]], m: r`| Tên trong lý thuyết | Hiểu đơn giản |
|---|---|
| Quan hệ (relation) | bảng |
| Bộ (tuple) | dòng |
| Thuộc tính (attribute) | cột |
| Miền (domain) | các giá trị cột được phép nhận |
| Bậc (degree) | số **cột** |
| Lực lượng (cardinality) | số **dòng** |

Lược đồ viết là BOOK(__id__, title, author, pub-year), khóa chính gạch chân.

Ba luật: mỗi ô chỉ chứa một giá trị, không có hai dòng giống hệt nhau, và thứ tự dòng, cột không quan trọng. **NULL** nghĩa là chưa biết hoặc không có, khác với 0 và khác với chuỗi rỗng.` },
      { h: 'Các loại khóa', r: [['c3', 9, 11]], m: r`- **Siêu khóa**: tập cột phân biệt được mọi dòng, có thể thừa cột.
- **Khóa dự tuyển**: siêu khóa **tối thiểu**, bỏ bớt cột nào cũng không còn phân biệt được.
- **Khóa chính**: một khóa dự tuyển được chọn.

**Ví dụ slide.** EMPLOYEE(Department, Eid, Name, Birthday, Salary, CellPhone):

- {Eid} là siêu khóa, cũng là khóa dự tuyển.
- {Name, Salary, Eid} là siêu khóa nhưng **không** phải khóa dự tuyển, vì bỏ Name và Salary vẫn được.

Khóa dự tuyển nào cũng là siêu khóa, chiều ngược lại thì không.` },
      { h: 'Khóa ngoại và hai ràng buộc', f: 'dbkey', r: [['c3', 12, 15]], m: r`**Khóa ngoại**: cột ở bảng này trỏ tới khóa chính của bảng kia.

- **Ràng buộc thực thể**: khóa chính không được NULL.
- **Ràng buộc tham chiếu**: giá trị khóa ngoại phải có thật ở bảng kia, hoặc là NULL.

Thao tác nào phải kiểm tra gì:

| Thao tác | Phải kiểm tra |
|---|---|
| Thêm | kiểu dữ liệu, khóa trùng, khóa ngoại có thật |
| Sửa | như thêm, và cả các dòng đang trỏ tới |
| Xóa | có dòng nào đang trỏ tới không |` },
    ] },

    map: { hook: 'Có bản vẽ ER rồi thì việc tạo bảng gần như theo công thức. Nhớ bảy luật là làm được mọi bài.', p: [
      { h: 'Xem bảy luật bằng hình', f: 'dbmap', r: [['c3', 16, 27]], m: r`Kéo thanh để xem từng luật. Khi làm bài, đi theo thứ tự này:

1. Thực thể mạnh thành bảng, khóa giữ nguyên.
2. Thực thể yếu.
3. Thuộc tính đa trị.
4. Liên kết 1 : 1, 1 : N, N : N, rồi bậc ba.
5. Quan hệ is-a.` },
      { h: 'Thực thể và thuộc tính', r: [['c3', 17, 20]], m: r`- **Thực thể mạnh**: một bảng.
- **Thuộc tính phức**: tách thành các cột nhỏ. Address thành Number, Street, City.
- **Thuộc tính suy diễn**: bỏ, vì tính lại được.
- **Thuộc tính đa trị**: bảng riêng EMP_DEGREES(__Eid__, __Degree__), khóa gồm cả hai cột.
- **Thực thể yếu**: EMP-DEPENDENT(__EID__, __DName__, Relationship), mượn khóa của chủ.` },
      { h: 'Liên kết hai ngôi', r: [['c3', 21, 23]], m: r`| Liên kết | Cách làm |
|---|---|
| 1 : 1, hai bên toàn bộ | gộp chung một bảng |
| 1 : 1, một bên toàn bộ | khóa ngoại đặt ở **bên toàn bộ** |
| 1 : 1, hai bên một phần | khóa ngoại ở một bên (có thể NULL), hoặc bảng riêng |
| 1 : N | khóa ngoại đặt ở **bên N** |
| N : N | **bảng mới**, khóa chính là cặp khóa hai bên |

Thuộc tính của liên kết đi theo khóa ngoại, hoặc nằm trong bảng mới.` },
      { h: 'Liên kết bậc ba và is-a', r: [['c3', 24, 27]], m: r`Bậc ba luôn cần **bảng mới** chứa khóa của cả ba. Khóa của bảng tùy lực lượng:

| Kiểu | Khóa của bảng mới |
|---|---|
| N:N:N | cả ba khóa |
| 1:N:N | hai khóa của hai phía **N** |
| 1:1:N | khóa phía N ghép với **một trong hai** khóa phía 1 (hai khóa dự tuyển) |
| 1:1:1 | hai khóa bất kỳ (ba khóa dự tuyển) |

Với **is-a**: mỗi nhóm con một bảng, chỉ chứa thuộc tính riêng và khóa chép từ cha. Khóa đó vừa là khóa chính, vừa là khóa ngoại.` },
      { h: 'Làm thử một bài', r: [['c3', 22, 23]], m: r`**Ví dụ tự soạn.** Khoa (mã, tên) có nhiều sinh viên, sinh viên nào cũng thuộc đúng một khoa. Sinh viên (mã, tên, các số điện thoại) đăng ký nhiều môn, mỗi lần đăng ký có điểm. Môn có mã và tên.

- KHOA(__MaK__, TenK)
- SINHVIEN(__MaSV__, TenSV, MaK), trong đó MaK là khóa ngoại vì khoa và sinh viên là 1 : N
- SV_DIENTHOAI(__MaSV__, __SoDT__), vì số điện thoại đa trị
- MON(__MaM__, TenM)
- DANGKY(__MaSV__, __MaM__, Diem), vì sinh viên và môn là N : N

Tự kiểm tra: mỗi liên kết trong ER phải tìm lại được bằng một khóa ngoại hoặc một bảng.` },
    ] },

    ra: { hook: 'Đại số quan hệ là các phép tính trên bảng: đưa bảng vào, nhận bảng ra. Hiểu nó thì SQL dễ hơn nhiều.', p: [
      { h: 'Các phép toán cơ bản', f: 'dbra', r: [['c4', 5, 16]], m: r`- **σ chọn** lọc **dòng**, **Π chiếu** lấy **cột**.
- **∪, ∩, −** cần hai bảng **khả hợp**: cùng số cột và kiểu dữ liệu tương ứng giống nhau.
- **× tích Đề-các** ghép mọi dòng với mọi dòng: m dòng và n dòng cho m·n dòng.
- **Nối** = tích Đề-các rồi chọn: r ⋈ s = σ_{điều kiện}(r × s). Điều kiện toàn dấu bằng thì gọi là equijoin.
- **Nối tự nhiên** (dấu ´*´) nối theo các cột **trùng tên** và chỉ giữ một bản.` },
      { h: 'Cách viết một truy vấn', r: [['c4', 11, 16], ['c4', 21, 21]], m: r`Đọc đề và trả lời ba câu, theo thứ tự:

1. Cần những **bảng** nào? Nối chúng lại.
2. **Điều kiện** gì? Đặt σ.
3. Cần in **cột** nào? Đặt Π ngoài cùng.

**Ví dụ tự soạn.** Với SINHVIEN(MaSV, Ten, MaK) và KHOA(MaK, TenK), tìm tên sinh viên khoa "Điện tử":

Π_{Ten}(σ_{TenK = "Điện tử"}(SINHVIEN * KHOA))

Viết tương đương nhưng chạy nhanh hơn, vì lọc trước rồi mới nối:

Π_{Ten}(SINHVIEN * σ_{TenK = "Điện tử"}(KHOA))` },
      { h: 'Gặp chữ "không" thì dùng phép trừ', r: [['c4', 7, 7]], m: r`**Ví dụ tự soạn.** Tìm mã sinh viên **chưa** đăng ký môn nào:

Π_{MaSV}(SINHVIEN) − Π_{MaSV}(DANGKY)

Tức là lấy tất cả rồi trừ những người đã đăng ký.

**Hay sai.** Tìm người không học môn "CSDL" mà viết σ_{MaM ≠ "CSDL"}(DANGKY). Người học cả CSDL và DSA vẫn lọt vào nhờ dòng DSA. Phải lấy tất cả rồi trừ những người **có** học CSDL.` },
      { h: 'Gặp chữ "tất cả" thì dùng phép chia', f: 'dbdiv', r: [['c4', 17, 17], ['c4', 19, 19]], m: r`r(A, B) ÷ s(B) cho các giá trị A được ghép với **mọi** dòng của s.

$$r\div s=\Pi_{R-S}(r)-\Pi_{R-S}\big((\Pi_{R-S}(r)\times s)-r\big)$$

Đọc từ trong ra: ghép đủ, trừ đi cái có thật để còn cái thiếu, rồi loại những ai bị thiếu.

Trước khi chia phải **chiếu** r còn đúng hai nhóm cột cần dùng. Thừa cột thì kết quả sai.` },
      { h: 'Đổi tên, gán và cập nhật', r: [['c4', 18, 20]], m: r`- **ρ đổi tên**: cần khi nối một bảng với chính nó.
- **← gán**: đặt tên cho kết quả trung gian, bài dài dễ đọc hơn.
- Cập nhật dữ liệu: thêm là r ← r ∪ E, xóa là r ← r − E.` },
      { h: 'Hàm gộp trong đại số quan hệ', r: [['c5', 75, 76]], m: r`Ký hiệu $\mathcal F$, bên trái là cột gom nhóm, bên phải là hàm:

MaK 𝓕 COUNT(MaSV) (SINHVIEN)

Nghĩa là gom theo khoa rồi đếm sinh viên. Bỏ trống bên trái thì tính trên cả bảng.` },
      { h: 'Phép tính quan hệ', x: 1, r: [['c4', 22, 29]], m: r`Đại số quan hệ là **thủ tục**: nói rõ làm từng bước. **Phép tính quan hệ** là **phi thủ tục**: chỉ mô tả kết quả muốn có.

- Theo **bộ**: { t | P(t) }, biến t là một dòng.
- Theo **miền**: { ⟨x₁, …, xₙ⟩ | P }, biến là từng giá trị.

SQL gần với kiểu theo bộ, QBE gần với kiểu theo miền.` },
    ] },

    ddl: { hook: 'Phần SQL dùng để dựng nhà: tạo bảng, đặt luật cho bảng, rồi đưa dữ liệu vào.', p: [
      { h: 'Năm nhóm lệnh SQL', r: [['c5', 5, 6]], m: r`| Nhóm | Việc | Lệnh |
|---|---|---|
| DDL | định nghĩa cấu trúc | CREATE, ALTER, DROP, TRUNCATE |
| DML | sửa dữ liệu | INSERT, UPDATE, DELETE |
| DQL | truy vấn | SELECT |
| DCL | phân quyền | GRANT, REVOKE |
| TCL | giao dịch | COMMIT, ROLLBACK |

Cách nhớ: DDL động vào **cái khung**, DML động vào **ruột**.` },
      { h: 'Tạo bảng và đặt ràng buộc', r: [['c5', 16, 29]], m: r`~~~
CREATE TABLE Employee (
  eid    INT AUTO_INCREMENT PRIMARY KEY,
  name   VARCHAR(50) NOT NULL,
  email  VARCHAR(50) UNIQUE,
  salary DECIMAL(10,2) DEFAULT 0 CHECK (salary >= 0),
  did    INT,
  CONSTRAINT fk_dept FOREIGN KEY (did) REFERENCES Department(did)
);
~~~

- **PRIMARY KEY** = không trùng + không NULL, mỗi bảng chỉ một.
- **UNIQUE** = không trùng, một bảng có thể có nhiều.
- Khóa gồm nhiều cột phải viết riêng một dòng: ´PRIMARY KEY (sid, cid)´.
- Đặt tên bằng CONSTRAINT để sau này xóa được.

Bảng được tham chiếu phải tạo **trước**. (Ví dụ tự soạn.)` },
      { h: 'Bảng đổi thế nào sau từng lệnh', f: 'dbddl', r: [['c5', 21, 23], ['c5', 31, 35]], m: r`~~~
ALTER TABLE Employee ADD COLUMN phone VARCHAR(15);
ALTER TABLE Employee MODIFY COLUMN phone VARCHAR(20);
ALTER TABLE Employee DROP COLUMN phone;

INSERT INTO Employee (name, did) VALUES ('An', 1);
UPDATE Employee SET salary = salary * 1.1 WHERE did = 1;
DELETE FROM Employee WHERE eid = 5;
~~~

UPDATE và DELETE **quên WHERE** là tác động lên cả bảng.` },
      { h: 'DELETE, TRUNCATE, DROP', r: [['c5', 23, 23], ['c5', 35, 35]], m: r`| | Xóa gì | Có WHERE | Cấu trúc bảng |
|---|---|---|---|
| DELETE | các dòng được chọn | có | còn |
| TRUNCATE | mọi dòng | không | còn |
| DROP | cả bảng | không | mất |` },
      { h: 'Phân quyền', r: [['c5', 37, 37]], m: r`~~~
GRANT SELECT, INSERT ON Employee TO 'an'@'localhost';
REVOKE INSERT ON Employee FROM 'an'@'localhost';
~~~

Nhớ cặp từ: GRANT … **TO**, REVOKE … **FROM**.` },
    ] },

    sel: { hook: 'Một câu SELECT viết theo thứ tự này nhưng máy chạy theo thứ tự khác. Hiểu điều đó thì hết sai GROUP BY.', p: [
      { h: 'Thứ tự máy thực hiện', f: 'dbsel', r: [['c5', 38, 39]], m: r`FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY

Từ thứ tự này suy ra được ba luật:

- WHERE chạy **trước** khi gom nhóm nên không dùng được hàm gộp.
- HAVING chạy **sau** khi gom nhóm nên dùng được hàm gộp.
- ORDER BY chạy sau SELECT nên dùng được tên mới đặt bằng AS.` },
      { h: 'Lọc dòng với WHERE', r: [['c5', 40, 48]], m: r`~~~
SELECT DISTINCT name AS ten
FROM Student
WHERE mark BETWEEN 5 AND 8        -- lấy cả 5 và 8
  AND class IN ('A', 'B')
  AND name LIKE 'N%'
  AND email IS NOT NULL;
~~~

- LIKE: ´%´ là chuỗi bất kỳ, kể cả rỗng. ´_´ là đúng một ký tự.
- So với NULL phải dùng **IS NULL**. Viết ´= NULL´ không bao giờ đúng.
- AND được tính trước OR, nên đặt ngoặc khi trộn hai phép này.` },
      { h: 'Hàm gộp', r: [['c5', 51, 52]], m: r`COUNT, SUM, AVG, MIN, MAX gộp nhiều dòng thành một số.

- ´COUNT(*)´ đếm mọi dòng, ´COUNT(cột)´ bỏ qua dòng NULL ở cột đó.
- AVG cũng bỏ qua NULL. Ba điểm 8, 6, NULL có trung bình là 7, không phải 4,67.
- Viết ´WHERE mark > AVG(mark)´ là **báo lỗi**. Phải dùng truy vấn con:

~~~
SELECT name FROM Student
WHERE mark > (SELECT AVG(mark) FROM Student);
~~~` },
      { h: 'GROUP BY và HAVING', r: [['c5', 53, 55]], m: r`**Luật quan trọng:** cột nào đứng trong SELECT mà không nằm trong hàm gộp thì phải có trong GROUP BY.

~~~
SELECT dept, COUNT(name) FROM EMPLOYEE GROUP BY dept;   -- đúng
SELECT name FROM EMPLOYEE GROUP BY dept;                -- lỗi
~~~

**WHERE hay HAVING?** Điều kiện nói về từng dòng thì WHERE. Điều kiện nói về cả nhóm, có hàm gộp, thì HAVING.

**Ví dụ slide.** Các nước có hơn 5 khách hàng, xếp từ nhiều tới ít:

~~~
SELECT COUNT(CustomerID), Country
FROM Customers
GROUP BY Country
HAVING COUNT(CustomerID) > 5
ORDER BY COUNT(CustomerID) DESC;
~~~` },
      { h: 'Dịch đề bài sang câu lệnh', r: [['c5', 50, 55]], m: r`| Trong đề có | Nghĩ tới |
|---|---|
| "mỗi", "từng", "theo" | GROUP BY |
| "có ít nhất 3…", "trung bình trên…" | HAVING |
| "cao nhất" | MAX trong truy vấn con |
| "khác nhau", "không trùng" | DISTINCT |
| "xếp giảm dần" | ORDER BY … DESC |` },
    ] },

    join: { hook: 'Dữ liệu nằm rải ở nhiều bảng. Bài này là cách ghép chúng lại để trả lời câu hỏi.', p: [
      { h: 'Bốn kiểu nối', f: 'dbjoin', r: [['c5', 62, 67]], m: r`~~~
SELECT e.LastName, d.DepartmentName
FROM Employee e
LEFT JOIN Department d ON e.DepartmentID = d.DepartmentID;
~~~

Hỏi một câu: **dòng không khớp có cần giữ không?** Không cần thì INNER. Cần giữ bên trái thì LEFT, bên phải thì RIGHT.

Hai cột trùng tên thì viết gọn được: ´USING (DepartmentID)´, hoặc ´NATURAL JOIN´. Quên điều kiện nối thì thành tích Đề-các, số dòng tăng vọt.` },
      { h: 'Tìm dòng không khớp', r: [['c5', 66, 67]], m: r`**Ví dụ tự soạn.** Phòng ban chưa có nhân viên nào:

~~~
SELECT d.DepartmentName
FROM Department d
LEFT JOIN Employee e ON e.DepartmentID = d.DepartmentID
WHERE e.EmployeeID IS NULL;
~~~

LEFT JOIN giữ lại mọi phòng, phòng trống có NULL ở phần nhân viên, WHERE lọc lấy đúng những dòng đó.` },
      { h: 'Tự nối', f: 'dbself', r: [['c5', 68, 68]], m: r`Muốn so các dòng **trong cùng một bảng** thì đặt hai bí danh và coi như hai bảng.

Điều kiện ´F.EmployeeID < S.EmployeeID´ có hai tác dụng: bỏ cặp một người với chính mình, và bỏ cặp lặp (A, B) với (B, A).` },
      { h: 'Truy vấn con', r: [['c5', 59, 60]], m: r`- **IN / NOT IN**: có nằm trong danh sách không.
- **> ALL (…)**: lớn hơn **mọi** giá trị, tức lớn hơn số lớn nhất.
- **> SOME (…)** hoặc **> ANY (…)**: lớn hơn **ít nhất một** giá trị, tức lớn hơn số nhỏ nhất.

**Ví dụ slide.** Sinh viên lớp A có điểm cao hơn mọi sinh viên lớp B:

~~~
SELECT * FROM Student
WHERE class = 'A' AND mark > ALL (
  SELECT mark FROM Student WHERE class = 'B');
~~~

**Bẫy:** danh sách trong NOT IN có một giá trị NULL thì câu lệnh không trả về dòng nào. Dùng NOT EXISTS an toàn hơn.` },
      { h: 'EXISTS và truy vấn con tương quan', f: 'dbex', r: [['c5', 61, 61]], m: r`EXISTS chỉ hỏi **có dòng nào không**, không quan tâm giá trị bên trong.

~~~
SELECT * FROM Customer
WHERE NOT EXISTS (
  SELECT id FROM Invoice WHERE customer = Customer.id);
~~~

Câu bên trong nhắc tới ´Customer.id´ của câu bên ngoài nên gọi là **tương quan**: nó được chạy lại cho từng khách.` },
      { h: 'Ghép kết quả: UNION, INTERSECT, EXCEPT', r: [['c5', 57, 58]], m: r`- **UNION** gộp hai kết quả và bỏ dòng trùng. **UNION ALL** giữ cả dòng trùng.
- **INTERSECT** là giao, **EXCEPT** là hiệu.

Hai câu SELECT phải có cùng số cột và kiểu tương ứng. Nhớ: JOIN ghép **ngang** thêm cột, UNION ghép **dọc** thêm dòng.` },
      { h: 'View: bảng ảo', r: [['c5', 69, 72]], m: r`~~~
CREATE VIEW v AS SELECT qty, price, qty * price AS value FROM t;
SELECT * FROM v;
~~~

View chỉ lưu **câu lệnh**, không lưu dữ liệu. Dữ liệu ở bảng gốc đổi thì view đổi theo. Dùng để viết gọn câu lệnh dài và giấu bớt cột nhạy cảm.` },
    ] },

    fd: { hook: 'Biết mã sinh viên là biết tên. Ý đơn giản đó là nền của toàn bộ phần chuẩn hóa.', p: [
      { h: 'Thiết kế xấu trông thế nào', f: 'dbanom', r: [['c6a', 4, 8]], m: r`Nhét thông tin của hai thứ vào một bảng thì sinh ra dư thừa và ba kiểu dị thường: khi thêm, khi sửa, khi xóa. Phụ thuộc hàm là công cụ để chỉ ra chỗ sai.` },
      { h: 'Phụ thuộc hàm là gì', r: [['c6a', 9, 13]], m: r`**X → Y** nghĩa là: hai dòng giống nhau ở X thì **phải** giống nhau ở Y. Biết X là biết Y.

- **Tầm thường**: Y nằm trong X, ví dụ AB → A.
- **Đầy đủ**: bỏ bớt cột nào của X cũng không còn đúng.
- **Một phần**: chỉ một phần của X đã đủ xác định Y.
- **Bắc cầu**: X → Y và Y → Z nên X → Z.

Nhìn vào dữ liệu mẫu chỉ có thể **bác bỏ** X → Y, khi thấy hai dòng cùng X mà khác Y. Không chứng minh được nó đúng, vì đó là luật của thực tế.` },
      { h: 'Luật Armstrong', r: [['c6a', 14, 16]], m: r`| Luật | Nội dung |
|---|---|
| F1 phản xạ | Y ⊆ X thì X → Y |
| F2 tăng trưởng | X → Y thì XZ → YZ |
| F3 bắc cầu | X → Y, Y → Z thì X → Z |
| F4 hợp | X → Y, X → Z thì X → YZ |
| F5 tách | X → YZ thì X → Y và X → Z |
| F6 giả bắc cầu | X → Y, WY → Z thì WX → Z |

**Ví dụ slide.** F = {AB → E, AG → J, BE → I, E → G, GI → H}. Chứng minh AB → GH:

1. AB → E (cho sẵn), E → G nên AB → G (bắc cầu).
2. AB → E nên AB → BE (tăng trưởng thêm B), mà BE → I nên AB → I.
3. AB → GI (hợp), GI → H nên AB → H.
4. Hợp lại: **AB → GH**.

Không được tách **vế trái**: AB → C không suy ra A → C.` },
      { h: 'Bao đóng của tập thuộc tính', f: 'dbclo', r: [['c6a', 19, 22]], m: r`**X⁺** là tất cả những gì suy ra được từ X. Cách tính: bắt đầu bằng X, thấy phụ thuộc nào có vế trái nằm trọn trong tập thì thêm vế phải, lặp tới khi không thêm được nữa.

Hai công dụng:

- Kiểm tra X → Y: xem Y có nằm trong X⁺ không.
- Kiểm tra khóa: X⁺ chứa đủ mọi thuộc tính thì X là siêu khóa.` },
      { h: 'Tìm mọi khóa dự tuyển', r: [['c6a', 23, 26]], m: r`Xếp các thuộc tính vào ba nhóm:

- **Không bao giờ ở vế phải**: chắc chắn nằm trong mọi khóa.
- **Chỉ ở vế phải**: không nằm trong khóa nào.
- **Ở cả hai vế**: phải thử.

Lấy nhóm đầu, tính bao đóng. Đủ thì đó là khóa duy nhất. Chưa đủ thì thêm dần từng thuộc tính của nhóm thứ ba.

**Ví dụ slide.** R(ABCDEF), F = {BC → AD, D → E, CF → B}.

1. C và F không ở vế phải nào, nên có mặt trong mọi khóa.
2. CF⁺: thêm B (CF → B), thêm A, D (BC → AD), thêm E (D → E). Đủ ABCDEF.
3. Vậy khóa duy nhất là **CF**.

**Ví dụ tự soạn.** R(ABC), F = {AB → C, C → B}. A không ở vế phải nào, A⁺ = A chưa đủ. Thử AB⁺ = ABC, đủ. Thử AC⁺ = ABC, đủ. Có **hai** khóa: AB và AC.` },
    ] },

    nf: { hook: 'Các dạng chuẩn là một cái thang. Mỗi bậc bỏ đi một kiểu phụ thuộc gây dư thừa.', p: [
      { h: 'Đi từng bậc', f: 'dbnf', r: [['c6a', 27, 43]], m: r`- **1NF**: mỗi ô một giá trị.
- **2NF**: hết phụ thuộc **một phần** vào khóa.
- **3NF**: hết phụ thuộc **bắc cầu** qua thuộc tính không khóa.
- **BCNF**: vế trái nào cũng là siêu khóa.

Đạt bậc trên thì chắc chắn đạt mọi bậc dưới: BCNF ⊂ 3NF ⊂ 2NF ⊂ 1NF.

**Thuộc tính khóa** (prime): có mặt trong ít nhất một khóa dự tuyển. Phải tìm **hết** các khóa trước khi xét.` },
      { h: 'Cách xác định dạng chuẩn', r: [['c6a', 32, 44]], m: r`Tìm mọi khóa dự tuyển, rồi xét từng phụ thuộc không tầm thường **X → A**:

1. X là siêu khóa? Đạt, xét phụ thuộc tiếp theo.
2. Không, nhưng A là thuộc tính khóa? Chỉ hỏng BCNF, vẫn giữ 3NF.
3. Không, A không là thuộc tính khóa, và X **không** phải một phần của khóa? Hỏng 3NF, vẫn giữ 2NF.
4. X là một phần **thực sự** của khóa, A không là thuộc tính khóa? Hỏng cả 2NF, chỉ còn 1NF.

Dạng chuẩn của bảng là mức **thấp nhất** trong các phụ thuộc đã xét.

Mẹo: khóa chỉ có **một** thuộc tính thì chắc chắn đạt 2NF.` },
      { h: 'Làm thử', r: [['c6a', 38, 40]], m: r`**Ví dụ slide.** R(Ssn, Ename, Bdate, Address, Dnumber, Dname, Dmgr_ssn), khóa Ssn, và Dnumber → Dname, Dmgr_ssn.

Khóa một thuộc tính nên đạt 2NF. Dnumber không phải siêu khóa, Dname không là thuộc tính khóa, nên **không đạt 3NF**.

**Ví dụ slide.** R(J, K, L), F = {JK → L, L → K}. Khóa là JK và JL, nên cả ba đều là thuộc tính khóa. L không phải siêu khóa nhưng K là thuộc tính khóa: **đạt 3NF, không đạt BCNF**.

**Ví dụ tự soạn.** R(A, B, C, D), F = {AB → C, B → D}. Khóa là AB. B là một phần của khóa, D không là thuộc tính khóa, nên **chỉ đạt 1NF**.` },
      { h: 'Tách bảng LOTS qua từng bậc', r: [['c6a', 39, 39]], m: r`**Ví dụ slide.** Khóa là {Property_id} và {County_name, Lot}, thêm hai phụ thuộc County_name → Tax_rate và Area → Price.

1. County_name là một phần của khóa thứ hai, nên hỏng 2NF. Tách bảng (County_name, Tax_rate), khóa là County_name.
2. Area không phải siêu khóa, Price không là thuộc tính khóa, nên hỏng 3NF. Tách bảng (Area, Price), khóa là Area.
3. Còn lại (Property_id, County_name, Lot, Area), khóa vẫn như cũ. Đạt 3NF.

Luôn để lại vế trái ở bảng cũ để còn nối lại được.` },
      { h: 'Một chỗ slide ghi chưa đúng', x: 1, r: [['c6a', 42, 42]], m: r`Trang 42 có ví dụ R(ABCD), F = {A → BCD, BC → AD} và ghi là không đạt 3NF nhưng đạt BCNF. Hai ý này mâu thuẫn, vì đạt BCNF thì luôn đạt 3NF.

Tính lại: A⁺ = ABCD và BC⁺ = ABCD, nên hai vế trái đều là siêu khóa. Bảng này **đạt cả 3NF và BCNF**.` },
    ] },

    dec: { hook: 'Tách bảng thì dễ, tách sao cho ghép lại được đúng như cũ mới là chuyện phải kiểm tra.', p: [
      { h: 'Tách sai thì mất gì', f: 'dbkim', r: [['c6b', 2, 4]], m: r`Phân rã **không mất mát**: nối các bảng con lại được đúng bảng gốc. "Mất mát" ở đây không phải mất dòng, mà là **thừa dòng giả** nên mất thông tin.

Với hai bảng con $U_1$ và $U_2$, không mất mát khi **phần chung xác định được một trong hai phần riêng**:

$(U_1\cap U_2)\to(U_1\setminus U_2)$ hoặc $(U_1\cap U_2)\to(U_2\setminus U_1)$

Nói gọn: cột chung phải là khóa của ít nhất một bảng con.` },
      { h: 'Ba bảng con trở lên: kiểm tra bằng bảng', f: 'dbchase', r: [['c6b', 5, 9]], m: r`1. Mỗi bảng con một hàng, mỗi thuộc tính một cột. Có thì ghi $a_j$, không có thì ghi $b_{ij}$.
2. Với từng X → Y: các hàng giống nhau ở X thì sửa cho giống nhau ở Y. Có hàng nào là $a$ thì sửa thành $a$, nếu không thì chọn chung một $b$.
3. Lặp lại tới khi không đổi được nữa.
4. Có một hàng **toàn a** thì không mất mát.` },
      { h: 'Bảo toàn phụ thuộc', r: [['c6b', 10, 16]], m: r`Mỗi phụ thuộc hàm nên kiểm tra được ngay trong **một** bảng con, khỏi phải nối bảng.

**Ví dụ slide.** R(C, S, Z), F = {CS → Z, Z → C}, tách thành (S, Z) và (C, Z):

- Phần chung là Z, và Z → C, nên không mất mát.
- CS → Z cần cả ba cột nên không nằm trong bảng nào, và cũng không suy ra được từ Z → C. **Không bảo toàn**.

| | Không mất mát | Bảo toàn phụ thuộc |
|---|---|---|
| Tách tới 3NF | luôn làm được | luôn làm được |
| Tách tới BCNF | luôn làm được | **chưa chắc** |` },
      { h: 'Thuật toán tách về 3NF', r: [['c6b', 17, 20]], m: r`1. Rút gọn F thành **phủ tối thiểu**: vế phải một thuộc tính, vế trái không thừa, không có phụ thuộc thừa.
2. Mỗi phụ thuộc X → A thành một bảng XA. Cùng vế trái thì gộp.
3. Chưa bảng nào chứa khóa của R thì **thêm một bảng chứa khóa**.
4. Bỏ bảng nằm trọn trong bảng khác.

**Ví dụ slide.** R(ABCDEFG), F = {A → B, ACD → E, EF → G}.

- Ba bảng: AB, ACDE, EFG.
- Khóa của R: A, C, D, F không ở vế phải nào, và ACDF⁺ đủ mọi thuộc tính, nên khóa là ACDF.
- Chưa bảng nào chứa ACDF, nên thêm **ACDF**. Kết quả 4 bảng.

Hay quên nhất là bước 3.` },
      { h: 'Thuật toán tách về BCNF', r: [['c6b', 21, 21]], m: r`Tìm một phụ thuộc X → Y vi phạm, tức X không phải siêu khóa. Tách R thành:

- **XY**
- **R − Y**, vẫn giữ X để nối lại.

Lặp lại với từng bảng con. Cách này luôn không mất mát vì phần chung X xác định Y.

**Ví dụ tự soạn.** R(A, B, C), F = {A → B, B → C}, khóa A. B → C vi phạm, tách thành (__B__, C) và (__A__, B). Cả hai đạt BCNF.` },
      { h: 'Phụ thuộc đa trị và 4NF', r: [['c6b', 22, 24]], m: r`**X →→ Y**: với mỗi X có một tập giá trị Y, và tập này **độc lập** với các cột còn lại.

Trong slide, EMP(Ename, Pname, Dname) có Ename →→ Pname và Ename →→ Dname: dự án và người phụ thuộc của một nhân viên không liên quan gì nhau. Người có 2 dự án và 3 người phụ thuộc phải ghi đủ 2 × 3 = 6 dòng.

**4NF**: mọi phụ thuộc đa trị không tầm thường đều có vế trái là siêu khóa. Cách sửa: tách thành (Ename, Pname) và (Ename, Dname), còn 2 + 3 = 5 dòng và hết lặp.` },
    ] },

    nosql: { hook: 'Khi dữ liệu quá lớn hoặc không có khuôn cố định, bảng không còn là lựa chọn duy nhất.', p: [
      { h: 'Vì sao có NoSQL', r: [['c7', 3, 7]], m: r`NoSQL là **Not Only SQL**, không phải "không có SQL".

| | CSDL quan hệ | NoSQL |
|---|---|---|
| Khuôn dữ liệu | cố định, khai báo trước | linh hoạt |
| Mở rộng | chủ yếu nâng cấp một máy | thêm nhiều máy |
| Nhất quán | chặt | thường nới lỏng để chạy nhanh |
| Ngôn ngữ | SQL chung | mỗi hệ một kiểu |

NoSQL hợp với dữ liệu rất lớn, thay đổi cấu trúc liên tục. Chuyển tiền ngân hàng thì vẫn nên dùng CSDL quan hệ.` },
      { h: 'Ba kiểu NoSQL', f: 'dbns', r: [['c7', 8, 20]], m: r`Chọn kiểu theo câu hỏi hay phải trả lời nhất:

- "Khóa này có giá trị gì?" → **key-value**: phiên đăng nhập, giỏ hàng.
- "Lấy cả hồ sơ của người này" → **document**: bài viết, danh mục sản phẩm.
- "Ai quen với bạn của tôi?" → **graph**: mạng xã hội, gợi ý.` },
      { h: 'Node.js nói chuyện với MySQL', f: 'dbnode', r: [['c8', 4, 13]], m: r`Cài gói bằng ´npm install mysql´, rồi:

~~~
const mysql = require('mysql');
const con = mysql.createConnection({
  host: 'localhost', user: '...', password: '...', database: 'mydb'
});
con.connect(err => {
  if (err) throw err;
  con.query('SELECT * FROM customers', (err, result, fields) => {
    if (err) throw err;
    console.log(result[0].name);     // result là mảng các dòng
  });
});
~~~

**Hay sai:** viết ´console.log´ ở dòng ngay sau ´con.query(…)´ thì chưa có kết quả, vì Node không đứng chờ. Phải xử lý **trong** callback.` },
      { h: 'Đưa giá trị vào câu SQL cho an toàn', r: [['c8', 14, 15]], m: r`Ghép chuỗi trực tiếp với chữ người dùng nhập rất nguy hiểm: họ có thể chèn thêm lệnh SQL (**SQL injection**). Dùng dấu giữ chỗ:

~~~
const sql = mysql.format('SELECT * FROM ?? WHERE ?? = ?',
                         ['customers', 'id', 5]);
~~~

- ´??´ dành cho **tên** bảng, tên cột.
- ´?´ dành cho **giá trị**.` },
    ] },
  });

  STUDY.formulas('AC2040E', {
    ov: [
      ['ov1', 'Hệ CSDL gồm gì', r`Người dùng + ứng dụng + **DBMS** + **CSDL** + phần cứng`, 'MySQL là DBMS, không phải CSDL', 'Câu hỏi định nghĩa.', 1],
      ['ov2', 'Nhược điểm quản lý bằng tệp', r`Dư thừa, không nhất quán, khó truy cập, cô lập, khó giữ ràng buộc, dễ mất, **ứng dụng phụ thuộc dữ liệu**`, 'Đây cũng là lý do cần DBMS', 'Đề hỏi vì sao dùng CSDL.', 1],
      ['ov3', 'Ba khối của DBMS', r`- **Query Processor**: dịch, tối ưu, chạy câu lệnh
- **Transaction Manager**: nhất quán, phục hồi
- **Storage Manager**: đọc ghi đĩa`, 'Nhớ: hiểu, giữ, cất', 'Đề hỏi thành phần nào làm việc gì.', 1],
      ['ov4', '2 tầng và 3 tầng', r`- 2 tầng: máy khách ↔ CSDL
- 3 tầng: máy khách ↔ **máy chủ ứng dụng** ↔ CSDL`, '3 tầng dễ mở rộng và an toàn hơn', 'So sánh kiến trúc.', 0],
    ],
    er: [
      ['er1', 'Ký hiệu ER', r`- Chữ nhật: thực thể. Thoi: liên kết. Bầu dục: thuộc tính
- **Gạch chân**: khóa. **Viền đôi**: đa trị, hoặc thực thể yếu
- **Nét đứt**: suy diễn. **Nét đôi**: tham gia toàn bộ`, 'Vẽ sai ký hiệu là mất điểm oan', 'Mọi bài vẽ ER.', 1],
      ['er2', 'Tìm lực lượng', r`Hỏi hai câu bắt đầu bằng **"một"**, ghi kết quả ở phía **bên kia**`, 'Một người có nhiều xe thì ghi N cạnh xe', 'Ghi 1 hay N.', 1],
      ['er3', 'Đọc (min, max)', r`- min = 0: một phần, min = 1: **toàn bộ**
- max = 1 hoặc N: số lần tham gia tối đa`, 'Đặt cạnh thực thể được đếm', 'Đề dùng ký hiệu có cặp số.', 1],
      ['er4', 'Thực thể yếu', r`Không có khóa riêng đầy đủ, **nhờ khóa của chủ**, luôn tham gia toàn bộ`, 'Chữ nhật viền đôi, thoi viền đôi', 'Đối tượng chỉ phân biệt được trong phạm vi một chủ.', 1],
    ],
    eer: [
      ['ee1', 'Hai ràng buộc của is-a', r`- **o** chồng nhau hay **d** tách rời
- **toàn bộ** hay **một phần**`, 'Hai câu hỏi độc lập, có 4 kiểu', 'Vẽ nhóm cha và nhóm con.', 1],
      ['ee2', 'Lực lượng bậc ba', r`Cố định **hai** thực thể, hỏi thực thể thứ ba có mấy`, 'Không thay được bằng ba liên kết hai ngôi', 'Liên kết giữa ba thực thể.', 1],
      ['ee3', 'Kết tập', r`Gói một **liên kết** và các thực thể của nó thành một khối để nối tiếp`, 'Vì ER không cho nối liên kết với liên kết', 'Có thông tin về cả một cặp.', 1],
    ],
    rel: [
      ['re1', 'Ba loại khóa', r`- **Siêu khóa**: phân biệt được mọi dòng
- **Dự tuyển**: siêu khóa **tối thiểu**
- **Khóa chính**: khóa dự tuyển được chọn`, 'Khóa dự tuyển nào cũng là siêu khóa', 'Phân biệt các loại khóa.', 1],
      ['re2', 'Hai ràng buộc toàn vẹn', r`- **Thực thể**: khóa chính không NULL
- **Tham chiếu**: khóa ngoại phải có thật hoặc NULL`, 'Kiểm tra khi thêm, sửa, xóa', 'Đề hỏi thao tác nào bị từ chối.', 1],
      ['re3', 'Bậc và lực lượng', r`- **Bậc** (degree): số cột
- **Lực lượng** (cardinality): số dòng`, 'Hai từ này hay bị đảo', 'Đọc thông số một bảng.', 1],
    ],
    map: [
      ['ma1', 'Liên kết 1 : N', r`Khóa ngoại đặt ở **bên N**`, 'Đặt ở bên 1 thì một ô chứa nhiều giá trị', 'Chuyển liên kết 1 nhiều.', 1],
      ['ma2', 'Liên kết N : N', r`**Bảng mới**, khóa chính là cặp khóa hai bên`, 'Thuộc tính của liên kết nằm ở bảng này', 'Chuyển liên kết nhiều nhiều.', 1],
      ['ma3', 'Liên kết 1 : 1', r`Khóa ngoại ở bên **tham gia toàn bộ**. Hai bên toàn bộ thì gộp`, 'Mục đích là tránh NULL', 'Chuyển liên kết 1 một.', 1],
      ['ma4', 'Đa trị và thực thể yếu', r`- Đa trị: bảng (__khóa__, __giá trị__)
- Yếu: bảng (__khóa của chủ__, __khóa riêng__, …)`, 'Cả hai đều mượn khóa của thực thể kia', 'Chuyển thuộc tính viền đôi, chữ nhật viền đôi.', 1],
      ['ma5', 'Khóa của bảng bậc ba', r`- N:N:N: cả ba khóa
- 1:N:N: hai khóa phía **N**`, 'Biết hai phía N là biết phía 1', 'Chuyển liên kết ba ngôi.', 0],
    ],
    ra: [
      ['ra1', 'σ và Π', r`- **σ** lọc **dòng** theo điều kiện
- **Π** lấy **cột**, tự bỏ dòng trùng`, 'Viết Π ngoài cùng', 'Bắt đầu mọi truy vấn.', 1],
      ['ra2', 'Nối', r`r ⋈ s = σ_{điều kiện}(r × s)`, 'Nối tự nhiên (dấu sao) nối theo cột trùng tên', 'Dữ liệu nằm ở hai bảng.', 1],
      ['ra3', 'Đề có chữ "không", "chưa"', r`Lấy **tất cả − những cái có**`, 'Đừng dùng dấu khác trong σ', 'Tìm người chưa từng làm gì đó.', 1],
      ['ra4', 'Đề có chữ "tất cả", "mọi"', r`Phép **chia**: $r(A,B)\div s(B)$`, 'Chiếu r còn đúng cột cần dùng trước khi chia', 'Tìm ai làm đủ mọi thứ.', 1],
      ['ra5', 'Giao qua hiệu', r`$r_1\cap r_2=r_1-(r_1-r_2)$`, 'Hai bảng phải khả hợp', 'Biến đổi biểu thức.', 0],
    ],
    ddl: [
      ['dd1', 'Các nhóm lệnh', r`- **DDL**: CREATE, ALTER, DROP, TRUNCATE
- **DML**: INSERT, UPDATE, DELETE
- **DCL**: GRANT, REVOKE`, 'DDL đổi khung, DML đổi ruột', 'Đề hỏi lệnh thuộc nhóm nào.', 1],
      ['dd2', 'Khóa trong CREATE TABLE', r`~~~
PRIMARY KEY (a, b),
FOREIGN KEY (x)
  REFERENCES T(x)
~~~`, 'Bảng được tham chiếu phải tạo trước', 'Viết lệnh tạo bảng.', 1],
      ['dd3', 'DELETE, TRUNCATE, DROP', r`- DELETE: xóa dòng, có WHERE
- TRUNCATE: xóa hết dòng, còn bảng
- DROP: mất cả bảng`, 'Quên WHERE ở DELETE là xóa hết dòng', 'So sánh ba lệnh xóa.', 1],
      ['dd4', 'PRIMARY KEY và UNIQUE', r`- PRIMARY KEY: không trùng, **không NULL**, một bảng một khóa
- UNIQUE: không trùng, có thể nhiều`, 'Cả hai đều cấm trùng', 'Chọn ràng buộc cho cột.', 0],
    ],
    sel: [
      ['se1', 'Thứ tự thực hiện', r`FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY`, 'JOIN chạy cùng FROM', 'Giải thích vì sao câu lệnh lỗi.', 1],
      ['se2', 'WHERE và HAVING', r`- **WHERE**: lọc dòng, trước khi gom nhóm
- **HAVING**: lọc nhóm, dùng được hàm gộp`, 'Hàm gộp trong WHERE là lỗi', 'Có điều kiện trên COUNT, AVG.', 1],
      ['se3', 'Luật của GROUP BY', r`Cột trong SELECT phải **nằm trong GROUP BY** hoặc **trong hàm gộp**`, 'Mỗi nhóm chỉ cho ra một dòng', 'Kiểm tra câu lệnh gom nhóm.', 1],
      ['se4', 'NULL', r`Dùng ´IS NULL´, không dùng ´= NULL´. ´COUNT(cột)´ bỏ qua NULL, ´COUNT(*)´ thì không`, 'So sánh với NULL không bao giờ đúng', 'Cột có thể trống.', 1],
      ['se5', 'LIKE', r`´%´ chuỗi bất kỳ, ´_´ đúng một ký tự`, 'Tên bắt đầu bằng N thì viết N%', 'Tìm theo một phần của chuỗi.', 0],
    ],
    join: [
      ['jo1', 'Các kiểu nối', r`- **INNER**: chỉ cặp khớp
- **LEFT**: giữ hết bảng trái
- **RIGHT**: giữ hết bảng phải`, 'Phần không khớp điền NULL. MySQL không có FULL', 'Chọn kiểu nối.', 1],
      ['jo2', 'Tìm dòng không khớp', r`~~~
A LEFT JOIN B ON …
WHERE B.id IS NULL
~~~`, 'Hoặc dùng NOT EXISTS', 'Đề có chữ chưa, không có.', 1],
      ['jo3', 'ALL và SOME', r`- ´> ALL´: lớn hơn **số lớn nhất**
- ´> SOME´: lớn hơn **số nhỏ nhất**`, 'SOME và ANY giống nhau', 'So với một danh sách.', 1],
      ['jo4', 'EXISTS', r`Đúng khi câu bên trong trả về **ít nhất một dòng**`, 'Câu tương quan chạy lại cho từng dòng ngoài', 'Hỏi có hay không.', 1],
      ['jo5', 'UNION', r`Bỏ dòng trùng. **UNION ALL** giữ dòng trùng`, 'Hai bên phải cùng số cột', 'Gộp hai kết quả.', 0],
    ],
    fd: [
      ['fd1', 'Phụ thuộc hàm', r`X → Y: hai dòng giống X thì **phải** giống Y`, 'Biết X là biết Y', 'Kiểm tra trên dữ liệu.', 1],
      ['fd2', 'Ba luật Armstrong gốc', r`- Phản xạ: Y ⊆ X thì X → Y
- Tăng trưởng: X → Y thì XZ → YZ
- Bắc cầu: X → Y, Y → Z thì X → Z`, 'Suy ra thêm được hợp, tách, giả bắc cầu', 'Bài chứng minh.', 1],
      ['fd3', 'Tính X⁺', r`Bắt đầu bằng X. Vế trái **nằm trọn** trong tập thì thêm vế phải. Lặp tới khi dừng`, 'Đủ mọi thuộc tính thì X là siêu khóa', 'Kiểm tra khóa, kiểm tra X → Y.', 1],
      ['fd4', 'Tìm khóa nhanh', r`Thuộc tính **không ở vế phải nào** thì có trong **mọi** khóa`, 'Chỉ ở vế phải thì không có trong khóa nào', 'Bước đầu của bài tìm khóa.', 1],
    ],
    nf: [
      ['nf1', 'Thang dạng chuẩn', r`- **1NF**: mỗi ô một giá trị
- **2NF**: hết phụ thuộc **một phần**
- **3NF**: hết phụ thuộc **bắc cầu**
- **BCNF**: vế trái nào cũng là **siêu khóa**`, 'Đạt bậc trên thì đạt mọi bậc dưới', 'Câu định nghĩa.', 1],
      ['nf2', 'Kiểm tra 3NF', r`Với mọi X → A: **X là siêu khóa** hoặc **A là thuộc tính khóa**`, 'Phải tìm hết các khóa trước', 'Xác định dạng chuẩn.', 1],
      ['nf3', 'Kiểm tra BCNF', r`Với mọi X → A: **X là siêu khóa**`, '3NF có thêm một lối thoát, BCNF thì không', 'Phân biệt 3NF và BCNF.', 1],
      ['nf4', 'Khóa một thuộc tính', r`Chắc chắn đạt **2NF**`, 'Không có phần nào của khóa để phụ thuộc vào', 'Xét nhanh dạng chuẩn.', 0],
    ],
    dec: [
      ['de1', 'Không mất mát, hai bảng', r`Phần chung → **một trong hai phần riêng**`, 'Tức cột chung là khóa của một bảng con', 'Kiểm tra cách tách.', 1],
      ['de2', 'Kiểm tra bằng bảng', r`Có **một hàng toàn a** thì không mất mát`, 'Dùng khi có từ ba bảng con', 'Phân rã nhiều bảng.', 1],
      ['de3', 'Tách về 3NF', r`1. Phủ tối thiểu
2. Mỗi phụ thuộc một bảng
3. Chưa có khóa thì **thêm bảng chứa khóa**`, 'Luôn không mất mát và bảo toàn phụ thuộc', 'Bài chuẩn hóa về 3NF.', 1],
      ['de4', 'Tách về BCNF', r`X → Y vi phạm thì tách thành **XY** và **R − Y**`, 'Luôn không mất mát, nhưng có thể mất phụ thuộc', 'Bài chuẩn hóa về BCNF.', 1],
      ['de5', '4NF', r`Mọi X →→ Y không tầm thường đều có **X là siêu khóa**`, 'Tách hai thứ độc lập ra hai bảng', 'Bảng ghi đủ mọi tổ hợp.', 0],
    ],
    nosql: [
      ['no1', 'Ba kiểu NoSQL', r`- **Key-value**: Redis, Dynamo
- **Document**: MongoDB, Couchbase
- **Graph**: Neo4j`, 'NoSQL là Not Only SQL', 'Chọn kiểu cho bài toán.', 1],
      ['no2', 'Kết quả của con.query', r`- SELECT: ´result´ là **mảng** các dòng
- INSERT, UPDATE, DELETE: ´result.affectedRows´`, 'Chỉ có kết quả bên trong callback', 'Đọc mã Node.js.', 1],
      ['no3', 'Dấu giữ chỗ', r`´??´ cho **tên** bảng, cột. ´?´ cho **giá trị**`, 'Tránh SQL injection', 'Đưa dữ liệu người dùng vào câu SQL.', 1],
    ],
  });
}
