# Development Rules

## Mobile-First — Non-negotiable

Thiết kế và test mobile trước, desktop sau. Reading experience trên điện thoại là ưu tiên số 1.

Breakpoints cần test:
- 375px — iPhone SE
- 390px — iPhone 14
- 768px — tablet
- 1280px — desktop

## Coding Standards

- CSS ra file riêng, không nhúng vào `<style>` trong HTML
- Spacing dùng CSS variables (`--px`, `--py-lg`, `--py-md`) — không hardcode rải rác
- Không JS nếu CSS làm được
- Không thêm tính năng, refactor, hay abstraction ngoài phạm vi task

## Naming Conventions

```
HTML/CSS files:   kebab-case  (index.html, style.css, about.html)
CSS classes:      kebab-case  (.post-item, .hero-text, .alt-section)
JS components:    PascalCase  (PostCard.tsx, NavBar.tsx)  — khi chuyển Next.js
Content files:    YYYY-MM-DD-slug.mdx
```

## Scope Guard — Không làm ở v1

- No dark mode toggle
- No complex animations / WebGL
- No authentication / admin panel
- No CMS (file-based MDX là đủ)
- No newsletter integration
- No comment system
