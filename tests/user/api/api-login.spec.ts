import { test, expect, request } from '@playwright/test'
import { userEndpoints } from '../../../src/user/api/user.endpoints'
import {StatusCodes} from "http-status-codes";
import { ok, unauthorized } from "../../../src/user/api/user-login.data"

for (const item of ok) {

  test(`Code 200: ${item.title}`, async ({ request }) => {

    const response = await request.post(userEndpoints.login, {

      data: item.payload

    });

    const responseJson = await response.json()

    expect(response.status()).toBe(StatusCodes.OK)
    expect(responseJson).toMatchObject(item.expected)

  })

}

for (const item of unauthorized) {

  test(`Code 401: ${ item.title }`, async ({ request }) => {

    const response = await request.post(userEndpoints.login, {

      data: item.payload

    });

    const responseJson = await response.json()

    expect(response.status()).toBe(StatusCodes.UNAUTHORIZED)
    expect(responseJson).toMatchObject(item.expected)

  })

}
