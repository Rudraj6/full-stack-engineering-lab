

 const Projects = () => {
     const projectDetails=[
        {
            title: "TaskFlow – Smart Task Management System",
            description: "A web-based task management application that allows users to create, organize, and track their daily tasks efficiently. Features include task prioritization, status tracking, and a clean, user-friendly dashboard."
        },
    {
    title: "ShopEase – E-Commerce Platform",
    description:
      "A full-stack e-commerce platform that allows users to browse products, manage shopping carts, and place orders seamlessly. Includes user authentication, product management, and secure payment integration.",
  },
  {
    title: "DevConnect – Developer Community Platform",
    description:
      "A web-based platform where developers can connect, share projects, and collaborate with other programmers. Features include user profiles, project showcases, interactive discussions, and real-time communication.",
  },
     ];
  return (
    <>

    <div key="id">
<h1>My Projects</h1>
<p>Total Projects:- {projectDetails.length}</p>

   {projectDetails.map((p)=>(
    <div>
      {p.title} <br /><p>{p.description}</p>
    </div>
    

   ))}
 <hr />
    </div>
  

  
    </>
  )
}


export default Projects;