import "../styles/StudentDashboard.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export default function StudentDashboard() {

  const [resumeUploaded, setResumeUploaded] = useState(false);
  const [resumeFileName, setResumeFileName] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [skills, setSkills] = useState([]);
  const [missingSkills, setMissingSkills] = useState([]);
  const [recommendedRoles, setRecommendedRoles] = useState([]);

  const [score, setScore] = useState(0);

  const [atsScore, setAtsScore] = useState(0);

  const [suggestions, setSuggestions] = useState([]);

  const [aiFeedback, setAiFeedback] = useState("");
  const [internships, setInternships] = useState([]);



const handleResumeUpload = async (e) => {

  const file = e.target.files[0];

  if (!file) return;

  setResumeFileName(file.name);

  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("Please login first.");
    return;
  }

  const formData = new FormData();

  formData.append("studentId", user._id);
  formData.append("resume", file);

  try {

    // Upload Resume
    const res = await axios.post(
      "https://skillscope-backend-lj6s.onrender.com/api/resume",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    alert(res.data.message);

    setResumeUploaded(true);

    const resumeId = res.data.resume._id;

    // Analyze Resume
    const analysisRes = await axios.post(
      "https://skillscope-backend-lj6s.onrender.com/api/analysis/analyze",
      { resumeId }
    );

    const analysis = analysisRes.data.analysis;

    setSkills(analysis.skills);
    setMissingSkills(analysis.missingSkills);
    setScore(analysis.score);
    setAtsScore(analysis.atsScore);
    setRecommendedRoles(analysis.recommendedRoles);
    setSuggestions(analysis.suggestions);

    // 👇 ADD THIS PART
   const internshipRes = await axios.post(
  "https://skillscope-backend-lj6s.onrender.com/api/internships/recommend",
  {
    skills: analysis.skills,
  }
);

setInternships(internshipRes.data.internships);

    console.log(internshipRes.data);

    setInternships(internshipRes.data.internships);

    setAiFeedback(
      `Your resume scored ${analysis.score}%. Improve missing skills to increase your chances.`
    );

  } catch (err) {
    console.error(err.response?.data || err.message);

    alert(
      err.response?.data?.message ||
      "Resume upload failed."
    );
  }
};


  return (

    <div className="dashboard-wrapper">



      {/* Sidebar */}

      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>



        <h2>
          🎓 Student
        </h2>



        <nav>


          <Link to="/">
            🏠 Home
          </Link>



          <Link to="/login">
            🔐 Sign Out
          </Link>



        </nav>



      </div>








      {/* Main Content */}


      <div className="dashboard-main">



        <div className="topbar">


          <button

            className="hamburger"

            onClick={() =>
              setSidebarOpen(!sidebarOpen)
            }

          >

            ☰

          </button>


        </div>








        <header className="dashboard-header">


          <h1 className="app-title">

            Skill
            <span className="green">
              Scope
            </span>


          </h1>



          <p className="dashboard-welcome">

            Welcome to your student dashboard 🎉


          </p>



        </header>









        {/* Upload Resume */}


        <div className="resume-upload-section">


          <h2>
            📄 Upload Your Resume
          </h2>



          <input

            type="file"

            accept=".pdf"

            onChange={handleResumeUpload}

          />



          {
            resumeUploaded &&

            <p className="upload-success">

              Uploaded:
              {" "}
              {resumeFileName}


            </p>

          }


        </div>









        {/* Resume Score */}


        <div className="status-section">


          <h2>
            📊 Resume Score
          </h2>



          <h1>
            {score}%
          </h1>




          {

            aiFeedback ?

            <p className="ai-feedback">

              {aiFeedback}

            </p>


            :


            <p className="placeholder-text">

              Upload resume to get AI score.


            </p>

          }



        </div>









        {/* ATS Score */}


        <div className="status-section">


          <h2>
            🤖 ATS Resume Score
          </h2>



          <h1>
            {atsScore}%
          </h1>



          <p className="ai-feedback">

            ATS checks your resume compatibility with recruiter systems.

          </p>



        </div>









        {/* Skills */}


        <div className="skills-section">


          <h2>
            🧠 Skills Detected
          </h2>




          {

          skills.length === 0 ?


          <p className="placeholder-text">

            No skills detected yet.


          </p>


          :


          <ul>


          {

          skills.map((skill,index)=>(

            <li key={index}>

              ✔️ {skill}

            </li>


          ))

          }


          </ul>


          }



        </div>









        {/* Missing Skills */}


        <div className="skills-section">


          <h2>
            📌 Skills To Improve
          </h2>




          {

          missingSkills.length === 0 ?


          <p>

            Great! No missing skills 🎉


          </p>


          :


          <ul>


          {

          missingSkills.map((skill,index)=>(


            <li key={index}>

              ❌ {skill}

            </li>


          ))


          }


          </ul>


          }



        </div>









        {/* Recommended Roles */}


        <div className="skills-section">


          <h2>
            🎯 Recommended Career Roles
          </h2>




          {

          recommendedRoles.length === 0 ?


          <p className="placeholder-text">

            AI will recommend roles after resume analysis.


          </p>



          :



          <ul>


          {


          recommendedRoles.map((role,index)=>(


            <li key={index}>


              🏆 {role.roleName}

              {" - "}

              {role.matchPercentage}% Match



            </li>



          ))


          }


          </ul>



          }



        </div>









        {/* AI Suggestions */}


        <div className="skills-section">


          <h2>
            💡 AI Resume Suggestions
          </h2>





          {

          suggestions.length === 0 ?


          <p className="placeholder-text">

            No suggestions available.


          </p>


          :


          <ul>


          {


          suggestions.map((item,index)=>(


            <li key={index}>


              ✨ {item}


            </li>


          ))


          }


          </ul>



          }



        </div>





      </div>

{/* Recommended Internships */}

<div className="skills-section">

  <h2>💼 Recommended Internships</h2>

  {internships.length === 0 ? (

    <p className="placeholder-text">
      Upload your resume to get internship recommendations.
    </p>

  ) : (

    internships.map((internship, index) => (

  <div key={index} className="internship-card">

    <h3>💼 {internship.company}</h3>

    <p>
      <strong>Role:</strong> {internship.role}
    </p>

    <p>
      <strong>Location:</strong> {internship.location}
    </p>

    <p>
      ⭐ <strong>Match:</strong> {internship.match}%
    </p>

    <p>
      <strong>✔ Matched Skills:</strong>
    </p>

    <ul>
      {internship.matchedSkills.map((skill, i) => (
        <li key={i}>✅ {skill}</li>
      ))}
    </ul>

    <p>
      <strong>❌ Missing Skills:</strong>
    </p>

    <ul>
      {internship.missingSkills.map((skill, i) => (
        <li key={i}>❌ {skill}</li>
      ))}
    </ul>

    <p>
      <strong>🤖 AI Recommendation:</strong>
    </p>

    <p>{internship.recommendation}</p>

   <button
  className="apply-btn"
  onClick={() => {
    const searchQuery = `${internship.company} ${internship.role}`;
    window.open(
      `https://www.google.com/search?q=${encodeURIComponent(searchQuery)}`,
      "_blank"
    );
  }}
>
  Apply Now
</button>

  </div>

))

  )}

</div>

    </div>
    

  );

}