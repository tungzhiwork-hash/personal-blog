---
name: deploy-check
description: Kiểm tra toàn bộ trước khi deploy lên Vercel — code, UI, performance
---

# Deploy Check

## Khi nào dùng

Trước mỗi lần push lên Vercel hoặc merge vào main branch.

## Checklist

### Code

- [ ] CSS tách file riêng, không có `<style>` inline trong HTML
- [ ] CSS variables dùng nhất quán (`--px`, `--py-lg`, `--py-md`)
- [ ] Không có `!important` trong CSS
- [ ] Không có JS thừa (CSS làm được thì không dùng JS)
- [ ] Naming đúng convention: kebab-case cho HTML/CSS files và classes

### UI

- [ ] Screenshot đã được chụp và so sánh với design reference
- [ ] Không có layout vỡ tại 375px (iPhone SE)
- [ ] Không có layout vỡ tại 768px (tablet)
- [ ] Không có layout vỡ tại 1280px (desktop)

### Nội dung

- [ ] Không có placeholder text còn sót (Lorem ipsum, TODO, ...)
- [ ] Links hoạt động đúng
- [ ] Không có bài `draft: true` bị lọt ra ngoài

### Performance (v2 — Next.js)

- [ ] Images đã được optimize đúng kích thước
- [ ] Không có analytics tracker ở v1
- [ ] Lighthouse score ≥ 90 tất cả metrics

## Chạy screenshot check

```python
from playwright.sync_api import sync_playwright
viewports = [
    {'label': 'mobile', 'width': 375, 'height': 812},
    {'label': 'tablet', 'width': 768, 'height': 1024},
    {'label': 'desktop', 'width': 1280, 'height': 900},
]
with sync_playwright() as p:
    browser = p.webkit.launch()
    for vp in viewports:
        page = browser.new_page(viewport={'width': vp['width'], 'height': vp['height']})
        page.goto('file:///Users/TungBui/Documents/Vibe Code/Personal Blog/index.html')
        page.wait_for_timeout(2000)
        page.screenshot(path=f'/tmp/deploy-{vp["label"]}.png', full_page=True)
    browser.close()
```
