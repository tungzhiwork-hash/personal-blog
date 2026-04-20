import type { Metadata } from 'next'

const BASE_URL = 'https://mitubuch.com'

export const siteMetadata = {
  title: 'Mitubuch',
  description: 'Builder PM — viết về product, design, và building things.',
  url: BASE_URL,
  author: 'Tung Bui',
}

export function generatePostMetadata(title: string, description: string): Metadata {
  return {
    title: `${title} — Mitubuch`,
    description,
    openGraph: {
      title,
      description,
      url: BASE_URL,
      siteName: 'Mitubuch',
      images: [{ url: `${BASE_URL}/og/og-default.png` }],
    },
  }
}
