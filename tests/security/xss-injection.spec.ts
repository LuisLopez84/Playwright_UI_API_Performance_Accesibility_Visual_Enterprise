import { test, expect } from '@playwright/test';

test('XSS Injection protection', async ({ page }) => {

  await page.goto('/');

  const payload = "<script>alert('xss')</script>";

  await page.fill('input[name="account"]', payload);
  await page.fill('input[name="pin"]', payload);

  await page.click('button[type="submit"]');

  const content = await page.content();

  expect(content).not.toContain(payload);

});



