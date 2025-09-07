const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    Course_Name: String,
    Course_Initial: String,
    Credit: Number,
    Department: String,
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Teacher",
      required: true,
    },
    studentsEnrolled: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
      },
    ],
    Prerequisites: String,
    Description: String,
    Schedule: String,
    Location: String,
    Difficulty: String,
    Exam_Format: String,
    price: {
      type: Number,
      default: 0,
    },
    advanced: {
      type: Boolean,
      default: false,
    },
  },
  { collection: "Courses" }
);

module.exports = mongoose.model("Course", courseSchema);