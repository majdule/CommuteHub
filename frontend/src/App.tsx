import { Routes, Route, Navigate } from 'react-router-dom'
import { useIsAuthenticated } from '@azure/msal-react'
import Dashboard from './pages/Dashboard'
import Rides from './pages/Rides'
import Parking from './pages/Parking'
import Profile from './pages/Profile'
import Leaderboard from './pages/Leaderboard'
import Rewards from './pages/Rewards'
import Analytics from './pages/Analytics'
import TeamsConfig from './pages/TeamsConfig'
import Notifications from './pages/Notifications'
import Login from './pages/Login'

export default function App() {
  const isAuthenticated = useIsAuthenticated()
  const devSkipAuth = import.meta.env.VITE_DEV_SKIP_AUTH === 'true'

  if (!isAuthenticated && !devSkipAuth) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/rides" element={<Rides />} />
      <Route path="/parking" element={<Parking />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/leaderboard" element={<Leaderboard />} />
      <Route path="/rewards" element={<Rewards />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/teams" element={<TeamsConfig />} />
      <Route path="/notifications" element={<Notifications />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
