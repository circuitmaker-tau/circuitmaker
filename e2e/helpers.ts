import type { Page } from '@playwright/test';

export async function openExample(page: Page, id: string) {
  await page.goto('./#/editor');
  await page.locator('select.examples').selectOption(id);
  // the circuit is fitted to the view once loaded
  await page.waitForTimeout(400);
}

export const node = (page: Page, id: string) => page.locator(`.react-flow__node[data-id="${id}"]`);
export const lamp = (page: Page, id: string) => node(page, id).locator('.cm-lamp');
export const button = (page: Page, name: string | RegExp) =>
  page.getByRole('button', { name, exact: typeof name === 'string' });

/** The toolbar keeps its actions in menus: open the right one and pick the action. */
const MENU_OF: Record<string, string> = {
  'מעגל חדש': 'קובץ',
  'ייבוא JSON': 'קובץ',
  'ייצוא JSON': 'קובץ',
  שיתוף: 'קובץ',
  'מעגל מביטוי': 'בנייה אוטומטית',
  'בקשת מעגל': 'בנייה אוטומטית',
  'New circuit': 'File',
  'Import JSON': 'File',
  'Export JSON': 'File',
  Share: 'File',
  'From expression': 'Build for me',
  'Request a circuit': 'Build for me',
};

export async function menuAction(page: Page, name: string) {
  await page.getByRole('button', { name: MENU_OF[name], exact: true }).click();
  await page.getByRole('menuitem', { name, exact: true }).click();
}
