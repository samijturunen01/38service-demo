/**
 * 38 Service – the service request form: conditional questions, preselection per page and the
 * demo message. (Validation and the no-send guarantees are covered by tests/starter/forms.spec.ts.)
 */
import { expect, test, type Page } from '@playwright/test'
import { services } from '../../src/data/services'
import { build, fillValid, ready, url } from '../starter/helpers'

async function formOn(page: Page, path: string) {
  await page.goto(url(path))
  await ready(page)
  const form = page.locator('form[data-form]').first()
  await form.scrollIntoViewIfNeeded()
  await expect(form.locator('button[type="submit"]')).toBeEnabled()
  return form
}

const asia = (form: ReturnType<Page['locator']>, value: string) => form.locator(`input[name="asia"][value="${value}"]`)

test('the questions follow the chosen subject', async ({ page }) => {
  const form = await formOn(page, '/yhteystiedot')
  const device = form.locator('input[name="laite"]').first()
  const model = form.locator('[name="malli"]')
  const insurer = form.locator('[name="vakuutusyhtio"]')

  // Nothing chosen yet: no device questions.
  await expect(device).toBeHidden()

  await asia(form, 'huolto').check()
  await expect(device).toBeVisible()
  await expect(model).toBeVisible()
  await expect(insurer).toBeHidden()

  await asia(form, 'vahinkokorjaus').check()
  await expect(insurer).toBeVisible()

  // Snowmobile rental: no "which device" question.
  await asia(form, 'kelkkavuokraus').check()
  await expect(device).toBeHidden()
  await expect(model).toBeHidden()
  await expect(insurer).toBeHidden()
})

test('service pages preselect their own subject (and device)', async ({ page }) => {
  for (const s of services) {
    const form = await formOn(page, s.path)
    await expect(asia(form, s.form.asia), s.path).toBeChecked()
    if (s.form.laite) await expect(form.locator(`input[name="laite"][value="${s.form.laite}"]`), s.path).toBeChecked()
  }
})

test('seasonal pages preselect their subject and say what the form is for', async ({ page }) => {
  let form = await formOn(page, '/kelkkavuokraus')
  await expect(asia(form, 'kelkkavuokraus')).toBeChecked()
  await expect(form.locator('input[name="laite"]').first()).toBeHidden()
  await expect(form.locator('button[type="submit"]')).toHaveText(/Lähetä kysely/)

  form = await formOn(page, '/talvisailytys')
  await expect(asia(form, 'talvisailytys')).toBeChecked()
  await expect(form.locator('input[name="laite"][value="moottoripyora"]')).toBeChecked()
  await expect(form.locator('button[type="submit"]')).toHaveText(/Lähetä varauspyyntö/)
})

test('demo: a valid request shows "Demoversio – viestiä ei lähetetty."', async ({ page }) => {
  test.skip(build.mode !== 'demo', 'demo builds only')
  const form = await formOn(page, '/palvelut/moottorikelkkahuolto')
  await fillValid(form)
  await form.locator('button[type="submit"]').click()
  await expect(form.locator('[data-form-status]')).toHaveText('Demoversio – viestiä ei lähetetty.')
})
