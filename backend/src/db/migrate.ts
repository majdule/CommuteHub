import pool from './index'
import { up as initialSchema } from './migrations/001_initial_schema'
import { up as parkingBooking } from './migrations/002_parking_booking'

export async function runMigrations() {
  const client = await pool.connect()
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS migrations (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        run_at TIMESTAMPTZ DEFAULT NOW()
      );
    `)

    const { rows } = await client.query(`SELECT name FROM migrations ORDER BY id`)
    const ran = new Set(rows.map((r: any) => r.name))

    const migrations: { name: string; up: (c: typeof client) => Promise<void> }[] = [
      { name: '001_initial_schema', up: initialSchema },
      { name: '002_parking_booking', up: parkingBooking },
    ]

    for (const m of migrations) {
      if (ran.has(m.name)) continue
      console.log(`Running migration: ${m.name}`)
      await m.up(client)
      await client.query(`INSERT INTO migrations (name) VALUES ($1)`, [m.name])
      console.log(`Migration complete: ${m.name}`)
    }

    console.log('All migrations complete')
  } finally {
    client.release()
  }
}

runMigrations()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err)
    process.exit(1)
  })
