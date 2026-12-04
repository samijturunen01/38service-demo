import { useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router'
import { track } from '../../core/analytics'
import { ctaClick } from '../../core/media/links'
import { ResponsiveImage } from '../../core/media/ResponsiveImage'
import { services } from '../../data/services'
import { Arrow, FORM_ANCHOR } from '../ui'

/**
 * "Mikä laite tarvitsee huoltoa?" – the services as a race timing tower (an accessible tab list:
 * arrow keys, Home/End). Every panel is in the prerendered HTML; the chosen one leads to its
 * service page or straight to that page's preselected service request.
 */
export function TimingTower() {
  const [active, setActive] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const focusTab = (i: number) => {
    const next = (i + services.length) % services.length
    setActive(next)
    tabs.current[next]?.focus()
  }
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys: Record<string, number> = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: services.length - 1 }
    if (!(e.key in keys)) return
    e.preventDefault()
    focusTab(keys[e.key])
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,23rem)_minmax(0,1fr)] lg:gap-10">
      <div className="h-fit overflow-hidden rounded-md bg-asphalt text-white shadow-[0_24px_50px_-28px_rgb(0_0_0/0.6)]">
        <p aria-hidden="true" className="flex items-center justify-between bg-race px-4 py-2.5 font-display text-sm font-bold tracking-[0.18em] uppercase [font-stretch:88%]">
          <span>Palvelut</span>
          <span>38</span>
        </p>
        <div role="tablist" aria-label="Valitse laite tai palvelu" aria-orientation="vertical" className="grid grid-cols-1 min-[420px]:grid-cols-2 lg:grid-cols-1">
          {services.map((s, i) => {
            const selected = i === active
            return (
              <button
                key={s.id}
                ref={(el) => {
                  tabs.current[i] = el
                }}
                role="tab"
                id={`tab-${s.id}`}
                aria-selected={selected}
                aria-controls={`panel-${s.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => {
                  setActive(i)
                  track('service_interest', { service: s.id, location: 'home_tower' })
                }}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`group flex min-h-14 items-center gap-3 border-b border-white/[0.07] px-4 py-3 text-left transition-colors focus-visible:-outline-offset-4 ${
                  selected ? 'bg-carbon' : 'hover:bg-white/[0.04]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`grid h-8 w-10 flex-none -skew-x-[11deg] place-items-center rounded-sm font-display text-[0.95rem] font-extrabold transition-colors [font-stretch:100%] ${
                    selected ? 'bg-race text-white' : 'bg-white text-ink'
                  }`}
                >
                  <span className="skew-x-[11deg]">{i + 1}</span>
                </span>
                <span className="min-w-0 flex-1 font-display text-[1.05rem] leading-tight font-bold tracking-[0.03em] uppercase [font-stretch:90%]">{s.tower}</span>
                <span
                  aria-hidden="true"
                  className={`hidden flex-none font-display text-[0.8rem] font-semibold tracking-wide uppercase tabular-nums [font-stretch:84%] lg:inline ${selected ? 'text-race-bright' : 'text-fog'}`}
                >
                  {s.gap}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {services.map((s, i) => (
        <div
          key={s.id}
          role="tabpanel"
          id={`panel-${s.id}`}
          aria-labelledby={`tab-${s.id}`}
          hidden={i !== active}
          tabIndex={0}
          className="grid gap-6 rounded-md bg-white p-4 ring-1 ring-line sm:p-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] xl:gap-8"
        >
          <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-chalk xl:aspect-auto xl:min-h-[22rem]">
            <ResponsiveImage
              name={s.hero.image}
              alt={s.hero.alt}
              sizes="(min-width: 1280px) 440px, (min-width: 1024px) 55vw, (min-width: 640px) calc(100vw - 7rem), calc(100vw - 4.5rem)"
              className="absolute inset-0"
              imgClassName="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col">
            <p className="eyebrow text-steel">{s.gap}</p>
            <h3 className="mt-3 font-display text-[1.9rem] leading-tight font-extrabold [font-stretch:104%]">{s.name}</h3>
            <p className="mt-3 text-steel">{s.teaser}</p>
            <ul className="mt-5 space-y-2">
              {s.work.items.slice(0, 4).map((w) => (
                <li key={w.title} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-[3px] w-4 flex-none -skew-x-[20deg] bg-race" />
                  <span className="font-medium">{w.title}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 pt-7">
              <Link to={`${s.path}#${FORM_ANCHOR}`} className="btn btn-race btn-sm" onClick={ctaClick('timing_tower', s.id)}>
                Pyydä huoltoaikaa
                <Arrow className="size-4" />
              </Link>
              <Link to={s.path} className="btn btn-line btn-sm">
                Lue lisää
                <span className="sr-only">: {s.name}</span>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
