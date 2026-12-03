/** Fixes after the usability test with five students (December 2026). */
import { expect, test } from '@playwright/test';
import { button, menuAction, node, openExample } from './helpers';

test('the toolbar keeps its actions in two menus, which open, close with Escape, and act', async ({ page }) => {
  await page.goto('./#/editor');
  const file = button(page, 'קובץ');
  await file.click();
  await expect(file).toHaveAttribute('aria-expanded', 'true');
  const items = page.getByRole('menu', { name: 'קובץ' }).getByRole('menuitem');
  await expect(items).toHaveText([
    'מעגל חדש',
    /ייבוא JSON/,
    /ייצוא JSON/,
    /שיתוף/,
  ]);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('menu')).toHaveCount(0);
  await expect(file).toHaveAttribute('aria-expanded', 'false');

  await menuAction(page, 'מעגל מביטוי');
  await expect(page.locator('.from-expression')).toBeVisible();
});

test('play is the main control; with nothing to run it says to click a switch', async ({ page }) => {
  await openExample(page, 'mux2');
  await expect(button(page, 'הפעלה')).toBeDisabled();
  await expect(page.locator('.sim-hint')).toHaveText('לחצו על מתג כדי להתחיל');
  await node(page, 'S0').locator('.cm-switch').click();
  await expect(page.locator('.sim-hint')).toHaveCount(0);
  await expect(button(page, 'עצירה')).toBeVisible();
});

test('a component added from the palette appears inside the view, near its middle', async ({ page }) => {
  await openExample(page, 'ripple');
  // look somewhere else on the canvas first
  const canvas = page.locator('.canvas');
  const box = (await canvas.boundingBox())!;
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await page.mouse.wheel(0, 300);
  await page.waitForTimeout(300);
  await button(page, 'מתג').click();
  const added = page.locator('.react-flow__node.selected, .react-flow__node').last();
  const b = (await added.boundingBox())!;
  expect(b.x).toBeGreaterThan(box.x);
  expect(b.x + b.width).toBeLessThanOrEqual(box.x + box.width);
  expect(b.y).toBeGreaterThan(box.y);
  expect(b.y + b.height).toBeLessThanOrEqual(box.y + box.height);
});

test('a switch can be dragged by its value too, and a click still flips it', async ({ page }) => {
  await openExample(page, 'mux2');
  const sw = node(page, 'S0').locator('.cm-switch');
  const before = (await node(page, 'S0').boundingBox())!;
  const b = (await sw.boundingBox())!;
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
  await page.mouse.down();
  await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2 + 80, { steps: 8 });
  await page.mouse.up();
  const after = (await node(page, 'S0').boundingBox())!;
  expect(after.y - before.y).toBeGreaterThan(30);
  await expect(sw).toHaveText('1');
  await sw.click();
  await expect(sw).toHaveText('0');
});

test('symbol buttons type into an expression; a requested circuit is a sum of products by default', async ({ page }) => {
  await page.goto('./#/editor');
  await menuAction(page, 'בקשת מעגל');
  await expect(page.getByLabel('בעזרת')).toHaveValue('sop');
  const field = page.getByLabel(/ביטוי לכל יציאה/);
  await field.fill('F = X0');
  const symbols = page.locator('.request-dialog').getByRole('group', { name: 'סמלים' });
  await symbols.getByRole('button', { name: 'מכפלה (AND): ·' }).click();
  await field.press('End');
  await page.keyboard.type('X1');
  await symbols.getByRole('button', { name: 'סכום (OR): +' }).click();
  await page.keyboard.type('X1');
  await symbols.getByRole('button', { name: "משלים (NOT): '" }).click();
  await page.keyboard.type('X2');
  await expect(field).toHaveValue("F = X0·X1 + X1'X2");
  await expect(page.locator('.request-dialog .request-ok')).toContainText('נכון בכל 8 השורות');
});
