import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "../layout/AppShell";
import { ProtectedRoute } from "./ProtectedRoute";

const LoginPage = lazy(async () =>
  import("../features/auth/containers/LoginPage").then((module) => ({ default: module.LoginPage }))
);
const DashboardPage = lazy(async () =>
  import("../features/dashboard/containers/DashboardPage").then((module) => ({ default: module.DashboardPage }))
);
const ProjectsPage = lazy(async () =>
  import("../features/projects/containers/ProjectsPage").then((module) => ({ default: module.ProjectsPage }))
);
const ProjectDetailsPage = lazy(async () =>
  import("../features/projects/containers/ProjectDetailsPage").then((module) => ({
    default: module.ProjectDetailsPage
  }))
);
const SettingsPage = lazy(async () =>
  import("../features/settings/containers/SettingsPage").then((module) => ({ default: module.SettingsPage }))
);

export function AppRouter() {
  return (
    <Suspense fallback={<main className="login-page"><section className="card">Loading route...</section></main>}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/app" element={<AppShell />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<DashboardPage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="projects/:projectId" element={<ProjectDetailsPage />} />
            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Suspense>
  );
}
