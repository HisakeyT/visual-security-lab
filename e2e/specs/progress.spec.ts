import { test, expect } from '@playwright/test';
import { openMission, runMission } from '../helpers/mission';
test('進捗保存と重複加点防止', async ({ page }) => {
  await openMission(page, 'idor');
  await runMission(page, 'defended', '403 Forbidden');
  const complete = page.getByRole('button', { name: 'ミッション達成を記録' });
  await complete.click();
  await complete.click();
  await page.goto('/');
  await expect(page.getByText('進捗 1 / 6 · 100 XP')).toBeVisible();
  await page.reload();
  await expect(page.getByText('進捗 1 / 6 · 100 XP')).toBeVisible();
});
