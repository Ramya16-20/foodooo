# Foodooo Architecture

This document describes how the Foodooo front-end prototype is put together: component boundaries, state ownership, motion orchestration, the 3D Mood Ember, asset handling, and known trade-offs.

## Overview

Foodooo is a single-page React application built with Vite and TypeScript. There is no router: the page is composed of anchor-linked sections (`#hero`, `#mood-rail`, `#ai-search`, `#live-tracking`, `#roadmap`) rendered inside one scroll experience.

```text
index.html
└── src/main.tsx
    └── App.tsx                     ← shared mood state + scroll orchestration
        ├── Navbar.tsx              ← floating glass pill, mood cycler
        ├── HeroSection.tsx         ← headline, video clips, parallax, Mood Ember
        │   └── MoodEmber/MoodEmberCanvas.tsx   (lazy-loaded via React.lazy + Suspense)
        │       └── MoodEmber/MoodEmberFallback.tsx
        ├── MoodRailSection.tsx     ← mood filter, dish cards, detail overlay
        ├── AISearchSection.tsx     ← prompt input and local dish matching
        ├── LiveTrackingSection.tsx ← four-stage delivery telemetry demo
        ├── RoadmapSection.tsx      ← static phased roadmap
        └── Footer.tsx
```

Supporting modules:

- `src/lib/searchDishes.ts` — pure dish-matching function consumed by `AISearchSection`, covered by `src/lib/searchDishes.test.ts`.
- `src/data/dishes.ts` — demo dish catalogue, validated by `src/data/dishes.test.ts`.
- `public/` — static icons, social preview image, robots/sitemap/manifest files, and the `referance/` media folder.

## State Ownership

| State | Owner | Consumers / purpose |
| --- | --- | --- |
| `activeMood` (`'tired' \| 'healthy' \| 'celebratory'`) | `App` | Passed to `Navbar`, `HeroSection`, and `MoodRailSection`. Defaults to `'tired'`. |
| `isPlaying`, `emberMode`, `currentClipIndex` | `HeroSection` | Video playback control, 3D ember preset, and clip selection. A `useEffect` on `activeMood` resets these to the matching clip and ember mode. |
| `selectedDish` | `MoodRailSection` | Opens the dish detail overlay and is cleared when the mood filter changes. |
| `query`, `hasSearched` | `AISearchSection` | Search input value and results-panel visibility. Results are derived synchronously on each render. |
| `activeStep`, `isAutoPlay`, `isMuted` | `LiveTrackingSection` | Current telemetry stage, autoplay timer, and preview video mute state. Selecting a stage manually pauses autoplay. |
| Roadmap phases | `RoadmapSection` | Static local array rendered into the timeline cards. |

There is no global store or data-fetching layer. The application is fully client-side and works without network access for its data, aside from loading web fonts.

## Scroll and Motion Orchestration

- **Lenis** provides smooth wheel scrolling (`lerp: 0.1`). Its `scroll` event calls `ScrollTrigger.update`, and its RAF loop is driven by `gsap.ticker`.
- **GSAP ScrollTrigger** reveals every element with the `.reveal` class: `y: 32`, `opacity: 0`, `duration: 0.9`, `power3.out`, `start: 'top 85%'`, `once: true`.
- **Reduced motion**: if `prefers-reduced-motion: reduce` matches, `App` exits the effect early, so neither Lenis nor GSAP reveal transforms are registered. Content remains visible in its final state.
- **HeroSection parallax** uses Framer Motion `useScroll` / `useTransform` to move and scale the video layer and lift/fade the copy as the hero scrolls out.
- **Framer Motion** also drives section-level UI transitions (entrance/crossfade animations, filters, and overlays).
- Lenis, the GSAP ticker callback, and the GSAP context are all torn down in the effect cleanup.

## 3D Mood Ember

`MoodEmberCanvas` is lazy-loaded by `HeroSection` with `React.lazy` and `Suspense`, keeping Three.js out of the initial JavaScript chunk. While the chunk loads, a pulsing gradient placeholder reserves the stage area. The component renders a single Three.js mesh inside a transparent canvas:

| Setting | Value |
| --- | --- |
| Geometry | `THREE.IcosahedronGeometry(1.25, 48)` |
| Material | `THREE.MeshPhysicalMaterial` (clearcoat, transmission, emissive) |
| Renderer | `WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' })` |
| Tone mapping | `ACESFilmicToneMapping`, exposure `1.2` |
| Pixel ratio | Capped at `2` |
| Lighting | Ambient, turmeric key directional light, ember fill point light, warm core point light |

Mood controls the palette (for example `#D95338` / `#E3A63E` for tired, `#2E8B57` / `#4E9F6E` for healthy, `#E8432E` / `#F5C045` for celebratory).

A `THREE.Timer` provides elapsed time each animation frame (replacing the deprecated `THREE.Clock`), with `dispose()` called on cleanup. Vertex positions are displaced along their normals with a sine/cosine product driven by that time and the active ember mode:

| Mode | Amplitude | Frequency |
| --- | --- | --- |
| `liquid` | `0.18` | `2.5` |
| `orb` | `0.04` | `1.5` |
| `stellar` | `0.26` | `4.5` |

Normals are recomputed after displacement, the mesh rotates slowly, and the renderer draws the scene. Geometry, material, renderer, animation frame, and resize listener are disposed on unmount.

