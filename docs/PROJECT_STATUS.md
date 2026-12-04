# PROJECT STATUS – 38 Service

_Keep this file current at every milestone (Master Prompt §20). A new session must be able to
continue from this file alone._

| | |
|---|---|
| Target company | 38 Service Oy (Y-tunnus 3178378-1), Kuurnankatu 13, 80100 Joensuu |
| Original website | <https://www.38service.fi/> (Kotisivukone) |
| Package | Apollo (multi-page) |
| Languages | fi |
| Mode | demo (`noindex`, demo form, no analytics, no Turnstile) |
| Repository | <https://github.com/samijturunen01/38service-demo> (public) |
| Live demo | <https://samijturunen01.github.io/38service-demo/> |
| Starter | Hades Design Technical Starter v2.1.0, initialised 2026-12-04 |

## Project-specific requirements and user instructions

- Build the Apollo package for <https://www.38service.fi/> following `C:\VERKKOSIVUT\Prompt.md`.
- Never type passwords; if Facebook shows a login page, ask the user to sign in.
- Raw photos never enter the repository (`source-assets/site-raw`, `source-assets/facebook-raw`
  are git-ignored); blur licence plates and personal data before use.
- Never print, read back, log or commit a Turnstile secret; never ask for the Cloudflare token.
- `DEPLOY_ENABLED` only on `samijturunen01/38service-demo`. Never touch `C:\VERKKOSIVUT\Starter`,
  the company's live site, DNS, domain, hosting or e-mail.
- No fabricated facts, prices, reviews, guarantees or response times. Reviews verbatim with the
  true rating, count, check date, link to all reviews and a source statement; no review/rating
  JSON-LD.

## Conversion strategy (details: `docs/CONVERSION_STRATEGY.md`)

Primary goal: service request (call or form) – "Varaa huolto" / "Soita 040 736 8799" on every
page, mobile call bar, service forms with the subject preselected. Secondary: winter storage
reservation, rental inquiry, insurance repair contact, directions. Trust: Google 4,6 / 5 (80
reviews, checked 4.12.2026) with verbatim reviews, Erno Kostamo's road racing background, brand
trainings, authentic workshop photos.

## Creative direction

"Varikko" (pit lane): asphalt/ink dark sections, race red `#e30613` (+ `race-bright #ff5a5f` for
small text on dark), the badge's teal `#00749b`, paper background; Saira (variable width) display +
Barlow text; skewed buttons, kerb dividers, pit boards (key facts) and a race timing tower
(service selector). Signature intro "Lights out": five start lights → roller door rises → the
round badge assembles layer by layer (CSS only, ~2 s, fresh home loads only, reduced motion off,
never covers the H1 or CTAs; on phones the picture sits between the H1 and the text so the intro
is seen in the first viewport).

## ▶ RESUME HERE (session handover 4.12.2026)

**State:** site deployed (commit `1c386e6`, CI + deploy green, live suite 153 passed). The live
speed test FAILED the targets (performance ≥ 90, LCP ≤ 2.5 s, TBT ≤ 200 ms, CLS ≤ 0.1), so the
work in progress is performance. **Local commit `WIP: performance` is NOT validated and NOT
pushed** – run `npm run validate` before pushing (a push deploys).

Live results of the deployed build (Lighthouse mobile, 3 runs, median):

| Page | Perf | LCP | TBT |
|---|---|---|---|
| / | 69 | 2.64 s | 1801 ms |
| /palvelut | 80 | 1.17 s | 870 ms |
| /palvelut/moottoripyorahuolto | 79 | 2.50 s | 722 ms |
| /talvisailytys | 75 | 1.06 s | 1246 ms |
| /kelkkavuokraus | 77 | 2.35 s | 878 ms |
| /yritys | 88 | 2.44 s | 318 ms |
| /yhteystiedot | 94 | 1.21 s | 270 ms |

CLS 0 everywhere. `docs/SPEED_TEST.md` currently holds a LOCAL experiment run – regenerate it
from the live site.

**Causes found (main-thread traces in full Chromium new-headless, like the speed test):**
1. A huge "Unattributable" task = `ProxyMain::Stop` → `ProxyImpl::FinishGLOnImplThread`: the
   initial about:blank page's compositor is torn down ~1 s after navigation and `glFinish`
   waits for the (software, SwiftShader) GPU to finish this page's raster backlog. Bigger
   first render/raster = longer stall. This is most of the TBT variance.
