import {Page, Locator} from "@playwright/test";

export class LoginPage {

    readonly loginPage: Page;
    readonly registerYourAccountLink: Locator;

    constructor(loginPage: Page) {
        this.loginPage = loginPage;
        this.registerYourAccountLink = loginPage.getByTestId('register-link');
    }

    async clickRegisterYourAccountLink() {

        await this.registerYourAccountLink.click();

    }
}