import {test, expect} from "@playwright/test";
import {userEndpoints} from "../../../src/user/api/user.endpoints";
import {created, unprocessableContent, conflict} from "../../../src/user/api/user-register.data";
import {StatusCodes} from "http-status-codes";

for(const item of created){

    test(`Code 201: ${item.title}`, async ({request}) => {

        test.fixme(item.state === 'fixme')
        test.skip(item.state === 'skip')

        const response = await request.post(userEndpoints.register, {

            data: item.payload

        });

        const responseJson = await response.json();
        console.log(responseJson)

        expect(response.status()).toBe(StatusCodes.CREATED)
        expect(responseJson).toMatchObject(item.expected)

    })

}

for(const item of unprocessableContent){

    test(`Code 422: ${item.title}`, async ({request}) => {

        test.fixme(item.state === 'fixme')

        const response = await request.post(userEndpoints.register, {

            data: item.payload

        })

        const responseJson = await response.json();

        expect(response.status()).toBe(StatusCodes.UNPROCESSABLE_ENTITY)
        expect(responseJson).toMatchObject(item.expected)

    })

}

for(const item of conflict){

    test(`Code 409: ${item.title}`, async ({request}) => {

        test.fixme(item.state === 'fixme')

        const response = await request.post(userEndpoints.register, {

            data: item.payload

        })

        const responseJson = await response.json();

        expect(response.status()).toBe(StatusCodes.CONFLICT)
        expect(responseJson).toMatchObject(item.expected)

    })

}