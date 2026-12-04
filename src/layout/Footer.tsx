import { Link } from 'react-router'
import { DemoNotice } from '../core/demo/DemoNotice'
import { EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { asset, site } from '../core/runtime'
import { company } from '../data/company'
import { services } from '../data/services'

const linkClass = 'text-fog underline-offset-4 transition-colors hover:text-white hover:underline'
const heading = 'font-display text-sm font-bold tracking-[0.16em] text-white uppercase [font-stretch:88%]'

export function Footer() {
  const nav = useMainNav()
  const b = site.business
  return (
    <footer className="on-dark border-t border-white/10 bg-asphalt text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-14 pb-10 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_0.8fr] lg:gap-10">
        <div className="max-w-sm">
          <HomeLink className="inline-block w-44 overflow-hidden rounded-md">
            {/* A cached file rather than 35 kB of inline SVG on every page; the link names it. */}
            <img src={asset('brand/38service-badge.svg')} alt="" width={1160} height={748} loading="lazy" decoding="async" className="block h-auto w-full" />
          </HomeLink>
          <p className="mt-6 text-fog">
            Moottoripyörien, moottorikelkkojen, mönkijöiden ja vesikulkuneuvojen huolto ja korjaus sekä iskunvaimentimien erikoisosaaminen Joensuussa vuodesta{' '}
            {company.activeSince}.
          </p>
          <p className="mt-4 font-display text-lg font-bold text-white [font-stretch:96%]">Huollamme laitteet kuin ne olisivat omiamme.</p>
        </div>

        <div>
          <h2 className={heading}>Yhteystiedot</h2>
          <address className="mt-5 space-y-2 not-italic">
            <p>
              <PhoneLink phone={b.phone} location="footer" className="font-display text-2xl font-extrabold [font-stretch:106%] hover:text-race">
                {b.phone}
              </PhoneLink>
            </p>
            <p>
              <EmailLink email={b.email} location="footer" className={`${linkClass} break-all`} />
            </p>
            <p className="pt-2 text-fog">
              {b.legalName}
              <br />
              {b.address.street}
              <br />
              {b.address.postalCode} {b.address.city}
            </p>
          </address>
          <dl className="mt-5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-fog">
            {company.hours.map((h) => (
              <div key={h.short} className="contents">
                <dt>{h.short}</dt>
                <dd className={h.time === 'Suljettu' ? '' : 'font-semibold text-white'}>{h.time}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className={heading}>Palvelut</h2>
          <ul className="mt-5 space-y-2.5">
            {services.map((s) => (
              <li key={s.id}>
                <Link to={s.path} className={linkClass}>
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={heading}>Sivut</h2>
          <ul className="mt-5 space-y-2.5">
            {nav.map((item) => (
              <li key={item.to}>
                <NavItemLink item={item} className={linkClass} />
              </li>
            ))}
            <li>
              <ExternalLink href={company.facebook} className={linkClass}>
                Facebook
              </ExternalLink>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 pt-6 pb-[calc(5.75rem+env(safe-area-inset-bottom))] text-[0.95rem] text-fog sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:pb-6">
          <p>
            © {b.legalName} · Y-tunnus {b.businessId} · <PrivacyLink className="underline underline-offset-4 hover:text-white" />
          </p>
          <DemoNotice className="text-fog [&_strong]:text-white">
            – ehdotus 38 Service Oy:n uusiksi verkkosivuiksi, ei yrityksen virallinen sivusto.
          </DemoNotice>
        </div>
      </div>
    </footer>
  )
}
