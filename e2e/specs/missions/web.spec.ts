import { capture } from '../../helpers/capture';
import { test, expect } from '@playwright/test';
import { openMission } from '../../helpers/mission';
test('Web通信の200と404', async ({ page }, info) => {
  await openMission(page, 'web');
  await capture(page, info, '01-initial');
  await page.getByRole('button', { name: '公開ページ', exact: true }).click();
  await page.getByRole('button', { name: '通信開始', exact: true }).click();
  await expect(page.getByRole('img', { name: '200 OK' })).toBeVisible();
  await capture(page, info, '02-normal');
  await page.getByRole('button', { name: '存在しないページ', exact: true }).click();
  await page.getByRole('button', { name: '通信開始', exact: true }).click();
  await expect(page.getByRole('img', { name: '404 Not Found' })).toBeVisible();
  await capture(page, info, '03-missing');
});
