import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../stores/useAuthStore'
import { useToolsStore } from '../../stores/useToolsStore'
import { useBookingStore } from '../../stores/useBookingStore'
import { Package, Calendar, DollarSign, Star, TrendingUp, ArrowRight } from 'lucide-react'

export default function DashOverview() {
  const { user } = useAuthStore()
  const { tools } = useToolsStore()
  const { bookings } = useBookingStore()
  const navigate = useNavigate()

  const myListings = tools.filter(t => t.owner?.id === user?.id).length
  const myBookings = bookings.filter(b => b.ownerId === user?.id || b.renterId === user?.id).length
  const earnings = bookings.filter(b => b.ownerId === user?.id && b.status === 'confirmed').reduce((s, b) => s + (b.totalPrice || 0), 0)

  const stats = [
    { icon: Package, label: 'My Listings', value: myListings || 0, color: 'var(--primary)', bg: 'rgba(14,165,233,0.12)', path: '/dashboard/listings' },
    { icon: Calendar, label: 'My Bookings', value: myBookings || 0, color: '#a78bfa', bg: 'rgba(167,139,250,0.12)', path: '/dashboard/bookings' },
    { icon: DollarSign, label: 'Total Earned', value: `${earnings.toLocaleString()} RWF`, color: 'var(--success)', bg: 'rgba(16,185,129,0.12)', path: '/dashboard/earnings' },
    { icon: Star, label: 'Trust Score', value: `${user?.trustScore || 40}%`, color: 'var(--accent)', bg: 'rgba(245,158,11,0.12)', path: '/dashboard/profile' },
  ]

  const recentActivity = [
    { icon: '📅', text: 'New booking request for Canon DSLR', time: '2 hrs ago', color: 'var(--primary)' },
    { icon: '💰', text: 'Payment of 80,000 RWF received', time: '1 day ago', color: 'var(--success)' },
    { icon: '⭐', text: 'You received a 5-star review', time: '2 days ago', color: 'var(--accent)' },
    { icon: '💬', text: 'New message from Jean Baptiste', time: '3 days ago', color: '#a78bfa' },
  ]

  return (
    <div>
      {/* Header */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.6rem', marginBottom: '0.3rem' }}>
          Welcome back, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Here's what's happening with your account today.
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
        {stats.map(({ icon: Icon, label, value, color, bg, path }) => (
          <button key={label} onClick={() => navigate(path)}
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', textAlign: 'left', cursor: 'pointer', transition: 'var(--transition)' }}
            onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.borderColor = color; e.currentTarget.style.boxShadow = `0 8px 30px rgba(0,0,0,0.3)` }}
            onMouseOut={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = 'none' }}
          >
            <div style={{ width: 44, height: 44, background: bg, borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
              <Icon size={20} color={color} />
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-display)', marginBottom: '0.2rem' }}>{value}</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{label}</div>
          </button>
        ))}
      </div>

      {/* Two columns */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        {/* Recent Activity */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1rem' }}>Recent Activity</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
            {recentActivity.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', padding: '0.85rem 0', borderBottom: i < recentActivity.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <div style={{ fontSize: '1.25rem', lineHeight: 1 }}>{item.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.85rem', marginBottom: '0.2rem' }}>{item.text}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1rem', marginBottom: '1.25rem' }}>Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {[
              { label: '➕ Post a New Listing', path: '/post-listing', primary: true },
              { label: '🔍 Browse Tools', path: '/browse' },
              { label: '👷 Find Workers', path: '/workers' },
              { label: '💬 View Messages', path: '/messages' },
            ].map(({ label, path, primary }) => (
              <button key={path} onClick={() => navigate(path)}
                className={primary ? 'btn btn-primary' : 'btn btn-ghost'}
                style={{ justifyContent: 'flex-start', width: '100%', fontSize: '0.88rem' }}>
                {label}
              </button>
            ))}
          </div>

          {/* Trust Score Bar */}
          <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.82rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Trust Score</span>
              <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{user?.trustScore || 40}%</span>
            </div>
            <div style={{ height: 6, background: 'var(--bg-raised)', borderRadius: 3, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${user?.trustScore || 40}%`, background: 'linear-gradient(90deg, var(--primary), var(--accent))', borderRadius: 3, transition: 'width 1s ease' }} />
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>Verify your ID to increase your score</p>
          </div>
        </div>
      </div>
    </div>
  )
}
