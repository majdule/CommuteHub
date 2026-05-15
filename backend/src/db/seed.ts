import pool from './index'

async function seed() {
  const client = await pool.connect()
  try {
    await client.query('DELETE FROM perk_redemptions')
    await client.query('DELETE FROM co2_tracking')
    await client.query('DELETE FROM eco_points')
    await client.query('DELETE FROM ride_requests')
    await client.query('DELETE FROM ride_offers')
    await client.query('DELETE FROM vehicles')
    await client.query('DELETE FROM parking_spots')
    await client.query('DELETE FROM users')

    const users = await Promise.all(
      ['alice', 'bob', 'carol', 'dave', 'eve'].map(async (name, i) => {
        const { rows } = await client.query(
          `INSERT INTO users (azure_ad_sid, name, email, department, role, home_location, office_hours)
           VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING id`,
          [
            `sid-${name}`,
            name.charAt(0).toUpperCase() + name.slice(1),
            `${name}@commutehub.local`,
            ['Engineering', 'Marketing', 'Design', 'Engineering', 'HR'][i],
            i === 0 ? 'admin' : 'employee',
            JSON.stringify({ address: `${100 + i * 10} Main St`, lat: 40.71 + i * 0.01, lng: -74.0 + i * 0.01 }),
            JSON.stringify({ arrivalTime: '09:00', departureTime: '17:00' }),
          ],
        )
        return rows[0].id
      }),
    )

    const { rows: offerRows } = await client.query(
      `INSERT INTO ride_offers (driver_id, origin, destination, departure_time, available_seats, preferences)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
      [
        users[0],
        JSON.stringify({ address: '123 Main St', lat: 40.71, lng: -74.0 }),
        JSON.stringify({ address: '1 Corp Plaza', lat: 40.75, lng: -73.99 }),
        new Date(Date.now() + 3600000).toISOString(),
        3,
        JSON.stringify({ evOnly: false, quietRide: true, petFriendly: false }),
      ],
    )
    const rideId = offerRows[0].id

    await client.query(
      `INSERT INTO ride_requests (ride_offer_id, passenger_id, status) VALUES ($1, $2, 'accepted')`,
      [rideId, users[1]],
    )

    for (let floor = 1; floor <= 3; floor++) {
      for (let i = 1; i <= 20; i++) {
        const num = `${floor}${String(i).padStart(2, '0')}`
        const status = i <= 12 ? 'occupied' : 'available'
        await client.query(
          `INSERT INTO parking_spots (spot_number, floor, status, type)
           VALUES ($1, $2, $3, $4)`,
          [num, floor, status, i % 5 === 0 ? 'ev' : 'standard'],
        )
      }
    }

    for (const uid of users) {
      await client.query(
        `INSERT INTO eco_points (user_id, points, source) VALUES ($1, $2, 'ride_completed')`,
        [uid, Math.floor(Math.random() * 500) + 100],
      )
      await client.query(
        `INSERT INTO co2_tracking (user_id, ride_id, kg_saved) VALUES ($1, $2, $3)`,
        [uid, rideId, (Math.random() * 10 + 2).toFixed(2)],
      )
    }

    const DEV_USER_ID = '00000000-0000-0000-0000-000000000001'
    await client.query(
      `INSERT INTO users (id, azure_ad_sid, name, email, department, role)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (id) DO NOTHING`,
      [DEV_USER_ID, 'dev-sid', 'Dev User', 'dev@commutehub.local', 'Engineering', 'admin'],
    )
    await client.query(
      `INSERT INTO eco_points (user_id, points, source) VALUES ($1, $2, 'ride_completed')`,
      [DEV_USER_ID, 1000],
    )
    await client.query(
      `INSERT INTO co2_tracking (user_id, ride_id, kg_saved) VALUES ($1, $2, $3)`,
      [DEV_USER_ID, rideId, 15.5],
    )
    console.log('  Dev user: Dev User (admin) — 1000 eco-points')

    console.log('Seed data inserted successfully!')
    console.log(`  Users: ${users.length}`)
    console.log(`  Ride offers: 1`)
    console.log(`  Parking spots: 60`)
  } finally {
    client.release()
  }
  process.exit(0)
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
