import { useMemo } from "react";
import type { Project } from "../../../core/types";

interface ProjectStatsProps {
  projects: Project[];
}

export function ProjectStats({ projects }: ProjectStatsProps) {
  const { active, completed } = useMemo(() => {
    return {
      active: projects.filter((project) => project.status === "active").length,
      completed: projects.filter((project) => project.status === "completed").length
    };
  }, [projects]);

  return (
    <section className="card stats">
      <h2>Stats</h2>
      <div className="stat-row">
        <span>Active</span>
        <strong>{active}</strong>
      </div>
      <div className="stat-row">
        <span>Completed</span>
        <strong>{completed}</strong>
      </div>
    </section>
  );
}
