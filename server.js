// /server/server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// 🔍 Logger for all requests
app.use((req, res, next) => {
  console.log(`🧪 ${req.method} ${req.path}`);
  next();
});

// ✅ Test routes
app.get("/test", (req, res) => {
  res.send("✅ GET /test is working!");
});
app.post("/testpost", (req, res) => {
  res.json({ message: "✅ POST /testpost received", data: req.body });
});

// ✅ Import and Mount Routes
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const facultyRoutes = require("./routes/facultyRoutes");
app.use("/api/auth", authRoutes);        // ✅ /api/auth/login
app.use("/api/students", studentRoutes); // ✅ /api/students

app.use("/api/faculty", facultyRoutes);

// ✅ MongoDB Connect + Server Start
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(5000, () => {
      console.log("🚀 Server running on http://localhost:5000");
    });
  })
  .catch(err => console.log("❌ DB Error:", err));
