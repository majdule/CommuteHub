## Why

The Profile page collects office hours that aren't used anywhere, has no way to add/edit/delete vehicles despite the backend being fully built, and hides `isEV` (which the parking booking system actually depends on). The Rewards page shows zero points for the dev user (no seed data) and uses `alert()` for errors instead of the toast pattern used elsewhere — plus the redemption flow doesn't update the history list after a successful redeem.

## What Changes

- Remove office hours (`arrivalTime`/`departureTime`) from the profile view and edit form
- Add vehicle add/edit/delete UI to the Profile page (inline forms, per-row actions)
- Add `isEV` badge to vehicle display so users can see which vehicles qualify for EV parking
- Fix rewards redemption: return the created redemption from the backend, update history on success
- Replace `alert()` on rewards page with toast notification
- Re-fetch sustainability data after successful redemption so the balance updates
- Add seed data for the dev user so rewards are testable out of the box

## Capabilities

### New Capabilities
- `vehicle-management`: Add/edit/delete vehicles from the Profile page

### Modified Capabilities
- `user-profile`: Remove office hours requirement, add isEV to vehicle display
- `leaderboard-gamification`: Fix redemption return value, fix error UX

## Impact

- **Frontend**: `Profile.tsx` — remove office hours, add vehicle CRUD forms, isEV badge
- **Frontend**: `Profile.css` — styles for vehicle forms and action buttons
- **Frontend**: `Rewards.tsx` — replace alert with toast, fix redemption history update, re-fetch balance
- **Frontend**: `Rewards.css` — toast styles if not already present
- **Backend**: `perks.ts` — `redeemPerk` returns the created redemption row
- **Backend**: `seed.ts` — add eco_points for the dev user
