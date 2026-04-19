# Tech Stack

## Current (v1 — Static HTML)

```
index.html      markup
style.css       all styles (linked externally, không inline)
```

## Target (v2 — Full framework)

```
Framework:   Next.js 15 (App Router)
Language:    TypeScript
Styling:     Tailwind CSS v4
Content:     MDX files trong /content
Fonts:       Space Grotesk (Google Fonts)
Deployment:  Vercel
```

## CSS Conventions

- CSS tách riêng file, không inline trong `<style>` tag
- Dùng CSS custom properties (`--px`, `--py-lg`...) cho spacing
- Không dùng `!important`
- Mobile styles trong `@media (max-width: 768px)` ở cuối file

## Performance Targets

- Lighthouse ≥ 90 tất cả metrics
- Không dùng JS cho thứ CSS làm được
- Images: optimize aggressively, dùng đúng kích thước
- Không có analytics tracker ở v1 — thêm Umami/Plausible sau
