const mongoose = require("mongoose");

mongoose
  .connect(
    "mongodb+srv://zishanrajoan789_db_user:yKNx158vmAQ2xnpE@cluster0.2icuqgh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"
  ).then(() => {
    console.log("Connected to MongoDB Server !");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });

module.exports = mongoose;
