import { Leaf, Snowflake, Truck } from 'lucide-react'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { ClosingCta, FaqList, PageHero } from '../components/blocks'
import { ServiceForm } from '../components/ServiceForm'
import { BookLink, CallButton, FORM_ANCHOR } from '../components/ui'
import { winterStorage } from '../data/seasonal'

export function WinterStorage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: 'Etusivu', to: '/' }, { label: 'Talvisäilytys' }]}
        eyebrow="Moottoripyörät · Joensuu"
        title="Moottoripyörän talvisäilytys huoltoineen"
        lead={
          <p>
            Pyörä talveksi sisätiloihin talteen – ja keväällä valmiina ajoon. Talvisäilytykseen kuuluvat syksyn ja kevään palvelut, ja noudamme pyörän tarvittaessa
            kotipihastasi ilmaiseksi.
          </p>
        }
        image="talvisailytys-halli"
        imageAlt="Moottoripyöriä riveissä 38 Servicen talvisäilytyshallissa"
        actions={
          <>
            <BookLink location="storage_hero" samePage>
              Varaa talvipaikka
            </BookLink>
            <CallButton location="storage_hero" className="btn btn-line-light" />
          </>
        }
        aside={
          <p className="mt-8 inline-flex items-baseline gap-3 rounded-md bg-teal px-5 py-3">
            <span className="font-display text-4xl font-extrabold [font-stretch:112%]">{winterStorage.price}</span>
            <span className="text-white/90">talvisäilytys syys- ja kevätpalveluineen</span>
          </p>
        }
      />

      <section aria-labelledby="sisalto-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <p className="eyebrow text-steel">Mitä hintaan kuuluu</p>
        <h2 id="sisalto-title" className="display-lg mt-4 max-w-3xl">
          Syksyllä talteen, keväällä tien päälle
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {[
            { title: 'Syksyllä', icon: Leaf, items: winterStorage.autumn },
            { title: 'Keväällä', icon: Snowflake, items: winterStorage.spring },
          ].map((season) => (
            <div key={season.title} data-reveal="" className="rounded-md bg-white p-6 ring-1 ring-line sm:p-8">
              <h3 className="flex items-center gap-3 font-display text-[1.8rem] font-extrabold">
                <season.icon aria-hidden="true" className="size-7 text-teal" />
                {season.title}
              </h3>
              <ul className="mt-5 divide-y divide-line">
                {season.items.map((item) => (
                  <li key={item} className="flex items-center gap-4 py-3 text-lg">
                    <span aria-hidden="true" className="h-[3px] w-5 flex-none -skew-x-[20deg] bg-race" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <div className="on-dark flex flex-col justify-center rounded-md bg-ink p-6 text-white sm:p-8">
            <Truck aria-hidden="true" className="size-8 text-race" />
            <h3 className="mt-4 font-display text-[1.8rem] leading-tight font-extrabold">Nouto kotipihasta</h3>
            <p className="mt-2 text-fog">{winterStorage.pickup}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-chalk lg:aspect-auto lg:min-h-72">
            <ResponsiveImage
              name="noutoauto-ramppi"
              alt="Moottoripyörä noutoauton luiskan vieressä"
              sizes="(min-width: 1024px) 620px, 100vw"
              className="absolute inset-0"
              imgClassName="h-full w-full object-cover"
            />
          </div>
        </div>
        <p className="mt-8 max-w-3xl text-steel">
          Jos pyörä tarvitsee huoltoa tai korjausta, se kannattaa sopia samalla – pyörä on valmiina, kun kausi alkaa.
        </p>
      </section>

      <FaqList items={winterStorage.faq} headingId="ukk-title" />

      <section id={FORM_ANCHOR} aria-label="Talvipaikan varaus" className="border-t border-line bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <ServiceForm
            initialValues={{ asia: 'talvisailytys', laite: 'moottoripyora' }}
            heading="Varaa talvisäilytyspaikka"
            submitLabel="Lähetä varauspyyntö"
            intro="Kerro pyörä ja toivottu tuonti- tai noutoaika. Tähdellä (*) merkityt kohdat ovat pakollisia."
          />
        </div>
      </section>

      <ClosingCta samePage ctaLabel="Varaa talvipaikka" title="Pyörä talveksi talteen?" text="Varaa paikka ajoissa, niin pyörä on keväällä tarkastettuna valmiina ajoon." />
    </>
  )
}
