import { expect, test } from '@playwright/test';
import { action, button, installClock, loginOwner, openBooking, openHome, radio, region, submitBooking, tab } from '../baseline/helpers';

test('REQ-8.3: A newly paid order without a voucher application appears in Pending vouchers', async ({ page }) => {
  await installClock(page);
  await openHome(page);
  await loginOwner(page, 'voucher_pending');
  await openBooking(page);
  await submitBooking(page);
  await expect(page.getByRole('heading', { name: 'Payment', exact: true })).toBeVisible();
  const number = await page.getByText(/^CTRIP\d+$/).innerText();
  await radio(page, 'Alipay').check();
  await button(page, 'Pay now').click();
  await expect(page.getByText('Payment successful', { exact: true })).toBeVisible();

  await action(page, 'More services').click();
  await action(page, 'Reimbursement vouchers').click();
  await tab(page, 'Pending').click();
  const pending = region(page, 'Pending vouchers');
  await expect(pending.getByText('CTRIP20260721005', { exact: true })).toBeVisible();
  await expect(pending.getByText(number, { exact: true })).toBeVisible();
});
