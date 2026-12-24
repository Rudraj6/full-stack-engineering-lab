
export const Skills = () => {

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "Git & GitHub",
  "REST APIs",
];

return (
   <div className="skills-container">  
   <h1>Technical Skills</h1>
   {skills.map((s)=>(
    <span>{s},</span>
   ))}
   <hr />
   </div>
  )
}

