import { Router } from "express";
import * as Locations from "../models/location.js"

const locationController = Router()

locationController.get("/:id", (req, res) => {
    const location_id = req.params.id

    Locations.getByID(location_id).then(location => {
        res.status(200).json({
            status: 200,
            message: "Get location by ID",
            location
        })
    }).catch(error => {
        console.log(error)
        res.status(500).json({
            status: 500,
            message: "Failed to get location by ID"
        })
    })
})


locationController.get("/", (req, res) => {
 
    Locations.getAll().then(locations => {
        console.log("All locations", locations)
        res.status(200).json({
            status: 200,
            message: "Get location by ID",
            locations
        })
    }).catch(error => {
        console.log(error)
        res.status(500).json({
            status: 500,
            message: "Failed to get location by ID"
        })
    })
})
export default locationController