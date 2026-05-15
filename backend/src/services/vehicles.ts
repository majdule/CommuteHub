import pool from '../db'

export interface VehicleData {
  id: string
  userId: string
  make: string
  model: string
  licensePlate: string
  color: string
  capacity: number
  isEV: boolean
}

export async function getVehicles(userId: string): Promise<VehicleData[]> {
  const { rows } = await pool.query(
    `SELECT id, user_id, make, model, license_plate, color, capacity, is_ev
     FROM vehicles WHERE user_id = $1 ORDER BY created_at`,
    [userId],
  )
  return rows.map(mapVehicle)
}

export async function getVehicle(id: string, userId: string): Promise<VehicleData | null> {
  const { rows } = await pool.query(
    `SELECT id, user_id, make, model, license_plate, color, capacity, is_ev
     FROM vehicles WHERE id = $1 AND user_id = $2`,
    [id, userId],
  )
  return rows.length > 0 ? mapVehicle(rows[0]) : null
}

export async function createVehicle(
  userId: string,
  data: Omit<VehicleData, 'id' | 'userId'>,
): Promise<VehicleData> {
  const { rows } = await pool.query(
    `INSERT INTO vehicles (user_id, make, model, license_plate, color, capacity, is_ev)
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     RETURNING id, user_id, make, model, license_plate, color, capacity, is_ev`,
    [userId, data.make, data.model, data.licensePlate, data.color, data.capacity, data.isEV],
  )
  return mapVehicle(rows[0])
}

export async function updateVehicle(
  id: string,
  userId: string,
  data: Partial<Omit<VehicleData, 'id' | 'userId'>>,
): Promise<VehicleData | null> {
  const fields: string[] = []
  const values: any[] = []
  let paramIdx = 1

  if (data.make !== undefined) { fields.push(`make = $${paramIdx++}`); values.push(data.make) }
  if (data.model !== undefined) { fields.push(`model = $${paramIdx++}`); values.push(data.model) }
  if (data.licensePlate !== undefined) { fields.push(`license_plate = $${paramIdx++}`); values.push(data.licensePlate) }
  if (data.color !== undefined) { fields.push(`color = $${paramIdx++}`); values.push(data.color) }
  if (data.capacity !== undefined) { fields.push(`capacity = $${paramIdx++}`); values.push(data.capacity) }
  if (data.isEV !== undefined) { fields.push(`is_ev = $${paramIdx++}`); values.push(data.isEV) }

  if (fields.length === 0) return getVehicle(id, userId)

  values.push(id, userId)
  const { rows } = await pool.query(
    `UPDATE vehicles SET ${fields.join(', ')} WHERE id = $${paramIdx++} AND user_id = $${paramIdx}
     RETURNING id, user_id, make, model, license_plate, color, capacity, is_ev`,
    values,
  )
  return rows.length > 0 ? mapVehicle(rows[0]) : null
}

export async function deleteVehicle(id: string, userId: string): Promise<boolean> {
  const { rowCount } = await pool.query(
    'DELETE FROM vehicles WHERE id = $1 AND user_id = $2',
    [id, userId],
  )
  return (rowCount ?? 0) > 0
}

function mapVehicle(row: any): VehicleData {
  return {
    id: row.id,
    userId: row.user_id,
    make: row.make,
    model: row.model,
    licensePlate: row.license_plate,
    color: row.color,
    capacity: row.capacity,
    isEV: row.is_ev,
  }
}
