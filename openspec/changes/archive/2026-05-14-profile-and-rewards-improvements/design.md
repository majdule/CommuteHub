## Context

The Profile page has two issues: it collects office hours that serve no purpose (no ride matching algorithm uses them), and it displays vehicles as a read-only list despite the backend supporting full CRUD. The Rewards page has a broken redemption flow — no visual feedback on success, `alert()` on errors instead of toast, and the history list doesn't update after redemption.

## Goals / Non-Goals

**Goals:**
- Remove office hours from profile view/edit (cleaner form, less confusion)
- Add inline "Add Vehicle" form with make, model, license plate, color, capacity, isEV
- Add edit/delete buttons to each vehicle row
- Show `isEV` badge on vehicle cards
- Fix redemption flow: return the redemption record from backend, update frontend list on success
- Replace `alert()` with toast on rewards page
- Re-fetch balance after redemption so points display correctly
- Add seed data for the dev user

**Non-Goals:**
- Multi-vehicle selection for parking booking
- Vehicle photo upload
- Rewards admin panel (approve/deny redemptions)

## Decisions

| Decision | Choice | Rationale |
|---|---|---|
| Vehicle form placement | Inline in the existing Vehicles card | No separate page needed; compact, follows existing card pattern |
| Edit mode | Toggle per-vehicle row into editable fields | Simpler than a separate edit form; users see what they're changing |
| Office hours removal | Drop from view + edit form entirely | No code anywhere consumes this data; simplifies the schema mentally |
| Redemption return value | `redeemPerk` returns `{ success, redemption }` with the full row | Frontend needs the ID to update the list; minimal backend change |
| Dev user seed | Add dev user entries to seed.ts | Quick fix for testing; run-once script |

## Risks / Trade-offs

| Risk | Mitigation |
|---|---|
| Someone might want office hours later for ride matching | Schema stays in DB (just hidden from UI); can be re-enabled when matching is built |
| Inline editing feels cramped on mobile | Acceptable — desktop-first app, responsive degradation is secondary |
