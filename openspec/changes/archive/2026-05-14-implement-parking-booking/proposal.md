## Why

The parking floor plan is read-only — employees can see available spots but cannot reserve them. Without booking functionality, the system cannot prevent multiple employees heading for the same spot, and priority claims (e.g., carpools, EV drivers) cannot be enforced.

## What Changes

- Add `reserved_by` and `reserved_until` columns to the `parking_spots` table
- Add backend endpoints for employees to book and release parking spots
- Add "My Booking" section to the Parking page showing the user's current reservation
- Add "Book this spot" button on available spots and "Release" button on the user's booked spot
- Send WebSocket events on book/release for real-time floor plan updates
- Respect role-based booking: admin/officeManager can override, EV spots require EV vehicle on profile

## Capabilities

### New Capabilities
- `parking-booking`: Spot reservation (book/release), user booking management, real-time booking updates

### Modified Capabilities
- `parking-management`: Add booking interaction to live floor plan — spots become clickable for booking action

## Impact

- **Database**: Migration to add columns to `parking_spots` table
- **Backend**: New `POST /api/parking/spots/:id/book` and `POST /api/parking/spots/:id/release` endpoints, booking validation service
- **Frontend**: `Parking.tsx` — add booking state, "Book"/"Release" buttons, "My Booking" card
- **WebSocket**: Emit `parking:booked` / `parking:released` events
