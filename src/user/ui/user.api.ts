import { APIRequestContext, expect } from "@playwright/test";
import { userEndpoints } from "../api/user.endpoints";
import path from 'path'

export async function getUsers(request: APIRequestContext, adminToken: string): Promise<any> {

  const response = await request.get(userEndpoints.users, {

    headers: {

      Authorization: `Bearer ${adminToken}`

    }

  })

  expect(response.ok()).toBeTruthy()

  return await response.json()

}

export async function getAdminToken(request: APIRequestContext): Promise<string> {

  const response = await request.post(userEndpoints.login, {

    data: {

      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,

    }

  })

  expect(response.ok()).toBeTruthy()

  const responseJson = await response.json();

  return responseJson.access_token

}

export async function searchUsers(request: APIRequestContext, adminToken: string, searchBy: string): Promise<any> {

  const response = await request.get(userEndpoints.search, {

    headers: {

      Authorization: `Bearer ${adminToken}`

    },

    params: {

      q: searchBy

    }

  })

  expect(response.ok()).toBeTruthy()

  return await response.json()

}
