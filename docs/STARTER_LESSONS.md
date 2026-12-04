# Lessons for the Hades Design Technical Starter (from 38 Service, 4.12.2026)

Speed-test findings from this project that apply to every future site. The goal: bake them into
the Starter so future demos meet the Lighthouse targets (performance ≥ 90, LCP ≤ 2.5 s,
TBT ≤ 200 ms, CLS ≤ 0.1) without a speed-test round.
**Applied in Starter 2.2.0 (4.12.2026)** – see the Starter `CHANGELOG.md`. Item 5 (when to run the
speed test) also needs `Prompt.md` §15.

## What actually cost points (Lighthouse mobile, simulated slow 4G)

| Problem | Effect | Fix (what 38 Service does now) |
|---|---|---|
| Below-the-fold `loading="lazy"` images within ~1250 px of the viewport are fetched at start-up | Lighthouse's simulated LCP counts every byte requested before the LCP paint: home LCP 3.45 s although the real paint was at 0.5 s | `content-visibility:auto` on every non-priority `<picture>` (class `img-defer` in `ResponsiveImage`); Chrome then fetches them only near the viewport. Safe because every picture is `absolute inset-0` in a sized frame |
| `sizes="… 100vw"` on phones although the frame is 100vw minus page padding | 412 px × DPR 1.75 = 721 px → the 960w file is picked (720 < 721); hero 131 kB instead of 79 kB | Phone fallback `calc(100vw - 2.5rem)` (and `calc(100vw - 4rem)` from 640 px) – the real frame width |
| `backdrop-blur` on the sticky header and the mobile call bar | Expensive blur raster on every frame; large TBT in Lighthouse's software GPU | Solid backgrounds |
| Scroll reveal that calls `getBoundingClientRect` per element | Layout thrashing ~66 ms at start | Read positions only from IntersectionObserver entries |
| Intro animating SVG children (repaint every frame) | Main-thread paint during the intro | Stack separate `<svg>` layers, animate only `transform`/`opacity` |
| Large inline SVG repeated in the footer of every page | Bigger DOM, raster and HTML | Footer logo as a cached `<img src="….svg">` |
| Hydration as one long task | ~35 ms+ block | `startTransition(() => hydrateRoot(…))` in `main.tsx` |

Not worth chasing: JS size. react-dom (207 kB minified) dominates the 445 kB bundle; the
remaining TBT came from rendering/raster work, not from script evaluation.

## Proposed Starter changes

1. `ResponsiveImage`: `img-defer` (content-visibility:auto) on non-priority pictures by default,
   plus a rule that pictures are always `absolute inset-0` inside an aspect-ratio frame.
2. A `sizes` helper or documented default: phone width = `calc(100vw - <2 × page padding>)`.
3. Starter CSS: no `backdrop-filter` on fixed/sticky elements; `useReveal` based on
   IntersectionObserver entries only; `main.tsx` hydrates inside `startTransition`.
4. A cheap static check in `check-dist` instead of a Lighthouse round (no browser needed):
   - every `<img loading="lazy">` sits inside a `<picture class="img-defer …">`;
   - exactly one `fetchpriority="high"` image per page;
   - the bytes needed before LCP stay under a budget: HTML + CSS + entry JS + preloaded fonts +
     the priority image at 412 px × 1.75 (suggested ≤ 450 kB; 38 Service home ≈ 400 kB);
   - no `backdrop-filter` in the built CSS.
5. Keep `npm run speedtest` for the final production launch only, with `--runs 1` on the home
   page and one page per page type.

## Measured result (local preview, Lighthouse 13.7 mobile)

| Page | Before | After |
|---|---|---|
| / | perf 91, LCP 3.45 s, TBT 17 ms | perf 99, LCP 2.18 s, TBT 0 ms |
| /talvisailytys | perf 100, LCP 0.75 s | (unchanged) |

Live measurements: `docs/SPEED_TEST.md`.
