import { IProject } from "../types/project.types";

interface GetProjectsResponse {
  success: boolean;
  count: number;
  data: IProject[];
}

export async function fetchProjects(): Promise<GetProjectsResponse> {
  const response = await fetch("http://localhost:3000/api/projects", {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Failed to fetch projects");
  }

  return response.json();
}