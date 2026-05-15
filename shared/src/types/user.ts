export interface UserProfile {
  id: string
  azureAdSid: string
  name: string
  email: string
  department: string
  role: 'employee' | 'officeManager' | 'admin' | 'sustainabilityTeam'
  homeLocation: GeoLocation | null
  officeHours: OfficeHours | null
  createdAt: string
  updatedAt: string
}

export interface GeoLocation {
  address: string
  lat: number
  lng: number
}

export interface OfficeHours {
  arrivalTime: string
  departureTime: string
}

export interface Vehicle {
  id: string
  userId: string
  make: string
  model: string
  licensePlate: string
  color: string
  capacity: number
  isEV: boolean
}
