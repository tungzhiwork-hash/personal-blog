import type { Metadata } from 'next'
import './about.css'

export const metadata: Metadata = {
  title: 'About — Mitubuch',
  description: 'Tôi là Tung Bui — Builder PM đang xây sản phẩm và viết về trải nghiệm thực chiến.',
}

export default function About() {
  return (
    <div className="about-page">
      <p className="about-label">About</p>

      <section className="about-intro">
        <p>Tôi là <strong>Tung Bui</strong> — hay còn gọi là Mitubuch. Tôi làm product, nhưng không thể ngừng tự tay build và design.</p>
        <p>Tôi đứng giữa spec sheet và terminal — và thấy mình thích cả hai hơn là phải chọn một.</p>
      </section>

      <section className="about-section">
        <p className="about-section-label">Đang làm gì</p>
        <ul className="about-list">
          <li>Build personal blog này từ đầu với static HTML/CSS, sau đó migrate sang Next.js</li>
          <li>Vibe Coding — dùng Claude và AI Studio để prototype sản phẩm trong vài giờ thay vì vài tuần</li>
          <li>Viết về những gì tôi học được khi vừa làm PM vừa tự tay build</li>
        </ul>
      </section>

      <section className="about-section">
        <p className="about-section-label">Những thứ tôi tin</p>
        <ul className="about-list">
          <li>Người làm product giỏi nhất là người hiểu cả user lẫn cách hệ thống vận hành</li>
          <li>Ship nhanh rồi học — không chờ perfect mới bắt đầu</li>
          <li>AI không thay thế judgment — nó giúp bạn thực thi judgment nhanh hơn</li>
          <li>Design tốt không cần giải thích, code tốt không cần comment dài</li>
          <li>Context quan trọng hơn process</li>
        </ul>
      </section>

      <section className="about-section">
        <p className="about-section-label">Nền tảng</p>
        <p className="about-prose">Tôi bắt đầu từ việc làm việc với các sản phẩm công nghệ tại Việt Nam, đi qua nhiều vai trò từ phân tích đến product. Điểm chung là luôn muốn tự tay làm thay vì chỉ viết spec rồi chờ.</p>
      </section>

      <section className="about-section">
        <p className="about-section-label">Tìm tôi ở đây</p>
        <div className="about-link-row">
          <a href="https://github.com/tungzhiwork-hash" className="btn" target="_blank" rel="noopener">GitHub →</a>
          <a href="mailto:tungzhi.work@gmail.com" className="btn">Email →</a>
        </div>
      </section>
    </div>
  )
}
