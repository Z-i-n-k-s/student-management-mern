const express = require("express");
const router = express.Router();
const assignmentController = require("../controllers/assignmentController");

// Assignment routes
router.post("/assignments", assignmentController.createAssignment);
router.get("/assignments", assignmentController.getAssignmentsByCourse);
router.get("/assignments-questions", assignmentController.getAssignmentsByTeacher);
router.post("/assignment-answers", assignmentController.submitAssignmentAnswer);
router.get("/assignment-answers", assignmentController.getAssignmentAnswersByStudent);
router.get("/assignment-answers-questions", assignmentController.getAssignmentAnswersByQuestion);
router.post("/assignment-feedback", assignmentController.submitAssignmentFeedback);
router.get("/assignment-feedback", assignmentController.getAssignmentFeedbackByTeacher);
router.get("/assignment-feedback/by-answer", assignmentController.getAssignmentFeedbackByAnswer);

module.exports = router;