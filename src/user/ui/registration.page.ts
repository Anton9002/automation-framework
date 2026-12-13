import { Page, Locator } from "@playwright/test";
import { urls } from "../../urls";

export class RegistrationPage {

    readonly registrationPage: Page;
    readonly registrationPageUrl: string;
    readonly firstNameField: Locator;
    readonly lastNameField: Locator;
    readonly DoBField: Locator;
    readonly countryDropDown: Locator;
    readonly postCodeField: Locator;
    readonly houseNumberField: Locator;
    readonly streetNameField: Locator;
    readonly cityNameField: Locator;
    readonly stateNameField: Locator;
    readonly phoneNumberField: Locator;
    readonly emailField: Locator;
    readonly passwordField: Locator;
    readonly registerButton: Locator;

    constructor(registrationPage: Page) {
        this.registrationPage = registrationPage;
        this.registrationPageUrl = `${urls.ui_url}/auth/register`
        this.firstNameField = registrationPage.getByTestId('first-name');
        this.lastNameField = registrationPage.getByTestId('last-name');
        this.DoBField = registrationPage.getByTestId('dob');
        this.countryDropDown = registrationPage.getByTestId('country');
        this.postCodeField = registrationPage.getByTestId('postal_code');
        this.houseNumberField = registrationPage.getByTestId('house_number');
        this.streetNameField = registrationPage.getByTestId('street');
        this.cityNameField = registrationPage.getByTestId('city');
        this.stateNameField = registrationPage.getByTestId('state');
        this.phoneNumberField = registrationPage.getByTestId('phone');
        this.emailField = registrationPage.getByTestId('email');
        this.passwordField = registrationPage.getByTestId('password');
        this.registerButton = registrationPage.getByTestId('register-submit');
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
