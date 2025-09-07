const express = require("express");
const router = express.Router();
const teacherController = require("../controllers/teacherController");

// Teacher routes
router.get("/teachers/:teacherId", teacherController.getTeacherById);
router.get("/teachers", teacherController.getAllTeachers);
router.post("/teacregister", teacherController.registerTeacher);
router.post("/tlogin", teacherController.loginTeacher);
router.get("/teacher/:teacherId/courses", teacherController.getTeacherCourses);
router.put("/teacher/update", teacherController.updateTeacherProfile);

module.exports = router;