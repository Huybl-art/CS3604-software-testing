import { expect, test } from '@playwright/test';
import { button, field, installClock, isolatedName, openCommon, openHome, record, region } from '../baseline/helpers';

test('REQ-5.3 and REQ-3.3: An invalid ID is not saved as a reusable traveler', async ({ page }, testInfo) => {
  await installClock(page);
  await openHome(page);
  await openCommon(page, 'traveler_create', 'Travelers');
  const name = isolatedName('Wang Wu invalid ID', testInfo);
  await button(page, 'Add traveler').click();
  const form = region(page, 'Add traveler');
  const travelers = region(page, 'Traveler list');
  await field(form, 'Full name').fill(name);
  await field(form, 'ID number').fill('123');
  await button(form, 'Save traveler').click();
  await expect(form.getByRole('alert').or(record(travelers, name))).toBeVisible();
  await expect(record(travelers, name)).toHaveCount(0);
  await expect(form).toBeVisible();
});
