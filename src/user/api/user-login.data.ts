import { expect, test } from '@playwright/test'
import { customerLoginPayload, customerLoginExpected } from '../user.dto'

export const ok = [

  {

    title: 'Login customer',
    payload: customerLoginPayload,
    expected: customerLoginExpected,
    state: 'active'

  }

]
