# Frequently Asked Questions

### Is Foodooo a real food delivery service?

No. This repository is an interactive front-end concept and portfolio project. Search, menu data, and delivery telemetry are powered by local demo data; there is no ordering, payment, or rider integration.

### Where is the live demo?

https://foodooo-ten.vercel.app

### What does "mood-aware" mean here?

Users choose Tired, Healthy, or Celebratory. The choice updates the mood rail dishes, the hero video clip, and the 3D Mood Ember's palette/animation. The product concept behind it is described in `public/referance/Foodooo_Master_PRD.pdf`.

### Is the AI search actually calling a model?

Not yet. `src/lib/searchDishes.ts` performs transparent keyword and phrase matching against the demo dish catalogue. It is structured as a pure function so it can be replaced with a real API-backed parser later.

### Why does the assets folder say `referance`?

It is a legacy folder name that all media paths reference (`/referance/...`). Renaming it requires updating every reference in the source and docs; it has been left as-is to avoid breaking paths.

### How big is the JavaScript bundle?

The Three.js Mood Ember is lazy-loaded: the initial JS chunk is about 507 kB (~167 kB gzip) and the deferred 3D chunk is about 528 kB (~133 kB gzip). GSAP/ScrollTrigger, Framer Motion, Lenis, and React remain in the initial bundle. See `docs/PERFORMANCE.md` and `ROADMAP.md` for further code-splitting work.

### How do I run the project locally?

```bash
git clone https://github.com/Ramya16-20/foodooo.git
cd foodooo
npm install
npm run dev
```

See the [README](../README.md) for scripts and requirements.

### How do I run the tests?

```bash
npm test
```

See [docs/TESTING.md](TESTING.md) for coverage details and manual QA checks.

### Can I use this project as a template?

Yes. The source code is available under the [MIT License](../LICENSE). Replace the demo imagery, product copy, and brand assets with content you have rights to use before publishing your own version.

### I found a bug or want to contribute. Where do I start?

Read [CONTRIBUTING.md](../CONTRIBUTING.md), then open an issue using the templates or submit a focused pull request. Security issues should follow [SECURITY.md](../SECURITY.md).
