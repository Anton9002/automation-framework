import {Page, Locator} from "@playwright/test";

export class RegistrationPage {

    readonly registrationPage: Page;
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
}