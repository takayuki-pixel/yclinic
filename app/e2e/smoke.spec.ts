import { expect, test } from '@playwright/test'

test('直接URL・タブ遷移・戻るが機能し、横スクロールが出ない', async ({ page }) => {
  await page.goto('/welcome')
  await page.getByRole('link', { name: '既存のデモを開く' }).click()
  await expect(page.getByRole('heading', { name: 'ホーム' })).toBeVisible()

  await page.getByRole('link', { name: '健康資産' }).click()
  await expect(page).toHaveURL(/\/assets$/)
  await page.goBack()
  await expect(page).toHaveURL(/\/home$/)

  await page.goto('/programs')
  await expect(page.getByRole('heading', { name: 'プログラム' })).toBeVisible()

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
  expect(overflow).toBeLessThanOrEqual(0)
})
