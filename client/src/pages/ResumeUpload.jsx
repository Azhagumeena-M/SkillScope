import { useState } from "react";
import axios from "axios";

function ResumeUpload() {
  const [file, setFile] = useState(null);

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please select a resume.");
      return;
    }

    const user = JSON.parse(localStorage.getItem("user"));

    console.log("Logged in user:", user);

    if (!user) {
      alert("Please login first.");
      return;
    }

    const formData = new FormData();
    formData.append("studentId", user._id);
    formData.append("resume", file);

    try {
      const res = await axios.post(
        "https://skillscope-backend-lj6s.onrender.com/api/resume",
        formData
      );

      alert(res.data.message);
    } catch (err) {
      console.log(err);
      alert("Upload failed");
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>Upload Resume</h2>

      <form onSubmit={handleUpload}>
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <br /><br />

        <button type="submit">
          Upload Resume
        </button>
      </form>
    </div>
  );
}

export default ResumeUpload;