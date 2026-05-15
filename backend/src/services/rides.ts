import pool from '../db'

export interface RideOfferData {
  id: string
  driverId: string
  origin: { address: string; lat: number; lng: number }
  destination: { address: string; lat: number; lng: number }
  departureTime: string
  availableSeats: number
  preferences: { evOnly: boolean; quietRide: boolean; petFriendly: boolean }
  status: string
}

export interface RideRequestData {
  id: string
  rideOfferId: string
  passengerId: string
  status: string
}

export interface RideSearchParams {
  origin?: { lat: number; lng: number }
  destination?: { lat: number; lng: number }
  radiusKm?: number
  date?: string
  preferences?: { evOnly?: boolean; quietRide?: boolean; petFriendly?: boolean }
}

export async function createRideOffer(
  driverId: string,
  data: Omit<RideOfferData, 'id' | 'driverId' | 'status'>,
): Promise<RideOfferData> {
  const { rows } = await pool.query(
    `INSERT INTO ride_offers (driver_id, origin, destination, departure_time, available_seats, preferences)
     VALUES ($1, $2, $3, $4, $5, $6)
     RETURNING *`,
    [
      driverId,
      JSON.stringify(data.origin),
      JSON.stringify(data.destination),
      data.departureTime,
      data.availableSeats,
      JSON.stringify(data.preferences),
    ],
  )
  return mapRideOffer(rows[0])
}

export async function searchRideOffers(params: RideSearchParams): Promise<RideOfferData[]> {
  let query = `SELECT * FROM ride_offers WHERE status = 'active'`
  const values: any[] = []
  let idx = 1

  if (params.date) {
    query += ` AND DATE(departure_time) = $${idx++}`
    values.push(params.date)
  }

  if (params.preferences?.evOnly) {
    query += ` AND preferences->>'evOnly' = 'true'`
  }
  if (params.preferences?.quietRide) {
    query += ` AND preferences->>'quietRide' = 'true'`
  }
  if (params.preferences?.petFriendly) {
    query += ` AND preferences->>'petFriendly' = 'true'`
  }

  query += ` ORDER BY departure_time ASC LIMIT 50`

  const { rows } = await pool.query(query, values)
  return rows.map(mapRideOffer)
}

export async function getRideOffer(id: string): Promise<RideOfferData | null> {
  const { rows } = await pool.query(`SELECT * FROM ride_offers WHERE id = $1`, [id])
  return rows.length > 0 ? mapRideOffer(rows[0]) : null
}

export async function updateRideOffer(
  id: string,
  driverId: string,
  data: Partial<Omit<RideOfferData, 'id' | 'driverId'>>,
): Promise<RideOfferData | null> {
  const fields: string[] = []
  const values: any[] = []
  let idx = 1

  if (data.origin !== undefined) { fields.push(`origin = $${idx++}`); values.push(JSON.stringify(data.origin)) }
  if (data.destination !== undefined) { fields.push(`destination = $${idx++}`); values.push(JSON.stringify(data.destination)) }
  if (data.departureTime !== undefined) { fields.push(`departure_time = $${idx++}`); values.push(data.departureTime) }
  if (data.availableSeats !== undefined) { fields.push(`available_seats = $${idx++}`); values.push(data.availableSeats) }
  if (data.preferences !== undefined) { fields.push(`preferences = $${idx++}`); values.push(JSON.stringify(data.preferences)) }

  if (fields.length === 0) return getRideOffer(id)

  fields.push(`updated_at = NOW()`)
  values.push(id, driverId)

  const { rows } = await pool.query(
    `UPDATE ride_offers SET ${fields.join(', ')} WHERE id = $${idx++} AND driver_id = $${idx}
     RETURNING *`,
    values,
  )
  return rows.length > 0 ? mapRideOffer(rows[0]) : null
}

export async function cancelRideOffer(id: string, driverId: string): Promise<boolean> {
  const { rowCount } = await pool.query(
    `UPDATE ride_offers SET status = 'cancelled', updated_at = NOW()
     WHERE id = $1 AND driver_id = $2`,
    [id, driverId],
  )
  return (rowCount ?? 0) > 0
}

// Ride Requests

export async function createRideRequest(rideOfferId: string, passengerId: string): Promise<RideRequestData> {
  const { rows } = await pool.query(
    `INSERT INTO ride_requests (ride_offer_id, passenger_id)
     VALUES ($1, $2) RETURNING *`,
    [rideOfferId, passengerId],
  )
  return mapRideRequest(rows[0])
}

export async function updateRideRequestStatus(
  id: string,
  status: string,
): Promise<RideRequestData | null> {
  const { rows } = await pool.query(
    `UPDATE ride_requests SET status = $1, updated_at = NOW() WHERE id = $2 RETURNING *`,
    [status, id],
  )
  return rows.length > 0 ? mapRideRequest(rows[0]) : null
}

function mapRideOffer(row: any): RideOfferData {
  return {
    id: row.id,
    driverId: row.driver_id,
    origin: row.origin,
    destination: row.destination,
    departureTime: row.departure_time,
    availableSeats: row.available_seats,
    preferences: row.preferences || { evOnly: false, quietRide: false, petFriendly: false },
    status: row.status,
  }
}

function mapRideRequest(row: any): RideRequestData {
  return {
    id: row.id,
    rideOfferId: row.ride_offer_id,
    passengerId: row.passenger_id,
    status: row.status,
  }
}
