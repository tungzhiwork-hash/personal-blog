# Personal Blog — Mitubuch

Personal blog và portfolio của Tung Bui (Mitubuch). Minimalist, tập trung reading experience. Design inspired by earlydog.com.

## CLAUDE.md Guidelines (meta)

**Nên làm:**
- Chạy `/init` trước khi làm việc với folder mới
- Dùng bullet points và headings ngắn — mật độ thông tin cao
- Đặt guardrail quan trọng nhất lên đầu file
- Commit CLAUDE.md vào git — đây là config file, cần version control như code
- Định kỳ review và tỉa bớt — CLAUDE.md là tài liệu sống

**Không nên làm:**
- Dump nguyên style guide hay API docs vào — quá dài, không hiệu quả
- Dùng @-include file lớn trừ khi thực sự cần — mỗi include tốn thêm token
- Viết rule mơ hồ kiểu "hãy viết code tốt" — rule phải cụ thể, đo lường được
- Để file dài hơn 500 dòng mà không tách ra — lúc đó dùng `/rules` folder

## Rules

Chi tiết nằm trong `.claude/rules/`:

- [owner-profile.md](.claude/rules/owner-profile.md) — Mitubuch là ai, role, tone
- [design-system.md](.claude/rules/design-system.md) — Colors, typography, spacing, aesthetic
- [site-architecture.md](.claude/rules/site-architecture.md) — Routes, pages, content folder
- [content-strategy.md](.claude/rules/content-strategy.md) — Blog topics, post format, writing tone
- [tech-stack.md](.claude/rules/tech-stack.md) — Framework, CSS conventions, performance
- [dev-rules.md](.claude/rules/dev-rules.md) — Mobile-first, naming, scope guard
- [ui-workflow.md](.claude/rules/ui-workflow.md) — Screenshot protocol, design reference
