import { test, expect } from '@playwright/test';

test('SQL Injection protection', async ({ request }) => {

  const response = await request.post('/login', {
    data: {
      username: "' OR '1'='1",
      password: "' OR '1'='1"
    }
  });

  expect(response.status()).not.toBe(200);

});


/*
Qué valida este test
Intenta login con:
' OR '1'='1
Si el sistema responde 200 → vulnerable.

*/