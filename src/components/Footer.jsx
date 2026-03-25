import { Link } from 'react-router-dom'
import { Wrench, Facebook, Twitter, Instagram, Youtube } from 'lucide-react'

const footerLinks = {
  Platform: [
    { label: 'Browse Tools', href: '/browse' },
    { label: 'Hire Workers', href: '/workers' },
    { label: 'Post a Listing', href: '/post-listing' },
    { label: 'Pricing', href: '#' },
  ],
  Company: [
    { label: 'About Us', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
  ],
  Legal: [
    { label: 'Terms of Service', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Cookie Policy', href: '#' },
  ],
  Support: [
    { label: 'Help Center', href: '#' },
    { label: 'Trust & Safety', href: '#' },
    { label: 'Community', href: '#' },
  ],
}

export default function Footer() {
  return (
    <footer style={{ background: 'var(--bg-surface)', borderTop: '1px solid var(--border)', paddingTop: '4rem' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr', gap: '3rem', paddingBottom: '3rem', borderBottom: '1px solid var(--border)' }}>
          {/* Brand */}
          <div>
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.4rem', marginBottom: '1rem', textDecoration: 'none', color: 'inherit' }}>
              <Wrench size={22} color="var(--primary)" />
              Renta<span style={{ color: 'var(--primary)' }}>Tool</span>
            </Link>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: '1.7', maxWidth: '280px', marginBottom: '1.5rem' }}>
              Rwanda's premier sharing economy platform. Rent tools, hire skilled workers, and grow your business across all sectors.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {[[Facebook, '#'], [Twitter, '#'], [Instagram, '#'], [Youtube, '#']].map(([Icon, href], i) => (
                <a key={i} href={href} style={{ width: 36, height: 36, background: 'var(--bg-raised)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', transition: 'var(--transition)' }}
                  onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.color = 'var(--primary)' }}
                  onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)' }}
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 style={{ fontWeight: 600, fontSize: '0.88rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{section}</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {links.map(({ label, href }) => (
                  <Link key={label} to={href} style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textDecoration: 'none', transition: 'var(--transition)' }}
                    onMouseOver={e => e.currentTarget.style.color = 'var(--primary)'}
                    onMouseOut={e => e.currentTarget.style.color = 'var(--text-secondary)'}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.5rem 0', color: 'var(--text-muted)', fontSize: '0.82rem' }}>
          <span>© 2026 RentaTool Rwanda. All rights reserved.</span>
          <span>Made with ❤️ in Kigali, Rwanda 🇷🇼</span>
        </div>
      </div>
    </footer>
  )
}
