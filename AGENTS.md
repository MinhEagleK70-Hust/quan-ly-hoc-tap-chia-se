# Hướng dẫn cho trợ lý lập trình (Antigravity, Gemini, Claude...)

Đọc tệp này trước, rồi đọc `web/README.md` (từng tệp mã làm gì, cách thêm từng loại nội dung). Trả lời người dùng bằng tiếng Việt, câu chữ đơn giản.

## Quy trình bắt buộc cho mọi lần sửa

Người dùng không rành kỹ thuật. Bạn tự chạy các lệnh này ở thư mục gốc, kể cả khi người dùng không nhắc.

1. **Trước khi sửa:** đối chiếu `web/` với bản sao lưu gần nhất rồi chạy `python -X utf8 cong-cu/an_toan.py sao-luu` (lệnh báo lỗi thì dừng). Vì nhiều công cụ có thể cùng sửa `web/` và `dong-goi` gói mọi thứ trong đó (kể cả phần đang làm thử), nếu trước khi sửa hoặc trước khi đóng gói thấy thay đổi không phải của mình thì dừng và hỏi.
2. **Khi sửa:** chỉ làm đúng việc được giao. Thấy chỗ khác nên sửa thì nói ra, đừng tự sửa.
3. **Sau khi sửa:** `python -X utf8 cong-cu/an_toan.py kiem-tra`. Lệnh mở mọi trang bằng Chrome ẩn, liệt kê tệp đã đổi và so mã câu hỏi với bản sao lưu.
4. **`KHÔNG ĐẠT`** thì sửa tới khi `ĐẠT`. Không sửa được thì khôi phục. Không sửa công cụ kiểm tra hay sao lưu lại giữa chừng để cho qua. Nếu lỗi báo ra đúng là điều người dùng yêu cầu thì giải thích và để người dùng quyết định.
5. **Báo lại** bằng lời đơn giản: đã sửa tệp nào, kết quả kiểm tra, và cần bấm vào đâu để xem thử.

Khôi phục: `python -X utf8 cong-cu/an_toan.py khoi-phuc <tên bản>`, hoặc `khoi-phuc goc` để về bản gốc. Hỏi người dùng trước khi chạy. Người dùng cũng tự làm được bằng cách bấm đúp `Khôi phục web.bat`. Lệnh này giữ nguyên hai tệp riêng.

Bản sao lưu nằm ở `D:\Claude\Sao lưu Quản lý học tập`. Không sửa, không xóa gì trong đó. Không sửa `cong-cu/` khi chưa được yêu cầu.

## Dự án là gì

"Quản lý học tập" là web tự học của một sinh viên năm hai ngành ET-E16, Đại học Bách khoa Hà Nội. Có thời khóa biểu, GPA và CPA, xếp môn, kế hoạch ôn thi và luyện tập. Bạn bè cùng dùng qua https://quanlyhoctap.pages.dev.

Web chỉ gồm HTML, CSS và JavaScript thuần. Không có bước build, npm, framework hay máy chủ. Mở `index.html` bằng Chrome là chạy.

| Đường dẫn | Là gì |
|---|---|
| `web/` | Mã nguồn. Chỉ sửa ở đây. |
| `web/js/study/` | Nội dung từng môn |
| `site/`, `Quản lý học tập.zip` | Do `build_site.py` tạo ra. Đừng sửa tay, lần đóng gói sau sẽ ghi đè. |
| `cong-cu/an_toan.py`, `Khôi phục web.bat` | Sao lưu, kiểm tra, khôi phục, đóng gói |
| `huong-dan-roadmap/` | Hướng dẫn và bài mẫu để làm Roadmap dạy chi tiết. Web không nạp, không đăng lên mạng |
| `du-lieu-cua-toi.js`, `sao-luu-diem-ca-nhan.json`, `lo-trinh-cua-toi.json` | Điểm, lịch và lộ trình riêng của chủ máy |

## Không được làm

