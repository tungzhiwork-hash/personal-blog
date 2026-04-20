import Link from 'next/link'
import './nav.css'

const links = [
  { href: '/writing', label: 'Writing' },
  { href: '/work', label: 'Work' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Nav() {
  return (
    <nav className="nav">
      <span className="nav-logo">MITUBUCH</span>
      <ul className="nav-links">
        {links.map(link => (
          <li key={link.href}>
            <Link href={link.href}>{link.label}</Link>
          </li>
        ))}
      </ul>
      <Link href="/contact" className="nav-sayhi">Say hi →</Link>
    </nav>
  )
}
