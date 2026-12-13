import { Page, Locator } from "@playwright/test";
import { urls } from "../../urls";

export class LoginPage {

    readonly loginPage: Page;
    readonly loginPageUrl: string;
    readonly registerYourAccountLink: Locator;

    constructor(loginPage: Page) {
        this.loginPage = loginPage;
        this.loginPageUrl = `${urls.ui_url}/auth/login`
        this.registerYourAccountLink = loginPage.getByTestId('register-link');
    }

    async clickRegisterYourAccountLink() {

        await this.registerYourAccountLink.click();

    }
}
