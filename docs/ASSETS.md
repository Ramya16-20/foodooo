# Assets and Credits

This page inventories the media and third-party resources used by the Foodooo prototype.

## Application Media (`public/referance/`)

The folder name `referance` is kept for compatibility with all existing component paths (`/referance/...`).

| File group | Purpose | Notes |
| --- | --- | --- |
| `clip1.mp4.mp4` – `clip4.mp4.mp4` | Hero ambient backgrounds and live telemetry previews | Short looped clips, muted autoplay |
| `Gemini_Generated_Image_*.png` | Dish imagery, hero background, video posters | AI-generated concept art for demonstration |
| `Foodooo_Master_PRD.pdf` | Product requirements document | Concept specification for the Foodooo vision |

These are demonstration/portfolio assets. Replace them with licensed production photography and video before any commercial launch.

## Fonts

- **Fraunces** — variable serif display typeface, loaded from Google Fonts under the SIL Open Font License.
- **General Sans** — loaded from Fontshare (Indian Type Foundry) under the Fontshare license.

## Icons

- **Lucide** (`lucide-react`) — open-source icon set under the ISC License.

## Open-Source Libraries

This project is built with open-source software including React, TypeScript, Vite, Tailwind CSS, Three.js, GSAP, Framer Motion, Lenis, Vitest, and Oxlint. Each library remains under its own license; see `package.json` and `package-lock.json` for versions.

## Brand and Copy

Foodooo, its copy, visual direction, and demo menu data are part of this repository's concept project. The source code is released under the [MIT License](../LICENSE).

## Adding New Assets

- Prefer WebP/AVIF for images and H.264/AV1 for video.
- Keep file names lowercase, descriptive, and free of spaces.
- Record new assets in this file, including source and license.
- Avoid committing very large binaries; compress before adding to `public/`.
