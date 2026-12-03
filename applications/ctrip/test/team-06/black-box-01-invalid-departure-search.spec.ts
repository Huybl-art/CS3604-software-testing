import { expect, test } from '@playwright/test';
import { button, field, installClock, openHome } from '../baseline/helpers';

test('REQ-2.3: Homepage search rejects invalid manually entered departure dates', async ({ page }) => {
  await installClock(page);

  const departure = field(page, 'Departure date');
  await openHome(page);
  await departure.click();
  await expect(button(page, '2026-07-18')).toBeDisabled();

  for (const invalidDate of ['2026-07-18', '2026-07-40']) {
    await openHome(page);
    await field(page, 'Origin').fill('Chengdu');
    await field(page, 'Destination').fill('Guangzhou');
    await departure.fill(invalidDate);
    await button(page, 'Search flights').click();

    const submittedDate = new RegExp('#/flights\\?(?:[^#]*&)?date=' + invalidDate + '(?:&|$)');
    await expect.soft(page, 'Search should reject departure date ' + invalidDate).not.toHaveURL(submittedDate);
  }
});
