"""Giữ an toàn cho web Quản lý học tập. Chạy ở thư mục gốc của dự án:

python -X utf8 cong-cu/an_toan.py sao-luu     chép dự án ra thư mục sao lưu, làm trước khi sửa
python -X utf8 cong-cu/an_toan.py kiem-tra    mở thử mọi trang bằng Chrome ẩn, so với bản sao lưu gần nhất
python -X utf8 cong-cu/an_toan.py khoi-phuc   đưa mã web về một bản sao lưu (thêm "goc" hoặc tên bản để khỏi hỏi)
python -X utf8 cong-cu/an_toan.py dong-goi    kiểm tra, rồi tạo tệp zip để đăng"""
import datetime, filecmp, functools, http.server, json, os, pathlib, re, shutil, stat, subprocess, sys, tempfile, threading, zipfile
from concurrent.futures import ThreadPoolExecutor

sys.stdout.reconfigure(encoding="utf-8")
ROOT = pathlib.Path(__file__).resolve().parent.parent
STORE = ROOT.parent / "Sao lưu Quản lý học tập"
FIRST = "BAN-GOC"
SKIP = {"site", "__pycache__", ".git"}          # site/ và zip tạo lại được
PRIVATE = ["du-lieu-cua-toi.js", "sao-luu-diem-ca-nhan.json"]
CODE = ["web", "cong-cu", "AGENTS.md", "index.html"]   # phần được khôi phục


def files(base, only=None):
    out = {}
    for d, dirs, names in os.walk(base):
        dirs[:] = [x for x in dirs if x not in SKIP]
        for n in names:
            p = pathlib.Path(d) / n
            r = p.relative_to(base).as_posix()
            if not n.endswith(".zip") and (only is None or r.split("/")[0] in only):
                out[r] = p
    return out


def changes(old, new, only=None):
    a, b = files(old, only), files(new, only)
    return (sorted(b.keys() - a.keys()), sorted(a.keys() - b.keys()),
            sorted(k for k in a.keys() & b.keys() if not filecmp.cmp(a[k], b[k], shallow=False)))


def backups():
    """Bản gốc đứng đầu, rồi từ cũ tới mới."""
    L = sorted((p for p in STORE.iterdir() if p.is_dir() and not p.name.startswith("dang-chep")), key=lambda p: p.name) if STORE.exists() else []
    return sorted(L, key=lambda p: p.name != FIRST)


def mark(p):
    """Ghi nhớ bản dùng để so sánh khi kiểm tra: bản vừa sao lưu, hoặc bản vừa khôi phục về."""
    (STORE / "ban-so-sanh.txt").write_text(p.name, encoding="utf-8")


def base_of(L):
    f = STORE / "ban-so-sanh.txt"
    n = f.read_text(encoding="utf-8").strip() if f.exists() else ""
    return next((p for p in L if p.name == n), L[-1])


def backup():
    L = backups()
    if L and not any(changes(L[-1], ROOT)):
        print(f"Chưa có gì thay đổi so với bản sao lưu mới nhất: {L[-1].name}")
        mark(L[-1])
        return L[-1]
    name = datetime.datetime.now().strftime("%Y-%m-%d_%H%M%S") if L else FIRST
    tmp = STORE / f"dang-chep-{name}"
    for r, p in files(ROOT).items():
        (tmp / r).parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(p, tmp / r)
    assert not any(changes(tmp, ROOT)), "Bản sao không khớp, hãy chạy lại."
    dst = tmp.rename(STORE / name)
    if name == FIRST:
        for p in files(dst).values():
            p.chmod(stat.S_IREAD)
    mark(dst)
    print(f"Đã sao lưu: {dst}")
    return dst


