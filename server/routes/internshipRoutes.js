const express = require("express");
const router = express.Router();


const {
  createInternship,
  getRecommendedInternships,
} = require("../controllers/internshipController");

// Add a new internship
router.post("/", createInternship);

// Get recommended internships based on skills
router.post("/recommend", getRecommendedInternships);

module.exports = router;