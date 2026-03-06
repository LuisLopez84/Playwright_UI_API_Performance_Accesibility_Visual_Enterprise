import { test as setup } from '@playwright/test';

setup('authenticate', async ({ page }) => {

  await page.goto('/');

  await page.fill('#username', 'demo');
  await page.fill('#password', 'demo123');
  await page.click('#login-btn');

  await page.waitForSelector('#app-view', { state: 'visible' });

  await page.context().storageState({
    path: 'storage/auth.json'
  });

});











/*
Esta clase crea una sesión autenticada reutilizable para todos los tests.

Esto se llama:
Authentication Setup + Storage State Reuse
Es una práctica muy usada en frameworks enterprise porque acelera muchísimo la ejecución de pruebas.


Objetivo de esta clase
Esta clase:
1. Hace login una sola vez
2. Guarda la sesión del usuario
3. Permite que todos los tests reutilicen esa sesión

Esto evita que cada test tenga que hacer login.


Conclusión
Esta clase sirve para:
✔ automatizar el login
✔ guardar sesión autenticada
✔ reutilizar cookies y tokens
✔ acelerar ejecución de tests
✔ evitar repetir login en cada test
*/