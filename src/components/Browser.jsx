import { useState } from "react";
import projects from "../data/projects";
import ProjectList from "./ProjectList";

function Browser() {
  const [searchQuery, setSearchQuery] = useState("");
  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();

  const filteredProjects = projects.filter(
    (project) =>
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.category.toLowerCase().includes(normalizedQuery) ||
      project.technologies
        .join(" ")
        .toLocaleLowerCase()
        .includes(normalizedQuery) ||
      project.description.toLowerCase().includes(normalizedQuery),
  );

  return (
    <div className="browser-window">
      <h1>Naivy</h1>
      <input
        type="search"
        placeholder="Search my portfolio..."
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
      />
      {filteredProjects.length === 0 ? (
        <p>No results found. Try another search</p>
      ) : (
        <ProjectList projects={filteredProjects} />
      )}
    </div>
  );
}

export default Browser;
