const Course = require("../models/Course");
const Teacher = require("../models/Teacher");

// Create a new course
exports.createCourse = async (req, res) => {
  const { teacherId } = req.params;
  const { Course_Name } = req.body;

  const courseData = {
    ...req.body,
    instructor: teacherId,
  };

  try {
    // Check if teacher exists
    const teacher = await Teacher.findById(teacherId);
    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    // Check if a course with the same name already exists for this teacher
    const existingCourse = await Course.findOne({
      Course_Name: Course_Name,
      instructor: teacherId,
    });

    if (existingCourse) {
      return res
        .status(400)
        .json({ message: "Course with the same name already exists" });
    }

    // Create new course
    const course = await Course.create(courseData);

    res.status(201).json({
      message: "Course created",
      course,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Failed to create course",
      error: err.message,
    });
  }
};

// Get all courses
exports.getAllCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.status(200).json(courses);
  } catch (error) {
    console.error("Failed to fetch courses:", error);
    res.status(500).json({ message: "Failed to fetch courses." });
  }
};

// Get course by name
exports.getCourseByName = async (req, res) => {
  try {
    const course = await Course.findOne({ Course_Name: req.params.courseName });
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.status(200).json(course);
  } catch (error) {
    console.error("Failed to fetch course details:", error);
    res.status(500).json({ message: "Failed to fetch course details" });
  }
};