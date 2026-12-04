import { Zap } from 'lucide-react'
import { Link } from 'react-router'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { useCurrentRoute } from '../core/routing/hooks'
import { ClosingCta, FaqList, PageHero, Steps } from '../components/blocks'
import { GoogleRating, ReviewsBlock } from '../components/Reviews'
import { ServiceForm } from '../components/ServiceForm'
import { Arrow, BookLink, CallButton, FORM_ANCHOR, SectionHead, TagList } from '../components/ui'
import { serviceById, services } from '../data/services'

/** One template for the six workshop services; the content comes from src/data/services.ts. */
export function ServicePage() {
  const route = useCurrentRoute()
  const s = serviceById(route.id)!
  const others = services.filter((o) => o.id !== s.id)

  return (
    <>
      <PageHero
        crumbs={[{ label: 'Etusivu', to: '/' }, { label: 'Palvelut', to: '/palvelut' }, { label: s.name }]}
        eyebrow={s.gap}
        title={s.h1}
        lead={<p>{s.lead}</p>}
        image={s.hero.image}
        imageAlt={s.hero.alt}
        actions={
          <>
            <BookLink location={`${s.id}_hero`} samePage>
              Pyydä huoltoaikaa
            </BookLink>
            <CallButton location={`${s.id}_hero`} className="btn btn-line-light" />
          </>
        }
      />

      <section aria-labelledby="tarve-title" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <div>
            <h2 id="tarve-title" className="display-md">
              {s.need.heading}
            </h2>
            <div className="lead mt-5 space-y-4 text-steel">
              {s.need.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            {s.sameDay ? (
              <p className="mt-8 flex items-start gap-3 rounded-md bg-ink p-5 text-white">
                <Zap aria-hidden="true" className="mt-0.5 size-6 flex-none text-race" fill="currentColor" />
                <span>
                  <strong className="block font-display text-lg">Hajosiko yllättäen?</strong>
                  Soita heti – autamme samana päivänä parhaamme mukaan.
                </span>
              </p>
            ) : null}
          </div>
          <div>
            <h2 className="eyebrow text-steel">{s.work.heading}</h2>
            {s.work.style === 'steps' ? (
              <div className="mt-6">
                <Steps items={s.work.items} />
              </div>
            ) : (
              <ul className="mt-6 grid gap-px overflow-hidden rounded-md bg-line sm:grid-cols-2">
                {s.work.items.map((w) => (
                  <li key={w.title} className="bg-white p-6">
                    <h3 className="flex items-center gap-3 font-display text-[1.3rem] leading-tight font-extrabold">
                      <span aria-hidden="true" className="h-[3px] w-5 flex-none -skew-x-[20deg] bg-race" />
                      {w.title}
                    </h3>
                    <p className="mt-2 text-steel">{w.text}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>

      {s.includes ? (
        <section aria-labelledby="sisalto-title" className="on-dark bg-asphalt text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16 lg:py-20">
            <div>
              <p className="eyebrow text-fog">Huollon sisältö</p>
              <h2 id="sisalto-title" className="display-md mt-4">
                {s.includes.heading}
              </h2>
              <p className="mt-4 text-fog">{s.includes.note}</p>
            </div>
            <ol className="grid gap-x-10 sm:grid-cols-2">
              {s.includes.items.map((item, i) => (
                <li key={item} className="flex gap-4 border-b border-white/10 py-3.5">
                  <span aria-hidden="true" className="w-7 flex-none font-display font-bold text-race-bright tabular-nums">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {item}
                </li>
              ))}
            </ol>
          </div>
        </section>
      ) : null}

      {s.brands || s.extraList || s.gallery ? (
        <section aria-label="Merkit ja kuvat korjaamolta" className="border-b border-line">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:gap-16 lg:py-20">
            <div className="space-y-10">
              {[s.brands, s.extraList].map((list) =>
                list ? (
                  <div key={list.heading}>
                    <h2 className="display-md">{list.heading}</h2>
                    <p className="mt-3 text-steel">{list.text}</p>
                    <div className="mt-5">
                      <TagList items={list.items} />
                    </div>
                  </div>
                ) : null,
              )}
            </div>
            {s.gallery ? (
              <ul className={`grid gap-3 ${s.gallery.length > 1 ? 'grid-cols-2' : ''}`}>
                {s.gallery.map((g) => (
                  <li key={g.image} data-reveal="" className="relative aspect-[4/3] overflow-hidden rounded-md bg-chalk">
                    <ResponsiveImage
                      name={g.image}
                      alt={g.alt}
                      sizes={s.gallery!.length > 1 ? '(min-width: 1024px) 330px, 50vw' : '(min-width: 1024px) 640px, 100vw'}
                      className="absolute inset-0"
                      imgClassName="h-full w-full object-cover"
                    />
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      ) : null}

      {s.reviews.length ? (
        <ReviewsBlock ids={s.reviews} heading="Asiakkaiden kokemuksia" headingId="arvostelut-title" />
      ) : (
        <section aria-label="Google-arvio" className="bg-chalk">
          <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
            <GoogleRating compact />
          </div>
        </section>
      )}

      <FaqList items={s.faq} headingId="ukk-title" />

      <section id={FORM_ANCHOR} aria-label="Huoltopyyntö" className="scroll-mt-4 border-t border-line bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <ServiceForm
            initialValues={s.form}
            heading={s.form.asia === 'varaosat' ? 'Kysy renkaista ja varaosista' : 'Lähetä huoltopyyntö'}
            submitLabel={s.form.asia === 'varaosat' ? 'Lähetä kysely' : undefined}
            intro={
              s.form.asia === 'varaosat'
                ? 'Kerro pyörä ja tarvittava osa tai rengaskoko. Tähdellä (*) merkityt kohdat ovat pakollisia.'
                : undefined
            }
          />
        </div>
      </section>

      <nav aria-labelledby="muut-title" className="bg-chalk">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
          <SectionHead id="muut-title" eyebrow="Palvelut" title="Muut palvelumme" />
          <ul className="mt-8 grid gap-px overflow-hidden rounded-md bg-line sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <li key={o.id}>
                <Link to={o.path} className="group flex h-full items-center justify-between gap-4 bg-white p-5 transition-colors hover:bg-ink hover:text-white lg:flex-col lg:items-start">
                  <span className="font-display text-[1.15rem] leading-tight font-bold">{o.name}</span>
                  <Arrow className="size-5 text-race" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <ClosingCta samePage />
    </>
  )
}
