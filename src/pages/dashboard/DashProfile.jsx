import { useState } from 'react'
import { useAuthStore } from '../../stores/useAuthStore'
import { Shield, Camera, CheckCircle, AlertCircle } from 'lucide-react'

const LOCATIONS = ['Kigali, Nyarugenge', 'Kigali, Gasabo', 'Kigali, Kicukiro', 'Musanze', 'Huye', 'Rubavu', 'Rwamagana', 'Gitarama']

export default function DashProfile() {
  const { user, updateProfile } = useAuthStore()
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '', location: user?.location || 'Kigali, Nyarugenge', bio: user?.bio || '' })
  const [saved, setSaved] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSave = (e) => {
    e.preventDefault()
    updateProfile(form)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div style={{ maxWidth: 680 }}>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Profile Settings</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>Manage your account info and verification status</p>
      </div>

      {/* Avatar + Trust Score */}
      <div className="card" style={{ padding: '1.75rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
        <div style={{ position: 'relative' }}>
          <img src={user?.avatar} alt={user?.name} style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--bg-raised)', border: '3px solid var(--bg-raised)' }} />
          <button style={{ position: 'absolute', bottom: 0, right: 0, width: 28, height: 28, borderRadius: '50%', background: 'var(--primary)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Camera size={13} color="#fff" />
          </button>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.25rem' }}>{user?.name}</div>
          <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '0.75rem', textTransform: 'capitalize' }}>{user?.role} · {user?.location}</div>
          <div style={{ display: 'flex', gap: '0.75rem' }}>
            {user?.verified ? (
              <span className="badge badge-success"><CheckCircle size={12} /> Identity Verified</span>
            ) : (
              <button className="btn btn-sm" style={{ background: 'rgba(245,158,11,0.12)', color: 'var(--accent)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: 'var(--radius-full)', display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.78rem' }}>
                <AlertCircle size={12} /> Verify Identity
              </button>
            )}
          </div>
        </div>
        {/* Trust score */}
        <div style={{ textAlign: 'center', background: 'var(--bg-raised)', borderRadius: 'var(--radius-md)', padding: '1rem 1.5rem' }}>
          <Shield size={20} color="var(--primary)" style={{ margin: '0 auto 0.4rem' }} />
          <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: 'var(--primary)' }}>{user?.trustScore || 40}%</div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Trust Score</div>
        </div>
      </div>

      {/* Edit Form */}
      <div className="card" style={{ padding: '1.75rem', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem' }}>Account Details</h3>
        <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Full Name</label>
              <input name="name" className="input" value={form.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" className="input" value={user?.email} disabled style={{ opacity: 0.5, cursor: 'not-allowed' }} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label>Phone Number</label>
              <input name="phone" className="input" placeholder="+250 7XX XXX XXX" value={form.phone} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Location</label>
              <select name="location" className="input" value={form.location} onChange={handleChange}>
                {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Bio</label>
            <textarea name="bio" className="input" rows={3} placeholder="Tell renters about yourself..." value={form.bio} onChange={handleChange} style={{ resize: 'vertical' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            {saved && <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--success)', fontSize: '0.85rem' }}><CheckCircle size={16} /> Profile saved!</span>}
            <button type="submit" className="btn btn-primary">Save Changes</button>
          </div>
        </form>
      </div>

      {/* Verification */}
      <div className="card" style={{ padding: '1.5rem', borderColor: 'rgba(245,158,11,0.25)', background: 'rgba(245,158,11,0.05)' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Identity Verification</h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '1rem', lineHeight: 1.6 }}>
          Upload your National ID to get verified. Verified users earn more trust and close more deals.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
          {['Front of National ID', 'Back of National ID'].map(side => (
            <div key={side} style={{ border: '2px dashed rgba(245,158,11,0.3)', borderRadius: 'var(--radius-md)', padding: '1.5rem', textAlign: 'center', cursor: 'pointer', transition: 'var(--transition)' }}
              onMouseOver={e => e.currentTarget.style.borderColor = 'var(--accent)'}
              onMouseOut={e => e.currentTarget.style.borderColor = 'rgba(245,158,11,0.3)'}
            >
              <div style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>📄</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{side}</div>
            </div>
          ))}
        </div>
        <button className="btn btn-accent" style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}>Submit for Verification</button>
      </div>
    </div>
  )
}
