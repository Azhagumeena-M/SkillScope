const Admin = require("../models/Admin");
const Student = require("../models/Student");
const Faculty = require("../models/Faculty");
const bcrypt = require("bcryptjs");

// ================= REGISTER ADMIN =================
exports.registerAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await Admin.findOne({ email });

    if (existing) {
      return res.status(400).json({
        message: "Admin already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = new Admin({
      name,
      email,
      password: hashedPassword,
    });

    await admin.save();

    res.status(201).json({
      message: "Admin created successfully",
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// ================= ADMIN DASHBOARD =================
exports.getDashboard = async (req, res) => {
  try {

    const students = await Student.find().select("-password");

    const faculty = await Faculty.find().select("-password");

    res.status(200).json({
      students,
      faculty,
    });

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
};