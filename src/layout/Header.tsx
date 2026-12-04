import { Menu, Phone, X } from 'lucide-react'
import { useRef } from 'react'
import { PhoneLink } from '../core/media/links'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { site } from '../core/runtime'
import { Wordmark } from '../components/brand/Wordmark'
import { BookLink } from '../components/ui'
import { company } from '../data/company'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative inline-flex min-h-11 items-center px-2.5 font-display text-[0.98rem] font-bold tracking-[0.05em] uppercase [font-stretch:90%] transition-colors xl:px-3.5 ${
    isActive
      ? 'text-ink after:absolute after:inset-x-2.5 after:bottom-1 after:h-[3px] after:-skew-x-[20deg] after:bg-race xl:after:inset-x-3.5'
      : 'text-graphite hover:text-race'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-14 items-center justify-between border-b border-white/10 font-display text-2xl font-bold [font-stretch:96%] ${isActive ? 'text-white' : 'text-fog hover:text-white'}`

export function Header() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()

  return (
    <header ref={header} className="sticky top-0 z-40 bg-white/95 shadow-[0_1px_0_var(--color-line)] backdrop-blur supports-[backdrop-filter]:bg-white/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-[4.75rem]">
        <HomeLink className="-my-2 flex items-center py-2">
          <Wordmark className="h-6 w-auto sm:h-7 lg:h-[1.85rem]" />
        </HomeLink>

        <nav aria-label="Päävalikko" data-nav="main" className="hidden xl:block">
          <ul className="flex items-center">
            {nav.map((item) => (
              <li key={item.to}>
                <NavItemLink item={item} className={desktopLink} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <PhoneLink
            phone={site.business.phone}
            location="header"
            className="hidden items-center gap-2 px-2 font-display text-[1.05rem] font-bold whitespace-nowrap [font-stretch:94%] hover:text-race 2xl:flex"
          >
            <Phone aria-hidden="true" className="size-4 text-race" strokeWidth={2.4} />
            {site.business.phone}
          </PhoneLink>
          <BookLink location="header" className="btn btn-race btn-sm hidden sm:inline-flex" />
          <PhoneLink
            phone={site.business.phone}
            location="header_mobile"
            aria-label={`Soita ${site.business.phone}`}
            className="grid size-11 place-items-center rounded-md text-ink hover:bg-chalk sm:hidden"
          >
            <Phone aria-hidden="true" className="size-5" strokeWidth={2.4} />
          </PhoneLink>
          <button
            {...menu.buttonProps}
            className="inline-flex min-h-11 items-center gap-2 rounded-md px-3 font-display text-[0.98rem] font-bold tracking-[0.05em] uppercase [font-stretch:90%] hover:bg-chalk xl:hidden"
          >
            {menu.open ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            {menu.open ? 'Sulje' : 'Valikko'}
          </button>
        </div>
      </div>

      <nav
        {...menu.panelProps}
        aria-label="Mobiilivalikko"
        data-nav="mobile"
        className="on-dark max-h-[calc(100dvh-4rem)] overflow-y-auto bg-asphalt text-white xl:hidden"
      >
        <div className="kerb-thin" aria-hidden="true" />
        <ul className="px-5 pt-2 sm:px-8">
          {nav.map((item) => (
            <li key={item.to}>
              <NavItemLink item={item} className={mobileLink} onClick={menu.close} />
            </li>
          ))}
        </ul>
        <div className="grid gap-3 px-5 pt-6 pb-8 sm:grid-cols-2 sm:px-8">
          <BookLink location="mobile_menu" className="btn btn-race w-full" />
          <PhoneLink phone={site.business.phone} location="mobile_menu" className="btn btn-line-light w-full">
            <Phone aria-hidden="true" className="size-5" />
            Soita {site.business.phone}
          </PhoneLink>
          <p className="text-fog sm:col-span-2">
            {company.hours[0].short} {company.hours[0].time} · {site.business.address.street}, {site.business.address.city}
          </p>
        </div>
      </nav>
    </header>
  )
}
