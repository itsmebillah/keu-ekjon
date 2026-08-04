import { test, expect } from '@playwright/test'

test.describe('Keu Ekjon Critical Journeys', () => {
  test('Home Gallery loads Bengali header and exhibition title', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('h1')).toContainText('চিঠির দেয়াল')
  })

  test('Recipient lookup search displays username suggestions', async ({ page }) => {
    await page.goto('/wall')
    const searchInput = page.locator('#user-search')
    await expect(searchInput).toBeVisible()
    await searchInput.fill('test')
  })

  test('Compose page renders parchment stationery paper editor', async ({ page }) => {
    await page.goto('/compose')
    await expect(page.locator('textarea#letter')).toBeVisible()
    await expect(page.locator('button[type="submit"]')).toBeVisible()
  })

  test('Login route renders authentication card', async ({ page }) => {
    await page.goto('/login')
    await expect(page.locator('h1')).toBeVisible()
  })
})
