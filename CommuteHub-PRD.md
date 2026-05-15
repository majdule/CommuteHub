# Product Requirements Document: CommuteHub

## 1. Executive Summary
**CommuteHub** is an internal enterprise carpooling and parking management application designed to solve the challenges of limited office parking while promoting corporate sustainability. By facilitating peer-to-peer carpooling, the platform reduces the number of vehicles on-site, rewards eco-friendly behavior, and provides real-time visibility into parking availability.

## 2. Problem Statement
Employees face daily frustration due to limited parking capacity at corporate headquarters. Simultaneously, the company aims to reduce its Scope 3 carbon emissions. Current carpooling is ad-hoc and lacks a centralized system for coordination, tracking impact, or managing parking prioritization for high-occupancy vehicles.

## 3. Goals & Objectives
*   **Maximize Parking Efficiency**: Increase the average vehicle occupancy rate for employees commuting to the office.
*   **Reduce Carbon Footprint**: Track and report on CO2 savings generated through carpooling.
*   **Incentivize Behavior**: Use "Eco-points" and leaderboards to encourage sustainable commute choices.
*   **Seamless Integration**: Embed the tool into existing workflows via MS Teams and calendar sync.

## 4. Target Audience
*   **Employees**: Commuters looking for reliable rides or parking spots.
*   **Office Managers**: Administrators responsible for parking logistics and facility occupancy.
*   **Sustainability Teams**: Stakeholders tracking corporate ESG (Environmental, Social, and Governance) goals.

## 5. Functional Requirements

### 5.1 Employee Dashboard
*   **Upcoming Rides**: Display confirmed carpools for the current day.
*   **Parking Status**: Real-time visualization of garage occupancy.
*   **Gamification**: Display "Eco-points" balance and sustainability milestones.

### 5.2 Ride Finder & Scheduler
*   **Map Interface**: Visual search for rides based on home/office locations.
*   **Ride Offering**: Allow drivers to post available seats and preferred routes.
*   **Ride Requesting**: Allow passengers to request seats in existing carpools.
*   **Preferences**: Filter by "EV only," "Quiet ride," or "Pet friendly."

### 5.3 Parking Management
*   **Live Floor Plan**: Digital twin of the garage showing available, occupied, and reserved spots.
*   **EV Management**: Specific tracking for EV charging bay availability.
*   **Analytics**: Historical data on peak occupancy times to inform facility planning.

### 5.4 User Profile & Preferences
*   **Commute Data**: Store home location and typical office hours.
*   **Vehicle Details**: Manage vehicle make/model, license plate, and capacity.
*   **Sustainability ID**: Track total CO2 saved and "Eco-points" history.

### 5.5 Leaderboard & Gamification
*   **Rankings**: Individual and Department-level leaderboards based on CO2 saved.
*   **Recognition**: Reward top contributors with "Eco-points" that can be redeemed for company perks.

### 5.6 MS Teams Integration
*   **Notifications**: Automated DM alerts for ride requests, confirmations, and cancellations.
*   **Sync**: Automatic "Out of Office" detection to pause ride matching.

## 6. Design & Experience ("Kinetic Enterprise")
*   **Visual Language**: Clean, data-rich, and professional.
*   **Palette**: Deep blues for trust and stability, accented with "Eco-green" for sustainability.
*   **Typography**: Highly legible sans-serif (Hanken Grotesk) optimized for dashboard utility.
*   **Device Support**: Primary focus on Desktop for office planning, with responsive considerations for mobile on-the-go access.

## 7. Success Metrics
*   **Monthly Active Users (MAU)**: Percentage of the workforce using the tool.
*   **Average Vehicle Occupancy (AVO)**: Target increase from 1.1 to 1.5+ passengers per vehicle.
*   **Total CO2 Offset**: Cumulative kilograms of carbon saved per month.
*   **Parking Stress Reduction**: Decrease in garage-full events during peak hours.