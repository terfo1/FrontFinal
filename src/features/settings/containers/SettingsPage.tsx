import { useProfileForm } from "../hooks/useProfileForm";

export function SettingsPage() {
  const { values, errors, asyncChecking, saved, updateValue, validateAndSave } = useProfileForm();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await validateAndSave();
  };

  return (
    <main className="page-grid">
      <form className="card form" onSubmit={handleSubmit}>
        <h1>User Settings</h1>
        <label>
          Username
          <input value={values.username} onChange={(event) => updateValue("username", event.target.value)} />
        </label>
        {errors.username ? <span className="error">{errors.username}</span> : null}

        <label>
          Full Name
          <input value={values.fullName} onChange={(event) => updateValue("fullName", event.target.value)} />
        </label>
        {errors.fullName ? <span className="error">{errors.fullName}</span> : null}

        <label>
          Email
          <input
            value={values.email}
            onChange={(event) => updateValue("email", event.target.value)}
            placeholder="name@company.com"
          />
        </label>
        {errors.email ? <span className="error">{errors.email}</span> : null}

        <label>
          Bio
          <textarea value={values.bio} onChange={(event) => updateValue("bio", event.target.value)} rows={4} />
        </label>

        <button type="submit" disabled={asyncChecking}>
          {asyncChecking ? "Validating..." : "Save Profile"}
        </button>
        {saved ? <p>Profile saved successfully.</p> : null}
      </form>
    </main>
  );
}
