import authReducer, { loginSuccess, logout } from "./authSlice";

describe("authSlice", () => {
  it("stores user on loginSuccess", () => {
    const state = authReducer(
      undefined,
      loginSuccess({
        id: 1,
        username: "manager",
        fullName: "System Manager",
        role: "manager"
      })
    );
    expect(state.currentUser?.username).toBe("manager");
  });

  it("clears user on logout", () => {
    const initial = {
      currentUser: {
        id: 1,
        username: "manager",
        fullName: "System Manager",
        role: "manager" as const
      }
    };
    const state = authReducer(initial, logout());
    expect(state.currentUser).toBeNull();
  });
});
