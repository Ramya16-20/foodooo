# Contributing to Foodooo

Thanks for your interest in improving Foodooo! This guide covers the workflow we use for issues, pull requests, local development, and reviews.

## Code of Conduct

By participating in this project, you agree to follow our [Code of Conduct](CODE_OF_CONDUCT.md). Please report unacceptable behavior as described there.

## Ways to Contribute

- **Report bugs** with the [bug report template](https://github.com/Ramya16-20/foodooo/issues/new/choose).
- **Suggest features** using the feature request template.
- **Improve documentation** — typo fixes, clearer setup steps, and diagram improvements are welcome.
- **Submit code** for accessibility, performance, testing, responsive layout, or visual polish.
- **Share feedback** about the live demo at https://foodooo-ten.vercel.app.

For security issues, **do not open a public issue**. Follow [SECURITY.md](SECURITY.md) instead.

## Development Setup

### Requirements

- Node.js `20.19+` or `22.12+` (`.nvmrc` pins Node 22)
- npm `10+`
- A modern browser for manual verification

### Steps

```bash
git clone https://github.com/Ramya16-20/foodooo.git
cd foodooo
npm install
npm run dev
```

The dev server runs at http://localhost:5173.

## Before You Open a Pull Request

Run the same checks as CI:

```bash
npm run lint
npm test
npm run build
```

For UI changes, also verify manually:

- Desktop and mobile widths (for example 1440px and 390px)
- Mood switching across Tired, Healthy, and Celebratory
- Keyboard navigation and visible focus rings
- `prefers-reduced-motion` behavior (smooth scrolling and 3D ember fallback)
- No new console errors or warnings

## Branch and Commit Conventions

- Create a topic branch from `main`, for example `fix/search-empty-state` or `docs/deployment-notes`.
- Keep pull requests focused. One logical change per pull request is ideal.
- Prefer [Conventional Commits](https://www.conventionalcommits.org/) style messages:
  - `feat: add ...`
  - `fix: correct ...`
  - `docs: explain ...`
  - `test: cover ...`
  - `refactor: extract ...`
  - `chore: update ...`
  - `ci: add ...`
- Keep commits small and self-contained; each commit should build and pass tests.
- Do not commit generated folders such as `node_modules/` or `dist/`.

## Pull Request Checklist

- [ ] The change is scoped to one concern and linked to an issue when applicable
- [ ] `npm run lint`, `npm test`, and `npm run build` pass locally
- [ ] New behavior is covered by tests where practical (see `src/lib/searchDishes.test.ts` and `src/data/dishes.test.ts`)
- [ ] README or docs are updated when behavior, setup, or configuration changes
- [ ] Screenshots or recordings are attached for visual changes
- [ ] Accessibility and reduced-motion behavior are considered

## Review Process

Maintainers aim to review pull requests in good faith and provide constructive feedback. A pull request may be asked to split if it mixes unrelated changes. Once CI is green, feedback is addressed, and the change fits the project direction, it will be merged into `main`.

## Project Structure Notes

- Search matching logic lives in `src/lib/searchDishes.ts`; keep it pure and add tests for rule changes.
- Demo dish data lives in `src/data/dishes.ts`; catalogue tests enforce key invariants.
- Sections are composed in `src/App.tsx`; shared mood state is lifted there.
- Architecture details are in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
