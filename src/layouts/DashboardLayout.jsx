import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../stores/useAuthStore'
import { LayoutDashboard, PackageSearch, Calendar, DollarSign, UserCircle, LogOut, PlusCircle } from 'lucide-react'

const navItems = [
  { path: '/dashboard', label: 'Overview', icon: LayoutDashboard, end: true },
  { path: '/dashboard/listings', label: 'My Listings', icon: PackageSearch },
  { path: '/dashboard/bookings', label: 'Bookings', icon: Calendar },
  { path: '/dashboard/earnings', label: 'Earnings', icon: DollarSign },
  { path: '/dashboard/profile', label: 'Profile', icon: UserCircle },
]

export default function DashboardLayout() {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', minHeight: 'calc(100vh - 72px)' }}>
      {/* Sidebar */}
      <aside style={{ background: 'var(--bg-surface)', borderRight: '1px solid var(--border)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', position: 'sticky', top: '72px', height: 'calc(100vh - 72px)', overflowY: 'auto' }}>
        {/* User Info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '1rem', background: 'var(--bg-card)', borderRadius: 'var(--radius-md)', marginBottom: '1rem', border: '1px solid var(--border)' }}>
          <img src={user?.avatar} alt={user?.name} style={{ width: 44, height: 44, borderRadius: '50%', background: 'var(--bg-raised)' }} />
          <div>
            <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{user?.name}</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', textTransform: 'capitalize' }}>{user?.role}</div>
          </div>
        </div>

        {/* Nav Links */}
        {navItems.map(({ path, label, icon: Icon, end }) => (
          <NavLink key={path} to={path} end={end}
            style={({ isActive }) => ({
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: '0.7rem 1rem', borderRadius: 'var(--radius-md)',
              color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
              background: isActive ? 'rgba(14,165,233,0.1)' : 'transparent',
              fontWeight: isActive ? 600 : 400,
              transition: 'all 0.2s',
              textDecoration: 'none',
              border: isActive ? '1px solid rgba(14,165,233,0.2)' : '1px solid transparent',
            })}
          >
            <Icon size={18} /> {label}
          </NavLink>
        ))}

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <button className="btn btn-primary" style={{ justifyContent: 'center', width: '100%' }} onClick={() => navigate('/post-listing')}>
            <PlusCircle size={16} /> New Listing
          </button>
          <button className="btn btn-ghost" style={{ justifyContent: 'center', width: '100%' }} onClick={handleLogout}>
            <LogOut size={16} /> Log Out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main style={{ padding: '2rem', overflowY: 'auto' }}>
        <Outlet />
      </main>
    </div>
  )
}
