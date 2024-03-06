import express from 'express'
import userController from './controllers/users.js'
import classController from './controllers/classes.js'
import activityController from './controllers/activities.js'
import bookingController from './controllers/bookings.js'
import locationController from './controllers/locations.js'
import blogController from './controllers/blog_posts.js'
import cors from "cors"
import fileUpload from "express-fileupload"

const port = 8080
const app = express()

// TODO: Import and configure CORS
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:8080'],
    allowedHeaders: ['Content-Type', 'Authorisation', 'X-AUTH-KEY']
}))

// Enable JSON request parsing middleware. Must be done before endpoints are defined
app.use(express.json())

// TODO: import and configure file upload support
app.use(fileUpload({
    // specify the file size limit in bytes
    limits: { fileSize: 50 * 1024 * 1024},
}))



// Controllers Here:
app.use("/users", userController)
app.use("/classes", classController)
app.use("/activities", activityController)
app.use("/bookings", bookingController)
app.use("/locations", locationController)
app.use("/blog", blogController)

// Catch errors raised by endpoints and respond with JSON error object
app.use((err, req, res, next) => {
    // format error
    res.status(err.status || 500).json({
        status: err.status,
        message: err.message,
        errors: err.errors,
    })
})

// Start listening for requests
app.listen(port, () => {
    console.log("Express started on http://localhost:" + port)
})