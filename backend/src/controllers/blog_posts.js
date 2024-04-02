import { Router } from "express";
import * as BlogPosts from "../models/blog_posts.js"
import auth from "../middleware/auth.js";

const blogController = Router()

blogController.post("/", auth(['manager', 'trainer', 'member']), (req, res) => {
    const postData = req.body

    const currentDateTime = new Date()

    const post = BlogPosts.newBlogPost(
        null,
        currentDateTime,
        postData.post_user_id,
        postData.post_title,
        postData.post_content
    )

    BlogPosts.create(post).then(
        res.status(200).json({
            status: 200,
            message: "Post created successfully",
            post
        })
    )
})

blogController.get("/:id", (req, res) => {
    const post_id = req.params.id

    BlogPosts.getByID(post_id).then(post => {
        res.status(200).json({
            status: 200,
            message: "Get blog by post ID",
            post
        })
    }).catch(error => {
        console.log(error)
        res.status(500).json({
            status: 500,
            message: "Failed to get post by ID"
        })
    })
})

blogController.get("/", (req, res) => {
    BlogPosts.getAll().then(posts => {
        res.status(200).json({
            status: 200,
            message: "Blog post list",
            posts
            
        })
    }).catch(error => {
        console.log(error)
        res.status(500).json({
            status: 500,
            message: "Failed to get blog posts",
        })
    }) 
})

blogController.delete("/remove/:id", (req, res) => {
    const post_id = req.params.id

    BlogPosts.deleteByID(post_id)
        .then(deletePost => {
            res.status(200).json({
                status: 200,
                status: "Successfully deleted post",
                deletePost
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

export default blogController