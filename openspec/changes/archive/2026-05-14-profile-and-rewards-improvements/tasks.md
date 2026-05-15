## 1. Profile Page — Remove Office Hours

- [x] 1.1 Remove arrivalTime/departureTime from profile form and view display in Profile.tsx
- [x] 1.2 Remove officeHours from the PUT /api/profile request body in the frontend

## 2. Profile Page — Vehicle CRUD UI

- [x] 2.1 Add "Add Vehicle" inline form (make, model, licensePlate, color, capacity, isEV) to the Vehicles card
- [x] 2.2 Add edit button per vehicle row (inline editable fields)
- [x] 2.3 Add delete button per vehicle row with confirmation
- [x] 2.4 Add isEV badge to vehicle display (⚡ icon or "EV" tag)
- [x] 2.5 Add CSS for vehicle form, edit mode, action buttons

## 3. Rewards Page — Fix Redemption Flow

- [x] 3.1 Update backend `redeemPerk` to return the created redemption record including ID
- [x] 3.2 Replace `alert()` with toast notification on rewards page (error and success)
- [x] 3.3 Fix redemption history: on success, add the returned redemption to the list
- [x] 3.4 Re-fetch sustainability data after successful redemption to update points balance

## 4. Seed Data

- [x] 4.1 Add eco_points entries for the dev user (00000000-0000-0000-0000-000000000001) in seed.ts
