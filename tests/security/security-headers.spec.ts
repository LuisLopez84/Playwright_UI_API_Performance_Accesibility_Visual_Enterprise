import { test, expect } from '@playwright/test';

test('Security Headers Validation', async ({ request }) => {

  const response = await request.get('/');

  const headers = response.headers();

  expect(headers['x-frame-options']).toBeTruthy();
  expect(headers['x-content-type-options']).toBe('nosniff');
  expect(headers['x-xss-protection']).toBeTruthy();
  expect(headers['strict-transport-security']).toBeTruthy();
  expect(headers['content-security-policy']).toBeTruthy();

});




/*
Qué valida este test

Verifica protección contra ataques como:

Header	Protege contra
X-Frame-Options	Clickjacking
X-Content-Type-Options	MIME sniffing
X-XSS-Protection	XSS
Strict-Transport-Security	downgrade HTTPS
Content-Security-Policy	XSS / Script Injection
*/