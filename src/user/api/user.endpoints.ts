import { urls } from "../../urls"

export const userEndpoints = {

  register: `${urls.api_url}/users/register`,
  login: `${urls.api_url}/users/login`,
  search: `${urls.api_url}/users/search`,
  users: `${urls.api_url}/users`

} as const
