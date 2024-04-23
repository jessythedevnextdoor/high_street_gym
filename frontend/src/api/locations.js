import { API_URL } from "./api.js";

export async function getByID(location_id) {
    const response = await fetch(
        API_URL + "/locations/" + location_id,

        {
            method: "GET",
            headers: {
                'Content-Type': "application/json"
            }
        }
    )

    const APIResponseObject = await response.json()

    return APIResponseObject.location
}

export async function getAll() {
    const response = await fetch(
        API_URL + "/locations/",

        {
            method: "GET",
            headers: {
                'Content-Type': "application/json"
            }
        }
    )

    const APIResponseObject = await response.json()
    // console.log("Locations", APIResponseObject)
    return APIResponseObject.locations
}