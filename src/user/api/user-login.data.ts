import { expect, test } from '@playwright/test'
import { customerLoginPayload, customerLoginExpected, loginErrors } from '../user.dto'
import { removeFields } from '../user.helper'

export const ok = [

  {

    title: 'Login customer',
    payload: customerLoginPayload,
    expected: customerLoginExpected,
    state: 'active'

  }

]

export const unauthorized = [

  {
    title: 'Login customer with empty email field',
    payload: { ...customerLoginPayload, email: '' },
    expected: {error: loginErrors.invalidBodyLoginError},
    state: 'active'
  },

  {
    title: 'Login customer without email field',
    payload: removeFields(customerLoginPayload, ['email']),
    expected: {error: loginErrors.invalidBodyLoginError},
    state: 'active'
  },

  {
    title: 'Login customer with not existing email',
    payload: {...customerLoginPayload, email: 'someUser@mail.com'},
    expected: {error: loginErrors.invalidCredentialsError},
    state: 'active'
  },

  {
    title: 'Login customer with empty password field',
    payload: {...customerLoginPayload, password: ''},
    expected: {error: loginErrors.invalidBodyLoginError},
    state: 'active'
  },

  {
    title: 'Login customer without password field',
    payload: removeFields(customerLoginPayload, ['password']),
    expected: {error: loginErrors.invalidBodyLoginError},
    state: 'active'
  },

  {
    title: 'Login customer with incorrect password',
    payload: {...customerLoginPayload, password: 'pasS123!'},
    expected: {error: loginErrors.invalidCredentialsError},
    state: 'active'
  }

]
