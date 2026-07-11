const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, required: true, unique: true },
  password: String,
  role: { type: String, enum: ["student", "faculty", "admin"], default: "student" },
  skills: [String], // For student
  department: String, // For faculty
});

module.exports = mongoose.model("User", userSchema);
