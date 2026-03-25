import { useNavigate } from 'react-router-dom'
import { useToolsStore } from '../../stores/useToolsStore'
import { useAuthStore } from '../../stores/useAuthStore'
import { PlusCircle, MapPin, Star, Eye, Edit, Trash2 } from 'lucide-react'

export default function DashListings() {
  const { tools } = useToolsStore()
  const { user } = useAuthStore()
  const navigate = useNavigate()

  // Show all tools in demo (normally filtered by owner)
  const myTools = tools.slice(0, 4)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>My Listings</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>{myTools.length} active listings</p>
        </div>
        <button onClick={() => navigate('/post-listing')} className="btn btn-primary">
          <PlusCircle size={16} /> New Listing
        </button>
      </div>

      {myTools.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📦</div>
          <h3 style={{ marginBottom: '0.5rem' }}>No listings yet</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Start earning by listing your tools</p>
          <button onClick={() => navigate('/post-listing')} className="btn btn-primary">Post Your First Listing</button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {myTools.map(tool => (
            <div key={tool.id} className="card" style={{ padding: '1.25rem', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
              <img src={tool.images[0]} alt={tool.title} style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 'var(--radius-md)', flexShrink: 0 }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{tool.title}</div>
                <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: 'var(--text-secondary)', flexWrap: 'wrap' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><MapPin size={12} /> {tool.location}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}><Star size={12} fill="var(--accent)" color="var(--accent)" /> {tool.rating} ({tool.reviewCount})</span>
                </div>
              </div>
              <div style={{ textAlign: 'right', minWidth: 120 }}>
                <div style={{ fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-display)', fontSize: '1.05rem' }}>{tool.price.toLocaleString()} RWF</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>per {tool.priceUnit}</div>
              </div>
              <span className={`badge ${tool.available ? 'badge-success' : 'badge-danger'}`}>{tool.available ? 'Active' : 'Unavailable'}</span>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <button className="btn btn-ghost btn-sm btn-icon" onClick={() => navigate(`/tools/${tool.id}`)} title="View"><Eye size={15} /></button>
                <button className="btn btn-ghost btn-sm btn-icon" title="Edit"><Edit size={15} /></button>
                <button className="btn btn-ghost btn-sm btn-icon" title="Delete" style={{ color: 'var(--danger)' }}><Trash2 size={15} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
