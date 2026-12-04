/**
 * 38 Service – interactive parts: the service timing tower, the click-to-load map, the mobile
 * call bar and the custom 404 page.
 */
import { expect, test } from '@playwright/test'
import { services } from '../../src/data/services'
import { ready, url } from '../starter/helpers'

test('timing tower: choosing a service shows its panel; arrow keys move between services', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  const tabs = page.getByRole('tab')
  await expect(tabs).toHaveCount(services.length)
  const panel = (i: number) => page.locator(`#panel-${services[i].id}`)

  await expect(tabs.nth(0)).toHaveAttribute('aria-selected', 'true')
  await expect(panel(0)).toBeVisible()

  await tabs.nth(2).scrollIntoViewIfNeeded()
  await tabs.nth(2).click()
  await expect(tabs.nth(2)).toHaveAttribute('aria-selected', 'true')
  await expect(panel(2)).toBeVisible()
  await expect(panel(0)).toBeHidden()
  await expect(panel(2).getByRole('link', { name: /Pyydä huoltoaikaa/ })).toHaveAttribute('href', new RegExp(`${services[2].path}#huoltopyynto$`))

  await page.keyboard.press('ArrowDown')
  await expect(tabs.nth(3)).toBeFocused()
  await expect(panel(3)).toBeVisible()
  await page.keyboard.press('End')
  await expect(tabs.nth(services.length - 1)).toHaveAttribute('aria-selected', 'true')
  await page.keyboard.press('Home')
  await expect(tabs.nth(0)).toBeFocused()
})

test('map: nothing is loaded from Google until the visitor opens it', async ({ page }) => {
  const google: string[] = []
  page.on('request', (r) => {
    if (/google\./.test(new URL(r.url()).hostname)) google.push(r.url())
  })
  await page.goto(url('/yhteystiedot'))
  await ready(page)
  const embed = page.locator('[data-embed]')
  await embed.scrollIntoViewIfNeeded()
  await expect(embed).toHaveAttribute('data-embed', 'idle')
  await expect(embed.locator('iframe')).toHaveCount(0)
  expect(google).toEqual([])

  await embed.getByRole('button', { name: 'Näytä kartta' }).click()
  await expect(embed).toHaveAttribute('data-embed', 'loaded')
  await expect(embed.locator('iframe')).toHaveAttribute('src', /google\.com\/maps\/embed/)
  await expect(embed.locator('iframe')).toHaveAttribute('title', /Kuurnankatu 13/)
})

test('mobile call bar: on phones only, and its booking button fits the page', async ({ page }) => {
  await page.goto(url('/'))
  await ready(page)
  const bar = page.locator('div.fixed.bottom-0')
  const width = page.viewportSize()!.width
  if (width >= 1024) {
    await expect(bar).toBeHidden()
    return
  }
  await expect(bar).toBeVisible()
  await expect(bar.getByRole('link', { name: /Soita/ })).toHaveAttribute('href', 'tel:+358407368799')
  await expect(bar.getByRole('link', { name: /Varaa huolto/ })).toHaveAttribute('href', /\/yhteystiedot#huoltopyynto$/)

  await page.goto(url('/kelkkavuokraus'))
  await ready(page)
  await expect(bar.getByRole('link', { name: /Kysy kelkkaa/ })).toHaveAttribute('href', /\/kelkkavuokraus#huoltopyynto$/)

  // The bar never covers the end of the page: the footer's last line stays above it.
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  const barTop = await bar.evaluate((el) => el.getBoundingClientRect().top)
  const notice = page.locator('[data-demo-notice]')
  const noticeBottom = await notice.evaluate((el) => el.getBoundingClientRect().bottom)
  expect(noticeBottom).toBeLessThanOrEqual(barTop)
})

test('404: a helpful page with a way home, the services and the phone number', async ({ page }) => {
  const response = await page.goto(url('/ei-ole-olemassa'))
  expect(response?.status()).toBe(404)
  await ready(page)
  await expect(page.locator('h1')).toHaveText(/Sivu ajoi ulos radalta/)
  const home = page.locator('#main').getByRole('link', { name: /Etusivulle/ })
  await expect(home).toBeVisible()
  await expect(home).toHaveAttribute('href', new RegExp(`^${url('/').replace(/\/$/, '')}/?$`))
  await expect(page.locator('#main a[href*="/palvelut/"]').first()).toBeVisible()
  await expect(page.locator('#main a[href="tel:+358407368799"]').first()).toBeVisible()
})
