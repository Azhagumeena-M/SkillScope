const express = require("express");
const router = express.Router();

const {
getFacultyDashboard
}=require("../controllers/facultyDashboardController");



router.get(
"/dashboard",
getFacultyDashboard
);



module.exports = router;