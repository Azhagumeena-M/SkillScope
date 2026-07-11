import React, { useEffect, useState } from "react";
import axios from "axios";
import "../styles/FacultyDashboard.css";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#AF19FF",
  "#FF6384",
  "#36A2EB",
];

const FacultyDashboard = () => {
  const [students, setStudents] = useState([]);
  const [year, setYear] = useState("");
  const [department, setDepartment] = useState("");
  const [section, setSection] = useState("");
  const [selectedSkill, setSelectedSkill] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Fetch students from backend
  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const res = await axios.get(
        "https://skillscope-backend-lj6s.onrender.com/api/faculty/dashboard"
      );

      setStudents(res.data);
    } catch (err) {
      console.error("Error fetching students:", err);
    }
  };

  // Filters
 const filteredStudents = students.filter((student) => {
  const info = student.studentId || {};

  const studentYear = (info.year || "").replace(/\s+/g, "").toLowerCase();
  const studentDepartment = (info.department || "").toUpperCase();
  const studentSection = (info.section || "").toUpperCase();

  const filterYear = year.replace(/\s+/g, "").toLowerCase();
  const filterDepartment = department.toUpperCase();
  const filterSection = section.toUpperCase();

  return (
    (!year || studentYear === filterYear) &&
    (!department || studentDepartment === filterDepartment) &&
    (!section || studentSection === filterSection)
  );
});

  // Skill Count
  const skillCounts = {};

  filteredStudents.forEach((student) => {
    (student.skills || []).forEach((skill) => {
      skillCounts[skill] = (skillCounts[skill] || 0) + 1;
    });
  });

  // Pie Chart Data
  const pieData = Object.entries(skillCounts).map(([skill, count]) => ({
    name: skill,
    value: count,
  }));

  // Students by selected skill
  const skillStudents = selectedSkill
    ? filteredStudents.filter((student) =>
        (student.skills || []).includes(selectedSkill)
      )
    : [];

  // Average Resume Score
  const averageResumeScore =
    filteredStudents.length > 0
      ? Math.round(
          filteredStudents.reduce(
            (sum, student) => sum + (student.score || 0),
            0
          ) / filteredStudents.length
        )
      : 0;

  // Average ATS Score
  const averageATSScore =
    filteredStudents.length > 0
      ? Math.round(
          filteredStudents.reduce(
            (sum, student) => sum + (student.atsScore || 0),
            0
          ) / filteredStudents.length
        )
      : 0;

  return (
    <div className="faculty-dashboard">

      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <h2>SkillScope</h2>

        <nav>
          <a href="/">🏠 Home</a>
          <a href="/faculty/dashboard">📊 Dashboard</a>
          <a href="/login">🚪 Sign Out</a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="main-content">

        {/* Topbar */}
        <div className="topbar">
          <button
            className="hamburger"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </button>

          <h1>Faculty Dashboard</h1>
        </div>

        {/* Summary Cards */}
        <div className="summary-cards">

          <div className="summary-card total">
            <h3>Total Students</h3>
            <h2>{filteredStudents.length}</h2>
          </div>

          <div className="summary-card internship">
            <h3>Average Resume Score</h3>
            <h2>{averageResumeScore}%</h2>
          </div>

          <div className="summary-card internship">
            <h3>Average ATS Score</h3>
            <h2>{averageATSScore}%</h2>
          </div>

        </div>

        {/* Filters */}
        <div className="filter-section">

          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
          >
            <option value="">All Years</option>
            <option value="1st">1st</option>
            <option value="2nd">2nd</option>
            <option value="3rd">3rd</option>
            <option value="4th">4th</option>
          </select>

          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            <option value="">All Departments</option>
            <option value="CSE">CSE</option>
            <option value="ECE">ECE</option>
            <option value="IT">IT</option>
            <option value="AIDS">AIDS</option>
            <option value="MECH">MECH</option>
          </select>

          <select
            value={section}
            onChange={(e) => setSection(e.target.value)}
          >
            <option value="">All Sections</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
          </select>

        </div>

        {/* Skill Distribution */}
        {pieData.length > 0 && (
          <div className="skill-distribution">

            <h2>🧠 Students Skill Distribution</h2>

            <div className="chart-box">

              <ResponsiveContainer width="100%" height={350}>

                <PieChart>

                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={120}
                    dataKey="value"
                    label
                  >
                    {pieData.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip />

                  <Legend />

                </PieChart>

              </ResponsiveContainer>

            </div>

            <div className="skill-tags">

              {Object.entries(skillCounts).map(([skill, count]) => (

                <button
                  key={skill}
                  className="skill-tag"
                  onClick={() => setSelectedSkill(skill)}
                >
                  {skill} ({count})
                </button>

              ))}

            </div>

          </div>
        )}

        {/* ---------- PART 2 STARTS HERE ---------- */}
                {/* Students having selected skill */}
        {selectedSkill && (
          <div className="skill-students">

            <div className="section-header">
              <h2>Students with "{selectedSkill}"</h2>

              <button
                className="clear-btn"
                onClick={() => setSelectedSkill("")}
              >
                Clear
              </button>
            </div>

            {skillStudents.length > 0 ? (
              <div className="student-table">

                <table>

                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Register No</th>
                      <th>Year</th>
                      <th>Department</th>
                      <th>Section</th>
                      <th>Resume Score</th>
                      <th>ATS Score</th>
                      <th>Skills</th>
                    </tr>
                  </thead>

                  <tbody>

                    {skillStudents.map((student) => {

                      const info = student.studentId || {};

                      return (
                        <tr key={student._id}>

                          <td>{info.name || "-"}</td>

                          <td>{info.rollNo || "-"}</td>

                          <td>{info.year || "-"}</td>

                          <td>{info.department || "-"}</td>

                          <td>{info.section || "-"}</td>

                          <td>{student.score || 0}%</td>

                          <td>{student.atsScore || 0}%</td>

                          <td>
                            {(student.skills || []).map((skill, index) => (
                              <span
                                key={index}
                                className="skill-badge"
                              >
                                {skill}
                              </span>
                            ))}
                          </td>

                        </tr>
                      );

                    })}

                  </tbody>

                </table>

              </div>
            ) : (
              <p>No students found.</p>
            )}

          </div>
        )}

        {/* All Students */}
        <div className="all-students">

          <h2>All Resume Analyses</h2>

          {filteredStudents.length > 0 ? (

            <div className="student-table">

              <table>

                <thead>

                  <tr>
                    <th>Name</th>
                    <th>Register No</th>
                    <th>Year</th>
                    <th>Department</th>
                    <th>Section</th>
                    <th>Resume Score</th>
                    <th>ATS Score</th>
                    <th>Skills</th>
                  </tr>

                </thead>

                <tbody>

                  {filteredStudents.map((student) => {

                    const info = student.studentId || {};

                    return (

                      <tr key={student._id}>

                        <td>{info.name || "-"}</td>

                        <td>{info.rollNo || "-"}</td>

                        <td>{info.year || "-"}</td>

                        <td>{info.department || "-"}</td>

                        <td>{info.section || "-"}</td>

                        <td>{student.score || 0}%</td>

                        <td>{student.atsScore || 0}%</td>

                        <td>
                          {(student.skills || []).map((skill, index) => (
                            <span
                              key={index}
                              className="skill-badge"
                            >
                              {skill}
                            </span>
                          ))}
                        </td>

                      </tr>

                    );

                  })}

                </tbody>

              </table>

            </div>

          ) : (

            <p>No student resumes available.</p>

          )}

        </div>

      </div>
    </div>
  );
};

export default FacultyDashboard;