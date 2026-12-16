import {test, expect} from '@playwright/test'
import {HomePage} from "../../../src/user/ui/home.page";
import {LoginPage} from "../../../src/user/ui/login.page";
import {RegistrationPage} from "../../../src/user/ui/registration.page";
import {newUserPayload, userRegisterFormErrors} from "../../../src/user/user.dto";
import {userDataGenerator} from "../../../src/user/user.factory";
import {userEndpoints} from "../../../src/user/api/user.endpoints";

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

        const responseLogin = await request.post(userEndpoints.login, {

            data: {

                "email": "admin@practicesoftwaretesting.com",
                "password": "welcome01",

            }

        });

        expect(responseLogin.ok).toBeTruthy();

        let responseJson = await responseLogin.json();
      const accessToken = responseJson.access_token;

        const responseSearch = await request.get(userEndpoints.search, {

            headers: {

                Authorization: `Bearer ${accessToken}`

            },

            params: {

              "q": userEmail

            }

        });

        expect(responseSearch.ok).toBeTruthy();

      responseJson = await responseSearch.json();

      expect(responseJson.data[0]).toMatchObject({ email: userEmail })

    })

})

test('Store new user with empty manadatory fields', async ({ page }) => {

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

  await test.step('Submit the empty form', async () => {

    await registrationPage.clickRegisterButton();

    await expect(page).toHaveURL(registrationPage.registrationPageUrl)
    await expect(registrationPage.firstNameError).toBeVisible()
    await expect(registrationPage.firstNameError).toHaveText(userRegisterFormErrors.firstNameErrorText)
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

  test.step('Fields validation', async () => {

    await registrationPage.fillFirstName(newUserPayload.first_name)
    await registrationPage.clickRegisterButton()

    await expect(registrationPage.firstNameError).not.toBeVisible()
    await expect(page).toHaveURL(registrationPage.registrationPageUrl)

    await registrationPage.fillLastName(newUserPayload.last_name)
    await registrationPage.clickRegisterButton()

    await expect(registrationPage.lastNameError).not.toBeVisible()
    await expect(page).toHaveURL(registrationPage.registrationPageUrl)

    await registrationPage.fillDob(newUserPayload.dob)
    await registrationPage.clickRegisterButton()

    await expect(registrationPage.DoBError).not.toBeVisible()
    await expect(page).toHaveURL(registrationPage.registrationPageUrl)

    await registrationPage.selectCountry(newUserPayload.address.country)
    await registrationPage.clickRegisterButton()

    await expect(registrationPage.countryError).not.toBeVisible()
    await expect(page).toHaveURL(registrationPage.registrationPageUrl)

    await registrationPage.fillPostalCode(newUserPayload.address.postal_code)
    await registrationPage.clickRegisterButton()

    await expect(registrationPage.postalCodeError).not.toBeVisible()
    await expect(page).toHaveURL(registrationPage.registrationPageUrl)

    await registrationPage.fillHouseNumber(newUserPayload.address.house_number)
    await registrationPage.clickRegisterButton()

    await expect(registrationPage.houseNumberError).not.toBeVisible()
    await expect(page).toHaveURL(registrationPage.registrationPageUrl)

    await registrationPage.fillStreetName(newUserPayload.address.street)
    await registrationPage.clickRegisterButton()

    await expect(registrationPage.streetNameError).not.toBeVisible()
    await expect(page).toHaveURL(registrationPage.registrationPageUrl)

    await registrationPage.fillCityName(newUserPayload.address.city)
    await registrationPage.clickRegisterButton()

    await expect(registrationPage.cityNameError).not.toBeVisible()
    await expect(page).toHaveURL(registrationPage.registrationPageUrl)

    await registrationPage.fillStateName(newUserPayload.address.state)
    await registrationPage.clickRegisterButton()

    await expect(registrationPage.stateNameError).not.toBeVisible()
    await expect(page).toHaveURL(registrationPage.registrationPageUrl)

    await registrationPage.fillPhoneNumber(newUserPayload.phone)
    await registrationPage.clickRegisterButton()

    await expect(registrationPage.phoneNumberError).not.toBeVisible()
    await expect(page).toHaveURL(registrationPage.registrationPageUrl)

    await registrationPage.fillEmail(userDataGenerator().email)
    await registrationPage.clickRegisterButton()

    await expect(registrationPage.emailError).not.toBeVisible()
    await expect(page).toHaveURL(registrationPage.registrationPageUrl)

  })

})
