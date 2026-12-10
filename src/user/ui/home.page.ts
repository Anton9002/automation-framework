import {Page, Locator} from '@playwright/test'

export class HomePage {

    readonly homePage: Page;
    readonly homePageUrl: string;
    readonly signInLink: Locator;

    constructor(homePage: Page) {
        this.homePage = homePage;
        this.homePageUrl = process.env.UI_URL;
        this.signInLink = homePage.getByTestId('nav-sign-in');

    }

    async openHomePage(): Promise<void> {

        await this.homePage.goto(this.homePageUrl);

    }

    async clickSignInLink(): Promise<void> {

        await this.signInLink.click();

    }
}