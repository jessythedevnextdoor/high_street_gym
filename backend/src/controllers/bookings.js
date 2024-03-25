import { Router } from "express";
import * as Bookings from "../models/bookings.js"
import * as UserBookings from "../models/user-bookings.js"
import auth from "../middleware/auth.js";

const bookingController = Router()

bookingController.get("/:id", (req, res) => {
    const booking_id = req.params.id

    Bookings.getByID(booking_id).then(bookings => {
        res.status(200).json({
            status: 200,
            message: "Get booking by ID",
            bookings
        })
    }).catch(error => {
        // console.log(error)
        res.status(500).json({
            status: 500,
            message: "Failed to get booking by ID"
        })
    })
})

bookingController.get("/trainer/:id", auth(['manager', 'trainer']),  (req, res) => {
    const user_id = req.params.id

    UserBookings.getAllByTrainerID(user_id).then(booking => {
        res.status(200).json({
            status: 200,
            message: "Get bookings by booking trainer ID",
            booking
        })
    }).catch(error => {
        // console.log(error)
        res.status(500).json({
            status: 500,
            message: "Failed to get bookings by booking trainer ID"
        })
    })
})

bookingController.get("/user/:id", auth(['member']),  (req, res) => {
    const booking_user_id = req.params.id

    UserBookings.getAllByUserID(booking_user_id).then(booking => {
        res.status(200).json({
            status: 200,
            message: "Get bookings by booking user ID",
            booking
        })
    }).catch(error => {
        // console.log(error)
        res.status(500).json({
            status: 500,
            message: "Failed to get bookings by booking user ID"
        })
    })
})

bookingController.post("/", auth(["manager", "trainer", "member"]), (req, res) => {
    const bookingData = req.body

    const currentTime = new Date()

    const booking = Bookings.newBooking(
        null,
        currentTime,
        bookingData.booking_user_id,
        bookingData.booking_class_id,
        bookingData.booking_time,
        bookingData.booking_day,
        bookingData.booking_date
    )

    Bookings.create(booking).then(booking => {
        res.status(200).json({
            status: 200,
            message: "Booking created",
            booking
        })
    })
})



bookingController.get("/", (req, res) => {
    Bookings.getAll().then(bookings => {
        res.status(200).json({
            status: 200,
            message: "Bookings list",
            bookings
            
        })
    }).catch(error => {
        console.log(error)
        res.status(500).json({
            status: 500,
            message: "Failed to get bookings",
        })
    }) 
})


bookingController.get("/user/:id", async (req, res) => {
    const user_id = req.params.id

    try {
        // TODO: Implement request validation
        const bookings = await Bookings.getAllByUserID(user_id)
        console.log("Fetching bookings for user ID:", user_id);
        if (bookings.length > 0) {
            res.status(200).json({
                status: 200,
                message: "Bookings retrieved successfully",
                bookings  
            })
        } else {
            res.status(404).json({
                status: 404,
                message: "No bookings found for the given user ID"
            })
        }
    } catch (error) {
        console.error("Failed to get bookings by User ID:", error)
        res.status(500).json({
            status: 500,
            message: "Failed to get bookings by User ID",
            error
        })
    }
})

bookingController.delete("/remove/:id", auth(['manager', 'trainer', 'member']), (req, res) => {
    const booking_id = req.params.id

    Bookings.deleteByID(booking_id)
        .then(deleteBooking => {
            res.status(200).json({
                status: 200,
                status: "Successfully deleted booking",
                deleteBooking
            })
        })
        .catch(error => {
            res.status(500).json({
                status: 500,
                message: "Failed to delete post",
                error
            })
        })
    
})
    
    

export default bookingController