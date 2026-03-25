import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useToolsStore } from '../stores/useToolsStore'
import { useAuthStore } from '../stores/useAuthStore'
import { CheckCircle, Upload, PlusCircle } from 'lucide-react'

const CATEGORIES = ['Construction', 'Agriculture', 'Photography', 'Events', 'Power Equipment', 'Electronics', 'Transportation', 'Cleaning']
const LOCATIONS = ['Kigali, Nyarugenge', 'Kigali, Gasabo', 'Kigali, Kicukiro', 'Musanze', 'Huye', 'Rubavu', 'Rwamagana', 'Gitarama']
const IMAGES = [
  'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80',
  'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80',
  'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&q=80',
  'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
]

export default function PostListingPage() {
  const navigate = useNavigate()
  const { addTool } = useToolsStore()
  const { user } = useAuthStore()
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    title: '', category: 'Construction', description: '', price: '', priceUnit: 'day',
    location: 'Kigali, Nyarugenge', depositAmount: '', minRentalDays: 1,
    tags: '', condition: 'excellent',
  })

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = () => {
    const imgIndex = CATEGORIES.indexOf(form.category) % IMAGES.length
    addTool({
      title: form.title,
      category: form.category,
      description: form.description,
      price: Number(form.price),
      priceUnit: form.priceUnit,
      location: form.location,
      depositAmount: Number(form.depositAmount) || 50000,
      minRentalDays: Number(form.minRentalDays),
      tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      images: [IMAGES[imgIndex]],
      specs: {},
      featured: false,
      owner: { id: user?.id || 'me', name: user?.name || 'You', avatar: user?.avatar || '', rating: user?.rating || 5.0, verified: user?.verified || false },
    })
    setSubmitted(true)
  }

  if (submitted) return (
    <div style={{ maxWidth: 600, margin: '6rem auto', textAlign: 'center', padding: '0 1.5rem' }}>
      <div style={{ width: 80, height: 80, background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
        <CheckCircle size={40} color="var(--success)" />
      </div>
      <h2 style={{ fontSize: '1.8rem', marginBottom: '0.75rem' }}>Listing Published! 🎉</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.7 }}>Your tool is now live on RentaTool Rwanda. Renters can find and book it.</p>
      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button onClick={() => navigate('/browse')} className="btn btn-primary">Browse Listings</button>
        <button onClick={() => navigate('/dashboard/listings')} className="btn btn-ghost">My Listings</button>
      </div>
    </div>
  )

  const steps = ['Basic Info', 'Details', 'Pricing']

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', padding: '2.5rem 1.5rem' }}>
      <h1 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Post a New Listing</h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>List your tool or equipment and start earning today.</p>

      {/* Step Indicator */}
      <div style={{ display: 'flex', alignItems: 'center', marginBottom: '2.5rem', gap: '0' }}>
        {steps.map((label, i) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', flex: i < steps.length - 1 ? 1 : 'none' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem' }}>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: step > i + 1 ? 'var(--success)' : step === i + 1 ? 'var(--primary)' : 'var(--bg-raised)', border: `2px solid ${step > i + 1 ? 'var(--success)' : step === i + 1 ? 'var(--primary)' : 'var(--border)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.85rem', transition: 'var(--transition)' }}>
                {step > i + 1 ? '✓' : i + 1}
              </div>
              <span style={{ fontSize: '0.75rem', color: step === i + 1 ? 'var(--primary)' : 'var(--text-muted)', fontWeight: step === i + 1 ? 600 : 400 }}>{label}</span>
            </div>
            {i < steps.length - 1 && <div style={{ flex: 1, height: 2, background: step > i + 1 ? 'var(--success)' : 'var(--border)', margin: '0 0.5rem', marginBottom: '1.4rem', transition: 'var(--transition)' }} />}
          </div>
        ))}
      </div>

      <div className="card" style={{ padding: '2rem' }}>
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="form-group">
              <label>Tool / Equipment Title *</label>
              <input name="title" className="input" placeholder="e.g. Canon DSLR Camera EOS 5D" value={form.title} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Category *</label>
              <select name="category" className="input" value={form.category} onChange={handleChange}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Location *</label>
              <select name="location" className="input" value={form.location} onChange={handleChange}>
                {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div style={{ background: 'var(--bg-raised)', border: '2px dashed var(--border)', borderRadius: 'var(--radius-lg)', padding: '2rem', textAlign: 'center', cursor: 'pointer', transition: 'var(--transition)' }}
              onMouseOver={e => e.currentTarget.style.borderColor = 'var(--primary)'}
              onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border)'}
            >
              <Upload size={28} color="var(--text-muted)" style={{ margin: '0 auto 0.75rem' }} />
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>Click to upload photos <span style={{ color: 'var(--text-muted)' }}>(auto-assigned in demo)</span></p>
            </div>
          </div>
        )}
        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div className="form-group">
              <label>Description *</label>
              <textarea name="description" className="input" rows={5} placeholder="Describe the tool, its condition, what it's good for..." value={form.description} onChange={handleChange} style={{ resize: 'vertical' }} required />
            </div>
            <div className="form-group">
              <label>Condition</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {['excellent', 'good', 'fair'].map(c => (
                  <button key={c} type="button" onClick={() => setForm({ ...form, condition: c })}
                    style={{ flex: 1, padding: '0.6rem', borderRadius: 'var(--radius-md)', border: `2px solid ${form.condition === c ? 'var(--primary)' : 'var(--border)'}`, background: form.condition === c ? 'rgba(14,165,233,0.1)' : 'transparent', color: form.condition === c ? 'var(--primary)' : 'var(--text-secondary)', cursor: 'pointer', transition: 'var(--transition)', fontSize: '0.85rem', textTransform: 'capitalize' }}>
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label>Tags (comma-separated)</label>
              <input name="tags" className="input" placeholder="e.g. Camera, Photography, Wedding" value={form.tags} onChange={handleChange} />
            </div>
            <div className="form-group">
              <label>Minimum Rental Days</label>
              <input name="minRentalDays" type="number" min={1} className="input" value={form.minRentalDays} onChange={handleChange} />
            </div>
          </div>
        )}
        {step === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label>Rental Price (RWF) *</label>
                <input name="price" type="number" className="input" placeholder="e.g. 25000" value={form.price} onChange={handleChange} required />
              </div>
              <div className="form-group">
                <label>Per</label>
                <select name="priceUnit" className="input" value={form.priceUnit} onChange={handleChange}>
                  <option value="day">Day</option>
                  <option value="week">Week</option>
                  <option value="hour">Hour</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label>Security Deposit (RWF)</label>
              <input name="depositAmount" type="number" className="input" placeholder="e.g. 100000" value={form.depositAmount} onChange={handleChange} />
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Held in escrow and refunded after return</span>
            </div>
            <div style={{ background: 'rgba(14,165,233,0.08)', border: '1px solid rgba(14,165,233,0.2)', borderRadius: 'var(--radius-md)', padding: '1rem', fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              💡 <strong>Platform fee:</strong> RentaTool takes a 10% commission on each successful rental. You receive 90% of the rental price.
            </div>
          </div>
        )}

        {/* Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem' }}>
          {step > 1 ? (
            <button onClick={() => setStep(s => s - 1)} className="btn btn-ghost">← Back</button>
          ) : <div />}
          {step < 3 ? (
            <button onClick={() => setStep(s => s + 1)} className="btn btn-primary" disabled={step === 1 && !form.title}>
              Next →
            </button>
          ) : (
            <button onClick={handleSubmit} className="btn btn-primary" disabled={!form.price}>
              <PlusCircle size={16} /> Publish Listing
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
