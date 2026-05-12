"use client";

import { useEffect, useState } from "react";

import { fetchProjects } from "../api/projectApi";

import { IProject } from "../types/project.types";

export const useProjects = () => {
  const [projects, setProjects] = useState<
    IProject[]
  >([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] = useState<
    string | null
  >(null);

  useEffect(() => {
    const getProjects = async () => {
      try {
        setLoading(true);

        const response =
          await fetchProjects();

        setProjects(response.data);
      } catch (error) {
        setError(
          "Failed to fetch projects"
        );
      } finally {
        setLoading(false);
      }
    };

    getProjects();
  }, []);

  return {
    projects,
    loading,
    error,
  };
};