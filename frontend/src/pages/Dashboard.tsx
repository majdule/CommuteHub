import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import { connectSocket } from '../services/socket'
import './Dashboard.css'

interface UpcomingRide {
  id: string
  driverName: string
  origin: string
  destination: string
  departureTime: string
}

interface ParkingSummary {
  available: number
  occupied: number
  total: number
}

interface EcoSummary {
  totalCo2Kg: number
  ecoPoints: number
}

export default function Dashboard() {
  const [rides, setRides] = useState<UpcomingRide[]>([])
  const [parking, setParking] = useState<ParkingSummary | null>(null)
  const [eco, setEco] = useState<EcoSummary | null>(null)

  useEffect(() => {
    fetch('/api/parking/spots/summary')
      .then((r) => r.json())
      .then(setParking)
      .catch(() => {})

    fetch('/api/profile/sustainability')
      .then((r) => r.json())
      .then((d) => setEco({ totalCo2Kg: d.totalCo2Kg, ecoPoints: d.ecoPoints }))
      .catch(() => {})

    const socket = connectSocket()
    socket.on('parking:updated', () => {
      fetch('/api/parking/spots/summary')
        .then((r) => r.json())
        .then(setParking)
        .catch(() => {})
    })

    return () => { socket.off('parking:updated') }
  }, [])

  const occupancyPct = parking ? Math.round((parking.occupied / parking.total) * 100) : 0

  return (
    <Layout>
      <div className="dashboard">
        <h1>Dashboard</h1>
        <div className="dashboard-grid">
          <div className="card">
            <h3>Upcoming Rides</h3>
            {rides.length === 0 ? (
              <p className="empty-state">No upcoming rides. Find one in Ride Finder.</p>
            ) : (
              <ul className="ride-list">
                {rides.map((r) => (
                  <li key={r.id}>
                    <strong>{r.driverName}</strong> — {r.origin} → {r.destination}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="card">
            <h3>Parking Occupancy</h3>
            <div className="gauge">
              <div className="gauge-fill" style={{ width: `${occupancyPct}%` }} />
            </div>
            <p className="gauge-label">
              {parking?.occupied ?? 0} / {parking?.total ?? 0} spots filled ({occupancyPct}%)
            </p>
            {occupancyPct > 90 && (
              <p className="alert">⚠ Limited parking available</p>
            )}
          </div>

          <div className="card">
            <h3>Sustainability</h3>
            <div className="eco-stats">
              <div className="eco-stat">
                <span className="eco-value">{eco?.ecoPoints ?? 0}</span>
                <span className="eco-label">Eco-points</span>
              </div>
              <div className="eco-stat">
                <span className="eco-value">{eco?.totalCo2Kg.toFixed(1) ?? 0}</span>
                <span className="eco-label">kg CO₂ saved</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
