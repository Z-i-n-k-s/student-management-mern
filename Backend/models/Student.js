const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    firstName: String,
    lastName: String,
    email: { type: String, unique: true },
    institution: String,
    department: String,
    studentId: String,
    password: String,
  },
  {
    collection: "StudentInformation",
    toObject: { virtuals: true },
    toJSON: { virtuals: true },
  }
);

// Virtual for courses this student is enrolled in
studentSchema.virtual("enrolledCourses", {
  ref: "Course",
  localField: "_id",
  foreignField: "studentsEnrolled",
});

module.exports = mongoose.model("Student", studentSchema);