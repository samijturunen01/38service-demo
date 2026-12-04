import { Outlet } from 'react-router'
import { Main, SkipLink } from '../core/a11y/landmarks'
import { useCurrentRoute } from '../core/routing/hooks'
import { FORM_ANCHOR } from '../components/ui'
import { useReveal } from '../hooks/useReveal'
import { Footer } from './Footer'
import { Header } from './Header'
import { MobileCallBar } from './MobileCallBar'

/** The call bar's second button says what this page's form is for. */
const BAR_LABELS: Record<string, string> = { rental: 'Kysy kelkkaa', 'winter-storage': 'Varaa paikka' }

export function Layout() {
  const route = useCurrentRoute()
  const formOnPage = Boolean(route.sections?.some((s) => s.id === FORM_ANCHOR))
  useReveal()
  return (
    <div className="flex min-h-screen flex-col bg-paper">
      <SkipLink />
      <Header />
      <Main className="flex-1">
        <Outlet />
      </Main>
      <Footer />
      <MobileCallBar formOnPage={formOnPage} label={BAR_LABELS[route.id]} />
    </div>
  )
}
