import { LoginPage } from "@pages/loginPage";
import { test, expect, Page } from "@playwright/test";

test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    loginPage.goto();
})

test.describe('Login', ()=>{
    test('should login successfully with valid credentials', {tag: ['@smoke']}, async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(page).toHaveURL('/inventory.html');
    });

    test('should show error message with invalid credentials', {tag: ['@regression']}, async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.login('invalid_user', 'invalid_password');
        const errorMessage = page.locator('[data-test="error"]');
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
    });

})