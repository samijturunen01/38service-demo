import { BADGE } from './badge-paths'
import { BRAND } from './wordmark-paths'

/**
 * The authentic round-dome badge of 38 Service on its teal plate. Each colour layer is its own
 * element (badge-dome, badge-moto, badge-num, badge-service) so the homepage intro can assemble
 * it; outside the intro it is simply the finished logo. The speed lines exist only for the intro
 * (transparent otherwise).
 */
export function Badge({ className, title, id = 'badge' }: { className?: string; title?: string; id?: string }) {
  const titleId = `${id}-title`
  return (
    <svg
      viewBox="-40 -40 1160 748"
      className={className}
      role={title ? 'img' : undefined}
      aria-labelledby={title ? titleId : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title id={titleId}>{title}</title> : null}
      <rect x="-40" y="-40" width="1160" height="748" fill={BRAND.teal} />
      <g fillRule="evenodd">
        <path className="badge-part badge-dome" fill="#fff" d={BADGE.dome} />
        <path className="badge-part badge-moto" fill={BRAND.ink} d={BADGE.moto} />
        <g className="badge-part badge-speed" fill={BRAND.red}>
          <path d="M70 236h170l-12 22H58z" />
          <path d="M30 300h196l-12 22H18z" />
          <path d="M84 364h126l-12 22H72z" />
        </g>
        <path className="badge-part badge-num" fill={BRAND.red} d={BADGE.num} />
        <path className="badge-part badge-service" fill="#fff" d={BADGE.service} />
      </g>
    </svg>
  )
}
