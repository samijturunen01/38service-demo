import { Gauge } from 'lucide-react'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { ClosingCta, FaqList, PageHero } from '../components/blocks'
import { ReviewQuote, ReviewSource } from '../components/Reviews'
import { ServiceForm } from '../components/ServiceForm'
import { BookLink, CallButton, FORM_ANCHOR } from '../components/ui'
import { rental } from '../data/seasonal'

export function Rental() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Etusivu', to: '/' }, { label: 'Kelkkavuokraus' }]}
        eyebrow={`${rental.brand} · Joensuu`}
        title="Moottorikelkan vuokraus Joensuussa"
        lead={
          <p>
            Vuokraa Lynx-moottorikelkka vuorokaudeksi, viikonlopuksi tai koko viikoksi. Kelkkavuokrausta hoitaa {rental.brand}, 38 Service Oy:n vuokrapalvelu.
          </p>
        }
        image="vuokrakelkat-lumella"
        imageAlt="Kaksi punaista Lynx-vuokrakelkkaa lumella liikerakennuksen edessä"
        actions={
          <>
            <BookLink location="rental_hero" samePage>
              Kysy saatavuutta
            </BookLink>
            <CallButton location="rental_hero" className="btn btn-line-light" />
          </>
        }
      />

      <section aria-labelledby="hinnat-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="eyebrow text-steel">Vuokrahinnat</p>
            <h2 id="hinnat-title" className="display-lg mt-4">
              Hinnat
            </h2>
            <dl className="mt-8 divide-y divide-white/10 overflow-hidden rounded-md bg-asphalt text-white">
              {rental.prices.map((p, i) => (
                <div key={p.label} className="flex items-baseline justify-between gap-4 px-5 py-5 sm:gap-6 sm:px-6">
                  <dt className="font-display text-lg font-bold tracking-wide uppercase [font-stretch:90%]">{p.label}</dt>
                  <dd className={`font-display text-3xl font-extrabold whitespace-nowrap [font-stretch:110%] sm:text-4xl ${i === 0 ? 'text-race' : ''}`}>{p.price}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 flex items-center gap-3 text-steel">
              <Gauge aria-hidden="true" className="size-5 text-race" />
              {rental.limit}.
            </p>
            <p className="mt-2 text-steel">Varaukset ja saatavuus vahvistetaan aina erikseen.</p>
          </div>
          <div>
            <p className="eyebrow text-steel">Vuokrakelkat</p>
            <h2 className="display-lg mt-4">Lynx-kelkat</h2>
            <ul className="mt-8 space-y-3">
              {rental.fleet.map((k) => (
                <li key={k.name} className="flex items-baseline justify-between gap-4 rounded-md bg-white px-5 py-4 ring-1 ring-line">
                  <span className="font-display text-xl font-bold">{k.name}</span>
                  <span className="text-steel">vm. {k.year}</span>
                </li>
              ))}
            </ul>
            <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-md bg-chalk">
              <ResponsiveImage
                name="lynx-vuokrakelkka"
                alt="Punainen Lynx-moottorikelkka korjaamon ovella"
                sizes="(min-width: 1024px) 560px, 100vw"
                className="absolute inset-0"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="kokemus-title" className="bg-chalk">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16">
          <div>
            <p className="eyebrow text-steel">Google-arvostelu</p>
            <h2 id="kokemus-title" className="display-md mt-4">
              Vuokraajan kokemus
            </h2>
            <ReviewSource className="mt-4" />
          </div>
          <ReviewQuote id="es" size="lg" />
        </div>
      </section>

      <FaqList items={rental.faq} headingId="ukk-title" />

      <section id={FORM_ANCHOR} aria-label="Vuokrauspyyntö" className="border-t border-line bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <ServiceForm
            initialValues={{ asia: 'kelkkavuokraus' }}
            heading="Kysy kelkan saatavuutta"
            submitLabel="Lähetä kysely"
            intro="Kerro toivottu vuokra-aika, niin kerromme kelkkojen saatavuuden. Tähdellä (*) merkityt kohdat ovat pakollisia."
          />
        </div>
      </section>

      <ClosingCta
        samePage
        ctaLabel="Kysy saatavuutta"
        title="Lumille omalla porukalla?"
        text="Kysy vapaita kelkkoja puhelimitse tai lomakkeella. Huollamme myös omasi."
        image="kelkat-pihalla"
      />
    </>
  )
}
