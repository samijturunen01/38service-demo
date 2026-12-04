# Speed test (lab measurement)

Measured 2026-12-04 with Google Lighthouse 13.7.0 on http://127.0.0.1:4361/38service-demo/ – mobile preset (simulated slow 4G, 4× CPU
slowdown), median of 5 runs per page after one discarded warm-up run. Lab data, not real visitors:
field data (Core Web Vitals of real users) exists only after the production launch.

Targets (Prompt.md §15): performance ≥ 90, LCP ≤ 2.5 s, TBT ≤ 200 ms, CLS ≤ 0.1.
**Result: NOT all pages meet the targets – fix performance before quoting numbers to the customer.**

| Page | Performance | LCP | FCP | TBT | CLS | Weight | Accessibility | Best practices | SEO |
|---|---|---|---|---|---|---|---|---|---|
| `/` | 68 (67–85) | 2.94 s | 0.94 s | 1436 ms | 0.000 | 588 KB | 100 | 100 | 63 (noindex) |
| `/talvisailytys` | 99 (96–100) | 0.76 s | 0.76 s | 93 ms | 0.000 | 560 KB | 97 | 100 | 63 (noindex) |

Summary for the customer report: performance 68–99/100, main content visible in 0,8–2,9 s,
largest layout shift 0.00.

A low SEO score on a demo comes from its deliberate noindex and is not a site problem.
