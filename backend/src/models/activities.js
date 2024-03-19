import { db } from "../database.js"

export function newActivity(
    activity_id,
    activity_name,
    activity_description,
    activity_duration,
) {
    return {
        activity_id,
        activity_name,
        activity_description,
        activity_duration,
    }
}

export async function getAll() {
    const [allActivityResults] = await db.query("SELECT * FROM activities")
    return allActivityResults.map((activityResult) => 
        newActivity(
            activityResult.activity_id,
            activityResult.activity_name,
            activityResult.activity_description,
            activityResult.activity_duration,           
        )) 
}

export async function getByID(activity_id) {
    const [allActivityResults] = await db.query(`SELECT * from activities WHERE activity_id = ?`, activity_id)
    
    if (allActivityResults.length > 0) {
        const activityResult = allActivityResults[0]

        return Promise.resolve(
            newActivity(
                activityResult.activity_id,
                activityResult.activity_name,
                activityResult.activity_description,
                activityResult.activity_duration,
                                
            )
        )
    } else {
        return Promise.reject("No results found")
    }
}

// getAll()
//     .then(activities => console.log("activities retrieved:", activities))
//     .catch(error => console.log("Error:", error));