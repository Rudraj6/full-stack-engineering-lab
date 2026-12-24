
export const ProjectCard = ({projects, index}) => {

      console.log("Received index:", index);

  return (
<>

<h2>{index+1} {projects.name}</h2>
<p>Status: {projects.status}</p>
<p>Technology: {projects.technology}</p>

</>

)
}
