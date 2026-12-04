/**
 * Verified company facts that are not part of site.config.ts → business (docs/CONTENT_SOURCES.md).
 * Pure data: imported by the route registry too, so no React and no core/runtime here.
 */

const PLACE_ID = 'ChIJjX_seCOGm0YRkAVQlfD-Ea0'

export const company = {
  /** Website + Google Business Profile, checked 4.12.2026. */
  hours: [
    { days: 'Maanantai–perjantai', short: 'Ma–pe', time: '8–16' },
    { days: 'Lauantai–sunnuntai', short: 'La–su', time: 'Suljettu' },
  ],
  activeSince: 2016,
  founder: 'Erno Kostamo',
  geo: { latitude: 62.6178741, longitude: 29.7604999 },
  facebook: 'https://www.facebook.com/38service',
  /** The embed the current website uses (no API key). Loaded only on click. */
  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3176.559897558763!2d29.75758982216133!3d62.61762940777819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x469b862378ec7f8d%3A0xad11fef095500590!2s38%20service!5e0!3m2!1sfi!2sfi!4v1585138901695!5m2!1sfi!2sfi',
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=38%20Service%20Oy%2C%20Kuurnankatu%2013%2C%20Joensuu&query_place_id=${PLACE_ID}`,
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=38%20Service%20Oy%2C%20Kuurnankatu%2013%2C%2080100%20Joensuu&destination_place_id=${PLACE_ID}`,
  google: {
    rating: '4,6',
    ratingValue: 4.6,
    count: 80,
    checked: '4.12.2026',
    reviewsUrl: `https://search.google.com/local/reviews?placeid=${PLACE_ID}`,
  },
  /** Manufacturer trainings named on the current website. */
  trainings: ['Yamaha', 'KTM', 'Suzuki', 'Kawasaki', 'Honda', 'BRP: Ski-Doo, Lynx, Can-Am', 'Arctic Cat', 'Evinrude', 'Sea-Doo'],
} as const

/** Opening hours as schema.org data (added to the home page's business entity). */
export const openingHoursSpecification = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '16:00',
  },
]
