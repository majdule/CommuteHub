import pool from '../db'

export interface ParkingSpotData {
  id: string
  spotNumber: string
  floor: number
  status: string
  type: string
  vehicleInfo: string | null
  reservedBy: string | null
  reservedAt: string | null
}

export async function getAllSpots(): Promise<ParkingSpotData[]> {
  await cleanupStaleBookings()
  const { rows } = await pool.query(
    'SELECT * FROM parking_spots ORDER BY floor, spot_number',
  )
  return rows.map(mapSpot)
}

export async function getSpot(id: string): Promise<ParkingSpotData | null> {
  const { rows } = await pool.query('SELECT * FROM parking_spots WHERE id = $1', [id])
  return rows.length > 0 ? mapSpot(rows[0]) : null
}

export async function updateSpotStatus(
  id: string,
  status: string,
  vehicleInfo?: string,
): Promise<ParkingSpotData | null> {
  const { rows } = await pool.query(
    `UPDATE parking_spots SET status = $1, vehicle_info = $2, updated_at = NOW()
     WHERE id = $3 RETURNING *`,
    [status, vehicleInfo || null, id],
  )
  return rows.length > 0 ? mapSpot(rows[0]) : null
}

export async function bookSpot(spotId: string, userId: string): Promise<ParkingSpotData | null> {
  const userVehicles = await pool.query(
    `SELECT is_ev FROM vehicles WHERE user_id = $1`,
    [userId],
  )
  const hasEV = userVehicles.rows.some((v: any) => v.is_ev)

  const spot = await pool.query(`SELECT * FROM parking_spots WHERE id = $1`, [spotId])
  if (spot.rows.length === 0) return null

  if (spot.rows[0].type === 'ev' && !hasEV) {
    throw new Error('EV_SPOT_REQUIRES_EV_VEHICLE')
  }

  await releaseUserBookings(userId)

  const { rows } = await pool.query(
    `UPDATE parking_spots SET status = 'reserved', reserved_by = $1, reserved_at = NOW(), updated_at = NOW()
     WHERE id = $2 AND status = 'available'
     RETURNING *`,
    [userId, spotId],
  )
  return rows.length > 0 ? mapSpot(rows[0]) : null
}

export async function releaseSpot(spotId: string, userId: string): Promise<ParkingSpotData | null> {
  const { rows } = await pool.query(
    `UPDATE parking_spots SET status = 'available', reserved_by = NULL, reserved_at = NULL, updated_at = NOW()
     WHERE id = $1 AND reserved_by = $2
     RETURNING *`,
    [spotId, userId],
  )
  return rows.length > 0 ? mapSpot(rows[0]) : null
}

export async function getMyBooking(userId: string): Promise<ParkingSpotData | null> {
  await cleanupStaleBookings()
  const { rows } = await pool.query(
    `SELECT * FROM parking_spots WHERE reserved_by = $1 LIMIT 1`,
    [userId],
  )
  return rows.length > 0 ? mapSpot(rows[0]) : null
}

async function releaseUserBookings(userId: string) {
  await pool.query(
    `UPDATE parking_spots SET status = 'available', reserved_by = NULL, reserved_at = NULL, updated_at = NOW()
     WHERE reserved_by = $1`,
    [userId],
  )
}

async function cleanupStaleBookings() {
  await pool.query(
    `UPDATE parking_spots SET status = 'available', reserved_by = NULL, reserved_at = NULL, updated_at = NOW()
     WHERE reserved_at IS NOT NULL AND reserved_at < CURRENT_DATE`,
  )
}

export async function getOccupancyAnalytics(days: number = 30) {
  const { rows } = await pool.query(
    `SELECT
       DATE(updated_at) as date,
       EXTRACT(HOUR FROM updated_at) as hour,
       COUNT(*) as events
     FROM parking_spots
     WHERE updated_at >= NOW() - INTERVAL '1 day' * $1
     GROUP BY DATE(updated_at), EXTRACT(HOUR FROM updated_at)
     ORDER BY date, hour`,
    [days],
  )
  return rows
}

export async function getOccupancySummary() {
  const { rows } = await pool.query(`
    SELECT
      COUNT(*) FILTER (WHERE status = 'available') as available,
      COUNT(*) FILTER (WHERE status = 'occupied') as occupied,
      COUNT(*) FILTER (WHERE status = 'reserved') as reserved,
      COUNT(*) as total
    FROM parking_spots
  `)
  return rows[0]
}

function mapSpot(row: any): ParkingSpotData {
  return {
    id: row.id,
    spotNumber: row.spot_number,
    floor: row.floor,
    status: row.status,
    type: row.type,
    vehicleInfo: row.vehicle_info,
    reservedBy: row.reserved_by,
    reservedAt: row.reserved_at,
  }
}
