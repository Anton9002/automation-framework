export function userDataFactory() {

    return {

        first_name: "John",
        last_name: "Doe",
        address: {
            street: "Street 1",
            house_number: "12",
            city: "City",
            state: "State",
            country: "Country",
            postal_code: "1234AA"
        },
        phone: "0987654321",
        dob: "1970-01-01",
        password: "brandNewPassWord123!",
        email: `johndoe${Date.now()}@.mail.com`

    }

}