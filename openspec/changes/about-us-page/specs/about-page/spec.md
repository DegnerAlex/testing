## Purpose

Standalone "About Us" page (hash route `#/about`) with team, story, values and company stats from mock data.

## ADDED Requirements

### Requirement: About page content

The system SHALL render an About page at hash route `#/about` containing a hero intro, a mission/story section, a values grid, a team grid with avatars, and company stats — all from static mock data.

#### Scenario: User opens the About page
- **WHEN** the user navigates to `#/about`
- **THEN** the About page is displayed with hero, story, values, team and stats sections filled with mock data

#### Scenario: User returns to the landing page
- **WHEN** the user follows the "Back to home" link or closes the mobile menu after navigation
- **THEN** the landing page at `/` is rendered again

### Requirement: About page navigation

The navbar SHALL include an "About" link in both desktop and mobile menus that navigates to `#/about`, and the About page SHALL offer a return path to the landing page.

#### Scenario: Navbar link navigates to About
- **WHEN** the user clicks the "About" link in the navbar (desktop or mobile)
- **THEN** the browser hash changes to `#/about` and the About page renders
