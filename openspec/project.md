# Nimbus — SaaS landing page

## Purpose

Nimbus is a marketing landing page for a fictional SaaS product: an all-in-one workspace where teams design, build, and launch digital products together.

## Tech Stack

- Vite + React 18 + TypeScript
- Tailwind CSS (custom neutral/violet/sky/fuchsia theme)
- lucide-react for icons
- No router dependency; lightweight hash-based navigation (`#/about`)

## Commands

- Install: `npm install`
- Dev: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`

## Conventions

- Pages live in `src/pages/`, shared data as typed arrays at the top of the page file.
- Dark theme (`bg-neutral-950`), rounded-2xl cards, gradient accents (violet → sky → fuchsia).
- OpenSpec workflow: non-trivial changes require a change folder under `openspec/changes/` before implementation.
