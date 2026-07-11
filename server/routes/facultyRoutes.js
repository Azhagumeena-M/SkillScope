const express = require("express");
const router = express.Router();

const {
  registerFaculty,
  loginFaculty,
} = require("../controllers/facultyController");

const {
  getFacultyDashboard,
} = require("../controllers/facultyDashboardController");

// Register Faculty
router.post("/register", registerFaculty);

// Faculty Login (optional, if you use a separate faculty login)
router.post("/login", loginFaculty);

// Faculty Dashboard
router.get("/dashboard", getFacultyDashboard);

module.exports = router;