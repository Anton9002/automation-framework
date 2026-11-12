import {userDataFactory} from "./user-register.factory";

export const created = [

    {

        title: 'Store new user',
        payload: userDataFactory(),
        expected: userDataFactory()

    }

]