import {expect} from "@playwright/test";

export const created = [

    {

        title: 'Store new user',
        payload: {

            first_name: 'John',
            last_name: 'Doe',
            address: {
                street: 'Street 1',
                house_number: '12',
                city: 'City',
                state: 'State',
                country: 'Country',
                postal_code: '1234AA'
            },
            phone: '0987654321',
            dob: '1970-01-01',
            password: 'brandNewPassword123!',
            email: `johndoe${Date.now()}@gmail.com`

        },

        expected: {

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
                city: 'City',
                state: 'State',
                country: 'Country',
                postal_code: '1234AA'

            }

        }

    }

]