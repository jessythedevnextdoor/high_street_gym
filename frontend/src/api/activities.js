import { API_URL } from "./api.js";

export async function getByID(activity_id) {
    const response = await fetch(
        API_URL + "/activities/" + activity_id,

        {
            method: "GET",
            headers: {
                'Content-Type': "application/json"
            }
        }
    )

    const APIResponseObject = await response.json()

    return APIResponseObject.activity
}


export async function getAll() {
    const response = await fetch(API_URL + "/activities/", {
        method: "GET",
        headers: {
            'Content-Type': "application/json"
        }
    })

    const APIResponseObject = await response.json()
    // console.log("Activities", APIResponseObject)
    return APIResponseObject.activities
}