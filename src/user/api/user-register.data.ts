import {newUserPayload, newUserExpected, userRegisterFormErrors} from "../user.dto";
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
        expected: {first_name: [ userRegisterFormErrors.firstNameFieldErrorText ]},
        state: 'active'

    },

    {

        title: 'Store new user without first name field',
        payload: {...removeFields(newUserPayload, ['first_name']), email: userDataGenerator().email},
        expected: {first_name: [ userRegisterFormErrors.firstNameFieldErrorText ]},
        state: 'active'

    },

    {

        title: 'Store new user with first name more than 40 characters',
        payload: {...newUserPayload, first_name: 'John'.repeat(11), email: userDataGenerator().email},
        expected: {first_name: [userRegisterFormErrors.firstNameTooLongErrorText]},
        state: 'active'

    },

    {

        title: 'Store new user with not a string type first name',
        payload: {...newUserPayload, first_name: 1234, email: userDataGenerator().email},
        expected: {first_name: [userRegisterFormErrors.firstNameDataTypeErrorText]},
        state: 'active'

    },

    {

        title: 'Store new user with empty last name',
        payload: {...newUserPayload, last_name: '', email: userDataGenerator().email},
        expected: {last_name: [ userRegisterFormErrors.lastNameFieldErrorText ]},
        state: 'active'

    },

    {

        title: 'Store new user without last name field',
        payload: {...removeFields(newUserPayload, ['last_name']), email: userDataGenerator().email},
        expected: {last_name: [ userRegisterFormErrors.lastNameFieldErrorText ]},
        state: 'active'

    },

    {

        title: 'Store new user with last name more than 20 characters',
        payload: {...newUserPayload, last_name: 'Doe'.repeat(7), email: userDataGenerator().email},
        expected: {last_name: [userRegisterFormErrors.lastNameTooLongErrorText]},
        state: 'active'

    },

    {

        title: 'Store new user with not a string type last name',
        payload: {...newUserPayload, last_name: 123, email: userDataGenerator().email},
        expected: {last_name: [userRegisterFormErrors.lastNameDataTypeErrorText]},
        state: 'active'

    },

    {

        title: 'Store new user with empty password field',
        payload: {...newUserPayload, password: '', email: userDataGenerator().email},
        expected: {password: [userRegisterFormErrors.passwordFieldErrorText]},
        state: 'active'

    },

    {

        title: 'Store new user without password field',
        payload: {...removeFields(newUserPayload, ['password']), email: userDataGenerator().email},
        expected: {password: [userRegisterFormErrors.passwordFieldErrorText]},
        state: 'active'

    },

    {

        title: 'Store new user with password less than 8 characters',
        payload: {...newUserPayload, password: 'aBc123!', email: userDataGenerator().email},
        expected: {password: [userRegisterFormErrors.passwordLenghtAPIErrorText]},
        state: 'active'

    },

    {

        title: 'Store new user with password without uppercase',
        payload: {...newUserPayload, password: 'brandnewpassword123!', email: userDataGenerator().email},
        expected: {password: [userRegisterFormErrors.passwordLettersErrorText]},
        state: 'active'

    },

    {

        title: 'Store new user with password without lowercase',
        payload: {...newUserPayload, password: 'BRANDNEWPASSWORD123!', email: userDataGenerator().email},
        expected: {password: [userRegisterFormErrors.passwordLettersErrorText]},
        state: 'active'

    },

    {

        title: 'Store new user with password without numbers',
        payload: {...newUserPayload, password: 'brandNewPassword!', email: userDataGenerator().email},
        expected: {password: [userRegisterFormErrors.passwordNumberErrorText]},
        state: 'active'

    },

    {

        title: 'Store new user with password without symbols',
        payload: {...newUserPayload, password: 'brandNewPassword123', email: userDataGenerator().email},
        expected: {password: [userRegisterFormErrors.passwordSymbolErrorText]},
        state: 'active'

    },

    {

        title: 'Store new user with empty email field',
        payload: {...newUserPayload},
        expected: {email: [userRegisterFormErrors.emailFieldErrorText]},
        state: 'active'

    },

    {

        title: 'Store new user without email field',
        payload: {...removeFields(newUserPayload, ['email'])},
        expected: {email: [userRegisterFormErrors.emailFieldErrorText]},
        state: 'active'

    },

    {

        title: 'Store new user with email without @',
        payload: {...newUserPayload, email: userDataGenerator().noAtEmail},
        expected: {email: [userRegisterFormErrors.emailFormatCharacterErrorText]},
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
        expected: {email: [userRegisterFormErrors.emailLeghtErrorText]},
        state: 'fixme'

    }

]

export const conflict = [

    {

        title: 'Store new user with existing email',
        payload: {...newUserPayload, email: 'admin@practicesoftwaretesting.com', password: 'brandNewPassword123!'},
        expected: {email: [userRegisterFormErrors.emailExistsErrorText]},
        state: 'active'

    }

]
