---
name: new-post
description: Tạo bài viết mới đúng format MDX với frontmatter bắt buộc
---

# New Post

## Khi nào dùng

Khi Mitubuch muốn viết bài mới cho blog.

## Các bước

1. Hỏi: title, topic, mô tả ngắn (nếu chưa có)
2. Tạo file đúng naming convention: `YYYY-MM-DD-post-slug.mdx`
3. Điền frontmatter đầy đủ
4. Để nội dung trống hoặc placeholder nếu chưa có

## Frontmatter bắt buộc

```mdx
---
title: "Tiêu đề bài viết"
date: "YYYY-MM-DD"
topic: "building | careers | technology | reading | life | vietnam"
description: "Mô tả ngắn 1–2 câu"
draft: true
---
```

## Topics hợp lệ

| Value | Ý nghĩa |
|-------|---------|
| `building` | Side projects, sản phẩm, lessons from shipping |
| `careers` | Công việc, decisions, growth |
| `technology` | Tools, frameworks, ngành |
| `reading` | Book notes, ideas, mental models |
| `life` | Travel, habits, personal observations |
| `vietnam` | Góc nhìn từ sống và làm việc ở Việt Nam |

## Lưu vào

```
/content/posts/YYYY-MM-DD-post-slug.mdx
```

## Tone reminder

Thực chiến, không hàn lâm. Viết như đang nói chuyện với người cũng đang build sản phẩm.
