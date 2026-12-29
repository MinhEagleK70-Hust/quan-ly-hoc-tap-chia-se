"""Đóng gói web để đưa lên mạng: tạo thư mục site/ cạnh thư mục web/.
Cách dùng: python web/build_site.py

site/            trang web
Quản lý học tập.zip   cả thư mục trên trong một tệp, để đăng hoặc gửi cho bạn bè"""
import hashlib, pathlib, re, shutil, sys, zipfile
sys.stdout.reconfigure(encoding="utf-8")
web = pathlib.Path(__file__).resolve().parent
root, out = web.parent, web.parent / "site"
read = lambda p: p.read_text(encoding="utf-8")


if out.exists():
    assert (out / ".e16-site").exists(), "Thư mục site/ không do lệnh này tạo ra, hãy đổi tên nó trước."
    shutil.rmtree(out)
out.mkdir()
(out / ".e16-site").write_text("")
shutil.copytree(web / "css", out / "css")
shutil.copytree(web / "js", out / "js")
# Bản chia sẻ không đọc tệp dữ liệu riêng.
mine = '<script src="../du-lieu-cua-toi.js"></script>\n'
page = read(web / "index.html")
assert mine in page
page = page.replace(mine, "")
# Thêm mã phiên bản vào tên tệp để trình duyệt của bạn bè không giữ bản cũ sau mỗi lần cập nhật.
ver = lambda m: f'{m[1]}?v={hashlib.sha256((out / m[1]).read_bytes()).hexdigest()[:8]}"'
(out / "index.html").write_text(re.sub(r'((?:js|css)/[\w./-]+)(?:\?v=\w+)?"', ver, page), encoding="utf-8", newline="\n")

# Netlify và Cloudflare Pages đọc tệp này. GitHub Pages bỏ qua, không sao. noindex để Google không đưa web vào kết quả tìm kiếm.
(out / "_headers").write_text("/*\n  X-Frame-Options: DENY\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Robots-Tag: noindex\n", encoding="utf-8", newline="\n")
(out / ".nojekyll").write_text("")
with zipfile.ZipFile(root / "Quản lý học tập.zip", "w", zipfile.ZIP_DEFLATED) as z:
    for p in sorted(out.rglob("*")):
        if p.is_file() and p.name != ".e16-site":
            z.write(p, p.relative_to(out).as_posix())
size = sum(p.stat().st_size for p in out.rglob("*") if p.is_file())
print(f"Xong: site/, {size // 1024} KB, {sum(1 for p in out.rglob('*') if p.is_file())} tệp")
