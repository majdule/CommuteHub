import { GeoLocation } from './user'

export interface RideOffer {
  id: string
  driverId: string
  origin: GeoLocation
  destination: GeoLocation
  departureTime: string
  availableSeats: number
  preferences: RidePreferences
  status: 'active' | 'cancelled' | 'completed'
  createdAt: string
  updatedAt: string
}

export interface RidePreferences {
  evOnly: boolean
  quietRide: boolean
  petFriendly: boolean
}

export interface RideRequest {
  id: string
  rideOfferId: string
  passengerId: string
  status: 'pending' | 'accepted' | 'rejected' | 'cancelled'
  createdAt: string
  updatedAt: string
}
