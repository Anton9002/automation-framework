import {newUserPayload} from "./user.dto";

export function removeField(field: string) {

    const modifiedNewUserPayload = {...newUserPayload}
    delete modifiedNewUserPayload[field as keyof typeof modifiedNewUserPayload]

    return modifiedNewUserPayload

}