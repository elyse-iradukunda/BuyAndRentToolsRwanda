import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../stores/useAuthStore'
import { useChatStore } from '../stores/useChatStore'
import { Menu, X, MessageSquare, Bell, PlusCircle, User, Wrench } from 'lucide-react'

export default function Navbar() {
  const { isAuthenticated, user } = useAuthStore()
  const { getTotalUnread } = useChatStore()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const unread = getTotalUnread()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const navLinks = [
    { to: '/browse', label: 'Browse Tools' },
    { to: '/workers', label: 'Hire Workers' },
  ]

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: scrolled ? 'rgba(8,14,26,0.95)' : 'var(--bg-base)',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: '1px solid var(--border)',
      transition: 'all 0.3s ease',
      height: '72px',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', height: '100%', gap: '2rem' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.3rem' }}>
          <Wrench size={24} color="var(--primary)" />
          <span>Renta<span style={{ color: 'var(--primary)' }}>Tool</span></span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', flex: 1 }}>
          {navLinks.map(({ to, label }) => (
            <NavLink key={to} to={to}
              style={({ isActive }) => ({
                padding: '0.45rem 0.9rem', borderRadius: 'var(--radius-full)',
                color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                fontWeight: isActive ? 600 : 400, fontSize: '0.9rem',
                background: isActive ? 'rgba(14,165,233,0.1)' : 'transparent',
                transition: 'var(--transition)', textDecoration: 'none',
              })}
            >
              {label}
            </NavLink>
          ))}
        </div>

        {/* Right actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginLeft: 'auto' }}>
          {isAuthenticated ? (
            <>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => navigate('/post-listing')}
                style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
              >
                <PlusCircle size={15} /> Post Listing
              </button>
              <NavLink to="/messages" style={{ position: 'relative', display: 'flex', alignItems: 'center', padding: '0.5rem', borderRadius: 'var(--radius-sm)', color: 'var(--text-secondary)', transition: 'var(--transition)' }}>
                <MessageSquare size={20} />
                {unread > 0 && (
                  <span style={{ position: 'absolute', top: 2, right: 2, background: 'var(--danger)', color: '#fff', fontSize: '0.65rem', fontWeight: 700, borderRadius: '50%', width: 16, height: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{unread}</span>
                )}
              </NavLink>
              <NavLink to="/dashboard"
                style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.3rem 0.8rem', background: 'var(--bg-raised)', borderRadius: 'var(--radius-full)', border: '1px solid var(--border)', transition: 'var(--transition)', textDecoration: 'none' }}
              >
                <img src={user?.avatar} alt={user?.name} style={{ width: 28, height: 28, borderRadius: '50%' }} />
                <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{user?.name?.split(' ')[0]}</span>
              </NavLink>
            </>
          ) : (
            <>
              <Link to="/auth/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link to="/auth/register" className="btn btn-primary btn-sm">Get Started</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
