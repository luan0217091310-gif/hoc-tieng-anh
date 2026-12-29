"""
Kiểm thử trình duyệt (smoke test) cho toàn bộ luồng chính.

Chạy:
  1. Mở máy chủ tĩnh ở thư mục gốc: python -m http.server 8000
  2. python tests/smoke_browser.py            (mặc định http://localhost:8000)
Cần: pip install playwright && playwright install chromium (hoặc dùng Edge/Chrome có sẵn).
"""
import os
import sys
import uuid

from playwright.sync_api import sync_playwright

BASE = os.environ.get("BASE_URL", "http://localhost:8000/index.html")
ERRORS = []


def check(cond, msg):
    print(("PASS " if cond else "FAIL ") + msg)
    if not cond:
        ERRORS.append(msg)


def new_browser(p):
    try:
        return p.chromium.launch(channel="msedge", headless=True)
    except Exception:
        return p.chromium.launch(headless=True)


def run_flow(page):
    # 1. Đăng ký tài khoản mới
    page.goto(BASE)
    page.click("text=Tạo tài khoản mới")
    username = "t" + uuid.uuid4().hex[:8]
    page.fill("#n", "Tester")
    page.fill("#u", username)
    page.fill("#p", "matkhau123")
    page.click("button[type=submit]")

    # 2. Thiết lập mục tiêu
    page.wait_for_selector("text=Thiết lập mục tiêu nhé")
    page.check("input[name=toeic][value='650']")
    page.click("button[type=submit]")

    # 3. Làm hết 3 phần kiểm tra (luôn chọn đáp án đầu)
    for i in range(3):
        page.wait_for_selector("text=Kiểm tra:")
        for _ in range(9):
            page.click(".opt >> nth=0")
            page.click("#next")
        page.wait_for_selector("text=câu đúng")
        page.click("text=Làm tiếp phần" if i < 2 else "text=Xem kết quả")

    page.wait_for_selector("text=Ước tính TOEIC")
    check(True, "Hoàn thành bài kiểm tra trình độ")

    # 4. Trang chính có nút Học tiếp
    page.click("text=Vào trang chính")
    page.wait_for_selector("text=▶ Học tiếp")
    check(page.is_visible("text=▶ Học tiếp"), "Trang chính có nút Học tiếp")

    # 5. Dừng giữa chừng rồi học tiếp đúng chỗ
    page.click("text=▶ Học tiếp")
    page.click(".opt >> nth=1")
    page.click("text=← Dừng lại")
    page.wait_for_selector("text=▶ Học tiếp")
    page.click("text=▶ Học tiếp")
    page.wait_for_selector(".quiz-top")
    check(True, "Dừng giữa chừng rồi học tiếp không lỗi")

    # 6. Trang tiến bộ, xóa tiến độ
    page.goto(BASE + "#/tien-bo")
    page.wait_for_selector("text=Lịch sử làm bài")
    page.click("#reset")  # hộp xác nhận được tự đồng ý ở phần khởi tạo trang
    page.wait_for_selector("text=Thiết lập mục tiêu nhé")
    check(True, "Xóa tiến độ đưa về bước thiết lập mục tiêu")


def run_demo(page):
    page.goto(BASE)
    page.click("#demo")
    page.wait_for_selector("text=▶ Học tiếp")
    check(page.is_visible("text=Ôn lại ngay"), "Tài khoản demo có sẵn câu sai để ôn")
    check(page.is_visible("text=Trình độ từng kỹ năng"), "Tài khoản demo vào thẳng trang chính")
    page.goto(BASE + "#/tien-bo")
    page.wait_for_selector("text=Điểm TOEIC ước tính")
    check(True, "Trang tiến bộ của demo hiển thị điểm ước tính")


def main():
    with sync_playwright() as p:
        browser = new_browser(p)
        for name, fn in [("Luồng đầy đủ", run_flow), ("Tài khoản demo", run_demo)]:
            print(f"--- {name} ---")
            page = browser.new_page(viewport={"width": 390, "height": 844})
            page.on("pageerror", lambda e: ERRORS.append(f"lỗi trang: {e}"))
            page.on("dialog", lambda d: d.accept())
            try:
                fn(page)
            except Exception as e:  # ghi nhận lỗi và chạy tiếp các luồng khác
                ERRORS.append(f"{name}: {e}")
                print("FAIL", name, e)
            page.close()
        browser.close()

    print("\nKết quả:", "ĐẠT TẤT CẢ" if not ERRORS else f"{len(ERRORS)} lỗi")
    for e in ERRORS:
        print(" -", e)
    sys.exit(1 if ERRORS else 0)


if __name__ == "__main__":
    main()
