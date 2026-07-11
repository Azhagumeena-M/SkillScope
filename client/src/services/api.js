// /client/src/services/api.js

import axios from "axios";

const API_BASE = "http://localhost:5000/api";

export const registerStudent = (studentData) => {
  return axios.post(`${API_BASE}/students`, studentData);
};

// Later you can add:
// export const registerFaculty = (facultyData) => { ... }
