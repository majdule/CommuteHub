import { useState, useEffect, useCallback } from 'react'
import Layout from '../components/Layout'
import './Rewards.css'

interface Perk {
  name: string
  pointsCost: number
}

interface Redemption {
  id: string
  perk_name: string
  points_cost: number
  status: string
  created_at: string
}

interface Toast {
  id: number
  message: string
  type: 'success' | 'error'
}

let toastId = 0

export default function Rewards() {
  const [perks, setPerks] = useState<Perk[]>([])
  const [redemptions, setRedemptions] = useState<Redemption[]>([])
  const [ecoPoints, setEcoPoints] = useState(0)
  const [toast, setToast] = useState<Toast | null>(null)

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 4000)
    return () => clearTimeout(timer)
  }, [toast])

  const showToast = useCallback((message: string, type: 'success' | 'error') => {
    setToast({ id: ++toastId, message, type })
  }, [])

  const fetchSustainability = useCallback(async () => {
    const res = await fetch('/api/profile/sustainability')
    if (res.ok) {
      const d = await res.json()
      setEcoPoints(d.ecoPoints)
    }
  }, [])

  useEffect(() => {
    fetch('/api/leaderboard/perks').then((r) => r.ok && r.json()).then(setPerks)
    fetch('/api/leaderboard/perks/redemptions').then((r) => r.ok && r.json()).then(setRedemptions)
    fetchSustainability()
  }, [fetchSustainability])

  const redeem = async (perk: Perk) => {
    const res = await fetch('/api/leaderboard/perks/redeem', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ perkName: perk.name, pointsCost: perk.pointsCost }),
    })
    if (res.ok) {
      const r = await res.json()
      if (r.redemption) {
        setRedemptions((prev) => [r.redemption, ...prev])
      }
      showToast(`Redeemed ${perk.name}!`, 'success')
      fetchSustainability()
    } else {
      const err = await res.json()
      showToast(err.error || 'Redemption failed', 'error')
    }
  }

  return (
    <Layout>
      <div className="rewards-page">
        {toast && (
          <div className={`toast toast-${toast.type}`} key={toast.id}>
            {toast.message}
          </div>
        )}

        <h1>Rewards Catalogue</h1>
        <p className="points-balance">Your balance: <strong>{ecoPoints}</strong> Eco-points</p>

        <div className="rewards-grid">
          {perks.map((perk) => (
            <div key={perk.name} className="card reward-card">
              <h3>{perk.name}</h3>
              <p className="points-cost">{perk.pointsCost} points</p>
              <button
                className="btn-primary"
                disabled={ecoPoints < perk.pointsCost}
                onClick={() => redeem(perk)}
              >
                {ecoPoints >= perk.pointsCost ? 'Redeem' : 'Not enough points'}
              </button>
            </div>
          ))}
        </div>

        {redemptions.length > 0 && (
          <div className="card">
            <h3>Redemption History</h3>
            <table className="redemption-table">
              <thead>
                <tr>
                  <th>Perk</th>
                  <th>Cost</th>
                  <th>Status</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {redemptions.map((r) => (
                  <tr key={r.id}>
                    <td>{r.perk_name}</td>
                    <td>{r.points_cost}</td>
                    <td><span className={`badge badge-${r.status}`}>{r.status}</span></td>
                    <td>{new Date(r.created_at).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  )
}
