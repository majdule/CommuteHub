import pool from '../db'

export interface ProfileData {
  id: string
  azureAdSid: string
  name: string
  email: string
  department: string | null
  role: string
  homeLocation: { address: string; lat: number; lng: number } | null
  officeHours: { arrivalTime: string; departureTime: string } | null
}

export async function getProfile(userId: string): Promise<ProfileData | null> {
  const { rows } = await pool.query(
    `SELECT id, azure_ad_sid, name, email, department, role,
            home_location, office_hours
     FROM users WHERE id = $1`,
    [userId],
  )
  if (rows.length === 0) return null
  const row = rows[0]
  return {
    id: row.id,
    azureAdSid: row.azure_ad_sid,
    name: row.name,
    email: row.email,
    department: row.department,
    role: row.role,
    homeLocation: row.home_location,
    officeHours: row.office_hours,
  }
}

export async function updateProfile(
  userId: string,
  data: Partial<Pick<ProfileData, 'name' | 'department' | 'homeLocation' | 'officeHours'>>,
): Promise<ProfileData> {
  const fields: string[] = []
  const values: any[] = []
  let paramIdx = 1

  if (data.name !== undefined) {
    fields.push(`name = $${paramIdx++}`)
    values.push(data.name)
  }
  if (data.department !== undefined) {
    fields.push(`department = $${paramIdx++}`)
    values.push(data.department)
  }
  if (data.homeLocation !== undefined) {
    fields.push(`home_location = $${paramIdx++}`)
    values.push(JSON.stringify(data.homeLocation))
  }
  if (data.officeHours !== undefined) {
    fields.push(`office_hours = $${paramIdx++}`)
    values.push(JSON.stringify(data.officeHours))
  }

  fields.push(`updated_at = NOW()`)
  values.push(userId)

  const { rows } = await pool.query(
    `UPDATE users SET ${fields.join(', ')} WHERE id = $${paramIdx}
     RETURNING id, azure_ad_sid, name, email, department, role,
               home_location, office_hours`,
    values,
  )

  return {
    id: rows[0].id,
    azureAdSid: rows[0].azure_ad_sid,
    name: rows[0].name,
    email: rows[0].email,
    department: rows[0].department,
    role: rows[0].role,
    homeLocation: rows[0].home_location,
    officeHours: rows[0].office_hours,
  }
}
