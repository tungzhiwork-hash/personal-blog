import type { Metadata } from 'next'
import { Space_Grotesk } from 'next/font/google'
import './globals.css'
import Sidebar from '@/components/layout/Sidebar'
import Nav from '@/components/layout/Nav'
import Footer from '@/components/layout/Footer'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-space-grotesk',
})

export const metadata: Metadata = {
  title: 'Mitubuch — Builder PM',
  description: 'Builder PM — viết về product, design, và building things.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={spaceGrotesk.variable}>
      <body>
        <div className="layout-root">
          <div className="sidebar-hide-mobile"><Sidebar /></div>
          <div className="main-no-sidebar">
            <Nav />
            <main>{children}</main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  )
}
