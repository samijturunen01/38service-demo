# Speed test (lab measurement)

Measured 2026-12-04 with Google Lighthouse 13.7.0 on http://127.0.0.1:4351/38service-demo/ – mobile preset (simulated slow 4G, 4× CPU
slowdown), median of 3 runs per page after one discarded warm-up run. Lab data, not real visitors:
field data (Core Web Vitals of real users) exists only after the production launch.

Targets (Prompt.md §15): performance ≥ 90, LCP ≤ 2.5 s, TBT ≤ 200 ms, CLS ≤ 0.1.
**Result: all pages meet the targets – the numbers may be quoted in the customer report.**

| Page | Performance | LCP | FCP | TBT | CLS | Weight | Accessibility | Best practices | SEO |
|---|---|---|---|---|---|---|---|---|---|
| `/` | 99 | 2.18 s | 0.90 s | 0 ms | 0.000 | 424 KB | 100 | 100 | 63 (noindex) |

Summary for the customer report: performance 99/100, main content visible in 2,2 s,
largest layout shift 0.00.

A low SEO score on a demo comes from its deliberate noindex and is not a site problem.
