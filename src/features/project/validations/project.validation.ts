import { PROJECTS } from "../constants/project.constants";
import type { Project } from "../types/project.types";

export function isProject(value: unknown): value is Project {
  return (
    typeof value === "object" &&
    value !== null &&
    "slug" in value &&
    "title" in value &&
    "summary" in value
  );
}

export function isProjectSlug(slug: string): boolean {
  return PROJECTS.some((project) => project.slug === slug);
}