PROBE_HEAD = """const __E = []; addEventListener('error', e => __E.push(e.message ? `${e.message} (${(e.filename || '').split('/').pop()} dòng ${e.lineno})` : `Không tải được ${e.target.src || e.target.href}`), true);
addEventListener('unhandledrejection', e => __E.push('Lỗi: ' + (e.reason?.message || e.reason)));
addEventListener('securitypolicyviolation', e => __E.push(`Bị chặn bởi Content-Security-Policy: ${e.blockedURI} (${e.violatedDirective})`));"""
PROBE_END = """(async () => {
  const out = { err: __E, pages: 0, ids: {} }, nap = t => new Promise(r => setTimeout(r, t));
  try {
    const C = Object.values(STUDY.c), H = [...NAV.map(n => n[0]), ...C.map(c => 'practice/' + c.id), ...C.filter(c => whoOf(c.id) === 'tm').map(c => 'plan/' + c.id)];
    for (const h of H) { const n = __E.length; location.hash = '#' + h; await nap(120); for (let i = n; i < __E.length; i++) __E[i] = `Trang ${h}: ${__E[i]}`; if (!document.querySelector('#main').children.length) __E.push(`Trang ${h}: trống`); out.pages++; }
    for (const c of C) {
      const T = new Set(c.topics.map(t => t.id)), P = (k, v) => { if (k in out.ids) __E.push(`Trùng mã: ${k}`); out.ids[k] = v; };
      for (const t of c.topics) P(`${c.id} chủ đề ${t.id}`, '');
      for (const q of c.qs) { P(`${c.id} câu ${q.id}`, q.q); if (!T.has(q.t)) __E.push(`${c.id} câu ${q.id}: chủ đề "${q.t}" không có`); if (!(Number.isInteger(q.k) && q.a?.[q.k] != null)) __E.push(`${c.id} câu ${q.id}: đáp án k không hợp lệ`); }
      for (const e of c.essays) P(`${c.id} tự luận ${e.id}`, '');
    }
  } catch (e) { __E.push('Web không chạy được: ' + e.message); }
  await fetch('/__ket-qua', { method: 'POST', body: JSON.stringify(out) });
})();"""


def browser():
    for v in ("PROGRAMFILES", "PROGRAMFILES(X86)", "LOCALAPPDATA"):
        for t in ("Google/Chrome/Application/chrome.exe", "Microsoft/Edge/Application/msedge.exe"):
            p = pathlib.Path(os.environ.get(v, "?")) / t
            if p.exists():
                return str(p)
    sys.exit("LỖI: không tìm thấy Chrome hoặc Edge để mở thử web.")


