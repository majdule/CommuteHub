## ADDED Requirements

### Requirement: User can book an available spot
The system SHALL allow any authenticated employee to book an available parking spot for the current day.

#### Scenario: Book available spot
- **WHEN** the user clicks "Book" on an available spot
- **THEN** the system reserves the spot for the user and the floor plan updates to show it as reserved by them

#### Scenario: Book already-booked spot
- **WHEN** the user attempts to book a spot that is already occupied or reserved
- **THEN** the system returns an error and does not change the spot status

#### Scenario: Book with existing booking
- **WHEN** the user already has a booked spot and tries to book another
- **THEN** the system releases their previous booking and books the new spot

### Requirement: EV spot booking constraint
The system SHALL only allow users with an EV vehicle on their profile to book EV charging bays.

#### Scenario: EV user books EV spot
- **WHEN** a user with an EV vehicle on their profile clicks "Book" on an EV spot
- **THEN** the system reserves the EV spot for that user

#### Scenario: Non-EV user books EV spot
- **WHEN** a user without an EV vehicle on their profile attempts to book an EV spot
- **THEN** the system returns an error explaining the EV-only restriction

### Requirement: User can release their booked spot
The system SHALL allow users to release their currently booked spot, making it available for others.

#### Scenario: Release booked spot
- **WHEN** the user clicks "Release" on their booked spot
- **THEN** the system sets the spot status to available and clears the reservation

### Requirement: My Booking section
The system SHALL display the user's current booking prominently on the Parking page.

#### Scenario: View my booking
- **WHEN** the user opens the Parking page and has an active booking
- **THEN** the system shows a "My Booking" card with the spot number, floor, and type

#### Scenario: No booking
- **WHEN** the user has no active booking
- **THEN** the system shows "You haven't booked a spot yet" with a prompt to select one

### Requirement: Real-time booking updates
The system SHALL broadcast booking and release events via WebSocket so all users see updated availability.

#### Scenario: Floor plan updates on booking
- **WHEN** any user books or releases a spot
- **THEN** all connected clients receive a real-time update and the floor plan refreshes

### Requirement: Stale booking cleanup
The system SHALL automatically release bookings that have not been checked in by end of day.

#### Scenario: Auto-release at midnight
- **WHEN** a booking's reserved_at timestamp is from a previous calendar day
- **THEN** the system clears the booking on the next spot fetch