**Fallback and loading paths:**

1. While the lazy chunk loads, `Suspense` renders an `aria-hidden` pulsing gradient placeholder sized to the stage.
2. If `prefers-reduced-motion: reduce` matches, the 3D canvas is replaced by `MoodEmberFallback`.
3. If `WebGLRenderer` creation throws, the component switches to the same fallback.
4. `MoodEmberFallback` renders a layered, mood-colored CSS/SVG gradient blob using an SVG goo filter.

> **Note:** The renderer uses procedural vertex displacement on a `MeshPhysicalMaterial`, not a custom GLSL shader program. Footer and roadmap copy were aligned with that implementation in v0.1.0.

## AI Search (Demo Implementation)

`AISearchSection` delegates matching to the pure `searchDishes(dishes, query)` helper in `src/lib/searchDishes.ts`:

- The query is trimmed and lowercased; empty or whitespace-only queries return `[]`.
- A dish matches when any of its keywords is contained in the normalized prompt, or when the full normalized prompt appears in the dish name, description, or mood profile.
- Preset prompt chips set the query and reveal results immediately.
- Each result card shows the dish metadata and an illustrative confidence value (hard-coded in the UI).
- The “AI” behavior is deterministic keyword matching. There is no model call or backend. Replacing this with a real NLP/LLM endpoint is a natural production upgrade.
- `src/lib/searchDishes.test.ts` covers empty prompts, all four preset prompts, case-insensitivity, punctuation/whitespace trimming, each match rule, no-match behavior, and input immutability.

## Data and Assets

- `src/data/dishes.ts` defines the `Dish` interface and six demo dishes (two per mood).
- Large media lives in `public/referance/`: four MP4 background clips, six generated dish/hero PNGs, and `Foodooo_Master_PRD.pdf`.
- Components reference these files with absolute web paths such as `/referance/clip1.mp4.mp4`; Vite copies `public/` into the build output unchanged.
- The folder name `referance` keeps existing asset paths valid. Renaming it requires updating every reference in the components and README.
- A duplicate top-level `referance/` folder was removed because it was byte-identical to `public/referance/` and unused by the app.

## Styling and Design Tokens

Tailwind CSS 4 is imported through `@import "tailwindcss"` in `src/index.css`, with theme variables also declared in `tailwind.config.js`:

| Token | Value |
| --- | --- |
| Stage | `#0B0908` |
| Primary text | `#F3ECE2` |
| Quiet text | `rgba(243, 236, 226, 0.55)` |
| Ember | `#E8432E` |
| Turmeric | `#E3A63E` |
| Healthy green | `#4E9F6E` / `#2E8B57` |
| Display font | Fraunces (Google Fonts) |
| Body font | General Sans (Fontshare) |

Global `*:focus-visible` outlines use `2px solid #E3A63E` with a `2px` offset.

## Accessibility Safeguards

- A skip link at the top of `App` jumps keyboard users to `#main-content`.
- Reduced-motion detection disables smooth scrolling/scroll reveals and swaps the WebGL ember for a static fallback.
- Visible keyboard focus rings are enforced globally.
- Sections use semantic `<section>`, `<header>`, `<nav>`, `<main>`, and `<footer>` landmarks with headings; the primary nav and icon-only buttons have accessible labels.
- Interactive controls use explicit `type="button"` and expose state with `aria-pressed` where relevant (mood selectors, ember geometry, clip switcher, autoplay toggle, telemetry stages).
- Dish cards and telemetry stage cards are keyboard-operable with Enter and Space.
- The dish detail overlay has `role="dialog"`, `aria-modal`, `aria-labelledby`, focus on its close button, Escape-to-close, and backdrop-click dismissal.
- The AI search input has an accessible name, the clear button is labeled, and the result count is exposed as a polite live status region.
- Decorative background video, canvas placeholders, and icons are hidden from assistive technology where appropriate.
- Not yet covered: automated accessibility audits (for example axe in CI), a full focus trap with focus restoration in the dish dialog, and formal WCAG AA contrast verification.

## Build and Deployment

- `npm run build` runs `tsc -b && vite build` and writes static files to `dist/`.
- `vercel.json` sets the framework to Vite, build command to `npm run build`, output directory to `dist`, and rewrites all routes to `/index.html`.
- Production URL: https://foodooo-ten.vercel.app

## Engineering Notes and Next Steps

- **Bundle size:** the Mood Ember is lazy-loaded, which brings the initial JS chunk down to roughly 507 kB (about 167 kB gzip) plus a deferred Three.js chunk of about 528 kB (about 133 kB gzip). Vite still warns because both chunks exceed 500 kB; further vendor splitting would reduce that.
- **Media weight:** demo clips and PNGs total roughly 55 MB in `public/referance/`. Compressing imagery to WebP/AVIF and re-encoding/shortening clips would materially improve load times.
- **Testing and CI:** Vitest covers dish search and catalogue invariants (16 tests), and GitHub Actions runs lint, tests, and the production build on pushes and pull requests. Component interaction tests, accessibility automation (axe), and Playwright smoke tests are still open follow-ups.
- **Real integrations:** order tracking, payments, and multi-merchant carts described in the roadmap are concept copy; the current repo is the marketing/UX prototype only.
