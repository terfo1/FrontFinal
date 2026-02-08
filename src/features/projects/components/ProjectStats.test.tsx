import { render, screen } from "@testing-library/react";
import { ProjectStats } from "./ProjectStats";
import type { Project } from "../../../core/types";

describe("ProjectStats", () => {
  it("calculates active and completed counters", () => {
    const projects: Project[] = [
      {
        id: 1,
        title: "A",
        description: "a",
        status: "active",
        priority: "medium",
        ownerId: 1
      },
      {
        id: 2,
        title: "B",
        description: "b",
        status: "completed",
        priority: "high",
        ownerId: 2
      },
      {
        id: 3,
        title: "C",
        description: "c",
        status: "active",
        priority: "low",
        ownerId: 3
      }
    ];

    render(<ProjectStats projects={projects} />);

    expect(screen.getByText("Active")).toBeInTheDocument();
    expect(screen.getByText("Completed")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
    expect(screen.getByText("1")).toBeInTheDocument();
  });
});
