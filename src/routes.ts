/**
 * PROJECT ROUTE REGISTRY – the single source of truth for every URL (see RouteDef in
 * src/core/routing/routes.ts). Router, prerendering, <head> metadata, sitemap, main navigation
 * and the generic tests all read it. Pure data: no React, no core/runtime.
 *
 * 38 Service information architecture (docs/CONVERSION_STRATEGY.md): home, a services hub with
 * six service pages, the two seasonal services (winter storage, snowmobile rental), the company
 * story and the contact page with the service request form and the map.
 */
import { site } from '../site.config'
import { defineRoutes, type RouteDef } from './core/routing/routes'
import { businessId, faqJsonLd, serviceJsonLd } from './core/seo/jsonld'
import { company, openingHoursSpecification } from './data/company'
import { rental, winterStorage } from './data/seasonal'
import { services, type Faq } from './data/services'

const areaServed = site.business.areaServed
const faq = (items: readonly Faq[]) => faqJsonLd(items.map(({ question, answer }) => ({ question, answer })))

const serviceRoutes: RouteDef[] = services.map((s) => ({
  id: s.id,
  path: s.path,
  title: s.title,
  description: s.description,
  breadcrumbLabel: s.name,
  sections: [{ id: 'huoltopyynto', label: 'Huoltopyyntö' }],
  jsonLd: ({ url, siteUrl }) => [serviceJsonLd({ name: s.name, description: s.description, url, siteUrl, areaServed }), faq(s.faq)],
}))

export const routes = defineRoutes(
  [
    {
      id: 'home',
      path: '/',
      title: 'Moottoripyörä- ja kelkkahuolto Joensuu',
      description:
        'Moottoripyörien, moottorikelkkojen, mönkijöiden ja vesikulkuneuvojen huolto ja korjaus Joensuussa. Iskunvaimentimet erikoisosaamistamme. Soita 040 736 8799.',
      nav: { label: 'Etusivu', order: 0 },
      sections: [{ id: 'arvostelut', label: 'Arvostelut' }],
      // Opening hours and location complete the business entity the starter adds on home pages.
      jsonLd: ({ siteUrl }) => [
        {
          '@context': 'https://schema.org',
          '@type': site.business.schemaType,
          '@id': businessId(siteUrl),
          openingHoursSpecification,
          geo: { '@type': 'GeoCoordinates', ...company.geo },
          hasMap: company.mapsUrl,
          founder: { '@type': 'Person', name: company.founder },
        },
      ],
    },
    {
      id: 'services',
      path: '/palvelut',
      title: 'Palvelut – huolto, korjaus, iskunvaimentimet ja renkaat',
      description:
        'Kaikki 38 Servicen palvelut: moottoripyörä- ja kelkkahuollot, iskunvaimentimet, mönkijät, vesijetit, vahinkokorjaukset, varaosat, renkaat ja talvisäilytys.',
      nav: { label: 'Palvelut', order: 10 },
    },
    ...serviceRoutes,
    {
      id: 'winter-storage',
      path: '/talvisailytys',
      title: 'Moottoripyörän talvisäilytys Joensuu – 210 €',
      description:
        'Moottoripyörän talvisäilytys 210 €: syksyllä pesu, akun lataus ja bensiinin lisäaine, keväällä käyttöönottotarkastus. Nouto kotipihasta tarvittaessa ilmaiseksi.',
      nav: { label: 'Talvisäilytys', order: 20 },
      sections: [{ id: 'huoltopyynto', label: 'Varaa paikka' }],
      jsonLd: ({ url, siteUrl }) => [
        serviceJsonLd({ name: 'Moottoripyörän talvisäilytys', description: 'Moottoripyörän talvisäilytys syys- ja kevätpalveluineen.', url, siteUrl, areaServed }),
        faq(winterStorage.faq),
      ],
    },
    {
      id: 'rental',
      path: '/kelkkavuokraus',
      title: 'Moottorikelkan vuokraus Joensuu – Lynx-kelkat',
      description:
        'Vuokraa Lynx-moottorikelkka Joensuusta: 250 € / vrk, 500 € / viikonloppu, 900 € / viikko. 38 Rent – kysy saatavuutta puhelimitse tai lomakkeella.',
      nav: { label: 'Kelkkavuokraus', order: 30 },
      sections: [{ id: 'huoltopyynto', label: 'Kysy saatavuutta' }],
      jsonLd: ({ url, siteUrl }) => [
        serviceJsonLd({ name: 'Moottorikelkan vuokraus (38 Rent)', description: 'Lynx-moottorikelkkojen vuokraus Joensuussa.', url, siteUrl, areaServed }),
        faq(rental.faq),
      ],
    },
    {
      id: 'company',
      path: '/yritys',
      title: 'Yritys – Erno Kostamon 38 Service',
      description:
        '38 Service on road racingin kansainvälisellä huipulla 20 vuotta kilpailleen Erno Kostamon perustama huoltoliike Joensuussa. Varikoilta opittu tarkkuus.',
      nav: { label: 'Yritys', order: 40 },
    },
    {
      id: 'contact',
      path: '/yhteystiedot',
      title: 'Yhteystiedot ja huoltopyyntö',
      description:
        '38 Service, Kuurnankatu 13, 80100 Joensuu. Puhelin 040 736 8799, avoinna ma–pe 8–16. Lähetä huoltopyyntö, katso kartta ja reittiohjeet.',
      nav: { label: 'Yhteystiedot', order: 50 },
      sections: [
        { id: 'huoltopyynto', label: 'Huoltopyyntö' },
        { id: 'kartta', label: 'Kartta ja reittiohjeet' },
      ],
    },
    {
      id: 'privacy',
      path: '/tietosuojaseloste',
      translationKey: 'privacy',
      title: 'Tietosuojaseloste',
      description: 'Miten 38 Servicen verkkosivusto käsittelee henkilötietoja: rekisterinpitäjä, käsiteltävät tiedot, palveluntarjoajat ja oikeutesi.',
    },
    {
      id: 'notFound',
      path: '/404',
      kind: 'notFound',
      title: 'Sivua ei löytynyt',
      description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle, katso palvelut tai soita 040 736 8799.',
    },
  ],
  site,
)
