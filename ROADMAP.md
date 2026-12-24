# Project Roadmap

This file tracks engineering and documentation work in the repository. For the in-product vision (multi-merchant carts, wearable sync, and so on), see the Roadmap section on the live site or `public/referance/Foodooo_Master_PRD.pdf`.

## Shipped — v0.1.0

- [x] Mood-aware single-page experience
- [x] Three.js Mood Ember with fallback renderer
- [x] Demo dish catalogue and mood rail
- [x] Natural-language dish search
- [x] Live thermal telemetry showcase
- [x] Responsive editorial UI with reduced-motion support
- [x] MIT license, README, screenshots, and architecture docs
- [x] Vitest unit tests and coverage of search/catalogue rules
- [x] GitHub Actions CI (lint, test, build)
- [x] Dependabot for npm and GitHub Actions
- [x] Contributor docs, security policy, issue/PR templates

## Next — v0.2.x

- [ ] Lazy-load the Three.js Mood Ember to reduce initial JavaScript
- [ ] Convert dish/hero imagery to WebP or AVIF with responsive `srcset`
- [ ] Re-encode demo video clips to smaller H.264/AV1 files
- [ ] Add component interaction tests with Testing Library
- [ ] Add automated accessibility checks (axe) to CI
- [ ] Add end-to-end smoke tests for mood switching and search
- [ ] Add a Lighthouse CI budget for performance and accessibility
- [ ] Deploy preview comments and status checks on pull requests

## Later — v0.3+

- [ ] Persist selected mood in the URL or local storage
- [ ] Add real AI-backed prompt parsing behind a server endpoint
- [ ] Add typed API layer for menu, orders, and delivery telemetry
- [ ] Full keyboard focus trap and focus restoration for the dish overlay
- [ ] Internationalization and locale-aware menu metadata
- [ ] Optional dark/light editorial themes

## How Priorities Are Chosen

1. Correctness and user-facing accessibility
2. Performance on mid-range mobile devices
3. Maintainability and test coverage
4. New visual features

Have an idea? Open a feature request using the issue template.
