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
