import { act, renderHook } from "@testing-library/react";
import { useProfileForm, validateUsername } from "./useProfileForm";

describe("validateUsername", () => {
  it("rejects reserved names", async () => {
    await expect(validateUsername("admin")).resolves.toContain("reserved");
  });
});

describe("useProfileForm", () => {
  it("saves valid form", async () => {
    const { result } = renderHook(() => useProfileForm());

    act(() => {
      result.current.updateValue("username", "alphauser");
      result.current.updateValue("fullName", "Alex Doe");
      result.current.updateValue("email", "alex@example.com");
    });

    await act(async () => {
      await result.current.validateAndSave();
    });

    expect(result.current.saved).toBe(true);
  });
});
