import {expect} from "@playwright/test";
import {newUserPayload} from "./user.dto";
import {userDataGenerator} from "./user.factory";

export const created = [

    {

        title: 'Store new full user',
        payload: {...newUserPayload, email: userDataGenerator().email},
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

    },

    {

        title: 'Store new user with first name of 40 characters',
        payload: {...newUserPayload, first_name: 'John'.repeat(10), email: userDataGenerator().email},
        expected: {

            first_name: 'John'.repeat(10),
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

    },

    {

        title: 'Store new user with last name of 20 characters',
        payload: {...newUserPayload, last_name: 'Doel'.repeat(5), email: userDataGenerator().email},

        expected: {

            first_name: 'John',
            last_name: 'Doel'.repeat(5),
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

    },

    {

        title: 'Store new user with only mandatory fields',
        payload: {

            first_name: 'John',
            last_name: 'Doe',
            email: userDataGenerator().email,
            password: 'brandNewPassword123!',

        },

        expected: {

            first_name: 'John',
            last_name: 'Doe',
            email: expect.stringMatching(/\S/),
            id: expect.stringMatching(/\S/),
            created_at: expect.stringMatching(/\S/),
            address: {
                street: null,
                house_number: null,
                city: null,
                state: null,
                country: null,
                postal_code: null
            }

        }

    },

    {

        title: 'Store new user with email of 256 characters',
        payload: {...newUserPayload, email: userDataGenerator().longEmail},

        expected: {

            first_name: 'John',
            last_name: 'Doe',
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

    },

]

export const unprocessableContent = [

    {

        title: 'Store new user with empty first name',
        payload: {...newUserPayload, first_name: '', email: userDataGenerator().email},

        expected: {first_name: [ 'The first name field is required.' ]}

    },
    //
    // {
    //
    //     title: 'Store new user without first name field',
    //     payload: {
    //
    //         last_name: 'Doe',
    //         address: {
    //             street: 'Street 1',
    //             house_number: '12',
    //             city: 'City',
    //             state: 'State',
    //             country: 'Country',
    //             postal_code: '1234AA'
    //         },
    //         phone: '0987654321',
    //         dob: '1970-01-01',
    //         password: 'brandNewPassword123!',
    //         email: newUserData().email
    //
    //     },
    //
    //     expected: {first_name: [ 'The first name field is required.' ]}
    //
    // },
    //
    {

        title: 'Store new user with first name more than 40 characters',
        payload: {...newUserPayload, first_name: 'John'.repeat(11), email: userDataGenerator().email},
        expected: {first_name: ['The first name field must not be greater than 40 characters.']}

    },

    {

        title: 'Store new user with not a string type first name',
        payload: {...newUserPayload, first_name: 1234, email: userDataGenerator().email},
        expected: {first_name: ['The first name field must be a string.']}

    },

    {

        title: 'Store new user with empty last name',
        payload: {...newUserPayload, last_name: '', email: userDataGenerator().email},
        expected: {last_name: [ 'The last name field is required.' ]}

    },
    //
    // {
    //
    //     title: 'Store new user without last name field',
    //     payload: {
    //
    //         first_name: 'John',
    //         address: {
    //             street: 'Street 1',
    //             house_number: '12',
    //             city: 'City',
    //             state: 'State',
    //             country: 'Country',
    //             postal_code: '1234AA'
    //         },
    //         phone: '0987654321',
    //         dob: '1970-01-01',
    //         password: 'brandNewPassword123!',
    //         email: newUserData().email
    //
    //     },
    //
    //     expected: {last_name: [ 'The last name field is required.' ]}
    //
    // },
    //
    {

        title: 'Store new user with last name more than 20 characters',
        payload: {...newUserPayload, last_name: 'Doe'.repeat(7), email: userDataGenerator().email},
        expected: {last_name: ['The last name field must not be greater than 20 characters.']}

    },

    {

        title: 'Store new user with not a string type last name',
        payload: {...newUserPayload, last_name: 123, email: userDataGenerator().email},
        expected: {last_name: ['The last name field must be a string.']}

    },

    {

        title: 'Store new user with empty password field',
        payload: {...newUserPayload, password: '', email: userDataGenerator().email},
        expected: {password: ['The password field is required.']}

    },
    //
    // {
    //
    //     title: 'Store new user without password field',
    //     payload: {
    //
    //         first_name: 'John',
    //         last_name: 'Doe',
    //         address: {
    //             street: 'Street 1',
    //             house_number: '12',
    //             city: 'City',
    //             state: 'State',
    //             country: 'Country',
    //             postal_code: '1234AA'
    //         },
    //         phone: '0987654321',
    //         dob: '1970-01-01',
    //         email: newUserData().email
    //
    //     },
    //
    //     expected: {password: ['The password field is required.']}
    //
    // },
    //
    {

        title: 'Store new user with password less than 8 characters',
        payload: {...newUserPayload, password: 'aBc123!', email: userDataGenerator().email},
        expected: {password: ['The password field must be at least 8 characters.']}

    },

    {

        title: 'Store new user with password without uppercase',
        payload: {...newUserPayload, password: 'brandnewpassword123!', email: userDataGenerator().email},
        expected: {password: ['The password field must contain at least one uppercase and one lowercase letter.']}

    },

    {

        title: 'Store new user with password without lowercase',
        payload: {...newUserPayload, password: 'BRANDNEWPASSWORD123!', email: userDataGenerator().email},
        expected: {password: ['The password field must contain at least one uppercase and one lowercase letter.']}

    },

    {

        title: 'Store new user with password without numbers',
        payload: {...newUserPayload, password: 'brandNewPassword!', email: userDataGenerator().email},
        expected: {password: ['The password field must contain at least one number.']}

    },

    {

        title: 'Store new user with password without symbols',
        payload: {...newUserPayload, password: 'brandNewPassword123', email: userDataGenerator().email},
        expected: {password: ['The password field must contain at least one symbol.']}

    },

    {

        title: 'Store new user with empty email field',
        payload: {...newUserPayload},
        expected: {email: ['The email field is required.']}

    },

    // {
    //
    //     title: 'Store new user without email field',
    //     payload: {
    //
    //         first_name: 'John',
    //         last_name: 'Doe',
    //         address: {
    //             street: 'Street 1',
    //             house_number: '12',
    //             city: 'City',
    //             state: 'State',
    //             country: 'Country',
    //             postal_code: '1234AA'
    //         },
    //         phone: '0987654321',
    //         dob: '1970-01-01',
    //         password: 'brandNewPassword123!',
    //
    //     },
    //
    //     expected: {email: ['The email field is required.']}
    //
    // },

    // {
    //
    //     title: 'Store new user with email without @',
    //     payload: {...newUserPayload, email: userDataGenerator().noAtEmail},
    //     expected: {email: ['The email field must contain @.']}
    //
    // },

    // {
    //
    //     title: 'Store new user with email without domain',
    //     payload: {...newUserPayload, email: userDataGenerator().noDomainEmail},
    //     expected: {email: ['']}
    //
    // },

    // {
    //
    //     title: 'Store new user with email without name',
    //     payload: {...newUserPayload, email: userDataGenerator().noNameEmail},
    //     expected: {email: ['']}
    //
    // },

    {

        title: 'Store new user with email more than 256 characters',
        payload: {...newUserPayload, email: userDataGenerator().veryLongEmail},
        expected: {email: ['The email field must not be greater than 256 characters.']}

    },

]