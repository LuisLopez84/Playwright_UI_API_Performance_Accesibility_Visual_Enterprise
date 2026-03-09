import { test, expect } from '@playwright/test';

test('Login brute force protection', async ({ request }) => {

  for (let i = 0; i < 10; i++) {

    await request.post('/login', {
      data: {
        username: 'demo',
        password: 'wrongpassword'
      }
    });

  }

  const response = await request.post('/login', {
    data: {
      username: 'demo',
      password: 'wrongpassword'
    }
  });

  expect(response.status()).not.toBe(200);

});








/*
Docuementación:
Qué vulnerabilidad OWASP valida este test
Este test valida principalmente:

OWASP A07: Identification and Authentication Failures

Más específicamente:
Brute Force Attack


Qué es un ataque de fuerza bruta
Un atacante intenta muchas combinaciones de contraseña hasta adivinar la correcta.
Ejemplo:

usuario: demo
password:
123456
password
admin
qwerty
letmein
...
Si el sistema no bloquea intentos, es vulnerable.



Qué hace exactamente el test

Código:

import { test, expect } from '@playwright/test';

test('Login brute force protection', async ({ request }) => {

  for (let i = 0; i < 10; i++) {

    await request.post('/login', {
      data: {
        username: 'demo',
        password: 'wrongpassword'
      }
    });

  }

  const response = await request.post('/login', {
    data: {
      username: 'demo',
      password: 'wrongpassword'
    }
  });

  expect(response.status()).not.toBe(200);

});

Este test simula un atacante automático.




Paso 1 — Importar Playwright API testing
import { test, expect } from '@playwright/test';

Aquí se usa Playwright como cliente HTTP.

No usa browser.

Usa:
APIRequestContext



Paso 2 — Crear el test
Login brute force protection

Este test valida si el sistema:
bloquea múltiples intentos de login



Paso 3 — Simular múltiples intentos
for (let i = 0; i < 10; i++) {

Esto ejecuta 10 intentos de login fallidos.



Cada intento envía esta petición
await request.post('/login', {
  data: {
    username: 'demo',
    password: 'wrongpassword'
  }
});

Esto equivale a:

POST /login

Body:
username=demo
password=wrongpassword



Qué espera OWASP aquí
Un sistema seguro debería hacer algo como:

Intento 1 → permitido
Intento 2 → permitido
Intento 3 → permitido
Intento 4 → permitido
Intento 5 → bloqueado

Protecciones comunes:

Account lockout
Rate limiting
Captcha
IP blocking



Paso 4 — intento adicional
Después de los 10 intentos:

const response = await request.post('/login', {

Se intenta login una vez más.




Validación de seguridad
expect(response.status()).not.toBe(200);

Esto significa:
NO debería permitir login



Qué significan los resultados
Si el sistema responde
200 OK

Entonces:
VULNERABLE

Porque permitió demasiados intentos.
Si responde
401
403
429
423

Entonces:
PROTEGIDO

Ejemplos:
401 Unauthorized
429 Too Many Requests
423 Locked



Qué valida realmente este test?
Este test valida si tu sistema implementa:

Login rate limiting
Account lockout
Brute force protection




Por qué usar request y no page?

Usar request es mejor porque:

Más rápido
No abre navegador
Simula ataques reales

Un atacante no usa navegador, usa scripts.
El test simula exactamente eso.




Por qué este test es importante?
Muchísimas aplicaciones fallan aquí.
Ejemplo real:

LinkedIn
Twitter
WordPress

Han tenido problemas de brute force attacks.
*/