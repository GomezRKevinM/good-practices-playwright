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