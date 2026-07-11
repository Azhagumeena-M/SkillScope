const Resume = require("../models/Resume");
const ResumeAnalysis = require("../models/ResumeAnalysis");
const jobRoles = require("../utils/jobRoles");

// =======================
// Analyze Resume
// =======================
exports.analyzeResume = async (req, res) => {
  try {
    const { resumeId } = req.body;

    // Find uploaded resume
    const resume = await Resume.findById(resumeId);

    if (!resume) {
      return res.status(404).json({
        message: "Resume not found",
      });
    }

    const text = resume.extractedText.toLowerCase();

    // Skills list
    const skillList = [
      "react",
      "node",
      "mongodb",
      "javascript",
      "html",
      "css",
      "express",
      "java",
      "python",
      "sql",
    ];

    // Find skills
    const foundSkills = [];

    skillList.forEach((skill) => {
      if (text.includes(skill)) {
        foundSkills.push(skill);
      }
    });

    // Resume Score
    const score = Math.round(
      (foundSkills.length / skillList.length) * 100
    );

    // Missing Skills
    const missingSkills = skillList.filter(
      (skill) => !foundSkills.includes(skill)
    );

    // ================= ATS SCORE =================

    let atsScore = 0;

    atsScore += foundSkills.length * 8;

    if (text.length > 1000) {
      atsScore += 20;
    }

    if (
      text.includes("project") ||
      text.includes("developed")
    ) {
      atsScore += 15;
    }

    if (atsScore > 100) {
      atsScore = 100;
    }

    // ================= AI Suggestions =================

    const suggestions = [];

    if (foundSkills.length < 5) {
      suggestions.push("Add more technical skills");
    }

    if (!text.includes("project")) {
      suggestions.push(
        "Add project descriptions with technologies used"
      );
    }

    if (!text.includes("github")) {
      suggestions.push("Add GitHub profile link");
    }

    if (!text.includes("linkedin")) {
      suggestions.push("Add LinkedIn profile link");
    }

    if (!text.includes("experience")) {
      suggestions.push("Add internship or experience details");
    }

    // ================= Job Recommendations =================

    const recommendations = jobRoles
      .map((role) => {
        let matched = 0;

        role.requiredSkills.forEach((skill) => {
          if (foundSkills.includes(skill)) {
            matched++;
          }
        });

        return {
          roleName: role.roleName,
          matchPercentage: Math.round(
            (matched / role.requiredSkills.length) * 100
          ),
        };
      })
      .sort((a, b) => b.matchPercentage - a.matchPercentage);

    // ================= SAVE OR UPDATE ANALYSIS =================

    const analysis = await ResumeAnalysis.findOneAndUpdate(
      { studentId: resume.studentId },
      {
        resumeId: resume._id,
        studentId: resume.studentId,
        skills: foundSkills,
        score,
        missingSkills,
        recommendedRoles: recommendations,
        atsScore,
        suggestions,
      },
      {
        new: true,
        upsert: true,
      }
    );

    res.status(200).json({
      message: "Resume analyzed successfully",
      analysis,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};

// =======================
// Get Student Analysis
// =======================

exports.getStudentAnalysis = async (req, res) => {
  try {
    const { studentId } = req.params;

    const analysis = await ResumeAnalysis.findOne({
      studentId,
    }).sort({
      updatedAt: -1,
    });

    if (!analysis) {
      return res.status(404).json({
        message: "No analysis found",
      });
    }

    res.status(200).json(analysis);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};