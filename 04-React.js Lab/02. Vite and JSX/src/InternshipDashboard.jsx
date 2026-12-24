

 const InternshipDashboard = () => {
    const companyName = "Metaminds Studio";
const role = "Full Stack Developer Intern";
const stipend = 8000;
const applicationStatus = "Under Review";
const totalApplications = 12;
const shortlisted = 4;
const isInterviewScheduled = false;
  return (
    <div className="InternshipDash">
        <h1>Internship Application Dashboard</h1>
        <p>Company:{companyName}</p>
        <p>Position: {role}</p>
        <p>Monthly stipend: {stipend}</p>
         <p>Application status: {applicationStatus}</p>
         <p>Total applications: {totalApplications}</p>
         <p>Shortlisted: {shortlisted}</p>
         <p>Remaining applications: {totalApplications - shortlisted }</p>
         <p>Interview : { isInterviewScheduled ? <>Interview Scheduled </>: <>Interview Not Scheduled</>}</p>
    </div>
  )
}


export default InternshipDashboard;