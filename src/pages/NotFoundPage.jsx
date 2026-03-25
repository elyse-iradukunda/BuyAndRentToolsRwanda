import { Link, useNavigate } from 'react-router-dom'

export default function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem', background: 'radial-gradient(ellipse at center, rgba(14,165,233,0.08) 0%, transparent 60%), var(--bg-base)' }}>
      <div style={{ fontSize: '6rem', marginBottom: '1rem', animation: 'float 4s ease-in-out infinite' }}>🔧</div>
      <h1 style={{ fontSize: 'clamp(5rem, 15vw, 10rem)', fontWeight: 900, fontFamily: 'var(--font-display)', background: 'var(--gradient-hero)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1, marginBottom: '0.5rem' }}>404</h1>
      <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>Page Not Found</h2>
      <p style={{ color: 'var(--text-secondary)', maxWidth: '380px', marginBottom: '2.5rem', lineHeight: 1.7 }}>
        Looks like this tool went missing. Let's get you back to the marketplace.
      </p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button onClick={() => navigate(-1)} className="btn btn-ghost">← Go Back</button>
        <Link to="/" className="btn btn-primary">🏠 Back to Home</Link>
      </div>
    </div>
  )
}
