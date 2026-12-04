/**
 * Page-level building blocks shared by the subpages: page hero with breadcrumbs, FAQ accordion,
 * process steps, the closing call to action and the opening-hours list.
 */
import { Clock, MapPin, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { track } from '../core/analytics'
import { ExternalLink, PhoneLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { site } from '../core/runtime'
import { company } from '../data/company'
import type { Faq, ImageKey } from '../data/services'
import { BookLink, CallButton, Kerb } from './ui'

export interface Crumb {
  label: string
  to?: string
}

/** Visible breadcrumbs (the BreadcrumbList structured data comes from the route registry). */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Murupolku" className="text-[0.95rem] text-fog">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-2">
            {i > 0 ? (
              <span aria-hidden="true" className="h-[2px] w-3 -skew-x-[20deg] bg-race" />
            ) : null}
            {c.to ? (
              <Link to={c.to} className="underline-offset-4 hover:text-white hover:underline">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-white">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

/** Dark subpage hero: breadcrumbs, H1, lead, CTAs and an authentic photo. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  actions,
  aside,
}: {
  crumbs: Crumb[]
  eyebrow?: string
  title: ReactNode
  lead: ReactNode
  image?: ImageKey
  imageAlt?: string
  actions?: ReactNode
  aside?: ReactNode
}) {
  return (
    <section aria-labelledby="page-title" className="on-dark grid-lines relative overflow-hidden bg-asphalt text-white">
      <div
        className={`relative mx-auto grid max-w-7xl gap-10 px-5 pt-8 pb-14 sm:px-8 lg:items-center lg:gap-14 lg:pt-12 lg:pb-20 ${image ? 'lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]' : ''}`}
      >
        <div>
          <Breadcrumbs items={crumbs} />
          {eyebrow ? <p className="eyebrow mt-8 text-fog">{eyebrow}</p> : null}
          <h1 id="page-title" className={`display-lg ${eyebrow ? 'mt-4' : 'mt-8'} max-w-3xl`}>
            {title}
          </h1>
          <div className="lead mt-6 max-w-2xl text-fog">{lead}</div>
          {actions ? <div className="mt-8 flex flex-wrap gap-3">{actions}</div> : null}
          {aside}
        </div>
        {image ? (
          <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-carbon">
            <ResponsiveImage
              name={image}
              priority
              alt={imageAlt ?? ''}
              sizes="(min-width: 1280px) 560px, (min-width: 1024px) 44vw, 100vw"
              className="absolute inset-0"
              imgClassName="h-full w-full object-cover"
            />
            <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2 bg-race" />
          </div>
        ) : null}
      </div>
    </section>
  )
}

/** Native details/summary accordion: works without JavaScript and with the keyboard. */
export function FaqList({ items, headingId, title = 'Usein kysyttyä' }: { items: readonly Faq[]; headingId: string; title?: string }) {
  return (
    <section aria-labelledby={headingId} className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16">
        <div>
          <p className="eyebrow text-steel">Kysymykset</p>
          <h2 id={headingId} className="display-md mt-4">
            {title}
          </h2>
          <p className="mt-4 text-steel">
            Eikö vastausta löytynyt? Soita <PhoneLink phone={site.business.phone} location="faq" className="text-link whitespace-nowrap" />.
          </p>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {items.map((f) => (
            <details key={f.question} className="group">
              <summary className="flex min-h-16 list-none items-center justify-between gap-6 py-4 font-display text-[1.2rem] leading-snug font-bold [font-stretch:98%] [&::-webkit-details-marker]:hidden">
                {f.question}
                <Plus aria-hidden="true" className="size-6 flex-none text-race transition-transform duration-300 group-open:rotate-45" strokeWidth={2.4} />
              </summary>
              <div className="max-w-3xl pb-6 text-steel">
                <p>{f.answer}</p>
                {f.link ? (
                  <p className="mt-3">
                    <Link to={f.link.to} className="text-link text-ink">
                      {f.link.label}
                    </Link>
                  </p>
                ) : null}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Numbered steps, styled like lap counters. */
export function Steps({ items, tone = 'ink' }: { items: readonly { title: string; text: string }[]; tone?: 'ink' | 'light' }) {
  return (
    <ol className={`grid gap-px overflow-hidden rounded-md sm:grid-cols-2 ${items.length === 4 ? 'xl:grid-cols-4' : 'xl:grid-cols-3'} ${tone === 'light' ? 'bg-white/10' : 'bg-line'}`}>
      {items.map((s, i) => (
        <li key={s.title} data-reveal="" data-reveal-from="up" className={`relative p-6 sm:p-7 ${tone === 'light' ? 'bg-asphalt' : 'bg-white'}`} style={{ transitionDelay: `${i * 90}ms` }}>
          <span aria-hidden="true" className="font-display text-sm font-bold tracking-[0.16em] text-race uppercase [font-stretch:88%]">
            Vaihe {i + 1}/{items.length}
          </span>
          <h3 className={`mt-3 font-display text-[1.45rem] leading-tight font-extrabold ${tone === 'light' ? 'text-white' : 'text-ink'}`}>{s.title}</h3>
          <p className={`mt-2 ${tone === 'light' ? 'text-fog' : 'text-steel'}`}>{s.text}</p>
        </li>
      ))}
    </ol>
  )
}

export function HoursList({ tone = 'ink' }: { tone?: 'ink' | 'light' }) {
  return (
    <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5">
      {company.hours.map((h) => (
        <div key={h.short} className="contents">
          <dt className={tone === 'light' ? 'text-fog' : 'text-steel'}>{h.days}</dt>
          <dd className="font-semibold">{h.time}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Closing CTA band – the business-specific reason to get in touch now. */
export function ClosingCta({
  title = 'Laite huoltoon? Soita tai jätä huoltopyyntö.',
  text = 'Kerro laite ja tarve, niin sovitaan aika. Kun laite hajoaa yllättäen, autamme samana päivänä parhaamme mukaan.',
  samePage = false,
  ctaLabel = 'Varaa huolto',
  image = 'kelkat-pihalla',
  imageAlt = '38 Servicen ja Harrasteosan liikerakennus Kuurnankadulla Joensuussa, moottorikelkkoja pihalla',
}: {
  title?: string
  text?: string
  samePage?: boolean
  ctaLabel?: string
  image?: ImageKey
  imageAlt?: string
}) {
  const b = site.business
  return (
    <section aria-labelledby="cta-title" className="on-dark bg-asphalt text-white">
      <Kerb />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16 lg:py-24">
        <div>
          <h2 id="cta-title" className="display-lg">
            {title}
          </h2>
          <p className="lead mt-5 max-w-xl text-fog">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookLink location="closing_cta" samePage={samePage}>
              {ctaLabel}
            </BookLink>
            <CallButton location="closing_cta" className="btn btn-line-light" />
          </div>
          <div className="mt-10 grid gap-8 border-t border-white/10 pt-8 sm:grid-cols-2">
            <div className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-1 size-5 flex-none text-race" />
              <div>
                <p className="font-semibold">
                  {b.address.street}, {b.address.postalCode} {b.address.city}
                </p>
                <p className="mt-1 text-fog">Samassa rakennuksessa Harrasteosan kanssa.</p>
                <ExternalLink
                  href={company.directionsUrl}
                  className="text-link mt-2 inline-block"
                  onClick={() => track('directions_click', { location: 'closing_cta' })}
                >
                  Katso reittiohjeet
                </ExternalLink>
              </div>
            </div>
            <div className="flex gap-3">
              <Clock aria-hidden="true" className="mt-1 size-5 flex-none text-race" />
              <HoursList tone="light" />
            </div>
          </div>
        </div>
        <div className="relative aspect-[4/3] self-center overflow-hidden rounded-md bg-carbon lg:aspect-[5/4]">
          <ResponsiveImage
            name={image}
            alt={imageAlt}
            sizes="(min-width: 1280px) 540px, (min-width: 1024px) 42vw, 100vw"
            className="absolute inset-0"
            imgClassName="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}
