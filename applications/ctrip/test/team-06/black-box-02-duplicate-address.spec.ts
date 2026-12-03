import { expect, test } from '@playwright/test';
import { button, createAddress, field, installClock, isolatedName, openCommon, openHome, record, region } from '../baseline/helpers';

test('REQ-5.5: Saving the same mailing address twice leaves one business record after reload', async ({ page }, testInfo) => {
  await installClock(page);
  await openHome(page);
  await openCommon(page, 'address_create', 'Addresses');
  const recipient = isolatedName('Same mailing address', testInfo);
  const addressList = region(page, 'Address list');
  const matching = record(addressList, recipient);
  await createAddress(page, recipient);
  await expect(matching).toHaveCount(1);

  await button(page, 'Add address').click();
  const form = region(page, 'Add address');
  const values = {
    Recipient: recipient,
    City: 'Shanghai',
    District: 'Pudong New Area',
    'Street address': 'No. 100 Century Avenue',
    'Mobile number': '13800000027',
  };
  for (const [label, value] of Object.entries(values)) {
    await field(form, label).fill(value);
  }
  const [saveResponse] = await Promise.all([
    page.waitForResponse(response => new URL(response.url()).pathname === '/api' && response.request().method() === 'POST'),
    button(form, 'Save address').click(),
  ]);
  await saveResponse.finished();
  await page.reload();
  await expect(matching.first()).toContainText('No. 100 Century Avenue');
  await expect(matching).toHaveCount(1);
});
