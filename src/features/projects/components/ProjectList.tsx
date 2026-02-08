import { memo } from "react";
import { Link } from "react-router-dom";
import type { Project } from "../../../core/types";

interface ProjectListProps {
  projects: Project[];
}

export const ProjectList = memo(function ProjectList({ projects }: ProjectListProps) {
  return (
    <section className="card">
      <h2>Projects</h2>
      <ul className="project-list">
        {projects.map((project) => (
          <li key={project.id} className="project-item">
            <h3>{project.title}</h3>
            <p>{project.description.slice(0, 95)}...</p>
            <div className="meta">
              <span className={`tag tag-status-${project.status}`}>{project.status}</span>
              <span className={`tag tag-priority-${project.priority}`}>{project.priority}</span>
              <Link to={`/app/projects/${project.id}`}>Details</Link>
            </div>
          </li>
        ))}
      </ul>
      {!projects.length ? <p>No projects match current filters.</p> : null}
    </section>
  );
});
