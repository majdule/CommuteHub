## ADDED Requirements

### Requirement: Store commute data
The system SHALL allow users to store their home location and typical office hours in their profile.

#### Scenario: Set home address
- **WHEN** a user enters their home address in profile settings
- **THEN** the system geocodes and stores the address for ride matching

#### Scenario: Set office hours
- **WHEN** a user sets their typical office arrival and departure times
- **THEN** the system stores these hours and uses them for ride scheduling recommendations

### Requirement: Vehicle management
The system SHALL allow users to manage vehicle details including make, model, license plate, and passenger capacity.

#### Scenario: Add a vehicle
- **WHEN** a user fills in vehicle details (make, model, license plate, color, capacity)
- **THEN** the system saves the vehicle to their profile

#### Scenario: Remove a vehicle
- **WHEN** a user removes a vehicle from their profile
- **THEN** the system deletes the vehicle record and removes it from active ride offers

### Requirement: Sustainability tracking
The system SHALL track and display the user's total CO2 saved and Eco-points history.

#### Scenario: View sustainability ID
- **WHEN** a user views their profile sustainability section
- **THEN** the system displays total CO2 saved (kg), Eco-points balance, and a history log of completed carpools with CO2 impact

#### Scenario: CO2 calculation on ride completion
- **WHEN** a carpool ride is marked as completed
- **THEN** the system calculates CO2 saved (based on distance and passenger count) and credits it to all participants' sustainability IDs
