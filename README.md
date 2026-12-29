# Quản lý học tập

Ứng dụng web tự học chạy hoàn toàn bằng HTML, CSS và JavaScript thuần (không cần cài npm, framework hay máy chủ). Hỗ trợ thời khóa biểu, tính GPA/CPA, xếp môn học, To-do list, luyện tập và ôn thi nhiều môn đại học.

- Bản web đang chạy: https://quanlyhoctap.pages.dev

## Cách mở chạy thử trên máy

- **Cách đơn giản:** mở tệp `index.html` (hoặc `web/index.html`) bằng Chrome hoặc Edge.
- **Chạy qua máy chủ cục bộ** (khuyên dùng khi sửa mã):
  ```bash
  python -m http.server 8767 --bind 127.0.0.1
  ```
  Sau đó mở http://127.0.0.1:8767/web/index.html.

## Cấu trúc thư mục

| Đường dẫn | Mục đích |
|---|---|
| `web/` | Toàn bộ mã nguồn web (HTML, CSS, JS). Chỉ sửa mã web ở đây. |
| `web/js/study/` | Nội dung ôn thi từng môn (lý thuyết, câu hỏi, tự luận, hình vẽ, mô phỏng). |
| `web/README.md` | Giải thích chi tiết từng tệp mã và cách thêm môn học / tính năng. |
| `AGENTS.md` & `CLAUDE.md` | Quy tắc bắt buộc cho trợ lý AI khi chỉnh sửa dự án. |
| `huong-dan-ai/` | Các quy trình chi tiết cho AI (gỡ lỗi, soạn môn, kiểm chứng, làm web, việc lớn). |
| `cong-cu/an_toan.py` | Công cụ tự động sao lưu, kiểm tra lỗi bằng Chrome ẩn, khôi phục và đóng gói. |

## Dùng với trợ lý AI (Claude Code, Antigravity, Cursor, Codex...)

Khi nhờ AI chỉnh sửa hoặc thêm môn học, hãy nhắn câu mở đầu:

> Đọc `AGENTS.md`, `web/README.md` và các hướng dẫn liên quan trong `huong-dan-ai/` trước khi làm. Tuân thủ đúng quy trình sao lưu và kiểm tra.

## Kiểm tra an toàn và đóng gói bản đăng web

Chạy tại thư mục gốc của dự án (cần Python 3 và Chrome hoặc Edge):

```bash
# 1. Sao lưu trước khi sửa
python -X utf8 cong-cu/an_toan.py sao-luu

# 2. Kiểm tra lỗi toàn bộ trang bằng Chrome ẩn sau khi sửa
python -X utf8 cong-cu/an_toan.py kiem-tra

# 3. Đóng gói ra thư mục site/ và tệp zip sạch để đăng lên Cloudflare Pages / Netlify
python -X utf8 cong-cu/an_toan.py dong-goi
```

Muốn khôi phục lại bản trước khi sửa: bấm đúp `Khôi phục web.bat` hoặc chạy `python -X utf8 cong-cu/an_toan.py khoi-phuc`.

> **Lưu ý bảo mật:** Điểm số, thời khóa biểu và khóa Gemini được lưu riêng trong trình duyệt của từng người dùng. Không ghi khóa API hay dữ liệu điểm cá nhân vào trong `web/`.
