import { useState } from 'react'
import Layout from '../components/Layout'
import './Notifications.css'

export default function Notifications() {
  const [prefs, setPrefs] = useState({
    rideRequests: true,
    rideAccepted: true,
    rideRejected: true,
    rideCancelled: true,
  })

  return (
    <Layout>
      <div className="notifications-page">
        <h1>Notification Preferences</h1>
        <div className="card">
          <h3>Teams Notifications</h3>
          <p className="subtitle">Choose which notifications you receive via Microsoft Teams.</p>
          <div className="pref-list">
            {([
              { key: 'rideRequests', label: 'Ride request received' },
              { key: 'rideAccepted', label: 'Ride request accepted' },
              { key: 'rideRejected', label: 'Ride request rejected' },
              { key: 'rideCancelled', label: 'Ride cancelled' },
            ] as const).map(({ key, label }) => (
              <label key={key} className="pref-item">
                <input
                  type="checkbox"
                  checked={prefs[key]}
                  onChange={() => setPrefs({ ...prefs, [key]: !prefs[key] })}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
          <button className="btn-primary" onClick={() => alert('Preferences saved!')}>
            Save Preferences
          </button>
        </div>
      </div>
    </Layout>
  )
}
