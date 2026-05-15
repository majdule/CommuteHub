## MODIFIED Requirements

### Requirement: Eco-points redemption
The system SHALL allow users to redeem accumulated Eco-points for company perks.

#### Scenario: Successful redemption
- **WHEN** the user has enough points and confirms redemption
- **THEN** the system deducts the points, records the redemption, and returns the redemption record to update the UI

#### Scenario: Insufficient points
- **WHEN** a user attempts to redeem a perk that costs more than their current balance
- **THEN** the system shows an error toast saying "Insufficient points" and suggests perks within their budget
