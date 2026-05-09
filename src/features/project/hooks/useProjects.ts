"use client";

import { useEffect, useState } from "react";

import type { Project } from "../types/project.types";

type UseProjectsResult = {
  projects: Project[];
  isLoading: boolean;
  error: string | null;
};

export function useProjects(): UseProjectsResult {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadProjects() {
      try {
        const response = await fetch("/api/projects");
        if (!response.ok) {
          throw new Error(`Failed to load projects (${response.status})`);
        }

        const payload: { projects?: Project[] } = await response.json();
        if (isMounted) {
          setProjects(payload.projects ?? []);
        }
      } catch (error) {
        if (isMounted) {
          setError(error instanceof Error ? error.message : "Unable to load projects");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    loadProjects();

    return () => {
      isMounted = false;
    };
  }, []);

  return { projects, isLoading, error };
}
