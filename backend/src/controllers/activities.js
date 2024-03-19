import { Router } from "express";
import * as Activities from "../models/activities.js"

const activityController = Router()

activityController.get("/:id", (req, res) => {
    const activity_id = req.params.id

    Activities.getByID(activity_id).then(activity => {
        res.status(200).json({
            status: 200,
            message: "Get activity by ID",
            activity
        })
    }).catch(error => {
        console.log(error)
        res.status(500).json({
            status: 500,
            message: "Failed to get activity by ID"
        })
    })
})

activityController.get("/", async (req, res) => {
    try {
        const activities = await Activities.getAll();
        res.status(200).json({
            status: 200,
            message: "Activities list",
            activities
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: 500,
            message: "Failed to get activities list"
        });
    }
})

export default activityController