import { useState } from "react";
import ProjectForm from "./components/ProjectForm";
import SearchBar from "./components/SearchBar";
import ProjectCard from "./components/ProjectCard";
import useProjects from "./hooks/useProjects";
import "./App.css";

function App() {
  const { projects, addProject, deleteProject } = useProjects();
  const [search, setSearch] = useState("");

  const filtered = projects.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="header">
        <h1>Project Showcase</h1>
        <p>Displaying our latest creative work</p>
      </header>

      <ProjectForm onAddProject={addProject} />

      <SearchBar searchTerm={search} onSearchChange={setSearch} />

      <div className="projects-grid">
        {filtered.length > 0 ? (
          filtered.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onDelete={deleteProject}
            />
          ))
        ) : (
          <p className="no-projects">No projects found</p>
        )}
      </div>
    </div>
  );
}

export default App;