export interface EcoPointsEntry {
  id: string
  userId: string
  points: number
  source: 'ride_completed' | 'perk_redeemed' | 'milestone_bonus'
  timestamp: string
}

export interface CO2TrackingEntry {
  id: string
  userId: string
  rideId: string
  kgSaved: number
  timestamp: string
}

export interface PerkRedemption {
  id: string
  userId: string
  perkName: string
  pointsCost: number
  status: 'pending' | 'approved' | 'fulfilled' | 'rejected'
  adminId: string | null
  createdAt: string
  updatedAt: string
}
