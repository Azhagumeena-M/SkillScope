const ResumeAnalysis = require("../models/ResumeAnalysis");
const Student = require("../models/Student");


exports.getFacultyDashboard = async (req, res) => {
  try {
    const students = await ResumeAnalysis.find()
      .populate(
        "studentId",
        "name email rollNo className year section department"
      )
      .sort({ updatedAt: -1 });

    res.status(200).json(students);
  } catch (err) {
    console.error("Faculty Dashboard Error:", err);

    res.status(500).json({
      message: err.message,
    });
  }
};