import { Link } from 'react-router-dom'
import { MapPin, Star, Clock, Shield } from 'lucide-react'

function formatRWF(amount) {
  return `${amount.toLocaleString()} RWF`
}

export default function ToolCard({ tool }) {
  const { id, title, category, price, priceUnit, location, images, owner, rating, reviewCount, available, featured, tags } = tool

  return (
    <Link to={`/tools/${id}`} style={{ textDecoration: 'none' }}>
      <div className="card" style={{ position: 'relative', cursor: 'pointer' }}>
        {/* Image */}
        <div style={{ position: 'relative', aspectRatio: '4/3', overflow: 'hidden' }}>
          <img
            src={images[0]}
            alt={title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
          />
          {/* Overlays */}
          <div style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {featured && <span className="badge badge-accent">⭐ Featured</span>}
            {!available && <span className="badge badge-danger">Unavailable</span>}
          </div>
          <div style={{ position: 'absolute', top: '0.75rem', right: '0.75rem' }}>
            <span className="badge badge-primary">{category}</span>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: '1.1rem' }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.35rem', lineHeight: 1.3, color: 'var(--text-primary)' }}>{title}</h3>

          {/* Location */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: 'var(--text-secondary)', fontSize: '0.8rem', marginBottom: '0.75rem' }}>
            <MapPin size={12} /> {location}
          </div>

          {/* Tags */}
          <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap', marginBottom: '0.85rem' }}>
            {tags.slice(0, 3).map(tag => (
              <span key={tag} className="tag" style={{ fontSize: '0.72rem', padding: '0.2rem 0.55rem' }}>{tag}</span>
            ))}
          </div>

          {/* Owner + Rating */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <img src={owner.avatar} alt={owner.name} style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--bg-raised)' }} />
              <div>
                <div style={{ fontSize: '0.78rem', fontWeight: 500 }}>{owner.name}</div>
                {owner.verified && <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.7rem', color: 'var(--success)' }}><Shield size={10} /> Verified</div>}
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.8rem' }}>
              <Star size={13} fill="var(--accent)" color="var(--accent)" />
              <span style={{ fontWeight: 600 }}>{rating}</span>
              <span style={{ color: 'var(--text-muted)' }}>({reviewCount})</span>
            </div>
          </div>

          {/* Price */}
          <div style={{ marginTop: '0.8rem', display: 'flex', alignItems: 'baseline', gap: '0.35rem' }}>
            <span style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>{formatRWF(price)}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>/ {priceUnit}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
