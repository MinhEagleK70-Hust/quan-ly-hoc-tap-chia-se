# Gỡ lỗi

Mục tiêu là giải thích được vì sao lỗi xảy ra, rồi mới sửa. Sửa mà không giải thích được thì lỗi thường quay lại ở chỗ khác.

## 1. Làm lỗi xảy ra lại

- Chạy đúng thao tác gây lỗi và đọc hết thông báo, nhất là dòng đầu tiên. Các dòng sau thường chỉ là hậu quả.
- Ghi lại: đầu vào nào, mong đợi gì, thực tế ra gì.
- Không làm lại được thì đừng sửa mò. Thêm chỗ in giá trị, hoặc hỏi người dùng đúng một thông tin còn thiếu.

## 2. Thu hẹp

- Chia đôi: kiểm tra giá trị ở giữa đường đi của dữ liệu. Đúng thì lỗi ở nửa sau, sai thì lỗi ở nửa trước. Lặp lại.
- Trước đó còn chạy được thì xem đã đổi gì từ lúc đó.
- Rút đầu vào xuống nhỏ nhất mà vẫn còn lỗi.

## 3. Nêu giả thuyết rồi thử bác bỏ

- Viết một câu: "Lỗi xảy ra vì X, nên nếu làm Y sẽ thấy Z."
- Chạy Y. Không thấy Z thì giả thuyết sai, bỏ hẳn nó và bỏ luôn thay đổi đã làm để thử.
- Mỗi lần chỉ đổi một thứ.
- Bí thì kiểm tra những điều đang tin mà chưa xem: có đang chạy đúng tệp vừa sửa không, trình duyệt có giữ bản cũ không, dữ liệu có đúng dạng không, có đúng phiên bản không.

## 4. Sửa ở gốc

- Sửa nơi giá trị sai sinh ra, không phải nơi nó làm chương trình dừng. Thêm `if (x == null) return` để hết báo lỗi thường chỉ là giấu lỗi.
- Tìm xem cùng kiểu sai có ở chỗ khác không. Có thì báo người dùng.

## 5. Xác nhận

- Chạy lại đúng thao tác ở bước 1.
- Thử thêm trường hợp gần đó: rỗng, một phần tử, giá trị lớn nhất, trùng nhau.
- Chạy lại phần kiểm tra sẵn có của dự án (`python -X utf8 cong-cu/an_toan.py kiem-tra`).
- Xóa các dòng in tạm.

## Báo lại

Ba ý: nguyên nhân là gì, đã sửa ở đâu, đã thử thế nào. Chưa chắc nguyên nhân thì nói là chưa chắc.

## Lỗi hay gặp trên Windows và web tĩnh

- Python in hoặc đọc tiếng Việt bị lỗi trên Windows: chạy `python -X utf8`, mở tệp với `encoding='utf-8'`.
- `pdftotext` không mở được đường dẫn có dấu: chép tệp sang đường dẫn không dấu trước.
- Web vừa đăng vẫn hiện bản cũ: Cloudflare Pages có thể trả tệp cũ khoảng một phút, chờ rồi tải lại trước khi kết luận.
- Mở qua localhost bị trình duyệt lưu cache bản cũ: tăng số sau `?v=` trong `web/index.html`.
- C/C++ (khi đối chiếu bài mô phỏng): kiểm tra đọc quá mảng, quên `NULL`, nhầm `=` với `==`, lệch chỉ số 0 và 1; biên dịch với `-Wall -Wextra -g`.
