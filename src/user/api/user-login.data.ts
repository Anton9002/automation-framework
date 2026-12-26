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
    expected: {error: loginErrors.invalidLoginError},
    state: 'active'
  },

  {
    title: 'Login customer without email field',
    payload: removeFields(customerLoginPayload, ['email']),
    expected: {error: loginErrors.invalidLoginError},
    state: 'active'
  },

  {
    title: 'Login customer with empty password field',
    payload: {...customerLoginPayload, password: ''},
    expected: {error: loginErrors.invalidLoginError},
    state: 'active'
  }

]
