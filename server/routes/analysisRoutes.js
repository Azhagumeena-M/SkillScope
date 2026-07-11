const express = require("express");

const router = express.Router();

const {
    analyzeResume,
    getStudentAnalysis
} = require("../controllers/analysisController");

router.post(
    "/analyze",
    analyzeResume
);

router.get(
    "/student/:studentId",
    getStudentAnalysis
);
module.exports = router;