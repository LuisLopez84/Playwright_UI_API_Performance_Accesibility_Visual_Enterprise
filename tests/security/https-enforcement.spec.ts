import { test, expect } from '@playwright/test';

test('HTTPS enforcement', async ({ page }) => {

  await page.goto('/');

  const url = page.url();

  expect(url.startsWith('https')).toBeTruthy();

});