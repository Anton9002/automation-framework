import {test, expect} from '@playwright/test'
import {HomePage} from "../../../src/user/ui/home.page";
import {LoginPage} from "../../../src/user/ui/login.page";
//import {RegistrationPage} from "../../../src/user/ui/registration.page";

test('Store new full user', async ({page}) => {

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    //const registrationPage = new RegistrationPage(page);

    await test.step('Open the register page', async () => {

        await homePage.openHomePage();
        await homePage.clickSignInLink();

        await expect(page).toHaveURL(`${process.env.UI_URL}auth/login`);

        await loginPage.clickRegisterYourAccountLink();

        await expect(page).toHaveURL(`${process.env.UI_URL}auth/register`);

    })

    await test.step('Fill the customer registration form', async () => {



    })



})