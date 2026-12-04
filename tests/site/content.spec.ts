/**
 * 38 Service – content and conversion paths: headlines, calls to action, contact links, the
 * Google rating block and the rules for reviews (verbatim, sourced, no review markup).
 */
import { expect, test } from '@playwright/test'
import { company } from '../../src/data/company'
import { services } from '../../src/data/services'
import { pages, ready, site, url } from '../starter/helpers'

const TEL = 'tel:+358407368799'
const MAILTO = `mailto:${site.business.email}`

test.describe('home page', () => {
  test('headline, primary CTA and phone CTA are in the hero', async ({ page }) => {
    await page.goto(url('/'))
    await ready(page)
    const hero = page.locator('section[aria-labelledby="hero-title"]')
    await expect(hero.locator('h1')).toHaveText(/Moottoripyörä- ja kelkkahuolto Joensuussa/)
    const book = hero.getByRole('link', { name: /Varaa huolto/ })
    await expect(book).toBeVisible()
    await expect(book).toHaveAttribute('href', /\/yhteystiedot#huoltopyynto$/)
    const call = hero.getByRole('link', { name: /Soita 040 736 8799/ })
    await expect(call).toBeVisible()
    await expect(call).toHaveAttribute('href', TEL)
  })

  test('the Google rating shows the true score, count, check date, source and a link to all reviews', async ({ page }) => {
    await page.goto(url('/'))
    await ready(page)
    const reviews = page.locator('#arvostelut')
    await reviews.scrollIntoViewIfNeeded()
    await expect(reviews).toContainText(company.google.rating)
    await expect(reviews).toContainText(`Keskiarvo ${company.google.count} Google-arvostelusta, tarkistettu ${company.google.checked}.`)
    await expect(reviews).toContainText('Arvostelut on poimittu sellaisinaan yrityksen Google-profiilista.')
    await expect(reviews.getByRole('link', { name: /Lue kaikki arvostelut Googlessa/ })).toHaveAttribute('href', company.google.reviewsUrl)
    expect(await reviews.locator('blockquote').count()).toBeGreaterThanOrEqual(3)
  })
})

test('every page offers a phone link and the footer carries the company details', async ({ page }) => {
  for (const route of pages) {
    await page.goto(url(route.path))
    const footer = page.locator('footer')
    await expect(footer.locator(`a[href="${TEL}"]`).first()).toBeAttached()
    await expect(footer.locator(`a[href="${MAILTO}"]`).first()).toBeAttached()
    await expect(footer).toContainText(`Y-tunnus ${site.business.businessId}`)
    await expect(footer).toContainText('Kuurnankatu 13')
  }
})

test('no page publishes review or rating structured data', async ({ request }) => {
  for (const route of pages) {
    const html = await (await request.get(url(route.path))).text()
    const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1])
    for (const block of blocks) expect(block, route.path).not.toMatch(/AggregateRating|"Review"|reviewRating/)
  }
})

test('each service page has its own H1, a request-a-slot CTA to its own form and an FAQ', async ({ page }) => {
  for (const s of services) {
    await page.goto(url(s.path))
    await ready(page)
    await expect(page.locator('h1')).toHaveText(s.h1)
    const cta = page.locator('#main').getByRole('link', { name: /Pyydä huoltoaikaa/ }).first()
    await expect(cta).toHaveAttribute('href', new RegExp(`${s.path}#huoltopyynto$`))
    await expect(page.locator('form[data-form]')).toHaveCount(1)
    expect(await page.locator('details').count(), s.path).toBeGreaterThan(0)
  }
})

test('contact page: phone, email, address, hours and directions', async ({ page }) => {
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  const main = page.locator('#main')
  await expect(main.locator(`a[href="${TEL}"]`).first()).toBeVisible()
  await expect(main.locator(`a[href="${MAILTO}"]`).first()).toBeVisible()
  await expect(main).toContainText('Kuurnankatu 13')
  await expect(main).toContainText('8–16')
  const directions = main.getByRole('link', { name: /Katso reittiohjeet/ }).first()
  await expect(directions).toHaveAttribute('href', company.directionsUrl)
  await expect(directions).toHaveAttribute('target', '_blank')
})

test('seasonal pages show the published prices', async ({ page }) => {
  await page.goto(url('/talvisailytys'))
  await expect(page.locator('#main')).toContainText('210 €')
  await page.goto(url('/kelkkavuokraus'))
  for (const price of ['250 €', '500 €', '900 €']) await expect(page.locator('#main')).toContainText(price)
  await expect(page.locator('#main')).toContainText('Enintään 300 km vuorokaudessa')
})
