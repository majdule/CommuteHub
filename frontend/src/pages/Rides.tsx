import { useState, useEffect, useCallback } from 'react'
import Layout from '../components/Layout'
import './Rides.css'

interface RideOffer {
  id: string
  driverId: string
  origin: { address: string }
  destination: { address: string }
  departureTime: string
  availableSeats: number
  preferences: { evOnly: boolean; quietRide: boolean; petFriendly: boolean }
}

interface Toast {
  id: number
  message: string
  type: 'success' | 'error'
}

const today = new Date().toISOString().slice(0, 10)
let toastId = 0

function openTeamsChat(subject: string) {
  const url = `https://teams.microsoft.com/l/chat/0/0?users=&topicName=${encodeURIComponent(subject)}&message=${encodeURIComponent('Check out this ride on CommuteHub')}`
  window.open(url, '_blank')
}

export default function Rides() {
  const [offers, setOffers] = useState<RideOffer[]>([])
  const [filters, setFilters] = useState({ date: today, evOnly: false, quietRide: false, petFriendly: false })
  const [showOfferForm, setShowOfferForm] = useState(false)
  const [offerForm, setOfferForm] = useState({
    origin: '', destination: '', departureTime: '', availableSeats: 1,
    evOnly: false, quietRide: false, petFriendly: false,
  })
  const [submitting, setSubmitting] = useState<Set<string>>(new Set())
  const [requested, setRequested] = useState<Set<string>>(new Set())
  const [toast, setToast] = useState<Toast | null>(null)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), toast.type === 'error' ? 6000 : 4000)
    return () => clearTimeout(timer)
  }, [toast])

  const showToast = useCallback((message: string, type: 'success' | 'error') => {
    setToast({ id: ++toastId, message, type })
  }, [])

  const searchRides = async () => {
    const params = new URLSearchParams()
    if (filters.date) params.set('date', filters.date)
    if (filters.evOnly) params.set('evOnly', 'true')
    if (filters.quietRide) params.set('quietRide', 'true')
    if (filters.petFriendly) params.set('petFriendly', 'true')

    const res = await fetch(`/api/rides/offers?${params}`)
    if (res.ok) setOffers(await res.json())
  }

  const createOffer = async () => {
    await fetch('/api/rides/offers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        origin: { address: offerForm.origin, lat: 0, lng: 0 },
        destination: { address: offerForm.destination, lat: 0, lng: 0 },
        departureTime: offerForm.departureTime,
        availableSeats: offerForm.availableSeats,
        preferences: { evOnly: offerForm.evOnly, quietRide: offerForm.quietRide, petFriendly: offerForm.petFriendly },
      }),
    })
    setShowOfferForm(false)
    setOfferForm({ origin: '', destination: '', departureTime: '', availableSeats: 1, evOnly: false, quietRide: false, petFriendly: false })
    searchRides()
  }

  const requestRide = async (rideOfferId: string) => {
    if (submitting.has(rideOfferId)) return
    setSubmitting((prev) => new Set(prev).add(rideOfferId))
    try {
      const res = await fetch('/api/rides/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rideOfferId }),
      })
      if (res.ok) {
        setRequested((prev) => new Set(prev).add(rideOfferId))
        showToast('Ride request sent!', 'success')
      } else {
        const err = await res.json()
        showToast(err.error || 'Failed to send request', 'error')
      }
    } catch {
      showToast('Network error. Please try again.', 'error')
    } finally {
      setSubmitting((prev) => {
        const next = new Set(prev)
        next.delete(rideOfferId)
        return next
      })
    }
  }

  const requestAndNotify = async (offer: RideOffer) => {
    await requestRide(offer.id)
    if (requested.has(offer.id)) {
      openTeamsChat(`Ride Request: ${offer.origin.address} → ${offer.destination.address}`)
    }
  }

  return (
    <Layout>
      <div className="rides-page">
        {toast && (
          <div className={`toast toast-${toast.type}`} key={toast.id}>
            {toast.message}
          </div>
        )}

        <div className="rides-header">
          <h1>Ride Finder</h1>
          <button className="btn-primary" onClick={() => setShowOfferForm(!showOfferForm)}>
            {showOfferForm ? 'Cancel' : 'Offer a Ride'}
          </button>
        </div>

        {showOfferForm && (
          <div className="card offer-form">
            <h3>Offer a Ride</h3>
            <div className="form-grid">
              <input placeholder="Origin address" value={offerForm.origin} onChange={(e) => setOfferForm({ ...offerForm, origin: e.target.value })} />
              <input placeholder="Destination address" value={offerForm.destination} onChange={(e) => setOfferForm({ ...offerForm, destination: e.target.value })} />
              <input type="datetime-local" value={offerForm.departureTime} onChange={(e) => setOfferForm({ ...offerForm, departureTime: e.target.value })} />
              <input type="number" min={1} placeholder="Available seats" value={offerForm.availableSeats} onChange={(e) => setOfferForm({ ...offerForm, availableSeats: parseInt(e.target.value) })} />
            </div>
            <div className="preference-toggles">
              <label><input type="checkbox" checked={offerForm.evOnly} onChange={(e) => setOfferForm({ ...offerForm, evOnly: e.target.checked })} /> EV only</label>
              <label><input type="checkbox" checked={offerForm.quietRide} onChange={(e) => setOfferForm({ ...offerForm, quietRide: e.target.checked })} /> Quiet ride</label>
              <label><input type="checkbox" checked={offerForm.petFriendly} onChange={(e) => setOfferForm({ ...offerForm, petFriendly: e.target.checked })} /> Pet friendly</label>
            </div>
            <button className="btn-primary" onClick={createOffer}>Publish Ride</button>
          </div>
        )}

        <div className="card search-panel">
          <h3>Search Rides</h3>
          <div className="search-bar">
            <input type="date" value={filters.date} onChange={(e) => setFilters({ ...filters, date: e.target.value })} />
            <div className="filter-toggles">
              <label><input type="checkbox" checked={filters.evOnly} onChange={(e) => setFilters({ ...filters, evOnly: e.target.checked })} /> EV</label>
              <label><input type="checkbox" checked={filters.quietRide} onChange={(e) => setFilters({ ...filters, quietRide: e.target.checked })} /> Quiet</label>
              <label><input type="checkbox" checked={filters.petFriendly} onChange={(e) => setFilters({ ...filters, petFriendly: e.target.checked })} /> Pets</label>
            </div>
            <button className="btn-primary" onClick={searchRides}>Search</button>
          </div>
        </div>

        <div className="results">
          {offers.length === 0 ? (
            <p className="empty-state">No rides found. Try adjusting filters or offer a ride.</p>
          ) : (
            offers.map((offer) => {
              const isSubmitting = submitting.has(offer.id)
              const isRequested = requested.has(offer.id)
              return (
                <div key={offer.id} className="card ride-card">
                  <div className="ride-route">
                    <strong>{offer.origin.address}</strong> → <strong>{offer.destination.address}</strong>
                  </div>
                  <div className="ride-details">
                    <span>Departure: {new Date(offer.departureTime).toLocaleString()}</span>
                    <span>{offer.availableSeats} seat(s) available</span>
                  </div>
                  <div className="ride-preferences">
                    {offer.preferences.evOnly && <span className="badge">EV</span>}
                    {offer.preferences.quietRide && <span className="badge">Quiet</span>}
                    {offer.preferences.petFriendly && <span className="badge">Pets</span>}
                  </div>
                  <div className="ride-actions">
                    <button
                      className={`btn-secondary ${isSubmitting ? 'btn-loading' : ''} ${isRequested ? 'btn-requested' : ''}`}
                      disabled={isSubmitting || isRequested}
                      onClick={() => requestRide(offer.id)}
                    >
                      {isSubmitting ? 'Sending...' : isRequested ? 'Pending' : 'Request Ride'}
                    </button>
                    {!isRequested && (
                      <button
                        className={`btn-teams ${isSubmitting ? 'btn-loading' : ''}`}
                        disabled={isSubmitting}
                        onClick={() => requestAndNotify(offer)}
                      >
                        {isSubmitting ? 'Sending...' : 'Request & Chat in Teams'}
                      </button>
                    )}
                  </div>
                </div>
              )
            })
          )}
        </div>
      </div>
    </Layout>
  )
}
