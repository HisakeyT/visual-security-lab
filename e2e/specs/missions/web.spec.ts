import { capture } from '../../helpers/capture';
import { test, expect } from '@playwright/test';
import { openMission } from '../../helpers/mission';
test('Web通信の200と404', async ({ page }, info) => {
  await openMission(page, 'web');
  await capture(page, info, '01-initial');
  await page.getByRole('button', { name: '公開ページを取得', exact: true }).click();
  await page.getByRole('button', { name: '通信開始 / 再実行' }).click();
  await expect(page.getByRole('img', { name: '応答完了' })).toBeVisible();
  await expect(page.getByRole('alert')).toContainText('200 OK');
  await capture(page, info, '02-normal');
  await page.getByRole('button', { name: '存在しないページを取得', exact: true }).click();
  await page.getByRole('button', { name: '通信開始 / 再実行' }).click();
  await expect(page.getByRole('img', { name: '応答完了' })).toBeVisible();
  await expect(page.getByRole('alert')).toContainText('404 Not Found');
  await capture(page, info, '03-missing');
});
