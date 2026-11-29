export function removeFields(userDataObject: Object, fields: Array<string>) {

    const modifiedUserDataObject = {...userDataObject}

    for(let i of fields) {

        delete modifiedUserDataObject[i as keyof typeof modifiedUserDataObject]

    }

    return modifiedUserDataObject

}