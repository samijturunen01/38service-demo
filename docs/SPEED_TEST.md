# Speed test (lab measurement)

Measured 2026-12-04 with Google Lighthouse 13.7.0 on https://samijturunen01.github.io/38service-demo/ – mobile preset (simulated slow 4G, 4× CPU
slowdown), median of 3 runs per page after one discarded warm-up run. Lab data, not real visitors:
field data (Core Web Vitals of real users) exists only after the production launch.

Targets (Prompt.md §15): performance ≥ 90, LCP ≤ 2.5 s, TBT ≤ 200 ms, CLS ≤ 0.1.
**Result: all pages meet the targets – the numbers may be quoted in the customer report.**

| Page | Performance | LCP | FCP | TBT | CLS | Weight | Accessibility | Best practices | SEO |
|---|---|---|---|---|---|---|---|---|---|
| `/` | 98 (96–99) | 2.25 s | 1.05 s | 21 ms | 0.000 | 427 KB | 100 | 100 | 63 (noindex) |
| `/palvelut` | 100 (99–100) | 0.91 s | 0.91 s | 0 ms | 0.000 | 426 KB | 100 | 100 | 63 (noindex) |
| `/palvelut/moottoripyorahuolto` | 98 (96–98) | 2.33 s | 0.90 s | 0 ms | 0.000 | 447 KB | 100 | 100 | 63 (noindex) |
| `/talvisailytys` | 100 (99–100) | 1.05 s | 1.05 s | 0 ms | 0.000 | 482 KB | 100 | 100 | 63 (noindex) |
| `/kelkkavuokraus` | 98 (98–99) | 2.31 s | 1.04 s | 0 ms | 0.000 | 428 KB | 100 | 100 | 63 (noindex) |
| `/yritys` | 98 (98–99) | 2.32 s | 0.97 s | 0 ms | 0.000 | 423 KB | 100 | 100 | 63 (noindex) |
| `/yhteystiedot` | 100 (99–100) | 0.90 s | 0.90 s | 38 ms | 0.000 | 327 KB | 100 | 100 | 63 (noindex) |

Summary for the customer report: performance 98–100/100, main content visible in 0,9–2,3 s,
largest layout shift 0.00.

A low SEO score on a demo comes from its deliberate noindex and is not a site problem.
