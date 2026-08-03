import { useState } from "react";

function ProjectForm({ onAddProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (title && description) {
      onAddProject({ title, description });
      setTitle("");
      setDescription("");
    }
  }

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="form">
        <h2>Add New Project</h2>
        <div className="form-group">
          <input
            type="text"
            placeholder="Project Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input"
          />
        </div>
        <div className="form-group">
          <textarea
            placeholder="Project Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="textarea"
            rows="3"
          ></textarea>
        </div>
        <button type="submit" className="btn-add">
          Add Project
        </button>
      </form>
    </div>
  );
}

export default ProjectForm;