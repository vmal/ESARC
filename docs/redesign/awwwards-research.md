# Awwwards-grade motion: research for ESARC

Date: 2026-11-02. Ideas only; no assets or copy taken. "Observed" = seen in fetched HTML/JS via `curl` (string match in markup or bundle). "Inferred" = reasoned from behaviour, class names or common practice, not confirmed in code. String counts show presence only, not how a library is used. CSS files were not fetched, so `prefers-reduced-motion` absence below only covers HTML/JS.

## Sources

- Awwwards Developer Award list (fetched 2026-11-02): https://www.awwwards.com/websites/developer/ . Recent Developer + Site of the Day entries include Grids and FORMAT (Obys), MECHA (widelab), Cartier "Le Choeur des Pierres" (makemepulse), A24, Spyker Cars. The page states no tech stack. Treat their techniques as inferred.
- Awwwards "Made with GSAP" and GSAP inspiration collections: https://www.awwwards.com/inspiration/gsap-greensock-animation-platform
- Sites fetched and inspected: linear.app, vercel.com, stripe.com, resend.com, raycast.com, metalab.com, activetheory.net, locomotive.ca, lusion.co, raredays.com, plus locomotive.ca/assets/scripts/app.js and lusion.co/_astro/hoisted.*.js.
- Not verified: Awwwards judging weights (a third-party summary says Design 40 / Usability 30 / Creativity 15 / Content 15; unconfirmed).
- basementstudio.com returned only a 1.4 KB shell (client-rendered; not analysable via curl).

## Site, techniques, libraries

| Site | Techniques | Libraries |
|---|---|---|
| locomotive.ca | Preloader (`c-preloader_logo/head/inner`), smooth scroll, scroll-linked sections, page transitions, 3D | Lenis (observed, 35 hits in app.js), GSAP + ScrollTrigger (observed), Barba (observed, 20), Three.js (observed), Locomotive-scroll lineage (observed), SplitText-style (observed, 6). `data-scroll` attrs observed. |
| lusion.co | Percent-counter preloader (`preloader-percent-digit-num`), full WebGL scenes, text splitting | Astro (observed), Three.js (observed, 213 hits in bundle), split-text code (observed). No GSAP/Lenis string in bundle (observed absent). |
| activetheory.net | Custom engine, canvas-heavy; HTML is a 6 KB shell | Proprietary (inferred; shell has no library strings). |
| metalab.com | Preloader with grid numbers, `ContentMask` reveal, custom cursor (circle filled/outline, text label, video-state icon) | Next.js pages router (observed); CSS modules; animation lib not identifiable from HTML (inferred: custom JS). |
| raredays.com | Timeline intro and scroll-triggered sections, marquee | GSAP + ScrollTrigger (observed: `gsap.timeline`, `scrollTrigger`) |
| linear.app | Marquee, clip-path masked reveals, dark gradient sections | Next.js (observed); animation lib not identifiable (inferred: CSS + custom/Framer-style). |
| vercel.com | Heavy cursor/hover CSS, oklch tokens, blend modes, clip-path | Next.js (observed); CSS-led (inferred). |
| stripe.com | Animated gradient/canvas, clip-path (61 hits), Rive strings, Barba-like strings | WebGL/canvas (observed 1 canvas); Rive/Barba strings may be incidental (inferred). |
| resend.com | Cursor styling, clip-path, subtle dark UI | Next.js (observed); CSS + small JS (inferred). |
| raycast.com | Many `ogl`/`load` string matches are substrings of other words (false positives likely); clip-path | Next.js (observed). |
| Obys / makemepulse / widelab (Awwwards entries) | Not fetched. Commonly GSAP + Lenis, Three.js for makemepulse | Inferred only. |

Note: `reduced-motion` string count was 0 in the HTML of every site fetched and in the Locomotive and Lusion JS bundles (observed). Either it is in external CSS, or it is not handled. Do not assume award sites respect it.

## Findings by area

1. **Page load.** Observed pattern: branded preloader, either a logo mark or a numeric percent counter (Lusion, Metalab, Locomotive). It earns its place only when the site really has heavy assets (WebGL, video). On a content site it adds 1-2 s to LCP and annoys repeat visits. Good variant: play once per session (sessionStorage), skip on reduced motion, never block first paint of text. For a studio with no heavy assets, a 600-900 ms "frame draws in" intro that is not a gate beats a loader.
2. **Scroll choreography.** Lenis plus GSAP ScrollTrigger is the dominant stack for the agency tier (Locomotive observed). Linear and Vercel get a premium feel without it: native scroll, plus reveal on enter, plus clip-path masks. Text reveals are split lines/words with `overflow:hidden` masks sliding up. Marquees are CSS keyframes (cheap). Velocity-skew effects are rarer in serious brands.
3. **Page transitions.** Locomotive uses Barba (observed). In Next.js App Router the realistic options are a shared layout wrapper with framer-motion `AnimatePresence` (fragile with App Router), the native View Transitions API (`document.startViewTransition`, Chrome/Safari support, progressive enhancement), or a simple enter-only fade/wipe on `template.tsx`. Inferred recommendation: `template.tsx` enter animation only.
4. **Cursor and hover.** Metalab shows a custom cursor with text labels and a video state (observed in class names). Magnetic buttons, hover image previews, card tilt and spotlight are common. Spotlight (radial gradient following the pointer, as in Linear/Vercel cards) is the most brand-safe. ESARC already has `SpotlightCard.tsx`.
5. **3D/WebGL.** Lusion/Active Theory/Locomotive use Three.js or custom engines. Cost: Lusion's bundle is about 1.25 MB, Locomotive's about 2.5 MB (observed sizes, unminified state unknown). Linear, Vercel, Stripe, Resend get premium feel from CSS/SVG and gradients. For an engineering studio the SVG planet-with-ring mark can be drawn and rotated with SVG + CSS/framer-motion at near zero cost; use WebGL only if the planet becomes the hero and you accept a lazy-loaded chunk.
6. **Micro-interactions.** Observed or standard: button arrow shifts on hover, underline wipe via clip-path/scaleX, nav link hover, focus rings, input label float, toggle spring. These carry most of the "refined" feel at low cost.
7. **Typography motion.** Mask-slide line reveals, number counters, character stagger on headings, weight/tracking shifts on hover. Keep to display headings; never animate body text.
8. **Performance/a11y.** Typical award-site failures: scroll-jacking, preloader gating LCP, no reduced-motion fallback (0 matches observed), custom cursors that hide the system cursor, animations on `width/height/top`. Good practice: animate `transform`/`opacity`/`clip-path` only, `will-change` sparingly, `useReducedMotion`, content visible without JS, IntersectionObserver `once`.

