const mongoose = require("mongoose");

const announcementSchema = new mongoose.Schema({
  teacherId: { type: String, required: true },
  courseId: { type: String, required: true },
  title: { type: String, required: true },
  announcement: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Announcement", announcementSchema);