1. Không đăng, gửi hay chép điểm cá nhân vào `web/`. Các tệp riêng ở bảng trên không bao giờ được lên mạng.
2. Không ghi khóa Gemini hay mật khẩu vào mã. Mỗi người tự nhập khóa của mình trong app.
3. Không tự bịa nội dung môn học. Câu hỏi và đáp án phải dựa trên tài liệu người dùng đưa, có ghi tệp và trang. Lời giải tự soạn thì ghi rõ là tự soạn. Thiếu tài liệu thì hỏi.
4. Không thêm thư viện, dịch vụ trả phí hay thứ bắt buộc phải có AI mới chạy.
5. Không đăng web khi người dùng chưa yêu cầu.
6. Không xóa tệp hay viết lại cả tệp lớn khi chỉ cần sửa một đoạn.
7. Không đưa tên hay giai điệu bài hát có bản quyền vào nhạc nền (hoặc ảnh không rõ nguồn) khi bản web sẽ đăng công khai. Nếu người dùng yêu cầu bài có bản quyền, nhắc rõ rủi ro bản quyền trước khi làm và đề xuất soạn bản mới cùng phong cách.

## Dễ làm hỏng

- **Thứ tự câu hỏi.** Kết quả học lưu theo mã câu. Mã câu trong `STUDY.quiz` tính theo vị trí, nên câu mới chỉ thêm vào cuối danh sách, không chèn giữa, không đổi thứ tự, không xóa. Với `STUDY.exam` thì giữ nguyên `id` của đề và số `n`, với `STUDY.essay` thì giữ nguyên `id`. Không đổi `id` của chủ đề.
- **Tên khóa lưu trữ.** Không đổi `e16-web`, `e16-gemini`, `e16-bg`, `e16-notebooks`, `e16-road`. Đổi là người dùng mất dữ liệu.
- **Thêm trường dữ liệu mới.** Trường mới trong `S` phải có trong `BLANK` (`store.js`) và `clean` (`courses.js`). Trường mới trong `S.study` phải có trong `cleanStudy` (`study.js`). Thiếu thì trường đó mất khi khôi phục từ tệp sao lưu.
- **Trùng tên.** Các tệp script dùng chung một không gian tên. Hai tệp cùng khai báo một `const` ngoài cùng là hỏng cả tệp nạp sau.
- **Thứ tự nạp** trong `web/index.html`: `bank.js`, các tệp môn, rồi `study.js`, `memo.js`, `lesson.js`, `allplan.js`, `app.js`.
- **Content-Security-Policy** ở đầu `web/index.html` chặn mọi địa chỉ lạ, script viết thẳng trong trang và `onclick=`. Đây là lớp bảo vệ khóa Gemini, đừng nới ra cho tiện. Giữ nguyên dòng nạp `../du-lieu-cua-toi.js`, vì `build_site.py` tìm đúng dòng đó để bỏ đi.
- **Chữ do người dùng hoặc AI viết** phải đi qua `esc()` hoặc `md()` trước khi đưa vào HTML.
- **Công thức và ký hiệu đặc biệt.** Trong chuỗi JavaScript thường phải viết `\\frac` (hoặc dùng `String.raw` như `ph1026-bai.js`), còn ký hiệu có dấu sao như `σ*`, `π*` có thể bị hiểu nhầm là chữ nghiêng và mất dấu sao. Do `tex.js` chỉ hỗ trợ một phần LaTeX, mỗi khi thêm công thức hay ký hiệu lạ đều phải mở trang xem nó hiện đúng không.
- **Ảnh cảnh nền và chế độ mở bằng tệp (`file://`).** Chỉ dùng ảnh chụp thật ngang ít nhất 2000px có nguồn (ưu tiên Unsplash có CORS), hiệu ứng nhẹ và chậm để không che mất ảnh — vì đó là gu người dùng đã chọn và ảnh 1344px bị mờ trên màn hình lớn. Lưu ý `sky.js` dùng `crossOrigin = 'anonymous'` nên ảnh lưu cục bộ sẽ bị chặn khi mở `file://` (mất nền động và kẹt tự đổi cảnh); nếu buộc phải dùng ảnh cục bộ thì phải xử lý riêng cho `file://`.
- **Âm lượng nhạc nền (`sound.js`).** Khi thêm bài mới, đo và cân bằng âm lượng (RMS/peak) tương đương các bài sẵn có để phát chế độ *Lần lượt* không bị bài to bài nhỏ.
- **Đồng bộ `web/README.md`.** Khi thêm người học (`WHO`), cảnh mới, kiểu bài nhạc hay cấu trúc mới mà `web/README.md` đang liệt kê, cập nhật luôn `web/README.md`.
- Lưu tệp bằng UTF-8.

