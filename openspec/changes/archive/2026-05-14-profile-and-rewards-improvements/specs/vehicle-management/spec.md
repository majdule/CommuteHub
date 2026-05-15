## ADDED Requirements

### Requirement: Add a vehicle
The system SHALL allow users to add a vehicle with make, model, license plate, color, capacity, and EV status.

#### Scenario: Add vehicle form
- **WHEN** the user clicks "Add Vehicle" on the Profile page
- **THEN** an inline form appears with fields for make, model, license plate, color, capacity, and "EV" checkbox

#### Scenario: Save new vehicle
- **WHEN** the user fills in the form and clicks Save
- **THEN** the vehicle is created via the API and appears in the vehicle list

### Requirement: Edit a vehicle
The system SHALL allow users to edit their existing vehicle details.

#### Scenario: Edit vehicle
- **WHEN** the user clicks Edit on a vehicle row
- **THEN** that row becomes editable inline with the current values pre-filled

#### Scenario: Save edit
- **WHEN** the user modifies the fields and saves
- **THEN** the vehicle is updated via the API and the list refreshes

### Requirement: Delete a vehicle
The system SHALL allow users to remove a vehicle from their profile.

#### Scenario: Delete vehicle
- **WHEN** the user clicks Delete on a vehicle row
- **THEN** a confirmation is shown, and upon confirmation the vehicle is removed via the API

### Requirement: EV badge on vehicles
The system SHALL display an EV badge on vehicles that have `isEV` set to true.

#### Scenario: EV badge visible
- **WHEN** a vehicle has `isEV: true`
- **THEN** the vehicle card shows an "EV" badge or ⚡ indicator
