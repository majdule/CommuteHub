## Context

The Ride Finder page has a "Request Ride" button that calls `POST /api/rides/requests` but gives no user feedback. The backend API works correctly — the issue is purely frontend UX. Adding loading states, toast notifications, and request tracking will make the feature functional.

## Goals / Non-Goals

**Goals:**
- Show a loading spinner when "Request Ride" is clicked
- Disable the button during submission to prevent double-clicks
- Show a success message (toast/banner) after a successful request
- Show an error message if the API call fails
- Track which rides the user has already requested (disable button, show "Pending" state)
- Use a lightweight approach — no external toast library

**Non-Goals:**
- Real-time updates via WebSocket for request status changes (out of scope)
- Backend API changes (already functional)
- Driver accept/reject UI on the passenger side

## Decisions

| Decision | Choice | Rationale |
|---|---|---|
| **Toast mechanism** | Inline CSS banner at the top of the results area | Lighter than an external library; single-page usage pattern |
| **Request tracking** | Local React state (Set of requested ride IDs) | Simple, no persistence needed — requests reset on page refresh |
| **Loading state** | Per-button loading via a `loading` set tracking submitting request IDs | Fine-grained control without blocking the entire page |

## Risks / Trade-offs

| Risk | Mitigation |
|---|---|
| Toast overlaps with page content | Fixed position toast at top of content area with auto-dismiss |
| User refreshes and loses request state | Acceptable — requests persist in DB; next fetch could show status |
