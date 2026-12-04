# Asset provenance – 38 Service Oy

Collected and checked on **4.12.2026**. Every photograph on the demo is the company's own: images
from the current website <https://www.38service.fi/> or photos the company posted on its own
Facebook page <https://www.facebook.com/38service>. The user has confirmed permission to use and
publish the company's logo, branding and authorised company photographs for this demo (Master
Prompt §8). **No stock photos, AI images, competitor images, Street View images or photos from
customer reviews or visitor posts are used.**

Processing chain:

1. Raw downloads are kept out of Git (`source-assets/site-raw/`, `source-assets/facebook-raw/`;
   both git-ignored – some raw photos show licence plates).
2. `scripts/prepare-photos.mjs` blurs licence plates and registration codes, limits the long side
   to 2400 px and writes `source-assets/original/<name>.jpg` (committed).
3. `npm run images` (`images.config.mjs`) produces responsive WebP + JPEG sizes in
   `public/images/` and the manifest `src/data/images.generated.json`.

Facebook CDN links are signed and expire, so the stable photo page (`fbid`) is recorded instead.
The raw index with SHA-256 checksums is `source-assets/facebook-raw/photos.json` (local only).

## Photographs

| Local name | Source | Platform | Description | Used on | Plates blurred | Rights status |
|---|---|---|---|---|---|---|
| `mp-nostimet-rivi` | [fbid 6251108368240144](https://www.facebook.com/photo/?fbid=6251108368240144) | Facebook (company page) | Motorcycles on a row of service lifts in the workshop | Home hero (LCP image), company page, Open Graph image | – | Company photo – authorised |
| `mp-nostimilla` | <https://www.38service.fi/files/38service.kotisivukone.com/IMG_20200907_141410.jpg> | Current website | Motorcycles on service lifts | Motorcycle service hero | Yes (1) | Company photo – authorised |
| `bmw-r1200gs` | [fbid 3917004548317216](https://www.facebook.com/photo/?fbid=3917004548317216) | Facebook | BMW R 1200 GS on a lift | Motorcycle service gallery | – | Company photo – authorised |
| `harley-v-rod` | [fbid 3839592639391741](https://www.facebook.com/photo/?fbid=3839592639391741) | Facebook | Harley-Davidson V-Rod on a lift | Motorcycle service gallery | – | Company photo – authorised |
| `honda-vfr` | [fbid 4265957990088535](https://www.facebook.com/photo/?fbid=4265957990088535) | Facebook | Honda VFR on a lift | Motorcycle service gallery | – | Company photo – authorised |
| `ktm-enduro` | [fbid 2620950241255993](https://www.facebook.com/photo/?fbid=2620950241255993) | Facebook | KTM enduro bike in the workshop | Motorcycle service gallery | – | Company photo – authorised |
| `korjaamo-kelkat` | <https://www.38service.fi/files/38service.kotisivukone.com/DSC00887.jpg> | Current website | Arctic Cat snowmobiles on lifts | Snowmobile service hero | – | Company photo – authorised |
| `kelkka-diagnostiikka` | <https://www.38service.fi/files/38service.kotisivukone.com/IMG_20200110_072127.jpg> | Current website | Lynx snowmobile with a diagnostics laptop | Snowmobile service gallery | Yes (1) | Company photo – authorised |
| `kelkka-purettuna` | [fbid 6876631972354444](https://www.facebook.com/photo/?fbid=6876631972354444) | Facebook | Dismantled snowmobile on a lift | Snowmobile service gallery | – | Company photo – authorised |
| `iskunvaimentimet-fox` | <https://www.38service.fi/files/38service.kotisivukone.com/IMG_20201119_084123.jpg> | Current website | Fox dampers and springs on the bench | Suspension service hero | – | Company photo – authorised |
| `etujousitukset` | [fbid 2092607210756968](https://www.facebook.com/photo/?fbid=2092607210756968) | Facebook | Front forks and a rear damper on the bench | Suspension service gallery | – | Company photo – authorised |
| `monkija-nostimella` | [fbid 4722401611110835](https://www.facebook.com/photo/?fbid=4722401611110835) | Facebook | ATV on a service lift | ATV / watercraft service hero | – | Company photo – authorised |
| `peramoottori-vene` | [fbid 2915617815122566](https://www.facebook.com/photo/?fbid=2915617815122566) | Facebook | Outboard motor and boat in the workshop | ATV / watercraft service gallery | – | Company photo – authorised |
| `vesijetti-moottori` | [fbid 5143795092304816](https://www.facebook.com/photo/?fbid=5143795092304816) | Facebook | Jet ski engine being serviced | ATV / watercraft service gallery | – | Company photo – authorised |
| `mp-halli` | [fbid 3858489550835383](https://www.facebook.com/photo/?fbid=3858489550835383) | Facebook | Motorcycles in the workshop hall | Crash repair hero, services page hero | – | Company photo – authorised |
| `renkaat-varasto` | [fbid 5642978612386459](https://www.facebook.com/photo/?fbid=5642978612386459) | Facebook | Stacks of motorcycle tyres in storage | Parts & tyres hero | – | Company photo – authorised |
| `myymala-renkaat` | [fbid 5642978162386504](https://www.facebook.com/photo/?fbid=5642978162386504) | Facebook | Tyre range in the shop | Parts & tyres gallery | – | Company photo – authorised |
| `talvisailytys-halli` | [fbid 8445979725419653](https://www.facebook.com/photo/?fbid=8445979725419653) | Facebook | Motorcycles in rows in the winter storage hall | Home (seasonal), services page, winter storage hero | – | Company photo – authorised |
| `noutoauto-ramppi` | [fbid 4810765995607729](https://www.facebook.com/photo/?fbid=4810765995607729) | Facebook | Motorcycle next to the pick-up vehicle's ramp | Winter storage (pick-up) | – | Company photo – authorised |
| `vuokrakelkat-lumella` | [fbid 7432916496725986](https://www.facebook.com/photo/?fbid=7432916496725986) | Facebook | Two red Lynx rental sleds in the snow in front of the building | Home (seasonal), rental page | Yes (1) | Company photo – authorised |
| `lynx-vuokrakelkka` | <https://www.38service.fi/files/38service.kotisivukone.com/20220120_162651.jpg> | Current website | Red Lynx rental sled at the workshop door | Rental hero, services page | Yes (1) | Company photo – authorised |
| `kelkat-pihalla` | [fbid 4970846366266357](https://www.facebook.com/photo/?fbid=4970846366266357) | Facebook | The business building on Kuurnankatu with snowmobiles in the yard | Closing CTA on every page, company, contact (map placeholder), rental | – | Company photo – authorised |
| `huoltoauto` | [fbid 4539976782686653](https://www.facebook.com/photo/?fbid=4539976782686653) | Facebook | The company's wrapped service van in front of the building | Company page | Yes (1) | Company photo – authorised |
| `huollon-vastaanotto` | [fbid 3786422991375373](https://www.facebook.com/photo/?fbid=3786422991375373) | Facebook | Service reception desk with the 38 Service logo | Home ("Varikolta korjaamolle"), company page | – | Company photo – authorised |
| `kahvikuppi` | [fbid 6346637105353936](https://www.facebook.com/photo/?fbid=6346637105353936) | Facebook | Coffee cup printed with the 38 Service logo | Company page | – | Company photo – authorised |

All Facebook photos above are from the page's own photo set (`set=pb.100063694083163`), i.e.
posted by the company, not by visitors. Collected but **not used**: the remaining ~215 Facebook
photos (raw, local only), including a BMW GS photo that was processed and then dropped from the
design.

## Logos, brand and generated graphics

| Asset | Source | How it was made | Used on | Rights status |
|---|---|---|---|---|
| Round badge (`src/components/brand/Badge.tsx`, `public/brand/38service-badge.svg`) | <https://asiakas.kotisivukone.com/files/38service.kotisivukone.com/38_paakuva.png> (current website); the same badge is the Facebook profile logo (renewed 29.10.2022) | Traced to SVG in colour layers (teal plate, dome, motorcycle, red "38", "Service"); shapes and colours unchanged | Footer, homepage intro (assembled layer by layer), Open Graph image | Company logo – authorised |
| Horizontal wordmark (`src/components/brand/Wordmark.tsx`, `public/brand/38service-wordmark.svg`) | <https://asiakas.kotisivukone.com/files/38service.kotisivukone.com/38Service_valkoinen.jpg> (current website header logo) | Traced to SVG; red "38" + "SERVICE" | Header on every page | Company logo – authorised |
| Favicon (`public/favicon.svg`) | The wordmark's red "38" | Cropped from the traced wordmark on a dark rounded square | Browser tab | Company logo – authorised |
| Open Graph image (`public/images/og.jpg`) | `mp-nostimet-rivi` + the badge | `scripts/make-og.mjs` (1200 × 630, gradient + red bar) | Link previews | Company assets – authorised |

## Fonts and icons

| Asset | Licence | Delivery |
|---|---|---|
| Saira (variable, width axis) – `@fontsource-variable/saira` | SIL Open Font License 1.1 | Self-hosted from the build (no Google Fonts requests) |
| Barlow 400/500/600 – `@fontsource/barlow` | SIL Open Font License 1.1 | Self-hosted |
| Lucide icons – `lucide-react` | ISC | Bundled SVG components |

## Third-party content not used

- Photos attached to Google reviews and visitor posts on Facebook (not the company's own).
- Google Street View imagery.
- The Google Business Profile photos (only small thumbnails available; the same subjects exist in
  better quality on the website and Facebook).
- Harrasteosa's and manufacturers' (Öhlins, KYB, Fox, Lynx …) marketing images; brand names appear
  only as text.
