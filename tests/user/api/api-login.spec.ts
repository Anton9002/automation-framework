import { test, expect } from '@playwright/test'
import { userEndpoints } from '../../../src/user/api/user.endpoints'
import {StatusCodes} from "http-status-codes";
import { ok } from "../../../src/user/api/user-login.data"

for (const item of ok) {

  test(`Code 200: ${item.title}`, async ({ request }) => {

    const response = await request.post(userEndpoints.login, {

      data: item.payload

    });

    const responseJson = await response.json()
    console.log(responseJson)

    expect(response.status()).toBe(StatusCodes.OK)
    expect(responseJson).toMatchObject(item.expected)

  })

}
