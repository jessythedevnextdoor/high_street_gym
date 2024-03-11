import { db } from "../database.js"

export function newUser(
    user_id, 
    user_email, 
    user_password, 
    user_role, 
    user_phone, 
    user_firstname, 
    user_lastname, 
    user_address, 
    authentication_key
) {
    return {
        user_id, 
        user_email, 
        user_password, 
        user_role, 
        user_phone, 
        user_firstname, 
        user_lastname, 
        user_address, 
        authentication_key
    }
}

export async function getAll() {
    // Execute a SQL query to select all users from the 'users' table
    // Use destructuring to extract the first element (results array) from the array returned by db.query
    const [allUserResults] = await db.query("SELECT * FROM users")
    console.log(allUserResults)
    return allUserResults.map((userResult) => 
        newUser(
            userResult.user_id, 
            userResult.user_email, 
            userResult.user_password, 
            userResult.user_role, 
            userResult.user_phone, 
            userResult.user_firstname, 
            userResult.user_lastname, 
            userResult.user_address, 
            userResult.authentication_key
        )) 
}

export async function create(user) {
    return db.query(`
        INSERT INTO users (
            user_id, 
            user_email, 
            user_password, 
            user_role, 
            user_phone, 
            user_firstname, 
            user_lastname, 
            user_address, 
            authentication_key
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
        [
            user.user_id, 
            user.user_email, 
            user.user_password, 
            user.user_role, 
            user.user_phone, 
            user.user_firstname, 
            user.user_lastname, 
            user.user_address, 
            user.authentication_key
        ]).then(([result]) =>  {
            return { ...user, id: result.insertId}
        })
}

export async function getByID(user_id) {
     // Use destructuring to extract the first element (results array) from the array returned by db.query 
     // [destructuring]
    const [userResults] = await db.query(
        "SELECT * FROM users WHERE user_id = ?", [user_id]
    )

    // Check if the query returned any results
    if (userResults.length > 0) {
        // Log the results
        console.log(userResults)
        // Extract the first user from the results
        const userResult = userResults[0]
        // Create a new user object using the newUser function & return it as as resolved promise
        return Promise.resolve(
            newUser(
                // toString() id? 
                userResult.user_id,
                userResult.user_email,
                userResult.user_password,
                userResult.user_role,
                userResult.user_phone,
                userResult.user_firstname,
                userResult.user_lastname,
                userResult.user_address,
                userResult.authentication_key,
            )
        )
    } else {
        // If no results found, return rejected promise with an error message
        return Promise.reject("No results found")
    }
}
// TEST call the function with a userID
// getByID(2)


export async function getByAuthenticationKey(authentication_key) {
    const [userResults] = await db.query(
        "SELECT * FROM users WHERE authentication_key = ?", [authentication_key]
    )

    if (userResults.length > 0) {
        console.log(userResults)
        const userResult = userResults[0]
        return Promise.resolve(
            newUser(
                // toString() id? 
                userResult.user_id,
                userResult.user_email,
                userResult.user_password,
                userResult.user_role,
                userResult.user_phone,
                userResult.user_firstname,
                userResult.user_lastname,
                userResult.user_address,
                userResult.authentication_key
            )
        )
    } else {
        return Promise.reject("no results found")
    }
}


export async function getByEmail(user_email) {
    const [userResults] = await db.query(
        "SELECT * FROM users WHERE user_email = ?", [user_email]
    )

    if (userResults.length > 0) {
        console.log(userResults)
        const userResult = userResults[0]
        return Promise.resolve(
            newUser(
                // toString() id? 
                userResult.user_id,
                userResult.user_email,
                userResult.user_password,
                userResult.user_role,
                userResult.user_phone,
                userResult.user_firstname,
                userResult.user_lastname,
                userResult.user_address,
                userResult.authentication_key
            )
        )
    } else {
        null
    }
}

export async function update(user) {
    return db.query(`
        UPDATE users
        SET 
        user_email = ?,
        user_password = ?,
        user_role = ?,
        user_phone = ?,
        user_firstname = ?,
        user_lastname = ?,
        user_address = ?,
        authentication_key = ?
        WHERE user_id = ?
        `,
        [
            user.user_email,
            user.user_password,
            user.user_role,
            user.user_phone,
            user.user_firstname,
            user.user_lastname,
            user.user_address,
            user.authentication_key,
            user.user_id
        ]
    ).then(([result]) => {
        // Return the updated user object
        return {...user };
    }).catch(error => {
        console.log("Error updating user", error);
    });
}

export async function updateLogin(user) {
    return db.query(`
        UPDATE users
        SET 
        user_email = ?,
        user_password = ?,
        user_role = ?,
        user_phone = ?,
        user_firstname = ?,
        user_lastname = ?, 
        user_address = ?,
        authentication_key = ?
        WHERE user_id = ?
        `,
        [
            user.user_email,
            user.user_password,
            user.user_role,
            user.user_phone,
            user.user_firstname,
            user.user_lastname,
            user.user_address,
            user.authentication_key,
            user.user_id
        ]
    ).then(([result]) => {
        return { ...user, id: result.insertId }
    })
}


// const user_id = 25
// const userData = {

//     user_email: "jasper@example.com",
//     user_password: "Apples&Berries2",
//     user_role: "member",
//     user_phone: `0400000000`,
//     user_firstname: "Jasper",
//     user_lastname: "Riedel-Rutherford",
//     user_address: "0 Not Sure Street",
//     authentication_key: null,

// }

// update(user_id, userData).then(result => {
//     console.log("User updated: ", result)
// }).catch( error => {
//     console.log("Failure!", error)
// })

// export async function deleteByID(user_id) {
//     return db.query("DELETE FROM users WHERE user_id = ?", user_id)
// }

// TEST Call the deleteByID function with a user ID, then log success or catch any errors
// deleteByID(3)
//     .then(() => console.log("User deleted successfully"))
//     .catch((error) => console.error("Error deleting user:", error));




