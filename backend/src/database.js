import mysql from "mysql2/promise"
import * as dotenv from "dotenv"

dotenv.config()

export const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
})


// // Function to test the database connection
// async function testConnection() {
//     try {
//         // Get a connection from the pool
//         const connection = await db.getConnection()

//         console.log("Connected to the database!")

//         // Release the connection
//         connection.release()
//     } catch (error) {
//         console.error("Error connecting to the database:", error.message)
//     }
// }

// // Call the function to test the connection
// testConnection()
