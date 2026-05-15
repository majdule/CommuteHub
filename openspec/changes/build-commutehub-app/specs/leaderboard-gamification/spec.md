## ADDED Requirements

### Requirement: Individual leaderboard
The system SHALL display a leaderboard ranking individual users based on total CO2 saved.

#### Scenario: View individual rankings
- **WHEN** an authenticated user opens the Leaderboard view
- **THEN** the system displays users ranked by total CO2 saved, showing the top N users with the current user's position

#### Scenario: Current user not in top rankings
- **WHEN** the current user is not in the top N rankings
- **THEN** the system shows their rank below the top list with a "You are #X of Y" indicator

### Requirement: Department-level leaderboard
The system SHALL aggregate CO2 savings by department and display department rankings.

#### Scenario: View department rankings
- **WHEN** an authenticated user views the department leaderboard
- **THEN** the system displays departments ranked by average CO2 saved per member

### Requirement: Eco-points redemption
The system SHALL allow users to redeem accumulated Eco-points for company perks.

#### Scenario: View redeemable perks
- **WHEN** a user opens the rewards catalog
- **THEN** the system displays available perks with their Eco-points cost

#### Scenario: Redeem a perk
- **WHEN** a user selects a perk and confirms redemption
- **THEN** the system deducts the points from their balance and records the redemption request for admin processing

#### Scenario: Insufficient points
- **WHEN** a user attempts to redeem a perk costing more points than their current balance
- **THEN** the system shows an "Insufficient points" error and suggests perks within their budget
