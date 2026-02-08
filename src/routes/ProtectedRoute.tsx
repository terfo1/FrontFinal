import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../app/hooks";

export function ProtectedRoute() {
  const user = useAppSelector((state) => state.auth.currentUser);
  return user ? <Outlet /> : <Navigate to="/login" replace />;
}
