const Faculty = require("../models/Faculty");
const bcrypt = require("bcryptjs");

// Register Faculty
exports.registerFaculty = async (req, res) => {
  const {
    name,
    email,
    password,
    confirmPassword,
    staffId,
    department,
  } = req.body;

  try {
    // Check password match
    if (password !== confirmPassword) {
      return res.status(400).json({
        message: "Passwords do not match",
      });
    }

    // Check existing faculty
    const existingFaculty = await Faculty.findOne({ email });

    if (existingFaculty) {
      return res.status(400).json({
        message: "Faculty already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newFaculty = new Faculty({
      name,
      email,
      password: hashedPassword,
      staffId,
      department,
    });

    await newFaculty.save();

    res.status(201).json({
      message: "Faculty registered successfully",
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// Faculty Login
exports.loginFaculty = async (req, res) => {
  const { email, password } = req.body;

  try {
    const faculty = await Faculty.findOne({ email });

    if (!faculty) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    const isMatch = await bcrypt.compare(password, faculty.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    res.status(200).json({
      message: "Login successful",
      faculty,
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};