## Context

CommuteHub is a greenfield enterprise web application for internal carpooling coordination, parking management, and sustainability gamification. The company uses Microsoft 365 with Teams for communication and Azure AD for identity. The application will serve employees across corporate HQ who need to coordinate rides, check parking availability, and track their eco-impact.

**Constraints:**
- Enterprise-grade auth via Azure AD / corporate SSO
- Must integrate with MS Teams for notifications and OOO sync
- Desktop-first with responsive mobile support
- Real-time updates for parking occupancy and ride status

## Goals / Non-Goals

**Goals:**
- Full-stack web application covering all capabilities from the proposal
- Real-time parking floor plan with live occupancy updates
- Map-based ride search and matching with preference filtering
- Gamification engine with Eco-points, leaderboards, and perk redemption
- MS Teams deep integration (notifications, OOO detection)

**Non-Goals:**
- Native mobile apps (responsive web only)
- Public-facing features or external user registration
- Direct integration with physical parking gate hardware (manual floor plan updates ok)
- Multi-language/internationalization support (MVP is English-only)

## Decisions

| Decision | Choice | Rationale |
|---|---|---|
| **Backend Framework** | Node.js + Express (or Fastify) | Team familiarity, fast iteration, good ecosystem for real-time via WebSockets |
| **Frontend Framework** | React + TypeScript | Rich ecosystem, component libraries for dashboards, strong typing |
| **Database** | PostgreSQL | Relational for structured commute data, supports JSONB for flexible profiles, great with PostGIS for location queries |
| **Real-time** | WebSocket (Socket.io) | Bidirectional real-time updates for parking and ride status changes |
| **Mapping** | Mapbox GL JS | Rich API for route visualization, garage floor plans, and occupancy heatmaps |
| **Auth** | Azure AD / MSAL | Enterprise SSO mandatory; MSAL is the standard integration path |
| **Hosting** | Azure App Service or containerized on AKS | Enterprise hosting aligned with Microsoft ecosystem |
| **Caching** | Redis | Session store, real-time presence, leaderboard caching |
| **API Style** | REST + WebSocket | REST for CRUD operations, WebSocket for live updates |

## Risks / Trade-offs

| Risk | Mitigation |
|---|---|
| Real-time parking floor plan complexity | Start with polling-based updates, add WebSocket streaming in iteration 2 |
| MS Teams API rate limits | Implement queue-based notification delivery with backoff |
| Gamification fatigue / low engagement | Keep leaderboards optional, focus on intrinsic value (parking priority) |
| Map service cost at scale | Cache tile data, use simplified views for non-interactive displays |
| Data privacy (commute routes, locations) | All PII encrypted at rest, role-based access controls, audit logging |
