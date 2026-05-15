import { useState, useEffect } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import Layout from '../components/Layout'
import './Analytics.css'

export default function Analytics() {
  const [data, setData] = useState<Array<{ date: string; hour: number; events: number }>>([])

  useEffect(() => {
    fetch('/api/parking/analytics/occupancy?days=14')
      .then((r) => r.json())
      .then(setData)
      .catch(() => {})
  }, [])

  const chartData = data.map((d) => ({
    label: `${d.date.slice(5)} ${d.hour}:00`,
    events: d.events,
  }))

  return (
    <Layout>
      <div className="analytics-page">
        <h1>Parking Analytics</h1>
        <div className="card">
          <h3>Occupancy Trends (14 days)</h3>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={chartData}>
              <XAxis dataKey="label" fontSize={10} angle={-45} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="events" fill="#2b6cb0" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <a
          href="/api/parking/analytics/export?days=30"
          className="btn-primary export-link"
          download
        >
          Export CSV
        </a>
      </div>
    </Layout>
  )
}
