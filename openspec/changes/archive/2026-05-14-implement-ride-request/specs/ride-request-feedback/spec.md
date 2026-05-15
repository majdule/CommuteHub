## ADDED Requirements

### Requirement: Ride request shows loading state
The system SHALL show a loading indicator and disable the "Request Ride" button while the API request is in flight.

#### Scenario: Button shows loading during submission
- **WHEN** the user clicks "Request Ride"
- **THEN** the button SHALL display a loading indicator and become disabled

#### Scenario: Double-click prevention
- **WHEN** the button is in loading state
- **THEN** clicking it again SHALL NOT trigger another API call

### Requirement: Ride request shows success feedback
The system SHALL display a success message when a ride request is successfully submitted.

#### Scenario: Show success toast
- **WHEN** the API returns a successful response
- **THEN** the system SHALL display a success toast near the top of the results area for 4 seconds

### Requirement: Ride request shows error feedback
The system SHALL display an error message when a ride request API call fails.

#### Scenario: Show error toast
- **WHEN** the API returns an error response or the network request fails
- **THEN** the system SHALL display an error toast near the top of the results area for 6 seconds

#### Scenario: Button re-enables after error
- **WHEN** the request fails
- **THEN** the button SHALL re-enable so the user can try again

### Requirement: Track requested rides
The system SHALL visually indicate that a ride has already been requested.

#### Scenario: Show pending state for requested rides
- **WHEN** the user has already sent a request for a ride offer
- **THEN** the "Request Ride" button SHALL display "Pending" and be disabled for that ride
