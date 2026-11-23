import {expect} from "@playwright/test";
import {newUserData} from "./user.factory";

export const created = [

    {

        title: 'Store new full user',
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
            email: newUserData().email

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

    },

    {

        title: 'Store new user with first name of 40 characters',
        payload: {

            first_name: 'John'.repeat(10),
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
            email: newUserData().email

        },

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
        payload: {

            first_name: 'John',
            last_name: 'Doel'.repeat(5),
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
            email: newUserData().email

        },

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
            email: newUserData().email,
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

    }

]

export const unprocessableContent = [

    {

        title: 'Store new user with empty first name',
        payload: {

            first_name: '',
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
            email: newUserData().email

        },

        expected: {first_name: [ 'The first name field is required.' ]}

    },

    {

        title: 'Store new user without first name field',
        payload: {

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
            email: newUserData().email

        },

        expected: {first_name: [ 'The first name field is required.' ]}

    },

    {

        title: 'Store new user with first name more than 40 characters',
        payload: {

            first_name: 'John'.repeat(11),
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
            email: newUserData().email

        },

        expected: {first_name: ['The first name field must not be greater than 40 characters.']}

    },

    {

        title: 'Store new user with not a string type first name',
        payload: {

            first_name: 12345,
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
            email: newUserData().email

        },

        expected: {first_name: ['The first name field must be a string.']}

    },

    {

        title: 'Store new user with empty last name',
        payload: {

            first_name: 'John',
            last_name: '',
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
            email: newUserData().email

        },

        expected: {last_name: [ 'The last name field is required.' ]}

    },

    {

        title: 'Store new user without last name field',
        payload: {

            first_name: 'John',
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
            email: newUserData().email

        },

        expected: {last_name: [ 'The last name field is required.' ]}

    },

    {

        title: 'Store new user with last name more than 20 characters',
        payload: {

            first_name: 'John',
            last_name: 'Doe'.repeat(7),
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
            email: newUserData().email

        },

        expected: {last_name: ['The last name field must not be greater than 20 characters.']}

    },

    {

        title: 'Store new user with not a string type last name',
        payload: {

            first_name: 'John',
            last_name: 123,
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
            email: newUserData().email

        },

        expected: {last_name: ['The last name field must be a string.']}

    },

    {

        title: 'Store new user with empty password field',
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
            password: '',
            email: newUserData().email

        },

        expected: {password: ['The password field is required.']}

    },

    {

        title: 'Store new user without password field',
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
            email: newUserData().email

        },

        expected: {password: ['The password field is required.']}

    },

    {

        title: 'Store new user with password less than 8 characters',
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
            password: 'bNP123!',
            email: newUserData().email

        },

        expected: {password: ['The password field must be at least 8 characters.']}

    },

    {

        title: 'Store new user with password without uppercase',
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
            password: 'brandnewpassword123!',
            email: newUserData().email

        },

        expected: {password: ['The password field must contain at least one uppercase and one lowercase letter.']}

    },

    {

        title: 'Store new user with password without lowercase',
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
            password: 'BRANDNEWPASSWORD123!',
            email: newUserData().email

        },

        expected: {password: ['The password field must contain at least one uppercase and one lowercase letter.']}

    },

    {

        title: 'Store new user with password without numbers',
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
            password: 'brandNewPassword!',
            email: newUserData().email

        },

        expected: {password: ['The password field must contain at least one number.']}

    },

    {

        title: 'Store new user with password without symbols',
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
            password: 'brandNewPassword123',
            email: newUserData().email

        },

        expected: {password: ['The password field must contain at least one symbol.']}

    },

    {

        title: 'Store new user with empty email field',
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
            email: ''

        },

        expected: {email: ['The email field is required.']}

    },

    // {
    //
    //     title: 'Store new user with email without @',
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
    //         email: 'johndoemail.com'
    //
    //     },
    //
    //     expected: {email: ['The email field must contain @.']}
    //
    // },

    // {
    //
    //     title: 'Store new user with email without domain',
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
    //         email: 'johndoe@mail'
    //
    //     },
    //
    //     expected: {email: ['']}
    //
    // },
    //
    // {
    //
    //     title: 'Store new user with email without name',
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
    //         email: '@mail.com'
    //
    //     },
    //
    //     expected: {email: ['']}
    //
    // },

]