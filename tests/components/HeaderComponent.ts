import { Page, Locator } from '@playwright/test';

export class HeaderComponent {

  readonly page: Page;
  readonly logoutBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.logoutBtn = page.getByRole('button', { name: 'Logout' });
  }

  async logout() {
    await this.logoutBtn.click();
  }
}















/**
Documentación:

*Esta clase representa el encabezado (header) de la aplicación.
*En automatización se llama:
*Component Object Model
*Es una evolución del Page Object Model (POM).

*Qué problema resuelve
*En muchas aplicaciones el header aparece en todas las páginas:
*Dashboard
*Perfil
*Transferencias
*Pagos
*Configuración
*Y el header normalmente contiene:
*botón logout
*menú usuario
*logo
*navegación

*Si repites los locators en todas las páginas, el framework se vuelve difícil de mantener.

*La clase HeaderComponent sirve para:

*modelar el header de la aplicación
*centralizar locators del header
*reutilizar acciones del header
*evitar duplicación de código
*mejorar mantenimiento del framework
*/