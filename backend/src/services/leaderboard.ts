import pool from '../db'

export async function getIndividualLeaderboard(limit: number = 50) {
  const { rows } = await pool.query(
    `SELECT
       u.id, u.name, u.department,
       COALESCE(SUM(c.kg_saved), 0) AS total_co2_kg,
       COALESCE(SUM(e.points), 0) AS total_points
     FROM users u
     LEFT JOIN co2_tracking c ON c.user_id = u.id
     LEFT JOIN eco_points e ON e.user_id = u.id
     GROUP BY u.id, u.name, u.department
     ORDER BY total_co2_kg DESC
     LIMIT $1`,
    [limit],
  )
  return rows
}

export async function getDepartmentLeaderboard() {
  const { rows } = await pool.query(
    `SELECT
       u.department,
       COUNT(DISTINCT u.id) AS member_count,
       COALESCE(AVG(c.kg_saved), 0) AS avg_co2_kg,
       COALESCE(SUM(c.kg_saved), 0) AS total_co2_kg
     FROM users u
     LEFT JOIN co2_tracking c ON c.user_id = u.id
     WHERE u.department IS NOT NULL
     GROUP BY u.department
     ORDER BY avg_co2_kg DESC`,
  )
  return rows
}

export async function getUserRank(userId: string) {
  const { rows } = await pool.query(
    `SELECT id, total_co2_kg, rank FROM (
       SELECT
         u.id,
         COALESCE(SUM(c.kg_saved), 0) AS total_co2_kg,
         RANK() OVER (ORDER BY COALESCE(SUM(c.kg_saved), 0) DESC) AS rank
       FROM users u
       LEFT JOIN co2_tracking c ON c.user_id = u.id
       GROUP BY u.id
     ) ranked WHERE id = $1`,
    [userId],
  )
  return rows.length > 0 ? rows[0] : null
}