## Thêm một môn vào Kế hoạch và Luyện tập

1. Đọc hết tài liệu, liệt kê chủ đề và số trang, đưa người dùng xem trước khi soạn.
2. Chọn mẫu gần nhất:
   - Có trắc nghiệm và bài làm tay: `ac2040e.js` và `ac2040e-tuluan.js`
   - Có đề cũ: các tệp `et2101e-*.js`
   - Giữ trắc nghiệm, tự luận, đề và thêm bài học có hình: cờ `rd: 1`, các tệp `ac2040e-lythuyet.js`, `ac2040e-hinh.js`, `ve.js`
   - Học thuộc: `ssh1111.js`
   - Học lại từ đầu, nhiều công thức: các tệp `ph1026*.js`
3. Tạo tệp mới trong `web/js/study/`. Mã môn phải có trong `curriculum.js`. Môn của Minh Nê thì mã bắt đầu bằng `MN`, thêm `who: 'mn'`, không cần có trong `curriculum.js`.
4. Thêm thẻ script vào `web/index.html`, trước `study.js`.
5. Thêm thư mục tài liệu vào `window.SLIDES` trong `du-lieu-cua-toi.js` để nút mở slide chạy được. Giữ nguyên phần điểm và lịch.
6. Kiểm tra theo mục bên dưới, rồi báo người dùng xem thử ở Luyện tập.

Mẫu tối thiểu:

```js
STUDY.add('ET2060E', {
  name: 'Tín hiệu và hệ thống',
  files: { c1: ['ten-tep.pdf', 40] },            // mã: [tên tệp, số trang]
  topics: [{ id: 'lti', n: 'Hệ LTI', read: [[['c1', 5, 20]]] }],
});
STUDY.quiz('ET2060E', 'lti', [
  { q: `Câu hỏi?`, a: ['A', 'B', 'C', 'D'], k: 1, e: `Vì sao B đúng.`, r: ['c1', 7, 8] }, // k đếm từ 0, chỉ một đáp án đúng
]);
```

## Xem tận mắt sau khi sửa

Lệnh `kiem-tra` báo ĐẠT chưa phải là xong vì chỉ mở các trang chính, không mở từng bài học và không đánh giá được giao diện. Từng có bài học bị hỏng mà lệnh vẫn báo ĐẠT, nên luôn làm thêm:

1. Đổi số sau `?v=` ở mọi chỗ trong `web/index.html`.
2. Ở thư mục gốc, chạy `python -m http.server 8767 --bind 127.0.0.1` rồi mở http://127.0.0.1:8767/web/index.html. Nút mở slide chỉ hiện khi mở bằng tệp.
3. Bấm F12, tab Console không được có lỗi đỏ.
4. Mở trang vừa sửa, Trang chủ, Kế hoạch, Luyện tập; nếu sửa bài học, hình hay hàm dùng chung thì phải mở hết các bài liên quan (môn mới làm thử vài câu và một bài tự luận).
5. Nếu có sửa ảnh cảnh, nền động hoặc đường dẫn tệp cục bộ, mở thử trực tiếp `web/index.html` bằng tệp (`file://`) để chắc chắn không lỗi CORS hay kẹt tự đổi cảnh (vì `an_toan.py kiem-tra` chỉ chạy qua `127.0.0.1`).
6. **Màn hình thấp:** sửa giao diện thì thử ở cỡ `1280×576` và `1536×730`, chắc chắn cuộn được tới hết nội dung. Máy phóng to 150% từng bị cắt mất nửa dưới Trang chủ mà không cuộn được.
7. **Người dùng mới:** thử cả khi có dữ liệu của chủ máy và khi trống hoàn toàn (cửa sổ ẩn danh). Bạn bè mở link web không có sẵn thời khóa biểu, điểm hay môn học.

