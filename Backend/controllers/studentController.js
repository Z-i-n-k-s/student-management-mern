const Student = require("../models/Student");
const Course = require("../models/Course");
const Teacher = require("../models/Teacher");

// GET a single student by ID
exports.getStudentById = async (req, res) => {
  const { studentId } = req.params;

  try {
    const student = await Student.findById(studentId);

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
  } catch (err) {
    console.error("Error fetching student:", err);
    res
      .status(500)
      .json({ message: "Server error while fetching student details" });
  }
};

// Register Student
exports.registerStudent = async (req, res) => {
  try {
    const newStudent = new Student(req.body);
    await newStudent.save();
    res.status(201).json({ message: "Student registered successfully!" });
  } catch (error) {
    console.error("Error registering student:", error);
    res.status(500).json({ message: "Registration failed." });
  }
};

// Login Student
exports.loginStudent = async (req, res) => {
  const { email, password } = req.body;

  const student = await Student.findOne({ email });

  if (!student) {
    return res.status(400).json({ message: "User not found" });
  }

  const isPasswordCorrect = password === student.password;

  if (isPasswordCorrect) {
    return res.status(200).json({ data: student, message: "Login successful" });
  } else {
    return res.status(400).json({ message: "Invalid credentials" });
  }
};

// Update Student Profile
exports.updateStudentProfile = async (req, res) => {
  const {
    _id,
    __v,
    firstName,
    lastName,
    email,
    institution,
    department,
    password,
    studentId,
  } = req.body;

  try {
    const updatedStudent = await Student.findByIdAndUpdate(
      _id,
      {
        firstName,
        lastName,
        email,
        institution,
        department,
        password,
        studentId,
        __v,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      message: "Profile updated successfully",
      student: updatedStudent,
    });
  } catch (error) {
    console.error("Error updating profile:", error);
    res
      .status(500)
      .json({ message: "Profile update failed", error: error.message });
  }
};

// Get Student Profile by StudentId
exports.getStudentProfile = async (req, res) => {
  const { studentId } = req.params;

  try {
    const student = await Student.findOne({ studentId });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
  } catch (error) {
    console.error("Error fetching student data:", error);
    res.status(500).json({ message: "Error fetching data" });
  }
};

// Get all courses a student is enrolled in
exports.getStudentCourses = async (req, res) => {
  const { studentId } = req.params;

  try {
    const studentCourses = await Course.find({ studentsEnrolled: studentId });
    res.status(200).json(studentCourses);
  } catch (error) {
    console.error("Error fetching student courses:", error);
    res.status(500).json({ message: "Failed to fetch courses" });
  }
};

// Student enroll in a course
exports.enrollInCourse = async (req, res) => {
  const { studentId, courseId } = req.params;

  try {
    const [student, course] = await Promise.all([
      Student.findById(studentId),
      Course.findById(courseId),
    ]);
    
    if (!student) return res.status(404).json({ message: "Student not found" });
    if (!course) return res.status(404).json({ message: "Course not found" });

    await Course.findByIdAndUpdate(courseId, {
      $addToSet: { studentsEnrolled: student._id },
    });

    await Teacher.findByIdAndUpdate(course.instructor, {
      $inc: { revenue: course.price },
    });

    res.json({ message: "Enrollment successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Enrollment failed", error: err.message });
  }
};

// Get all students
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();
    if (!students.length) {
      return res.status(404).json({ message: "No students found" });
    }
    res.json(students);
  } catch (err) {
    console.error("Error fetching students:", err);
    res.status(500).json({ message: "Server error while fetching students" });
  }
};