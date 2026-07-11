const Resume = require("../models/Resume");
const fs = require("fs");
const pdfParse = require("pdf-parse");

exports.uploadResume = async (req, res) => {
  try {
    // Check if file exists
    if (!req.file) {
      return res.status(400).json({
        message: "No resume uploaded",
      });
    }

    // Read uploaded PDF
    const dataBuffer = fs.readFileSync(req.file.path);

    // Extract text
    const pdfData = await pdfParse(dataBuffer);
    const extractedText = pdfData.text || "";

    console.log("========== PDF TEXT ==========");
    console.log(extractedText);
    console.log("==============================");

    // Save to MongoDB
    const resume = new Resume({
      studentId: req.body.studentId,
      fileName: req.file.filename,
      filePath: req.file.path,
      extractedText,
    });

    await resume.save();

    res.status(201).json({
      message: "Resume uploaded successfully",
      resume,
      extractedText,
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: err.message,
    });
  }
};