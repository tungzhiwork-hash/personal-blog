// utils.ts — formatting & date helpers only
// Business logic belongs in lib/posts.ts or lib/work.ts

export function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString('vi-VN', { month: 'short', year: 'numeric' })
}

export function readingTime(content: string): string {
  const words = content.trim().split(/\s+/).length
  const minutes = Math.ceil(words / 200)
  return `${minutes} phút đọc`
}
