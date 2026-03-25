import { useBookingStore } from '../../stores/useBookingStore'
import { useAuthStore } from '../../stores/useAuthStore'
import { Calendar, Clock, CheckCircle, XCircle } from 'lucide-react'

const MOCK_BOOKINGS = [
  { id: 'b1', toolTitle: 'Professional DSLR Camera Kit', renterName: 'Marie Uwase', startDate: '2026-03-28', days: 2, totalPrice: 50000, status: 'pending' },
  { id: 'b2', toolTitle: 'DJ Sound System 5000W', renterName: 'Patrick Nzima', startDate: '2026-03-30', days: 1, totalPrice: 80000, status: 'confirmed' },
  { id: 'b3', toolTitle: 'Concrete Mixer 350L', renterName: 'Claude Habimana', startDate: '2026-03-20', days: 3, totalPrice: 135000, status: 'completed' },
]

const STATUS_MAP = {
  pending: { label: 'Pending', class: 'badge-accent', icon: Clock },
  confirmed: { label: 'Confirmed', class: 'badge-primary', icon: Calendar },
  completed: { label: 'Completed', class: 'badge-success', icon: CheckCircle },
  cancelled: { label: 'Cancelled', class: 'badge-danger', icon: XCircle },
}

export default function DashBookings() {
  const { bookings, updateBookingStatus } = useBookingStore()
  const { user } = useAuthStore()

  const allBookings = [...MOCK_BOOKINGS, ...bookings]

  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.5rem', marginBottom: '0.25rem' }}>Bookings</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>{allBookings.length} total bookings</p>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1.5rem' }}>
        {['All', 'Pending', 'Confirmed', 'Completed'].map(tab => (
          <button key={tab} className="btn btn-ghost btn-sm" style={{ borderRadius: 'var(--radius-full)', fontSize: '0.82rem' }}>{tab}</button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {allBookings.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📅</div>
            <h3 style={{ marginBottom: '0.5rem' }}>No bookings yet</h3>
            <p style={{ color: 'var(--text-secondary)' }}>Bookings will appear here once made.</p>
          </div>
        ) : (
          allBookings.map(booking => {
            const status = STATUS_MAP[booking.status] || STATUS_MAP.pending
            const StatusIcon = status.icon
            return (
              <div key={booking.id} className="card" style={{ padding: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, marginBottom: '0.35rem' }}>{booking.toolTitle}</div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginBottom: '0.5rem' }}>
                      Renter: <strong>{booking.renterName || 'You'}</strong> · {booking.startDate} · {booking.days} day{booking.days > 1 ? 's' : ''}
                    </div>
                    <div style={{ fontWeight: 700, color: 'var(--primary)', fontFamily: 'var(--font-display)' }}>
                      {(booking.totalPrice || 0).toLocaleString()} RWF
                    </div>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.75rem' }}>
                    <span className={`badge ${status.class}`} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <StatusIcon size={12} /> {status.label}
                    </span>
                    {booking.status === 'pending' && (
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button className="btn btn-sm btn-primary" style={{ fontSize: '0.78rem' }} onClick={() => updateBookingStatus(booking.id, 'confirmed')}>
                          ✓ Accept
                        </button>
                        <button className="btn btn-sm btn-ghost" style={{ fontSize: '0.78rem', color: 'var(--danger)' }} onClick={() => updateBookingStatus(booking.id, 'cancelled')}>
                          ✕ Decline
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}
