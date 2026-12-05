import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './specs',
  outputDir: '../test-results',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [['list'], ['html', { outputFolder: '../playwright-report', open: 'never' }]],
  use: { baseURL: 'http://127.0.0.1:5174', video: 'on', trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: { command: 'npm run dev -- --host 0.0.0.0', cwd: '..', url: 'http://127.0.0.1:5174', reuseExistingServer: !process.env.CI },
});
