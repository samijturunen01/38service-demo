/**
 * PROJECT SCRIPT – builds the 1200 × 630 share image (public/images/og.jpg) from the company's
 * own workshop photo and the authentic badge logo. Run after `npm run images`:
 *
 *   node scripts/make-og.mjs
 */
import sharp from 'sharp'

const W = 1200
const H = 630
const photo = await sharp('source-assets/original/mp-nostimet-rivi.jpg').resize(W, H, { fit: 'cover', position: 'centre' }).toBuffer()
const shade = Buffer.from(
  `<svg width="${W}" height="${H}"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#121211" stop-opacity=".86"/><stop offset=".55" stop-color="#121211" stop-opacity=".35"/><stop offset="1" stop-color="#121211" stop-opacity="0"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/><rect y="${H - 14}" width="${W}" height="14" fill="#e30613"/></svg>`,
)
const badge = await sharp('public/brand/38service-badge.svg').resize({ width: 470 }).png().toBuffer()
const meta = await sharp(badge).metadata()

await sharp(photo)
  .composite([
    { input: shade, left: 0, top: 0 },
    { input: badge, left: 64, top: Math.round((H - (meta.height ?? 300)) / 2) },
  ])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile('public/images/og.jpg')
console.log('public/images/og.jpg')
