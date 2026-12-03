/** Phone layout (run on the iPhone 14 project). */
import { expect, test } from '@playwright/test';
import { openExample } from './helpers';

test('no sideways scrolling, and the panels open as sheets', async ({ page }) => {
  await openExample(page, 'mux2');
  const widths = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
  expect(widths[0]).toBeLessThanOrEqual(widths[1]);
  const tabs = page.locator('.mobile-tabs');
  await expect(tabs).toBeVisible();
  await tabs.getByRole('button', { name: 'רכיבים' }).click();
  await expect(page.locator('.palette')).toBeVisible();
  await page.getByRole('button', { name: 'AND', exact: true }).click();
  await expect(page.locator('.palette')).toBeHidden();
  await tabs.getByRole('button', { name: 'זמנים וניתוח' }).click();
  await expect(page.locator('.timing')).toBeVisible();
});

test('the top of the page fits a phone: the toolbar in one row, the language beside the worlds', async ({ page }) => {
  await page.goto('./#/editor');
  const actions = page.locator('.topbar .actions');
  const sizes = await actions.evaluate((e) => [e.scrollWidth, e.clientWidth]);
  expect(sizes[0]).toBeLessThanOrEqual(sizes[1]);
  for (const name of ['קובץ', 'בנייה אוטומטית', 'עזרה']) {
    await expect(page.getByRole('button', { name, exact: true })).toBeInViewport();
  }
  // the language switch does not cover any world
  const lang = (await page.locator('.lang-switch').boundingBox())!;
  const list = (await page.locator('.worlds-list').boundingBox())!;
  expect(lang.x >= list.x + list.width || lang.x + lang.width <= list.x).toBe(true);
});
