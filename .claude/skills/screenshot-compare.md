---
name: screenshot-compare
description: Chụp màn hình UI hiện tại và so sánh với design reference earlydog.com
---

# Screenshot Compare

## Khi nào dùng

Bất cứ khi nào thay đổi UI — bắt buộc theo ui-workflow.md.

## Các bước

1. Chụp screenshot hiện tại bằng Playwright webkit
2. Hiển thị ảnh để so sánh với `www.earlydog.com__ref=godly.png`
3. Liệt kê deviation nếu có — flag rõ trước khi tiếp tục

## Script

```python
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    browser = p.webkit.launch()
    page = browser.new_page(viewport={'width': 1440, 'height': 900})
    page.goto('file:///Users/TungBui/Documents/Vibe Code/Personal Blog/index.html')
    page.wait_for_timeout(2500)
    page.screenshot(path='/tmp/screenshot.png', full_page=True)
    browser.close()
```

## Checklist so sánh

- [ ] Cream background `#F5F0E8` đúng
- [ ] Sidebar 44px với vertical "MITUBUCH" text
- [ ] Hero 2 cột: bold text trái, 4-panel art phải
- [ ] Không có shadow, gradient, border-radius lớn
- [ ] Blue footer `#0038FF`
- [ ] Mobile tại 375px không bị vỡ layout
