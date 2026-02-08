import { fetchProjectsApi } from "./projectsApi";
import { getJson } from "../../../core/api/client";

vi.mock("../../../core/api/client", () => ({
  getJson: vi.fn()
}));

describe("fetchProjectsApi", () => {
  it("maps remote posts into project domain objects", async () => {
    vi.mocked(getJson).mockResolvedValue([
      { userId: 9, id: 100, title: "Roadmap", body: "Long body" },
      { userId: 9, id: 101, title: "Launch", body: "Another body" }
    ]);

    const projects = await fetchProjectsApi();

    expect(getJson).toHaveBeenCalledWith("/posts?_limit=15");
    expect(projects).toEqual([
      {
        id: 100,
        title: "Roadmap",
        description: "Long body",
        ownerId: 9,
        status: "planned",
        priority: "high"
      },
      {
        id: 101,
        title: "Launch",
        description: "Another body",
        ownerId: 9,
        status: "active",
        priority: "medium"
      }
    ]);
  });
});
