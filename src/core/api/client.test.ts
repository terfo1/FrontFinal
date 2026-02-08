import { getJson } from "./client";

describe("getJson", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns parsed payload for successful request", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ ok: 1 })
    });
    vi.stubGlobal("fetch", fetchMock);

    await expect(getJson<{ ok: number }>("/ping")).resolves.toEqual({ ok: 1 });
    expect(fetchMock).toHaveBeenCalledWith("https://jsonplaceholder.typicode.com/ping");
  });

  it("throws API error on failed status", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500
      })
    );

    await expect(getJson("/ping")).rejects.toThrow("API error 500");
  });
});
