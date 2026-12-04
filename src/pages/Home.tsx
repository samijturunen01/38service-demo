import { CalendarClock, Snowflake, Truck } from 'lucide-react'
import { Link } from 'react-router'
import { ctaClick } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { ClosingCta, Steps } from '../components/blocks'
import { HomeHero } from '../components/home/HomeHero'
import { TimingTower } from '../components/home/TimingTower'
import { ReviewsBlock } from '../components/Reviews'
import { Arrow, PitBoard, SectionHead, TagList } from '../components/ui'
import { company } from '../data/company'
import { rental, winterStorage } from '../data/seasonal'

const process = [
  { title: 'Ota yhteyttä', text: 'Soita, lähetä sähköpostia tai huoltopyyntö. Kerro laite ja mitä sille pitäisi tehdä.' },
  { title: 'Sovitaan aika', text: 'Sovitaan, milloin laite tuodaan korjaamolle osoitteeseen Kuurnankatu 13.' },
  { title: 'Huolto ja korjaus', text: 'Työ tehdään laitteen huolto-ohjelman ja sovitun tarpeen mukaan.' },
  { title: 'Nouto', text: 'Haet laitteen, ja kerromme, mitä sille tehtiin.' },
]

export function Home() {
  return (
    <>
      <HomeHero />

      <section id="palvelut" aria-labelledby="palvelut-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <SectionHead
          id="palvelut-title"
          eyebrow="Palvelut"
          title="Mikä laite tarvitsee huoltoa?"
          intro="Valitse laite tai palvelu: näet, mitä teemme, ja pääset suoraan pyytämään huoltoaikaa."
        />
        <div className="mt-10 lg:mt-12">
          <TimingTower />
        </div>
      </section>

      <section aria-labelledby="kausi-title" className="bg-chalk">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <SectionHead id="kausi-title" eyebrow="Kausipalvelut" title="Talveksi talteen – tai kelkalla lumille" />
          <div className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_1fr]">
            <article data-reveal="" className="on-dark relative flex flex-col overflow-hidden rounded-md bg-teal text-white">
              <div className="relative aspect-[16/9] overflow-hidden">
                <ResponsiveImage
                  name="talvisailytys-halli"
                  alt="Moottoripyöriä riveissä talvisäilytyshallissa"
                  sizes="(min-width: 1280px) 650px, (min-width: 1024px) 52vw, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
                  className="absolute inset-0"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <h3 className="font-display text-[2rem] leading-none font-extrabold">Moottoripyörän talvisäilytys</h3>
                  <p className="font-display text-5xl leading-none font-extrabold [font-stretch:112%]">{winterStorage.price}</p>
                </div>
                <ul className="mt-6 grid gap-x-8 gap-y-2 text-white/90 sm:grid-cols-2">
                  <li className="flex gap-3">
                    <CalendarClock aria-hidden="true" className="mt-0.5 size-5 flex-none" />
                    Syksyllä pesu, akun lataus ja lisäaine
                  </li>
                  <li className="flex gap-3">
                    <Snowflake aria-hidden="true" className="mt-0.5 size-5 flex-none" />
                    Keväällä käyttöönottotarkastus
                  </li>
                  <li className="flex gap-3 sm:col-span-2">
                    <Truck aria-hidden="true" className="mt-0.5 size-5 flex-none" />
                    {winterStorage.pickup}
                  </li>
                </ul>
                <div className="mt-8">
                  <Link to="/talvisailytys" className="btn btn-ink" onClick={ctaClick('home_season', 'talvisailytys')}>
                    Talvisäilytyksen sisältö
                    <Arrow />
                  </Link>
                </div>
              </div>
            </article>

            <article data-reveal="" className="on-dark relative flex flex-col overflow-hidden rounded-md bg-asphalt text-white sm:min-h-[26rem] sm:justify-end">
              <div className="relative aspect-[16/10] sm:absolute sm:inset-0 sm:aspect-auto">
                <ResponsiveImage
                  name="vuokrakelkat-lumella"
                  alt="Kaksi punaista Lynx-vuokrakelkkaa lumella liikerakennuksen edessä"
                  sizes="(min-width: 1280px) 560px, (min-width: 1024px) 46vw, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
                  className="absolute inset-0"
                  imgClassName="h-full w-full object-cover object-[50%_80%]"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 hidden bg-gradient-to-t from-asphalt via-asphalt/80 via-40% to-asphalt/0 to-80% sm:block"
              />
              <div className="relative p-6 sm:p-8">
                <p className="eyebrow text-fog">{rental.brand}</p>
                <h3 className="mt-3 font-display text-[2rem] leading-none font-extrabold">Moottorikelkan vuokraus</h3>
                <p className="mt-3 text-fog">
                  Lynx-kelkat vuorokaudeksi, viikonlopuksi tai viikoksi. Alkaen <strong className="whitespace-nowrap text-white">{rental.prices[0].price} / vrk</strong>.
                </p>
                <div className="mt-6">
                  <Link to="/kelkkavuokraus" className="btn btn-race" onClick={ctaClick('home_season', 'kelkkavuokraus')}>
                    Vuokrahinnat ja kelkat
                    <Arrow />
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="varikko-title" className="on-dark grid-lines relative overflow-hidden bg-asphalt text-white">
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:items-center lg:gap-16 lg:py-24">
          <div>
            <p className="eyebrow text-fog">Varikolta korjaamolle</p>
            <h2 id="varikko-title" className="display-lg mt-4">
              20 vuotta road racingin kansainvälisellä huipulla
            </h2>
            <div className="lead mt-6 space-y-4 text-fog">
              <p>
                38 Servicen on perustanut moottoriurheilun monitaitaja {company.founder}. Hän on kilpaillut road racingissa kansainvälisellä huipulla 20 vuotta.
              </p>
              <p className="border-l-4 border-race pl-5 text-white">Varikoilta opittu tarkkuus ja täsmällisyys ovatkin yksi yrityksen kulmakivistä.</p>
            </div>
            <PitBoard
              className="mt-10 sm:grid-cols-3"
              items={[
                { value: '20 v', label: 'Road racing' },
                { value: String(company.activeSince), label: 'Korjaamo Joensuussa' },
                { value: `${company.google.rating}/5`, label: `${company.google.count} Google-arvostelua` },
              ]}
            />
            <p className="mt-8">
              <Link to="/yritys" className="btn btn-line-light">
                Tutustu yritykseen
                <Arrow />
              </Link>
            </p>
          </div>
          <figure data-reveal="" className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-carbon sm:aspect-[4/3] lg:aspect-[4/5]">
              <ResponsiveImage
                name="huollon-vastaanotto"
                alt="Huollon vastaanottotiski 38 Service -logoineen korjaamon myymälässä"
                sizes="(min-width: 1280px) 540px, (min-width: 1024px) 44vw, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
                className="absolute inset-0"
                imgClassName="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 text-[0.95rem] text-fog">Huollon vastaanotto, Kuurnankatu 13.</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="merkit-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16">
          <div>
            <p className="eyebrow text-steel">Kaikki merkit</p>
            <h2 id="merkit-title" className="display-md mt-4">
              Merkkikoulutukset
            </h2>
          </div>
          <div>
            <p className="lead text-steel">Huollamme ja korjaamme kaikki merkit. Lisäksi meillä on valmistajien merkkikoulutukset näille merkeille:</p>
            <div className="mt-6">
              <TagList items={company.trainings} />
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="prosessi-title" className="border-t border-line">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <SectionHead id="prosessi-title" eyebrow="Huollon kulku" title="Näin huolto etenee" intro="Aikataulu sovitaan aina laitteen ja tarpeen mukaan." />
          <div className="mt-10">
            <Steps items={process} />
          </div>
        </div>
      </section>

      <div id="arvostelut">
        <ReviewsBlock ids={['ari', 'hanna', 'jukka', 'onni']} heading="Asiakkaiden kokemuksia" headingId="arvostelut-title" />
      </div>

      <ClosingCta />
    </>
  )
}
