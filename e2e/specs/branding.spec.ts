import { expect, test } from '@playwright/test';

test('favicon and social preview metadata reference the branding assets', async ({ page }) => {
  await page.goto('/');
  const siteUrl = 'https://hisakeyt.github.io/visual-security-lab/';
  const imageUrl = new URL('og-image.png', siteUrl).href;

  const icon = page.locator('link[rel="icon"]');
  await expect(icon).toHaveAttribute('type', 'image/svg+xml');
  const iconUrl = new URL((await icon.getAttribute('href'))!, page.url());
  const iconResponse = await page.request.get(iconUrl.href);
  expect(iconResponse.ok()).toBeTruthy();
  expect(iconResponse.headers()['content-type']).toContain('image/svg+xml');

  await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
    'content',
    'Visual Security Lab',
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', siteUrl);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', imageUrl);
  await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute('content', '1200');
  await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute('content', '630');
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    'content',
    'summary_large_image',
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', imageUrl);

  // Check the same public asset locally, without contacting the deployed site.
  const image = await page.request.get(new URL('og-image.png', page.url()).href);
  expect(image.ok()).toBeTruthy();
  expect(image.headers()['content-type']).toContain('image/png');
  const png = await image.body();
  expect(png.readUInt32BE(16)).toBe(1200);
  expect(png.readUInt32BE(20)).toBe(630);
});
