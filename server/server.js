// /server/server.js

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

// Middleware
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://your-vercel-domain.vercel.app"
    ],
    credentials: true,
  })
);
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
  res.json({
    message: "✅ POST /testpost received",
    data: req.body,
  });
});

// ================= IMPORT ROUTES =================
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const facultyRoutes = require("./routes/facultyRoutes");
const adminRoutes = require("./routes/adminRoutes");
const resumeRoutes = require("./routes/resumeRoutes");
const analysisRoutes = require("./routes/analysisRoutes");
const internshipRoutes = require("./routes/internshipRoutes");

app.use("/api/internships", internshipRoutes);


// ================= API ROUTES =================
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/faculty", facultyRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/resume", resumeRoutes);
app.use("/api/analysis", analysisRoutes);

// ================= STATIC FOLDER =================
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ================= DATABASE =================
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");

    app.listen(process.env.PORT || 5000, () => {
      console.log(
        `🚀 Server running on http://localhost:${process.env.PORT || 5000}`
      );
    });
  })
  .catch((err) => {
    console.log("❌ DB Error:", err);
  });