import {Page, Locator} from '@playwright/test'

export class HomePage {

    readonly homePage: Page;
    readonly signInLink: Locator;

    constructor(homePage: Page) {
        this.homePage = homePage;
        this.signInLink = homePage.getByTestId('nav-sign-in');

    }

    async openHomePage(): Promise<void> {

        await this.homePage.goto(`${process.env.UI_URL}`)

    }

    async clickSignInLink(): Promise<void> {

        await this.signInLink.click();

    }
}