# Testing Guide

Foodooo uses [Vitest](https://vitest.dev/) for fast unit tests and relies on linting, TypeScript, and a production build as additional quality gates.

## Running Tests

```bash
npm test          # run the test suite once
npm run test:watch  # re-run on file changes
```

Current suite:

| Test file | Focus |
| --- | --- |
| `src/lib/searchDishes.test.ts` | Empty prompts, preset prompts, case-insensitivity, whitespace, keyword/name/description/mood matching, no-match, immutability |
| `src/data/dishes.test.ts` | Six dishes, unique ids, mood coverage, required metadata, macro/keyword data quality |

## What Is Tested

- **Pure logic first.** `searchDishes` is a pure function, so it is cheap to test and free of DOM setup.
- **Data invariants.** Catalogue tests fail early if a new dish is missing required metadata or breaks mood coverage.
- **No browser automation yet.** Component behavior, animation, and WebGL output are verified manually for now; see `ROADMAP.md` for planned Testing Library, axe, and end-to-end tests.

## Adding Tests

1. Put pure helpers in `src/lib/` with a sibling `*.test.ts` file.
2. Import `describe`, `it`, and `expect` from `vitest` explicitly.
3. Keep tests deterministic: avoid timers, network requests, and real WebGL contexts.
4. Run `npm test`, `npm run lint`, and `npm run build` before opening a pull request.

## Manual QA Checklist

For UI-affecting changes, verify in a browser:

- [ ] Hero loads, video backgrounds play (or fall back gracefully), and no console errors appear
- [ ] Mood switching works from the navbar, hero pills, and mood rail
- [ ] Dish cards open and close the telemetry overlay
- [ ] Search presets and custom queries return expected dishes, including the empty state
- [ ] Live telemetry autoplay works; manual stage selection pauses autoplay
- [ ] Layout is usable at 390px wide and 1440px wide
- [ ] Tab navigation shows focus rings on every control
- [ ] With reduced motion enabled in the OS/browser, smooth scroll and animated reveals are disabled and the SVG ember fallback renders

## Continuous Integration

The GitHub Actions workflow in `.github/workflows/ci.yml` runs on pushes and pull requests targeting `main`:

1. `npm ci`
2. `npm run lint`
3. `npm test`
4. `npm run build`
