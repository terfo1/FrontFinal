import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { ProjectList } from "./ProjectList";
import type { Project } from "../../../core/types";

const sampleProjects: Project[] = [
  {
    id: 1,
    title: "Alpha",
    description: "Project alpha description with enough text to slice in preview.",
    status: "active",
    priority: "high",
    ownerId: 2
  }
];

describe("ProjectList", () => {
  it("renders project cards and details link", () => {
    render(
      <MemoryRouter>
        <ProjectList projects={sampleProjects} />
      </MemoryRouter>
    );

    expect(screen.getByText("Alpha")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Details" })).toHaveAttribute("href", "/app/projects/1");
  });

  it("renders empty-state message", () => {
    render(
      <MemoryRouter>
        <ProjectList projects={[]} />
      </MemoryRouter>
    );

    expect(screen.getByText("No projects match current filters.")).toBeInTheDocument();
  });
});
