import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'
import { formatDate } from '@/lib/utils'
import './home.css'

export default function Home() {
  const posts = getAllPosts().slice(0, 5)

  return (
    <div className="home-page">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-text">
          <p className="hero-label">Product · Design · Technology</p>
          <h1 className="hero-h1">
            Building &amp;<br />
            <span className="accent">Writing</span><br />
            Things
          </h1>
          <p className="hero-subtitle">
            Tôi là Tung — Builder PM đang xây sản phẩm, viết về trải nghiệm thực chiến, và dùng AI để ship nhanh hơn.
          </p>
          <Link href="/writing" className="btn">Đọc bài viết →</Link>
        </div>

        {/* 4-panel art grid */}
        <div className="hero-art">
          <div>
            <svg viewBox="0 0 160 160" fill="none">
              <g transform="translate(80,80)">
                <line x1="0" y1="-62" x2="0" y2="62" stroke="#1A1A1A" strokeWidth="2"/>
                <line x1="-62" y1="0" x2="62" y2="0" stroke="#1A1A1A" strokeWidth="2"/>
                <line x1="-44" y1="-44" x2="44" y2="44" stroke="#1A1A1A" strokeWidth="2"/>
                <line x1="44" y1="-44" x2="-44" y2="44" stroke="#1A1A1A" strokeWidth="2"/>
                <line x1="-58" y1="-24" x2="58" y2="24" stroke="#1A1A1A" strokeWidth="2"/>
                <line x1="24" y1="-58" x2="-24" y2="58" stroke="#1A1A1A" strokeWidth="2"/>
                <line x1="58" y1="-24" x2="-58" y2="24" stroke="#1A1A1A" strokeWidth="2"/>
                <line x1="-24" y1="-58" x2="24" y2="58" stroke="#1A1A1A" strokeWidth="2"/>
              </g>
            </svg>
          </div>
          <div>
            <svg viewBox="0 0 160 160" fill="none">
              <circle cx="80" cy="55" r="48" fill="#E5311D"/>
              <path d="M 16 115 A 64 64 0 0 1 144 115 Z" fill="#0038FF"/>
            </svg>
          </div>
          <div>
            <svg viewBox="0 0 160 160" fill="none">
              <rect x="0"   y="0"  width="40" height="40" fill="#1A1A1A"/>
              <rect x="40"  y="0"  width="40" height="40" fill="#F5F0E8"/>
              <rect x="80"  y="0"  width="40" height="40" fill="#1A1A1A"/>
              <rect x="120" y="0"  width="40" height="40" fill="#F5F0E8"/>
              <rect x="0"   y="40" width="40" height="40" fill="#F5F0E8"/>
              <rect x="40"  y="40" width="40" height="40" fill="#1A1A1A"/>
              <rect x="80"  y="40" width="40" height="40" fill="#F5F0E8"/>
              <rect x="120" y="40" width="40" height="40" fill="#1A1A1A"/>
              <ellipse cx="55" cy="110" rx="40" ry="28" fill="#0038FF"/>
              <circle cx="55" cy="110" r="14" fill="#F5F0E8"/>
              <circle cx="55" cy="110" r="7" fill="#1A1A1A"/>
              <polygon points="0,160 40,90 80,160" fill="#F5C000"/>
              <g transform="translate(130,130)">
                <line x1="0" y1="-18" x2="0" y2="18" stroke="#1A1A1A" strokeWidth="1.5"/>
                <line x1="-18" y1="0" x2="18" y2="0" stroke="#1A1A1A" strokeWidth="1.5"/>
                <line x1="-13" y1="-13" x2="13" y2="13" stroke="#1A1A1A" strokeWidth="1.5"/>
                <line x1="13" y1="-13" x2="-13" y2="13" stroke="#1A1A1A" strokeWidth="1.5"/>
              </g>
            </svg>
          </div>
          <div>
            <svg viewBox="0 0 160 160" fill="none">
              <polygon points="80,10 155,150 5,150" fill="#F2B8C0"/>
              <g transform="translate(80,90)">
                <line x1="0" y1="-30" x2="0" y2="30" stroke="#1A1A1A" strokeWidth="1.5"/>
                <line x1="-30" y1="0" x2="30" y2="0" stroke="#1A1A1A" strokeWidth="1.5"/>
                <line x1="-21" y1="-21" x2="21" y2="21" stroke="#1A1A1A" strokeWidth="1.5"/>
                <line x1="21" y1="-21" x2="-21" y2="21" stroke="#1A1A1A" strokeWidth="1.5"/>
              </g>
              <rect x="95" y="105" width="50" height="50" fill="#0038FF"/>
              <polygon points="0,160 55,100 55,160" fill="#E5311D"/>
            </svg>
          </div>
        </div>
      </section>

      {/* ── WRITING ── */}
      <section className="writing-section">
        <div className="writing-header">
          <h2>Bài viết mới nhất</h2>
          <Link href="/writing">Xem tất cả →</Link>
        </div>

        {posts.length > 0 ? posts.map(post => (
          <Link key={post.slug} href={`/writing/${post.slug}`} className="writing-item">
            <div>
              <div className="writing-item-title">{post.title}</div>
              <div className="writing-item-tags">
                <span className="writing-item-tag">{post.topic}</span>
              </div>
            </div>
            <span className="writing-item-date">{formatDate(post.date)}</span>
          </Link>
        )) : (
          <>
            {[
              { title:'Vibe Coding không phải trào lưu — đó là cách tôi ship sản phẩm', topic:'Building', date:'Thg 4 2026' },
              { title:'Builder PM là gì và tại sao tôi không muốn chọn một trong hai', topic:'Careers', date:'Thg 3 2026' },
              { title:'Những thứ tôi đọc trong tháng 3 đã thay đổi cách tôi nghĩ', topic:'Reading', date:'Thg 3 2026' },
            ].map((p, i) => (
              <div key={i} className="writing-item">
                <div>
                  <div className="writing-item-title">{p.title}</div>
                  <div className="writing-item-tags">
                    <span className="writing-item-tag">{p.topic}</span>
                  </div>
                </div>
                <span className="writing-item-date">{p.date}</span>
              </div>
            ))}
          </>
        )}
      </section>

      {/* ── ABOUT TEASER ── */}
      <section className="alt-section">
        <div className="alt-art">
          <svg viewBox="0 0 280 280" fill="none">
            <rect x="20" y="50"  width="240" height="48" fill="#E5311D"/>
            <rect x="20" y="108" width="240" height="48" fill="#F5C000"/>
            <rect x="20" y="166" width="240" height="48" fill="#0038FF"/>
            <polygon points="140,20 260,230 20,230" stroke="#1A1A1A" strokeWidth="2.5" fill="none"/>
            <polygon points="140,50 230,210 50,210" stroke="#1A1A1A" strokeWidth="1.5" fill="none"/>
          </svg>
        </div>
        <div className="alt-content">
          <p className="alt-label">About me</p>
          <h2 className="alt-h2">PM mà vẫn<br />tự tay build</h2>
          <p className="alt-body">Tôi làm product nhưng không thể ngừng tự code và design. Tôi đứng giữa spec sheet và terminal — và thích cả hai.</p>
          <Link href="/about" className="btn">Biết thêm về tôi →</Link>
        </div>
      </section>

      {/* ── WORK TEASER ── */}
      <section className="alt-section rev">
        <div className="alt-content">
          <p className="alt-label">Work &amp; Projects</p>
          <h2 className="alt-h2">Những thứ<br />đang build</h2>
          <p className="alt-body">Từ sản phẩm doanh nghiệp đến side project. Dùng AI để prototype nhanh, sau đó ship — không chờ perfect.</p>
          <Link href="/work" className="btn">Xem projects →</Link>
        </div>
        <div className="alt-art">
          <svg viewBox="0 0 280 280" fill="none">
            <path d="M 70 80 A 70 70 0 0 1 70 220" stroke="#1A1A1A" strokeWidth="2" fill="none"/>
            <path d="M 210 80 A 70 70 0 0 0 210 220" stroke="#1A1A1A" strokeWidth="2" fill="none"/>
            <path d="M 70 110 A 40 40 0 0 1 70 190 Z" fill="#F5C000"/>
            <path d="M 210 110 A 40 40 0 0 0 210 190 Z" fill="#F2B8C0"/>
            <polygon points="140,60 220,220 60,220" stroke="#1A1A1A" strokeWidth="2" fill="none"/>
            <rect x="112" y="175" width="56" height="50" fill="#0038FF"/>
            <g transform="translate(230,55)">
              <line x1="0" y1="-20" x2="0" y2="20" stroke="#1A1A1A" strokeWidth="1.5"/>
              <line x1="-20" y1="0" x2="20" y2="0" stroke="#1A1A1A" strokeWidth="1.5"/>
              <line x1="-14" y1="-14" x2="14" y2="14" stroke="#1A1A1A" strokeWidth="1.5"/>
              <line x1="14" y1="-14" x2="-14" y2="14" stroke="#1A1A1A" strokeWidth="1.5"/>
            </g>
          </svg>
        </div>
      </section>

      {/* ── HOW I WORK ── */}
      <section className="alt-section">
        <div className="alt-art">
          <svg viewBox="0 0 280 280" fill="none">
            <rect x="30" y="30" width="100" height="100" fill="#F5C000"/>
            <rect x="50" y="50" width="100" height="100" stroke="#1A1A1A" strokeWidth="2" fill="none"/>
            <path d="M 150 80 A 80 80 0 0 1 150 240" fill="#0038FF"/>
            <g transform="translate(80,210)">
              <line x1="0" y1="-28" x2="0" y2="28" stroke="#1A1A1A" strokeWidth="2"/>
              <line x1="-28" y1="0" x2="28" y2="0" stroke="#1A1A1A" strokeWidth="2"/>
              <line x1="-20" y1="-20" x2="20" y2="20" stroke="#1A1A1A" strokeWidth="2"/>
              <line x1="20" y1="-20" x2="-20" y2="20" stroke="#1A1A1A" strokeWidth="2"/>
            </g>
            <polygon points="220,30 260,100 180,100" fill="#E5311D"/>
          </svg>
        </div>
        <div className="alt-content">
          <p className="alt-label">How I work</p>
          <h2 className="alt-h2">AI-first,<br />ship-first</h2>
          <p className="alt-body">Tôi dùng Claude và Google AI Studio để prototype trong vài giờ thay vì vài tuần. Vibe Coding không phải ai cũng dám nhảy vào.</p>
          <Link href="/writing" className="btn">Đọc về cách tôi làm →</Link>
        </div>
      </section>

      {/* ── FOOTER CTA ── */}
      <div className="footer-cta">
        <h2>
          Tôi là <span className="accent">Mitubuch</span><br />Builder PM.
        </h2>
        <a href="mailto:tungzhi.work@gmail.com" className="btn">Say hi →</a>
      </div>
    </div>
  )
}
