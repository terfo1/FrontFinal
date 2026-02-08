interface ProjectFiltersProps {
  filter: "all" | "planned" | "active" | "completed";
  query: string;
  onFilterChange: (value: "all" | "planned" | "active" | "completed") => void;
  onQueryChange: (value: string) => void;
}

export function ProjectFilters({
  filter,
  query,
  onFilterChange,
  onQueryChange
}: ProjectFiltersProps) {
  return (
    <section className="card filters">
      <label>
        Search
        <input value={query} onChange={(event) => onQueryChange(event.target.value)} />
      </label>
      <label>
        Status
        <select value={filter} onChange={(event) => onFilterChange(event.target.value as ProjectFiltersProps["filter"])}>
          <option value="all">All</option>
          <option value="planned">Planned</option>
          <option value="active">Active</option>
          <option value="completed">Completed</option>
        </select>
      </label>
    </section>
  );
}
