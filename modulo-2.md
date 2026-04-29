# Modúlo 2: Page Object Model (POM) y Fixtures

## 1. Conceptos Claves

* **Abstracción:** El test dice qué hacer; el POM dice como hacerlo.
* **Herencia:** Usar una `BasePage` para compartir la instancia de `page`.
* **Fixtures:** Inyección de dependencias. Elimina la necesidad de hacer `new PageObject(page)` manualmente en cada test.

## 2. Estructura de un POM Profesional (`loginPage.ts`)

```typescript
import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./basePage";

export class LoginPage extends BasePage {
    private title: Locator;
    private usernameInput: Locator;
    private passwordInput: Locator;
    private loginButton: Locator;

    constructor (page: Page){
        super(page);

        this.title = page.getByRole('heading', { name: 'Swag Labs' });
        this.usernameInput = page.getByTestId('username');
        this.passwordInput = page.getByTestId('password');
        this.loginButton = page.getByTestId('login-button');
    }

    async goto(){
        await this.page.goto('/')
    }

    async login(username: string, password: string){
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}
```

## 3. Implementación de Fixtures (`page-objects.ts`)

Extendemos la base para inyectar nuestros objetos automáticamente.

```typescript
import { test as base } from '@playwright/test';
import { LoginPage } from '@pages/loginPage';

type MyFixtures = {
    loginPage: LoginPage;
};

export const test = base.extend<MyFixtures>({
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    }
});
```

## 4. Anti patrón vs Buena práctica

* ✖️ **Mal:** Poner `expect(element).toBeVisible()` antes de cada `click()` dentro del POM. (Redundante por el auto-waiting). solo se utiliza en casos donde necesitemos ajustar el tiempo de waiting para el elemento.
* ✅ **Bien:** Mantener el POM libre de aserciones de negocio. El POM realiza acciones y devuelve datos; el test decide si esos datos son correctos.
* ✖️ **Mal:** Sobrecargar el `workerContext` innecesariamente (over-engineering).
* ✅ **Bien:** Usar la `page` nativa de Playwright para mantener los traces y reportes limpios y estándar.

