/**
 * Genuine Google reviews (src/data/reviews.ts) – always shown together with the true average, the
 * total count, the check date, the source statement and a link to all reviews (Master Prompt §6).
 */
import { ExternalLink as ExternalIcon } from 'lucide-react'
import { ExternalLink } from '../core/media/links'
import { company } from '../data/company'
import { reviews, type ReviewId } from '../data/reviews'
import { Stars } from './ui'

const g = company.google

export function GoogleRating({ tone = 'ink', compact = false }: { tone?: 'ink' | 'light'; compact?: boolean }) {
  const muted = tone === 'light' ? 'text-fog' : 'text-steel'
  return (
    <div data-google-rating="">
      <p className="flex items-end gap-3">
        <span className={`font-display font-extrabold leading-none [font-stretch:112%] ${compact ? 'text-5xl' : 'text-7xl'}`}>{g.rating}</span>
        <span className="pb-1.5">
          <Stars count={5} className={compact ? 'size-4' : 'size-5'} />
          <span className={`block text-sm ${muted}`}>/ 5 Googlessa</span>
        </span>
      </p>
      <p className={`mt-3 text-[0.95rem] ${muted}`}>
        Keskiarvo {g.count} Google-arvostelusta, tarkistettu {g.checked}.
      </p>
      <p className={`mt-1 text-[0.95rem] ${muted}`}>Arvostelut on poimittu sellaisinaan yrityksen Google-profiilista.</p>
      <p className="mt-4">
        <ExternalLink href={g.reviewsUrl} className="text-link inline-flex items-center gap-1.5">
          Lue kaikki arvostelut Googlessa
          <ExternalIcon aria-hidden="true" className="size-4" />
        </ExternalLink>
      </p>
    </div>
  )
}

/** One verbatim review. `className` defaults to h-full (equal-height cards in a grid); pass '' when text follows the quote. */
export function ReviewQuote({
  id,
  size = 'md',
  tone = 'ink',
  className = 'h-full',
}: {
  id: ReviewId
  size?: 'lg' | 'md'
  tone?: 'ink' | 'light'
  className?: string
}) {
  const r = reviews[id]
  return (
    <figure className={`flex flex-col rounded-md p-6 sm:p-7 ${className} ${tone === 'light' ? 'bg-carbon text-white' : 'bg-white text-ink shadow-[0_1px_0_rgb(0_0_0/0.06)] ring-1 ring-line'}`}>
      <Stars count={r.stars} />
      <blockquote className={`mt-4 flex-1 ${size === 'lg' ? 'text-xl leading-relaxed sm:text-2xl' : 'text-[1.0625rem]'}`}>
        <p>”{r.text}”</p>
      </blockquote>
      <figcaption className="mt-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-display text-lg font-bold">{r.name}</span>
        <span className={`text-sm ${tone === 'light' ? 'text-fog' : 'text-steel'}`}>Google-arvostelu</span>
      </figcaption>
    </figure>
  )
}

/** One-paragraph source statement for a single quote shown outside ReviewsBlock. */
export function ReviewSource({ className = '' }: { className?: string }) {
  return (
    <p className={`text-[0.95rem] text-steel ${className}`}>
      Yrityksen Google-arvio on {g.rating} / 5 ({g.count} arvostelua, tarkistettu {g.checked}). Arvostelu on poimittu sellaisenaan yrityksen
      Google-profiilista.{' '}
      <ExternalLink href={g.reviewsUrl} className="text-link text-ink">
        Lue kaikki arvostelut
      </ExternalLink>
    </p>
  )
}

/** Rating summary + quotes; used on the home page and service pages. */
export function ReviewsBlock({ ids, heading = 'Asiakkaiden kokemuksia', headingId }: { ids: ReviewId[]; heading?: string; headingId: string }) {
  return (
    <section aria-labelledby={headingId} className="bg-chalk">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16 lg:py-24">
        <div>
          <p className="eyebrow text-steel">Google-arvostelut</p>
          <h2 id={headingId} className="display-md mt-4">
            {heading}
          </h2>
          <div className="mt-8">
            <GoogleRating compact />
          </div>
        </div>
        {ids.length ? (
          <ul className={`grid gap-5 ${ids.length > 1 ? 'md:grid-cols-2' : ''}`}>
            {ids.map((id, i) => (
              <li key={id} className={ids.length === 3 && i === 0 ? 'md:col-span-2' : ''}>
                <ReviewQuote id={id} size={ids.length === 1 || (ids.length === 3 && i === 0) ? 'lg' : 'md'} />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  )
}
