import { BADGE } from './badge-paths'
import { BRAND } from './wordmark-paths'

const VIEWBOX = '-40 -40 1160 748'

/** Colour layers bottom to top. The speed lines exist only for the intro (transparent otherwise). */
const LAYERS = [
  { name: 'dome', fill: '#fff', d: [BADGE.dome] },
  { name: 'moto', fill: BRAND.ink, d: [BADGE.moto] },
  { name: 'speed', fill: BRAND.red, d: ['M70 236h170l-12 22H58z', 'M30 300h196l-12 22H18z', 'M84 364h126l-12 22H72z'] },
  { name: 'num', fill: BRAND.red, d: [BADGE.num] },
  { name: 'service', fill: '#fff', d: [BADGE.service] },
] as const

/**
 * The authentic round-dome badge of 38 Service on its teal plate (the website's own logo, file:
 * public/brand/38service-badge.svg). Each colour layer is its own stacked <svg> box with the full
 * view box, so the homepage intro can assemble the badge with transform/opacity animations that
 * run on the compositor (animating paths inside one SVG would repaint the whole logo on the main
 * thread every frame). Outside the intro it is simply the finished logo.
 */
export function Badge({ className = '', title }: { className?: string; title?: string }) {
  return (
    <div
      className={`relative aspect-[1160/748] bg-teal ${className}`}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {LAYERS.map((layer) => (
        <svg key={layer.name} viewBox={VIEWBOX} className={`badge-layer badge-${layer.name} absolute inset-0 h-full w-full`} aria-hidden="true" focusable="false">
          <g fill={layer.fill} fillRule="evenodd">
            {layer.d.map((d) => (
              <path key={d.slice(0, 24)} d={d} />
            ))}
          </g>
        </svg>
      ))}
    </div>
  )
}
