const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

// Import routes
const studentRoutes = require("./routes/studentRoutes");
const teacherRoutes = require("./routes/teacherRoutes");
const courseRoutes = require("./routes/courseRoutes");
const quizRoutes = require("./routes/quizRoutes");
const assignmentRoutes = require("./routes/assignmentRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const announcementRoutes = require("./routes/announcementRoutes");



// Initialize app
const PORT = 5000;
const app = express();

// Set limits properly just once
app.use(cors());
app.use(bodyParser.json({ limit: "50mb" }));
app.use(
  bodyParser.urlencoded({
    limit: "50mb",
    extended: true,
    parameterLimit: 100000,
  })
);

// Database connection
require("./config/database");

// Use routes
app.use("/", studentRoutes);
app.use("/", teacherRoutes);
app.use("/", courseRoutes);
app.use("/", quizRoutes);
app.use("/", assignmentRoutes);
app.use("/", announcementRoutes);
app.use("/api/reviews", reviewRoutes);


// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
