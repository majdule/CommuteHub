## 1. Project Setup

- [x] 1.1 Initialize monorepo structure (backend, frontend, shared types)
- [x] 1.2 Configure Node.js + Express backend with TypeScript
- [x] 1.3 Configure React + TypeScript frontend with Vite
- [x] 1.4 Set up PostgreSQL database schema with migration tooling
- [x] 1.5 Configure Azure AD auth (MSAL) on frontend and backend
- [x] 1.6 Set up Redis for session caching and real-time presence
- [x] 1.7 Configure Docker Compose for local development environment
- [x] 1.8 Add CI/CD pipeline config (lint, test, build)

## 2. Database Schema & Models

- [x] 2.1 Create users table (Azure AD sid, name, email, department, role, home location, office hours)
- [x] 2.2 Create vehicles table (user FK, make, model, license plate, color, capacity, is EV)
- [x] 2.3 Create ride offers table (driver FK, origin, destination, departure time, available seats, preferences, status)
- [x] 2.4 Create ride requests table (passenger FK, ride offer FK, status: pending/accepted/rejected/cancelled)
- [x] 2.5 Create parking spots table (spot number, floor, status, type: standard/EV, vehicle info)
- [x] 2.6 Create eco-points table (user FK, points, source, timestamp)
- [x] 2.7 Create CO2 tracking table (user FK, ride FK, kg saved, timestamp)
- [x] 2.8 Create perk redemptions table (user FK, perk, points cost, status, admin FK)

## 3. Backend API — User Profile

- [x] 3.1 Implement GET /api/profile endpoint
- [x] 3.2 Implement PUT /api/profile endpoint (update commute data, office hours)
- [x] 3.3 Implement CRUD /api/profile/vehicles endpoints
- [x] 3.4 Implement GET /api/profile/sustainability endpoint (CO2 saved, points, history)
- [x] 3.5 CO2 calculation service on ride completion

## 4. Backend API — Ride Finder & Scheduler

- [x] 4.1 Implement POST /api/rides/offers (create ride offer)
- [x] 4.2 Implement GET /api/rides/offers (search with filters, location radius)
- [x] 4.3 Implement PUT /api/rides/offers/:id (edit ride offer)
- [x] 4.4 Implement DELETE /api/rides/offers/:id (cancel ride offer)
- [x] 4.5 Implement POST /api/rides/requests (request a ride)
- [x] 4.6 Implement PUT /api/rides/requests/:id (accept/reject request)
- [x] 4.7 WebSocket events for ride status changes

## 5. Backend API — Parking Management

- [x] 5.1 Implement GET /api/parking/spots (all spots with status)
- [x] 5.2 Implement GET /api/parking/spots/:id (spot detail)
- [x] 5.3 Implement PUT /api/parking/spots/:id (admin: update spot status)
- [x] 5.4 Implement GET /api/parking/analytics/occupancy (historical occupancy data)
- [x] 5.5 Implement GET /api/parking/analytics/export (CSV export)
- [x] 5.6 WebSocket events for parking occupancy updates

## 6. Backend API — Leaderboard & Gamification

- [x] 6.1 Implement GET /api/leaderboard/individual (top users by CO2 saved)
- [x] 6.2 Implement GET /api/leaderboard/department (departments by avg CO2 saved)
- [x] 6.3 Implement GET /api/perks (available rewards catalogue)
- [x] 6.4 Implement POST /api/perks/redeem (redeem points for perk)
- [x] 6.5 Implement GET /api/perks/redemptions (user redemption history)

## 7. MS Teams Integration

- [x] 7.1 Set up MS Teams app registration and bot framework
- [x] 7.2 Implement Teams DM notification service (ride request, confirm, cancel)
- [x] 7.3 Implement Teams OOO status check via Graph API
- [x] 7.4 Implement auto-pause/resume ride matching on OOO detection
- [x] 7.5 Add Teams notification queue with rate-limit backoff

## 8. Frontend — Employee Dashboard

- [x] 8.1 Create dashboard layout with sidebar navigation
- [x] 8.2 Build upcoming rides list component
- [x] 8.3 Build parking occupancy gauge/progress bar component
- [x] 8.4 Build eco-points and milestones summary component
- [x] 8.5 Add real-time updates via WebSocket connection

## 9. Frontend — Ride Finder & Scheduler

- [x] 9.1 Integrate Mapbox GL JS map component
- [x] 9.2 Build ride search panel (origin, destination, date, time)
- [x] 9.3 Build ride results list with preference filters
- [x] 9.4 Build ride offer creation form
- [x] 9.5 Build ride request flow (request, accept, reject)
- [x] 9.6 Build ride detail view with passenger list

## 10. Frontend — Parking Management

- [x] 10.1 Build interactive garage floor plan canvas (SVG/Canvas)
- [x] 10.2 Build spot status color-coding and legend
- [x] 10.3 Build spot click detail popover
- [x] 10.4 Build EV bay filter toggle
- [x] 10.5 Build occupancy analytics charts (admin view)
- [x] 10.6 Add real-time floor plan updates via WebSocket

## 11. Frontend — User Profile

- [x] 11.1 Build profile settings page (commute data, office hours)
- [x] 11.2 Build vehicle management page (add/edit/remove)
- [x] 11.3 Build sustainability ID page (CO2 tracking, points history)

## 12. Frontend — Leaderboard & Gamification

- [x] 12.1 Build individual leaderboard with ranking list
- [x] 12.2 Build department leaderboard view
- [x] 12.3 Build rewards catalogue page with redemption flow
- [x] 12.4 Build current user's rank badge component

## 13. Frontend — MS Teams Integration

- [x] 13.1 Build Teams tab configuration page
- [x] 13.2 Build notification preferences page
- [x] 13.3 Add Teams deep-link buttons in ride notifications

## 14. Testing & Quality

- [x] 14.1 Write unit tests for all backend API endpoints
- [x] 14.2 Write unit tests for frontend components
- [x] 14.3 Write integration tests for ride matching flow
- [x] 14.4 Write integration tests for parking management flow
- [ ] 14.5 Add E2E test for complete carpool flow (offer → request → accept → complete)
- [ ] 14.6 Perform security audit (auth, RBAC, data encryption)
- [ ] 14.7 Load test real-time WebSocket connections

## 15. Deployment & Documentation

- [x] 15.1 Configure Azure App Service deployment slots
- [x] 15.2 Set up production database and Redis instances
- [x] 15.3 Configure MS Teams app publishing manifest
- [x] 15.4 Write admin setup guide (parking floor plan, perks management)
- [x] 15.5 Write end-user quick start guide
