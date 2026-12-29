# Làm và sửa giao diện web

Khi sửa web đã có, giữ đúng phong cách của nó, đọc `AGENTS.md` và tệp CSS trước. Mục 2 và 3 chỉ dùng khi người dùng yêu cầu làm lại giao diện hoặc tạo trang mới hẳn.

## 1. Biết trang để làm gì

Trả lời trước khi viết mã:

- Ai mở trang, trên máy tính hay điện thoại, đang cần gì?
- Việc chính trên trang là gì? Việc đó phải thấy ngay khi mở.
- Nội dung thật là gì? Dùng chữ, tên và số thật ngay từ đầu. Chữ giả che mất lỗi bố cục.

## 2. Chọn hướng thiết kế

Trang trông "giống AI làm" thường vì không chọn hướng rõ: nền tím chuyển màu, ba thẻ giống nhau một hàng, biểu tượng cảm xúc làm icon, khẩu hiệu chung chung, mọi thứ đều căn giữa và đổ bóng.

- Viết một câu tả cảm giác muốn có, lấy từ chính chủ đề.
- Chọn **một** điểm nhấn đáng nhớ: một tấm ảnh, một kiểu chữ, một hình minh họa động. Mọi thứ còn lại giữ yên lặng.
- Chưa có hướng rõ thì làm 2 đến 3 mẫu khác hẳn nhau cho phần đầu trang và để người dùng chọn trước khi làm cả web.

Phong cách đã chốt của web Quản lý học tập: ảnh thật (kiến trúc, phong cảnh), thẻ kính mờ bo góc, tông ấm, chuyển động chậm và nhẹ. Trang để đọc thì nền phải yên, khung chữ sáng rõ hơn nền.

## 3. Đặt hệ thống trước, trang sau

Khai báo bằng biến CSS ở `:root`, rồi chỉ dùng biến:

- **Màu:** nền, chữ chính, chữ phụ, đường kẻ, một màu nhấn. Màu đỏ, vàng, xanh lá để dành cho trạng thái.
- **Chữ:** tối đa hai phông, hỗ trợ đầy đủ tiếng Việt (thử với chuỗi có đủ dấu: `ă â đ ê ô ơ ư ặ ễ ợ`). Khoảng 5 cỡ chữ, chênh nhau rõ rệt. Chữ đọc 15 đến 18px, giãn dòng 1,5 đến 1,7, dòng dài 60 đến 75 ký tự.
- **Khoảng cách:** một thang nhất quán (ví dụ 4, 8, 12, 16, 24, 40, 64).
- **Bo góc và bóng:** một hoặc hai mức.

## 4. Công nghệ và an toàn

- Giữ nguyên HTML, CSS, JavaScript thuần: mở là chạy, dễ sửa, dễ đăng.
- Chia tệp theo chức năng. Dữ liệu để riêng khỏi phần vẽ giao diện.
- Khóa API không bao giờ nằm trong mã chạy trên trình duyệt.
- Chữ do người dùng hoặc AI viết đưa vào HTML phải qua `esc()` hoặc `md()` (hoặc `textContent`).
- Dữ liệu trong `localStorage` có thể mất nên luôn giữ nút xuất và nhập tệp sao lưu.
- Ảnh và nhạc nền: kiểm tra quyền sử dụng, nén gọn, ghi nguồn nếu cần.

## 5. Khi viết giao diện

- Dùng đúng thẻ: `button` để làm một việc, `a` để đi tới trang khác, `label` cho ô nhập, một `h1` mỗi trang.
- Mỗi phần tử bấm được có đủ trạng thái: thường, rê chuột, nhấn, chọn bằng phím Tab, bị khóa.
- Mỗi vùng dữ liệu có đủ trường hợp: đang tải, trống, lỗi, rất nhiều. Trang trống phải chỉ người dùng làm gì tiếp.
- Bố cục bằng grid và flex, dùng `gap`, `minmax()`, `clamp()`. Tránh đặt cứng chiều cao cho khung chứa chữ.
- Chuyển động 150 đến 300ms, chỉ đổi `transform` và `opacity`, và tắt khi máy bật `prefers-reduced-motion`.
- Chữ trên nút nói đúng việc sẽ xảy ra: "Lưu điểm" thay cho "Xác nhận". Báo lỗi nói cách sửa.

## 6. Nhìn tận mắt

Mở trang và kiểm tra trực tiếp. Đọc mã không thay được bước này.

1. Thử các cỡ màn hình thấp (`1280×576`, `1536×730`) và rộng (`1440×900`): không mất nội dung, cuộn được tới cuối.
2. Tương phản chữ với nền ít nhất 4,5:1, kiểm tra cả chỗ chữ nằm trên ảnh.
3. Thử tên dài, danh sách trống, 100 mục, số âm.
4. Console không có lỗi đỏ, tab Network không có tệp nào lỗi 404.
5. Thử cả ở cửa sổ ẩn danh (người dùng mới trống dữ liệu).

## 7. Đăng web

Chỉ đăng khi người dùng yêu cầu. Trước khi đăng: đảm bảo không có khóa API, điểm số hay tệp riêng tư trong bản xuất bản. Sau khi đăng: mở link ở cửa sổ ẩn danh và thử việc chính.
