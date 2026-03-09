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
Documentación:

La clase sql-injection.spec.ts pertenece a la capa de Security Testing (OWASP) del framework y su objetivo es
verificar que el backend no sea vulnerable a SQL Injection cuando procesa el login.

Qué vulnerabilidad OWASP valida?
Este test protege contra:

OWASP Top 10 A03: Injection

Más específicamente:
SQL Injection
Es una de las vulnerabilidades más críticas en aplicaciones web.




Qué es SQL Injection?
SQL Injection ocurre cuando una aplicación construye consultas SQL usando datos del usuario sin validarlos.

Ejemplo vulnerable:
SELECT * FROM users
WHERE username = 'USER_INPUT'
AND password = 'USER_INPUT'

Si un atacante envía:

' OR '1'='1

La consulta se convierte en:

SELECT * FROM users
WHERE username = '' OR '1'='1'
AND password = '' OR '1'='1'

La condición siempre es verdadera.

Resultado:

LOGIN BYPASS
El atacante entra sin conocer la contraseña.





Qué hace exactamente el test?
Código:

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

Este test simula un ataque real de SQL Injection contra el endpoint de login.





Paso 1 — Importar Playwright
import { test, expect } from '@playwright/test';

Aquí usa Playwright API testing, no navegador.

Esto significa:
la prueba ataca directamente el backend




Paso 2 — Ejecutar request malicioso
const response = await request.post('/login', {

Playwright envía un POST HTTP al endpoint de login.

Ejemplo real:
POST /login




Paso 3 — Enviar payload de SQL Injection

Payload:

username: "' OR '1'='1",
password: "' OR '1'='1"

Este es uno de los payloads clásicos de SQL injection.
Se interpreta como:

username = '' OR '1'='1'

La expresión:

'1'='1'
siempre es true.





Qué intenta hacer el atacante?
El atacante intenta que la base de datos evalúe:

WHERE username='' OR '1'='1'

Esto devuelve todos los usuarios.
Entonces el sistema podría autenticarlo como:
primer usuario encontrado

Muchas veces:
admin





Validación del test

El test verifica:
expect(response.status()).not.toBe(200);

Esto significa:
EL LOGIN NO DEBE SER EXITOSO




Qué resultados son seguros?
Respuestas correctas podrían ser:

401 Unauthorized
403 Forbidden
400 Bad Request
Eso significa que el sistema bloqueó la inyección.





Qué resultado sería vulnerable?
Si el servidor responde:

200 OK
Eso significa:
SQL Injection exitosa
Y el test fallará.





Qué detecta realmente este test?

Este test detecta si el backend:

✔ usa prepared statements
✔ valida inputs
✔ usa ORM seguro
✔ sanitiza datos

Si no lo hace, la inyección puede funcionar.
*/