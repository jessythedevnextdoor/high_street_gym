import { API_URL } from "./api.js";

export async function getAllByUserID(user_id, authentication_key) {
    const response = await fetch(
        API_URL + "/bookings/user/" + user_id,
        {
            method: "GET",
            headers: {
                'Content-Type': "application/json",
                'X-AUTH-KEY': authentication_key
            },
        }
    )

    const APIResponseObject = await response.json()

    return APIResponseObject.bookings
}

export async function getByID(booking_id) {
    const response = await fetch(API_URL + "/bookings/" + booking_id, {
        method: "GET",
        headers: {
            'Content-Type': "application/json"
        }
    })

    const APIResponseObject = response.json()
    return APIResponseObject.booking
}

export async function getUserBookingsByUserID(booking_user_id, authentication_key) {
    const response = await fetch(API_URL + "/bookings/user/" + booking_user_id, {
        method: "GET",
        headers: {
            'Content-Type': "application/json",
            'X-AUTH-KEY': authentication_key
        }
    })

    const APIResponseObject = response.json()
    // console.log("API Response User Bookings: ", APIResponseObject)
    return APIResponseObject
}

export async function getTrainerBookingsByUserID(user_id, authentication_key) {
    const response = await fetch(API_URL + "/bookings/trainer/" + user_id, {
        method: "GET",
        headers: {
            'Content-Type': "application/json",
            'X-AUTH-KEY': authentication_key
        }
    })

    const APIResponseObject = response.json()
    // console.log("API Response Trainer Bookings: ", APIResponseObject)
    return APIResponseObject
}

export async function create(booking, authentication_key) {
    const response = await fetch(
        API_URL + "/bookings/",

        {
            method: "POST",
            headers: {
                'Content-Type': "application/json",
                'X-AUTH-KEY': authentication_key
            },
            body: JSON.stringify(booking)
        }
    )

    const APIResponseObject = await response.json()

    return APIResponseObject
}

export async function getAll() {
    const response = await fetch(API_URL + "/bookings/", {
        method: "GET",
        headers: {
            'Content-Type': "application/json"
        }
    })

    const APIResponseObject = await response.json()

    return APIResponseObject.bookings
}

export async function deleteByID(booking_id, authentication_key) {
    const response = await fetch(API_URL + "/bookings/remove/" + booking_id,

    {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'X-AUTH-KEY': authentication_key
        },
    })

    const APIResponseObject = await response.json()

    return APIResponseObject
}