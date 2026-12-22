import { Page, Locator } from "@playwright/test";
import { urls } from "../../urls";

export class RegistrationPage {

  readonly registrationPage: Page;
  readonly registrationPageUrl: string;
  readonly firstNameField: Locator;
  readonly firstNameError: Locator;
  readonly lastNameField: Locator;
  readonly lastNameError: Locator;
  readonly DoBField: Locator;
  readonly DoBError: Locator;
  readonly countryDropDown: Locator;
  readonly countryError: Locator;
  readonly postCodeField: Locator;
  readonly postalCodeError: Locator;
  readonly houseNumberField: Locator;
  readonly houseNumberError: Locator;
  readonly streetNameField: Locator;
  readonly streetNameError: Locator;
  readonly cityNameField: Locator;
  readonly cityNameError: Locator;
  readonly stateNameField: Locator;
  readonly stateNameError: Locator;
  readonly phoneNumberField: Locator;
  readonly phoneNumberError: Locator;
  readonly emailField: Locator;
  readonly emailError: Locator;
  readonly passwordField: Locator;
  readonly passwordError: Locator;
  readonly registerButton: Locator;
  readonly registerError: Locator;

    constructor(registrationPage: Page) {
      this.registrationPage = registrationPage;
      this.registrationPageUrl = `${urls.ui_url}/auth/register`
      this.firstNameField = registrationPage.getByTestId('first-name');
      this.firstNameError = registrationPage.getByTestId('first-name-error');
      this.lastNameField = registrationPage.getByTestId('last-name');
      this.lastNameError = registrationPage.getByTestId('last-name-error')
      this.DoBField = registrationPage.getByTestId('dob');
      this.DoBError = registrationPage.getByTestId('dob-error')
      this.countryDropDown = registrationPage.getByTestId('country');
      this.countryError = registrationPage.getByTestId('country-error')
      this.postCodeField = registrationPage.getByTestId('postal_code');
      this.postalCodeError = registrationPage.getByTestId('postal_code-error');
      this.houseNumberField = registrationPage.getByTestId('house_number');
      this.houseNumberError = registrationPage.getByTestId('house_number-error');
      this.streetNameField = registrationPage.getByTestId('street');
      this.streetNameError = registrationPage.getByTestId('street-error')
      this.cityNameField = registrationPage.getByTestId('city');
      this.cityNameError = registrationPage.getByTestId('city-error');
      this.stateNameField = registrationPage.getByTestId('state');
      this.stateNameError = registrationPage.getByTestId('state-error')
      this.phoneNumberField = registrationPage.getByTestId('phone');
      this.phoneNumberError = registrationPage.getByTestId('phone-error')
      this.emailField = registrationPage.getByTestId('email');
      this.emailError = registrationPage.getByTestId('email-error')
      this.passwordField = registrationPage.getByTestId('password');
      this.passwordError = registrationPage.getByTestId('password-error')
      this.registerButton = registrationPage.getByTestId('register-submit');
      this.registerError = registrationPage.getByTestId('register-error')
    }

    async fillFirstName(value: string) {

        await this.firstNameField.fill(value);

    }

    async fillLastName(value: string) {

        await this.lastNameField.fill(value);

    }

    /**
    @param value YYYY-MM-DD
     */

    async fillDob(value: string) {

        await this.DoBField.fill(value);

    }

    async selectCountry(value: string) {

        await this.countryDropDown.selectOption(value);

    }

    async fillPostalCode(value: string) {

        await this.postCodeField.fill(value);

    }

    async fillHouseNumber(value: string) {

        await this.houseNumberField.fill(value);

    }

    async fillStreetName(value: string) {

        await this.streetNameField.fill(value);

    }

    async fillCityName(value: string) {

        await this.cityNameField.fill(value);

    }

    async fillStateName(value: string) {

        await this.stateNameField.fill(value);

    }

    async fillPhoneNumber(value: string) {

        await this.phoneNumberField.fill(value);

    }

    async fillEmail(value: string) {

        await this.emailField.fill(value);

    }

    async fillPassword(value: string) {

        await this.passwordField.fill(value);

    }

    async clickRegisterButton() {

        await this.registerButton.click();

    }

}
