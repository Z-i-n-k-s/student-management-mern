const express = require("express");
const router = express.Router();
const announcementController = require("../controllers/announcementController");

// Announcement routes
router.get("/announcements/by-teacher", announcementController.getAnnouncementsByTeacher);
router.get("/announcements/by-course", announcementController.getAnnouncementsByCourse);
router.post("/announcements", announcementController.createAnnouncement);

module.exports = router;