import { db } from "../database.js";

export function newLocation(
    location_id,
    location_name
) {
    return {
        location_id,
        location_name
    }
}

export async function create(location) {
    return db.query(`
    INSERT INTO location (
        location_id,
        location_name
    ) VALUES (?, ?)
    `, 
    [
        location.location_id,
        location.location_name
    ]
        ).then(([result]) =>  {
            return { ...location, id: result.insertId}
        })
}

export async function getAll() {
    const [allLocationResults] = await db.query(`SELECT * from location`)
    return allLocationResults.map((allLocations) => 
    newLocation(
        allLocations.location_id,
        allLocations.location_name
    ))
}

export async function getByID(location_id) {
    const [allLocationResults] = await db.query(`SELECT * from location WHERE location_id = ?`, location_id)
    
    if (allLocationResults.length > 0) {
        const locationResult = allLocationResults[0]

        return Promise.resolve(
            newLocation(
                locationResult.location_id,
                locationResult.location_name,                
            )
        )
    } else {
        return Promise.reject("No results found")
    }
}

export async function update(location) {
    return db.query(`
    UPDATE location SET location_name = ? WHERE location_id = ?`,
    [
        location.location_name,
        location.location_id
    ])
}


export async function deleteByID(locationID) {
    return db.query("DELETE FROM location WHERE location_id = ?", locationID)
}

// getAll().then(
//    locations => {
//     console.log("Locations:", locations)
//    } 
// )