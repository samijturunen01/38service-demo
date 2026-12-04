/**
 * PROJECT SCRIPT – prepares the authentic company photos for the image pipeline.
 *
 * Reads the git-ignored raw photos (source-assets/site-raw = current 38service.fi website,
 * source-assets/facebook-raw = the company's own Facebook page), blurs licence plates and
 * registration codes, limits the long side to 2400 px and writes the result to
 * source-assets/original/<name>.jpg (committed). Provenance: docs/ASSET_PROVENANCE.md.
 *
 *   node scripts/prepare-photos.mjs
 */
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SITE = 'source-assets/site-raw'
const FB = 'source-assets/facebook-raw'
const OUT = 'source-assets/original'

/** name → source file and plate regions [left, top, width, height] in source pixels. */
const photos = {
  'korjaamo-kelkat': { file: `${SITE}/DSC00887.jpg` },
  'mp-nostimilla': { file: `${SITE}/IMG_20200907_141410.jpg`, blur: [[70, 1230, 210, 290]] },
  'kelkka-diagnostiikka': { file: `${SITE}/IMG_20200110_072127.jpg`, blur: [[860, 930, 170, 150]] },
  'iskunvaimentimet-fox': { file: `${SITE}/IMG_20201119_084123.jpg` },
  'lynx-vuokrakelkka': { file: `${SITE}/20220120_162651.jpg`, blur: [[980, 1400, 150, 200]] },
  'talvisailytys-halli': { file: `${FB}/38service-fb-002.jpg` },
  'vuokrakelkat-lumella': { file: `${FB}/38service-fb-005.jpg`, blur: [[410, 810, 80, 75]] },
  'mp-nostimet-rivi': { file: `${FB}/38service-fb-013.jpg` },
  'renkaat-varasto': { file: `${FB}/38service-fb-014.jpg` },
  'myymala-renkaat': { file: `${FB}/38service-fb-015.jpg` },
  'kelkat-pihalla': { file: `${FB}/38service-fb-050.jpg` },
  'monkija-nostimella': { file: `${FB}/38service-fb-062.jpg` },
  huoltoauto: { file: `${FB}/38service-fb-064.jpg`, blur: [[350, 670, 65, 85]] },
  'bmw-r1200gs': { file: `${FB}/38service-fb-087.jpg` },
  'mp-halli': { file: `${FB}/38service-fb-089.jpg` },
  'harley-v-rod': { file: `${FB}/38service-fb-092.jpg` },
  'huollon-vastaanotto': { file: `${FB}/38service-fb-095.jpg` },
  'peramoottori-vene': { file: `${FB}/38service-fb2-148.jpg` },
  etujousitukset: { file: `${FB}/38service-fb2-193.jpg` },
  'vesijetti-moottori': { file: `${FB}/38service-fb-039.jpg` },
  'kelkka-purettuna': { file: `${FB}/38service-fb-008.jpg` },
  'honda-vfr': { file: `${FB}/38service-fb-068.jpg` },
  'ktm-enduro': { file: `${FB}/38service-fb2-169.jpg` },
  'noutoauto-ramppi': { file: `${FB}/38service-fb-058.jpg` },
  kahvikuppi: { file: `${FB}/38service-fb-012.jpg` },
}

await mkdir(OUT, { recursive: true })
for (const [name, { file, blur = [] }] of Object.entries(photos)) {
  let image = sharp(file).rotate()
  if (blur.length) {
    const base = await image.toBuffer()
    const patches = await Promise.all(
      blur.map(async ([left, top, width, height]) => ({
        input: await sharp(base).extract({ left, top, width, height }).blur(Math.max(12, Math.round(width / 6))).modulate({ brightness: 0.9 }).toBuffer(),
        left,
        top,
      })),
    )
    image = sharp(await sharp(base).composite(patches).toBuffer())
  }
  await image
    .resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(path.join(OUT, `${name}.jpg`))
  console.log(`${name}.jpg${blur.length ? ` (${blur.length} plate region(s) blurred)` : ''}`)
}