def probe(base):
    """Mở web trong một Chrome ẩn, hồ sơ tạm, nên không đụng tới dữ liệu thật trong trình duyệt."""
    got, done = {}, threading.Event()

    class H(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
        def reply(self, body, kind):
            self.send_response(200); self.send_header("Content-Type", kind + "; charset=utf-8"); self.send_header("Content-Length", str(len(body))); self.end_headers(); self.wfile.write(body)
        def do_GET(self):
            u = self.path.split("?")[0]
            if u == "/web/index.html":
                h = (base / "web/index.html").read_text(encoding="utf-8").replace("connect-src ", "connect-src 'self' ", 1)
                h = h.replace("<link", '<script src="/__dau.js"></script><link', 1).replace("</body>", '<script src="/__cuoi.js"></script></body>')
                return self.reply(h.encode(), "text/html")
            if u in ("/__dau.js", "/__cuoi.js"):
                return self.reply((PROBE_HEAD if u == "/__dau.js" else PROBE_END).encode(), "text/javascript")
            if u == "/favicon.ico":
                return self.reply(b"", "image/x-icon")
            super().do_GET()
        def do_POST(self):
            got.update(json.loads(self.rfile.read(int(self.headers["Content-Length"])))); self.reply(b"ok", "text/plain"); done.set()

    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(H, directory=str(base)))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    prof = tempfile.mkdtemp(prefix="qlht-")
    pr = subprocess.Popen([browser(), "--headless=new", "--disable-gpu", "--mute-audio", "--no-first-run", "--window-size=1440,900", f"--user-data-dir={prof}", f"http://127.0.0.1:{srv.server_port}/web/index.html"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    try:
        done.wait(50)
    finally:
        pr.terminate(); pr.wait(10); srv.shutdown(); srv.server_close(); shutil.rmtree(prof, ignore_errors=True)
    return got or {"err": ["Web không mở được trong 50 giây"], "pages": 0, "ids": {}}


def check():
    L, bad, note = backups(), [], []
    if not L:
        sys.exit("LỖI: chưa có bản sao lưu nào. Chạy sao-luu trước.")
    old = base_of(L)
    new, gone, diff = changes(old, ROOT)
    print(f"So với bản sao lưu {old.name}:")
    for t, x in (("Thêm", new), ("Mất", gone), ("Sửa", diff)):
        for f in x:
            print(f"  {t}: {f}")
    if not (new or gone or diff):
        print("  Không có tệp nào thay đổi")
    bad += [f"Mất tệp riêng {f}" for f in PRIVATE if not (ROOT / f).exists()]
    page = (ROOT / "web/index.html").read_text(encoding="utf-8")
    csp = lambda b: re.search(r'Content-Security-Policy" content="([^"]*)"', (b / "web/index.html").read_text(encoding="utf-8"))
    a, b = csp(old), csp(ROOT)
    if not b or (a and a[1] != b[1]):
        bad.append("Dòng Content-Security-Policy trong web/index.html đã bị đổi. Đây là lớp bảo vệ khóa Gemini.")
    if '<script src="../du-lieu-cua-toi.js"></script>\n' not in page:
        bad.append("web/index.html thiếu dòng nạp ../du-lieu-cua-toi.js")
    for r, p in files(ROOT / "web").items():
        t = p.read_text(encoding="utf-8", errors="replace")
        if re.search(r"AIza[\w-]{30,}|\bAQ\.[\w-]{30,}", t):
            bad.append(f"web/{r} có chuỗi giống khóa Gemini")
        if not r.endswith(".md") and re.search(r"window\.MINE\s*=(?!=)|[\"']?app[\"']?\s*:\s*[\"']e16-web[\"']", t):
            bad.append(f"web/{r} có vẻ chứa dữ liệu cá nhân")
    with ThreadPoolExecutor(2) as ex:
        now, was = ex.map(probe, [ROOT, old])
    seen = set(was["err"])
    bad += [e for e in dict.fromkeys(now["err"]) if e not in seen]
    note += [f"Đã có từ trước: {e}" for e in dict.fromkeys(now["err"]) if e in seen]
    if not was["ids"]:
        bad.append("Không đọc được câu hỏi của bản sao lưu nên chưa so được")
    if now["ids"]:
        lost = [k for k in was["ids"] if k not in now["ids"]]
        text = [k for k, v in was["ids"].items() if k in now["ids"] and now["ids"][k] != v]
        if lost:
            bad.append(f"Mất {len(lost)} mã, kết quả học của các mã này sẽ mất theo: " + "; ".join(lost[:8]))
        if len(text) > 5:
            bad.append(f"{len(text)} câu hỏi cũ bị đổi nội dung, có thể do chèn câu vào giữa danh sách: " + "; ".join(text[:8]))
        elif text:
            note.append("Câu hỏi cũ bị đổi nội dung, xem có đúng ý không: " + "; ".join(text))
    print(f"Đã mở {now['pages']} trang, đọc {len(now['ids'])} mã câu hỏi, chủ đề và bài tự luận.")
    for x in note:
        print("LƯU Ý:", x)
    for x in bad:
        print("LỖI:", x)
    print("KẾT QUẢ: KHÔNG ĐẠT, chưa được đăng." if bad else "KẾT QUẢ: ĐẠT")
    return not bad


def restore(want=None):
    L = backups()
    if not L:
        sys.exit("Chưa có bản sao lưu nào.")
    if want is None:
        print("Các bản sao lưu:")
        for i, p in enumerate(L):
            print(f"  {i}. {p.name}" + ("  (bản gốc ngày 26/12/2026)" if p.name == FIRST else ""))
        n = input("Gõ số của bản muốn quay về rồi bấm Enter (để trống là thôi): ").strip()
        if not n.isdigit() or int(n) >= len(L):
            print("Không khôi phục gì.")
            return
        src = L[int(n)]
    else:
        src = next((p for p in L if p.name == (FIRST if want == "goc" else want)), None)
        if not src:
            sys.exit(f"Không có bản {want}. Đang có: " + ", ".join(p.name for p in L))
    backup()  # giữ lại bản hiện tại trước khi thay
    new, gone, diff = changes(src, ROOT, CODE)
    for r in gone + diff:
        (ROOT / r).parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src / r, ROOT / r)
    for r in new:
        (ROOT / r).unlink()
    assert not any(changes(src, ROOT, CODE)), "Khôi phục chưa đủ, hãy đóng các chương trình đang mở thư mục này rồi chạy lại."
    mark(src)
    print(f"Đã đưa mã web về bản {src.name}. Tệp điểm và lịch riêng được giữ nguyên.")


def package():
    if not check():
        sys.exit(1)
    subprocess.run([sys.executable, "-X", "utf8", str(ROOT / "web/build_site.py")], check=True, cwd=ROOT)
    z = ROOT / "Quản lý học tập.zip"
    odd = [n for n in zipfile.ZipFile(z).namelist() if not re.match(r"(index\.html|_headers|\.nojekyll)$|(css|js)/", n) or n.split("/")[-1] in PRIVATE]
    if odd:
        z.unlink()
        sys.exit("LỖI: tệp zip có thứ không được đăng nên đã bị xóa: " + ", ".join(odd))
    print(f"Tệp để đăng: {z}")


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else ""
    if cmd == "sao-luu": backup()
    elif cmd == "kiem-tra": sys.exit(0 if check() else 1)
    elif cmd == "khoi-phuc": restore(sys.argv[2] if len(sys.argv) > 2 else None)
    elif cmd == "dong-goi": package()
    else: print(__doc__)
