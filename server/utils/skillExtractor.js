const skillList = [
  "Java",
  "Python",
  "React",
  "Node.js",
  "MongoDB",
  "Express",
  "JavaScript",
  "SQL",
  "HTML",
  "CSS",
];

function extractSkills(text) {

  let foundSkills = [];

  skillList.forEach((skill)=>{
    if(text.toLowerCase().includes(skill.toLowerCase())){
      foundSkills.push(skill);
    }
  });

  return foundSkills;
}

module.exports = extractSkills;