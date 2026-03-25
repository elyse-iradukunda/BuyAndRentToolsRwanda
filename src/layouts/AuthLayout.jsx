import { Outlet, Link } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div style={{ minHeight: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
      {/* Left Brand Panel */}
      <div style={{
        background: 'linear-gradient(135deg, #0ea5e9 0%, #6366f1 60%, #8b5cf6 100%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
        padding: '3rem', position: 'relative', overflow: 'hidden'
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.05\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")', opacity: 0.6 }} />
        <Link to="/" style={{ zIndex: 1, textDecoration: 'none', marginBottom: '2.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '2.5rem' }}>🔧</span>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 800, color: '#fff' }}>RentaTool</div>
              <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem' }}>Rwanda</div>
            </div>
          </div>
        </Link>
        <h2 style={{ color: '#fff', fontSize: '2rem', textAlign: 'center', zIndex: 1, marginBottom: '1rem', fontFamily: 'var(--font-display)' }}>
          Rwanda's Sharing Economy Platform
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', textAlign: 'center', maxWidth: '360px', zIndex: 1, lineHeight: 1.7 }}>
          Rent tools, hire workers, and grow your business — all in one trusted marketplace across Rwanda.
        </p>
        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '2.5rem', zIndex: 1 }}>
          {[['1000+', 'Tools Listed'], ['500+', 'Skilled Workers'], ['50+', 'Categories']].map(([num, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ color: '#fff', fontWeight: 800, fontSize: '1.5rem', fontFamily: 'var(--font-display)' }}>{num}</div>
              <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.8rem' }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
      {/* Right Form Panel */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', background: 'var(--bg-surface)' }}>
        <div style={{ width: '100%', maxWidth: '440px' }}>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
