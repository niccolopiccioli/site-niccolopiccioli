# AGENTS.md — site-niccolopiccioli

## Commands

All commands run from `frontend/`:

```bash
cd frontend
npm run dev      # start dev server (port 5173)
npm run build    # production build
npm run preview  # preview production build locally
```

Firebase deploy runs from repo root:

```bash
firebase deploy
```

There are **no tests, linter, or formatter configured**. Do not run `npm test`, `npm run lint`, etc.

## Architecture

- **Single-page React 18 + TypeScript + Vite app.** No router — all "routes" are anchor-scrolled sections in a single page.
- **Build output is `frontend/build/`** (not the Vite default `dist/`). Customized in `vite.config.ts` because Firebase Hosting (`firebase.json`) expects `frontend/build/`.
- **Components in `src/components/`** — one file per section (Navbar, Hero, TechTicker = stack chips band, Services = Small/Medium/Large plans + custom work, DeviceShowcase = scroll-driven desk scene, Projects, Process, About, Skills, Experience, Faq, Contact, Footer, ToTop). Page order and menu live in `SECTIONS` (`src/hooks/useActiveSection.ts`): order is client-first (services → device showcase → work → process → about → FAQ → contact); Skills and Experience have no menu entry and highlight "Chi sono" via `group`. `effects/AmbientEffects.tsx` only holds `ScrollProgress`. Styling is a single `index.css` of vanilla CSS with custom properties.
- **Pixel art in `src/pixel/`**: `grid.ts` (ASCII grid helpers, deterministic PRNG), `sprites.ts` (palette + original sprites: desk, rocket, sparkle, footer landscape), `PixelArt.tsx` (renders a grid as a crispEdges SVG with merged row runs). Illustrations are original; do not copy third-party artwork.
- **Animations via framer-motion** (dependency). Shared `EASE`, `sectionVariants`, `fadeOnly`, `fadeRise`, `staggerParent` and `viewportOnce` live in `src/motion/shared.ts`. Entrances are short fade + small rise; no blur/3D. Headings use `motion/SplitText.tsx` (words rise from a mask, driven by the parent's hidden/show variants); hero CTAs use `motion/Magnetic.tsx`; cards with `.has-spot` + a `.spot` child get a pointer spotlight via `trackSpot`. The stack band is a CSS marquee (static wrap under reduced motion).
- **Device showcase** (`DeviceShowcase.tsx`, assets in `public/showcase/`): sticky frame, every transform is a pure function of `useScroll` progress (so it reverses). `desk.webp` is a 2688×1512 lossless pixel-art desk with transparent background, always shown with `image-rendering: pixelated`; coordinates in the code are half of that (1344×756). Laptop and monitor screenshots are plain positioned images inside `.desk` (no transform of their own: as separate layers Chrome rasterises them small at DPR 1 and the zoom looks blurry); resting phone/tablet screenshots are pre-warped files (`desk-*-screen.webp`), because Playwright's Linux WebKit draws perspective layers wrong (it ignores the projective part; real Safari not checked); `motion/quad.ts` maps only the rising phone and tablet onto their quads. Phone, tablet and their shadows are NOT in `desk.webp`: at rest they are the `desk-phone*`/`desk-tablet*` layers, once raised they are drawn in CSS (stepped corners from `pixel/stepped.ts`). `getLayout` has two framings: text beside the device (wide) and text below it (portrait phones). In portrait, title and desk are one block centred on screen (`headTop`). The scene and its zoom are the same with reduced motion too (owner's explicit choice, exception to the motion rules); there Lenis is off, so a non-bouncing spring smooths wheel steps. Never replace the desk with separate device blocks or fades. No ancestor of `.showcase-frame` may have transform/filter.
- **Smooth scroll via Lenis** (`lenis` dependency, `initSmoothScroll()` in `src/utils/scroll.ts`). All programmatic scrolls go through `scrollToSection` (Lenis when active, custom ease fallback otherwise). Never call `window.scrollTo` directly.
- **Vercel `frontend/vercel.json`** is also configured to deploy from `build/`. Both Firebase and Vercel target the same build output.

## Environment

EmailJS requires a `.env` file in `frontend/` with `VITE_`-prefixed vars:

```
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...
```

The app uses `import.meta.env.VITE_*` (Vite convention).

## Conventions

- **i18n**: Italian (`it`) and English (`en`) via React context (`LanguageContext`), no library. Translation strings live in the `TRANSLATIONS` object in `src/translations.ts`. Language choice persisted in `localStorage`, `<html lang>` kept in sync.
- **Projects data**: `src/data/projects.ts` is the single source of truth for the 12 live Vercel projects (title/desc per language, tags, demo/github URLs, category, featured flag). Never hardcode parallel link arrays — add fields to `ProjectRecord` instead. Card previews are 960×600 WebP screenshots of each live site in `frontend/public/previews/<slug>.webp` (path derived from the slug in `getProjects`); add one when adding a project.
- **Visual style** (inspired by vascend.it Satellis): single light theme (cream + blue), no dark mode. Tokens in `:root` of `index.css`: cream background `--bg #f8f3e9`, navy `--ink #0e1b3d`, cobalt accent `--accent #2f5bea` (white text on it), `--cream #f3e4c2` and `--accent-ink #9db8ff` as highlights on navy surfaces. Stepped "pixel" corners via one shared `clip-path` polygon driven by `--s` (`.px`, `.px-frame` + variants `.v-light/.v-sand/.v-blue/.v-ink`, `.px-badge`, `.chip`, `.btn-pixel`, `.px-input`). Clipped elements cannot show outlines: give them a `:focus-visible` background change instead. Hard shadows go on a wrapper via `filter: drop-shadow`, never on the clipped element.
- **No CSS framework** — all styles are hand-written vanilla CSS with custom properties.
- **Motion rules**: Apple-like ease `[0.22, 1, 0.36, 1]`, durations < 0.8s, transform/opacity only, `useReducedMotion` respected. Never put CSS `transition`/`transform` on elements framer-motion animates. `overflow-x: clip` on `html`+`body` is load-bearing (off-screen entrances must not create horizontal scroll).
- **Sticky column** in Experience (`.exp-aside`, desktop only): its ancestors must have NO transform/filter/perspective — animate it with `fadeOnly` only.
- **Google Fonts**: Geist (text and headings) + Geist Mono (labels, badges, numbers) loaded from CDN in `frontend/index.html` (the real entry point, not `frontend/public/index.html` which appears to be an unused stale file).
