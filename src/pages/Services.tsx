import { Link } from 'react-router'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { ClosingCta, PageHero } from '../components/blocks'
import { BookLink, CallButton, SectionHead, TagList } from '../components/ui'
import { company } from '../data/company'
import { rental, winterStorage } from '../data/seasonal'
import { services, type ImageKey } from '../data/services'

interface Row {
  path: string
  name: string
  text: string
  gap: string
  image: ImageKey
  alt: string
}

const workshop: Row[] = services.map((s) => ({ path: s.path, name: s.name, text: s.teaser, gap: s.gap, image: s.hero.image, alt: s.hero.alt }))
const seasonal: Row[] = [
  {
    path: '/talvisailytys',
    name: 'Moottoripyörän talvisäilytys',
    text: `Säilytys syys- ja kevätpalveluineen ${winterStorage.price}. ${winterStorage.pickup}`,
    gap: winterStorage.price,
    image: 'talvisailytys-halli',
    alt: 'Moottoripyöriä talvisäilytyshallissa',
  },
  {
    path: '/kelkkavuokraus',
    name: 'Moottorikelkan vuokraus',
    text: `${rental.brand}: Lynx-kelkat vuorokaudeksi, viikonlopuksi tai viikoksi.`,
    gap: `${rental.prices[0].price} / vrk`,
    image: 'lynx-vuokrakelkka',
    alt: 'Punainen Lynx-vuokrakelkka korjaamon ovella',
  },
]

function ServiceRows({ rows, start = 1 }: { rows: Row[]; start?: number }) {
  return (
    <ol className="divide-y divide-line border-y border-line">
      {rows.map((r, i) => (
        <li key={r.path} data-reveal="">
          <Link
            to={r.path}
            className="group grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-4 py-6 sm:grid-cols-[auto_1fr_auto] lg:grid-cols-[4rem_minmax(0,1fr)_11rem_12rem] lg:gap-x-8"
          >
            <span
              aria-hidden="true"
              className="grid h-11 w-13 -skew-x-[11deg] place-items-center rounded-sm bg-ink font-display text-lg font-extrabold text-white transition-colors group-hover:bg-race"
            >
              <span className="skew-x-[11deg]">{start + i}</span>
            </span>
            <span className="min-w-0">
              <span className="block font-display text-[1.55rem] leading-tight font-extrabold transition-colors group-hover:text-race sm:text-[1.8rem]">{r.name}</span>
              <span className="mt-1.5 block text-steel">{r.text}</span>
            </span>
            <span className="col-start-2 font-display text-sm font-bold tracking-[0.12em] text-steel uppercase [font-stretch:88%] sm:col-start-auto lg:text-right">
              {r.gap}
            </span>
            <span className="relative hidden aspect-[4/3] overflow-hidden rounded-sm bg-chalk lg:block">
              <ResponsiveImage name={r.image} alt="" sizes="192px" className="absolute inset-0" imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  )
}

export function Services() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Etusivu', to: '/' }, { label: 'Palvelut' }]}
        eyebrow="Kaikki merkit · Joensuu"
        title="Huolto, korjaus ja varaosat moottoripyörille, kelkoille ja vesille"
        lead={
          <p>
            Perushuollot, säädöt ja korjaukset asiakkaan tarpeiden mukaan – moottoripyöristä ja moottorikelkoista mönkijöihin, perämoottoreihin ja vesijetteihin.
            Iskunvaimennuksen huollot ja muutostyöt ovat erikoisosaamistamme.
          </p>
        }
        image="mp-halli"
        imageAlt="Moottoripyöriä 38 Servicen korjaamohallissa"
        actions={
          <>
            <BookLink location="services_hero" />
            <CallButton location="services_hero" className="btn btn-line-light" />
          </>
        }
      />

      <section aria-labelledby="korjaamo-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <SectionHead id="korjaamo-title" eyebrow="Korjaamo" title="Korjaamopalvelut" />
        <div className="mt-10">
          <ServiceRows rows={workshop} />
        </div>
      </section>

      <section aria-labelledby="kausi-title" className="bg-chalk">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <SectionHead id="kausi-title" eyebrow="Kausipalvelut" title="Talvisäilytys ja kelkkavuokraus" />
          <div className="mt-10">
            <ServiceRows rows={seasonal} start={workshop.length + 1} />
          </div>
        </div>
      </section>

      <section aria-labelledby="merkit-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16">
          <h2 id="merkit-title" className="display-md">
            Merkkikoulutukset
          </h2>
          <div>
            <p className="lead text-steel">Huollamme ja korjaamme kaikki merkit. Valmistajien merkkikoulutukset meillä on näille merkeille:</p>
            <div className="mt-6">
              <TagList items={company.trainings} />
            </div>
            <p className="mt-8">
              <Link to="/yritys" className="text-link">
                Lue, kuka huoltaa laitteesi
              </Link>
            </p>
          </div>
        </div>
      </section>

      <ClosingCta />
    </>
  )
}
