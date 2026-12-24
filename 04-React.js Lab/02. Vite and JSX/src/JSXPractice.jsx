
export const JSXPractice = () => {
    const developer = "Rudra";
const experience = 1;
const completedProjects = 5;
const isAvailable = true;
  return (
    <div className="dashboard-card">
        
        <h1>Developer Dashboard</h1>
        <p>Developer name: {developer}</p>
        <p>Experience: {experience}</p>
        <p>Completed projects: {completedProjects}</p>
        <p>{isAvailable?  <>Available for opportunities</> : <>Currently unavailable </> }</p>
        <p>Total Projects: { completedProjects + 2}</p>
    </div>
  )
}
