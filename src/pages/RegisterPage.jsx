import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../stores/useAuthStore'
import { UserPlus } from 'lucide-react'

const LOCATIONS = ['Kigali, Nyarugenge', 'Kigali, Gasabo', 'Kigali, Kicukiro', 'Musanze', 'Huye', 'Rubavu', 'Rwamagana', 'Gitarama']

export default function RegisterPage() {
  const { register } = useAuthStore()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', role: 'renter', location: 'Kigali, Nyarugenge' })
  const [loading, setLoading] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    register(form)
    navigate('/dashboard')
  }

  return (
    <div>
      <h2 style={{ fontSize: '1.6rem', marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>Create Account</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.9rem' }}>Join Rwanda's #1 tool rental marketplace</p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {/* Role Selection */}
        <div>
          <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontWeight: 500 }}>I want to</label>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
            {[['renter', '🔧 Rent Tools'], ['owner', '💰 List My Tools']].map(([val, label]) => (
              <button key={val} type="button" onClick={() => setForm({ ...form, role: val })}
                style={{ padding: '0.75rem', borderRadius: 'var(--radius-md)', border: `2px solid ${form.role === val ? 'var(--primary)' : 'var(--border)'}`, background: form.role === val ? 'rgba(14,165,233,0.1)' : 'transparent', color: form.role === val ? 'var(--primary)' : 'var(--text-secondary)', fontWeight: form.role === val ? 600 : 400, cursor: 'pointer', transition: 'var(--transition)', fontSize: '0.88rem' }}>
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label>Full Name</label>
          <input name="name" type="text" className="input" placeholder="Jean Baptiste Nkurunziza" value={form.name} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Email Address</label>
          <input name="email" type="email" className="input" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Phone Number</label>
          <input name="phone" type="tel" className="input" placeholder="+250 7XX XXX XXX" value={form.phone} onChange={handleChange} required />
        </div>
        <div className="form-group">
          <label>Location</label>
          <select name="location" className="input" value={form.location} onChange={handleChange}>
            {LOCATIONS.map(loc => <option key={loc} value={loc}>{loc}</option>)}
          </select>
        </div>
        <div className="form-group">
          <label>Password</label>
          <input name="password" type="password" className="input" placeholder="Create a strong password" value={form.password} onChange={handleChange} required minLength={6} />
        </div>

        <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center', padding: '0.85rem', marginTop: '0.25rem' }} disabled={loading}>
          {loading ? 'Creating account...' : <><UserPlus size={16} /> Create Account</>}
        </button>
        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>
          By signing up you agree to our <a href="#" style={{ color: 'var(--primary)' }}>Terms</a> and <a href="#" style={{ color: 'var(--primary)' }}>Privacy Policy</a>
        </p>
      </form>

      <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
        Already have an account? <Link to="/auth/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>Sign In →</Link>
      </p>
    </div>
  )
}
