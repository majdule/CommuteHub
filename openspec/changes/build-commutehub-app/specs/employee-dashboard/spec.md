## ADDED Requirements

### Requirement: Dashboard displays upcoming rides
The system SHALL display the current user's confirmed carpools for the current day and upcoming week on the dashboard.

#### Scenario: View upcoming rides
- **WHEN** the authenticated user navigates to the dashboard
- **THEN** the system displays a list of their confirmed carpools sorted by date and time

#### Scenario: Empty ride list
- **WHEN** the authenticated user has no upcoming carpools
- **THEN** the system displays a "No upcoming rides" message with a link to the Ride Finder

### Requirement: Dashboard shows real-time parking occupancy
The system SHALL display a real-time visualization of garage occupancy percentage on the dashboard.

#### Scenario: View parking status
- **WHEN** the authenticated user views the dashboard
- **THEN** the system displays the current garage occupancy as a percentage and a visual indicator (e.g., progress bar or gauge)

#### Scenario: Occupancy threshold alerts
- **WHEN** garage occupancy exceeds 90%
- **THEN** the dashboard SHALL show a visual alert indicating limited parking availability

### Requirement: Dashboard displays gamification stats
The system SHALL display the user's current Eco-points balance and sustainability milestones on the dashboard.

#### Scenario: View eco-points
- **WHEN** the authenticated user views the dashboard
- **THEN** the system displays their current Eco-points balance and progress toward the next milestone
