import {newUserPayload, newUserExpected} from "../user.dto";
import {userDataGenerator} from "../user.factory";
import {removeFields} from '../../../src/user/user.helper'

export const created = [

    {

        title: 'Store new full user',
        payload: {...newUserPayload, email: userDataGenerator().email},
        expected: newUserExpected,
        state: 'active'

    },

    {

        title: 'Store new user with first name of 40 characters',
        payload: {...newUserPayload, first_name: 'John'.repeat(10), email: userDataGenerator().email},
        expected: {...newUserExpected, first_name: 'John'.repeat(10)},
        state: 'active'

    },

    {

        title: 'Store new user with last name of 20 characters',
        payload: {...newUserPayload, last_name: 'Doel'.repeat(5), email: userDataGenerator().email},
        expected: {...newUserExpected, last_name: 'Doel'.repeat(5)},
        state: 'active'

    },

    {

        title: 'Store new user with only mandatory fields',
        payload: {...removeFields(newUserPayload, ['address', 'phone', 'dob']), email: userDataGenerator().email},
        expected: {...removeFields(newUserExpected, ['phone', 'dob']), address: {street: null, house_number: null, city: null, state: null, country: null, postal_code: null}},
        state: 'active'

    },

    {

        title: 'Store new user with email of 256 characters',
        payload: {...newUserPayload, email: userDataGenerator().longEmail},
        expected: newUserExpected,
        state: 'active'

    },

]

export const unprocessableContent = [

    {

        title: 'Store new user with empty first name',
        payload: {...newUserPayload, first_name: '', email: userDataGenerator().email},
        expected: {first_name: [ 'The first name field is required.' ]},
        state: 'active'

    },

    {

        title: 'Store new user without first name field',
        payload: {...removeFields(newUserPayload, ['first_name']), email: userDataGenerator().email},
        expected: {first_name: [ 'The first name field is required.' ]},
        state: 'active'

    },

    {

        title: 'Store new user with first name more than 40 characters',
        payload: {...newUserPayload, first_name: 'John'.repeat(11), email: userDataGenerator().email},
        expected: {first_name: ['The first name field must not be greater than 40 characters.']},
        state: 'active'

    },

    {

        title: 'Store new user with not a string type first name',
        payload: {...newUserPayload, first_name: 1234, email: userDataGenerator().email},
        expected: {first_name: ['The first name field must be a string.']},
        state: 'active'

    },

    {

        title: 'Store new user with empty last name',
        payload: {...newUserPayload, last_name: '', email: userDataGenerator().email},
        expected: {last_name: [ 'The last name field is required.' ]},
        state: 'active'

    },

    {

        title: 'Store new user without last name field',
        payload: {...removeFields(newUserPayload, ['last_name']), email: userDataGenerator().email},
        expected: {last_name: [ 'The last name field is required.' ]},
        state: 'active'

    },

    {

        title: 'Store new user with last name more than 20 characters',
        payload: {...newUserPayload, last_name: 'Doe'.repeat(7), email: userDataGenerator().email},
        expected: {last_name: ['The last name field must not be greater than 20 characters.']},
        state: 'active'

    },

    {

        title: 'Store new user with not a string type last name',
        payload: {...newUserPayload, last_name: 123, email: userDataGenerator().email},
        expected: {last_name: ['The last name field must be a string.']},
        state: 'active'

    },

    {

        title: 'Store new user with empty password field',
        payload: {...newUserPayload, password: '', email: userDataGenerator().email},
        expected: {password: ['The password field is required.']},
        state: 'active'

    },

    {

        title: 'Store new user without password field',
        payload: {...removeFields(newUserPayload, ['password']), email: userDataGenerator().email},
        expected: {password: ['The password field is required.']},
        state: 'active'

    },

    {

        title: 'Store new user with password less than 8 characters',
        payload: {...newUserPayload, password: 'aBc123!', email: userDataGenerator().email},
        expected: {password: ['The password field must be at least 8 characters.']},
        state: 'active'

    },

    {

        title: 'Store new user with password without uppercase',
        payload: {...newUserPayload, password: 'brandnewpassword123!', email: userDataGenerator().email},
        expected: {password: ['The password field must contain at least one uppercase and one lowercase letter.']},
        state: 'active'

    },

    {

        title: 'Store new user with password without lowercase',
        payload: {...newUserPayload, password: 'BRANDNEWPASSWORD123!', email: userDataGenerator().email},
        expected: {password: ['The password field must contain at least one uppercase and one lowercase letter.']},
        state: 'active'

    },

    {

        title: 'Store new user with password without numbers',
        payload: {...newUserPayload, password: 'brandNewPassword!', email: userDataGenerator().email},
        expected: {password: ['The password field must contain at least one number.']},
        state: 'active'

    },

    {

        title: 'Store new user with password without symbols',
        payload: {...newUserPayload, password: 'brandNewPassword123', email: userDataGenerator().email},
        expected: {password: ['The password field must contain at least one symbol.']},
        state: 'active'

    },

    {

        title: 'Store new user with empty email field',
        payload: {...newUserPayload},
        expected: {email: ['The email field is required.']},
        state: 'active'

    },

    {

        title: 'Store new user without email field',
        payload: {...removeFields(newUserPayload, ['email'])},
        expected: {email: ['The email field is required.']},
        state: 'active'

    },

    {

        title: 'Store new user with email without @',
        payload: {...newUserPayload, email: userDataGenerator().noAtEmail},
        expected: {email: ['The email field must contain @.']},
        state: 'fixme'

    },

    {

        title: 'Store new user with email without domain',
        payload: {...newUserPayload, email: userDataGenerator().noDomainEmail},
        expected: {email: ['']},
        state: 'fixme'

    },

    {

        title: 'Store new user with email without name',
        payload: {...newUserPayload, email: userDataGenerator().noNameEmail},
        expected: {email: ['']},
        state: 'fixme'

    },

    {

        title: 'Store new user with email more than 256 characters',
        payload: {...newUserPayload, email: userDataGenerator().veryLongEmail},
        expected: {email: ['The email field must not be greater than 256 characters.']},
        state: 'fixme'

    }

]

export const conflict = [

    {

        title: 'Store new user with existing email',
        payload: {...newUserPayload, email: 'admin@practicesoftwaretesting.com', password: 'brandNewPassword123!'},
        expected: {email: ['A customer with this email address already exists.']},
        state: 'active'

    }

]
