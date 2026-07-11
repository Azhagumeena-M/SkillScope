import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/AdminDashboard.css";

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
  "#36A2EB",
];


export default function AdminDashboard() {


const [students,setStudents]=useState([]);
const [faculty,setFaculty]=useState([]);


const [year,setYear]=useState("");
const [section,setSection]=useState("");
const [department,setDepartment]=useState("");

const [sidebarOpen,setSidebarOpen]=useState(true);

const [searchQuery,setSearchQuery]=useState("");


const [showStudentModal,setShowStudentModal]=useState(false);
const [showFacultyModal,setShowFacultyModal]=useState(false);



const [studentData,setStudentData]=useState({
 name:"",
 email:"",
 password:"",
 confirmPassword:"",
 rollNo:"",
 className:"",
 year:"",
 section:"",
 department:""
});


const [facultyData,setFacultyData]=useState({

 name:"",
 email:"",
 password:"",
 confirmPassword:"",
 staffId:"",
 department:""

});



// =============================
// Fetch Dashboard Data
// =============================


useEffect(()=>{

 fetchDashboard();

},[]);



const fetchDashboard=async()=>{

try{

const res=await axios.get(
"https://skillscope-backend-lj6s.onrender.com/api/admin/dashboard"
);


setStudents(res.data.students);

setFaculty(res.data.faculty);


}
catch(err){

console.log(err);

}

};



// =============================
// Add Student API
// =============================


const addStudent=async()=>{


try{


await axios.post(
"https://skillscope-backend-lj6s.onrender.com/api/students",
studentData
);


alert("Student Added Successfully");


setShowStudentModal(false);


setStudentData({

name:"",
email:"",
password:"",
confirmPassword:"",
rollNo:"",
className:"",
year:"",
section:"",
department:""

});


fetchDashboard();



}
catch(err){

alert(
err.response?.data?.message || "Error adding student"
);

}



};





// =============================
// Add Faculty API
// =============================


const addFaculty=async()=>{


try{


await axios.post(
"https://skillscope-backend-lj6s.onrender.com/api/faculty/register",
facultyData
);



alert("Faculty Added Successfully");


setShowFacultyModal(false);


setFacultyData({

name:"",
email:"",
password:"",
confirmPassword:"",
staffId:"",
department:""

});


fetchDashboard();



}
catch(err){

alert(
err.response?.data?.message || "Error adding faculty"
);

}


};
// =============================
// Student Filter
// =============================

const filteredStudents = students.filter((student)=>{


const studentYear =
(student.year || "")
.replace(/\s+/g,"")
.toLowerCase();


const selectedYear =
year.replace(/\s+/g,"")
.toLowerCase();



const studentDept =
(student.department || "")
.toUpperCase();


const selectedDept =
department.toUpperCase();



const studentSection =
(student.section || "")
.toUpperCase();



const selectedSection =
section.toUpperCase();



return (

(!year || studentYear === selectedYear)

&&

(!department || studentDept === selectedDept)

&&

(!section || studentSection === selectedSection)


&&

(student.name || "")
.toLowerCase()
.includes(
searchQuery.toLowerCase()
)


);


});





// =============================
// Faculty Filter
// =============================


const filteredFaculty = faculty.filter((member)=>{


const facultyDept =
(member.department || "")
.toUpperCase();


const selectedDept =
department.toUpperCase();



return (

(!department || facultyDept === selectedDept)

&&

(member.name || "")
.toLowerCase()
.includes(
searchQuery.toLowerCase()
)

);


});






// =============================
// Chart Data
// =============================


const departments =
[
...new Set(
students.map(
(s)=>s.department
)
)
];



const departmentCounts =
departments.map((dept)=>({

name:dept,

value:
students.filter(
(s)=>s.department===dept
).length


}));







// =============================
// Export CSV
// =============================


const exportCSV=()=>{


if(students.length===0){

alert("No students available");

return;

}



const rows =
students.map((student)=>({

Name:student.name,

Email:student.email,

RollNo:student.rollNo,

Year:student.year,

Department:student.department,

Section:student.section


}));




const csv=[

Object.keys(rows[0]).join(","),

...rows.map(
(row)=>
Object.values(row).join(",")
)


].join("\n");




const blob =
new Blob(
[csv],
{
type:"text/csv"
}
);



const url =
window.URL.createObjectURL(blob);



const link =
document.createElement("a");


link.href=url;

link.download="students.csv";


link.click();



};





// =============================
// Input Change Student
// =============================


const handleStudentChange=(e)=>{


setStudentData({

...studentData,

[e.target.name]:e.target.value


});


};





// =============================
// Input Change Faculty
// =============================


const handleFacultyChange=(e)=>{


setFacultyData({

...facultyData,

[e.target.name]:e.target.value


});


};
return (

<div className="admin-dashboard">


{/* Sidebar */}

<div className={`sidebar ${sidebarOpen ? "open":""}`}>

<h2>SkillScope</h2>


<nav>

<a href="/">🏠 Home</a>

<a href="/admin/dashboard">
📊 Dashboard
</a>

<a href="/login">
🚪 Sign Out
</a>


</nav>


</div>





{/* Main Content */}

<div className="main-content">



<div className="topbar">


<button
className="hamburger"
onClick={()=>setSidebarOpen(!sidebarOpen)}
>
☰
</button>


<h1>
Admin Dashboard
</h1>


</div>





{/* Search */}

<div className="search-export">


<input

type="text"

placeholder="🔍 Search Student / Faculty"

value={searchQuery}

onChange={(e)=>
setSearchQuery(e.target.value)
}

/>



<button
className="export-btn"
onClick={exportCSV}
>
📥 Export CSV
</button>



</div>







{/* Cards */}


<div className="summary-cards">


<div className="card total">

<h3>Total Students</h3>

<h2>
{filteredStudents.length}
</h2>


</div>




<div className="card faculty">

<h3>Total Faculty</h3>

<h2>
{filteredFaculty.length}
</h2>


</div>



</div>








{/* Filters */}


<div className="filters">


<select
value={year}
onChange={(e)=>setYear(e.target.value)}
>

<option value="">
All Years
</option>


<option value="1st">
1st
</option>


<option value="2nd">
2nd
</option>


<option value="3rd">
3rd
</option>


<option value="4th">
4th
</option>


</select>





<select

value={section}

onChange={(e)=>setSection(e.target.value)}

>


<option value="">
All Sections
</option>


<option value="A">
A
</option>


<option value="B">
B
</option>


<option value="C">
C
</option>


</select>







<select

value={department}

onChange={(e)=>setDepartment(e.target.value)}

>


<option value="">
All Departments
</option>


<option value="CSE">
CSE
</option>


<option value="ECE">
ECE
</option>


<option value="AIDS">
AIDS
</option>


<option value="IT">
IT
</option>


<option value="MECH">
MECH
</option>


<option value="COMPUTER SCIENCE">
COMPUTER SCIENCE
</option>


</select>



</div>







{/* Students */}


<div className="section">


<div className="section-header">


<h3>
📚 Students
</h3>



<button

className="add-btn"

onClick={()=>setShowStudentModal(true)}

>

+ Add Student

</button>


</div>





{

filteredStudents.map((student)=>(


<div
className="user-box student"
key={student._id}
>


<p>
<strong>Name:</strong>
{student.name}
</p>


<p>
<strong>Email:</strong>
{student.email}
</p>



<p>
<strong>Roll No:</strong>
{student.rollNo}
</p>



<p>
<strong>Class:</strong>

{student.year} |
{student.department} |
{student.section}

</p>



<button className="delete-btn">
Delete
</button>


</div>



))


}




</div>








{/* Faculty */}


<div className="section">


<div className="section-header">


<h3>
👨‍🏫 Faculty
</h3>



<button

className="add-btn"

onClick={()=>setShowFacultyModal(true)}

>

+ Add Faculty

</button>


</div>





{

filteredFaculty.map((member)=>(


<div
className="user-box faculty"
key={member._id}
>


<p>
<strong>Name:</strong>
{member.name}
</p>


<p>
<strong>Email:</strong>
{member.email}
</p>


<p>
<strong>Staff ID:</strong>
{member.staffId}
</p>


<p>
<strong>Department:</strong>
{member.department}
</p>



<button className="delete-btn">
Delete
</button>


</div>



))


}



</div>







{/* Chart */}



<div className="section">


<h3>
📈 Department Distribution
</h3>



<ResponsiveContainer
width="100%"
height={300}
>


<PieChart>


<Pie

data={departmentCounts}

dataKey="value"

nameKey="name"

cx="50%"

cy="50%"

outerRadius={100}

label

>


{

departmentCounts.map(
(entry,index)=>(


<Cell

key={index}

fill={
COLORS[index % COLORS.length]
}

/>


)

)


}



</Pie>


<Tooltip/>


<Legend/>


</PieChart>


</ResponsiveContainer>



</div>



</div>









{/* ================= STUDENT MODAL ================= */}



{

showStudentModal &&

<div className="modal-backdrop">


<div className="modal">


<h2>
Add Student
</h2>




<input
name="name"
placeholder="Name"
value={studentData.name}
onChange={handleStudentChange}
/>



<input
name="email"
placeholder="Email"
value={studentData.email}
onChange={handleStudentChange}
/>



<input
name="password"
type="password"
placeholder="Password"
value={studentData.password}
onChange={handleStudentChange}
/>




<input
name="confirmPassword"
type="password"
placeholder="Confirm Password"
value={studentData.confirmPassword}
onChange={handleStudentChange}
/>



<input
name="rollNo"
placeholder="Roll No"
value={studentData.rollNo}
onChange={handleStudentChange}
/>




<input
name="className"
placeholder="Class"
value={studentData.className}
onChange={handleStudentChange}
/>




<input
name="year"
placeholder="Year"
value={studentData.year}
onChange={handleStudentChange}
/>



<input
name="section"
placeholder="Section"
value={studentData.section}
onChange={handleStudentChange}
/>



<input
name="department"
placeholder="Department"
value={studentData.department}
onChange={handleStudentChange}
/>




<button
className="add-btn"
onClick={addStudent}
>

Save Student

</button>



<button

className="delete-btn"

onClick={()=>setShowStudentModal(false)}

>

Close

</button>




</div>


</div>


}









{/* ================= FACULTY MODAL ================= */}



{

showFacultyModal &&

<div className="modal-backdrop">


<div className="modal">


<h2>
Add Faculty
</h2>



<input
name="name"
placeholder="Name"
value={facultyData.name}
onChange={handleFacultyChange}
/>




<input
name="email"
placeholder="Email"
value={facultyData.email}
onChange={handleFacultyChange}
/>



<input
name="password"
type="password"
placeholder="Password"
value={facultyData.password}
onChange={handleFacultyChange}
/>




<input
name="confirmPassword"
type="password"
placeholder="Confirm Password"
value={facultyData.confirmPassword}
onChange={handleFacultyChange}
/>



<input
name="staffId"
placeholder="Staff ID"
value={facultyData.staffId}
onChange={handleFacultyChange}
/>




<input
name="department"
placeholder="Department"
value={facultyData.department}
onChange={handleFacultyChange}
/>





<button
className="add-btn"
onClick={addFaculty}
>

Save Faculty

</button>



<button

className="delete-btn"

onClick={()=>setShowFacultyModal(false)}

>

Close

</button>



</div>


</div>


}




</div>

);
}