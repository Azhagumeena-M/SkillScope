const Student = require("../models/Student");
const Faculty = require("../models/Faculty");
const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.loginUser = async (req, res) => {
  const { email, password, role } = req.body;

  try {
    let user = null;

    // Find user based on role
    if (role === "student") {
      user = await Student.findOne({ email });
    } else if (role === "faculty") {
      user = await Faculty.findOne({ email });
    } else if (role === "admin") {
      user = await Admin.findOne({ email });
    } else {
      return res.status(400).json({
        message: "Invalid role",
      });
    }

    // User not found
    if (!user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid password",
      });
    }

    // Remove password before sending response
    const userData = user.toObject();
    delete userData.password;

  const token = jwt.sign(
  {
    id: user._id,
    role: role,
  },
  process.env.JWT_SECRET,
  {
    expiresIn: "7d",
  }
);

res.status(200).json({
  message: "Login successful",
  token,
  role,
  user: userData,
});

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};