import pool from '../db'

const DEFAULT_PERKS = [
  { name: 'Reserved Parking Spot', pointsCost: 500 },
  { name: 'Coffee Voucher', pointsCost: 50 },
  { name: 'Extra PTO Day', pointsCost: 2000 },
  { name: 'Company Swag Pack', pointsCost: 200 },
  { name: 'Charity Donation Match', pointsCost: 300 },
]

export async function getAvailablePerks() {
  return DEFAULT_PERKS
}

export async function redeemPerk(
  userId: string,
  perkName: string,
  pointsCost: number,
): Promise<{ success: boolean; error?: string; redemption?: any }> {
  const pointsResult = await pool.query(
    `SELECT COALESCE(SUM(points), 0) AS total FROM eco_points WHERE user_id = $1`,
    [userId],
  )
  const totalPoints = parseInt(pointsResult.rows[0].total, 10)

  if (totalPoints < pointsCost) {
    return { success: false, error: 'Insufficient points' }
  }

  await pool.query(
    `INSERT INTO eco_points (user_id, points, source) VALUES ($1, $2, $3)`,
    [userId, -pointsCost, 'perk_redeemed'],
  )

  const { rows } = await pool.query(
    `INSERT INTO perk_redemptions (user_id, perk_name, points_cost)
     VALUES ($1, $2, $3) RETURNING id, perk_name, points_cost, status, created_at`,
    [userId, perkName, pointsCost],
  )

  return { success: true, redemption: rows[0] }
}

export async function getUserRedemptions(userId: string) {
  const { rows } = await pool.query(
    `SELECT * FROM perk_redemptions WHERE user_id = $1 ORDER BY created_at DESC`,
    [userId],
  )
  return rows
}
