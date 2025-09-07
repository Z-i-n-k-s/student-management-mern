const mongoose = require("mongoose");

const teacherSchema = new mongoose.Schema(
  {
    firstName: String,
    lastName: String,
    email: { type: String, unique: true },
    institution: String,
    degree: String,
    password: String,
    revenue: {
      type: Number,
      default: 0,
    },
  },
  {
    collection: "TeacherInformation",
    toObject: { virtuals: true },
    toJSON: { virtuals: true },
  }
);

// Virtual for courses this teacher has created
teacherSchema.virtual("coursesCreated", {
  ref: "Course",
  localField: "_id",
  foreignField: "instructor",
});

module.exports = mongoose.model("Teacher", teacherSchema);