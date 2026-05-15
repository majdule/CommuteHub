import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import './Profile.css'

interface ProfileData {
  id: string
  name: string
  email: string
  department: string
  role: string
  homeLocation: { address: string } | null
}

interface Vehicle {
  id: string
  make: string
  model: string
  licensePlate: string
  color: string
  capacity: number
  isEV: boolean
}

interface SustainabilityData {
  totalCo2Kg: number
  ecoPoints: number
  history: Array<{ rideId: string; kgSaved: number; timestamp: string }>
}

const emptyVehicle = { make: '', model: '', licensePlate: '', color: '', capacity: 4, isEV: false }

export default function Profile() {
  const [profile, setProfile] = useState<ProfileData | null>(null)
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [sustainability, setSustainability] = useState<SustainabilityData | null>(null)
  const [editing, setEditing] = useState(false)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newVehicle, setNewVehicle] = useState(emptyVehicle)
  const [editingVehicleId, setEditingVehicleId] = useState<string | null>(null)
  const [editVehicle, setEditVehicle] = useState<Vehicle | null>(null)

  useEffect(() => {
    fetch('/api/profile').then((r) => r.ok && r.json()).then(setProfile)
    fetch('/api/profile/vehicles').then((r) => r.ok && r.json()).then(setVehicles)
    fetch('/api/profile/sustainability').then((r) => r.ok && r.json()).then(setSustainability)
  }, [])

  const saveProfile = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = new FormData(e.currentTarget)
    await fetch('/api/profile', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: form.get('name'),
        department: form.get('department'),
        homeLocation: { address: form.get('homeAddress'), lat: 0, lng: 0 },
      }),
    })
    setEditing(false)
  }

  const addVehicle = async () => {
    if (!newVehicle.make || !newVehicle.model || !newVehicle.licensePlate) return
    const res = await fetch('/api/profile/vehicles', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newVehicle),
    })
    if (res.ok) {
      const v = await res.json()
      setVehicles((prev) => [...prev, v])
      setShowAddForm(false)
      setNewVehicle(emptyVehicle)
    }
  }

  const startEditVehicle = (v: Vehicle) => {
    setEditingVehicleId(v.id)
    setEditVehicle({ ...v })
  }

  const saveEditVehicle = async () => {
    if (!editVehicle) return
    const res = await fetch(`/api/profile/vehicles/${editVehicle.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editVehicle),
    })
    if (res.ok) {
      const updated = await res.json()
      setVehicles((prev) => prev.map((v) => v.id === updated.id ? updated : v))
      setEditingVehicleId(null)
      setEditVehicle(null)
    }
  }

  const deleteVehicle = async (id: string) => {
    if (!confirm('Remove this vehicle?')) return
    const res = await fetch(`/api/profile/vehicles/${id}`, { method: 'DELETE' })
    if (res.ok) {
      setVehicles((prev) => prev.filter((v) => v.id !== id))
    }
  }

  const vehicleFields = (v: Partial<Vehicle>, onChange: (v: any) => void) => (
    <div className="vehicle-form-fields">
      <input value={v.make || ''} onChange={(e) => onChange({ ...v, make: e.target.value })} placeholder="Make" />
      <input value={v.model || ''} onChange={(e) => onChange({ ...v, model: e.target.value })} placeholder="Model" />
      <input value={v.licensePlate || ''} onChange={(e) => onChange({ ...v, licensePlate: e.target.value })} placeholder="License plate" />
      <input value={v.color || ''} onChange={(e) => onChange({ ...v, color: e.target.value })} placeholder="Color" />
      <input type="number" min={1} value={v.capacity || 4} onChange={(e) => onChange({ ...v, capacity: parseInt(e.target.value) })} placeholder="Seats" />
      <label className="ev-checkbox">
        <input type="checkbox" checked={v.isEV || false} onChange={(e) => onChange({ ...v, isEV: e.target.checked })} />
        EV
      </label>
    </div>
  )

  return (
    <Layout>
      <div className="profile-page">
        <h1>Profile</h1>
        <div className="profile-grid">
          <div className="card">
            <div className="card-header">
              <h3>Profile Details</h3>
              <button className="btn-secondary" onClick={() => setEditing(!editing)}>
                {editing ? 'Cancel' : 'Edit'}
              </button>
            </div>
            {editing ? (
              <form onSubmit={saveProfile} className="profile-form">
                <input name="name" defaultValue={profile?.name} placeholder="Name" />
                <input name="department" defaultValue={profile?.department} placeholder="Department" />
                <input name="homeAddress" defaultValue={profile?.homeLocation?.address} placeholder="Home address" />
                <button type="submit" className="btn-primary">Save</button>
              </form>
            ) : (
              <div className="profile-details">
                <p><strong>Name:</strong> {profile?.name}</p>
                <p><strong>Email:</strong> {profile?.email}</p>
                <p><strong>Department:</strong> {profile?.department || '—'}</p>
                <p><strong>Home:</strong> {profile?.homeLocation?.address || '—'}</p>
              </div>
            )}
          </div>

          <div className="card">
            <div className="card-header">
              <h3>Vehicles</h3>
              <button className="btn-secondary" onClick={() => setShowAddForm(!showAddForm)}>
                {showAddForm ? 'Cancel' : 'Add Vehicle'}
              </button>
            </div>
            {showAddForm && (
              <div className="vehicle-add-form">
                {vehicleFields(newVehicle, setNewVehicle)}
                <button className="btn-primary" onClick={addVehicle}>Save Vehicle</button>
              </div>
            )}
            {vehicles.length === 0 && !showAddForm ? (
              <p className="empty-state">No vehicles added</p>
            ) : (
              <ul className="vehicle-list">
                {vehicles.map((v) => (
                  <li key={v.id} className="vehicle-item">
                    {editingVehicleId === v.id && editVehicle ? (
                      <div className="vehicle-edit">
                        {vehicleFields(editVehicle, setEditVehicle)}
                        <div className="vehicle-actions">
                          <button className="btn-primary" onClick={saveEditVehicle}>Save</button>
                          <button className="btn-secondary" onClick={() => { setEditingVehicleId(null); setEditVehicle(null) }}>Cancel</button>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="vehicle-info">
                          <span>{v.make} {v.model} ({v.licensePlate})</span>
                          <span className="vehicle-meta">{v.color} &middot; {v.capacity} seats</span>
                          {v.isEV && <span className="ev-badge">EV</span>}
                        </div>
                        <div className="vehicle-actions">
                          <button className="btn-sm" onClick={() => startEditVehicle(v)}>Edit</button>
                          <button className="btn-sm btn-sm-danger" onClick={() => deleteVehicle(v.id)}>Delete</button>
                        </div>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="card">
            <h3>Sustainability ID</h3>
            <div className="sustainability-stats">
              <div className="sust-stat">
                <span className="sust-value">{sustainability?.ecoPoints ?? 0}</span>
                <span>Eco-points</span>
              </div>
              <div className="sust-stat">
                <span className="sust-value">{sustainability?.totalCo2Kg.toFixed(1) ?? 0}</span>
                <span>kg CO₂ saved</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
