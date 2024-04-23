import { API_URL } from "./api.js";

export async function create(post, authentication_key) {
    const response = await fetch(API_URL + "/blog/",

    {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-AUTH-KEY': authentication_key
        },
        body: JSON.stringify(post)
    })

    const APIResponseObject = await response.json()

    return APIResponseObject
}

export async function getAll(authentication_key) {
    const response = await fetch(API_URL + "/blog/", {
        method: "GET",
        headers: {
            'Content-Type': "application/json",
            'X-AUTH-KEY': authentication_key
        }
    })

    const APIResponseObject = await response.json()
    
    return APIResponseObject
}

export async function getByID(post_id) {
    const response = await fetch(API_URL + "/blog/" + post_id, {
        method: "GET",
        headers: {
            'Content-Type': "application/json"
        }
    })

    const APIResponseObject = await response.json()
    // console.log("Response for getByID", APIResponseObject)

    return APIResponseObject.post
}

export async function deleteByID(post_id, authentication_key) {
    const response = await fetch(API_URL + "/blog/remove/" + post_id,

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