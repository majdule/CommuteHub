# CommuteHub Admin Guide

## Parking Floor Plan Setup

1. **Initialize spots**: Use the database migration (runs automatically). Defaults to an empty floor plan.
2. **Add spots manuall**: Insert rows into `parking_spots` table for each spot number and floor.
3. **Update status**: Admin users can update spot status via the Parking Management UI or direct API.

## Perks Management

Perks are defined in `backend/src/services/perks.ts`. To modify:

1. Edit the `DEFAULT_PERKS` array — add, remove, or change point costs.
2. Restart the backend service for changes to take effect.
3. Perks are read-only from the API (no admin CRUD UI in MVP).

## User Roles

| Role | Permissions |
|---|---|
| `employee` | Dashboard, rides, parking view, profile, leaderboard |
| `officeManager` | All employee + parking spot status updates, analytics |
| `admin` | All officeManager + user management, audit access |
| `sustainabilityTeam` | All employee + analytics exports |

## Monitoring

- Real-time WebSocket connections: Check logs for `Client connected/disconnected` messages
- Database: Use `SELECT * FROM migrations` to verify schema version
- Analytics: Review occupancy trends at `/analytics`
