import { PoolClient } from 'pg'

export async function up(client: PoolClient) {
  await client.query(`
    ALTER TABLE parking_spots
    ADD COLUMN IF NOT EXISTS reserved_by UUID REFERENCES users(id),
    ADD COLUMN IF NOT EXISTS reserved_at TIMESTAMPTZ;

    CREATE INDEX IF NOT EXISTS idx_parking_spots_reserved_by ON parking_spots(reserved_by);
  `)
}

export async function down(client: PoolClient) {
  await client.query(`
    DROP INDEX IF EXISTS idx_parking_spots_reserved_by;
    ALTER TABLE parking_spots
    DROP COLUMN IF EXISTS reserved_by,
    DROP COLUMN IF EXISTS reserved_at;
  `)
}
