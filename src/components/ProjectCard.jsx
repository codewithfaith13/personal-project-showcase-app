function ProjectCard({ project, onDelete }) {
  return (
    <div className="project-card">
      <div className="card-header">
        <h3>{project.title}</h3>
      </div>
      <p className="card-description">{project.description}</p>
      <button onClick={() => onDelete(project.id)} className="btn-remove">
        Remove
      </button>
    </div>
  );
}

export default ProjectCard;