import { test as base } from 'playwright-bdd';
import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';

type ApiContext = {
response?: any;
body?: any;
duration?: number;
};

export const test = base.extend<{ apiContext: ApiContext }>({
apiContext: async ({}, use) => {
    await use({});
  }
});

export const { Given, When, Then, Before, After } = createBdd(test);
export { expect };













/*
Documentación:

Esta clase es el corazón que conecta Cucumber-style BDD con Playwright.

Qué hace esta clase en el framework
Esta clase crea el "World" del framework BDD.
En BDD (Cucumber) el World es el contexto compartido entre los pasos:

Given
When
Then

La clase world.ts hace 3 cosas clave:

1. Define el contexto compartido de API
2. Conecta Playwright con Cucumber-style BDD
3. Exporta Given / When / Then para usarlos en los steps

Resumen:

world.ts sirve para:

1. Conectar Playwright con BDD
2. Exportar Given / When / Then
3. Crear el contexto compartido entre steps
4. Guardar datos de API (response, body, duration)
5. Permitir expect() en los steps
*/