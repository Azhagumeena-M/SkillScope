// ✅ LandingPage.jsx (Full screen, centered, custom CSS)

import { Link } from "react-router-dom";
import "../styles/LandingPage.css"; // ✅ CORRECT: goes up one folder to /styles



export default function LandingPage() {
  return (
    <div className="landing-container">
      {/* Header */}
      <div className="landing-header">
        <img src="/vcet-logo.jpg" alt="VCET Logo" className="landing-logo" />
         <Link to="/login">
          <button className="landing-button">🚀 SIGN IN</button>
        </Link>
      </div>

      {/* Main content */}
      <div className="landing-content">
        <h1 className="landing-title">
          <span className="blue-text">Skill</span>
          <span className="green-text">Scope</span>
        </h1>

        <h2 className="landing-subtitle">Resume Analyzer + Internship Guide</h2>

        <p className="landing-description">
          Welcome to <span className="highlight">VCET SkillScope</span> – your personalized career readiness companion.
        </p>
        <p className="landing-description">
          Analyze resumes, explore internships, and boost your skills with smart insights.
        </p>

        <Link to="/login">
          <button className="landing-button">🚀 Get Started</button>
        </Link>
      </div>
    </div>
  );
}