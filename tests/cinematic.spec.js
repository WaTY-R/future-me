import { test, expect } from '@playwright/test'

const skip = page => page.getByRole('button', { name: /skip intro/i })
const heading = page => page.getByRole('heading', { name: 'WaTY' })
const animations = page => page.evaluate(() => document.getAnimations().length)

for (const key of ['Escape', 'Enter']) {
  test(`intro is skippable with ${key} and stays skipped on reload`, async ({ page }) => {
    await page.goto('./', { waitUntil: 'commit' })
    await expect(skip(page)).toBeInViewport()
    // Hold CSS timelines so their natural completion cannot pass the skip check.
    await page.evaluate(() => document.getAnimations().forEach(animation => animation.pause()))
    if (key === 'Escape') await page.keyboard.press(key)
    else await skip(page).press(key)
    await expect(skip(page)).toBeHidden()
    await expect(heading(page)).toBeInViewport()
    await page.reload()
    await expect(heading(page)).toBeVisible()
    await expect(skip(page)).toBeHidden()
  })
}

test('the keyboard motion switch resumes ambient movement without replaying the intro', async ({ page }) => {
  await page.goto('./')
  const motion = page.getByRole('button', { name: 'Motion', exact: true })
  await motion.press('Space')
  await expect(motion).toHaveAttribute('aria-pressed', 'false')
  await expect.poll(() => animations(page)).toBe(0)
  await expect(skip(page)).toBeHidden()
  await motion.press('Space')
  await expect(motion).toHaveAttribute('aria-pressed', 'true')
  await expect.poll(() => animations(page)).toBeGreaterThan(0)
  await expect(skip(page)).toBeHidden()
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect.poll(() => animations(page)).toBe(0)
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect.poll(() => animations(page)).toBeGreaterThan(0)
  await expect(skip(page)).toBeHidden()
})

test('keyboard entry to More and browser Back leave chapter links usable', async ({ page }) => {
  const errors = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('console', message => {
    if (message.type() === 'error') errors.push(message.text())
  })
  page.on('response', response => {
    if (response.status() >= 400) errors.push(response.url())
  })
  await page.goto('./#future')
  await expect(page.locator('.experience')).toHaveAttribute('data-active', 'future')
  await expect(skip(page)).toBeHidden()
  await page.getByRole('link', { name: 'More about me' }).press('Enter')
  await expect(page).toHaveURL(/\/future-me\/more\/$/)
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.goBack()
  await expect(page).toHaveURL(/\/future-me\/#future$/)
  await page.getByRole('link', { name: 'Back to top' }).click()
  await expect(page.locator('#home')).toBeFocused()
  await expect(heading(page)).toBeInViewport()
  await expect(skip(page)).toBeHidden()
  expect(errors).toEqual([])
})

test('animated home keeps the controls and headings within the page at target widths', async ({ page }) => {
  await page.goto('./')
  await expect(heading(page)).toBeVisible()
  await page.keyboard.press('Escape')
  await page.evaluate(() => document.fonts.ready)
  for (const [width, height] of [[320, 640], [375, 812], [390, 844], [768, 1024], [1366, 768], [1920, 1080]]) {
    await test.step(`${width} × ${height}`, async () => {
      await page.setViewportSize({ width, height })
      await expect.poll(() => page.evaluate(() => {
        const root = document.documentElement
        const callToAction = document.querySelector('.intro .action').getBoundingClientRect()
        if (callToAction.bottom > window.innerHeight) return false
        const elements = document.querySelectorAll('.masthead .brand, .masthead .motion, .chapter .action, .chapter h1, .chapter h2')
        return root.scrollWidth <= root.clientWidth && Array.from(elements).every(element => {
          const { left, right, width } = element.getBoundingClientRect()
          return width > 0 && left >= -1 && right <= root.clientWidth + 1
        })
      })).toBe(true)
    })
  }
})
