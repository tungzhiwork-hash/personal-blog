import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { getAllPosts, getPostBySlug } from '@/lib/posts'
import { formatDate, readingTime } from '@/lib/utils'
import './post.css'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return getAllPosts().map(post => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const result = getPostBySlug(slug)
  if (!result) return {}
  return {
    title: `${result.post.title} — Mitubuch`,
    description: result.post.description,
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const result = getPostBySlug(slug)
  if (!result) notFound()

  const { post, content } = result

  return (
    <article className="post-page">
      <header className="post-header">
        <Link href="/writing" className="post-back">← Writing</Link>
        <p className="post-topic">{post.topic}</p>
        <h1 className="post-title">{post.title}</h1>
        <div className="post-meta">
          <span>{formatDate(post.date)}</span>
          <span>{readingTime(content)}</span>
        </div>
      </header>

      <div className="post-body">
        <MDXRemote source={content} />
      </div>

      <footer className="post-footer">
        <Link href="/writing" className="post-back">← Tất cả bài viết</Link>
      </footer>
    </article>
  )
}
