import { db } from "../database.js"

export function newClass(
    class_id,
    class_date,
    class_time,
    class_location_id,
    class_activity_id,
    class_trainer_user_id,
    class_level
) {
    return {
        class_id,
        class_date,
        class_time,
        class_location_id,
        class_activity_id,
        class_trainer_user_id,
        class_level
    }
}


export async function getAll() {
    // Execute a SQL query to select all classes from the 'classes' table
    // Use destructuring to extract the first element (results array) from the array returned by db.query
    try {
        const [allClassResults] = await db.query("SELECT * FROM classes")
    // console.log(allClassResults)
    return allClassResults.map((classResult) => 
        newClass(
            classResult.class_id,
            classResult.class_date,
            classResult.class_time,
            classResult.class_location_id,
            classResult.class_activity_id,
            classResult.class_trainer_user_id,
            classResult.class_level
        )) 
    } catch (error) {
        console.log("Error getting results")
        Promise.reject("error getting results")
    }
}


export async function getByID(class_id) {
    try {
        const [allClassResults] = await db.query(`SELECT * FROM classes WHERE class_id = ?`, class_id)

        if (allClassResults.length > 0) {
            const classResult = allClassResults[0];
            return Promise.resolve(
                newClass(
                    classResult.class_id,
                    classResult.class_date,
                    classResult.class_time,
                    classResult.class_location_id,
                    classResult.class_activity_id,
                    classResult.class_trainer_user_id,
                    classResult.class_level,
                )
            );
        } else {
            return Promise.reject("No results found");
        }
    } catch (error) {
        console.error('Error fetching class by ID:', error);
        return Promise.reject(error);
    }
}

export async function getByActivityAndDate(activity_id, class_date) {
    try {
        const [classesResults] = await db.query(
            `SELECT * FROM classes 
             WHERE class_activity_id = ? AND DATE(class_date) = DATE(?) 
             ORDER BY class_time`,
            [activity_id, class_date]
        );

        if (classesResults.length > 0) {
            // Using the newClass constructor for each class result
            return classesResults.map(classResult => newClass(
                classResult.class_id,
                classResult.class_date,
                classResult.class_time,
                classResult.class_location_id,
                classResult.class_activity_id,
                classResult.class_trainer_user_id,
                classResult.class_level
            ));
        } else {
            return Promise.reject("No classes found for the specified activity on this date");
        }
    } catch (error) {
        console.error('Error fetching classes by activity and date:', error);
        return Promise.reject(error);
    }
}

export async function create(classObj) {
    return db.query(`
        INSERT INTO classes (
            class_id,
            class_date,
            class_time,
            class_location_id,
            class_activity_id,
            class_trainer_user_id,
            class_level
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `,
    [
        classObj.class_id,
        classObj.class_date,
        classObj.class_time,
        classObj.class_location_id,
        classObj.class_activity_id,
        classObj.class_trainer_user_id,
        classObj.class_level

    ]).then(([result]) =>  {
        return { ...classObj, id: result.insertId}
    })
}

// TESTING
//  const class_activity_id = "YOGA01"

// getClassesByLocationID(1)
//     .then(classes => console.log("Classes retrieved:", classes))
//     .catch(error => console.log("Error:", error));

// export async function getTop(amount) {
//     const [allClassesResults] = await db.query(
//         "SELECT * FROM classes ORDER BY class_time, class_date LIMIT ?", [amount]
//     )
//     return await allClassesResults.map((classResult) => 
//     newClass(
//         classResult.class_id,
//         classResult.class_date,
//         classResult.class_time,
//         classResult.class_location_id,
//         classResult.class_activity_id,
//         classResult.class_trainer_user_id,
//         classResult.class_level
//     ))
// }


// NOT IN USE

export async function deleteById(class_id) {
    return db.query("DELETE FROM classes WHERE class_id = ?", class_id)
}




export async function update(classObj) {
    return db.query(`
        UPDATE classes
        SET
        class_date = ?, 
        class_time = ?,
        class_location_id = ?,
        class_activity_id = ?,
        class_trainer_user_id = ?,
        class_level = ?
        WHERE class_id = ?
        `,
        [ 
            classObj.class_date,
            classObj.class_time,
            classObj.class_location_id,
            classObj.class_activity_id,
            classObj.class_trainer_user_id,
            classObj.class_level,
            classObj.id
        ]
    )
}