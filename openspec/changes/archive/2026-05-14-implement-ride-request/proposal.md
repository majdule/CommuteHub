## Why

The Ride Finder's "Request Ride" button calls the backend API but provides no user feedback — no loading state, no success confirmation, no error message. Users don't know if their request was submitted, making the feature effectively broken from a UX perspective.

## What Changes

- Add loading, success, and error states to the ride request flow in the Ride Finder UI
- Show a confirmation toast/banner when a ride request is successfully submitted
- Show an error message when the API call fails
- Disable the "Request Ride" button during submission to prevent duplicate requests
- Update ride offer cards to reflect pending/accepted request state

## Capabilities

### New Capabilities
- `ride-request-feedback`: Visual feedback for ride request lifecycle (pending, success, error states)

### Modified Capabilities
<!-- No existing specs to modify -->

## Impact

- **Frontend**: `src/pages/Rides.tsx` — add state management, UI feedback, error handling
- **Frontend**: `src/pages/Rides.css` — add styles for loading/disabled states and toast notifications
- **No API changes needed**: Backend endpoint already works, just needs proper frontend integration
