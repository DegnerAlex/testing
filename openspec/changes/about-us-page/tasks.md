# Tasks

## 1. Spec & scaffolding

- [ ] 1.1 Create change folder with proposal, spec delta and tasks (done with this file). Verify: files exist under `openspec/changes/about-us-page/`.

## 2. Implementation

- [ ] 2.1 Create `src/pages/About.tsx` with mock data (team, story, values, stats) and sections styled to match the landing theme. Verify: file compiles, page renders at `#/about`.
- [ ] 2.2 Add hash-based routing in `src/App.tsx` (listen to `hashchange`, render About on `#/about`) and an "About" link in desktop + mobile navbar. Verify: navigation works both ways.

## 3. Verification

- [ ] 3.1 Run `npm run lint` (or type check) with exit code 0. Verify: no new errors.
- [ ] 3.2 Dev server serves both routes; check preview. Verify: `previewReady`, manual navigation works.
