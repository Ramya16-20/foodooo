# Deployment Guide

Foodooo is a static Vite single-page application deployed on Vercel.

## Production

- **URL:** https://foodooo-ten.vercel.app
- **Host:** Vercel
- **Branch:** `main`
- **Framework preset:** Vite
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** 20.19+ (22 is used in CI and recommended locally)

## Vercel Configuration

`vercel.json` in the repository root defines:

```json
{
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

The rewrite keeps the single-page app resolving to `index.html` for any path. The build first type-checks with `tsc -b` and then bundles with Vite.

## Deploy Your Own Copy

1. Push the repository to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the detected Vite settings or confirm the build command and output directory above.
4. Deploy. Pull requests and pushes to `main` will create preview/production deployments automatically when the repository is connected.

Alternatively, click the **Deploy with Vercel** button in the README to clone and deploy in one step.

## Environment Variables

The app currently needs **no environment variables, secrets, or backend services**. Fonts load from Google Fonts and Fontshare, and all demo media is served locally from `public/referance/`.

If you later add an AI search endpoint or order API, add secrets in the Vercel project settings rather than committing `.env` files. Only variables prefixed with `VITE_` are exposed to client code.

## Caching Notes

- Vite emits content-hashed files under `dist/assets/`, which are safe to cache long-term.
- Large demo clips and images in `public/referance/` are copied to the output root. Consider optimizing them before adding more media (see `docs/PERFORMANCE.md`).
- Web fonts are third-party requests; keep `<link rel="preconnect">` hints in `index.html` if you change providers.

## Rollbacks

Vercel keeps previous deployments. To roll back, promote an earlier production deployment from the Vercel dashboard, or revert the offending commit on `main` and push the revert.

## Release Checklist

1. Ensure CI is green (`npm run lint`, `npm test`, `npm run build`).
2. Update `CHANGELOG.md` and version in `package.json`.
3. Tag the release on GitHub (`vX.Y.Z`).
4. Verify the production URL loads and key interactions work (mood switching, search, telemetry, links).
