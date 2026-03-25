import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { ArrowLeft, MapPin, Shield, Star, CheckCircle, MessageSquare, Calendar } from 'lucide-react'
import { useWorkersStore } from '../stores/useWorkersStore'
import { useAuthStore } from '../stores/useAuthStore'

export default function WorkerProfilePage() {
  const { workerId } = useParams()
  const navigate = useNavigate()
  const { getWorkerById } = useWorkersStore()
  const { isAuthenticated } = useAuthStore()
  const [hired, setHired] = useState(false)
  const [date, setDate] = useState('')

  const worker = getWorkerById(workerId)

  if (!worker) return (
    <div style={{ textAlign: 'center', padding: '6rem 2rem' }}>
      <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>👷</div>
      <h2 style={{ marginBottom: '1rem' }}>Worker not found</h2>
      <Link to="/workers" className="btn btn-primary">← Back to Workers</Link>
    </div>
  )

  const handleHire = () => {
    if (!isAuthenticated) { navigate('/auth/login'); return }
    setHired(true)
  }

  return (
    <div style={{ maxWidth: 960, margin: '0 auto', padding: '2rem 1.5rem' }}>
      <button onClick={() => navigate(-1)} className="btn btn-ghost btn-sm" style={{ marginBottom: '1.5rem' }}>
        <ArrowLeft size={16} /> Back to Workers
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem', alignItems: 'start' }}>
        {/* Left */}
        <div>
          {/* Profile Header */}
          <div className="card" style={{ padding: '2rem', marginBottom: '1.5rem', background: 'var(--gradient-card)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
              <div style={{ position: 'relative' }}>
                <img src={worker.avatar} alt={worker.name} style={{ width: 88, height: 88, borderRadius: '50%', background: 'var(--bg-raised)', border: '3px solid var(--bg-raised)' }} />
                <span className={`status-dot ${worker.available ? 'online' : 'offline'}`} style={{ position: 'absolute', bottom: 4, right: 4, width: 14, height: 14, border: '2px solid var(--bg-card)' }} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.3rem' }}>
                  <h1 style={{ fontSize: '1.4rem' }}>{worker.name}</h1>
                  {worker.verified && <Shield size={18} color="var(--success)" title="Verified" />}
                </div>
                <div style={{ color: 'var(--primary)', fontWeight: 600, marginBottom: '0.35rem' }}>{worker.skill}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                  <MapPin size={13} /> {worker.location}
                </div>
                <div style={{ display: 'flex', gap: '0.3rem', marginTop: '0.5rem' }}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={14} fill={i < Math.floor(worker.rating) ? 'var(--accent)' : 'none'} color="var(--accent)" />
                  ))}
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginLeft: '0.25rem' }}>{worker.rating} ({worker.reviewCount} reviews)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
            <h3 style={{ marginBottom: '0.75rem' }}>About</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.92rem' }}>{worker.bio}</p>
          </div>

          {/* Skills */}
          <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
            <h3 style={{ marginBottom: '1rem' }}>Skills & Expertise</h3>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              {worker.skills.map(s => (
                <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'rgba(14,165,233,0.1)', border: '1px solid rgba(14,165,233,0.2)', borderRadius: 'var(--radius-full)', padding: '0.4rem 0.9rem', fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 500 }}>
                  <CheckCircle size={13} /> {s}
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {[
              ['⭐', worker.rating, 'Average Rating'],
              ['✅', worker.completedJobs, 'Jobs Completed'],
              ['📅', `${worker.experience} yrs`, 'Experience'],
            ].map(([icon, val, label]) => (
              <div key={label} className="card" style={{ padding: '1.25rem', textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', marginBottom: '0.3rem' }}>{icon}</div>
                <div style={{ fontWeight: 800, fontSize: '1.2rem', fontFamily: 'var(--font-display)', color: 'var(--primary)' }}>{val}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Hire Panel */}
        <div style={{ position: 'sticky', top: '88px' }}>
          <div className="card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>{worker.dailyRate.toLocaleString()} RWF</span>
              <span style={{ color: 'var(--text-muted)' }}>/ day</span>
            </div>

            {!worker.available && (
              <div style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 'var(--radius-md)', padding: '0.75rem', marginBottom: '1rem', fontSize: '0.85rem', color: '#f87171', display: 'flex', gap: '0.4rem', alignItems: 'center' }}>
                ⚠️ Currently unavailable for new bookings.
              </div>
            )}

            {hired ? (
              <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                <CheckCircle size={40} color="var(--success)" style={{ margin: '0 auto 0.75rem' }} />
                <h3 style={{ marginBottom: '0.5rem' }}>Hiring Request Sent!</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>{worker.name} will confirm within a few hours.</p>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div className="form-group">
                  <label>Work Date</label>
                  <input type="date" className="input" value={date} onChange={e => setDate(e.target.value)} min={new Date().toISOString().split('T')[0]} />
                </div>
                <div className="form-group">
                  <label>Job Description</label>
                  <textarea className="input" rows={3} placeholder="Describe the work you need done..." style={{ resize: 'vertical' }} />
                </div>
                <button onClick={handleHire} className="btn btn-primary" style={{ justifyContent: 'center', padding: '0.85rem', width: '100%' }} disabled={!worker.available}>
                  <Calendar size={16} /> Hire {worker.name.split(' ')[0]}
                </button>
                <button className="btn btn-ghost" onClick={() => navigate('/messages')} style={{ justifyContent: 'center', width: '100%' }}>
                  <MessageSquare size={16} /> Send Message
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
