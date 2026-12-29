/* Đề tự luận môn Cơ sở dữ liệu. Đề lấy từ phiếu bài tập Chapter 2–6 và ví dụ trong slide của giảng viên. Phiếu không kèm đáp án, lời giải do Claude soạn theo quy tắc trong slide. */
STUDY.essay('AC2040E', [
{id: 'b2-2', t: 'er', n: 'ER: nhà cung cấp và linh kiện', min: 12, s: 'Bài tập Chapter 2, Exercise 2', q: `Vẽ sơ đồ ER cho ứng dụng trong một nhà máy:

- Có nhiều nhà cung cấp, mỗi nhà cung cấp có tên duy nhất
- Mỗi nhà cung cấp cung cấp được nhiều linh kiện, mỗi linh kiện do nhiều nhà cung cấp cung cấp
- Mỗi linh kiện có mã số duy nhất và có màu
- Mỗi nhà cung cấp chỉ cung cấp một số lượng cố định của từng linh kiện`, a: `**Thực thể**

- Supplier(__Name__): khóa là Name
- Part(__Number__, Colour): khóa là Number

**Quan hệ**

- Supplier –N– Supply –N– Part, thuộc tính của quan hệ: Quantity

Quantity phụ thuộc vào cả nhà cung cấp lẫn linh kiện nên không đặt được ở thực thể nào.

Tự kiểm: đã gạch chân khóa, đã ghi N ở cả hai đầu, và Quantity nối vào hình thoi Supply.`},
{id: 'b2-3', t: 'er', n: 'ER: sáu tình huống của quan hệ Teach', min: 15, s: 'Bài tập Chapter 2, Exercise 3', q: `Xét quan hệ Teach giữa Teacher và Subject. Vẽ sơ đồ ER cho từng tình huống:

1. Mỗi giáo viên chỉ dạy một môn
2. Mỗi giáo viên phải dạy nhiều môn
3. Mỗi giáo viên chỉ dạy một môn, và mỗi môn phải do nhiều giáo viên dạy
4. Giáo viên có thể dạy cùng một môn trong nhiều học kỳ, cần lưu mọi học kỳ đã dạy
5. Như trên, nhưng chỉ cần lưu học kỳ hiện tại
6. Một môn có thể do một nhóm giáo viên dạy`, a: `Ký hiệu min-max (a, b) cạnh Teacher là số môn của một giáo viên, cạnh Subject là số giáo viên của một môn.

1. Teacher –N– Teach –1– Subject. Teacher (0,1) hoặc (1,1), Subject (0,n).
2. Teacher –N– Teach –N– Subject, Teacher tham gia toàn bộ. Teacher (1,n), nếu hiểu "nhiều" là ít nhất hai thì (2,n).
3. Teacher –N– Teach –1– Subject, Subject tham gia toàn bộ. Teacher (1,1), Subject (1,n) hoặc (2,n).
4. Thêm thực thể Semester và dùng quan hệ bậc ba Teach(Teacher, Subject, Semester). Cách khác: học kỳ là thuộc tính đa trị của quan hệ Teach.
5. Teach N-N với thuộc tính đơn trị Semester trên quan hệ. Khi sang học kỳ mới thì ghi đè.
6. Thêm thực thể Group: Teacher –N– Member –N– Group, và Group –1– Teach –N– Subject. Mỗi môn do một nhóm phụ trách.

Đề có chỗ để ngỏ (ví dụ có giáo viên không dạy môn nào hay không). Ghi rõ giả định thì mới được tính đúng.`},
{id: 'b2-5', t: 'er', n: 'ER: hệ thống nhà thuốc', min: 25, s: 'Bài tập Chapter 2, Exercise 5', q: `Vẽ sơ đồ ER mô tả CSDL sau:

- Bệnh nhân xác định bằng SSN, lưu tên, địa chỉ, tuổi.
- Bác sĩ xác định bằng SSN, lưu tên, chuyên môn, số năm kinh nghiệm.
- Mỗi nhà thuốc có tên, địa chỉ, số điện thoại và một người quản lý.
- Dược sĩ xác định bằng SSN, chỉ làm ở một nhà thuốc, lưu tên và bằng cấp.
- Mỗi loại thuốc lưu tên, nhà sản xuất, liều dùng.
- Mỗi nhà thuốc bán nhiều loại thuốc, mỗi loại một giá. Một loại thuốc bán ở nhiều nhà thuốc với giá khác nhau.
- Bác sĩ kê đơn cho bệnh nhân. Một bệnh nhân nhận nhiều đơn từ nhiều bác sĩ. Một đơn có một hoặc nhiều thuốc. Mỗi đơn có ngày, loại thuốc và số lượng tương ứng.`, a: `**Thực thể** (khóa gạch chân)

- Patient(__SSN__, Name, Address, Age)
- Doctor(__SSN__, Name, Specialty, YearsExp)
- Pharmacy(__Name__, Address, Phone). Nếu tên có thể trùng thì thêm mã nhà thuốc hoặc dùng khóa (Name, Address).
- Pharmacist(__SSN__, Name, Qualifications)
- Drug(__Name__, __Manufacturer__, Dosage)
- Prescription(__PresID__, Date)

**Quan hệ**

| Quan hệ | Giữa | Tỉ số | Thuộc tính |
|---|---|---|---|
| WorksIn | Pharmacist, Pharmacy | N-1, Pharmacist tham gia toàn bộ | |
| Manages | Pharmacist, Pharmacy | 1-1, Pharmacy tham gia toàn bộ | |
| Sells | Pharmacy, Drug | N-N | Price |
| Writes | Doctor, Prescription | 1-N, Prescription tham gia toàn bộ | |
| Receives | Patient, Prescription | 1-N, Prescription tham gia toàn bộ | |
| Contains | Prescription, Drug | N-N, Prescription tham gia toàn bộ | Quantity |

Tách Prescription thành thực thể vì một đơn có nhiều thuốc và có ngày riêng. PresID là mã thêm vào, đề không cho sẵn. Đề không nói người quản lý có phải dược sĩ không, ở đây giả sử là phải.`},
{id: 'b3-1', t: 'map', n: 'Chuyển sang quan hệ: Person, Lecturer, Supplier', min: 15, s: 'Bài tập Chapter 3, Ex 1, 2, 3', g: ['b3', 1], q: `Chuyển ba mô hình ER sau sang mô hình quan hệ.

**Ex 1.** Person có khóa Name là thuộc tính phức (family, first, initial), Address gồm (number, street, suburb), Birthdate gồm (day, month, year).

**Ex 2.** Lecturer –1– Dean –1– Faculty; Lecturer –N– Teaches –N– Subject; Faculty –N– Member –1– School.

**Ex 3.** Supplier(__Name__, City) –N– Supply(Quantity) –N– Part(__Number__, Colour).`, a: `Khóa chính gạch chân, FK là khóa ngoại.

**Ex 1**

- Person(__Family__, __First__, __Initial__, Number, Street, Suburb, Day, Month, Year)

Thuộc tính phức được thay bằng các thành phần. Khóa phức thì cả ba thành phần cùng làm khóa. Ngày sinh cũng có thể lưu bằng một cột kiểu DATE.

**Ex 2** (hình không có thuộc tính, thêm mã làm khóa)

- School(__SchoolId__)
- Lecturer(__LecId__)
- Faculty(__FacId__, SchoolId FK → School, DeanId FK → Lecturer)
- Subject(__SubId__)
- Teaches(__LecId__ FK, __SubId__ FK)

Dean là quan hệ 1-1: đặt khóa ngoại ở Faculty, vì khoa nào cũng có trưởng khoa còn ít giảng viên là trưởng khoa. DeanId nên có ràng buộc UNIQUE. Member là N-1 nên khóa ngoại ở phía N là Faculty.

**Ex 3**

- Supplier(__Name__, City)
- Part(__Number__, Colour)
- Supply(__Name__ FK, __Number__ FK, Quantity)`},
{id: 'b3-5', t: 'map', n: 'Chuyển sang quan hệ: Employee, Department, Project', min: 18, s: 'Bài tập Chapter 3, Ex 5', g: ['b3', 2], q: `Chuyển sang mô hình quan hệ:

- Employee(__SSN__, Birthdate, Name) –N– WorksFor –1– Department(__Name__, Phone, Location), Employee tham gia toàn bộ
- Employee –1– Manager(Mdate) –1– Department, Department tham gia toàn bộ
- Employee –N– Participation(Time) –N– Project(__Pname__, __Pnumber__)
- Dependent là thực thể yếu của Employee qua quan hệ Family: khóa bộ phận Name, thêm Birthdate và Relation`, a: `- Department(__Name__, Phone, Location, MgrSSN FK → Employee, Mdate)
- Employee(__SSN__, Name, Birthdate, DeptName FK → Department)
- Project(__Pname__, __Pnumber__)
- Participation(__SSN__ FK, (__Pname__, __Pnumber__) FK → Project, Time)
- Dependent(__SSN__ FK → Employee, __Name__, Birthdate, Relation)

**Vì sao**

- WorksFor là N-1: khóa ngoại DeptName ở phía Employee, và NOT NULL vì Employee tham gia toàn bộ.
- Manager là 1-1, chỉ Department tham gia toàn bộ: đặt MgrSSN và thuộc tính Mdate ở Department để không có ô NULL. MgrSSN là NOT NULL và UNIQUE.
- Participation là N-N: bảng riêng, khóa gồm khóa của hai bên. Hình gạch chân cả Pname và Pnumber nên khóa Project có hai thuộc tính.
- Dependent là thực thể yếu: khóa là khóa của Employee ghép với khóa bộ phận.`},
{id: 'b3-6', t: 'map', n: 'Chuyển sang quan hệ: is-a và bậc ba', min: 25, s: 'Bài tập Chapter 3, Ex 6 và 7', g: ['b3', 2], q: `**Ex 6.** Person(__ssn__, name, address) là cha (is-a, toàn bộ) của Patient(DateOfBirth), Doctor(Specialties đa trị, YearsExp), Pharmacist(Qualifications).

**Ex 7.** Tiếp tục với các thực thể trên, thêm Drug(__tradename__, formula) và Pharmacy(__name__, address, phone):

- Doctor –1– PrimaryPhysician –N– Patient, Patient tham gia toàn bộ
- Doctor –N– Treats(when) –N– Patient
- Prescribes(when, quantity): quan hệ bậc ba N:N:N giữa Doctor, Patient, Drug
- Drug –N– SoldIn(price) –N– Pharmacy
- Pharmacist –N– WorksIn –1– Pharmacy
- Pharmacist –1– Manages –1– Pharmacy, Pharmacy tham gia toàn bộ

Chuyển cả hai sang mô hình quan hệ.`, a: `**Ex 6**

- Person(__ssn__, name, address)
- Patient(__ssn__ FK → Person, DateOfBirth)
- Doctor(__ssn__ FK → Person, YearsExp)
- DoctorSpecialty(__ssn__ FK → Doctor, __Specialty__)
- Pharmacist(__ssn__ FK → Person, Qualifications)

**Ex 7** (thay và thêm vào Ex 6)

- Patient(__ssn__, DateOfBirth, PrimaryDoctor FK → Doctor), PrimaryDoctor là NOT NULL
- Drug(__tradename__, formula)
- Pharmacy(__name__, address, phone, ManagerSsn FK → Pharmacist), ManagerSsn là NOT NULL và UNIQUE
- Pharmacist(__ssn__, Qualifications, PharmacyName FK → Pharmacy)
- Treats(__DoctorSsn__ FK, __PatientSsn__ FK, when)
- Prescribes(__DoctorSsn__ FK, __PatientSsn__ FK, __tradename__ FK, when, quantity)
- SoldIn(__tradename__ FK, __name__ FK, price)

Nếu muốn lưu nhiều lần khám hoặc nhiều lần kê cùng một thuốc thì đưa thêm "when" vào khóa của Treats và Prescribes.`},
{id: 'b3-8', t: 'map', n: 'Chuyển sang quan hệ: xe và tai nạn, xuất bản sách', min: 20, s: 'Bài tập Chapter 3, Ex 4 và 8', g: ['b3', 1], q: `**Ex 4.** Person(__licence__, name, address) –1– Owns –N– Car(__rego__, model, year), cả hai tham gia toàn bộ. Quan hệ bậc ba Involved(damage) giữa Person (1), Car (1) và Accident(__report__, location, date) (N).

**Ex 8** (trang 3). Person(__TFN__, Name, Address) là cha (is-a, toàn bộ) của Author(PenName) và Editor.

- Author –1– Writes –N– Book(__ISBN__, Title, Edition)
- Editor –1– Edits –N– Book, Book tham gia toàn bộ
- Editor –N– WorksFor –N– Publisher(__ABN__, Name, Address)
- Book –N– PublishedBy –1– Publisher, Book tham gia toàn bộ`, a: `**Ex 4**

- Person(__licence__, name, address)
- Car(__rego__, model, year, owner FK → Person), owner là NOT NULL
- Accident(__report__, location, date)
- Involved(licence FK, rego FK, report FK, damage)

Involved thuộc loại 1:1:N, nên theo slide có 2 khóa dự tuyển: (licence, report) và (rego, report). Tức là trong một vụ tai nạn, mỗi người ứng với một xe và mỗi xe ứng với một người. Chọn một khóa làm khóa chính, khóa kia đặt UNIQUE.

**Ex 8**

- Person(__TFN__, Name, Address)
- Author(__TFN__ FK → Person, PenName)
- Editor(__TFN__ FK → Person)
- Publisher(__ABN__, Name, Address)
- Book(__ISBN__, Title, Edition, AuthorTFN FK → Author, EditorTFN FK → Editor, ABN FK → Publisher), EditorTFN và ABN là NOT NULL
- WorksFor(__TFN__ FK → Editor, __ABN__ FK → Publisher)

Ba quan hệ 1-N của Book đều đặt khóa ngoại ở Book, không cần bảng riêng.`},
{id: 'b4-1', t: 'ra', n: 'Tính kết quả biểu thức đại số quan hệ', min: 18, s: 'Bài tập Chapter 4, Exercise 1 và 2', q: `**Exercise 1**

'''
r: A  B  C      s: D  E      t: A  D  G
   a1 b1 1         d1 e1        a1 d1 11
   a2 b2 2         d2 e2        a1 d2 12
   a3 b3 3         d3 e3        a2 d1 21
   a3 b1 4                      a2 d2 22
                                a3 d1 31
                                a2 d3 23
'''

1. Π_EG(σ_{A=a2 ∨ A=a3}(s * t))
2. Π_AD(t) ÷ Π_A(r)

**Exercise 2**

'''
r: A  B  C      s: D  E  F      t: A  B  D
   a1 b1 1         d1 e1 1         a1 b1 d1
   a2 b2 4         d2 e2 4         a2 b2 d2
                   d3 e2 8         a1 b3 d3
                   d3 e3 1         a2 b1 d2
                                   a3 b3 d3
                                   a3 b1 d1
                                   a2 b3 d3
'''

1. Π_AB(σ_{D≠d1}(t)) − Π_AB(r)
2. r * t * s
3. (t ÷ Π_A(r)) * s
4. r ⋈_{C≥F} s`, a: `**Exercise 1**

1. s * t nối theo D. Lấy các hàng có A là a2 hoặc a3 rồi chiếu:

| E | G |
|---|---|
| e1 | 21 |
| e2 | 22 |
| e3 | 23 |
| e1 | 31 |

2. Π_A(r) = {a1, a2, a3}. d1 đi với cả ba. d2 thiếu a3, d3 chỉ có a2. Kết quả: **{d1}**.

**Exercise 2**

1. Bỏ các hàng có D = d1, còn AB: (a2,b2), (a1,b3), (a2,b1), (a3,b3), (a2,b3). Trừ (a1,b1), (a2,b2) của r. Kết quả: **(a1,b3), (a2,b1), (a3,b3), (a2,b3)**.

2. r * t nối theo cả A và B, rồi nối với s theo D:

| A | B | C | D | E | F |
|---|---|---|---|---|---|
| a1 | b1 | 1 | d1 | e1 | 1 |
| a2 | b2 | 4 | d2 | e2 | 4 |

3. Π_A(r) = {a1, a2}. Tìm (B, D) đi với cả a1 và a2 trong t: chỉ (b3, d3). Nối với s theo D:

| B | D | E | F |
|---|---|---|---|
| b3 | d3 | e2 | 8 |
| b3 | d3 | e3 | 1 |

4. Ghép mỗi hàng của r với các hàng của s có C ≥ F:

| A | B | C | D | E | F |
|---|---|---|---|---|---|
| a1 | b1 | 1 | d1 | e1 | 1 |
| a1 | b1 | 1 | d3 | e3 | 1 |
| a2 | b2 | 4 | d1 | e1 | 1 |
| a2 | b2 | 4 | d2 | e2 | 4 |
| a2 | b2 | 4 | d3 | e3 | 1 |`},
{id: 'b4-3', t: 'ra', n: 'Đại số quan hệ: sinh viên và môn học', min: 25, s: 'Bài tập Chapter 4, Exercise 3', q: `Cho lược đồ:

- Student(StudentId, FullName, BDate, Address)
- Course(Code, Name, Lecturer)
- Enrol(StudentId, Code, Grade)

Viết biểu thức đại số quan hệ:

1. Tên của mọi môn học
2. StudentId, FullName của sinh viên ở "Hanoi"
3. StudentId của sinh viên học 'COMP-1101' nhưng không học 'COMP-1102'
4. StudentId của sinh viên học cả 'COMP-1101' và 'COMP-1102'
5. StudentId của sinh viên học 'COMP-1101' hoặc 'COMP-1102'
6. Tên môn và tên giáo viên của các môn mà sinh viên "Nguyen Van A" đăng ký
7. Tên sinh viên đăng ký ít nhất một môn của giáo viên "Le Quan"
8. Tên, địa chỉ sinh viên đăng ký mọi môn của giáo viên "Le Quan"
9. Tên các môn không có sinh viên nào đăng ký`, a: `Dấu * là phép nối tự nhiên.

1. Π_Name(Course)
2. Π_{StudentId, FullName}(σ_{Address='Hanoi'}(Student))
3. Π_StudentId(σ_{Code='COMP-1101'}(Enrol)) − Π_StudentId(σ_{Code='COMP-1102'}(Enrol))
4. Π_StudentId(σ_{Code='COMP-1101'}(Enrol)) ∩ Π_StudentId(σ_{Code='COMP-1102'}(Enrol))
5. Π_StudentId(σ_{Code='COMP-1101' ∨ Code='COMP-1102'}(Enrol))
6. Π_{Name, Lecturer}(σ_{FullName='Nguyen Van A'}(Student) * Enrol * Course)
7. Π_FullName(Student * Enrol * σ_{Lecturer='Le Quan'}(Course))
8. Π_{FullName, Address}(Student * (Π_{StudentId, Code}(Enrol) ÷ Π_Code(σ_{Lecturer='Le Quan'}(Course))))
9. Π_Name(Course * (Π_Code(Course) − Π_Code(Enrol)))

**Chỗ dễ sai**

- Câu 4 không viết được σ_{Code='COMP-1101' ∧ Code='COMP-1102'}, vì một hàng chỉ có một Code.
- Câu 8 có chữ "mọi" nên dùng phép chia. Phải chiếu Enrol về (StudentId, Code) trước, nếu để Grade thì phép chia đòi cùng một điểm.
- Câu 9 trừ theo khóa Code, không trừ theo Name vì hai môn có thể trùng tên.`},
{id: 'b4-4', t: 'ra', n: 'Đại số quan hệ: nhà cung cấp và linh kiện', min: 22, s: 'Bài tập Chapter 4, Exercise 4', q: `Cho lược đồ:

- Suppliers(sid, sname, address)
- Parts(pid, pname, colour)
- Catalog(supplier, part, cost), supplier là khóa ngoại tới Suppliers, part là khóa ngoại tới Parts

Viết biểu thức đại số quan hệ:

1. Tên nhà cung cấp cung cấp được linh kiện màu đỏ
2. Mã nhà cung cấp cung cấp được linh kiện đỏ hoặc xanh
3. Mã nhà cung cấp cung cấp được cả linh kiện đỏ và linh kiện xanh
4. Mã nhà cung cấp cung cấp được linh kiện đỏ hoặc có địa chỉ "221 Packer Street"
5. Mã nhà cung cấp cung cấp được mọi linh kiện
6. Mã nhà cung cấp cung cấp được mọi linh kiện đỏ
7. Mã nhà cung cấp cung cấp được mọi linh kiện đỏ hoặc mọi linh kiện xanh`, a: `Đặt CP = Catalog ⋈_{part=pid} Parts để viết gọn.

1. Π_sname(Suppliers ⋈_{sid=supplier} σ_{colour='red'}(CP))
2. Π_supplier(σ_{colour='red' ∨ colour='blue'}(CP))
3. Π_supplier(σ_{colour='red'}(CP)) ∩ Π_supplier(σ_{colour='blue'}(CP))
4. ρ_{sid}(Π_supplier(σ_{colour='red'}(CP))) ∪ Π_sid(σ_{address='221 Packer Street'}(Suppliers))
5. Π_{supplier, part}(Catalog) ÷ ρ_{part}(Π_pid(Parts))
6. Π_{supplier, part}(Catalog) ÷ ρ_{part}(Π_pid(σ_{colour='red'}(Parts)))
7. (biểu thức câu 6) ∪ (biểu thức câu 6 với colour='blue')

**Chỗ dễ sai**

- Câu 3 phải giao hai tập, vì một linh kiện chỉ có một màu.
- Câu 4 đổi tên cột supplier thành sid để hai vế khả hợp.
- Câu 7 khác với "mọi linh kiện đỏ hoặc xanh": phải chia riêng từng màu rồi mới hợp.`},
{id: 'b5-1', t: 'sel', n: 'SQL một bảng: BOOK_INFORMATION', min: 15, s: 'Bài tập Chapter 5, EX 1', q: `Cho bảng BOOK_INFORMATION(BOOK_ID, BOOK_TITLE, PRICE). Viết SQL:

1. Liệt kê mọi thông tin trong bảng
2. Tìm sách có giá lớn hơn 20 đô
3. Tìm sách có tên bắt đầu bằng 'A'
4. Liệt kê sách theo giá giảm dần
5. Thêm một cuốn sách (tự điền giá trị)
6. Xóa sách có BOOK_ID = 15
7. Sửa giá của cuốn "Database" thành 40 đô
8. Tìm giá sách cao nhất
9. Tìm sách có giá từ 15 đến 20 đô`, a: `'''
SELECT * FROM BOOK_INFORMATION;                                   -- 1
SELECT * FROM BOOK_INFORMATION WHERE PRICE > 20;                  -- 2
SELECT * FROM BOOK_INFORMATION WHERE BOOK_TITLE LIKE 'A%';        -- 3
SELECT * FROM BOOK_INFORMATION ORDER BY PRICE DESC;               -- 4
INSERT INTO BOOK_INFORMATION (BOOK_ID, BOOK_TITLE, PRICE)
VALUES (16, 'Data Structures', 25);                               -- 5
DELETE FROM BOOK_INFORMATION WHERE BOOK_ID = 15;                  -- 6
UPDATE BOOK_INFORMATION SET PRICE = 40
WHERE BOOK_TITLE = 'Database';                                    -- 7
SELECT MAX(PRICE) FROM BOOK_INFORMATION;                          -- 8
SELECT * FROM BOOK_INFORMATION WHERE PRICE BETWEEN 15 AND 20;     -- 9
'''

BETWEEN lấy cả hai đầu 15 và 20. Quên WHERE ở câu 6 hoặc 7 thì cả bảng bị xóa hoặc sửa.`},
{id: 'b5-2', t: 'sel', n: 'SQL gộp nhóm: SALES và EXAM_RESULTS', min: 20, s: 'Bài tập Chapter 5, EX 2 và 3', q: `**EX 2.** SALES(STORE_ID, SALES_DATE, SALES_AMOUNT) lưu giá trị hàng bán theo ngày của các cửa hàng.

1. Đếm số cửa hàng
2. Tổng giá trị bán của từng cửa hàng
3. Các cửa hàng có tổng giá trị bán lớn hơn 6000 đô
4. Tổng giá trị bán của cửa hàng "MN_2"
5. Ngày gần nhất mà cửa hàng "MN_2" bán được hơn 400 đô

**EX 3.** EXAM_RESULTS(STUDENT_ID, FIRST_NAME, LAST_NAME, EXAM_ID, EXAM_SCORE)

1. Điểm trung bình của bài thi EXAM_ID = 12
2. Số sinh viên dự từng bài thi
3. Điểm thi của các sinh viên có first name bắt đầu bằng 'A' hoặc last name kết thúc bằng 'A'
4. Sinh viên thi bài EXAM_ID = 12 và được trên 90 điểm
5. Tên sinh viên có tổng điểm mọi bài thi lớn hơn 290`, a: `**EX 2**

'''
SELECT COUNT(DISTINCT STORE_ID) FROM SALES;                       -- 1
SELECT STORE_ID, SUM(SALES_AMOUNT) FROM SALES
GROUP BY STORE_ID;                                                -- 2
SELECT STORE_ID, SUM(SALES_AMOUNT) FROM SALES
GROUP BY STORE_ID HAVING SUM(SALES_AMOUNT) > 6000;                -- 3
SELECT SUM(SALES_AMOUNT) FROM SALES WHERE STORE_ID = 'MN_2';      -- 4
SELECT MAX(SALES_DATE) FROM SALES
WHERE STORE_ID = 'MN_2' AND SALES_AMOUNT > 400;                   -- 5
'''

**EX 3**

'''
SELECT AVG(EXAM_SCORE) FROM EXAM_RESULTS WHERE EXAM_ID = 12;      -- 1
SELECT EXAM_ID, COUNT(DISTINCT STUDENT_ID) FROM EXAM_RESULTS
GROUP BY EXAM_ID;                                                 -- 2
SELECT STUDENT_ID, FIRST_NAME, LAST_NAME, EXAM_ID, EXAM_SCORE
FROM EXAM_RESULTS
WHERE FIRST_NAME LIKE 'A%' OR LAST_NAME LIKE '%A';                -- 3
SELECT STUDENT_ID, FIRST_NAME, LAST_NAME FROM EXAM_RESULTS
WHERE EXAM_ID = 12 AND EXAM_SCORE > 90;                           -- 4
SELECT FIRST_NAME, LAST_NAME FROM EXAM_RESULTS
GROUP BY STUDENT_ID, FIRST_NAME, LAST_NAME
HAVING SUM(EXAM_SCORE) > 290;                                     -- 5
'''

Câu 1 của EX 2 cần DISTINCT vì mỗi cửa hàng có nhiều ngày bán. Câu 5 của EX 3 nhóm thêm theo STUDENT_ID để hai người trùng tên không bị cộng chung điểm.`},
{id: 'b5-4', t: 'sel', n: 'Đại số quan hệ và SQL: bảng Student', min: 30, s: 'Bài tập Chapter 5, EX 4 (chọn 10 trong 19 ý)', g: ['b5', 1], q: `Student(id, name, dob, sex, class, mtest, hcode, dcode, remission), với sex là M/F, hcode là mã nhà R/Y/B/G, dcode là mã quận, mtest là điểm toán, remission là được miễn phí (T/F).

Viết biểu thức đại số quan hệ (câu 2, 3, 6) và SQL (mọi câu):

- 2: Tên, mã nhà, lớp của sinh viên lớp 1A
- 3: Mã quận của sinh viên thuộc nhà R
- 6: Tên các bạn nữ lớp 1A và các bạn nam lớp 1B
- 8: Sinh viên sinh ngày 26
- 9: Sinh viên không sinh vào các tháng 1, 2, 5, 6, 9
- 11: Số sinh viên của từng lớp
- 14: Điểm cao nhất và thấp nhất của từng quận
- 15: Điểm toán trung bình của nam ở từng lớp, chỉ lấy lớp có ít nhất 3 nam
- 18: Số sinh viên từng quận, xếp giảm dần
- 19: Sinh viên nam thuộc nhà B, xếp theo mã quận rồi tên lớp`, a: `**Đại số quan hệ**

- 2: Π_{name, hcode, class}(σ_{class='1A'}(Student))
- 3: Π_dcode(σ_{hcode='R'}(Student))
- 6: Π_name(σ_{(sex='F' ∧ class='1A') ∨ (sex='M' ∧ class='1B')}(Student))

**SQL**

'''
SELECT name, hcode, class FROM Student WHERE class = '1A';        -- 2
SELECT DISTINCT dcode FROM Student WHERE hcode = 'R';             -- 3
SELECT name FROM Student
WHERE (sex = 'F' AND class = '1A') OR (sex = 'M' AND class = '1B'); -- 6
SELECT * FROM Student WHERE DAY(dob) = 26;                        -- 8
SELECT * FROM Student WHERE MONTH(dob) NOT IN (1, 2, 5, 6, 9);    -- 9
SELECT class, COUNT(*) FROM Student GROUP BY class;               -- 11
SELECT dcode, MAX(mtest), MIN(mtest) FROM Student GROUP BY dcode; -- 14
SELECT class, AVG(mtest) FROM Student WHERE sex = 'M'
GROUP BY class HAVING COUNT(*) >= 3;                              -- 15
SELECT dcode, COUNT(*) FROM Student
GROUP BY dcode ORDER BY COUNT(*) DESC;                            -- 18
SELECT * FROM Student WHERE sex = 'M' AND hcode = 'B'
ORDER BY dcode, class;                                            -- 19
'''

Câu 6 là chữ "và" trong tiếng Việt nhưng là OR trong điều kiện, vì mỗi hàng chỉ thuộc một trong hai nhóm. Phiếu in câu 19 bị lỗi chữ ("house code\`Bin\`"), ở đây hiểu là nhà B, xếp theo (in order of).`},
{id: 'b5-5', t: 'join', n: 'SQL: phòng ban và nhân viên', min: 25, s: 'Bài tập Chapter 5, EX 5', q: `- Departments(department_id, department_name, manager_id)
- Employees(employee_id, first_name, last_name, salary, hire_date, department_id)

Viết SQL:

1. Phòng ban có tổng lương nhân viên lớn hơn 12000 đô
2. Danh sách nhân viên cùng phòng ban của họ
3. Thông tin các nhân viên là trưởng phòng
4. Lương cao nhất ở từng phòng ban
5. Danh sách nhân viên cùng trưởng phòng của họ
6. Tên phòng ban xếp theo số nhân viên giảm dần
7. Ba nhân viên lương cao nhất (dùng LIMIT)`, a: `'''
-- 1
SELECT d.department_id, d.department_name
FROM Departments d JOIN Employees e ON e.department_id = d.department_id
GROUP BY d.department_id, d.department_name
HAVING SUM(e.salary) > 12000;
-- 2
SELECT e.first_name, e.last_name, d.department_name
FROM Employees e LEFT JOIN Departments d ON e.department_id = d.department_id;
-- 3
SELECT * FROM Employees
WHERE employee_id IN (SELECT manager_id FROM Departments);
-- 4
SELECT department_id, MAX(salary) FROM Employees GROUP BY department_id;
-- 5
SELECT e.first_name, e.last_name, m.first_name AS mgr_first, m.last_name AS mgr_last
FROM Employees e
JOIN Departments d ON e.department_id = d.department_id
JOIN Employees m ON d.manager_id = m.employee_id;
-- 6
SELECT d.department_name, COUNT(e.employee_id) AS n
FROM Departments d LEFT JOIN Employees e ON e.department_id = d.department_id
GROUP BY d.department_id, d.department_name
ORDER BY n DESC;
-- 7
SELECT * FROM Employees ORDER BY salary DESC LIMIT 3;
'''

- Câu 2 và 6 dùng LEFT JOIN để giữ nhân viên chưa có phòng và phòng chưa có ai.
- Câu 5 dùng bảng Employees hai lần với hai bí danh e và m.
- Câu 6 đếm e.employee_id, không đếm *, để phòng trống ra 0.`},
{id: 'b5-6', t: 'join', n: 'SQL: sinh viên, lớp, giảng viên', min: 35, s: 'Bài tập Chapter 5, EX 6', q: `- Student(snum, sname, major, level, age)
- Class(cname, meets_at, room, fid)
- Enrolled(snum, cname)
- Faculty(fid, fname, deptid)

Viết SQL, kết quả không được trùng:

1. Tên các sinh viên có level = JR học một lớp do "I. Teach" dạy
2. Tuổi của sinh viên lớn tuổi nhất hoặc học ngành History, hoặc học một lớp do "I. Teach" dạy
3. Tên các lớp ở phòng R128 hoặc có từ 5 sinh viên trở lên
4. Tên các sinh viên học hai lớp trùng giờ
5. Tên các giảng viên có tổng số lượt đăng ký dưới 5
6. Level và tuổi trung bình của từng level
7. Như câu 6, trừ level JR
8. Tên các sinh viên không học lớp nào`, a: `'''
-- 1
SELECT DISTINCT s.sname
FROM Student s JOIN Enrolled e ON s.snum = e.snum
JOIN Class c ON e.cname = c.cname JOIN Faculty f ON c.fid = f.fid
WHERE s.level = 'JR' AND f.fname = 'I. Teach';
-- 2
SELECT MAX(age) FROM Student
WHERE major = 'History' OR snum IN (
  SELECT e.snum FROM Enrolled e JOIN Class c ON e.cname = c.cname
  JOIN Faculty f ON c.fid = f.fid WHERE f.fname = 'I. Teach');
-- 3
SELECT cname FROM Class
WHERE room = 'R128' OR cname IN (
  SELECT cname FROM Enrolled GROUP BY cname HAVING COUNT(*) >= 5);
-- 4
SELECT DISTINCT s.sname
FROM Student s JOIN Enrolled e1 ON s.snum = e1.snum
JOIN Enrolled e2 ON s.snum = e2.snum
JOIN Class c1 ON e1.cname = c1.cname JOIN Class c2 ON e2.cname = c2.cname
WHERE e1.cname < e2.cname AND c1.meets_at = c2.meets_at;
-- 5
SELECT f.fname
FROM Faculty f LEFT JOIN Class c ON c.fid = f.fid
LEFT JOIN Enrolled e ON e.cname = c.cname
GROUP BY f.fid, f.fname HAVING COUNT(e.snum) < 5;
-- 6
SELECT level, AVG(age) FROM Student GROUP BY level;
-- 7
SELECT level, AVG(age) FROM Student WHERE level <> 'JR' GROUP BY level;
-- 8
SELECT DISTINCT sname FROM Student
WHERE snum NOT IN (SELECT snum FROM Enrolled);
'''

- Câu 4 coi hai lớp trùng giờ khi meets_at bằng nhau, vì bảng không có giờ kết thúc. Điều kiện e1.cname < e2.cname để không so một lớp với chính nó.
- Câu 5 dùng LEFT JOIN để không bỏ sót giảng viên chưa dạy lớp nào.
- Câu 5 có thể in trùng nếu hai giảng viên trùng tên, thêm DISTINCT nếu muốn chặt.`},
{id: 'b5-7', t: 'join', n: 'SQL: chuyến bay và phi công', min: 40, s: 'Bài tập Chapter 5, EX 7', q: `- Flights(flno, from, to, distance, departs, arrives, price)
- Aircraft(aid, aname, cruisingrange)
- Employees(eid, ename, salary)
- Certified(eid, aid)

Employees gồm cả phi công lẫn nhân viên khác. Phi công là người có chứng nhận lái ít nhất một loại máy bay. Viết SQL:

1. Tên máy bay mà mọi phi công được chứng nhận lái nó đều có lương trên 80000 đô
2. Với mỗi phi công được chứng nhận hơn ba loại máy bay, tìm eid và cruisingrange lớn nhất của các máy bay đó
3. Tên phi công có lương thấp hơn giá vé rẻ nhất từ Los Angeles tới Honolulu
4. Tên phi công được chứng nhận lái máy bay Boeing
5. Tên phi công lái được máy bay có cruisingrange trên 3000 nhưng không được chứng nhận máy bay Boeing nào
6. Khách đi từ Madison tới New York, đổi chuyến không quá hai lần, tới nơi trước 18 giờ. Liệt kê các giờ khởi hành từ Madison
7. Tên và lương của nhân viên không phải phi công có lương cao hơn lương trung bình của phi công`, a: `from và to là từ khóa của SQL nên phải đặt trong dấu nháy ngược của MySQL.

'''
-- 1
SELECT DISTINCT a.aname
FROM Aircraft a JOIN Certified c ON a.aid = c.aid
WHERE a.aid NOT IN (
  SELECT c2.aid FROM Certified c2 JOIN Employees e ON c2.eid = e.eid
  WHERE e.salary <= 80000);
-- 2
SELECT c.eid, MAX(a.cruisingrange)
FROM Certified c JOIN Aircraft a ON c.aid = a.aid
GROUP BY c.eid HAVING COUNT(*) > 3;
-- 3
SELECT DISTINCT e.ename
FROM Employees e JOIN Certified c ON e.eid = c.eid
WHERE e.salary < (SELECT MIN(price) FROM Flights
                  WHERE \`from\` = 'Los Angeles' AND \`to\` = 'Honolulu');
-- 4
SELECT DISTINCT e.ename
FROM Employees e JOIN Certified c ON e.eid = c.eid
JOIN Aircraft a ON c.aid = a.aid
WHERE a.aname LIKE 'Boeing%';
-- 5
SELECT DISTINCT e.ename
FROM Employees e JOIN Certified c ON e.eid = c.eid
JOIN Aircraft a ON c.aid = a.aid
WHERE a.cruisingrange > 3000 AND e.eid NOT IN (
  SELECT c2.eid FROM Certified c2 JOIN Aircraft a2 ON c2.aid = a2.aid
  WHERE a2.aname LIKE 'Boeing%');
-- 6
SELECT departs FROM Flights
WHERE \`from\` = 'Madison' AND \`to\` = 'New York' AND arrives < '18:00:00'
UNION
SELECT f1.departs
FROM Flights f1 JOIN Flights f2 ON f1.\`to\` = f2.\`from\` AND f2.departs > f1.arrives
WHERE f1.\`from\` = 'Madison' AND f2.\`to\` = 'New York' AND f2.arrives < '18:00:00'
UNION
SELECT f1.departs
FROM Flights f1 JOIN Flights f2 ON f1.\`to\` = f2.\`from\` AND f2.departs > f1.arrives
JOIN Flights f3 ON f2.\`to\` = f3.\`from\` AND f3.departs > f2.arrives
WHERE f1.\`from\` = 'Madison' AND f3.\`to\` = 'New York' AND f3.arrives < '18:00:00';
-- 7
SELECT ename, salary FROM Employees
WHERE eid NOT IN (SELECT eid FROM Certified)
  AND salary > (SELECT AVG(salary) FROM Employees
                WHERE eid IN (SELECT eid FROM Certified));
'''

- Câu 1: "mọi phi công có lương trên 80000" viết thành "không có phi công nào lương từ 80000 trở xuống".
- Câu 6: ghép ba trường hợp bay thẳng, đổi một lần, đổi hai lần bằng UNION, nhờ vậy giờ trùng tự bị bỏ.
- Câu 7: tính trung bình trên bảng Employees, không nối với Certified, để phi công có nhiều chứng nhận không bị tính nhiều lần.`},
{id: 'b6-1', t: 'fd', n: 'Bao đóng và khóa dự tuyển', min: 18, s: 'Bài tập Chapter 6, EXE 1, 2, 3', q: `**EXE 1.** R(A, B, C, D, E), F = {AB → C, CD → E, DE → B}. AB có phải khóa dự tuyển không? ABD có phải khóa dự tuyển không?

**EXE 2.** R(A, B, C, D, E, F, G), F = {A → B, BC → F, BD → EG, AD → C, D → F, BEG → FA}. Tính A⁺, ACEG⁺, BD⁺.

**EXE 3.** R(A, B, C, D, E, G), F = {AB → C, C → A, BC → D, ACD → B, D → EG, BE → C, CG → BD, CE → AG}. BD → ACG có thuộc F⁺ không?`, a: `**EXE 1**

- AB⁺: AB → C được ABC. CD → E cần D, DE → B cần D, dừng. AB⁺ = ABC ≠ R nên AB **không** phải khóa.
- ABD⁺: thêm C (AB → C), thêm E (CD → E). ABD⁺ = ABCDE = R nên là siêu khóa.
- Tối thiểu: AB⁺ = ABC, AD⁺ = AD, BD⁺ = BD, đều thiếu. Vậy ABD **là** khóa dự tuyển.

**EXE 2**

- A⁺ = **AB** (A → B)
- ACEG⁺: B (A → B), F (BC → F). Không có D nên dừng: **ABCEFG**
- BD⁺: E, G (BD → EG), F (D → F), A (BEG → FA), C (AD → C): **ABCDEFG**. BD là siêu khóa.

**EXE 3**

BD⁺: E, G (D → EG); C (BE → C); A (C → A). BD⁺ = ABCDEG. Chứa đủ A, C, G nên BD → ACG **thuộc** F⁺.`},
{id: 'b6-4', t: 'nf', n: 'Xác định dạng chuẩn và đưa về 3NF', min: 25, s: 'Bài tập Chapter 6, EXE 4, 5, 6', g: ['b6', 1], q: `**EXE 4.** LINE_ITEMS(PO_Number, ItemNum, PartNum, Description, Price, Qty) với

- PO_Number, ItemNum → PartNum, Description, Price, Qty
- PartNum → Description, Price

Quan hệ này ở dạng chuẩn nào?

**EXE 5.** Đưa về 3NF bảng (PartNumber, Description, Supplier, SupplierAddress, Price). Ví dụ:

| PartNumber | Description | Supplier | SupplierAddress | Price |
|---|---|---|---|---|
| 10010 | 20 GB Disk | Seagate | Cuppertino, CA | 100 |
| 10010 | 20 GB Disk | IBM | Armonk, NY | 90 |
| 10220 | 256 MB RAM card | Kensington | San Mateo, CA | 220 |
| 10220 | 256 MB RAM card | IBM | Armonk, NY | 290 |

**EXE 6.** Đưa hóa đơn sau về 3NF. Phần đầu: Invoice no, Customer No, Customer Name, Customer Address, Date, Order No. Mỗi dòng hàng: Product No, Product Desc, Quantity, Unit of measure, Unit cost.`, a: `**EXE 4.** Khóa là (PO_Number, ItemNum).

- 2NF: đạt, không thuộc tính nào phụ thuộc chỉ PO_Number hoặc chỉ ItemNum.
- 3NF: không đạt, Description và Price phụ thuộc bắc cầu qua PartNum.

Dạng chuẩn cao nhất là **2NF**.

**EXE 5.** Phụ thuộc hàm đọc từ dữ liệu:

- PartNumber → Description
- Supplier → SupplierAddress
- PartNumber, Supplier → Price

Khóa là (PartNumber, Supplier). Hai phụ thuộc đầu là bộ phận nên bảng mới ở 1NF. Tách thành:

- PART(__PartNumber__, Description)
- SUPPLIER(__Supplier__, SupplierAddress)
- PRICE(__PartNumber__ FK, __Supplier__ FK, Price)

Cả ba bảng đều ở 3NF.

**EXE 6.** Giả định:

- InvoiceNo → CustomerNo, Date, OrderNo
- CustomerNo → CustomerName, CustomerAddress
- ProductNo → ProductDesc, UnitOfMeasure, UnitCost
- InvoiceNo, ProductNo → Quantity

Tách thành:

- CUSTOMER(__CustomerNo__, CustomerName, CustomerAddress)
- INVOICE(__InvoiceNo__, Date, OrderNo, CustomerNo FK)
- PRODUCT(__ProductNo__, ProductDesc, UnitOfMeasure, UnitCost)
- INVOICE_LINE(__InvoiceNo__ FK, __ProductNo__ FK, Quantity)

Nếu giá thay đổi theo thời gian thì lưu thêm UnitCost ở INVOICE_LINE, vì hóa đơn cũ phải giữ giá lúc bán. Khi đó UnitCost phụ thuộc cả (InvoiceNo, ProductNo) và vẫn đúng 3NF.`},
{id: 'c6b-6', t: 'dec', n: 'Kiểm tra phân rã bằng bảng', min: 15, s: 'Ví dụ trong slide chương 6 phần 2, trang 6–8', q: `R(A, B, C, D, E) được phân rã thành R1(A, D), R2(A, B), R3(B, E), R4(C, D, E), R5(A, E), với

F = {A → C, B → C, C → D, DE → C, CE → A}

Dùng phương pháp bảng, kiểm tra phân rã có mất mát thông tin không.`, a: `Bảng ban đầu, a là ký hiệu a của cột tương ứng, bij là ký hiệu riêng:

| | A | B | C | D | E |
|---|---|---|---|---|---|
| R1 | a | b12 | b13 | a | b15 |
| R2 | a | a | b23 | b24 | b25 |
| R3 | b31 | a | b33 | b34 | a |
| R4 | b41 | b42 | a | a | a |
| R5 | a | b52 | b53 | b54 | a |

- **A → C:** R1, R2, R5 cùng A nên C của chúng thành b13.
- **B → C:** R2, R3 cùng B nên C của R3 thành b13.
- **C → D:** R1, R2, R3, R5 cùng C = b13. R1 có D = a nên D của cả bốn hàng thành a.
- **DE → C:** R3, R4, R5 cùng D = a, E = a. R4 có C = a nên C của R3 và R5 thành a.
- **CE → A:** R3, R4, R5 cùng C = a, E = a. R5 có A = a nên A của R3 và R4 thành a.

| | A | B | C | D | E |
|---|---|---|---|---|---|
| R3 | a | a | a | a | a |

Hàng R3 toàn a nên phân rã **không mất mát thông tin**.`},
{id: 'c6b-18', t: 'dec', n: 'Phân rã về 3NF và BCNF', min: 20, s: 'Ví dụ trong slide chương 6: phần 2 trang 17–21, phần 1 trang 43', q: `1. R(A, B, C, D, E, F, G), F = {A → B, ACD → E, EF → G}. Phân rã về 3NF không mất mát và bảo toàn phụ thuộc.

2. R(A1, A2, A3, A4, A5), F = {A1A2 → A3A4A5, A4 → A2}. Phân rã về BCNF.

3. R(C, S, Z), F = {CS → Z, Z → C}. Phân rã thành (S, Z) và (C, Z) có bảo toàn CS → Z không?`, a: `**1.**

- Tìm khóa: A, C, D, F không ở vế phải nào nên thuộc mọi khóa. ACDF⁺: B, E, rồi G, đủ cả 7. Khóa là **ACDF**.
- Mỗi phụ thuộc thành một bảng: R1(A, B), R2(A, C, D, E), R3(E, F, G).
- Chưa bảng nào chứa ACDF nên thêm R4(A, C, D, F).

Kết quả: **(A, B), (A, C, D, E), (E, F, G), (A, C, D, F)**.

**2.** Khóa là A1A2 (A1A4 cũng là khóa, vì A4 → A2). A4 → A2 vi phạm BCNF vì A4 không phải siêu khóa.

- Tách (A4, A2)
- Phần còn lại bỏ A2: (A1, A4, A3, A5)

Kết quả: **R1(A4, A2), R2(A1, A4, A3, A5)**.

**3.** Theo thuật toán trong slide, bắt đầu với result = CS:

- Với (S, Z): (CS ∩ SZ)⁺ ∩ SZ = S⁺ ∩ SZ = S, không thêm gì
- Với (C, Z): (CS ∩ CZ)⁺ ∩ CZ = C⁺ ∩ CZ = C, không thêm gì

result vẫn là CS, không chứa Z. **Không bảo toàn CS → Z**, dù phân rã không mất mát vì Z → C.`},
]);
