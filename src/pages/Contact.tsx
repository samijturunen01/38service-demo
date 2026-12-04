import { Accessibility, Clock, ExternalLink as ExternalIcon, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import { track } from '../core/analytics'
import { ClickToLoadEmbed } from '../core/media/ClickToLoadEmbed'
import { EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { site } from '../core/runtime'
import { HoursList, PageHero } from '../components/blocks'
import { ServiceForm } from '../components/ServiceForm'
import { FORM_ANCHOR } from '../components/ui'
import { company } from '../data/company'

export function Contact() {
  const b = site.business
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Etusivu', to: '/' }, { label: 'Yhteystiedot' }]}
        eyebrow="Kuurnankatu 13 · Joensuu"
        title="Yhteystiedot ja huoltopyyntö"
        lead={<p>Soita, lähetä sähköpostia tai jätä huoltopyyntö. Korjaamo on avoinna maanantaista perjantaihin kello 8–16.</p>}
      />

      <section aria-label="Yhteystiedot" className="relative z-10 mx-auto -mt-8 max-w-7xl px-5 sm:px-8">
        <ul className="grid gap-px overflow-hidden rounded-md bg-line shadow-[0_24px_50px_-30px_rgb(0_0_0/0.5)] md:grid-cols-2 xl:grid-cols-4">
          <li className="on-dark bg-race p-6 text-white">
            <Phone aria-hidden="true" className="size-6" />
            <h2 className="mt-4 font-display text-sm font-bold tracking-[0.16em] uppercase [font-stretch:88%]">Puhelin</h2>
            <PhoneLink phone={b.phone} location="contact_card" className="mt-1 block font-display text-[1.9rem] leading-tight font-extrabold [font-stretch:106%] hover:underline">
              {b.phone}
            </PhoneLink>
            <p className="mt-1 text-white">Nopein tapa sopia huollosta.</p>
          </li>
          <li className="bg-white p-6">
            <Mail aria-hidden="true" className="size-6 text-race" />
            <h2 className="mt-4 font-display text-sm font-bold tracking-[0.16em] text-steel uppercase [font-stretch:88%]">Sähköposti</h2>
            <EmailLink email={b.email} location="contact_card" className="mt-1 block text-lg font-semibold break-all underline decoration-race decoration-2 underline-offset-4" />
          </li>
          <li className="bg-white p-6">
            <MapPin aria-hidden="true" className="size-6 text-race" />
            <h2 className="mt-4 font-display text-sm font-bold tracking-[0.16em] text-steel uppercase [font-stretch:88%]">Käyntiosoite</h2>
            <address className="mt-1 text-lg font-semibold not-italic">
              {b.address.street}
              <br />
              {b.address.postalCode} {b.address.city}
            </address>
            <ExternalLink
              href={company.directionsUrl}
              className="text-link mt-2 inline-block"
              onClick={() => track('directions_click', { location: 'contact_card' })}
            >
              Katso reittiohjeet
            </ExternalLink>
          </li>
          <li className="bg-white p-6">
            <Clock aria-hidden="true" className="size-6 text-race" />
            <h2 className="mt-4 font-display text-sm font-bold tracking-[0.16em] text-steel uppercase [font-stretch:88%]">Aukioloajat</h2>
            <div className="mt-2">
              <HoursList />
            </div>
          </li>
        </ul>
      </section>

      <section id={FORM_ANCHOR} aria-label="Huoltopyyntö" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <ServiceForm />
      </section>

      <section id="kartta" aria-labelledby="kartta-title" className="on-dark bg-asphalt text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-14 lg:py-24">
          <div>
            <p className="eyebrow text-fog">Sijainti</p>
            <h2 id="kartta-title" className="display-md mt-4">
              Kartta ja reittiohjeet
            </h2>
            <p className="mt-5 text-fog">
              Löydät meidät osoitteesta {b.address.street}, {b.address.postalCode} {b.address.city}. Korjaamo toimii samassa rakennuksessa Harrasteosan kanssa.
            </p>
            <p className="mt-4 flex gap-3 text-fog">
              <Accessibility aria-hidden="true" className="mt-0.5 size-5 flex-none text-race" />
              Esteetön sisäänkäynti ja pysäköinti.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <ExternalLink
                href={company.directionsUrl}
                className="btn btn-race"
                onClick={() => track('directions_click', { location: 'contact_map' })}
              >
                <Navigation aria-hidden="true" className="size-5" />
                Katso reittiohjeet
              </ExternalLink>
              <ExternalLink href={company.mapsUrl} className="btn btn-line-light">
                <ExternalIcon aria-hidden="true" className="size-5" />
                Avaa Google Mapsissa
              </ExternalLink>
            </div>
          </div>
          <ClickToLoadEmbed
            title="Kartta: 38 Service, Kuurnankatu 13, Joensuu"
            src={company.mapEmbedUrl}
            buttonLabel="Näytä kartta"
            className="relative flex aspect-[4/3] flex-col items-center justify-center gap-5 overflow-hidden rounded-md bg-carbon p-6 sm:aspect-[16/10]"
            frameClassName="absolute inset-0 h-full w-full border-0"
            buttonClassName="btn btn-race relative z-10"
          >
            <ResponsiveImage
              name="kelkat-pihalla"
              alt=""
              sizes="(min-width: 1024px) 760px, 100vw"
              className="absolute inset-0"
              imgClassName="h-full w-full object-cover opacity-45"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-asphalt/90 to-asphalt/30" />
            <p className="relative z-10 max-w-xs text-center text-fog">
              <MapPin aria-hidden="true" className="mx-auto mb-2 size-8 text-race" />
              Kartta ladataan Google Mapsista vasta, kun avaat sen.
            </p>
          </ClickToLoadEmbed>
        </div>
      </section>

      <section aria-labelledby="yritystiedot-title" className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-8 md:grid-cols-[minmax(0,20rem)_1fr] md:gap-16">
          <h2 id="yritystiedot-title" className="display-md">
            Yritystiedot
          </h2>
          <dl className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-2.5">
            <dt className="text-steel">Yritys</dt>
            <dd className="font-semibold">{b.legalName}</dd>
            <dt className="text-steel">Y-tunnus</dt>
            <dd className="font-semibold">{b.businessId}</dd>
            <dt className="text-steel">Kelkkavuokraus</dt>
            <dd className="font-semibold">38 Rent (aputoiminimi)</dd>
            <dt className="text-steel">Facebook</dt>
            <dd>
              <ExternalLink href={company.facebook} className="text-link">
                facebook.com/38service
              </ExternalLink>
            </dd>
          </dl>
        </div>
      </section>
    </>
  )
}
