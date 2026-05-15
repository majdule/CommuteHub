import { PoolClient } from 'pg'

export async function up(client: PoolClient) {
  await client.query(`
    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      azure_ad_sid VARCHAR(255) UNIQUE NOT NULL,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      department VARCHAR(255),
      role VARCHAR(50) NOT NULL DEFAULT 'employee',
      home_location JSONB,
      office_hours JSONB,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS vehicles (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      make VARCHAR(100) NOT NULL,
      model VARCHAR(100) NOT NULL,
      license_plate VARCHAR(20) NOT NULL,
      color VARCHAR(50) NOT NULL,
      capacity INT NOT NULL DEFAULT 4,
      is_ev BOOLEAN NOT NULL DEFAULT false,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS ride_offers (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      driver_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      origin JSONB NOT NULL,
      destination JSONB NOT NULL,
      departure_time TIMESTAMPTZ NOT NULL,
      available_seats INT NOT NULL,
      preferences JSONB NOT NULL DEFAULT '{}',
      status VARCHAR(20) NOT NULL DEFAULT 'active',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS ride_requests (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      ride_offer_id UUID NOT NULL REFERENCES ride_offers(id) ON DELETE CASCADE,
      passenger_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      status VARCHAR(20) NOT NULL DEFAULT 'pending',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS parking_spots (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      spot_number VARCHAR(20) NOT NULL,
      floor INT NOT NULL DEFAULT 1,
      status VARCHAR(20) NOT NULL DEFAULT 'available',
      type VARCHAR(20) NOT NULL DEFAULT 'standard',
      vehicle_info TEXT,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      UNIQUE(spot_number, floor)
    );

    CREATE TABLE IF NOT EXISTS eco_points (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      points INT NOT NULL DEFAULT 0,
      source VARCHAR(50) NOT NULL,
      timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS co2_tracking (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      ride_id UUID REFERENCES ride_offers(id) ON DELETE SET NULL,
      kg_saved DECIMAL(10, 2) NOT NULL,
      timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS perk_redemptions (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      perk_name VARCHAR(255) NOT NULL,
      points_cost INT NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'pending',
      admin_id UUID REFERENCES users(id),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE INDEX IF NOT EXISTS idx_vehicles_user_id ON vehicles(user_id);
    CREATE INDEX IF NOT EXISTS idx_ride_offers_driver_id ON ride_offers(driver_id);
    CREATE INDEX IF NOT EXISTS idx_ride_offers_departure ON ride_offers(departure_time);
    CREATE INDEX IF NOT EXISTS idx_ride_requests_offer_id ON ride_requests(ride_offer_id);
    CREATE INDEX IF NOT EXISTS idx_ride_requests_passenger_id ON ride_requests(passenger_id);
    CREATE INDEX IF NOT EXISTS idx_eco_points_user_id ON eco_points(user_id);
    CREATE INDEX IF NOT EXISTS idx_co2_tracking_user_id ON co2_tracking(user_id);
    CREATE INDEX IF NOT EXISTS idx_perk_redemptions_user_id ON perk_redemptions(user_id);
  `)
}

export async function down(client: PoolClient) {
  await client.query(`
    DROP TABLE IF EXISTS perk_redemptions CASCADE;
    DROP TABLE IF EXISTS co2_tracking CASCADE;
    DROP TABLE IF EXISTS eco_points CASCADE;
    DROP TABLE IF EXISTS parking_spots CASCADE;
    DROP TABLE IF EXISTS ride_requests CASCADE;
    DROP TABLE IF EXISTS ride_offers CASCADE;
    DROP TABLE IF EXISTS vehicles CASCADE;
    DROP TABLE IF EXISTS users CASCADE;
  `)
}
