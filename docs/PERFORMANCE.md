# Performance Notes

This document records the current performance profile and the highest-leverage improvements for future work.

## Current Profile (v0.1.0)

From a local production build (`npm run build`):

| Asset | Size | Gzip |
| --- | --- | --- |
| `dist/index.html` | ~3.9 kB | ~1.3 kB |
| `dist/assets/index-*.css` | ~41 kB | ~8 kB |
| `dist/assets/index-*.js` (initial) | ~507 kB | ~167 kB |
| `dist/assets/MoodEmberCanvas-*.js` (lazy chunk) | ~528 kB | ~133 kB |

The Three.js Mood Ember is loaded on demand through `React.lazy` + `Suspense`, which removes roughly half of the initial JavaScript compared with the original single eager bundle (~1,032 kB / ~298 kB gzip). GSAP/ScrollTrigger, Framer Motion, React, and Lenis remain in the initial chunk. Both JavaScript chunks are still slightly above Vite's 500 kB warning threshold.

Demo media in `public/referance/` adds roughly 55 MB to the repository (four MP4 clips, six generated PNGs, and a PDF), though only the files needed for the current view are fetched at runtime.

## Strengths Already in Place

- The Three.js Mood Ember is lazy-loaded with a sized `Suspense` fallback, keeping ~528 kB of 3D code out of the initial bundle.
- Video backgrounds and telemetry previews are muted, looped, and use poster images.
- Dish rail and AI search result images use `loading="lazy"` and `decoding="async"`.
- The Three.js renderer caps device pixel ratio at 2 and disposes geometry, material, renderer, and animation frames on unmount.
- `prefers-reduced-motion` skips smooth scrolling and reveals, and swaps the WebGL scene for a lightweight SVG fallback.
- Fonts use `display=swap` to avoid blocking text rendering.
- Production assets are content-hashed for immutable caching by Vercel's edge network.

## Recommended Improvements

### 1. Split Remaining Vendor Code

- The 3D scene is already lazy-loaded. Next, split GSAP + ScrollTrigger, Framer Motion, and Lenis into separate vendor chunks or defer non-critical animation setup.
- Evaluate loading scroll-reveal code after first paint while preserving the no-JS/content-visible fallback.
- Re-measure with `npm run build` and a Lighthouse run on mobile throttling.

### 2. Optimize Imagery

- Convert the six generated PNGs (about 7–8 MB each) to WebP or AVIF at display resolution; this alone can cut image bytes dramatically.
- Add `srcset`/`sizes` for dish cards and the hero thumbnail strip.
- Add `loading="lazy"` and `decoding="async"` to below-the-fold dish images.
- Move above-the-fold media to responsive preload hints if needed.

### 3. Optimize Video Clips

- Re-encode the four demo clips to shorter loops at appropriate resolution and bitrate (H.264 baseline or AV1/HEVC with fallbacks).
- Consider serving only the active clip and preloading the next one instead of mounting all sources in the hero.
- Keep poster images small (WebP) and dimension-matched to the video frame.

### 4. Fonts

- Subset Fraunces to the weights and styles actually used, and self-host via `woff2` with `font-display: swap` if third-party requests become a bottleneck.
- Keep `<link rel="preconnect">` for both font CSS and font file origins.

### 5. Measurement

- Add Lighthouse CI or WebPageTest runs to pull requests once bundle splitting is in place.
- Track LCP, CLS, and INP on mid-range mobile hardware.
- Add bundle-size reporting (for example `rollup-plugin-visualizer` or `vite-bundle-visualizer`) to keep regressions visible.

## Measuring Locally

```bash
npm run build
npm run preview
```

Then run Lighthouse from Chrome DevTools against the preview URL. Record the build output sizes in this document when making performance-related changes.
