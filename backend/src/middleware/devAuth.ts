import { Response, NextFunction } from 'express'
import { AuthenticatedRequest } from './auth'
import pool from '../db'

const DEV_USER_ID = '00000000-0000-0000-0000-000000000001'

export async function devAuth(req: AuthenticatedRequest, _res: Response, next: NextFunction) {
  const { rows } = await pool.query(
    `SELECT id FROM users WHERE id = $1`,
    [DEV_USER_ID],
  )

  if (rows.length === 0) {
    await pool.query(
      `INSERT INTO users (id, azure_ad_sid, name, email, department, role)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [DEV_USER_ID, 'dev-sid', 'Dev User', 'dev@commutehub.local', 'Engineering', 'admin'],
    )
  }

  req.user = {
    id: DEV_USER_ID,
    email: 'dev@commutehub.local',
    name: 'Dev User',
    role: 'admin',
  }
  next()
}
