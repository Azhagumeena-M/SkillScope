const express = require("express");
const router = express.Router();

const {
  createStudent,
  getAllStudents,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

// =======================
// Register Student
// POST /api/students
// =======================
router.post("/", createStudent);

// =======================
// Get All Students
// GET /api/students
// =======================
router.get("/", getAllStudents);

// =======================
// Update Student
// PUT /api/students/:id
// =======================
router.put("/:id", updateStudent);

// =======================
// Delete Student
// DELETE /api/students/:id
// =======================
router.delete("/:id", deleteStudent);

module.exports = router;