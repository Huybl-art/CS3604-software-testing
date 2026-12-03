import { expect, test } from '@playwright/test';
import { button, installClock, openAirport, openHome, region } from '../baseline/helpers';

test('REQ-9.2 and REQ-9.3: The Chongqing airport link opens the selected city', async ({ page }) => {
  await installClock(page);
  await openHome(page);
  await openAirport(page);
  const directory = region(page, 'Domestic airports');
  await button(directory, 'C').click();
  await directory.getByRole('link', { name: 'Chongqing', exact: true }).click();
  await expect(region(page, 'Airport overview')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Chongqing');
});
