import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppDispatch } from "../../../app/hooks";
import { loginSuccess } from "../authSlice";
import { LoginForm } from "../components/LoginForm";

export function LoginPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (username: string) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 300));
    dispatch(
      loginSuccess({
        id: username === "manager" ? 1 : 2,
        username,
        fullName: username === "manager" ? "System Manager" : "Team Member",
        role: username === "manager" ? "manager" : "member"
      })
    );
    navigate("/app/dashboard");
  };

  return (
    <main className="login-page">
      <LoginForm loading={loading} onSubmit={handleSubmit} />
    </main>
  );
}
