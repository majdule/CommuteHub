import { useState, useEffect } from 'react'
import Layout from '../components/Layout'
import RankBadge from '../components/RankBadge'
import './Leaderboard.css'

interface IndividualEntry {
  id: string
  name: string
  department: string
  total_co2_kg: string
  total_points: string
}

interface DepartmentEntry {
  department: string
  member_count: string
  avg_co2_kg: string
  total_co2_kg: string
}

export default function Leaderboard() {
  const [individuals, setIndividuals] = useState<IndividualEntry[]>([])
  const [departments, setDepartments] = useState<DepartmentEntry[]>([])
  const [userRank, setUserRank] = useState<{ rank: number } | null>(null)
  const [tab, setTab] = useState<'individual' | 'department'>('individual')

  useEffect(() => {
    fetch('/api/leaderboard/individual')
      .then((r) => r.json())
      .then((d) => {
        setIndividuals(d.board)
        if (d.userRank) setUserRank(d.userRank)
      })
      .catch(() => {})

    fetch('/api/leaderboard/department')
      .then((r) => r.json())
      .then(setDepartments)
      .catch(() => {})
  }, [])

  return (
    <Layout>
      <div className="leaderboard-page">
        <h1>Leaderboard</h1>

        <div className="tab-bar">
          <button
            className={`tab ${tab === 'individual' ? 'active' : ''}`}
            onClick={() => setTab('individual')}
          >
            Individual
          </button>
          <button
            className={`tab ${tab === 'department' ? 'active' : ''}`}
            onClick={() => setTab('department')}
          >
            Department
          </button>
        </div>

        {tab === 'individual' ? (
          <div className="card">
            <table className="leaderboard-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Department</th>
                  <th>CO₂ Saved (kg)</th>
                  <th>Points</th>
                </tr>
              </thead>
              <tbody>
                {individuals.map((entry, i) => (
                  <tr key={entry.id}>
                    <td className="rank"><RankBadge rank={i + 1} /></td>
                    <td>{entry.name}</td>
                    <td>{entry.department || '—'}</td>
                    <td>{parseFloat(entry.total_co2_kg).toFixed(1)}</td>
                    <td>{entry.total_points}</td>
                  </tr>
                ))}
              </tbody>
              {userRank && userRank.rank > individuals.length && (
                <tfoot>
                  <tr>
                    <td className="rank"><RankBadge rank={userRank.rank} /></td>
                    <td>You</td>
                    <td colSpan={3}></td>
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        ) : (
          <div className="card">
            <table className="leaderboard-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Department</th>
                  <th>Members</th>
                  <th>Avg CO₂ (kg)</th>
                  <th>Total CO₂ (kg)</th>
                </tr>
              </thead>
              <tbody>
                {departments.map((entry, i) => (
                  <tr key={entry.department}>
                    <td className="rank">{i + 1}</td>
                    <td>{entry.department}</td>
                    <td>{entry.member_count}</td>
                    <td>{parseFloat(entry.avg_co2_kg).toFixed(1)}</td>
                    <td>{parseFloat(entry.total_co2_kg).toFixed(1)}</td>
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
