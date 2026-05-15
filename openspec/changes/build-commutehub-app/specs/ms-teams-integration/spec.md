## ADDED Requirements

### Requirement: Ride request notifications
The system SHALL send automated Teams DM notifications to drivers when a passenger requests a ride.

#### Scenario: Notify driver of ride request
- **WHEN** a passenger requests a seat in a driver's carpool
- **THEN** the system sends a Teams DM to the driver with passenger details and accept/reject quick actions

### Requirement: Ride confirmation notifications
The system SHALL send Teams DM notifications to passengers when their ride request is accepted or rejected.

#### Scenario: Notify passenger of acceptance
- **WHEN** a driver accepts a passenger's ride request
- **THEN** the system sends a Teams DM to the passenger confirming the ride with pickup details

#### Scenario: Notify passenger of rejection
- **WHEN** a driver rejects a passenger's ride request
- **THEN** the system sends a Teams DM to the passenger informing them of the rejection

### Requirement: Ride cancellation notifications
The system SHALL send Teams DM notifications to all affected participants when a ride is cancelled.

#### Scenario: Notify passengers of driver cancellation
- **WHEN** a driver cancels a ride offer
- **THEN** the system sends a Teams DM to all confirmed passengers notifying them of the cancellation

### Requirement: OOO sync for ride matching
The system SHALL detect "Out of Office" status via Teams/calendar integration and pause ride matching for affected users.

#### Scenario: Pause matching on OOO
- **WHEN** a user's Teams status or calendar shows "Out of Office" for a given date
- **THEN** the system automatically hides their ride offers and disables ride requests for that date

#### Scenario: Resume matching after OOO
- **WHEN** the user's Teams/calendar no longer shows "Out of Office"
- **THEN** the system automatically restores their ride offers and re-enables ride requests
