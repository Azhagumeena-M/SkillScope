// ✅ RegisterPage.jsx (With Axios Integration)

import { useState } from "react";
import axios from "axios";
import "../styles/RegisterPage.css";

export default function RegisterPage() {
  const [role, setRole] = useState("");
  const [formData, setFormData] = useState({});
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const url =
  role === "student"
    ? "https://skillscope-backend-lj6s.onrender.com/api/students"
    : "https://skillscope-backend-lj6s.onrender.com/api/faculty/register";

const res = await axios.post(url, formData);
      setMessage("✅ Registered successfully!");
    } catch (err) {
      setMessage("❌ Registration failed. Please try again.");
      console.error(err);
    }
  };

  return (
    <div className="register-wrapper">
      <div className="register-box">
        <h1 className="register-heading">SkillScope🎓 </h1>
        <p className="register-sub">😊Create your account</p>

        <form className="register-form" onSubmit={handleSubmit}>
          <label>Select Role</label>
          <select
            value={role}
            name="role"
            onChange={(e) => {
              setRole(e.target.value);
              handleChange(e);
            }}
            required
          >
            <option value="">-- Choose Role --</option>
            <option value="student">Student</option>
            <option value="faculty">Faculty</option>
          </select>

          {role === "student" && (
            <>
              <label>Name</label>
              <input name="name" type="text" placeholder="Enter your name" required onChange={handleChange} />

              <label>Email</label>
              <input name="email" type="email" placeholder="Enter your email" required onChange={handleChange} />

              <label>Roll No</label>
              <input name="rollNo" type="text" placeholder="Roll Number" required onChange={handleChange} />

              <label>Class</label>
              <input name="className" type="text" placeholder="Class (e.g. CSE-B)" required onChange={handleChange} />

              <label>Year</label>
              <input name="year" type="text" placeholder="Year (e.g. 3rd)" required onChange={handleChange} />

              <label>Section</label>
              <input name="section" type="text" placeholder="Section" required onChange={handleChange} />

              <label>Department</label>
              <input name="department" type="text" placeholder="Department" required onChange={handleChange} />
            </>
          )}

          {role === "faculty" && (
            <>
              <label>Name</label>
              <input name="name" type="text" placeholder="Enter your name" required onChange={handleChange} />

              <label>Email</label>
              <input name="email" type="email" placeholder="Enter your email" required onChange={handleChange} />

              <label>Staff ID</label>
              <input name="staffId" type="text" placeholder="Enter staff ID" required onChange={handleChange} />

              <label>Department</label>
              <input name="department" type="text" placeholder="Department" required onChange={handleChange} />
            </>
          )}

          <label>Create Password</label>
          <input name="password" type="password" placeholder="Create password" required onChange={handleChange} />

          <label>Confirm Password</label>
          <input name="confirmPassword" type="password" placeholder="Confirm password" required onChange={handleChange} />

          <button type="submit">Register</button>
        </form>

        {message && <p className="message">{message}</p>}
      </div>
    </div>
  );
}
