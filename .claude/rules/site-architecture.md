# Site Architecture

## Routes

```
/                     Home — intro + latest posts
/about                About — who I am, values, current focus
/writing              Blog index — all posts, filterable by topic
/writing/[slug]       Individual post
/work                 Work & projects — roles, side projects
/uses                 Tools & setup (optional, add later)
/contact              Links + contact
```

## Key Pages

### Home `/`
- Sidebar dọc (44px) với "MITUBUCH" vertical text
- Nav top-right: Writing · Work · About · Contact + "Say hi →"
- Hero 2-cột: bold headline trái, 4-panel geometric art phải
- Writing list: 3–5 bài mới nhất (title + date + tag)
- Alternating sections: About teaser, Work teaser, How I work
- Footer CTA + blue footer bar

### About `/about`
- Ảnh (optional, minimal crop)
- Intro ngắn: ai, đến từ đâu, quan tâm gì
- Current focus / what I'm building
- Danh sách ngắn: things I like / believe
- Không có wall of text — punchy và human

### Writing `/writing`
- List layout: title · date · topic tag
- Filter theo topic (tabs hoặc subtle links)
- Sorted newest first, không cần excerpt

### Work `/work`
- Timeline hoặc card grid
- Mỗi item: tên project/company, role, timeframe, 1-line description
- Link ra ngoài nếu có

## Content Directory

```
/content
  /posts
    YYYY-MM-DD-slug.mdx
  /work
    projects.json
```
