import { useState, useEffect } from "react";

function useProjects() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/projects")
      .then((res) => res.json())
      .then((data) => setProjects(data));
  }, []);

  function addProject(newProject) {
    fetch("http://localhost:3001/projects", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newProject),
    })
      .then((res) => res.json())
      .then((created) => setProjects([...projects, created]));
  }

  function deleteProject(id) {
    fetch(`http://localhost:3001/projects/${id}`, { method: "DELETE" });
    setProjects(projects.filter((p) => p.id !== id));
  }

  return { projects, addProject, deleteProject };
}

export default useProjects;