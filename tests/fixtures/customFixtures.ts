import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

export const test = base.extend({
loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  }
});























/**
Documentación:

*Esta clase crea una fixture personalizada llamada loginPage.
*En otras palabras:
*Le dice a Playwright:
*“Cuando un test necesite loginPage, crea automáticamente una instancia de LoginPage”.

*Qué problema resuelve
*Sin esta fixture tendrías que hacer esto en cada test:
*const loginPage = new LoginPage(page);
*Con la fixture puedes hacer simplemente:
*test('login test', async ({ loginPage }) => {
*/