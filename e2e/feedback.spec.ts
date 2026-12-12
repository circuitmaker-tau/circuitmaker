/** The lecturer's review of the mid-term report (12.12): delays off and on, the clock period, and running a sequence. */
import { expect, test } from '@playwright/test';
import { button, lamp, node, openExample } from './helpers';

test('without delays the MUX does not glitch; with them back on it does', async ({ page }) => {
  await openExample(page, 'mux2');
  const delays = page.getByRole('checkbox', { name: 'הרצה עם השהיות' });
  await delays.uncheck();
  await expect(page.locator('.sim-delays')).toContainText('Tp = 0');
  await node(page, 'S0').locator('.cm-switch').click();
  // everything arrives at once, so F stays 1 and nothing is left to run
  await expect(page.locator('.sim-state')).toHaveText('במנוחה');
  await expect(lamp(page, 'F')).toHaveText('1');
  await expect(page.locator('.timing-glitches')).toHaveCount(0);

  // back to S0 = 1, then the same change again, now with the delays
  await delays.check();
  await node(page, 'S0').locator('.cm-switch').click();
  await button(page, 'דלג לסוף').click();
  await node(page, 'S0').locator('.cm-switch').click();
  await button(page, 'דלג לסוף').click();
  await expect(page.locator('.timing-glitches')).toHaveText('ריצוד אחד');
});

test('the clock period can be made longer and shorter from the run bar', async ({ page }) => {
  await openExample(page, 'jk');
  const value = page.locator('.sim-clock-value');
  const before = await value.innerText();
  await page.getByRole('button', { name: 'שעון איטי יותר' }).click();
  await expect(value).not.toHaveText(before);
  await page.getByRole('button', { name: 'שעון מהיר יותר' }).click();
  await expect(value).toHaveText(before);
});

test('a state machine runs a whole sequence, next to the series of the solution', async ({ page }) => {
  await page.goto('./#/fsm');
  await page.getByRole('tab', { name: '3. הרצת סדרה' }).click();
  // homework 9: Z jumps after the bamba of 2 cycles and the one of 3
  await expect(page.locator('.fsm-seq-series')).toContainText('Z = 0000010000010000000');
  await expect(page.locator('.expr-verdict')).toContainText('זהה לסדרה הצפויה');

  // a D flip-flop on the output: the same series, one cycle late
  await page.getByRole('checkbox', { name: /דלגלג D על המוצא/ }).check();
  await expect(page.locator('.fsm-seq-series')).toContainText('Z = 0000001000001000000');
  await expect(page.locator('.expr-verdict')).toContainText('שונה מהסדרה הצפויה');

  // the airplane machine of exam 2026A, with two inputs
  await page.getByRole('button', { name: /מכונת המטוס/ }).click();
  await page.getByRole('tab', { name: '3. הרצת סדרה' }).click();
  await expect(page.locator('.expr-verdict')).toContainText('זהה לסדרה הצפויה');

  // a sequence of one's own
  await page.getByLabel('סדרת הקלט של XL').fill('11');
  await expect(page.getByRole('alert')).toContainText('אותו מספר מחזורים');
});
