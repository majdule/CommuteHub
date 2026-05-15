## 1. Database Migration

- [x] 1.1 Add migration to add `reserved_by` (UUID FK to users), `reserved_at` (TIMESTAMPTZ) columns to `parking_spots` table
- [x] 1.2 Add index on `reserved_by` for quick user booking lookup

## 2. Backend — Booking API

- [x] 2.1 Implement `POST /api/parking/spots/:id/book` endpoint with atomic status check, EV constraint validation, single-booking-per-user enforcement
- [x] 2.2 Implement `POST /api/parking/spots/:id/release` endpoint that clears booking for the spot owner
- [x] 2.3 Add stale booking cleanup logic (auto-release if previous day)
- [x] 2.4 Emit WebSocket events (`parking:booked`, `parking:released`) on booking changes

## 3. Frontend — Booking UI

- [x] 3.1 Add booking state: fetch user's current booking on page load
- [x] 3.2 Build "My Booking" card showing user's reserved spot with "Release" button
- [x] 3.3 Add "Book this spot" button on available spot detail popover
- [x] 3.4 Show error toast on booking failures (EV constraint, already booked, etc.)
- [x] 3.5 Handle WebSocket `parking:booked` / `parking:released` events for real-time refresh
