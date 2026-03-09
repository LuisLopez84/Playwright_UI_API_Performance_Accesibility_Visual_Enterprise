import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('homepage accessibility scan', async ({ page }) => {

  await page.goto('/');

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa'])
    .analyze();

  expect(results.violations).toEqual([]);

});
















/*
Documentación:

Esta clase es la que habilita las pruebas de accesibilidad automáticas dentro de tu framework Playwright.
Es un tipo de pruebas no funcionales muy usadas hoy en proyectos enterprise porque muchas organizaciones deben cumplir estándares
como WCAG, ADA, EN-301-549, etc


Qué está validando el test
Este test usa axe-core, uno de los motores de accesibilidad más usados en el mundo.
Valida reglas del estándar:
WCAG (Web Content Accessibility Guidelines)
niveles:
WCAG Level A
WCAG Level AA
WCAG Level AAA

El test valida:
wcag2a
wcag2aa


Qué problemas detecta este test?
Este tipo de escaneo detecta automáticamente cosas como:
🔴 contraste de colores incorrecto
Ejemplo:

texto blanco
sobre fondo rojo

Si el contraste es menor a 4.5:1 → error.

🔴 controles sin etiquetas
Ejemplo:

<input type="text">

Sin label.
Para lectores de pantalla esto es inaccesible.

🔴 botones sin role o aria
Ejemplo:

<div onclick="login()">

Debe ser:

<button>

o tener:

role="button"

🔴 IDs duplicados
Ejemplo:

id="login-btn"
id="login-btn"

Esto rompe lectores de pantalla.

🔴 imágenes sin alt
Ejemplo:

<img src="logo.png">

Debe ser:
<img src="logo.png" alt="Bank logo">

Todo esto lo detecta axe-core automáticamente.



validar que no existan errores
expect(results.violations).toEqual([]);
Esto significa:
NO debe existir ninguna violación
Si el array viene vacío:
Test PASS
Si hay problemas:
Test FAIL
Ejemplo de error típico:

color contrast
missing alt text
aria-label missing
button without accessible name



Este template solo valida Login a nivel de accesibilidad
*/