import { useState } from "react";

interface LoginFormProps {
  loading: boolean;
  onSubmit: (username: string) => Promise<void>;
}

export function LoginForm({ loading, onSubmit }: LoginFormProps) {
  const [username, setUsername] = useState("");
  const [error, setError] = useState<string | null>(null);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!username.trim()) {
      setError("Username is required.");
      return;
    }
    setError(null);
    await onSubmit(username.trim().toLowerCase());
  };

  return (
    <form className="card form" onSubmit={submit}>
      <h1>ProjectSphere</h1>
      <p>Log in with any username. Use `manager` to unlock full controls.</p>
      <label htmlFor="username">Username</label>
      <input
        id="username"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        placeholder="manager"
      />
      {error ? <span className="error">{error}</span> : null}
      <button type="submit" disabled={loading}>
        {loading ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
