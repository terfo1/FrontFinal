import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { useAppSelector } from "../../../app/hooks";

export function ProjectDetailsPage() {
  const params = useParams();
  const projectId = Number(params.projectId);
  const project = useAppSelector((state) => state.projects.items.find((item) => item.id === projectId));

  const related = useAppSelector((state) => state.projects.items);
  const similarProjects = useMemo(() => {
    if (!project) {
      return [];
    }
    return related.filter((item) => item.ownerId === project.ownerId && item.id !== project.id).slice(0, 3);
  }, [project, related]);

  if (!project) {
    return (
      <main className="page-grid">
        <section className="card">
          <p>Project not found. Load projects first.</p>
          <Link to="/app/projects">Back to projects</Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page-grid">
      <section className="card">
        <h1>{project.title}</h1>
        <p>{project.description}</p>
        <div className="meta">
          <span className={`tag tag-status-${project.status}`}>Status: {project.status}</span>
          <span className={`tag tag-priority-${project.priority}`}>Priority: {project.priority}</span>
        </div>
      </section>
      <section className="card">
        <h2>Related Projects</h2>
        <ul className="related-list">
          {similarProjects.map((item) => (
            <li key={item.id}>
              <Link to={`/app/projects/${item.id}`}>{item.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
