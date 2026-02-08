import { useCallback, useEffect, useMemo } from "react";
import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { fetchProjects, setFilter, setQuery } from "../projectsSlice";
import { ProjectFilters } from "../components/ProjectFilters";
import { ProjectList } from "../components/ProjectList";
import { ProjectStats } from "../components/ProjectStats";

export function ProjectsPage() {
  const dispatch = useAppDispatch();
  const { items, status, error, filter, query } = useAppSelector((state) => state.projects);

  useEffect(() => {
    if (status === "idle") {
      void dispatch(fetchProjects());
    }
  }, [dispatch, status]);

  const filtered = useMemo(() => {
    return items.filter((project) => {
      const byStatus = filter === "all" ? true : project.status === filter;
      const byQuery = project.title.toLowerCase().includes(query.toLowerCase());
      return byStatus && byQuery;
    });
  }, [items, filter, query]);

  const handleFilterChange = useCallback(
    (value: "all" | "planned" | "active" | "completed") => dispatch(setFilter(value)),
    [dispatch]
  );
  const handleQueryChange = useCallback((value: string) => dispatch(setQuery(value)), [dispatch]);

  return (
    <main className="page-grid">
      <header className="card">
        <h1>Projects Workspace</h1>
        <p>Fetched from JSONPlaceholder and normalized into project domain objects.</p>
      </header>
      <ProjectFilters
        filter={filter}
        query={query}
        onFilterChange={handleFilterChange}
        onQueryChange={handleQueryChange}
      />
      {status === "loading" ? <section className="card">Loading projects...</section> : null}
      {error ? <section className="card error">{error}</section> : null}
      <ProjectList projects={filtered} />
      <ProjectStats projects={items} />
    </main>
  );
}
