 const ProjectCard = (props) => {
    const { name, technology, status, year } = props;

    return(

<>


    <tr className="project-card" >
            <td>{name}</td>
            <td>{technology}</td>
            <td>{status}</td>
            <td>{year}</td>
    </tr>
          
 


      </>
    )


}

export default ProjectCard;