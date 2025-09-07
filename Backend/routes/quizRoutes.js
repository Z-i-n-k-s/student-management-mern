const express = require("express");
const router = express.Router();
const quizController = require("../controllers/quizController");

// Quiz routes
router.post("/teacher/:teacherId/courses/:courseId/quizzes", quizController.createQuiz);
router.get("/course/:courseId/quizzes", quizController.getQuizzesByCourse);
router.post("/quizAttempt", quizController.saveQuizAttempt);
router.get("/student/:studentId/quizAttempts", quizController.getQuizAttemptsByStudent);

module.exports = router;