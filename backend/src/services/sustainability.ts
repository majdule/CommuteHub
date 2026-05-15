import pool from '../db'

export interface SustainabilityData {
  totalCo2Kg: number
  ecoPoints: number
  history: Array<{
    rideId: string
    kgSaved: number
    timestamp: string
  }>
}

export async function getSustainability(userId: string): Promise<SustainabilityData> {
  const [co2Result, pointsResult, historyResult] = await Promise.all([
    pool.query(
      `SELECT COALESCE(SUM(kg_saved), 0) AS total FROM co2_tracking WHERE user_id = $1`,
      [userId],
    ),
    pool.query(
      `SELECT COALESCE(SUM(points), 0) AS total FROM eco_points WHERE user_id = $1`,
      [userId],
    ),
    pool.query(
      `SELECT ride_id, kg_saved, timestamp FROM co2_tracking
       WHERE user_id = $1 ORDER BY timestamp DESC LIMIT 50`,
      [userId],
    ),
  ])

  return {
    totalCo2Kg: parseFloat(co2Result.rows[0].total),
    ecoPoints: parseInt(pointsResult.rows[0].total, 10),
    history: historyResult.rows.map((r: any) => ({
      rideId: r.ride_id,
      kgSaved: parseFloat(r.kg_saved),
      timestamp: r.timestamp,
    })),
  }
}

export async function recordRideCompletion(
  rideId: string,
  driverId: string,
  passengerIds: string[],
  distanceKm: number,
) {
  const kgPerKm = 0.12
  const totalKg = distanceKm * kgPerKm
  const kgPerPerson = totalKg / (1 + passengerIds.length)

  const allUserIds = [driverId, ...passengerIds]

  for (const userId of allUserIds) {
    await pool.query(
      `INSERT INTO co2_tracking (user_id, ride_id, kg_saved) VALUES ($1, $2, $3)`,
      [userId, rideId, kgPerPerson],
    )
    await pool.query(
      `INSERT INTO eco_points (user_id, points, source) VALUES ($1, $2, $3)`,
      [userId, Math.round(kgPerPerson * 10), 'ride_completed'],
    )
  }
}
