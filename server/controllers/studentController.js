const Student = require("../models/Student");
const bcrypt = require("bcryptjs");

// =======================
// Register Student
// =======================
exports.createStudent = async (req, res) => {
  try {
    let {
      name,
      email,
      password,
      confirmPassword,
      rollNo,
      className,
      year,
      section,
      department,
    } = req.body;

    // Password validation
    if (password !== confirmPassword) {
      return res.status(400).json({
        message: "Passwords do not match",
      });
    }

    // Existing student
    const existingStudent = await Student.findOne({
      email: email.trim().toLowerCase(),
    });

    if (existingStudent) {
      return res.status(400).json({
        message: "Student already exists",
      });
    }

    // Format values
    name = name.trim();
    email = email.trim().toLowerCase();
    rollNo = rollNo.trim().toUpperCase();
    className = className.trim().toUpperCase();
    year = year.replace(/\s+/g, "");
    section = section.trim().toUpperCase();
    department = department.trim().toUpperCase();

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Save student
    const student = new Student({
      name,
      email,
      password: hashedPassword,
      rollNo,
      className,
      year,
      section,
      department,
    });

    await student.save();

    res.status(201).json({
      message: "Student registered successfully",
      student,
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};

// =======================
// Get All Students
// =======================
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({
      rollNo: 1,
    });

    res.status(200).json(students);

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};

// =======================
// Update Student
// =======================
exports.updateStudent = async (req, res) => {
  try {
    const { id } = req.params;

    let {
      name,
      email,
      rollNo,
      className,
      year,
      section,
      department,
    } = req.body;

    const student = await Student.findById(id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    student.name = name ? name.trim() : student.name;
    student.email = email
      ? email.trim().toLowerCase()
      : student.email;
    student.rollNo = rollNo
      ? rollNo.trim().toUpperCase()
      : student.rollNo;
    student.className = className
      ? className.trim().toUpperCase()
      : student.className;
    student.year = year
      ? year.replace(/\s+/g, "")
      : student.year;
    student.section = section
      ? section.trim().toUpperCase()
      : student.section;
    student.department = department
      ? department.trim().toUpperCase()
      : student.department;

    await student.save();

    res.status(200).json({
      message: "Student updated successfully",
      student,
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};

// =======================
// Delete Student
// =======================
exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const student = await Student.findById(id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found",
      });
    }

    await Student.findByIdAndDelete(id);

    res.status(200).json({
      message: "Student deleted successfully",
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: err.message,
    });
  }
};