2. First rendering task ~125 ms real (layout ~60, text shaping ~55 – webfont swap, Saira
   variable with many `font-stretch` values).
3. Module evaluation ~36 ms real (445 kB single bundle, incl. 35 kB badge path strings).
4. Hydration as one ~35 ms task. 5. Layout thrashing in `useReveal` (~66 ms).
6. Intro: SVG child animations repainted the badge on the main thread every frame.
7. `backdrop-blur` on header + mobile call bar (expensive blur raster).

**Fixed in the WIP commit (uncommitted before; needs validate):** footer badge → cached
`<img src=brand/38service-badge.svg>`; no backdrop-blur (solid header/call bar); `useReveal`
uses only IntersectionObserver entries (no getBoundingClientRect); `Badge.tsx` = five stacked
`<svg>` layers + intro CSS uses only transform/opacity with percentages converted to the full
badge box (lamps glow via `::after` opacity); `main.tsx` hydrates inside `startTransition`
(time-sliced). Local Lighthouse after these: /talvisailytys perf 91, TBT 383 (5 runs);
home perf 63, TBT 1867 – home is still the problem.

**Experiment:** `content-visibility:auto; contain-intrinsic-size:auto 900px` on
`#main>*:not(:first-child), footer` → /talvisailytys perf 99, TBT 93; home perf 68, TBT 1436.
Big win for subpages, but risky for hash jumps (`ScrollManager` uses smooth `scrollIntoView`
to `#huoltopyynto`; sections above have placeholder heights; Safari has no scroll anchoring)
and for back/forward scroll restore. If used: apply it only to sections AFTER the last hash
target of a page (form `#huoltopyynto`, `#kartta`, `#arvostelut`) – or make the scroll land
robustly – and test the "Pyydä huoltoaikaa" jump on every service page.

**Next ideas for home:** route-level code splitting (React.lazy + `<Suspense fallback={null}>`
around `<Outlet/>` in `src/layout/Layout.tsx`; keep Contact and ServicePage eager because hash
links target them; Home, Services, WinterStorage, Rental, Company, Privacy, NotFound lazy);
smaller home DOM / fewer images near the fold (lazy images within ~2500 px load at start);
fewer `font-stretch` variants; possibly a lighter intro. Measure with
`npm run speedtest -- --url http://127.0.0.1:4351/38service-demo/ --pages /,/talvisailytys --runs 5`
against `npm run preview`, then on the live site.

**After the targets are met (or if they cannot be met):**
1. `npm run validate` → commit → push → wait for deploy (`gh run list --repo
   samijturunen01/38service-demo`, check the conclusion, `gh run watch` exit code is not
   reliable) → `LIVE_URL=https://samijturunen01.github.io npx playwright test --project=desktop
   --project=mobile`.
2. `npm run speedtest -- --pages /,/palvelut,/palvelut/moottoripyorahuolto,/talvisailytys,/kelkkavuokraus,/yritys,/yhteystiedot`
   (prefix `MSYS_NO_PATHCONV=1` in Git Bash). Copy the table into
   `docs/CONVERSION_MEASUREMENT.md` at the `<!-- SPEED-BASELINE -->` marker.
3. `docs/REDESIGN_IMPROVEMENTS.md`: replace the placeholder `NOPEUS-TULOKSET` in the "Nopeus"
   row. Numbers ONLY if every page meets every target (plain Finnish: score /100, seconds until
   the main content is visible, no layout jumps; date, Google Lighthouse, phone settings with a
   slowed mobile connection; test measurements, real visitors only after launch). Otherwise
   describe the optimisations without numbers. Never quote the SEO score (demo noindex).
4. Fix `docs/ASSET_PROVENANCE.md`: the logo sources are swapped – the badge was traced from
   `38Service_valkoinen.jpg`, the wordmark from `38_paakuva.png` (see the header comment of
   `src/components/brand/badge-paths.ts`).
5. `npm run report:pdf`, open and inspect EVERY page PNG it lists (monochrome, table widths,
   wrapping, no internal references); fix and regenerate until clean.
6. Update this file, commit, push; final handover (Master Prompt §21) incl. the PDF path and its
   QA result, live URL, repo URL, test results, items to confirm.

