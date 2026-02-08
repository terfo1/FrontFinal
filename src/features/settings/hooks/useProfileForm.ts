import { useMemo, useState } from "react";
import type { ProfileFormValue } from "../../../core/types";

const reservedUsernames = ["admin", "root", "support", "manager"];

async function validateUsername(value: string): Promise<string | null> {
  await new Promise((resolve) => setTimeout(resolve, 350));
  if (value.length < 4) {
    return "Username must have at least 4 characters.";
  }
  if (reservedUsernames.includes(value.toLowerCase())) {
    return "Username is reserved. Try another one.";
  }
  return null;
}

export function useProfileForm() {
  const [values, setValues] = useState<ProfileFormValue>({
    username: "",
    fullName: "",
    email: "",
    bio: ""
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ProfileFormValue, string>>>({});
  const [asyncChecking, setAsyncChecking] = useState(false);
  const [saved, setSaved] = useState(false);

  const isValid = useMemo(() => {
    return !!values.fullName && !!values.email.includes("@") && !errors.username;
  }, [values, errors.username]);

  const updateValue = (name: keyof ProfileFormValue, value: string) => {
    setSaved(false);
    setValues((current) => ({ ...current, [name]: value }));
  };

  const validateAndSave = async () => {
    const nextErrors: Partial<Record<keyof ProfileFormValue, string>> = {};
    if (!values.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }
    if (!values.email.includes("@")) {
      nextErrors.email = "Valid email is required.";
    }

    setAsyncChecking(true);
    const usernameError = await validateUsername(values.username.trim());
    setAsyncChecking(false);
    if (usernameError) {
      nextErrors.username = usernameError;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSaved(true);
      return true;
    }
    return false;
  };

  return {
    values,
    errors,
    isValid,
    asyncChecking,
    saved,
    updateValue,
    validateAndSave
  };
}

export { validateUsername };
