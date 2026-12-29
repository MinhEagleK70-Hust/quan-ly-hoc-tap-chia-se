# Làm việc lớn

Dùng khi yêu cầu đụng nhiều tệp, thêm tính năng mới, làm lại giao diện hoặc thêm môn học mới.

## 1. Xác định thế nào là xong

Viết một hoặc hai câu mô tả kết quả người dùng sẽ nhìn thấy, kiểm tra được. "Bấm nút Tiếng Anh thì mọi dòng trong bài đổi sang tiếng Anh" dùng được. "Cải thiện phần ngôn ngữ" thì không.

## 2. Xem hiện trạng

- Đọc `AGENTS.md`, `web/README.md`, rồi các tệp liên quan. Tìm một phần tương tự đã có để làm theo.
- Ghi ra những gì không được làm hỏng: dữ liệu người dùng, tên khóa lưu trữ, thứ tự câu hỏi, giao diện đã chốt.

## 3. Chọn hướng

- Nghĩ ra ít nhất hai cách. So sánh theo: công sức, rủi ro làm hỏng cái cũ, có dễ đổi ý về sau không.
- Chọn một cách và nói lý do trong một câu.
- Dừng lại hỏi người dùng khi lựa chọn ảnh hưởng đến thứ họ nhìn thấy hoặc khó đảo ngược. Đưa mẫu nhỏ hoặc danh sách mục để họ duyệt trước khi làm hết.

## 4. Chia bước

- Mỗi bước kết thúc ở trạng thái chạy được và kiểm tra được.
- Làm phần rủi ro nhất trước. Nếu nó hỏng thì cả kế hoạch phải đổi, nên cần biết sớm.
- Làm trọn một đường từ đầu đến cuối cho một trường hợp, rồi mới nhân ra. Ví dụ: xong hẳn một bài học rồi mới soạn 12 bài còn lại.

## 5. Làm

- Sao lưu (`python -X utf8 cong-cu/an_toan.py sao-luu`) hoặc commit Git trước khi bắt đầu.
- Kiểm tra sau mỗi bước, không dồn đến cuối.
- Phát hiện kế hoạch sai thì sửa kế hoạch và báo người dùng, đừng cố làm theo bản cũ.
- Việc lặp lại trên nhiều mục thì viết script, đừng sửa tay từng cái.

## 6. Kết thúc

- Làm theo `huong-dan-ai/kiem-chung.md`.
- So lại với câu ở bước 1 và từng ý trong yêu cầu ban đầu, xem có sót ý nào.
- Quyết định nào người sau cần biết thì ghi vào `AGENTS.md`, kèm lý do và ngày.
