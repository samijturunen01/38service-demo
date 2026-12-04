import { Link } from 'react-router'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { site } from '../core/runtime'
import { ClosingCta, PageHero } from '../components/blocks'
import { ReviewQuote, ReviewSource } from '../components/Reviews'
import { Arrow, BookLink, CallButton, PitBoard, SectionHead, TagList } from '../components/ui'
import { company } from '../data/company'

const values = [
  { title: 'Tarkkuus', text: 'Varikoilta opittu tarkkuus ja täsmällisyys ovat yrityksen kulmakiviä.' },
  { title: 'Kaikki merkit', text: 'Huollamme ja korjaamme kaikki merkit – laitteen tarpeiden mukaan.' },
  { title: 'Kuin omia', text: 'Huollamme laitteet kuin ne olisivat omiamme.' },
]

export function Company() {
  const b = site.business
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Etusivu', to: '/' }, { label: 'Yritys' }]}
        eyebrow={`Vuodesta ${company.activeSince}`}
        title="Varikolta korjaamolle"
        lead={
          <p>
            38 Service on moottoriurheilun monitaitajan {company.founder}n perustama pienkoneiden ja iskunvaimentimien huolto- ja korjausliike Joensuussa.
          </p>
        }
        image="huollon-vastaanotto"
        imageAlt="Huollon vastaanottotiski 38 Service -logoineen korjaamon myymälässä"
        actions={
          <>
            <BookLink location="company_hero" />
            <CallButton location="company_hero" className="btn btn-line-light" />
          </>
        }
      />

      <section aria-labelledby="tarina-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <p className="eyebrow text-steel">Perustaja</p>
            <h2 id="tarina-title" className="display-lg mt-4">
              {company.founder}: 20 vuotta kansainvälisellä huipulla
            </h2>
            <div className="lead mt-6 space-y-5 text-steel">
              <p>
                {company.founder} on tullut tunnetuksi road racingin parista, jossa hän on kilpaillut kansainvälisellä huipulla 20 vuotta. Moottoriurheilun
                monitaitajana hän on kilpaillut myös muun muassa moottorikelkoilla, jääradoilla, karting-radoilla ja endurossa.
              </p>
              <p className="border-l-4 border-race pl-5 text-ink">Varikoilta opittu tarkkuus ja täsmällisyys ovatkin yksi yrityksen kulmakivistä.</p>
              <p>
                Korjaamo huoltaa moottoripyörät, moottorikelkat, mönkijät, perämoottorit, veneet ja vesijetit. Teemme perushuollot, vakuutusyhtiöiden
                kolarikorjaukset sekä moottori- ja viritystyöt, ja iskunvaimennuksen huollot ja muutostyöt ovat erikoisosaamistamme. Rakennamme myös
                moottoripyöriä ja kelkkoja kilpailukäyttöön asiakkaille sopimuksen mukaan.
              </p>
            </div>
          </div>
          <div className="space-y-5">
            <PitBoard
              items={[
                { value: '20 v', label: 'Road racing' },
                { value: String(company.activeSince), label: 'Yrittäjänä' },
                { value: '80', label: 'Google-arvostelua' },
              ]}
            />
            <p className="text-[0.95rem] text-steel">
              Google-arvio {company.google.rating} / 5, {company.google.count} arvostelua (tarkistettu {company.google.checked}).
            </p>
            <div className="relative aspect-square overflow-hidden rounded-md bg-chalk">
              <ResponsiveImage
                name="kahvikuppi"
                alt="38 Service -logolla painettu kahvikuppi"
                sizes="(min-width: 1024px) 520px, 100vw"
                className="absolute inset-0"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="arvot-title" className="on-dark bg-asphalt text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <SectionHead id="arvot-title" eyebrow="Toimintatapa" title="Huollamme laitteet kuin ne olisivat omiamme" tone="light" />
          <ul className="mt-10 grid gap-px overflow-hidden rounded-md bg-white/10 md:grid-cols-3">
            {values.map((v, i) => (
              <li key={v.title} data-reveal="" data-reveal-from="up" className="bg-asphalt p-7" style={{ transitionDelay: `${i * 90}ms` }}>
                <span aria-hidden="true" className="font-display text-5xl font-extrabold text-race [font-stretch:112%]">
                  0{i + 1}
                </span>
                <h3 className="mt-4 font-display text-[1.6rem] font-extrabold">{v.title}</h3>
                <p className="mt-2 text-fog">{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="tilat-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center lg:gap-16">
          <div>
            <p className="eyebrow text-steel">Tilat</p>
            <h2 id="tilat-title" className="display-lg mt-4">
              Kuurnankatu 13, Joensuu
            </h2>
            <p className="lead mt-6 text-steel">
              Korjaamo toimii samassa rakennuksessa Harrasteosan kanssa. Rakennukseen on esteetön sisäänkäynti ja pysäköinti.
            </p>
            <p className="mt-8">
              <Link to="/yhteystiedot#kartta" className="btn btn-line">
                Kartta ja reittiohjeet
                <Arrow />
              </Link>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-md bg-chalk">
              <ResponsiveImage
                name="kelkat-pihalla"
                alt="Liikerakennus Kuurnankadulla, moottorikelkkoja pihalla"
                sizes="(min-width: 1024px) 640px, 100vw"
                className="absolute inset-0"
                imgClassName="h-full w-full object-cover"
              />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-chalk">
              <ResponsiveImage name="mp-nostimet-rivi" alt="Moottoripyöriä huoltonostimilla korjaamossa" sizes="(min-width: 1024px) 320px, 50vw" className="absolute inset-0" imgClassName="h-full w-full object-cover" />
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-chalk">
              <ResponsiveImage name="huoltoauto" alt="38 Servicen teippaama huoltoauto liikerakennuksen edessä" sizes="(min-width: 1024px) 320px, 50vw" className="absolute inset-0" imgClassName="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="koulutus-title" className="bg-chalk">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16 lg:py-20">
          <div>
            <h2 id="koulutus-title" className="display-md">
              Merkkikoulutukset
            </h2>
            <p className="mt-4 text-steel">Valmistajien merkkikoulutukset näille merkeille:</p>
            <div className="mt-6">
              <TagList items={company.trainings} />
            </div>
            <dl className="mt-10 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-[0.98rem]">
              <dt className="text-steel">Yritys</dt>
              <dd className="font-semibold">{b.legalName}</dd>
              <dt className="text-steel">Y-tunnus</dt>
              <dd className="font-semibold">{b.businessId}</dd>
              <dt className="text-steel">Aputoiminimi</dt>
              <dd className="font-semibold">38 Rent (kelkkavuokraus)</dd>
            </dl>
          </div>
          <div>
            <ReviewQuote id="mikko" size="lg" className="" />
            <ReviewSource className="mt-4" />
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  )
}
