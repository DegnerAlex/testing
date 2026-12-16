# Add About Us page

## Why

The landing page has no "About Us" section. A standalone page with team, story, values, and company stats (mock/test data) gives the site credibility and a place to link from the navigation.

## What Changes

- New `src/pages/About.tsx` page rendered at hash route `#/about`.
- Lightweight hash-based navigation in `App.tsx` (no new dependency).
- Navbar gains an "About" link (desktop + mobile menu).

## Capabilities

- `about-page` (new)

## Impact

- Files: `src/App.tsx` (navigation + routing), `src/pages/About.tsx` (new).
- No dependency changes; no backend.