Dữ liệu gắn với địa chỉ, nên thử ở localhost không đụng tới dữ liệu ở bản mở bằng tệp hay ở link web. Báo đúng những gì đã thử, chưa thử thì nói là chưa thử.

## Đăng bản mới (khi người dùng yêu cầu)

1. Chạy `python -X utf8 cong-cu/an_toan.py dong-goi`. Lệnh này kiểm tra lại, tạo tệp zip và xem trong zip có tệp riêng không. Không đạt thì không có zip mới, đừng đăng zip cũ.
2. Trong Cloudflare, vào Workers & Pages, dự án `quanlyhoctap`, Create a new deployment, Production, kéo tệp zip vào. Người dùng tự đăng nhập.
3. Sau khi đăng, mở https://quanlyhoctap.pages.dev và thử đúng chỗ vừa sửa. Phút đầu Cloudflare có thể còn trả tệp cũ, nên chờ rồi tải lại trước khi kết luận.

Chỉ đăng tệp zip hoặc `site/`, không đăng thư mục cha. Lỡ đăng bản lỗi thì vào Deployments của dự án, chọn bản cũ rồi bấm Rollback.

## Người dùng đã chốt, đừng tự đổi

- Giao diện kính mờ trên nền ảnh, phông chữ, màu và thanh bên trái. Chỉ Trang chủ có nền động. Âm thanh luôn tắt khi mở trang. Web chỉ làm cho máy tính.
- Trang Notebook và Ghi chú tạm ẩn.
- Trang Roadmap: lộ trình riêng chỉ chủ máy thấy, nằm ở `window.ROAD` trong `du-lieu-cua-toi.js`. Người khác chỉ thấy link roadmap.sh. Không chép nội dung lộ trình vào `web/`. Ở web chung, chủ máy tự nạp tệp `lo-trinh-cua-toi.json` tại `#roadmap/rieng`, tệp lưu trong trình duyệt. Sửa `window.ROAD` xong thì mở bản trên máy ở `#roadmap/rieng`, tải tệp mới rồi nạp lại.
- Điểm do người dùng tự nhập. Không làm phần nhập chương trình học từ PDF.
- Mức thuộc bài ở Cơ sở dữ liệu và DSA: 5 câu đúng 60%, 8 câu đúng 80%, rồi hai ngày khác nhau kèm một bài tự luận, 7 ngày không ôn thì tụt mức.
- Trang To-do list (người dùng đổi tên ngày 28/12/2026, trước là Kế hoạch & nhắc việc): người dùng tự ghi việc (tên in đậm, chi tiết bên dưới), không hiện số phút, số giờ học. Lịch chung và kế hoạch chia theo phút đang ẩn.
- Người khác không thấy sẵn môn ET-E16. Họ tự thêm môn hoặc nhập chương trình từ Excel, Word, eHUST. Nhập xong không tự xếp môn vào kỳ, người dùng tự xếp. Không hỏi ngành khi mở web lần đầu.
- Triết: học thuộc theo dàn ý và từ khóa, không bắt gõ bài luận.
- Vật lý II: mục tiêu 3 điểm, ưu tiên phần dễ. Đề luyện theo đề 2025.1, đáp án lý thuyết tối đa 5 dòng mỗi phần, có tiếng Việt và tiếng Anh.
- Cơ sở dữ liệu chỉ lấy lý thuyết và bài tập, không lấy bài tập lớn.
- Môn của Minh Nê chỉ hiện ở Luyện tập.
- Các trang Luyện tập của Tiến Minh và Thùy Dung có nút Tiếng Anh, trừ Triết. Sửa hay thêm chữ ở đó thì thêm bản dịch, cách làm ở `web/README.md`.

## Còn dở (26/12/2026)

