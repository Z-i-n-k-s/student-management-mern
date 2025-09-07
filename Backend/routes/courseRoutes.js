const express = require("express");
const router = express.Router();
const courseController = require("../controllers/courseController");

// Course routes
router.post("/teacher/:teacherId/courses", courseController.createCourse);
router.get("/courses", courseController.getAllCourses);
router.get("/course/:courseName", courseController.getCourseByName);

module.exports = router;