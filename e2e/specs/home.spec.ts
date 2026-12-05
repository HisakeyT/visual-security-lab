import { test, expect } from '@playwright/test';
test('ミッション一覧', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'ミッション開始' })).toHaveCount(6);
});
