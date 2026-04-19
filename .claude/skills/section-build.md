---
name: section-build
description: Build một section mới trong trang theo đúng design system — colors, spacing, typography
---

# Section Build

## Khi nào dùng

Khi thêm một section mới vào bất kỳ trang nào (index, about, writing, work).

## Các bước

1. Xác định loại section: hero / content / alternating / footer
2. Dùng đúng CSS variables cho spacing
3. Không tạo style mới nếu design system đã có sẵn
4. Screenshot sau khi xong và so sánh với design reference

## Template section cơ bản

```html
<section class="section-name">
  <div class="section-inner">
    <!-- content -->
  </div>
</section>
```

```css
.section-name {
  padding: var(--py-lg) var(--px);
  border-top: 1px solid var(--border);
}

.section-inner {
  max-width: 1200px;
}
```

## Design system reference

### Colors
```
--bg: #F5F0E8    --text: #1A1A1A    --muted: #7A7570
--border: #D8D2C8    --blue: #0038FF
--red: #E5311D    --yellow: #F5C000    --pink: #F2B8C0
```

### Spacing
```
--px: 3rem          horizontal padding toàn site
--py-lg: 4.5rem     section lớn
--py-md: 3.5rem     section vừa
Mobile: 1.5rem horizontal
```

### Typography rules
- Heading: bold, tight line-height (1.0–1.1), letter-spacing `-0.02em`
- Body: 1rem, line-height 1.75, max-width 42–68ch
- Label/meta: 10–12px, uppercase, letter-spacing 0.15em

## Aesthetic constraints

- Không dùng gradient, box-shadow, border-radius lớn
- Hover transition tối đa `0.15s`
- Illustrations dùng SVG geometric (starburst, circles, triangles)
- Alternating sections: section chẵn có thể đổi background nhẹ hoặc giữ `--bg`
