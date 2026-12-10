import {Page, Locator} from "@playwright/test";

export class LoginPage {

    readonly loginPage: Page;
    readonly loginPageUrl: string;
    readonly registerYourAccountLink: Locator;

    constructor(loginPage: Page) {
        this.loginPage = loginPage;
        this.loginPageUrl = `${process.env.UI_URL}/auth/login`
        this.registerYourAccountLink = loginPage.getByTestId('register-link');
    }

    async clickRegisterYourAccountLink() {

        await this.registerYourAccountLink.click();

    }
}