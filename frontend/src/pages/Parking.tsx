import { useState, useEffect, useCallback } from 'react'
import Layout from '../components/Layout'
import { connectSocket } from '../services/socket'
import './Parking.css'

interface ParkingSpot {
  id: string
  spotNumber: string
  floor: number
  status: string
  type: string
  vehicleInfo: string | null
  reservedBy: string | null
  reservedAt: string | null
}

interface Toast {
  id: number
  message: string
  type: 'success' | 'error'
}

let toastId = 0

export default function Parking() {
  const [spots, setSpots] = useState<ParkingSpot[]>([])
  const [selectedSpot, setSelectedSpot] = useState<ParkingSpot | null>(null)
  const [evOnly, setEvOnly] = useState(false)
  const [myBooking, setMyBooking] = useState<ParkingSpot | null>(null)
  const [toast, setToast] = useState<Toast | null>(null)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(timer)
  }, [toast])

  const showToast = useCallback((message: string, type: 'success' | 'error') => {
    setToast({ id: ++toastId, message, type })
  }, [])

  const fetchSpots = useCallback(async () => {
    const res = await fetch('/api/parking/spots')
    if (res.ok) setSpots(await res.json())
  }, [])

  const fetchMyBooking = useCallback(async () => {
    const res = await fetch('/api/parking/booking/mine')
    if (res.ok) {
      const data = await res.json()
      setMyBooking(data)
    }
  }, [])

  useEffect(() => {
    fetchSpots()
    fetchMyBooking()

    const socket = connectSocket()
    const handleUpdate = () => { fetchSpots(); fetchMyBooking() }
    socket.on('parking:updated', handleUpdate)
    socket.on('parking:booked', handleUpdate)
    socket.on('parking:released', handleUpdate)

    return () => {
      socket.off('parking:updated', handleUpdate)
      socket.off('parking:booked', handleUpdate)
      socket.off('parking:released', handleUpdate)
    }
  }, [fetchSpots, fetchMyBooking])

  const handleBook = async (spotId: string) => {
    const res = await fetch(`/api/parking/spots/${spotId}/book`, { method: 'POST' })
    if (res.ok) {
      showToast('Spot booked!', 'success')
      setSelectedSpot(null)
      await Promise.all([fetchSpots(), fetchMyBooking()])
    } else {
      const err = await res.json()
      showToast(err.error || 'Failed to book spot', 'error')
    }
  }

  const handleRelease = async (spotId: string) => {
    const res = await fetch(`/api/parking/spots/${spotId}/release`, { method: 'POST' })
    if (res.ok) {
      showToast('Spot released', 'success')
      setSelectedSpot(null)
      await Promise.all([fetchSpots(), fetchMyBooking()])
    } else {
      showToast('Failed to release spot', 'error')
    }
  }

  const isMySpot = (spot: ParkingSpot) => spot.id === myBooking?.id
  const filtered = evOnly ? spots.filter((s) => s.type === 'ev') : spots

  return (
    <Layout>
      <div className="parking-page">
        {toast && (
          <div className={`toast toast-${toast.type}`} key={toast.id}>
            {toast.message}
          </div>
        )}

        <div className="parking-header">
          <h1>Parking Management</h1>
          <label className="ev-toggle">
            <input type="checkbox" checked={evOnly} onChange={(e) => setEvOnly(e.target.checked)} />
            EV bays only
          </label>
        </div>

        {myBooking && (
          <div className="card my-booking">
            <h3>My Booking</h3>
            <p>
              Spot <strong>{myBooking.spotNumber}</strong> — Floor {myBooking.floor}
              {' '}({myBooking.type === 'ev' ? 'EV Charging' : 'Standard'})
            </p>
            <button className="btn-danger" onClick={() => handleRelease(myBooking.id)}>
              Release Spot
            </button>
          </div>
        )}

        <div className="legend">
          <span className="legend-item"><span className="dot available" /> Available</span>
          <span className="legend-item"><span className="dot occupied" /> Occupied</span>
          <span className="legend-item"><span className="dot reserved" /> Reserved</span>
          <span className="legend-item"><span className="dot ev" /> EV Charging</span>
        </div>

        <div className="floor-plan">
          {filtered.map((spot) => (
            <button
              key={spot.id}
              className={`spot spot-${spot.status} ${spot.type === 'ev' ? 'spot-ev' : ''} ${isMySpot(spot) ? 'spot-mine' : ''}`}
              onClick={() => setSelectedSpot(spot)}
              title={`${spot.spotNumber} (${spot.status})`}
            >
              {spot.spotNumber}
              {isMySpot(spot) && <span className="mine-badge">YOU</span>}
            </button>
          ))}
        </div>

        {selectedSpot && (
          <div className="spot-detail card">
            <h3>Spot {selectedSpot.spotNumber}</h3>
            <p>Floor: {selectedSpot.floor}</p>
            <p>Status: <strong>{selectedSpot.status}</strong></p>
            <p>Type: {selectedSpot.type === 'ev' ? 'EV Charging' : 'Standard'}</p>
            {selectedSpot.vehicleInfo && <p>Vehicle: {selectedSpot.vehicleInfo}</p>}
            <div className="spot-actions">
              {selectedSpot.status === 'available' && !myBooking && (
                <button className="btn-primary" onClick={() => handleBook(selectedSpot.id)}>
                  Book this spot
                </button>
              )}
              {selectedSpot.status === 'available' && myBooking && (
                <p className="already-booked">You already have a booked spot. Booking a new one will release your current spot.</p>
              )}
              {isMySpot(selectedSpot) && (
                <button className="btn-danger" onClick={() => handleRelease(selectedSpot.id)}>
                  Release Spot
                </button>
              )}
              <button className="btn-secondary" onClick={() => setSelectedSpot(null)}>Close</button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  )
}
