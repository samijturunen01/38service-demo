import { Phone } from 'lucide-react'
import { PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { BookLink } from '../components/ui'

/**
 * Thumb-reach contact bar on phones (hidden from 1024 px up, where the header carries the CTA).
 * The layout reserves its height at the bottom of the page, so it never covers content.
 * Pages with a service form point "Varaa huolto" to their own form.
 */
export function MobileCallBar({ formOnPage, label = 'Varaa huolto' }: { formOnPage: boolean; label?: string }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-white/10 bg-asphalt/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
      <div className="mx-auto grid max-w-xl grid-cols-2 gap-3">
        <PhoneLink phone={site.business.phone} location="mobile_bar" className="btn btn-line-light btn-sm w-full px-3 whitespace-nowrap">
          <Phone aria-hidden="true" className="size-5" />
          Soita
        </PhoneLink>
        <BookLink location="mobile_bar" samePage={formOnPage} className="btn btn-race btn-sm w-full px-3 whitespace-nowrap max-[379px]:[&_.arrow]:hidden">
          {label}
        </BookLink>
      </div>
    </div>
  )
}
