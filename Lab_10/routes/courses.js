const express = require("express");
const router = express.Router();
const Course = require("../models/Course");

// Add a course
router.post("/", async (req, res) => {
    const course = await Course.create(req.body);
    res.status(201).json(course);
});

// Get all courses
router.get("/", async (req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");

    const courses = await Course.find();
    res.json(courses);
});

// Get one course
router.get("/:id", async (req, res) => {
    const course = await Course.find({ _id: req.params.id });
    res.json(course);
});

// Update a course
router.put("/:id", async (req, res) => {
    await Course.updateOne({ _id: req.params.id }, req.body);
    res.end();
});

// Delete a course
router.delete("/:id", async (req, res) => {
    await Course.deleteOne({ _id: req.params.id });
    res.end();
});

module.exports = router;