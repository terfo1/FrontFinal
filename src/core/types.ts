export interface User {
  id: number;
  username: string;
  fullName: string;
  role: "manager" | "member";
}

export interface Project {
  id: number;
  title: string;
  description: string;
  status: "planned" | "active" | "completed";
  priority: "low" | "medium" | "high";
  ownerId: number;
}

export interface ProfileFormValue {
  username: string;
  fullName: string;
  email: string;
  bio: string;
}
