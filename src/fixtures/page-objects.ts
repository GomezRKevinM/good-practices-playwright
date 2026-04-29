import { LoginPage } from '@pages/loginPage';
import { test as base } from '@playwright/test';

// Definimos solo lo que necesitamos inyectar
type testFixtures = {
    loginPage: LoginPage;
};

export const test = base.extend<testFixtures>({
    // No necesitamos redefinir 'page', Playwright ya lo hace eficientemente.
    // Simplemente inyectamos nuestro POM.
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        // Opcional: Podrías hacer el navigate aquí si TODOS tus tests 
        // que usan loginPage lo requieren, pero es mejor dejarlo en el test.
        await use(loginPage);
    }
});

export { expect } from '@playwright/test';