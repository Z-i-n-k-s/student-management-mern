const Announcement = require("../models/Announcement");

// Get announcements by teacher
exports.getAnnouncementsByTeacher = async (req, res) => {
  const { teacherId } = req.query;

  if (!teacherId) {
    return res.status(400).json({ message: "teacherId is required" });
  }

  try {
    const announcements = await Announcement.find({ teacherId }).sort({
      createdAt: -1,
    });
    if (announcements.length === 0) {
      return res
        .status(404)
        .json({ message: "No announcements found for this teacher" });
    }
    res.json(announcements);
  } catch (err) {
    console.error("Error fetching announcements by teacher ID:", err);
    res
      .status(500)
      .json({ message: "Server error while fetching announcements" });
  }
};

// Get announcements by course
exports.getAnnouncementsByCourse = async (req, res) => {
  const { courseId } = req.query;

  if (!courseId) {
    return res.status(400).json({ message: "courseId is required" });
  }

  try {
    const announcements = await Announcement.find({ courseId }).sort({
      createdAt: -1,
    });
    if (announcements.length === 0) {
      return res
        .status(404)
        .json({ message: "No announcements found for this course" });
    }
    res.json(announcements);
  } catch (err) {
    console.error("Error fetching announcements by course ID:", err);
    res
      .status(500)
      .json({ message: "Server error while fetching announcements" });
  }
};

// Create announcement
exports.createAnnouncement = async (req, res) => {
  const { teacherId, courseId, title, announcement } = req.body;

  if (!teacherId || !courseId || !title || !announcement) {
    return res
      .status(400)
      .json({
        message: "teacherId, courseId, title and announcement are all required",
      });
  }

  try {
    const newAnn = new Announcement({
      teacherId,
      courseId,
      title,
      announcement,
    });
    await newAnn.save();
    res.status(201).json(newAnn);
  } catch (err) {
    console.error("Error creating new announcement:", err);
    res.status(500).json({ message: "Server error while saving announcement" });
  }
};