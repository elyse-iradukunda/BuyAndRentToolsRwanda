import { useState, useEffect } from 'react'
import { Search, Star, MapPin, Shield, Briefcase, CheckCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useWorkersStore } from '../stores/useWorkersStore'

const SKILLS = ['all', 'Electrician', 'Photographer', 'Carpenter', 'Plumber', 'IT Technician', 'DJ']

export default function WorkersPage() {
  const { filteredWorkers, setSearch, setSkill, selectedSkill, applyFilters } = useWorkersStore()
  const [localSearch, setLocalSearch] = useState('')

  useEffect(() => { applyFilters() }, [])

  return (
    <div>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(14,165,233,0.1) 100%), var(--bg-surface)', borderBottom: '1px solid var(--border)', padding: '3rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="badge badge-primary" style={{ display: 'inline-flex', marginBottom: '1rem' }}>👷 Hire Skilled Workers</div>
          <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', marginBottom: '0.75rem' }}>Find Verified Workers</h1>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '500px', margin: '0 auto 2rem' }}>
            Hire electricians, photographers, DJs, carpenters, and more — all verified and rated by real employers.
          </p>
          <div style={{ maxWidth: '480px', margin: '0 auto', display: 'flex', background: 'var(--bg-card)', border: '1.5px solid var(--border-light)', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '0 1.25rem', gap: '0.5rem' }}>
              <Search size={16} color="var(--text-muted)" />
              <input
                className="input"
                style={{ background: 'transparent', border: 'none', padding: '0.85rem 0' }}
                placeholder="Search skill, name, or location..."
                value={localSearch}
                onChange={e => { setLocalSearch(e.target.value); setSearch(e.target.value) }}
              />
            </div>
            <button className="btn btn-primary" style={{ margin: '0.3rem', borderRadius: 'var(--radius-full)' }}>Search</button>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '2.5rem 1.5rem' }}>
        {/* Skill Filter Pills */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {SKILLS.map(skill => (
            <button key={skill} onClick={() => setSkill(skill)}
              style={{ padding: '0.45rem 1rem', borderRadius: 'var(--radius-full)', border: '1.5px solid', cursor: 'pointer', fontSize: '0.85rem', fontWeight: selectedSkill === skill ? 600 : 400, transition: 'all 0.2s', background: selectedSkill === skill ? 'var(--primary)' : 'transparent', borderColor: selectedSkill === skill ? 'var(--primary)' : 'var(--border)', color: selectedSkill === skill ? '#fff' : 'var(--text-secondary)' }}>
              {skill === 'all' ? '🔍 All Skills' : skill}
            </button>
          ))}
        </div>

        {/* Workers Grid */}
        {filteredWorkers.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--text-secondary)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>👷</div>
            <h3>No workers found</h3>
          </div>
        ) : (
          <div className="workers-grid">
            {filteredWorkers.map(worker => (
              <Link key={worker.id} to={`/workers/${worker.id}`} style={{ textDecoration: 'none' }}>
                <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {/* Header */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <div style={{ position: 'relative' }}>
                      <img src={worker.avatar} alt={worker.name} style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--bg-raised)' }} />
                      <span className={`status-dot ${worker.available ? 'online' : 'offline'}`} style={{ position: 'absolute', bottom: 2, right: 2, border: '2px solid var(--bg-card)' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.1rem' }}>{worker.name}</div>
                      <div style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 500 }}>{worker.skill}</div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-secondary)', fontSize: '0.78rem', marginTop: '0.2rem' }}>
                        <MapPin size={11} /> {worker.location}
                      </div>
                    </div>
                    {worker.verified && <Shield size={16} color="var(--success)" title="Verified" />}
                  </div>

                  {/* Skills */}
                  <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                    {worker.skills.slice(0, 3).map(s => (
                      <span key={s} className="tag" style={{ fontSize: '0.72rem' }}>{s}</span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.75rem 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
                    {[
                      [worker.rating, '⭐ Rating'],
                      [worker.reviewCount, '💬 Reviews'],
                      [worker.completedJobs, '✅ Jobs'],
                    ].map(([val, label]) => (
                      <div key={label} style={{ textAlign: 'center' }}>
                        <div style={{ fontWeight: 700, fontSize: '0.95rem', fontFamily: 'var(--font-display)' }}>{val}</div>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>{label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Rate + CTA */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div>
                      <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>{worker.dailyRate.toLocaleString()} RWF</span>
                      <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}> / day</span>
                    </div>
                    <span className="btn btn-primary btn-sm" style={{ pointerEvents: 'none' }}>View Profile</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