Other open notes: CONVERSION_STRATEGY/MEASUREMENT, ASSET_PROVENANCE, IMAGE_REPLACEMENT_LIST,
CONTENT_SOURCES and the Finnish customer report draft are written. Report facts were verified
against the live 38service.fi on 4.12.2026 (no form, no tel:/mailto: links, 8/10 pages share one
meta description, no privacy notice found, Facebook like-plugin iframe on the home page).
Windows: never edit files via PowerShell Get-Content/Set-Content (mojibake); use Node scripts or
the Edit tool.

## Current phase

Phase 12–13 – deployed; performance optimisation in progress (see "Resume here").

## Completed

- Research: `docs/CONTENT_SOURCES.md` (website, PRH/YTJ, Google Business Profile, Facebook).
- Strategy: `docs/CONVERSION_STRATEGY.md`, `docs/CONVERSION_MEASUREMENT.md`.
- Assets: 25 company photos (plates blurred, `scripts/prepare-photos.mjs`), traced SVG badge and
  wordmark, OG image – `docs/ASSET_PROVENANCE.md`, `docs/IMAGE_REPLACEMENT_LIST.md` (no temporary
  photos).
- Pages (13 + 404): Etusivu, Palvelut, 6 service pages (`src/data/services.ts` +
  `ServicePage.tsx`), Talvisäilytys, Kelkkavuokraus, Yritys, Yhteystiedot (click-to-load map,
  directions), Tietosuojaseloste, 404 "Sivu ajoi ulos radalta".
- Service request form `huoltopyynto` (conditional laite/malli/vakuutusyhtiö, preselection per
  page, page-specific submit labels), mirrored in `apps-script/Site.js`.
- Analytics events wired (inert in demo): cta/phone/email clicks, form start/error/success,
  map_load, directions_click, service_interest.
- Tests: `tests/site/*.spec.ts` (content, form logic, timing tower, map, call bar, 404) on top of
  the starter suite. `npm run validate` green (132 unit, 157 e2e).
- Deployed via GitHub Actions; live suite (`LIVE_URL=https://samijturunen01.github.io`) 153 passed.

## Remaining

- Speed test on the live site → `docs/SPEED_TEST.md`, baseline into
  `docs/CONVERSION_MEASUREMENT.md`, numbers into the report only if every page meets the targets.
- `docs/REDESIGN_IMPROVEMENTS.md` → `npm run report:pdf`, inspect every page image.
- Final handover (Master Prompt §21).

## Design decisions

- Desktop navigation from 1280 px (xl); below that the menu button (the six links + CTA do not
  fit at 1024 px).
- Grid-line texture is a section background, not an overlay element (the starter's overlay test
  flags full-size absolute layers).
- Scroll reveal transitions only on the way in (`[data-reveal='in']`); pending content is hidden
  instantly, so nothing fades out after load.
- Home route declares the `arvostelut` section (the hero rating links to it).
- CI/deploy workflows install Chromium right after `npm ci` (the report-pdf unit tests need it).
- Prices shown only where published by the company (winter storage 210 €, rental); the example
  motorcycle service content is shown without its expired price.

## Known issues

- Home HTML is large (~150 KB uncompressed) because all six timing-tower panels and the badge
  SVG paths are prerendered. Acceptable if the speed targets are met; otherwise move the badge
  paths to an external sprite.

## Asset permissions

User-confirmed permission for the company's logo, branding and authorised company photos
(Master Prompt §8). Only the company's own website and Facebook photos are used; no review
photos, visitor posts, Street View, stock or AI images.

## Information to confirm with the customer

Opening hours (8–16 vs. 8–17 + Sat elsewhere), winter storage price (210 € vs. 195 € in 2024,
VAT, free pick-up), rental fleet and prices (2022), the example service content, the quoted
reviews, privacy notice retention period. See `docs/CONTENT_SOURCES.md`.

## Testing status

`npm run validate` passes locally (lint, typecheck, 132 unit tests, build, check-dist 0/0,
check-secrets, 157 Playwright tests incl. axe WCAG 2.2 AA on every page, desktop + mobile).
Live suite: 153 passed, 1 skipped (mobile-menu test on the desktop project).

## Deployment status

Deployed 4.12.2026 from `main` by `deploy.yml` (Pages source: GitHub Actions,
`DEPLOY_ENABLED=true` on this repository only). CI green.

## Next recommended action

Finish the speed test and the customer report PDF, then hand over.
