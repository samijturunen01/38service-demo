import { BRAND, WORDMARK } from './wordmark-paths'

/**
 * The authentic horizontal "38 SERVICE" wordmark (current website header logo). Decorative inside
 * a link that carries the accessible name (HomeLink adds "38 Service – etusivulle").
 */
export function Wordmark({ className, tone = 'ink' }: { className?: string; tone?: 'ink' | 'light' }) {
  return (
    <svg viewBox={`0 0 ${WORDMARK.width} ${WORDMARK.height}`} className={className} aria-hidden="true" focusable="false">
      <g fillRule="evenodd">
        <path fill={BRAND.red} d={WORDMARK.num} />
        <path fill={tone === 'ink' ? BRAND.ink : '#fff'} d={WORDMARK.word} />
      </g>
    </svg>
  )
}
