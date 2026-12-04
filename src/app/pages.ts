/**
 * PROJECT WIRING: which layout and page component render each route of src/routes.ts.
 */
import type { ComponentType } from 'react'
import { services } from '../data/services'
import { Layout as SiteLayout } from '../layout/Layout'
import { Company } from '../pages/Company'
import { Contact } from '../pages/Contact'
import { Home } from '../pages/Home'
import { NotFound } from '../pages/NotFound'
import { Privacy } from '../pages/Privacy'
import { Rental } from '../pages/Rental'
import { ServicePage } from '../pages/ServicePage'
import { Services } from '../pages/Services'
import { WinterStorage } from '../pages/WinterStorage'

export const Layout: ComponentType = SiteLayout
export const NotFoundPage: ComponentType = NotFound
/** Route id → page component (every page route needs one). */
export const pages: Record<string, ComponentType> = {
  home: Home,
  services: Services,
  ...Object.fromEntries(services.map((s) => [s.id, ServicePage])),
  'winter-storage': WinterStorage,
  rental: Rental,
  company: Company,
  contact: Contact,
  privacy: Privacy,
}
