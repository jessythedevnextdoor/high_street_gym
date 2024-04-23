import { API_URL } from "./api.js";

export async function login(email, password) {
    const response = await fetch(
        API_URL + "/users/login",
        {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email,
                password,
            })
        }
    )

    const APIResponseObject = await response.json()

    return APIResponseObject
}

export async function logout(authentication_key) {
    const response = await fetch(
        API_URL + "/users/logout",
        {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                'X-AUTH-KEY': authentication_key
            },
            body: JSON.stringify({})
        }
    )

    const APIResponseObject = await response.json()

    return APIResponseObject
}


export async function getByAuthenticationKey(authentication_key) {
    const response = await fetch(
        API_URL + "/users/authentication/" + authentication_key,
        {
            method: "GET",
            headers: {
                'Content-Type': "application/json"
            },
        }
    )

    const APIResponseObject = await response.json()

    return APIResponseObject.user
}

export async function update(userData, authentication_key) {
    const response = await fetch(
        API_URL + "/users/update",
        {
            method: "PATCH",
            headers: {
                'Content-Type': "application/json",
                'X-AUTH-KEY': authentication_key
            },
            body: JSON.stringify( userData )
        }
    )

    const patchUserResult = await response.json()
    // console.log("API Response: ", patchUserResult)
    return patchUserResult
}


// JS doc comment here
export async function registerUser(userData) {
    const response = await fetch(
        API_URL + "/users/register",

        {
            method: "POST",
            headers: {
                'Content-Type': "application/json"
            },
            body: JSON.stringify(userData)
        }
    )

    const APIResponseObject = await response.json()

    return APIResponseObject
}

export async function getByID(user_id) {
    const response = await fetch(API_URL + "/users/" + user_id, {
        method: "GET",
        header: {
            'Content-Type': "application/json"
        }
    })

    // Response object coming from the back-end
    const APIResponseObject = await response.json()

    return APIResponseObject.user
}

// Part of user edit profile details
export async function create(userData, authentication_key) {
    const response = await fetch(
        API_URL + "/users",

        {
            method: "POST",
            headers: {
                'Content-Type': "application/json",
                'X-AUTH-KEY': authentication_key
            },
            body: JSON.stringify({ userData })
        }
    )

    const APIResponseObject = await response.json()

    return APIResponseObject
}

// Do I want the user to delete profile? 