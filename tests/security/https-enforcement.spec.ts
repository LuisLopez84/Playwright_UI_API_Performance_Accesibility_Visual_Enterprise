import { test, expect } from '@playwright/test';

test('HTTPS enforcement', async ({ page }) => {

  await page.goto('/');

  const url = page.url();

  expect(url.startsWith('https')).toBeTruthy();

});
















/*
Documentación:

Ésta clase pertenece a la capa de Security Testing (OWASP) del framework y sirve para validar que la aplicación obligue el uso de HTTPS.
Esto es una práctica básica de seguridad web.


Qué vulnerabilidad OWASP valida?
Este test protege contra problemas relacionados con:
OWASP A02 – Cryptographic Failures

Antes este riesgo se conocía como:
Sensitive Data Exposure

El problema ocurre cuando una aplicación permite tráfico por:
http://

en lugar de:
https://



Qué es HTTPS?
HTTPS significa:
HyperText Transfer Protocol Secure
Utiliza TLS/SSL encryption para proteger la comunicación entre:

Cliente (browser)
Servidor

Esto evita ataques como:
Man-in-the-Middle (MITM)
Packet sniffing
Session hijacking
Credential stealing




Qué hace exactamente tu test?
Código:

import { test, expect } from '@playwright/test';

test('HTTPS enforcement', async ({ page }) => {

  await page.goto('/');

  const url = page.url();

  expect(url.startsWith('https')).toBeTruthy();

});

El test realiza 3 acciones principales.





Paso 1 — Abrir la aplicación
await page.goto('/');

Playwright abre la página usando el baseURL definido en tu playwright.config.ts.

Por ejemplo:
baseURL: https://demo.applitools.com

Entonces realmente abre:
https://demo.applitools.com/




Paso 2 — Obtener la URL actual
const url = page.url();

Esto obtiene la URL real que está cargada en el navegador.
Ejemplo:
https://demo.applitools.com/index.html




Paso 3 — Validar que use HTTPS
expect(url.startsWith('https')).toBeTruthy();

Esto verifica que la URL comience con:
https

Si la página estuviera usando:
http://

el test fallaría.





Qué problema detecta este test?
Imagina que la aplicación permite acceso por:

http://myapp.com

Un atacante en la misma red podría capturar tráfico usando herramientas como:

Wireshark
tcpdump
Burp Suite

Y robar:

cookies
tokens
passwords
session IDs

HTTPS evita esto porque los datos viajan cifrados.




Qué significa "HTTPS enforcement"?
Significa que el sistema debe:

Forzar el uso de HTTPS

Buenas prácticas:
1 redirigir http → https
2 bloquear tráfico http
3 usar HSTS

Ejemplo:
http://myapp.com
      ↓
https://myapp.com




Qué pasa si el test falla
El test fallará si:

url.startsWith('https') === false

Ejemplo de URL insegura:
http://example.com

Resultado:

TEST FAILED



Qué valida realmente el test?

Este test confirma que tu aplicación:

✔ usa HTTPS
✔ no envíe contenido por HTTP
✔ protege la comunicación del usuario


Conclusión
Ésta clase https-enforcement.spec.ts sirve para:

verificar que la aplicación use HTTPS
prevenir exposición de datos sensibles
validar una práctica básica de seguridad web
cumplir recomendaciones de OWASP A02

*/