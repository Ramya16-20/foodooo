# Foodooo

<p align="center">
  <img src="docs/assets/banner.png" alt="Foodooo — Food that understands how your day felt" width="100%" />
</p>

**Food that understands how your day felt.**

[![CI](https://github.com/Ramya16-20/foodooo/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Ramya16-20/foodooo/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/Ramya16-20/foodooo?style=flat-square&labelColor=0B0908&color=E3A63E)](https://github.com/Ramya16-20/foodooo/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-E3A63E?style=flat-square&labelColor=0B0908)](LICENSE)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-foodooo--ten.vercel.app-E3A63E?style=flat-square&labelColor=0B0908)](https://foodooo-ten.vercel.app)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white&labelColor=0B0908)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?style=flat-square&logo=typescript&logoColor=white&labelColor=0B0908)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white&labelColor=0B0908)](https://vite.dev)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white&labelColor=0B0908)](https://foodooo-ten.vercel.app)

Foodooo is an AI-driven, mood-aware food delivery concept, presented as a cinematic one-page web experience. Instead of scrolling through endless identical menus, you start with how you feel — **Tired**, **Healthy**, or **Celebratory** — and the interface curates dishes, nutrition profiles, delivery telemetry, and a product roadmap around that state.

> **Status:** This repository contains the interactive front-end prototype. The AI prompt parser, menu data, and live tracking feed are demo interactions powered by local data and media assets.

## Table of Contents

- [Live Demo](#live-demo)
- [Highlights](#highlights)
- [Screenshots](#screenshots)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Testing](#testing)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [Documentation](#documentation)
- [Community](#community)
- [Author](#author)
- [License](#license)

![Foodooo hero section](docs/screenshots/hero.png)

## Live Demo

**https://foodooo-ten.vercel.app**

## Highlights

- **Mood-aware curation** — Three emotional states shape the hero visuals, dish rail, and interactive Mood Ember. Each of the six demo dishes includes calories, macros, prep time, and a mood profile.
- **Reactive 3D Mood Ember** — A Three.js scene using `MeshPhysicalMaterial` and procedural vertex displacement morphs between liquid blob, crystal orb, and stellar star states as the mood changes, with WebGL and reduced-motion SVG fallbacks.
- **Natural-language search** — Type prompts such as “wagyu beef udon for rainy evening fatigue” or use curated prompt chips. Results are matched transparently against local dish keywords, names, descriptions, and mood profiles.
- **Live thermal telemetry** — A four-stage order timeline (Confirmed → Preparing → Picked Up → Arriving) with autoplay, manual stage switching, thermal readings, ambient video clips, and freshness metrics.
- **Cinematic scroll experience** — Lenis smooth scrolling, GSAP ScrollTrigger reveals, Framer Motion transitions, and a parallax hero built for both desktop and mobile.
- **Accessible by default** — Visible focus rings, semantic sections, reduced-motion support, and text alternatives for decorative visuals.
- **Production-ready deployment** — Vercel configuration with SPA rewrites and a typed production build.
- **Tested and CI-checked** — Vitest unit tests cover dish search and catalogue integrity, while GitHub Actions runs lint, tests, and a production build on every pull request.

## Screenshots

| Mood Rail | AI Search |
| --- | --- |
| ![Mood rail with curated dishes](docs/screenshots/mood-rail.png) | ![AI search results](docs/screenshots/ai-search.png) |

| Live Telemetry | Product Roadmap |
| --- | --- |
| ![Live tracking telemetry](docs/screenshots/live-tracking.png) | ![Product roadmap](docs/screenshots/roadmap.png) |

<p align="center">
  <img src="docs/screenshots/hero-mobile.png" alt="Foodooo mobile hero" width="320" />
</p>

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI | React 19, TypeScript 6 |
| Build tool | Vite 8 |
| Styling | Tailwind CSS 4, PostCSS, Autoprefixer |
| 3D graphics | Three.js physical materials + procedural vertex displacement |
| Motion | GSAP + ScrollTrigger, Framer Motion, Lenis |
| Icons | Lucide React |
| Linting | Oxlint |
| Testing | Vitest 5 |
| CI | GitHub Actions |
| Dependency updates | Dependabot |
| Hosting | Vercel |

## Getting Started

### Prerequisites

- Node.js `20.19+` (or `22.12+`)
- npm `10+`

### Run locally

```bash
git clone https://github.com/Ramya16-20/foodooo.git
cd Foodooo
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Available scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with HMR |
| `npm run build` | Type-check with `tsc -b` and build for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint across the project |
| `npm test` | Run the Vitest unit test suite once |
| `npm run test:watch` | Re-run unit tests on file changes |

## Project Structure

```text
Foodooo/
├── .github/
│   ├── ISSUE_TEMPLATE/        # Bug report, feature request, and contact links
│   ├── workflows/ci.yml       # Lint, test, and build pipeline
│   ├── dependabot.yml         # Automated dependency updates
│   └── PULL_REQUEST_TEMPLATE.md
├── docs/
│   ├── assets/banner.png      # README banner
│   ├── screenshots/           # README product captures
│   ├── ARCHITECTURE.md        # Component, state, motion, and asset architecture
│   ├── DESIGN_SYSTEM.md       # Tokens, typography, layout, and component patterns
│   ├── TESTING.md             # Unit tests, manual QA, and CI checks
│   ├── DEPLOYMENT.md          # Vercel setup and release checklist
│   ├── PERFORMANCE.md         # Bundle and media profile
│   ├── ASSETS.md              # Media inventory and credits
│   └── FAQ.md
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   ├── og-image.png           # Social preview image
│   ├── robots.txt
│   ├── site.webmanifest
│   ├── sitemap.xml
│   └── referance/             # Demo clips, dish imagery, and product PRD
├── src/
│   ├── assets/                # Logo and hero artwork
│   ├── components/
│   │   ├── MoodEmber/         # Three.js WebGL ember and fallback renderer
│   │   ├── AISearchSection.tsx
│   │   ├── Footer.tsx
│   │   ├── HeroSection.tsx
│   │   ├── LiveTrackingSection.tsx
│   │   ├── MoodRailSection.tsx
│   │   ├── Navbar.tsx
│   │   └── RoadmapSection.tsx
│   ├── data/
│   │   ├── dishes.ts          # Demo dish catalogue and metadata
│   │   └── dishes.test.ts     # Catalogue integrity tests
│   ├── lib/
│   │   ├── searchDishes.ts    # Pure dish search matcher
│   │   └── searchDishes.test.ts
│   ├── App.tsx                # Page composition, mood state, scroll orchestration
│   ├── index.css              # Tailwind theme tokens, focus styles, utilities
│   └── main.tsx               # Application entry point
├── .editorconfig
├── .gitattributes
├── .nvmrc
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
├── README.md
├── ROADMAP.md
├── SECURITY.md
├── SUPPORT.md
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── vercel.json
```

## Testing

```bash
npm test
```

The Vitest suite currently covers 16 tests across dish search (`src/lib/searchDishes.test.ts`) and catalogue integrity (`src/data/dishes.test.ts`). GitHub Actions runs lint, tests, and the production build on every push and pull request. See [`docs/TESTING.md`](docs/TESTING.md) for the manual QA checklist and planned browser tests.

## Deployment

The project is deployed on Vercel at **https://foodooo-ten.vercel.app**.

[<img src="https://vercel.com/button" alt="Deploy with Vercel" height="32" />](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FRamya16-20%2Ffoodooo)

To deploy your own copy:

1. Import this repository into Vercel.
2. Use the detected Vite preset with build command `npm run build` and output directory `dist`.
3. `vercel.json` already applies the SPA rewrite so every route resolves to `index.html`.

## Roadmap

| Phase | Status | Focus |
| --- | --- | --- |
| **01 — Mood Discovery & Telemetry Relay** | Live in MVP | Mood Ember GLSL shader, natural prompt parser, milestone telemetry |
| **02 — Multi-Restaurant Single Cart & Split Settlements** | In development · Q3 2026 | Multi-merchant cart, Web3 and card split payments, synchronized courier dispatch |
| **03 — Vision AI Plate Recognition & Metabolic Wearable Sync** | Research · Q1 2027 | Vision AI macro classifier, Oura / Apple Health sync, predictive merchant batching |

See the live Roadmap section on the site, or read the product requirements in [`public/referance/Foodooo_Master_PRD.pdf`](public/referance/Foodooo_Master_PRD.pdf).

## Documentation

| Guide | What it covers |
| --- | --- |
| [Architecture](docs/ARCHITECTURE.md) | Component tree, state ownership, motion orchestration, Mood Ember internals, and known trade-offs |
| [Design System](docs/DESIGN_SYSTEM.md) | Color tokens, typography, layout, motion, and accessibility patterns |
| [Testing Guide](docs/TESTING.md) | Unit tests, manual QA checklist, and CI checks |
| [Deployment Guide](docs/DEPLOYMENT.md) | Vercel setup, environment variables, caching, and rollbacks |
| [Performance Notes](docs/PERFORMANCE.md) | Bundle and media profile plus optimization roadmap |
| [Assets and Credits](docs/ASSETS.md) | Media inventory, fonts, icons, and third-party licenses |
| [FAQ](docs/FAQ.md) | Common questions about the demo and project |
| [Engineering Roadmap](ROADMAP.md) | Shipped, next, and later engineering work |
| [Changelog](CHANGELOG.md) | Release history |

## Community

- [Contributing Guide](CONTRIBUTING.md) — development setup, branch and commit conventions, and pull request checklist
- [Code of Conduct](CODE_OF_CONDUCT.md) — Contributor Covenant 2.1
- [Security Policy](SECURITY.md) — how to report vulnerabilities privately
- [Support](SUPPORT.md) — where to find help and documentation
- [Issue templates](https://github.com/Ramya16-20/foodooo/issues/new/choose) — bug reports, feature requests, and contact links

## Author

Built and maintained by **Ramya** ([@Ramya16-20](https://github.com/Ramya16-20)).

## License

Released under the [MIT License](LICENSE).
