import { Link } from 'react-router'
import { Arrow, CallButton } from '../components/ui'
import { services } from '../data/services'

/** Branded 404: a pit board saying the page has left the track, with the ways back. */
export function NotFound() {
  return (
    <section aria-labelledby="page-title" className="on-dark grid-lines relative overflow-hidden bg-asphalt text-white">
      <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-center lg:py-28">
        <div>
          <p className="eyebrow text-fog">Virhe 404</p>
          <h1 id="page-title" className="display-xl mt-5">
            Sivu ajoi ulos radalta
          </h1>
          <p className="lead mt-6 max-w-xl text-fog">Hakemaasi sivua ei löytynyt. Se on voinut siirtyä, tai osoitteessa on kirjoitusvirhe.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" className="btn btn-race">
              Etusivulle
              <Arrow />
            </Link>
            <CallButton location="not_found" className="btn btn-line-light" />
          </div>
        </div>
        <nav aria-label="Palvelut" className="rounded-md bg-carbon p-6">
          <p className="font-display text-sm font-bold tracking-[0.16em] text-fog uppercase [font-stretch:88%]">Ehkä etsit näitä</p>
          <ul className="mt-4 divide-y divide-white/10">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={s.path} className="flex min-h-12 items-center justify-between gap-4 py-2 font-display text-lg font-bold hover:text-race">
                  {s.name}
                  <Arrow className="size-4 text-race" />
                </Link>
              </li>
            ))}
            <li>
              <Link to="/yhteystiedot" className="flex min-h-12 items-center justify-between gap-4 py-2 font-display text-lg font-bold hover:text-race">
                Yhteystiedot
                <Arrow className="size-4 text-race" />
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </section>
  )
}
