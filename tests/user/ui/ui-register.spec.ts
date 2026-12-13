import {test, expect} from '@playwright/test'
import {HomePage} from "../../../src/user/ui/home.page";
import {LoginPage} from "../../../src/user/ui/login.page";
import {RegistrationPage} from "../../../src/user/ui/registration.page";
import {newUserPayload} from "../../../src/user/user.dto";
import {userDataGenerator} from "../../../src/user/user.factory";
import {userEndpoints} from "../../../src/user/api/user.endpoints";

test('Store new full user', async ({page, request}) => {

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

test('Empty form and mandatory fields', async ({ page }) => {



})
