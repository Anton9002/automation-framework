import {expect} from "@playwright/test";

export const newUserPayload = {

    first_name: 'John',
    last_name: 'Doe',
    address: {
        street: 'Street 1',
        house_number: '12',
        city: 'Tallinn',
        state: 'State',
        country: 'Estonia',
        postal_code: '1234AA'
    },
    phone: '0987654321',
    dob: '1970-01-01',
    password: 'brandNewPassword123!',
    email: ''

}

export const newUserExpected = {

    first_name: 'John',
    last_name: 'Doe',
    phone: '0987654321',
    dob: '1970-01-01',
    email: expect.stringMatching(/\S/),
    id: expect.stringMatching(/\S/),
    created_at: expect.stringMatching(/\S/),
    address: {
        street: 'Street 1',
        house_number: '12',
        city: 'Tallinn',
        state: 'State',
        country: 'Estonia',
        postal_code: '1234AA'

    }

}

export const userRegisterFormErrors = {

  firstNameEmptyErrorText: 'First name is required',
  firstNameFieldErrorText: 'The first name field is required.',
  firstNameTooLongErrorText: 'The first name field must not be greater than 40 characters.',
  firstNameDataTypeErrorText: 'The first name field must be a string.',
  lastNameErrorText: 'Last name is required',
  lastNameTooLongErrorText: 'The last name field must not be greater than 20 characters.',
  lastNameFieldErrorText: 'The last name field is required.',
  lastNameDataTypeErrorText: 'The last name field must be a string.',
  DoBFormatErrorText: 'Please enter a valid date in YYYY-MM-DD format.',
  DoBErrorText: 'Date of Birth is required',
  countryErrorText: 'Country is required',
  postCodeErrorText: 'Postcode is required',
  houseNumberErrorText: 'House number is required',
  streetErrorText: 'Street is required',
  cityErrorText: 'City is required',
  stateErrorText: 'State is required',
  phoneNumberErrorText: 'Phone is required.',
  phoneNumberFormatErrorText: 'Only numbers are allowed.',
  emailErrorText: 'Email is required',
  emailFieldErrorText: 'The email field is required.',
  emailFormatErrorText: 'Email format is invalid',
  emailFormatCharacterErrorText: 'The email field must contain @.',
  emailLeghtErrorText: 'The email field must not be greater than 256 characters.',
  emailExistsErrorText: 'A customer with this email address already exists.',
  passwordErrorText: 'Password is required',
  passwordFieldErrorText: 'The password field is required.',
  passwordLengthErrorText: 'Password must be minimal 6 characters long.',
  passwordLenghtAPIErrorText: 'The password field must be at least 8 characters.',
  passwordFormatErrorText: 'Password can not include invalid characters.',
  passwordLettersErrorText: 'The password field must contain at least one uppercase and one lowercase letter.',
  passwordNumberErrorText: 'The password field must contain at least one number.',
  passwordSymbolErrorText: 'The password field must contain at least one symbol.',

}

export const customerLoginPayload = {

  email: process.env.CUSTOMER_EMAIL,
  password: process.env.CUSTOMER_PASSWORD

}

export const customerLoginExpected = {

  access_token: expect.stringMatching(/\S/),
  token_type: expect.stringMatching(/\S/),
  expires_in: expect.any(Number)

}

export const loginErrors = {

  invalidBodyLoginError: 'Invalid login request',
  invalidCredentialsError: 'Unauthorized'


}
