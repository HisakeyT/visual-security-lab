import { capture } from '../../helpers/capture';
import { test } from '@playwright/test';
import { openMission, runMission } from '../../helpers/mission';
const cases = [
  ['authentication', '200 OK', '200 OK', '401 Unauthorized'],
  ['authorization', '200 OK', '200 OK', '403 Forbidden'],
  ['idor', 'alice@example.test', 'bob@example.test', '403 Forbidden'],
  ['brute', '200 OK', '401 Unauthorized × 100回', '429 Too Many Requests × 95回'],
  ['sql', '1件', '3件', '0件'],
] as const;
for (const [id, normal, problem, defended] of cases) {
  test(id + ' 正常・問題・防御', async ({ page }, info) => {
    if (id === 'brute') test.setTimeout(120_000);
    await openMission(page, id);
    await capture(page, info, '01-initial');
    await runMission(page, 'normal', normal);
    await capture(page, info, '02-normal');
    if (id === 'brute') {
      await page.getByRole('button', { name: '問題を再現' }).click();
      await page.getByRole('button', { name: '1ステップ' }).click();
      await capture(page, info, '03-attack-requests');
    }
    await runMission(page, 'problem', problem);
    await capture(page, info, '03-attack');
    await runMission(page, 'defended', defended);
    await capture(page, info, '04-defense');
  });
}
