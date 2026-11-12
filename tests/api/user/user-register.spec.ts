import {test, expect} from "@playwright/test";
import {userEndpoints} from "../../../src/api/user/user.endpoints";
import {created} from "../../../src/api/user/user-register.data";
import {StatusCodes} from "http-status-codes";

for(const item of created){

    test(item.title, async ({request}) => {

        const response = await request.post(userEndpoints.register, {

            data: item.payload

        });

        const responseJson = await response.json();

        console.log(responseJson)

        expect(responseJson).toMatchObject({...item.expected})
        expect(response.status()).toBe(StatusCodes.CREATED)

    })

}