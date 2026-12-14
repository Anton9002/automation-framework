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

  firstName: 'First name is required ',
  lastName: 'Last name is required ',
  DoBFormat: 'Please enter a valid date in YYYY-MM-DD format.',
  DoB: 'Date of Birth is required '

}
