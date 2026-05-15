## REMOVED Requirements

### Requirement: Store commute data (office hours)
**Reason**: Office hours (arrivalTime/departureTime) are never consumed by any feature. No ride matching algorithm or scheduling logic references this data.
**Migration**: Remove from profile view and edit form. Column stays in database for future use.

## MODIFIED Requirements

### Requirement: Vehicle management
The system SHALL allow users to manage vehicle details including make, model, license plate, color, passenger capacity, and whether it's an EV.

#### Scenario: View vehicles
- **WHEN** the user opens the Profile page
- **THEN** the system displays their vehicles with make, model, license plate, and an EV badge for electric vehicles

#### Scenario: Add a vehicle
- **WHEN** the user clicks "Add Vehicle" and fills in the form
- **THEN** the system saves the vehicle to their profile and updates the list

#### Scenario: Edit a vehicle
- **WHEN** the user clicks Edit on a vehicle
- **THEN** the system allows inline editing of all vehicle fields

#### Scenario: Remove a vehicle
- **WHEN** the user clicks Delete on a vehicle and confirms
- **THEN** the system deletes the vehicle record and removes it from active ride offers
