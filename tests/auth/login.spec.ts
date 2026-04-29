import { test } from "@fixtures/page-objects";
import { expect } from "@playwright/test";

test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
})

test.describe('Login', ()=>{
    
    test('should login successfully with valid credentials', {tag: ['@smoke']}, async ({ loginPage }) => {
        await loginPage.login('standard_user', 'secret_sauce');
        await expect(loginPage.page).toHaveURL('/inventory.html');
    });

    test('should show error message with invalid credentials', {tag: ['@regression']}, async ({ loginPage }) => {
        await loginPage.login('invalid_user', 'invalid_password');
        const errorMessage = loginPage.page.locator('[data-test="error"]');
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
    });

})