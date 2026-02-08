import { getJson } from "../../../core/api/client";
import type { Project } from "../../../core/types";

interface RemoteProject {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export async function fetchProjectsApi(): Promise<Project[]> {
  const posts = await getJson<RemoteProject[]>("/posts?_limit=15");
  return posts.map((post, index) => ({
    id: post.id,
    title: post.title,
    description: post.body,
    ownerId: post.userId,
    status: index % 3 === 0 ? "planned" : index % 3 === 1 ? "active" : "completed",
    priority: index % 2 === 0 ? "high" : "medium"
  }));
}
