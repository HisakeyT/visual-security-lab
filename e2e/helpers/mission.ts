import { expect, type Page } from '@playwright/test';
export async function openMission(page: Page, id: string) {
  await page.goto('/?lesson=' + id);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
}
export async function runMission(page: Page, mode: 'normal' | 'problem' | 'defended', expected: string) {
  await page.getByRole('button', { name: mode === 'normal' ? '正常通信' : '問題を再現', exact: true }).click();
  const defense = page.getByRole('button', { name: /(?:所有者確認|権限確認|パスワード照合|回数制限|パラメータ化) (ON|OFF)/ });
  if ((await defense.textContent())?.includes('ON') !== (mode === 'defended')) await defense.click();
  await page.getByRole('button', { name: '実行 / 再実行' }).click();
  await expect(page.getByRole('img', { name: '応答完了' })).toBeVisible();
  const log = page.getByRole('heading', { name: '通信ログ' }).locator('..');
  await expect(log).toContainText(expected);
}
