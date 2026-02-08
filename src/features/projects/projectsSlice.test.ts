import reducer, { fetchProjects, setFilter, setQuery } from "./projectsSlice";

describe("projectsSlice", () => {
  it("updates filter", () => {
    const state = reducer(undefined, setFilter("active"));
    expect(state.filter).toBe("active");
  });

  it("updates query", () => {
    const state = reducer(undefined, setQuery("alpha"));
    expect(state.query).toBe("alpha");
  });

  it("handles fetch pending", () => {
    const state = reducer(undefined, fetchProjects.pending("", undefined));
    expect(state.status).toBe("loading");
  });

  it("handles fetch fulfilled", () => {
    const payload = [
      {
        id: 1,
        title: "Release plan",
        description: "Details",
        status: "planned" as const,
        priority: "high" as const,
        ownerId: 1
      }
    ];
    const state = reducer(undefined, fetchProjects.fulfilled(payload, "", undefined));
    expect(state.status).toBe("succeeded");
    expect(state.items).toEqual(payload);
  });

  it("handles fetch rejected", () => {
    const state = reducer(undefined, fetchProjects.rejected(new Error("Network down"), "", undefined));
    expect(state.status).toBe("failed");
    expect(state.error).toContain("Network down");
  });
});
