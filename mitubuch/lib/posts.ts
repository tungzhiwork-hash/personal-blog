import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export type Post = {
  slug: string
  title: string
  date: string
  topic: 'building' | 'careers' | 'technology' | 'reading' | 'life' | 'vietnam'
  description: string
  draft: boolean
}

const POSTS_DIR = path.join(process.cwd(), 'content/posts')

export function getAllPosts(): Post[] {
  if (!fs.existsSync(POSTS_DIR)) return []

  const files = fs.readdirSync(POSTS_DIR).filter(f => f.endsWith('.mdx'))

  const posts = files
    .map(filename => {
      const slug = filename.replace(/\.mdx$/, '')
      const raw = fs.readFileSync(path.join(POSTS_DIR, filename), 'utf-8')
      const { data } = matter(raw)
      return {
        slug,
        title: data.title ?? '',
        date: data.date ?? '',
        topic: data.topic ?? 'building',
        description: data.description ?? '',
        draft: data.draft ?? false,
      } as Post
    })
    .filter(post => !post.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1))

  return posts
}

export function getPostBySlug(slug: string): { post: Post; content: string } | null {
  const filepath = path.join(POSTS_DIR, `${slug}.mdx`)
  if (!fs.existsSync(filepath)) return null

  const raw = fs.readFileSync(filepath, 'utf-8')
  const { data, content } = matter(raw)

  const post: Post = {
    slug,
    title: data.title ?? '',
    date: data.date ?? '',
    topic: data.topic ?? 'building',
    description: data.description ?? '',
    draft: data.draft ?? false,
  }

  return { post, content }
}
