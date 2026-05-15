## Why

Employees face daily frustration with limited office parking, and the company lacks a centralized system for coordinating carpools, tracking sustainability impact, or prioritizing parking for high-occupancy vehicles. An internal enterprise carpooling and parking management app will maximize parking efficiency, reduce Scope 3 carbon emissions, and incentivize eco-friendly commuter behavior.

## What Changes

- **Full-stack enterprise application**: Build a new web application (frontend + backend) for carpooling coordination, parking management, and gamification.
- **Employee dashboard**: Real-time view of upcoming rides, garage occupancy, and personal eco-impact.
- **Ride finder & scheduler**: Map-based search for rides, ride offering/requesting, and preference filtering (EV only, quiet ride, pet friendly).
- **Parking management**: Live digital twin of garage floor plan, EV charging bay tracking, and peak occupancy analytics.
- **User profiles & preferences**: Commute data (home location, office hours), vehicle details, and sustainability tracking.
- **Leaderboard & gamification**: Individual and department-level rankings, Eco-points, and company perk redemption.
- **MS Teams integration**: Automated notifications for ride requests/confirmations/cancellations and OOO detection to pause matching.

## Capabilities

### New Capabilities
- `employee-dashboard`: Dashboard showing upcoming rides, real-time parking occupancy, and gamification stats
- `ride-finder-scheduler`: Map-based ride search, ride offering, ride requesting, and preference filtering
- `parking-management`: Live garage floor plan, EV charging bay tracking, and occupancy analytics
- `user-profile`: Commute data, vehicle management, and sustainability ID / CO2 tracking
- `leaderboard-gamification`: Individual and department rankings, Eco-points, and perk redemption
- `ms-teams-integration`: Automated notifications and OOO sync for ride matching

### Modified Capabilities
<!-- No existing capabilities to modify -->

## Impact

- **New codebase**: Greenfield full-stack project — no existing app to modify
- **Auth**: Will need corporate SSO / Azure AD integration for enterprise auth
- **Dependencies**: Map service (e.g., Mapbox/Google Maps), MS Teams API, calendar sync
- **Infrastructure**: Web server, database, real-time updates (WebSocket/polling), analytics pipeline
