# Design System

Foodooo uses a dark editorial "stage" aesthetic with warm ember and turmeric accents. This guide documents the tokens and patterns already used in the app so future work stays consistent.

## Color Tokens

Tokens are defined in `tailwind.config.js` and mirrored as CSS custom properties in `src/index.css`.

| Token | Hex | Usage |
| --- | --- | --- |
| Stage | `#0B0908` | Page background, card surfaces, text on bright accents |
| Primary text | `#F3ECE2` | Headlines, body copy, icons |
| Quiet text | `rgba(243, 236, 226, 0.55)` | Secondary copy via opacity utilities (`text-[#F3ECE2]/55`) |
| Turmeric | `#E3A63E` | Primary accent, focus ring, active mood, links, eyebrow labels |
| Ember | `#E8432E` | Celebratory mood, alert highlights, hover states |
| Healthy green | `#4E9F6E` | Healthy mood accent |
| Deep green | `#2E8B57` | Healthy Mood Ember base color |
| Warm gold | `#F5C045` | Celebratory Mood Ember emissive |

Mood mapping:

| Mood | Accent | Mood Ember mode | Demo clips |
| --- | --- | --- | --- |
| Tired | Turmeric `#E3A63E` | `liquid` | Clip 01, Clip 04 |
| Healthy | Green `#4E9F6E` | `orb` | Clip 02 |
| Celebratory | Ember `#E8432E` | `stellar` | Clip 03 |

## Typography

- **Display / headlines:** `Fraunces` (variable serif, loaded from Google Fonts). Italic words are used for emphasis inside headings, styled through `.font-display em` in turmeric.
- **Body / UI:** `General Sans` (loaded from Fontshare), applied by default on `body`.
- **Technical labels / metadata:** system monospace utilities (`font-mono`) with wide tracking and uppercase.
- Headlines use tight leading (`leading-[0.92]`–`leading-[1.05]`) and responsive sizes from `text-4xl` to `text-8xl`.

## Layout

- Max content width is `max-w-7xl` with responsive horizontal padding (`px-6 md:px-16 lg:px-24`).
- Sections are vertically spacious (`py-28`) and separated by `border-t border-[#F3ECE2]/10`.
- The hero uses a 12-column grid (`lg:grid-cols-12`) with 7 columns for copy and 5 for the Mood Ember stage.
- Card grids are asymmetric on desktop: the first dish spans the full width and splits into image/content columns.

## Surface and Border Patterns

- Cards and panels: `bg-[#0B0908]` with `border border-[#F3ECE2]/10` to `/15`.
- Glass elements (navbar, floating pills, overlays): dark translucent background plus `backdrop-blur-md` and subtle borders.
- Active controls use a solid accent fill with dark stage text and a soft colored glow shadow.
- Corners: mostly sharp or lightly rounded for editorial panels, `rounded-full` for pill controls and tags.

## Motion

- Smooth scrolling: Lenis (`lerp: 0.1`) driven by `gsap.ticker`.
- Scroll reveals: elements with class `reveal` animate `y: 32 → 0` and `opacity: 0 → 1` over `0.9s` with `power3.out`.
- Hero parallax: Framer Motion `useScroll` and `useTransform` move the video and copy on scroll.
- Uppercase micro-labels and controls should feel calm; reserve glow/pulse effects for active ember states.
- Always honor `prefers-reduced-motion`: GSAP/Lenis are skipped, and the Mood Ember swaps to its static SVG fallback.

## Focus and Accessibility

- Global focus style: `outline: 2px solid #E3A63E; outline-offset: 2px` via `*:focus-visible`.
- Mood selection buttons should expose pressed state (`aria-pressed`) and be keyboard operable.
- Icon-only buttons need accessible labels; decorative icons should be hidden from assistive technology.
- Text contrast on the dark stage is strong for primary copy; avoid lowering opacity below 40% for meaningful labels.

## Component Conventions

- Functional components are exported as named exports with explicit `React.FC` typing where props exist.
- Tailwind utility classes are written inline; shared tokens live in `index.css` / Tailwind theme.
- Component-local state stays local; only `activeMood` is lifted to `App`.
- Icons come from `lucide-react` and are sized around 12–22px depending on context.
- New interactive controls should be `<button type="button">` unless they submit a form or are links.
