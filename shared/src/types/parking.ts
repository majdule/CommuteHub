export interface ParkingSpot {
  id: string
  spotNumber: string
  floor: number
  status: 'available' | 'occupied' | 'reserved'
  type: 'standard' | 'ev'
  vehicleInfo: string | null
  updatedAt: string
}

export interface OccupancyRecord {
  date: string
  hour: number
  totalSpots: number
  occupiedSpots: number
}
