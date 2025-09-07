const Teacher = require("../models/Teacher");
const Course = require("../models/Course");

// GET a single teacher by ID
exports.getTeacherById = async (req, res) => {
  const { teacherId } = req.params;

  try {
    const teacher = await Teacher.findById(teacherId);

    if (!teacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.status(200).json(teacher);
  } catch (err) {
    console.error("Error fetching teacher:", err);
    res
      .status(500)
      .json({ message: "Server error while fetching teacher details" });
  }
};

// Get all teachers
exports.getAllTeachers = async (req, res) => {
  try {
    const teachers = await Teacher.find();
    if (!teachers.length) {
      return res.status(404).json({ message: "No teachers found" });
    }
    res.json(teachers);
  } catch (err) {
    console.error("Error fetching teachers:", err);
    res.status(500).json({ message: "Server error while fetching teachers" });
  }
};

// Register Teacher
exports.registerTeacher = async (req, res) => {
  console.log("Request body:", req.body);
  try {
    const { firstName, lastName, email, institution, degree, password } =
      req.body;

    const newTeacher = new Teacher({
      firstName,
      lastName,
      email,
      institution,
      degree,
      password,
      courses: [],
    });

    await newTeacher.save();
    res.status(201).json({ message: "Teacher registered successfully!" });
  } catch (error) {
    console.error("Registration error:", error);
    res.status(500).json({ message: "Failed to register teacher." });
  }
};

// Login Teacher
exports.loginTeacher = async (req, res) => {
  const { email, password } = req.body;

  const teacher = await Teacher.findOne({ email });

  if (!teacher) {
    return res.status(400).json({ message: "User not found" });
  }

  const isPasswordCorrect = password === teacher.password;

  if (isPasswordCorrect) {
    return res.status(200).json({ data: teacher, message: "Login successful" });
  } else {
    return res.status(400).json({ message: "Invalid credentials" });
  }
};

// Get all courses created by a teacher
exports.getTeacherCourses = async (req, res) => {
  const { teacherId } = req.params;

  try {
    const courses = await Course.find({ instructor: teacherId });
    res.status(200).json(courses);
  } catch (error) {
    console.error("Error fetching teacher courses:", error);
    res.status(500).json({ message: "Failed to fetch courses" });
  }
};

// Update teacher profile
exports.updateTeacherProfile = async (req, res) => {
  const {
    _id,
    __v,
    firstName,
    lastName,
    email,
    institution,
    degree,
    password,
  } = req.body;

  try {
    const updatedTeacher = await Teacher.findByIdAndUpdate(
      _id,
      {
        firstName,
        lastName,
        email,
        institution,
        degree,
        password,
        __v,
      },
      { new: true, runValidators: true }
    );

    if (!updatedTeacher) {
      return res.status(404).json({ message: "Teacher not found" });
    }

    res.status(200).json({
      message: "Profile updated successfully",
      teacher: updatedTeacher,
    });
  } catch (error) {
    console.error("Error updating teacher profile:", error);
    res.status(500).json({
      message: "Failed to update teacher profile",
      error: error.message,
    });
  }
};