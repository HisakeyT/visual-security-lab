import { capture } from '../helpers/capture';
import { test, expect } from '@playwright/test';
test('ミッション一覧', async ({ page }, info) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'ミッション開始' })).toHaveCount(6);
  await capture(page, info, 'home');
});
