const express = require("express");
const router = express.Router();

const {
  registerAdmin,
  getDashboard,
} = require("../controllers/adminController");

// Register Admin
router.post("/register", registerAdmin);

// Admin Dashboard
router.get("/dashboard", getDashboard);

module.exports = router;