# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned

- Further vendor code splitting for GSAP, Framer Motion, and Lenis
- Compressed WebP/AVIF dish imagery and optimized delivery clips
- Expanded accessibility automation and component tests
- Real AI search and order-tracking integrations

## [0.1.0] - 2026-12-24

The first tagged release packages the Foodooo interactive front-end prototype as a documented, tested, and CI-checked project.

### Added

- Mood-aware landing experience with Tired, Healthy, and Celebratory states
- Three.js Mood Ember with procedural vertex displacement and SVG fallback
- Six-dish demo catalogue with calories, macros, prep times, and mood profiles
- Natural-language dish search with curated prompt presets
- Four-stage live thermal telemetry showcase
- Phased product roadmap and footer sections
- Vitest unit tests for dish search and catalogue integrity
- GitHub Actions CI workflow running lint, tests, and production build
- Dependabot configuration for npm and GitHub Actions updates
- Contributor Covenant code of conduct, contributing guide, security policy, support guide, and issue/PR templates
- Architecture, design system, testing, deployment, performance, assets, and FAQ documentation
- README with live demo links, product screenshots, setup steps, and project structure
- MIT license and package metadata
- `.editorconfig`, `.gitattributes`, and `.nvmrc` for consistent local setup
- Branded 1280×640 banner in `docs/assets/banner.png`
- Open Graph and Twitter card metadata, canonical URL, theme color, and JSON-LD structured data
- `public/og-image.png`, `robots.txt`, `sitemap.xml`, and `site.webmanifest`
- Accessibility improvements: skip-to-content link, semantic nav label, mood control label, `aria-pressed` states, keyboard-operable dish and telemetry cards, dialog semantics with Escape/backdrop dismissal, labeled search input and live result count, and labeled video controls
- Lazy-loaded dish and search images with async decoding
- `docs/DESIGN_SYSTEM.md`, `docs/TESTING.md`, `docs/DEPLOYMENT.md`, `docs/PERFORMANCE.md`, `docs/ASSETS.md`, and `docs/FAQ.md`

### Changed

- Replaced default Vite README with project-specific documentation
- Refactored keyword matching out of `AISearchSection` into `src/lib/searchDishes.ts` and removed a redundant word-matching branch
- Replaced deprecated `THREE.Clock` usage with `THREE.Timer`
- Lazy-loaded the Three.js Mood Ember with `React.lazy` and a sized `Suspense` fallback, reducing the initial JS chunk from ~1,032 kB to ~507 kB
- Aligned footer and roadmap copy with the actual Three.js renderer
- Added explicit `type="button"` to all interactive buttons

### Removed

- Duplicate top-level `referance/` media directory that mirrored `public/referance/`
