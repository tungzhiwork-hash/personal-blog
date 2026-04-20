import Link from 'next/link'
import type { Metadata } from 'next'
import { getAllPosts } from '@/lib/posts'
import { formatDate } from '@/lib/utils'
import './writing.css'

export const metadata: Metadata = {
  title: 'Writing — Mitubuch',
  description: 'Bài viết về product, building, và những thứ tôi đang nghĩ.',
}

const TOPICS = [
  { value: '', label: 'Tất cả' },
  { value: 'building', label: 'Building' },
  { value: 'careers', label: 'Careers' },
  { value: 'technology', label: 'Technology' },
  { value: 'reading', label: 'Reading' },
  { value: 'life', label: 'Life' },
  { value: 'vietnam', label: 'Vietnam' },
]

export default async function Writing({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>
}) {
  const { topic } = await searchParams
  const allPosts = getAllPosts()
  const posts = topic ? allPosts.filter(p => p.topic === topic) : allPosts

  return (
    <div className="writing-page">
      <div className="writing-page-header">
        <h1>Writing</h1>
        <span style={{ fontSize: '12px', color: 'var(--muted)' }}>{allPosts.length} bài</span>
      </div>

      <nav className="topic-filter" aria-label="Filter theo topic">
        {TOPICS.map(t => (
          <Link
            key={t.value}
            href={t.value ? `/writing?topic=${t.value}` : '/writing'}
            className={`topic-btn ${(topic ?? '') === t.value ? 'active' : ''}`}
          >
            {t.label}
          </Link>
        ))}
      </nav>

      {posts.length === 0 ? (
        <p className="writing-empty">Chưa có bài nào trong topic này.</p>
      ) : (
        <ul className="post-list">
          {posts.map(post => (
            <li key={post.slug}>
              <Link href={`/writing/${post.slug}`} className="post-item">
                <div>
                  <div className="post-item-title">{post.title}</div>
                  <div className="post-item-meta">
                    <span className="post-item-tag">{post.topic}</span>
                    {post.description && (
                      <span className="post-item-desc">{post.description}</span>
                    )}
                  </div>
                </div>
                <span className="post-item-date">{formatDate(post.date)}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
