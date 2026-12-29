# Kiểm chứng trước khi báo xong

Đọc lại rồi thấy ổn không phải là kiểm tra. Kiểm tra là dùng một cách khác với cách đã làm ra kết quả.

## Theo loại việc

**Mã nguồn**
- Chạy thật với đầu vào thường, rồi đầu vào rỗng, biên và sai kiểu.
- Sửa lỗi thì xác nhận lỗi có trước khi sửa và hết sau khi sửa.
- Chạy `python -X utf8 cong-cu/an_toan.py kiem-tra`. Không nới lệnh kiểm tra để cho qua.

**Giao diện**
- Mở trang và nhìn tận mắt. Xem F12 → Console có lỗi đỏ không.
- Bấm thử nút vừa làm, và mở từng trang con / bài học cụ thể, vì mở được trang ngoài chưa chắc trang trong chạy.
- Thử chữ dài, danh sách trống, màn hình thấp (`1280×576`, `1536×730`) và cửa sổ ẩn danh (người dùng mới chưa có dữ liệu).

**Bài toán, công thức, đáp án**
- Giải lại bằng cách thứ hai, hoặc thế kết quả vào đề, hoặc viết vài dòng Python tính số.
- Kiểm tra đơn vị, dấu và độ lớn có hợp lý không.
- Khác đáp án in sẵn thì xem cả hai khả năng: mình sai, hoặc tài liệu in nhầm. Ghi rõ kết luận và lý do.

**Báo cáo, tóm tắt**
- Đối chiếu từng con số, tên, ngày với nguồn.
- Câu nào không chỉ ra được nguồn thì bỏ, hoặc ghi là suy đoán.

## Tự phản biện

Trả lời ba câu trước khi báo:

1. Nếu kết quả này sai thì khả năng cao nhất là sai ở đâu? Đã xem chỗ đó chưa?
2. Có ý nào trong yêu cầu chưa làm không?
3. Có thay đổi nào người dùng không yêu cầu không?

## Báo lại

Nói đã kiểm tra bằng cách nào và ra sao, rồi nói rõ phần chưa kiểm tra được.
