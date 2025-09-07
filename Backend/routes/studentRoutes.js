const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");

// Student routes
router.get("/students/:studentId", studentController.getStudentById);
router.post("/register", studentController.registerStudent);
router.post("/login", studentController.loginStudent);
router.put("/updateProfile", studentController.updateStudentProfile);
router.get("/api/student/:studentId", studentController.getStudentProfile);
router.get("/student/:studentId/courses", studentController.getStudentCourses);
router.post("/student/:studentId/courses/:courseId/enroll", studentController.enrollInCourse);
router.get("/students", studentController.getAllStudents);

module.exports = router;