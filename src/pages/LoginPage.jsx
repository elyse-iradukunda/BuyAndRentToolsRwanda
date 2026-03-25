import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../stores/useAuthStore'
import { LogIn, Eye, EyeOff } from 'lucide-react'

export default function LoginPage() {
  const { login } = useAuthStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    // Mock auth: any credentials work for demo
    await new Promise(r => setTimeout(r, 800))
    if (!form.email || !form.password) { setError('Please fill in all fields.'); setLoading(false); return }
    login({ id: 'me', name: 'Demo User', email: form.email, role: 'owner', avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${form.email}`, location: 'Kigali', verified: true, rating: 4.7, trustScore: 82 })
    navigate('/dashboard')
  }

  return (
    <div>
      <h2 style={{ fontSize: '1.6rem', marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>Welcome back</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.9rem' }}>Sign in to your RentaTool account</p>

      {/* Demo shortcut */}
      <div style={{ background: 'rgba(14,165,233,0.08)', border: '1px solid rgba(14,165,233,0.2)', borderRadius: 'var(--radius-md)', padding: '0.9rem 1rem', marginBottom: '1.5rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
        💡 <strong>Demo:</strong> Use any email & password to login.
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
        <div className="form-group">
          <label>Email Address</label>
          <input name="email" type="email" className="input" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Password</label>
          <div style={{ position: 'relative' }}>
            <input name="password" type={showPw ? 'text' : 'password'} className="input" placeholder="Your password" value={form.password} onChange={handleChange} required style={{ paddingRight: '2.75rem' }} />
            <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}>
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
        </div>
        {error && <div style={{ color: 'var(--danger)', fontSize: '0.85rem', padding: '0.5rem 0.75rem', background: 'rgba(239,68,68,0.1)', borderRadius: 'var(--radius-sm)' }}>{error}</div>}
        <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center', padding: '0.85rem', marginTop: '0.5rem' }} disabled={loading}>
          {loading ? <><span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} /> Signing in...</> : <><LogIn size={16} /> Sign In</>}
        </button>
      </form>

      <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
        Don't have an account? <Link to="/auth/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>Create one →</Link>
      </p>
    </div>
  )
}
