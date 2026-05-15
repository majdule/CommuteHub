import { describe, it, expect, vi, beforeAll } from 'vitest'

vi.mock('../db', () => ({
  default: {
    query: vi.fn(),
  },
}))

import pool from '../db'
import { getProfile, updateProfile } from '../services/profile'

describe('Profile Service', () => {
  beforeAll(() => {
    vi.mocked(pool.query).mockReset()
  })

  describe('getProfile', () => {
    it('returns null when user not found', async () => {
      vi.mocked(pool.query).mockResolvedValueOnce({ rows: [] } as any)
      const result = await getProfile('nonexistent-id')
      expect(result).toBeNull()
    })

    it('returns profile data when user exists', async () => {
      const mockRow = {
        id: 'user-1',
        azure_ad_sid: 'sid-1',
        name: 'Jane Doe',
        email: 'jane@example.com',
        department: 'Engineering',
        role: 'employee',
        home_location: { address: '123 Main St', lat: 40.71, lng: -74.00 },
        office_hours: { arrivalTime: '09:00', departureTime: '17:00' },
      }
      vi.mocked(pool.query).mockResolvedValueOnce({ rows: [mockRow] } as any)

      const result = await getProfile('user-1')
      expect(result).not.toBeNull()
      expect(result!.name).toBe('Jane Doe')
      expect(result!.email).toBe('jane@example.com')
      expect(result!.homeLocation?.address).toBe('123 Main St')
    })
  })

  describe('updateProfile', () => {
    it('updates and returns the profile', async () => {
      const mockRow = {
        id: 'user-1',
        azure_ad_sid: 'sid-1',
        name: 'Jane Updated',
        email: 'jane@example.com',
        department: 'Engineering',
        role: 'employee',
        home_location: null,
        office_hours: null,
      }
      vi.mocked(pool.query).mockResolvedValueOnce({ rows: [mockRow] } as any)

      const result = await updateProfile('user-1', { name: 'Jane Updated' })
      expect(result.name).toBe('Jane Updated')
    })
  })
})
