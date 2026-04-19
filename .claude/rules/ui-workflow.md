# UI Workflow

## Screenshot Protocol — Bắt buộc mỗi khi thay đổi UI

1. **Trước khi sửa**: chụp màn hình trạng thái hiện tại
2. **Sau khi sửa**: chụp màn hình kết quả mới
3. **So sánh**: đối chiếu với design gốc `www.earlydog.com__ref=godly.png`
4. Nếu có deviation đáng kể → flag rõ cho owner trước khi tiếp tục

Dùng Playwright webkit để chụp:
```python
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    browser = p.webkit.launch()
    page = browser.new_page(viewport={'width': 1440, 'height': 900})
    page.goto('file:///path/to/index.html')
    page.wait_for_timeout(2500)
    page.screenshot(path='/tmp/screenshot.png', full_page=True)
    browser.close()
```

## Design Reference

File: `www.earlydog.com__ref=godly.png`

Key elements cần giữ đúng:
- Cream background `#F5F0E8`
- Sidebar 44px với vertical text
- Hero 2-cột: bold text trái + 4-panel geometric art phải
- Alternating sections với SVG illustrations
- Blue footer `#0038FF`
- Không có shadow, gradient, hay border-radius lớn
