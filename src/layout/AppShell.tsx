import { Suspense } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAppDispatch } from "../app/hooks";
import { logout } from "../features/auth/authSlice";

export function AppShell() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const signOut = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <h2>ProjectSphere</h2>
          <p>Delivery Command Center</p>
        </div>
        <nav>
          <NavLink to="/app/dashboard">Dashboard</NavLink>
          <NavLink to="/app/projects">Projects</NavLink>
          <NavLink to="/app/settings">Settings</NavLink>
        </nav>
        <button className="secondary" onClick={signOut}>
          Logout
        </button>
      </aside>
      <section className="content">
        <Suspense fallback={<div className="card">Loading module...</div>}>
          <Outlet />
        </Suspense>
      </section>
    </div>
  );
}
