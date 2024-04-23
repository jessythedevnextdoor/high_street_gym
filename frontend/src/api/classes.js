import { API_URL } from "./api.js";

// Front-end interface to the controllers on the back-end

export async function getReferenceData(authentication_key) {
    const response = await fetch(API_URL + "/classes/xml", {
        method: "GET",
        headers: {
            'Content-Type': "application/json",
            'X-AUTH-KEY': authentication_key
        }
    })

    const APIResponseObject = await response.json()
    // console.log("XMl List Response: ", APIResponseObject)
    return APIResponseObject
}


export async function getByActivityAndDate(activity_id, class_date, authentication_key) {
    const url = new URL(`${API_URL}/classes/booking/${activity_id}`);
    url.search = new URLSearchParams({date: class_date}).toString();
  
    try {
        const response = await fetch(url, {
            method: "GET",
            headers: {
                'Content-Type': "application/json",
                'X-AUTH-KEY': authentication_key
            }
        });
        // console.log("Using auth key:", authentication_key);
        const APIResponseObject = await response.json();
        // console.log("Classes by activity and date: ", APIResponseObject);
        
        return APIResponseObject;
    } catch (error) {
        // console.error("Error fetching classes by activity and date:", error);
        throw new Error('Failed to fetch classes: ' + error.message);
    }
  }

export async function getByDateRange(startDate) {
    const queryParams = new URLSearchParams();
    if (startDate) queryParams.append('startDate', startDate); //append startDate to query parameter to URL
  
    const response = await fetch(`${API_URL}/classes/schedule/?${queryParams.toString()}`, {
      method: "GET",
      headers: {
        'Content-Type': "application/json"
      }
    })

    const APIResponseObject = await response.json()
    // console.log("Class Schedule: ", APIResponseObject)
    return APIResponseObject;
  }

