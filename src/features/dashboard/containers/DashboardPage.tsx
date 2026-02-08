import { useMemo } from "react";
import { useAppSelector } from "../../../app/hooks";

export function DashboardPage() {
  const user = useAppSelector((state) => state.auth.currentUser);
  const projects = useAppSelector((state) => state.projects.items);

  const summary = useMemo(() => {
    const total = projects.length;
    const highPriority = projects.filter((project) => project.priority === "high").length;
    return { total, highPriority };
  }, [projects]);

  return (
    <main className="page-grid">
      <section className="card">
        <h1>Welcome {user?.fullName ?? "Guest"}</h1>
        <p>Role: {user?.role ?? "n/a"}</p>
      </section>
      <section className="card">
        <h2>Portfolio Snapshot</h2>
        <div className="stat-row">
          <span>Total projects</span>
          <strong>{summary.total}</strong>
        </div>
        <div className="stat-row">
          <span>High priority</span>
          <strong>{summary.highPriority}</strong>
        </div>
      </section>
    </main>
  );
}
