import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { MapPin, Star, Shield, Clock, ArrowLeft, Calendar, MessageSquare, ChevronLeft, ChevronRight, CheckCircle, AlertCircle } from 'lucide-react'
import { useToolsStore } from '../stores/useToolsStore'
import { useAuthStore } from '../stores/useAuthStore'
import { useBookingStore } from '../stores/useBookingStore'

function formatRWF(n) { return `${n.toLocaleString()} RWF` }

export default function ToolDetailPage() {
  const { toolId } = useParams()
  const navigate = useNavigate()
  const { getToolById } = useToolsStore()
  const { isAuthenticated, user } = useAuthStore()
  const { createBooking, startNegotiation } = useBookingStore()

  const tool = getToolById(toolId)
  const [imgIdx, setImgIdx] = useState(0)
  const [days, setDays] = useState(1)
  const [startDate, setStartDate] = useState('')
  const [offerPrice, setOfferPrice] = useState('')
  const [offerMsg, setOfferMsg] = useState('')
  const [tab, setTab] = useState('book')
  const [booked, setBooked] = useState(false)
  const [negotiated, setNegotiated] = useState(false)

  if (!tool) return (
    <div style={{ textAlign: 'center', padding: '6rem 2rem' }}>
      <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🔍</div>
      <h2 style={{ marginBottom: '1rem' }}>Tool not found</h2>
      <Link to="/browse" className="btn btn-primary">← Back to Browse</Link>
    </div>
  )

  const total = tool.price * days
  const stars = Array.from({ length: 5 }, (_, i) => i < Math.floor(tool.rating))

  const handleBook = () => {
    if (!isAuthenticated) { navigate('/auth/login'); return }
    createBooking({ toolId: tool.id, toolTitle: tool.title, ownerId: tool.owner.id, renterId: user.id, days, startDate, totalPrice: total, depositAmount: tool.depositAmount })
    setBooked(true)
  }

  const handleNegotiate = () => {
    if (!isAuthenticated) { navigate('/auth/login'); return }
    startNegotiation({ toolId: tool.id, toolTitle: tool.title, ownerId: tool.owner.id, renterId: user.id, offeredPrice: Number(offerPrice), message: offerMsg })
    setNegotiated(true)
  }

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto', padding: '2rem 1.5rem' }}>
      {/* Back */}
      <button onClick={() => navigate(-1)} className="btn btn-ghost btn-sm" style={{ marginBottom: '1.5rem' }}>
        <ArrowLeft size={16} /> Back
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '2.5rem', alignItems: 'start' }}>
        {/* Left */}
        <div>
          {/* Image Gallery */}
          <div style={{ position: 'relative', borderRadius: 'var(--radius-xl)', overflow: 'hidden', aspectRatio: '16/10', marginBottom: '1.5rem', background: 'var(--bg-raised)' }}>
            <img src={tool.images[imgIdx]} alt={tool.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            {!tool.available && (
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span className="badge badge-danger" style={{ fontSize: '1rem', padding: '0.5rem 1.5rem' }}>Currently Unavailable</span>
              </div>
            )}
            <div style={{ position: 'absolute', top: '1rem', left: '1rem' }}>
              <span className="badge badge-primary">{tool.category}</span>
            </div>
          </div>

          {/* Info */}
          <div style={{ marginBottom: '1.5rem' }}>
            <h1 style={{ fontSize: '1.7rem', marginBottom: '0.5rem' }}>{tool.title}</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                <MapPin size={14} /> {tool.location}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.88rem' }}>
                <Star size={14} fill="var(--accent)" color="var(--accent)" />
                <strong>{tool.rating}</strong>
                <span style={{ color: 'var(--text-muted)' }}>({tool.reviewCount} reviews)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <Clock size={14} /> Min. {tool.minRentalDays} day{tool.minRentalDays > 1 ? 's' : ''}
              </div>
            </div>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.95rem' }}>{tool.description}</p>
          </div>

          {/* Specs */}
          <div className="card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '1rem' }}>Specifications</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '1rem' }}>
              {Object.entries(tool.specs).map(([key, val]) => (
                <div key={key} style={{ background: 'var(--bg-raised)', borderRadius: 'var(--radius-sm)', padding: '0.75rem' }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>{key}</div>
                  <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{val}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tags */}
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {tool.tags.map(t => <span key={t} className="tag">{t}</span>)}
          </div>
        </div>

        {/* Right - Booking Panel */}
        <div style={{ position: 'sticky', top: '88px' }}>
          {/* Owner Card */}
          <div className="card" style={{ padding: '1.25rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <img src={tool.owner.avatar} alt={tool.owner.name} style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--bg-raised)' }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, marginBottom: '0.2rem' }}>{tool.owner.name}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {tool.owner.verified && <><Shield size={12} color="var(--success)" /> <span style={{ color: 'var(--success)' }}>Verified</span></>}
                <span>·</span>
                <Star size={12} fill="var(--accent)" color="var(--accent)" />
                <span>{tool.owner.rating}</span>
              </div>
            </div>
            <Link to={`/messages`} className="btn btn-ghost btn-sm"><MessageSquare size={14} /></Link>
          </div>

          {/* Price + Tabs */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <span style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>{formatRWF(tool.price)}</span>
              <span style={{ color: 'var(--text-muted)' }}>/ day</span>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', background: 'var(--bg-raised)', borderRadius: 'var(--radius-sm)', padding: '3px', marginBottom: '1.25rem' }}>
              {[['book', 'Book Now'], ['negotiate', 'Negotiate']].map(([key, label]) => (
                <button key={key} onClick={() => setTab(key)}
                  style={{ flex: 1, padding: '0.5rem', borderRadius: 'var(--radius-sm)', background: tab === key ? 'var(--bg-card)' : 'transparent', border: tab === key ? '1px solid var(--border-light)' : '1px solid transparent', color: tab === key ? 'var(--text-primary)' : 'var(--text-secondary)', fontWeight: tab === key ? 600 : 400, fontSize: '0.85rem', cursor: 'pointer', transition: 'var(--transition)' }}>
                  {label}
                </button>
              ))}
            </div>

            {tab === 'book' ? (
              booked ? (
                <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                  <CheckCircle size={40} color="var(--success)" style={{ margin: '0 auto 0.75rem' }} />
                  <h3 style={{ marginBottom: '0.5rem' }}>Booking Requested!</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>The owner will confirm within 24 hours.</p>
                  <Link to="/dashboard/bookings" className="btn btn-primary" style={{ marginTop: '1rem', display: 'inline-flex' }}>View My Bookings</Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="form-group">
                    <label>Start Date</label>
                    <input type="date" className="input" value={startDate} onChange={e => setStartDate(e.target.value)} min={new Date().toISOString().split('T')[0]} />
                  </div>
                  <div className="form-group">
                    <label>Number of Days</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <button onClick={() => setDays(Math.max(tool.minRentalDays, days - 1))} className="btn btn-ghost btn-sm" style={{ width: 36, height: 36, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>-</button>
                      <span style={{ fontWeight: 700, fontSize: '1.1rem', minWidth: 30, textAlign: 'center' }}>{days}</span>
                      <button onClick={() => setDays(days + 1)} className="btn btn-ghost btn-sm" style={{ width: 36, height: 36, padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
                    </div>
                  </div>
                  <div style={{ background: 'var(--bg-raised)', borderRadius: 'var(--radius-md)', padding: '1rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                      <span>{formatRWF(tool.price)} × {days} days</span>
                      <span>{formatRWF(total)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.75rem', color: 'var(--text-secondary)' }}>
                      <span>Security Deposit</span>
                      <span>{formatRWF(tool.depositAmount)}</span>
                    </div>
                    <div className="divider" style={{ marginBottom: '0.75rem' }} />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '1rem' }}>
                      <span>Total</span>
                      <span style={{ color: 'var(--primary)' }}>{formatRWF(total + tool.depositAmount)}</span>
                    </div>
                  </div>
                  <button onClick={handleBook} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '0.85rem' }} disabled={!tool.available}>
                    {tool.available ? '📅 Request Booking' : 'Not Available'}
                  </button>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center' }}>Free cancellation 24h before pickup</p>
                </div>
              )
            ) : (
              negotiated ? (
                <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                  <CheckCircle size={40} color="var(--success)" style={{ margin: '0 auto 0.75rem' }} />
                  <h3 style={{ marginBottom: '0.5rem' }}>Offer Sent!</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>The owner will review your offer and respond.</p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', background: 'var(--bg-raised)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                    Listed at <strong style={{ color: 'var(--primary)' }}>{formatRWF(tool.price)}/day</strong>. Make an offer below.
                  </p>
                  <div className="form-group">
                    <label>Your Offer (RWF / day)</label>
                    <input type="number" className="input" placeholder={`e.g. ${Math.round(tool.price * 0.85)}`} value={offerPrice} onChange={e => setOfferPrice(e.target.value)} />
                  </div>
                  <div className="form-group">
                    <label>Message to Owner</label>
                    <textarea className="input" rows={3} placeholder="Explain your use case, rental period..." value={offerMsg} onChange={e => setOfferMsg(e.target.value)} style={{ resize: 'vertical' }} />
                  </div>
                  <button onClick={handleNegotiate} className="btn btn-accent" style={{ width: '100%', justifyContent: 'center' }} disabled={!offerPrice}>
                    💬 Send Offer
                  </button>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
