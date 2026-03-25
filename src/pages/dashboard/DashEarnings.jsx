import { DollarSign, TrendingUp, ArrowUpRight, ArrowDownRight } from 'lucide-react'

const MOCK_TRANSACTIONS = [
  { id: 'tx1', description: 'Camera Kit rental — Marie Uwase', date: '2026-03-22', amount: 50000, type: 'credit' },
  { id: 'tx2', description: 'Platform fee (10%)', date: '2026-03-22', amount: -5000, type: 'debit' },
  { id: 'tx3', description: 'Sound System rental — Patrick Nzima', date: '2026-03-18', amount: 80000, type: 'credit' },
  { id: 'tx4', description: 'Platform fee (10%)', date: '2026-03-18', amount: -8000, type: 'debit' },
  { id: 'tx5', description: 'Concrete Mixer rental — Claude H.', date: '2026-03-12', amount: 135000, type: 'credit' },
  { id: 'tx6', description: 'Platform fee (10%)', date: '2026-03-12', amount: -13500, type: 'debit' },
]

const totalEarned = MOCK_TRANSACTIONS.filter(t => t.type === 'credit').reduce((s, t) => s + t.amount, 0)
const totalFees = Math.abs(MOCK_TRANSACTIONS.filter(t => t.type === 'debit').reduce((s, t) => s + t.amount, 0))
const netEarnings = totalEarned - totalFees

const BAR_DATA = [
  { month: 'Jan', amount: 0 },
  { month: 'Feb', amount: 45000 },
  { month: 'Mar', amount: netEarnings },
]
const maxBar = Math.max(...BAR_DATA.map(b => b.amount), 1)

export default function DashEarnings() {
  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Earnings</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>Your financial overview on RentaTool Rwanda</p>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem', marginBottom: '2rem' }}>
        {[
          { label: 'Gross Revenue', value: totalEarned, color: 'var(--primary)', icon: '💰' },
          { label: 'Platform Fees', value: totalFees, color: 'var(--danger)', icon: '📊' },
          { label: 'Net Earnings', value: netEarnings, color: 'var(--success)', icon: '🏦' },
        ].map(({ label, value, color, icon }) => (
          <div key={label} className="card" style={{ padding: '1.5rem' }}>
            <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{icon}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-display)', color, marginBottom: '0.25rem' }}>
              {value.toLocaleString()} RWF
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Simple Bar Chart */}
      <div className="card" style={{ padding: '1.75rem', marginBottom: '1.5rem' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem' }}>Monthly Revenue</h3>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1.5rem', height: 140, paddingBottom: '2rem', position: 'relative', borderBottom: '1px solid var(--border)' }}>
          {BAR_DATA.map(({ month, amount }) => (
            <div key={month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem', height: '100%', justifyContent: 'flex-end' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{amount > 0 ? `${(amount / 1000).toFixed(0)}K` : '—'}</div>
              <div style={{ width: '100%', maxWidth: 60, background: amount > 0 ? 'linear-gradient(180deg, var(--primary) 0%, rgba(14,165,233,0.4) 100%)' : 'var(--bg-raised)', borderRadius: '6px 6px 0 0', height: `${(amount / maxBar) * 100}%`, minHeight: amount > 0 ? 8 : 0, transition: 'height 0.8s ease', border: amount > 0 ? '1px solid rgba(14,165,233,0.3)' : '1px solid var(--border)' }} />
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', position: 'absolute', bottom: 4 }}>{month}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Transactions */}
      <div className="card" style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1rem', marginBottom: '1.25rem' }}>Transaction History</h3>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {MOCK_TRANSACTIONS.map((tx, i) => (
            <div key={tx.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.85rem 0', borderBottom: i < MOCK_TRANSACTIONS.length - 1 ? '1px solid var(--border)' : 'none' }}>
              <div style={{ width: 36, height: 36, borderRadius: 'var(--radius-sm)', background: tx.type === 'credit' ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {tx.type === 'credit' ? <ArrowUpRight size={16} color="var(--success)" /> : <ArrowDownRight size={16} color="var(--danger)" />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.85rem', marginBottom: '0.15rem' }}>{tx.description}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{tx.date}</div>
              </div>
              <div style={{ fontWeight: 700, color: tx.type === 'credit' ? 'var(--success)' : 'var(--danger)', fontFamily: 'var(--font-display)', fontSize: '0.95rem' }}>
                {tx.type === 'credit' ? '+' : ''}{tx.amount.toLocaleString()} RWF
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
