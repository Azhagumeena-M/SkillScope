// ✅ ForgotPasswordPage.jsx (Frontend only, ready for backend later)

import { useState } from "react";
import "../styles/ForgotPasswordPage.css";
import { Link } from "react-router-dom";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // In future: call backend to send OTP or reset link
  };

  return (
    <div className="forgot-wrapper">
      <div className="forgot-box">
        <h1 className="forgot-heading">🔒 Forgot Password</h1>
        <p className="forgot-sub">
          Enter your registered email to receive reset instructions
        </p>

        {!submitted ? (
          <form className="forgot-form" onSubmit={handleSubmit}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit">Send Reset Link</button>
            <div className="back-to-login">
              <Link to="/login">Back to Login</Link>
            </div>
          </form>
        ) : (
          <div className="forgot-success">
            ✅ A reset link will be sent to <strong>{email}</strong><br />
            (Dummy for now — backend coming soon)
          </div>
        )}
      </div>
    </div>
  );
}
