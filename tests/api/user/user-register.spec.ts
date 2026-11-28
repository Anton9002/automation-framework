import {test, expect} from "@playwright/test";
import {userEndpoints} from "../../../src/api/user/user.endpoints";
import {created, unprocessableContent} from "../../../src/api/user/user-register.data";
import {StatusCodes} from "http-status-codes";

for(const item of created){

    test(`Code 201: ${item.title}`, async ({request}) => {

        const response = await request.post(userEndpoints.register, {

            data: item.payload

        });

        const responseJson = await response.json();

        console.log(responseJson)
        console.log(item.expected)

        expect(response.status()).toBe(StatusCodes.CREATED)
        expect(responseJson).toMatchObject(item.expected)

    })

}

for(const item of unprocessableContent){

    test(`Code 422: ${item.title}`, async ({request}) => {

        const response = await request.post(userEndpoints.register, {

            data: item.payload

        })

        console.log(item.payload)

        const responseJson = await response.json();

        expect(response.status()).toBe(StatusCodes.UNPROCESSABLE_ENTITY)
        expect(responseJson).toMatchObject(item.expected)

    })

}