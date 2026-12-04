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

## ▶ RESUME HERE (handover 4.12.2026, evening)

**State: project complete; awaiting customer confirmations.** Deployed from `main` (CI + deploy
green), live suite 153 passed / 1 skipped, live speed test meets every target on all 7 pages
(`docs/SPEED_TEST.md`: performance 98–100, LCP 0.90–2.33 s, TBT 0–38 ms, CLS 0).
Customer report: `docs/REDESIGN_IMPROVEMENTS.pdf` (6 pages, A4 landscape), every page image
inspected.

**What fixed the speed** (details and Starter proposals: `docs/STARTER_LESSONS.md`): solid
header/call bar (no backdrop blur), IntersectionObserver-only scroll reveal, layered badge SVG with
transform/opacity intro, footer badge as cached `<img>`, hydration in `startTransition`, and –
the home LCP fix – `content-visibility:auto` on every lazy `<picture>` (`img-defer` in
`ResponsiveImage`) plus phone `sizes` that match the real frame width.

**Next task (user-approved 4.12.2026): apply `docs/STARTER_LESSONS.md` to
`C:\VERKKOSIVUT\Starter`** – an explicit exception to "never touch the Starter", for those
changes only. Goal: future demos need no speed-test rounds (user preference: no speed tests in
demos; run one only at a real production launch).

Windows: never edit files via PowerShell Get-Content/Set-Content (mojibake); use Node scripts or
the Edit tool.

## Current phase

Phase 21 – handed over; the Starter update is the follow-up task.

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

- Customer confirmations (below).
- Starter update from `docs/STARTER_LESSONS.md` (approved, not yet done).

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

- Home HTML is large (~150 KB uncompressed: six prerendered timing-tower panels and the badge
  paths). The speed targets are met, so it stays.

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

Apply `docs/STARTER_LESSONS.md` to the Starter; collect the customer confirmations.
