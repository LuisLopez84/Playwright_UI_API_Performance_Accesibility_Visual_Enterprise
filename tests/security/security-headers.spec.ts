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
Documentación:

Esta clase security-headers.spec.ts pertenece a la capa de Security Testing (OWASP) del framework y valida que el servidor devuelva HTTP Security Headers correctos.
Estos headers ayudan a proteger la aplicación contra ataques comunes del navegador.




Qué vulnerabilidades OWASP cubre?
Este test ayuda a prevenir problemas asociados con:
1. OWASP A05 – Security Misconfiguration
2 .OWASP A03 – Injection (XSS)
3. OWASP A02 – Cryptographic Failures

Muchos ataques del navegador se bloquean solo con headers correctos.

Qué hace exactamente este test?
Código:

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

El test realiza 4 pasos principales.




Paso 1 — Realizar request al servidor
const response = await request.get('/');

Playwright hace una petición HTTP directa al servidor.

Ejemplo real:
GET https://tuapp.com/

No abre navegador.
Es API-level security testing.




Paso 2 — Obtener los headers
const headers = response.headers();

Esto devuelve un objeto con todos los headers HTTP.

Ejemplo:

{
  "content-type": "text/html",
  "x-frame-options": "SAMEORIGIN",
  "x-content-type-options": "nosniff",
  "strict-transport-security": "max-age=31536000",
  ...
}




Paso 3 — Validar headers de seguridad
Ahora el test verifica varios headers importantes.



- Header 1 — X-Frame-Options
expect(headers['x-frame-options']).toBeTruthy();
Este header protege contra:

Clickjacking attacks

Ejemplo de ataque:
Un atacante carga tu sitio dentro de un iframe invisible y engaña al usuario para hacer clic.

Ejemplo de header correcto:
X-Frame-Options: DENY

o

X-Frame-Options: SAMEORIGIN



- Header 2 — X-Content-Type-Options
expect(headers['x-content-type-options']).toBe('nosniff');

Previene:
MIME sniffing attacks

El navegador no intentará adivinar el tipo de contenido.
Header correcto:

X-Content-Type-Options: nosniff
Esto evita ejecutar archivos maliciosos.




- Header 3 — X-XSS-Protection
expect(headers['x-xss-protection']).toBeTruthy();

Protege contra:
Cross Site Scripting (XSS)

Ejemplo:
X-XSS-Protection: 1; mode=block
Esto hace que el navegador bloquee scripts sospechosos.

Nota: algunos navegadores modernos ya no lo usan, pero sigue siendo común.





- Header 4 — Strict-Transport-Security (HSTS)
expect(headers['strict-transport-security']).toBeTruthy();

Este header obliga al navegador a usar HTTPS siempre.
Ejemplo:

Strict-Transport-Security: max-age=31536000; includeSubDomains

Esto evita ataques:
SSL stripping





- Header 5 — Content-Security-Policy (CSP)
expect(headers['content-security-policy']).toBeTruthy();

Este es uno de los headers más importantes.
Previene:

Cross Site Scripting (XSS)
Data injection
Malicious script loading

Ejemplo:
Content-Security-Policy:
default-src 'self';
script-src 'self';

Esto restringe de dónde se pueden cargar scripts.





-Qué detecta realmente el test?
Este test detecta si el servidor:

✔ configura headers de seguridad
✔ protege contra XSS
✔ evita clickjacking
✔ protege contra MIME sniffing
✔ obliga uso de HTTPS





- Qué pasa si el test falla?

Ejemplo:

Servidor responde:
HTTP/1.1 200 OK
Content-Type: text/html

Sin headers de seguridad.

Resultado:
TEST FAILED

Eso indica Security Misconfiguration.





- Por qué este test es muy importante?
Muchos ataques web funcionan solo porque faltan headers.
Ejemplo:

XSS
Clickjacking
Session hijacking
Data injection

Agregar estos headers puede bloquear ataques sin cambiar código.









Qué valida este test

Verifica protección contra ataques como:

Header	Protege contra
X-Frame-Options	Clickjacking
X-Content-Type-Options	MIME sniffing
X-XSS-Protection	XSS
Strict-Transport-Security	downgrade HTTPS
Content-Security-Policy	XSS / Script Injection
*/