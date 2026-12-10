import * as dotenv from 'dotenv'
dotenv.config({quiet: true})

export const userEndpoints = {

    register: `${process.env.API_URL}/users/register`,
    login: `${process.env.API_URL}/users/login`,
    search: `${process.env.API_URL}/users/search`,

} as const