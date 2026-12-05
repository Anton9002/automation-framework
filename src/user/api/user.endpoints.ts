import * as dotenv from 'dotenv'
dotenv.config({quiet: true})

export const userEndpoints = {

    register: `${process.env.API_URL}/users/register`,

} as const