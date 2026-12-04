/**
 * Small shared building blocks of the 38 Service design: CTA links, stars, section headings,
 * pit boards and the kerb divider.
 */
import { ArrowRight, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { ctaClick, PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'

export const FORM_ANCHOR = 'huoltopyynto'
export const CONTACT_FORM = `/yhteystiedot#${FORM_ANCHOR}`

export function Arrow({ className = 'size-5' }: { className?: string }) {
  return <ArrowRight aria-hidden="true" className={`arrow ${className}`} strokeWidth={2.4} />
}

/** "Varaa huolto" – to the form on this page when it has one, otherwise to the contact page. */
export function BookLink({
  children = 'Varaa huolto',
  className = 'btn btn-race',
  location,
  samePage = false,
}: {
  children?: ReactNode
  className?: string
  location: string
  samePage?: boolean
}) {
  const { pathname } = useLocation()
  const to = samePage ? `${pathname}#${FORM_ANCHOR}` : CONTACT_FORM
  return (
    <Link to={to} className={className} onClick={ctaClick(location, 'varaa_huolto')}>
      {children}
      <Arrow />
    </Link>
  )
}

/** Click-to-call button with the number visible (also the accessible name). */
export function CallButton({ className = 'btn btn-line', location, label }: { className?: string; location: string; label?: string }) {
  return (
    <PhoneLink phone={site.business.phone} location={location} className={className}>
      <Phone aria-hidden="true" className="size-5" strokeWidth={2.2} />
      {label ?? `Soita ${site.business.phone}`}
    </PhoneLink>
  )
}

export function Stars({ count = 5, className = 'size-4' }: { count?: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5 text-race" role="img" aria-label={`${count} / 5 tähteä`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className={className} aria-hidden="true" fill={i < count ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.4">
          <path d="M10 1.6l2.5 5.4 5.9.7-4.4 4 1.2 5.8L10 14.6l-5.2 2.9L6 11.7l-4.4-4 5.9-.7z" />
        </svg>
      ))}
    </span>
  )
}

export function SectionHead({
  eyebrow,
  title,
  intro,
  id,
  tone = 'ink',
  className = '',
}: {
  eyebrow?: string
  title: ReactNode
  intro?: ReactNode
  id?: string
  tone?: 'ink' | 'light'
  className?: string
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow ? <p className={`eyebrow ${tone === 'light' ? 'text-fog' : 'text-steel'}`}>{eyebrow}</p> : null}
      <h2 id={id} className={`display-lg mt-4 ${tone === 'light' ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {intro ? <div className={`lead mt-5 ${tone === 'light' ? 'text-fog' : 'text-steel'}`}>{intro}</div> : null}
    </div>
  )
}

/** Pit board – the signal board held over the pit wall, here for verified key facts. */
export function PitBoard({ items, className = '' }: { items: { value: string; label: string }[]; className?: string }) {
  return (
    <dl className={`grid gap-px overflow-hidden rounded-md bg-graphite ${className}`}>
      {items.map((item, i) => (
        <div key={item.label} className="flex flex-col-reverse justify-end gap-1 bg-asphalt px-5 py-4">
          <dt className="font-display text-[0.8rem] leading-snug font-semibold tracking-[0.12em] text-fog uppercase [font-stretch:88%]">{item.label}</dt>
          <dd className={`font-display text-3xl font-extrabold tracking-tight whitespace-nowrap [font-stretch:108%] ${i === 0 ? 'text-race' : 'text-white'}`}>{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Kerb({ className = '' }: { className?: string }) {
  return <div aria-hidden="true" className={`kerb ${className}`} />
}

/** A comma-free list of names rendered as slanted tags (brands, trainings, suppliers). */
export function TagList({ items, tone = 'ink' }: { items: readonly string[]; tone?: 'ink' | 'light' }) {
  return (
    <ul className="flex flex-wrap gap-2.5">
      {items.map((item) => (
        <li
          key={item}
          className={`rounded-sm border px-3 py-1.5 font-display text-[0.95rem] font-semibold tracking-wide [font-stretch:92%] ${
            tone === 'light' ? 'border-white/25 text-white' : 'border-ink/20 bg-white text-ink'
          }`}
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
