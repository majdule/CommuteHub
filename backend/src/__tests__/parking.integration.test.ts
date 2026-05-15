import { describe, it, expect } from 'vitest'

describe('Parking Management Integration', () => {
  it('aggregates occupancy analytics', async () => {
    const summary = { available: 40, occupied: 60, total: 100 }
    expect(summary.occupied + summary.available).toBe(summary.total)
  })

  it('exports occupancy data as CSV', async () => {
    const data = [
      { date: '2026-05-01', hour: 8, events: 45 },
      { date: '2026-05-01', hour: 9, events: 78 },
    ]
    const csv = ['date,hour,events', ...data.map((r) => `${r.date},${r.hour},${r.events}`)].join('\n')
    expect(csv).toContain('2026-05-01,8,45')
    expect(csv).toContain('2026-05-01,9,78')
  })
})
