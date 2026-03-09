import { Page, Locator } from '@playwright/test';

export class LoginPage {

  readonly page: Page;
  readonly accountInput: Locator;
  readonly pinInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.accountInput = page.getByLabel('Account Number');
    this.pinInput = page.getByLabel('PIN');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async login(account: string, pin: string) {
    await this.accountInput.fill(account);
    await this.pinInput.fill(pin);
    await this.loginButton.click();
  }
}








/*
Documentación:

La clase LoginPage.ts es una de las piezas más importantes del actual framework de automatización.
Representa lo que en testing se conoce como Page Object Model (POM).

/**
 * LoginPage
 *
 * Representa la página de Login de la aplicación bancaria.
 *
 * Implementa el patrón Page Object Model (POM) para encapsular:
 * - locators de la página
 * - acciones de login
 *
 * Beneficios:
 * - evita duplicación de código
 * - centraliza locators
 * - facilita mantenimiento del framework
 *
 * Uso:
 * const loginPage = new LoginPage(page);
 * await loginPage.goto();
 * await loginPage.login('ACC001','1234');
 */

*/
