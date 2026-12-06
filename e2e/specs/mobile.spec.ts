import { capture } from '../helpers/capture';
import { test, expect } from '@playwright/test';
import { openMission, runMission } from '../helpers/mission';
test.use({ viewport: { width: 375, height: 812 }, isMobile: true, hasTouch: true });
test('モバイルでIDORを操作', async ({ page }, info) => {
  await openMission(page, 'idor');
  await runMission(page, 'defended', '403 Forbidden');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await capture(page, info, '06-mobile');
});

test('モバイルでブルートフォースの通信経路を確認', async ({ page }, info) => {
  await openMission(page, 'brute');
  await expect(page.getByText('ブラウザ → 認証サーバー → DB')).toBeVisible();
  await runMission(page, 'defended', '429 Too Many Requests × 95回');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await capture(page, info, '07-brute-mobile');
});