- **Roadmap dạy chi tiết, chưa làm** (người dùng nêu ngày 28/12/2026, làm sau khi thi xong): dạy thẳng kiến thức từng chặng trong app, có mô phỏng thuật toán, kèm dự án nhỏ theo chặng, hướng AI/ML engineer và computer vision engineer. Bóng đá chỉ là sở thích, không lấy làm chủ đề chung. Trước khi làm phải đọc `huong-dan-roadmap/HUONG-DAN.md` và `huong-dan-roadmap/bai-mau.js`, làm từng việc một theo đó.
- Tín hiệu và hệ thống (ET2060E) đã có nội dung, soạn từ `D:\Claude\ET2060E` (slide tiếng Việt, đề cuối kỳ 20162 đến 20251, đề giữa kỳ). Phần thông tin số (slide chương 7, trang 15 đến 30) cố ý bỏ vì 9 đề cuối kỳ không hỏi. Có 13 bài học lý thuyết và 9 đề cuối kỳ dạng tự luận. Người dùng yêu cầu bỏ trắc nghiệm ở môn này vì thi tự luận: câu cũ được ẩn bằng cờ `wr: 1`, không xóa, đừng bật lại. Thư mục `D:\Tín hiệu hệ thống` là báo cáo và mã của bài tập lớn, không phải tài liệu ôn thi.
- Cơ sở dữ liệu và Cấu trúc dữ liệu có thêm Lộ trình (13 bài mỗi môn) và Cần nhớ. Người dùng yêu cầu giữ nguyên câu hỏi, tự luận, đề thi của hai môn này.
- Cấu trúc dữ liệu có thêm tab Mô phỏng (46 bài chạy code từng bước) và Tự nhập code. Phần này không dùng AI. App chưa hiểu map, set, kế thừa, nạp chồng toán tử, lambda, đọc tệp. Cách thêm bài nằm trong `web/README.md`.
- Cấu trúc dữ liệu và thuật toán (Minh Nê) cũng có tab Mô phỏng, 50 bài theo bài giảng `SOICT_LectureNote_NhomCM_CTDL_TT.pdf`. Câu hỏi, tự luận và đề của môn này không đổi.
- Tính toán khoa học (Minh Nê, `MNTTKH`) thêm ngày 27/12/2026, soạn từ slide trong `D:\Claude\tài liệu minh nê`: 14 chặng, bỏ chương Matlab theo ý người dùng. Có tab Điền bảng vì thầy cho điền số vào bảng. Ba môn của Minh Nê (trừ Kinh tế chính trị) có Lộ trình và Cần nhớ. Chỗ slide, giáo trình in nhầm được ghi ngay trong bài học.
- Bắp Thùy Dung: đã có Cơ học vật liệu (`BDCHVL`), Lộ trình chia 8 phần theo 8 file chapter của thầy, có thêm 60 bài từ sách Mechanics of Materials. Dung dặn giữ đúng cách giải trong ví dụ của slide, vì thầy coi cách giải lạ là dùng AI. Đề bài lấy từ sách thì viết lại bằng lời của app và tự vẽ hình, không chép nguyên văn hay hình của sách. Công thức nào cũng phải có chú thích nghĩa và đơn vị của từng ký hiệu (`bd-chvl-kyhieu.js`), áp dụng cả cho các môn làm sau của Dung. Nhiệt động học (`BDNDH`) thêm ngày 27/12/2026, 10 phần theo chương của thầy, đã đăng lên web cùng ngày. Động lực học phân tích (`BDDLH`), Kỹ thuật thủy khí (`BDKTTK`), Hóa học đại cương (`BDHHDC`) đã làm xong ngày 28/12/2026; tài liệu ở `D:\Claude\Tài liệu Dung`. Người dùng dặn không đọc các quyển sách dày trong thư mục đó. Riêng sách Hóa (Chang, Chemistry 14e) người dùng đã nhờ dùng ngày 28/12/2026 để bổ sung phần không có slide và thêm 57 bài tập.
- Kinh tế chính trị (Minh Nê): đề cương thiếu đáp án câu 7 đến 13 và câu 21, chưa biết cấu trúc đề.
- Bốn môn của Minh Nê và Cơ sở dữ liệu chưa có đề cũ.
- Trợ lý Gemini trong app mới thử với Gemini giả, chưa xác nhận với khóa thật. Tên model nằm ở `MODELS` trong `gemini.js`.
