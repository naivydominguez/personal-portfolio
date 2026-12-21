

function ProjectList({projects}) {
  return (
    <div className="project-list">
      {projects.map((project) => (
        <article className="project-card" key={project.id}>
          <h2>{project.title}</h2>
          <span>{project.category}</span>
          <p>{project.description}</p>
          <p>{project.technologies.join(", ")}</p>
          {project.status && <p> {project.status}</p>}
          { project.github && (<a href={project.github} target="_blank" rel="noopener noreferrer">
            View on GitHub
          </a>)}
        </article>
      ))}
    </div>
  );
}

export default ProjectList;
