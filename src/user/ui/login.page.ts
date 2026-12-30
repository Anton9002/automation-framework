import { Page, Locator } from "@playwright/test";
import { urls } from "../../urls";

export class LoginPage {

  readonly loginPage: Page;
  readonly loginPageUrl: string;
  readonly loginEmailField: Locator;
  readonly loginEmailFieldError: Locator
  readonly loginPasswordField: Locator;
  readonly loginPasswordFieldError: Locator;
  readonly loginSubmitButton: Locator;
  readonly registerYourAccountLink: Locator;
  readonly forgotPasswordLink: Locator;

    constructor(loginPage: Page) {
      this.loginPage = loginPage;
      this.loginPageUrl = `${urls.ui_url}/auth/login`
      this.loginEmailField = loginPage.getByTestId('email')
      this.loginEmailFieldError= loginPage.getByTestId('email-error')
      this.loginPasswordField = loginPage.getByTestId('password')
      this.loginPasswordFieldError = loginPage.getByTestId('password-error')
      this.loginSubmitButton = loginPage.getByTestId('login-submit')
      this.registerYourAccountLink = loginPage.getByTestId('register-link')
      this.forgotPasswordLink = loginPage.getByTestId('forgot-password-link')
    }

  async clickRegisterYourAccountLink() {

      await this.registerYourAccountLink.click();

  }

  async inputEmail(value: string) {

    await this.loginEmailField.fill(value);

  }

  async inputPassword(value: string) {

    await this.loginPasswordField.fill(value);

  }

  async clickSubmitButton() {

    await this.loginSubmitButton.click();

  }

}
