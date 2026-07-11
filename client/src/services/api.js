// /client/src/services/api.js

import axios from "axios";

const API_BASE = "https://skillscope-backend-lj6s.onrender.com/api";

export const registerStudent = (studentData) => {
  return axios.post(`${API_BASE}/students`, studentData);
};

// Later you can add:
// export const registerFaculty = (facultyData) => { ... }
