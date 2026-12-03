import { expect, test } from '@playwright/test';
import { button, checkbox, chooseDate, field, flight, installClock, openHome } from '../baseline/helpers';

test('REQ-2.5: Returning from fare details preserves preferences for the same flight search', async ({ page }) => {
  await installClock(page);
  await openHome(page);
  await field(page, 'Origin').fill('Chengdu');
  await field(page, 'Destination').fill('Guangzhou');
  await chooseDate(page, 'Departure date', '2026-07-21');
  await field(page, 'Cabin class').selectOption({ label: 'Business' });
  await checkbox(page, 'Traveling with children').check();
  await button(page, 'Search flights').click();
  await expect(field(page, 'Cabin class')).toHaveValue('Business');
  await expect(page.getByText('Children included', { exact: true })).toBeVisible();

  const selected = flight(page, 'JD5162');
  await button(selected, 'Show fares').click();
  await button(selected.getByRole('group', { name: 'Economy fare' }), 'Book').click();
  await expect(page.getByRole('heading', { name: 'Book flight', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Flight results', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Flight results', exact: true })).toBeVisible();
  await expect.soft(field(page, 'Cabin class')).toHaveValue('Business');
  await expect(page.getByText('Children included', { exact: true })).toBeVisible();
});
