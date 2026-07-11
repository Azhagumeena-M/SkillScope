const Internship = require("../models/Internship");

// ===============================
// Add Internship
// ===============================
exports.createInternship = async (req, res) => {
  try {
    const internship = await Internship.create(req.body);

    res.status(201).json({
      message: "Internship added successfully",
      internship,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ===============================
// Get AI Recommended Internships
// ===============================
exports.getRecommendedInternships = async (req, res) => {
  try {
    const { skills } = req.body;

    if (!skills || skills.length === 0) {
      return res.status(400).json({
        message: "No skills provided",
      });
    }

    // Get all internships from MongoDB
    const internships = await Internship.find();

    const recommendations = internships.map((internship) => {

      // Normalize skills (React.js -> react)
      const internshipSkills = internship.skills.map((skill) =>
        skill.toLowerCase().replace(".js", "")
      );

      const studentSkills = skills.map((skill) =>
        skill.toLowerCase().replace(".js", "")
      );

      // Matched skills
      const matchedSkills = internship.skills.filter((skill) =>
        studentSkills.includes(skill.toLowerCase().replace(".js", ""))
      );

      // Missing skills
      const missingSkills = internship.skills.filter(
        (skill) =>
          !studentSkills.includes(skill.toLowerCase().replace(".js", ""))
      );

      // Match percentage
      const match = Math.round(
        (matchedSkills.length / internship.skills.length) * 100
      );

      // AI Recommendation
      let recommendation = "";

      if (match >= 80) {
        recommendation = "⭐ Excellent Match! Apply immediately.";
      } else if (match >= 60) {
        recommendation = "✅ Good Match. Improve a few skills.";
      } else if (match >= 40) {
        recommendation = "⚡ Average Match. Upskill before applying.";
      } else {
        recommendation = "📚 Low Match. Learn the required skills first.";
      }

      return {
        company: internship.company,
        role: internship.role,
        location: internship.location,
        applyLink: internship.applyLink,

        match,

        matchedSkills,

        missingSkills,

        recommendation,
      };
    });

    // Highest match first
    recommendations.sort((a, b) => b.match - a.match);

    res.status(200).json({
      internships: recommendations,
    });

  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Unable to fetch internships",
    });
  }
};