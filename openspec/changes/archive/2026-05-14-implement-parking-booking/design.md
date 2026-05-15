## Context

The Parking Management page currently shows a floor plan with static spot statuses. Employees can view available spots but cannot claim them. Only admins can update spot status. We need to add self-service booking where employees can reserve an available spot for the day.

## Goals / Non-Goals

**Goals:**
- Employees can book any available spot (subject to EV-type constraints)
- Employees can release their booked spot
- Each user can only book one spot at a time
- Bookings expire at end of day (midnight auto-release)
- Real-time floor plan updates via WebSocket on book/release
- EV spots only bookable by users with an EV vehicle on their profile

**Non-Goals:**
- Recurring/reserved parking assignments (future feature)
- Paid parking or validation (not needed for enterprise)
- Multi-day bookings (day-only, auto-releases at midnight)

## Decisions

| Decision | Choice | Rationale |
|---|---|---|
| **Booking columns** | `reserved_by` (UUID FK) + `reserved_at` (TIMESTAMPTZ) on `parking_spots` | Simple, no separate bookings table needed for day-based reservations |
| **Auto-release** | Server-side cron check at midnight + check on read | No external scheduler needed; stale bookings cleared on fetch |
| **EV constraint** | Check user's vehicles on book request | Backend validates before allowing reservation |
| **Book endpoint** | `POST /api/parking/spots/:id/book` (body: empty) | Simple; user identity from auth token |
| **Release endpoint** | `POST /api/parking/spots/:id/release` | Explicit release; also auto-releases on new booking |

## Risks / Trade-offs

| Risk | Mitigation |
|---|---|
| User books a spot but never arrives | Auto-release at midnight; admin can override and force-release |
| Race condition on booking | Use `UPDATE ... WHERE status = 'available'` atomic check |
| EV spot booked by non-EV user | Backend validates user has at least one EV vehicle before allowing EV spot booking |
