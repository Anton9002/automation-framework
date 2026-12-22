import {test, expect} from '@playwright/test'
import {HomePage} from "../../../src/user/ui/home.page";
import {LoginPage} from "../../../src/user/ui/login.page";
import {RegistrationPage} from "../../../src/user/ui/registration.page";
import {newUserPayload, userRegisterFormErrors} from "../../../src/user/user.dto";
import {userDataGenerator} from "../../../src/user/user.factory";
import { getAdminToken } from '../../../src/user/ui/user.api';
import { getUsers, searchUsers } from '../../../src/user/ui/user.api';

test('Store new user', async ({page, request}) => {

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const registrationPage = new RegistrationPage(page);

    await test.step('Open the register page', async () => {

        await homePage.openHomePage();
        await homePage.clickSignInLink();

        await expect(page).toHaveURL(loginPage.loginPageUrl);

        await loginPage.clickRegisterYourAccountLink();

        await expect(page).toHaveURL(registrationPage.registrationPageUrl);

    })

    await test.step('Fill the customer registration form', async () => {

      await registrationPage.fillFirstName(newUserPayload.first_name);
      await registrationPage.fillLastName(newUserPayload.last_name);
      await registrationPage.fillDob(newUserPayload.dob);
      await registrationPage.selectCountry(newUserPayload.address.country);
      await registrationPage.fillPostalCode(newUserPayload.address.postal_code);
      await registrationPage.fillHouseNumber(newUserPayload.address.house_number);
      await registrationPage.fillStreetName(newUserPayload.address.street);
      await registrationPage.fillCityName(newUserPayload.address.city);
      await registrationPage.fillStateName(newUserPayload.address.state);
      await registrationPage.fillPhoneNumber(newUserPayload.phone);

      const userEmail = userDataGenerator().email;

      await registrationPage.fillEmail(userEmail);
      await registrationPage.fillPassword(newUserPayload.password);
      await registrationPage.clickRegisterButton();

      const adminToken = await getAdminToken(request)
      const usersList = await searchUsers(request, adminToken, userEmail)

      expect(usersList.data[0]).toMatchObject({ email: userEmail })

    })

})

test('Fields validation', async ({ page, request }) => {

  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  const registrationPage = new RegistrationPage(page);

  await test.step('Open the register page', async () => {

      await homePage.openHomePage();
      await homePage.clickSignInLink();

      await expect(page).toHaveURL(loginPage.loginPageUrl);

      await loginPage.clickRegisterYourAccountLink();

      await expect(page).toHaveURL(registrationPage.registrationPageUrl);

  })

  await test.step('Store new user with empty fields', async () => {

    await registrationPage.clickRegisterButton();

    await expect(page).toHaveURL(registrationPage.registrationPageUrl)
    await expect(registrationPage.firstNameError).toBeVisible()
    await expect(registrationPage.firstNameError).toHaveText(userRegisterFormErrors.firstNameEmptyErrorText)
    await expect(registrationPage.lastNameError).toBeVisible()
    await expect(registrationPage.lastNameError).toHaveText(userRegisterFormErrors.lastNameErrorText)
    await expect(registrationPage.DoBError).toBeVisible()
    await expect(registrationPage.DoBError).toHaveText(`
      ${userRegisterFormErrors.DoBFormatErrorText}
      ${userRegisterFormErrors.DoBErrorText}`)
    await expect(registrationPage.countryError).toBeVisible()
    await expect(registrationPage.countryError).toHaveText(userRegisterFormErrors.countryErrorText)
    await expect(registrationPage.postalCodeError).toBeVisible()
    await expect(registrationPage.postalCodeError).toHaveText(userRegisterFormErrors.postCodeErrorText)
    await expect(registrationPage.houseNumberError).toBeVisible()
    await expect(registrationPage.houseNumberError).toHaveText(userRegisterFormErrors.houseNumberErrorText)
    await expect(registrationPage.streetNameError).toBeVisible()
    await expect(registrationPage.streetNameError).toHaveText(userRegisterFormErrors.streetErrorText)
    await expect(registrationPage.cityNameError).toBeVisible()
    await expect(registrationPage.cityNameError).toHaveText(userRegisterFormErrors.cityErrorText)
    await expect(registrationPage.stateNameError).toBeVisible()
    await expect(registrationPage.stateNameError).toHaveText(userRegisterFormErrors.stateErrorText)
    await expect(registrationPage.phoneNumberError).toBeVisible()
    await expect(registrationPage.phoneNumberError).toHaveText(userRegisterFormErrors.phoneNumberErrorText)
    await expect(registrationPage.emailError).toBeVisible()
    await expect(registrationPage.emailError).toHaveText(userRegisterFormErrors.emailErrorText)
    await expect(registrationPage.passwordError).toBeVisible()
    await expect(registrationPage.passwordError).toHaveText(`
      ${userRegisterFormErrors.passwordErrorText}
      ${userRegisterFormErrors.passwordLengthErrorText}
      ${userRegisterFormErrors.passwordFormatErrorText}`)

  })

  await test.step('Store new user with incorrect format data', async () => {

    await registrationPage.fillDob('1')
    await registrationPage.fillPhoneNumber('qwerty')
    await registrationPage.fillEmail('qwerty')
    await registrationPage.clickRegisterButton()

    await expect(registrationPage.DoBError).toHaveText(userRegisterFormErrors.DoBFormatErrorText)
    await expect(registrationPage.phoneNumberError).toHaveText(userRegisterFormErrors.phoneNumberFormatErrorText)
    await expect(registrationPage.emailError).toHaveText(userRegisterFormErrors.emailFormatErrorText)

  })

  await test.step('Store new user with incorrect data', async () => {

    await registrationPage.fillFirstName('John'.repeat(11));
    await registrationPage.fillLastName('Doe'.repeat(7));
    await registrationPage.fillDob(newUserPayload.dob);
    await registrationPage.selectCountry(newUserPayload.address.country);
    await registrationPage.fillPostalCode(newUserPayload.address.postal_code);
    await registrationPage.fillHouseNumber(newUserPayload.address.house_number);
    await registrationPage.fillStreetName(newUserPayload.address.street);
    await registrationPage.fillCityName(newUserPayload.address.city);
    await registrationPage.fillStateName(newUserPayload.address.state);
    await registrationPage.fillPhoneNumber(newUserPayload.phone);

    const adminToken = await getAdminToken(request)
    const usersList = await getUsers(request, adminToken)

    await registrationPage.fillEmail(usersList.data[0].email);
    await registrationPage.fillPassword(newUserPayload.password);
    await registrationPage.clickRegisterButton();

    await expect(registrationPage.registerError).toHaveText(`
      ${userRegisterFormErrors.firstNameTooLongErrorText}
      ${userRegisterFormErrors.lastNameTooLongErrorText}
      ${userRegisterFormErrors.emailExistsErrorText}`)

  })

})
