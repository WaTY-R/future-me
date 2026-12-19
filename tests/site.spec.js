import { test as base, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('response', response => {
      if (response.status() >= 400) errors.push(response.url())
    })
    page.on('request', request => {
      if (!request.url().startsWith(baseURL)) errors.push(request.url())
    })
    await use(page)
    expect(errors).toEqual([])
  },
})

test.beforeEach(async ({ page }) => {
  await page.goto('./')
  await expect(page.getByRole('heading', { name: 'WaTY' })).toBeVisible()
  await page.evaluate(() => document.fonts.ready)
})

test('static More entry works via navigation, direct URL, refresh and return', async ({ page }) => {
  await page.getByRole('navigation').getByText('More').click()
  await expect(page).toHaveURL(/\/future-me\/more\/$/)
  await expect(page.getByRole('main')).toBeVisible()
  await page.goBack()
  await page.getByRole('link', { name: 'More about me' }).click()
  await expect(page).toHaveTitle(/More/)
  await page.goto('/future-me/more')
  await expect(page).toHaveURL(/\/future-me\/more\/$/)
  expect((await page.reload()).status()).toBe(200)
  await expect(page.getByRole('main')).toBeVisible()
  await page.getByRole('link', { name: /Back (home|to start)/i }).click()
  await expect(page.getByRole('heading', { name: 'WaTY' })).toBeVisible()
  await page.goto('more/#/')
  await expect(page.getByRole('heading', { name: 'WaTY' })).toBeVisible()
})

test('shared chapter links open directly at the target', async ({ context, baseURL }) => {
  for (const section of ['about', 'future']) {
    const tab = await context.newPage()
    await tab.goto(baseURL + '#' + section)
    await expect(tab.locator('.experience')).toHaveAttribute('data-active', section)
    await expect(tab.locator('#' + section + ' h2')).toBeInViewport()
    await tab.close()
  }
})

test('keyboard navigation, drawing controls and skip link', async ({ page }) => {
  await page.keyboard.press('Tab')
  await expect(page.getByText('Skip navigation')).toBeFocused()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await expect(page.getByText('About me', { exact: true })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.locator('#about')).toBeFocused()
  await expect(page.getByRole('navigation').getByText('About')).toHaveAttribute('aria-current', 'location')
  await page.keyboard.press('Tab')
  await expect(page.locator('.about a')).toBeFocused()
  await page.keyboard.press('Tab')
  const drawing = page.getByRole('button', { name: 'Exploded view' })
  await expect(drawing).toBeFocused()
  await page.keyboard.press('Space')
  await expect(drawing).toHaveAttribute('aria-pressed', 'true')
  await page.keyboard.press('Shift+Tab')
  await page.keyboard.press('Enter')
  await expect(page.locator('#future')).toBeFocused()
  await expect(page.getByRole('navigation').getByText('Future')).toHaveAttribute('aria-current', 'location')
  await page.getByText('Back to top').click()
  await expect(page.locator('#home')).toBeFocused()
})

test('mobile menu can be dismissed or followed with a keyboard', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  const menu = page.getByRole('button', { name: 'Menu' })
  await menu.focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('navigation').getByText('Home')).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(menu).toBeFocused()
  await expect(page.getByRole('navigation')).toBeHidden()
  await menu.click()
  await page.getByRole('navigation').getByText('Future').click()
  await expect(page.locator('#future')).toBeFocused()
  await expect(menu).toHaveAttribute('aria-expanded', 'false')
})

test('motion responds to pointer, manual pause and system preference', async ({ page }) => {
  const motion = page.getByRole('button', { name: 'Motion' })
  const count = () => page.evaluate(() => document.getAnimations().length)
  await page.mouse.move(800, 400)
  await expect.poll(() => page.locator('.scene').evaluate(el => el.style.transform)).toContain('perspective')
  expect(await count()).toBeGreaterThan(0)
  await motion.click()
  await expect.poll(count).toBe(0)
  await page.reload()
  await expect(motion).toHaveAttribute('aria-pressed', 'false')
  await motion.click()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect.poll(count).toBe(0)
  await page.reload()
  await expect(page.getByText('Motion off')).toBeVisible()
  await page.getByText('About me', { exact: true }).click()
  await page.getByRole('button', { name: 'Exploded view' }).click()
  expect(await count()).toBe(0)
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
})

test('no overflow or collapsed title punctuation at common screen sizes', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  for (const [width, height] of [[320, 640], [390, 844], [768, 1024], [844, 390], [1024, 768], [1280, 720], [1440, 900], [1920, 1080]]) {
    await page.setViewportSize({ width, height })
    expect(await page.evaluate(() => document.body.scrollWidth)).toBe(width)
    const period = await page.locator('.period').boundingBox()
    expect(period.width).toBeGreaterThan(10)
    expect(period.x + period.width).toBeLessThan(width)
    const button = await page.locator('.future .action').boundingBox()
    const blades = await page.locator('.blades').boundingBox()
    expect(button.y + button.height < blades.y || button.x + button.width < blades.x).toBeTruthy()
  }
})

test('automated accessibility checks on the introduction and More', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  async function check() {
    const { violations } = await new AxeBuilder({ page }).analyze()
    expect(violations.map(({ id, nodes }) => [id, nodes.map(n => n.target)])).toEqual([])
  }
  await check()
  await page.goto('more/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await check()
})
