import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Search, ArrowRight, CheckCircle, Star, Zap, Shield, TrendingUp } from 'lucide-react'
import { useToolsStore } from '../stores/useToolsStore'
import ToolCard from '../components/ToolCard'

const STATS = [
  { value: '1,200+', label: 'Tools Listed' },
  { value: '500+', label: 'Verified Workers' },
  { value: '5,000+', label: 'Happy Customers' },
  { value: '12', label: 'Districts Covered' },
]

const FEATURES = [
  { icon: Shield, title: 'Verified Owners', desc: 'Every owner is identity-verified and rated by past renters.' },
  { icon: Zap, title: 'Fast Booking', desc: 'Reserve any tool in minutes with instant owner confirmation.' },
  { icon: TrendingUp, title: 'Fair Pricing', desc: 'Negotiate directly with owners for the best deal.' },
  { icon: CheckCircle, title: 'Secure Payments', desc: 'Escrow payments protect both you and the owner.' },
]

export default function HomePage() {
  const navigate = useNavigate()
  const { tools, categories, setSearch, setCategory } = useToolsStore()
  const [searchInput, setSearchInput] = useState('')
  const featuredTools = tools.filter(t => t.featured)

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchInput.trim()) {
      setSearch(searchInput)
      navigate('/browse')
    }
  }

  return (
    <div>
      {/* Hero */}
      <section style={{
        position: 'relative', overflow: 'hidden', padding: '5rem 0 6rem',
        background: 'radial-gradient(ellipse at 20% 50%, rgba(14,165,233,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(99,102,241,0.12) 0%, transparent 60%), var(--bg-base)'
      }}>
        {/* Animated orbs */}
        <div style={{ position: 'absolute', top: '10%', right: '10%', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, rgba(14,165,233,0.12) 0%, transparent 70%)', animation: 'float 6s ease-in-out infinite', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '10%', left: '5%', width: 250, height: 250, borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)', animation: 'float 8s ease-in-out infinite 1s', pointerEvents: 'none' }} />

        <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div className="badge badge-primary" style={{ display: 'inline-flex', marginBottom: '1.5rem', padding: '0.4rem 1rem', fontSize: '0.82rem' }}>
            🇷🇼 Rwanda's #1 Tool Rental Platform
          </div>
          <h1 style={{ fontSize: 'clamp(2.2rem, 6vw, 4rem)', marginBottom: '1.25rem', lineHeight: 1.1 }}>
            Rent Tools, Hire Workers<br />
            <span className="text-gradient">Build Rwanda Together</span>
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: 'clamp(1rem, 2vw, 1.2rem)', maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
            Connect with tool owners and skilled workers across all sectors — construction, agriculture, events, photography, and more.
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} style={{ maxWidth: '580px', margin: '0 auto 3rem', display: 'flex', background: 'var(--bg-card)', border: '1.5px solid var(--border-light)', borderRadius: 'var(--radius-full)', overflow: 'hidden', boxShadow: '0 0 40px rgba(14,165,233,0.15)' }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '0 1.25rem', gap: '0.75rem' }}>
              <Search size={18} color="var(--text-muted)" />
              <input
                className="input"
                style={{ background: 'transparent', border: 'none', padding: '0.9rem 0', fontSize: '0.95rem', flex: 1 }}
                placeholder="Search cameras, generators, excavators..."
                value={searchInput}
                onChange={e => setSearchInput(e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary" style={{ margin: '0.35rem', borderRadius: 'var(--radius-full)', padding: '0.65rem 1.5rem' }}>
              Search <ArrowRight size={16} />
            </button>
          </form>

          {/* Stats */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '3rem', flexWrap: 'wrap' }}>
            {STATS.map(({ value, label }) => (
              <div key={label} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.6rem', fontWeight: 800, fontFamily: 'var(--font-display)', background: 'var(--gradient-hero)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{value}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginTop: '0.2rem' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section" style={{ background: 'var(--bg-surface)', paddingTop: '3.5rem', paddingBottom: '3.5rem' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '2rem' }}>
            <h2>Browse by Category</h2>
            <p>Find the exact equipment you need for any industry</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: '1rem' }}>
            {categories.filter(c => c.id !== 'all').map(cat => (
              <button
                key={cat.id}
                onClick={() => { setCategory(cat.id); navigate('/browse') }}
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '1.25rem 0.75rem', textAlign: 'center', cursor: 'pointer', transition: 'var(--transition)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
                onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--primary)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-glow)' }}
                onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
              >
                <span style={{ fontSize: '2rem' }}>{cat.icon}</span>
                <span style={{ fontSize: '0.78rem', fontWeight: 500, color: 'var(--text-secondary)' }}>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Tools */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2.5rem' }}>
            <div>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '0.4rem' }}>Featured Listings</h2>
              <p style={{ color: 'var(--text-secondary)' }}>Top-rated tools available now</p>
            </div>
            <Link to="/browse" className="btn btn-ghost">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="tools-grid">
            {featuredTools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section" style={{ background: 'var(--bg-surface)' }}>
        <div className="container">
          <div className="section-header">
            <h2>Why Choose RentaTool?</h2>
            <p>Built for security, speed, and trust — designed specifically for Rwanda.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.5rem' }}>
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card" style={{ padding: '1.75rem', background: 'var(--gradient-card)' }}>
                <div style={{ width: 48, height: 48, background: 'rgba(14,165,233,0.15)', border: '1px solid rgba(14,165,233,0.25)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                  <Icon size={22} color="var(--primary)" />
                </div>
                <h3 style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>{title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', lineHeight: 1.6 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '5rem 0', background: 'linear-gradient(135deg, rgba(14,165,233,0.12) 0%, rgba(99,102,241,0.1) 100%)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', marginBottom: '1rem' }}>Have tools sitting idle?</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', marginBottom: '2rem', maxWidth: '480px', margin: '0 auto 2rem' }}>List them on RentaTool and start earning today. It takes under 5 minutes.</p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/post-listing" className="btn btn-primary btn-lg">Start Earning Now <ArrowRight size={18} /></Link>
            <Link to="/browse" className="btn btn-ghost btn-lg">Browse Tools</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
