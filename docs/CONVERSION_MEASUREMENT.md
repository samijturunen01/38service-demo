# Conversion measurement – 38 Service Oy

Plan for the production site. **Nothing is measured in the demo:** the event layer
(`src/core/analytics`) sends events only in a production build with the analytics add-on
selected, a measurement ID configured and the visitor's consent. No cookies, pixels or
third-party scripts load before that. Events never contain personal data (the sanitiser drops
names, phone numbers, e-mail addresses and messages).

## Primary conversion metric

**Qualified service requests per month** = service form submissions (`form_submit_success`) +
phone calls started from the site (`phone_click`), split by subject (huolto, iskunvaimennin,
vahinkokorjaus, varaosat, talvisäilytys, kelkkavuokraus, muu).

A click is not a booking. Keep the levels apart:

| Level | What it is | Source |
|---|---|---|
| Micro-conversion | CTA click, phone/e-mail click, directions click, form start, map opened | Site events |
| Qualified inquiry | A submitted form or a call with a real vehicle and need | Site events + the company's own note per call |
| Confirmed booking | A service slot, storage place or rental agreed | The company's calendar / order book |
| Completed job | Work done and invoiced | Accounting |
| Revenue | Invoiced euros per channel and season | Accounting |

Only the first level comes from the website. Bookings, jobs and revenue need a simple monthly
tally by the company ("tuliko asiakas verkkosivujen kautta?").

## Secondary engagement metrics

- Service-page visits → form starts → submits, per service (funnel).
- Share of mobile visitors who use the call bar.
- Directions clicks and map opens (walk-in intent, Kuurnankatu 13).
- Seasonal demand: winter storage requests in Aug–Oct, snowmobile service and rental requests in
  Nov–Feb, motorcycle service and tyres in Mar–May.
- Validation errors per field (`form_validation_error`) – which questions cause friction.

## Event definitions (already wired in the code)

| Event | Fires when | Parameters (no personal data) |
|---|---|---|
| `page_view` | Route change | `page_path` |
| `cta_click` | "Varaa huolto", "Pyydä huoltoaikaa", "Kysy saatavuutta", "Varaa talvipaikka" and service links | `location` (e.g. `hero`, `mobile_bar`, `closing_cta`), `label` |
| `phone_click` | Any click-to-call link | `location` |
| `email_click` | Any mailto link | `location` |
| `form_start` | First interaction with the service form | `form` (`huoltopyynto`) |
| `form_validation_error` | Submit blocked by errors | `form`, `fields` (number of invalid fields) |
| `form_submit_success` | Form accepted by the backend (production) | `form` |
| `directions_click` | "Katso reittiohjeet" | `location` (`contact_card`, `contact_map`, `closing_cta`) |
| `map_load` | Visitor opens the click-to-load map | – |
| `service_interest` | Visitor picks a service in the home timing tower | `service`, `location` |

Recommended additions at launch: send the chosen subject (`asia`) and device type (`laite`) with
`form_submit_success` – both are option ids, not personal data – so requests can be split by
service without reading the messages.

## Implementation requirements (production)

1. Choose the tool with the customer: GA4 (via the built-in provider) or a cookieless,
   privacy-friendly alternative (Plausible, Matomo without cookies). For a local workshop the
   cookieless option is enough and avoids a consent banner for analytics.
2. If GA4: a consent banner with equal "Hyväksy" / "Hylkää" choices, consent mode, IP-minimised
   settings, and an update of the tietosuojaseloste. Nothing loads before consent.
3. Set `integrations.analytics.selected: true` and the repository variable `ANALYTICS_ID`.
4. Mark `form_submit_success` and `phone_click` as key events / goals.
5. Agree the monthly tally of bookings from the site with the company (one line in the order
   book is enough).
6. Google Business Profile: keep using its own insights (calls, direction requests, website
   clicks) – it is the main entry point for "lähellä minua" searches.

## Baseline metrics

- **Current site:** no analytics data available to us; the old site has no contact form, so the
  baseline for form requests is zero. Ask the company for a rough estimate of monthly calls and
  e-mails per season before launch.
- **Google Business Profile (4.12.2026):** 4,6 / 5 from 80 reviews. Track the count monthly.
- **Speed (demo, Lighthouse mobile):** see the table below.

<!-- SPEED-BASELINE -->
Lab baseline, 4.12.2026, Google Lighthouse 13.7.0 on the live demo (mobile preset: simulated
slow 4G, 4× CPU slowdown; median of 3 runs after a warm-up). Lab data only – real-visitor Core
Web Vitals exist after launch. All pages meet the targets (performance ≥ 90, LCP ≤ 2.5 s,
TBT ≤ 200 ms, CLS ≤ 0.1). Full table: `docs/SPEED_TEST.md`.

| Page | Performance | LCP | TBT | CLS |
|---|---|---|---|---|
| `/` | 98 | 2.25 s | 21 ms | 0.000 |
| `/palvelut` | 100 | 0.91 s | 0 ms | 0.000 |
| `/palvelut/moottoripyorahuolto` | 98 | 2.33 s | 0 ms | 0.000 |
| `/talvisailytys` | 100 | 1.05 s | 0 ms | 0.000 |
| `/kelkkavuokraus` | 98 | 2.31 s | 0 ms | 0.000 |
| `/yritys` | 98 | 2.32 s | 0 ms | 0.000 |
| `/yhteystiedot` | 100 | 0.90 s | 38 ms | 0.000 |

## Future optimisation (test with real visitor data only)

1. Hero headline and CTA wording ("Varaa huolto" vs. "Pyydä huoltoaikaa").
2. Form length: does the optional schedule question help or reduce completion?
3. Mobile call bar vs. form share on phones.
4. Seasonal ordering of the home page (winter storage first in autumn, snowmobiles first in
   November).
5. Service-page conversion rates – especially suspension, the specialty with the widest catchment.

No improvement may be claimed before real data supports it.
