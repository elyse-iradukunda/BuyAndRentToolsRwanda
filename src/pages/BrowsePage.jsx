import { useState, useEffect } from 'react'
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react'
import { useToolsStore } from '../stores/useToolsStore'
import ToolCard from '../components/ToolCard'

export default function BrowsePage() {
  const {
    filteredTools, categories, selectedCategory, searchQuery, priceRange, sortBy,
    setSearch, setCategory, setPriceRange, setSortBy, applyFilters,
  } = useToolsStore()

  const [localSearch, setLocalSearch] = useState(searchQuery)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [localPrice, setLocalPrice] = useState(priceRange[1])

  useEffect(() => { applyFilters() }, [])

  const handleSearchChange = (e) => {
    setLocalSearch(e.target.value)
    setSearch(e.target.value)
  }

  const handlePriceChange = (e) => {
    const val = Number(e.target.value)
    setLocalPrice(val)
    setPriceRange([0, val])
  }

  return (
    <div>
      {/* Browse Header */}
      <div style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border)', padding: '2rem 0' }}>
        <div className="container">
          <h1 style={{ fontSize: '1.8rem', marginBottom: '0.25rem' }}>Browse Tools</h1>
          <p style={{ color: 'var(--text-secondary)' }}>{filteredTools.length} tools available</p>
        </div>
      </div>

      <div className="container" style={{ padding: '2rem 1.5rem', display: 'grid', gridTemplateColumns: '240px 1fr', gap: '2rem', alignItems: 'start' }}>
        {/* Sidebar Filters */}
        <aside style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', position: 'sticky', top: '88px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1rem' }}>Filters</h3>
            <button
              className="btn btn-ghost btn-sm"
              onClick={() => { setCategory('all'); setSearch(''); setPriceRange([0, 250000]); setLocalSearch(''); setLocalPrice(250000) }}
              style={{ fontSize: '0.75rem', color: 'var(--primary)', padding: '0.3rem 0.6rem' }}
            >
              Reset All
            </button>
          </div>

          {/* Category */}
          <div style={{ marginBottom: '1.5rem' }}>
            <h4 style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Category</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setCategory(cat.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.5rem',
                    padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)',
                    background: selectedCategory === cat.id ? 'rgba(14,165,233,0.12)' : 'transparent',
                    border: selectedCategory === cat.id ? '1px solid rgba(14,165,233,0.3)' : '1px solid transparent',
                    color: selectedCategory === cat.id ? 'var(--primary)' : 'var(--text-secondary)',
                    fontWeight: selectedCategory === cat.id ? 600 : 400,
                    fontSize: '0.85rem', cursor: 'pointer', textAlign: 'left', transition: 'var(--transition)',
                  }}
                >
                  <span>{cat.icon}</span> {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div style={{ marginBottom: '1.5rem' }}>
            <h4 style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Max Price / Day</h4>
            <input type="range" min="0" max="250000" step="5000" value={localPrice} onChange={handlePriceChange} style={{ width: '100%' }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.4rem' }}>
              <span>0 RWF</span>
              <span style={{ color: 'var(--primary)', fontWeight: 600 }}>{localPrice.toLocaleString()} RWF</span>
            </div>
          </div>

          {/* Availability */}
          <div>
            <h4 style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Availability</h4>
            {['Available Now', 'All Listings'].map(opt => (
              <label key={opt} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', padding: '0.35rem 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                <input type="radio" name="availability" defaultChecked={opt === 'All Listings'} style={{ accentColor: 'var(--primary)' }} />
                {opt}
              </label>
            ))}
          </div>
        </aside>

        {/* Main Area */}
        <div>
          {/* Search + Sort Bar */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{ flex: 1, minWidth: '200px', display: 'flex', alignItems: 'center', gap: '0.75rem', background: 'var(--bg-card)', border: '1.5px solid var(--border)', borderRadius: 'var(--radius-full)', padding: '0 1rem' }}>
              <Search size={16} color="var(--text-muted)" />
              <input
                className="input"
                style={{ background: 'transparent', border: 'none', padding: '0.65rem 0' }}
                placeholder="Search by keyword..."
                value={localSearch}
                onChange={handleSearchChange}
              />
              {localSearch && <button onClick={() => { setLocalSearch(''); setSearch('') }} style={{ color: 'var(--text-muted)', background: 'none', border: 'none', cursor: 'pointer' }}><X size={15} /></button>}
            </div>
            <select
              className="input"
              style={{ width: 'auto', borderRadius: 'var(--radius-full)', paddingLeft: '1rem', paddingRight: '2rem' }}
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
            >
              <option value="featured">Featured First</option>
              <option value="rating">Highest Rated</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
            </select>
          </div>

          {/* Active Filters */}
          {selectedCategory !== 'all' && (
            <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Active:</span>
              <button
                onClick={() => setCategory('all')}
                style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', background: 'rgba(14,165,233,0.1)', border: '1px solid rgba(14,165,233,0.25)', borderRadius: 'var(--radius-full)', padding: '0.2rem 0.7rem', fontSize: '0.8rem', color: 'var(--primary)', cursor: 'pointer' }}
              >
                {selectedCategory} <X size={12} />
              </button>
            </div>
          )}

          {/* Tools Grid */}
          {filteredTools.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-secondary)' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
              <h3 style={{ marginBottom: '0.5rem' }}>No tools found</h3>
              <p>Try adjusting your filters or search query</p>
            </div>
          ) : (
            <div className="tools-grid">
              {filteredTools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
