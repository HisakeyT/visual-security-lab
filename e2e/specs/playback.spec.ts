import { test, expect } from '@playwright/test';
import { openMission } from '../helpers/mission';
test('ステップ・再生・停止・再開', async ({ page }) => {
  await openMission(page, 'idor');
  await page.getByRole('button', { name: '1ステップ' }).click();
  await expect(page.getByRole('heading', { name: '通信ログ' }).locator('..')).toContainText('1. ブラウザ → サーバー');
  await page.getByRole('button', { name: '実行 / 再実行' }).click();
  await page.getByRole('button', { name: '停止', exact: true }).click();
  await expect(page.getByRole('button', { name: '再開', exact: true })).toBeEnabled();
  await page.getByRole('button', { name: '再開', exact: true }).click();
  await expect(page.getByRole('img', { name: '応答完了' })).toBeVisible();
});
