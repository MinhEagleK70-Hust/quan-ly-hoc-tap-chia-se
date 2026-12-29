# Hướng dẫn bắt buộc cho trợ lý AI (Claude Code, Antigravity, Cursor, Codex...)

Trước khi sửa bất kỳ tệp nào trong dự án **Quản lý học tập**, hãy đọc theo đúng thứ tự:

1. `AGENTS.md` — quy trình bắt buộc (sao lưu, kiểm tra bằng Chrome ẩn, đóng gói), các quy tắc cấm vi phạm, những chỗ dễ làm hỏng và các thiết kế đã chốt.
2. `web/README.md` — bản đồ mã nguồn: từng tệp làm gì, thứ tự nạp script và cách thêm từng loại nội dung.

## Khi làm từng loại việc, đọc thêm hướng dẫn trong `huong-dan-ai/`

- Gỡ lỗi, trang trắng, chạy sai kết quả: `huong-dan-ai/go-loi.md`
- Việc lớn đụng nhiều tệp hoặc thêm tính năng mới: `huong-dan-ai/viec-lon.md`
- Trước khi báo xong: `huong-dan-ai/kiem-chung.md`
- Thêm môn học, soạn bài học, câu hỏi, đề luyện: `huong-dan-ai/soan-mon-on-thi.md`
- Sửa hoặc làm giao diện web: `huong-dan-ai/lam-web.md`

## Tóm tắt nhanh các luật không được phá

- **Luôn sao lưu trước khi sửa và kiểm tra sau khi sửa** bằng:
  - `python -X utf8 cong-cu/an_toan.py sao-luu`
  - `python -X utf8 cong-cu/an_toan.py kiem-tra`
- **Không đổi thứ tự câu hỏi cũ** trong `STUDY.quiz`, không đổi `id` của chủ đề, bài tự luận, đề thi và bài mô phỏng; câu mới chỉ thêm vào cuối danh sách.
- **Không đổi tên khóa lưu trữ** (`e16-web`, `e16-gemini`, `e16-bg`, `e16-notebooks`, `e16-road`, `e16-lang`, `e16-canh`).
- **Không nới Content-Security-Policy** ở đầu `web/index.html`, không ghi khóa API hay dữ liệu cá nhân vào `web/`.
- **Web chạy bằng HTML, CSS, JavaScript thuần** — không thêm npm, framework hay bước build phức tạp.
- **Hỏi người dùng trước** khi xóa tệp, ghi đè dữ liệu, đổi thiết kế đã chốt, hoặc đăng web lên mạng.
