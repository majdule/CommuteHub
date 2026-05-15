import { NavLink } from 'react-router-dom'
import './Layout.css'

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/rides', label: 'Ride Finder', icon: '🚗' },
  { to: '/parking', label: 'Parking', icon: '🅿' },
  { to: '/profile', label: 'Profile', icon: '👤' },
  { to: '/leaderboard', label: 'Leaderboard', icon: '🏆' },
  { to: '/rewards', label: 'Rewards', icon: '🎁' },
  { to: '/analytics', label: 'Analytics', icon: '📈' },
]

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>CommuteHub</h2>
        </div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="main-content">{children}</main>
    </div>
  )
}
