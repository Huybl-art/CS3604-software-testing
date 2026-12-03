import { expect, test } from '@playwright/test';
import { button, field, installClock, openHome, region, searchFlights } from '../baseline/helpers';

test('REQ-2.8: Nearby fares do not report a minimum for a route with no matching flights', async ({ page }) => {
  await installClock(page);
  await openHome(page);
  await searchFlights(page, 'Beihai', 'Mars City', '2026-07-23');
  const flights = region(page, 'Flight list');
  await expect(flights.getByText('No flights found', { exact: true })).toBeVisible();
  const dateBar = region(page, 'Date bar');
  const july22 = button(dateBar, '2026-07-22');
  await july22.click();
  await expect(field(page, 'Departure date')).toHaveValue('2026-07-22');
  await expect(flights.getByText('No flights found', { exact: true })).toBeVisible();
  await expect(button(dateBar, '2026-07-22')).not.toContainText('¥320');
});
