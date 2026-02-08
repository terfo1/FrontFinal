import { fireEvent, render, screen } from "@testing-library/react";
import { ProjectFilters } from "./ProjectFilters";

describe("ProjectFilters", () => {
  it("emits query changes", () => {
    const onQueryChange = vi.fn();
    render(
      <ProjectFilters filter="all" query="" onFilterChange={vi.fn()} onQueryChange={onQueryChange} />
    );
    fireEvent.change(screen.getByLabelText("Search"), { target: { value: "roadmap" } });
    expect(onQueryChange).toHaveBeenCalledWith("roadmap");
  });
});
