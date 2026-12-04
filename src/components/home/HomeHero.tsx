import { useEffect, useRef, type CSSProperties } from 'react'
import { endIntro, hasIntro } from '../../core/intro'
import { ResponsiveImage } from '../../core/media/ResponsiveImage'
import { SectionLink } from '../../core/routing/links'
import { company } from '../../data/company'
import { Badge } from '../brand/Badge'
import { BookLink, CallButton, Stars } from '../ui'

const LIGHTS = [0.15, 0.28, 0.41, 0.54, 0.67]

/**
 * Home hero. The headline, text and buttons render first and are usable at once; the signature
 * intro ("Lights out", CSS in styles/index.css) plays only inside the picture. On phones the
 * picture sits between the headline and the text so the intro is seen in the first viewport
 * (the fixed call bar keeps both CTAs in view); on large screens it is the right-hand column.
 */
export function HomeHero() {
  const badge = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!hasIntro()) return
    const last = badge.current?.querySelector('.badge-service')
    const done = (event: Event) => {
      if ((event as AnimationEvent).animationName === 'service-in') endIntro()
    }
    last?.addEventListener('animationend', done)
    const fallback = window.setTimeout(endIntro, 5000)
    return () => {
      last?.removeEventListener('animationend', done)
      window.clearTimeout(fallback)
    }
  }, [])

  return (
    <section aria-labelledby="hero-title" className="on-dark grid-lines relative overflow-hidden bg-asphalt text-white">
      <div className="hero-grid relative mx-auto grid max-w-7xl px-5 pt-10 pb-16 sm:px-8 sm:pt-14 lg:gap-x-14 lg:pt-16 lg:pb-24">
        <div className="[grid-area:head]">
          <p className="eyebrow text-fog">Huolto- ja korjausliike · Joensuu</p>
          <h1 id="hero-title" className="display-xl mt-5">
            Moottoripyörä- ja kelkkahuolto Joensuussa <span className="block text-race">varikko&shy;tarkkuudella</span>
          </h1>
        </div>

        <div className="[grid-area:body]">
          <p className="lead mt-6 max-w-xl text-fog">
            Huollamme ja korjaamme kaikki merkit: moottoripyörät, moottorikelkat, mönkijät, perämoottorit ja vesijetit. Iskunvaimentimet ovat
            erikoisosaamistamme – ja kun laite hajoaa kesken kauden, autamme samana päivänä parhaamme mukaan.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <BookLink location="hero" />
            <CallButton location="hero" className="btn btn-line-light" />
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/10 pt-6 text-[0.95rem] text-fog">
            <li>
              <SectionLink to="/#arvostelut" className="inline-flex items-center gap-2 hover:text-white">
                <Stars count={5} />
                <span>
                  <strong className="text-white">{company.google.rating} / 5</strong> · {company.google.count} Google-arvostelua
                </span>
              </SectionLink>
            </li>
            <li>
              <strong className="text-white">Vuodesta {company.activeSince}</strong> Joensuussa
            </li>
            <li>
              <strong className="text-white">Kaikki merkit</strong> · merkkikoulutukset
            </li>
          </ul>
        </div>

        <div className="relative mt-7 pb-8 [grid-area:media] sm:mt-10 sm:pb-10 lg:mt-0 lg:self-center">
          <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-carbon lg:aspect-[5/4]">
            <ResponsiveImage
              name="mp-nostimet-rivi"
              priority
              alt="Moottoripyöriä huoltonostimilla 38 Servicen korjaamolla Joensuussa"
              sizes="(min-width: 1280px) 600px, (min-width: 1024px) 46vw, (min-width: 640px) calc(100vw - 4rem), calc(100vw - 2.5rem)"
              className="absolute inset-0"
              imgClassName="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="intro-door absolute inset-0 z-10 flex-col items-center justify-center bg-[repeating-linear-gradient(180deg,#22221f_0_26px,#181816_26px_29px)]"
            >
              <div className="flex gap-2.5 rounded-lg bg-black/70 p-3 ring-1 ring-white/10 sm:gap-3.5 sm:p-4">
                {LIGHTS.map((on) => (
                  <span key={on} className="start-light size-7 rounded-full sm:size-9" style={{ '--on': `${on}s` } as CSSProperties} />
                ))}
              </div>
              <span className="absolute inset-x-0 bottom-0 h-3 bg-race" />
            </div>
          </div>
          <div
            ref={badge}
            className="badge-plate absolute bottom-0 left-4 z-20 w-[52%] max-w-[19rem] overflow-hidden rounded-md shadow-[0_18px_40px_rgb(0_0_0/0.45)] ring-4 ring-asphalt sm:left-6 sm:w-[44%]"
          >
            <Badge title="38 Service" className="block w-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
