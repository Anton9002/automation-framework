export function userDataGenerator() {

    return {

        email: `johndoe_${crypto.randomUUID()}@mail.com`,
        longEmail: `${'a'.repeat(211)}${crypto.randomUUID()}@mail.com`,
        veryLongEmail: `${'a'.repeat(211)}${crypto.randomUUID()}@gmail.com`,
        noAtEmail: `johndoe_${crypto.randomUUID()}mail.com`,
        noDomainEmail: `johndoe_${crypto.randomUUID()}@mail`,
        noNameEmail: `${crypto.randomUUID()}@mail.com`,

    }

}
