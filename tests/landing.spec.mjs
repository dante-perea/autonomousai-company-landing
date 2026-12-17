import { expect, test } from '@playwright/test';

test('home renders the shared crealo / wit.bio system in light by default', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-theme', 'light');
  await expect(page.getByRole('heading', { level: 1, name: 'Zero standing employees.' })).toBeVisible();
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe('rgb(255, 255, 255)');
  const font = await page.evaluate(() => getComputedStyle(document.body).fontFamily);
  expect(font).toContain('Geist');
  await expect(page.locator('.nav')).toBeVisible();
  await expect(page.locator('aside, .sidebar')).toHaveCount(0);
});

test('theme toggle switches data-theme and persists', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.locator('[data-theme-toggle]').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload({ waitUntil: 'networkidle' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.locator('[data-theme-toggle]').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('headlines split into words and sections reveal on scroll', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await expect(page.locator('#intention-title .w').first()).toBeVisible();
  expect(await page.locator('#intention-title .w').count()).toBeGreaterThanOrEqual(3);
  await page.locator('#scale').scrollIntoViewIfNeeded();
  await expect(page.locator('#scale-title')).toHaveClass(/\bin\b/);
});

test('counters land on their real values', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.locator('.stats').scrollIntoViewIfNeeded();
  await expect(page.locator('[data-count="4"]')).toHaveText('4', { timeout: 5000 });
  await expect(page.locator('[data-count="0"]')).toHaveText('0', { timeout: 5000 });
});

test('whitepaper is reachable and keeps its sources', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.locator('.hero a[href="/thesis/"]').click();
  await expect(page).toHaveURL(/\/thesis\/$/);
  await expect(page.getByRole('heading', { level: 1, name: 'The Autonomous AI Company' })).toBeVisible();
  await expect(page.locator('#sources li')).toHaveCount(6);
});

test('no horizontal overflow', async ({ page }) => {
  for (const path of ['/', '/thesis/']) {
    await page.goto(path, { waitUntil: 'networkidle' });
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  }
});
