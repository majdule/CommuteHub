## ADDED Requirements

### Requirement: Map-based ride search
The system SHALL provide a map interface for searching available rides based on the user's home and office locations.

#### Scenario: Search rides by location
- **WHEN** the authenticated user enters their home location and office location on the map
- **THEN** the system displays available rides along the route within a configurable radius

#### Scenario: No rides found
- **WHEN** no rides match the user's route
- **THEN** the system displays a message suggesting they adjust their search radius or post a ride request

### Requirement: Ride offering
The system SHALL allow drivers to post available seats in their carpool, including route, schedule, and preferences.

#### Scenario: Post a ride offer
- **WHEN** a driver fills in the ride offer form (origin, destination, departure time, available seats, vehicle details)
- **THEN** the system creates a ride offer visible to other users in the Ride Finder

#### Scenario: Edit ride offer
- **WHEN** a driver modifies an existing ride offer
- **THEN** the system updates the ride offer and notifies all confirmed passengers of the change

### Requirement: Ride requesting
The system SHALL allow passengers to request seats in existing carpools.

#### Scenario: Request a ride
- **WHEN** a passenger clicks "Request Ride" on an available ride offer
- **THEN** the system sends a ride request notification to the driver

#### Scenario: Accept passenger
- **WHEN** a driver accepts a passenger's ride request
- **THEN** the system confirms the seat and notifies the passenger

#### Scenario: Reject passenger
- **WHEN** a driver rejects a passenger's ride request
- **THEN** the system notifies the passenger that their request was declined

### Requirement: Preference filtering
The system SHALL allow users to filter ride search results by preferences: EV only, quiet ride, pet friendly.

#### Scenario: Filter by preference
- **WHEN** a user selects one or more preference filters (EV only, quiet ride, pet friendly)
- **THEN** the system filters ride results to only show offers matching ALL selected preferences

#### Scenario: No preference filters active
- **WHEN** a user searches without selecting any preferences
- **THEN** the system displays all available rides within the search radius
