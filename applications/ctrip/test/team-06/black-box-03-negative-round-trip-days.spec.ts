import { expect, test } from '@playwright/test';
import { button, chooseDate, field, installClock, openHome, radio } from '../baseline/helpers';

test('REQ-2.3: Moving departure after the selected return does not show a negative trip duration', async ({ page }, testInfo) => {
  await installClock(page);
  await openHome(page);
  await chooseDate(page, 'Departure date', '2026-07-21');
  await button(page, 'Add return').click();
  await expect(radio(page, 'Round trip')).toBeChecked();
  await button(page, '2026-07-25').click();
  await expect(field(page, 'Return date')).toHaveValue('2026-07-25');
  await expect(page.getByText('4 days', { exact: true })).toBeVisible();

  await chooseDate(page, 'Departure date', '2026-07-26');
  await expect(field(page, 'Departure date')).toHaveValue('2026-07-26');
  await expect(radio(page, 'Round trip')).toBeChecked();
  const screenshot = testInfo.outputPath('journey-dates.png');
  await page.screenshot({ path: screenshot, fullPage: true, animations: 'disabled' });
  await testInfo.attach('journey-dates-after-departure-change', {
    path: screenshot,
    contentType: 'image/png',
  });

  const returnDate = await field(page, 'Return date').inputValue();
  await expect(
    page.getByText(/^-\d+ days?$/),
    `REQ-2.3: The trip must not display a negative duration after the departure moves to 2026-07-26 (return field: ${returnDate}).`,
  ).toBeHidden();
});
