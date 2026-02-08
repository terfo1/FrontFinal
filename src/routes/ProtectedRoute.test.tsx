import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { render, screen } from "@testing-library/react";
import authReducer from "../features/auth/authSlice";
import projectsReducer from "../features/projects/projectsSlice";
import { ProtectedRoute } from "./ProtectedRoute";

function renderWithState(isLoggedIn: boolean) {
  const store = configureStore({
    reducer: { auth: authReducer, projects: projectsReducer },
    preloadedState: {
      auth: {
        currentUser: isLoggedIn
          ? { id: 1, username: "manager", fullName: "System Manager", role: "manager" as const }
          : null
      },
      projects: {
        items: [],
        status: "idle" as const,
        error: null,
        filter: "all" as const,
        query: ""
      }
    }
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={["/app/dashboard"]}>
        <Routes>
          <Route path="/login" element={<p>Login Page</p>} />
          <Route element={<ProtectedRoute />}>
            <Route path="/app/dashboard" element={<p>Dashboard</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </Provider>
  );
}

describe("ProtectedRoute", () => {
  it("redirects guests to login", () => {
    renderWithState(false);
    expect(screen.getByText("Login Page")).toBeInTheDocument();
  });

  it("renders private route for authenticated users", () => {
    renderWithState(true);
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
  });
});
