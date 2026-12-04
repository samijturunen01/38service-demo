/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 *
 * Every photo is the company's own: the current 38service.fi website or the company's Facebook
 * page (docs/ASSET_PROVENANCE.md). Licence plates were blurred by scripts/prepare-photos.mjs
 * before the files reached source-assets/original. No stock photos, no AI images.
 */
const src = (name) => `source-assets/original/${name}.jpg`
const large = [480, 720, 960, 1280, 1600]
const medium = [480, 720, 960, 1280]
const small = [360, 540, 720, 960]

export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  /** The Facebook originals are already compressed – keep the WebP quality high. */
  quality: 82,
  images: {
    'mp-nostimet-rivi': { file: src('mp-nostimet-rivi'), widths: large },
    'mp-nostimilla': { file: src('mp-nostimilla'), widths: large },
    'korjaamo-kelkat': { file: src('korjaamo-kelkat'), widths: large },
    'kelkka-diagnostiikka': { file: src('kelkka-diagnostiikka'), widths: large },
    'iskunvaimentimet-fox': { file: src('iskunvaimentimet-fox'), widths: large },
    'lynx-vuokrakelkka': { file: src('lynx-vuokrakelkka'), widths: large },
    'talvisailytys-halli': { file: src('talvisailytys-halli'), widths: medium },
    'vuokrakelkat-lumella': { file: src('vuokrakelkat-lumella'), widths: large },
    'renkaat-varasto': { file: src('renkaat-varasto'), widths: medium },
    'myymala-renkaat': { file: src('myymala-renkaat'), widths: large },
    'kelkat-pihalla': { file: src('kelkat-pihalla'), widths: medium },
    'monkija-nostimella': { file: src('monkija-nostimella'), widths: medium },
    huoltoauto: { file: src('huoltoauto'), widths: medium },
    'bmw-r1200gs': { file: src('bmw-r1200gs'), widths: medium },
    'mp-halli': { file: src('mp-halli'), widths: medium },
    'harley-v-rod': { file: src('harley-v-rod'), widths: medium },
    'huollon-vastaanotto': { file: src('huollon-vastaanotto'), widths: medium },
    'peramoottori-vene': { file: src('peramoottori-vene'), widths: medium },
    etujousitukset: { file: src('etujousitukset'), widths: medium },
    'vesijetti-moottori': { file: src('vesijetti-moottori'), widths: small },
    'kelkka-purettuna': { file: src('kelkka-purettuna'), widths: small },
    'honda-vfr': { file: src('honda-vfr'), widths: small },
    'ktm-enduro': { file: src('ktm-enduro'), widths: small },
    'noutoauto-ramppi': { file: src('noutoauto-ramppi'), widths: small },
    kahvikuppi: { file: src('kahvikuppi'), widths: medium },
  },
}