## Recommended for ESARC (ranked)

Stack check: framer-motion ^11.18.2 is installed (package.json). Existing components: `FadeIn.tsx`, `SpotlightCard.tsx`, `GridPattern.tsx`, `PageIntro.tsx`, `SectionIntro.tsx`, `Logo.tsx`, `RootLayout.tsx`, `StatList.tsx`.

| # | Pattern | What | Where | Library | Effort | Risk and guardrail |
|---|---|---|---|---|---|---|
| 1 | Masked line reveal for headings | Heading lines slide up from an `overflow:hidden` mask with a short stagger | `PageIntro.tsx`, `SectionIntro.tsx`, home hero | framer-motion (`whileInView`, `once`) | S | Split by lines server-side (spans) so text stays in DOM for SEO/screen readers; `useReducedMotion` returns plain text; keep under 700 ms. |
| 2 | "Drawing set" load frame | On first load, sheet border and title block draw in via SVG `pathLength`, "Sheet 01" counter ticks; not a gate | `RootLayout.tsx` (once per session), home hero | framer-motion | M | Never block content or LCP: content renders immediately, frame animates over it. sessionStorage flag; skip on reduced motion. |
| 3 | Animated planet-with-ring mark | SVG planet with slow ring rotation, subtle parallax with scroll | `Logo.tsx` variant, hero, footer | framer-motion `useScroll`/`useTransform` | M | Transform-only; pause when off screen; static under reduced motion. Cheaper and sharper than WebGL. |
| 4 | Scroll-linked sheet progress | Thin rail with "Sheet 0N" label updating as sections enter | `RootLayout.tsx` or home section wrapper | framer-motion `useScroll`, IntersectionObserver | M | Native scroll only; aria-hidden decorative; no layout thrash (use `scaleY` transform). |
| 5 | Spotlight plus tilt-lite cards | Pointer-follow radial highlight; max 3-4 degree tilt on capability cards | extend `SpotlightCard.tsx`, `GridList.tsx` | framer-motion `useMotionValue`/`useSpring` | S | Disable on touch and reduced motion; no pointer-only information; CSS fallback is plain hover. |
| 6 | Button/nav micro-interactions | Arrow slide, underline wipe, magnetic pull (<=8 px) on primary CTA only | `Button.tsx`, nav in `RootLayout.tsx`, `Footer.tsx` | framer-motion springs / Tailwind transitions | S | Keep real focus ring; magnetic only for fine pointers (`(pointer:fine)`); target size unchanged. |
| 7 | Route enter transition | Short wipe/fade on route change | new `app/template.tsx` (enter only) | framer-motion; optionally View Transitions API as enhancement | S | Enter-only avoids App Router exit-animation fragility; 250-350 ms; keep focus management and scroll restore intact. |
| 8 | Number counters and stat reveal | Count-up with tabular numerals when in view | `StatList.tsx`, case-study metrics | framer-motion `animate` | S | Final value in DOM text for no-JS/screen readers; `once`; respect reduced motion. |
| 9 | Image/figure reveal | Clip-path wipe plus slight scale-down on case-study images, upgrade of grayscale-to-colour hover | `GrayscaleTransitionImage.tsx`, `case-study/` | framer-motion or CSS `clip-path` | S | Reserve dimensions (no CLS); `once`; use `next/image` priority for above-fold, no reveal on LCP image. |
| 10 | Optional smooth scroll (defer) | Lenis inertial scroll | `RootLayout.tsx` | `lenis` (about 3-4 KB gzipped, from memory; verify on bundlephobia before adding) | S | Only add if owner insists. Risks: breaks anchor/focus scroll, find-in-page and touch feel. Disable under reduced motion; do not scroll-jack or pin. Native scroll plus patterns 1-9 gets most of the polish. |

## Avoid for a serious engineering brand

1. **Gating preloader or fake percent counter** on a content site: delays LCP, signals style over substance, and repeat visitors resent it.
2. **Scroll-jacking and heavy pinned sequences or full-screen WebGL hero** (including a custom cursor that hides the native one): hurts INP, mobile battery, accessibility and credibility with CTO-level buyers. Use sparingly and only where it explains a product.
3. **Gimmicky text effects everywhere** (glitch, scramble, per-letter bounce, velocity skew on body content): reads as agency showreel, not engineering rigour. Keep motion to precise, small, purposeful transitions that match the engineering-drawing concept.

## Global guardrails

- Wrap all motion in `useReducedMotion` or a CSS `@media (prefers-reduced-motion: reduce)` fallback. No fetched site was observed handling it in HTML/JS, so this is a differentiator.
- Animate only `transform`, `opacity`, `clip-path`. No scroll-jacking. Content readable without JS.
- Budget: no new runtime dependency beyond framer-motion unless justified; check INP/LCP on a mid-range phone before shipping each pattern.
