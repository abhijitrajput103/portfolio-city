import { PROJECTS } from "../constants/project.constants";
import ProjectModel from "../models/project.model";
import type { Project } from "../types/project.types";

export async function getProjects(): Promise<Project[]> {
  return PROJECTS;
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return PROJECTS.filter((project) => project.featured);
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return PROJECTS.find((project) => project.slug === slug);
}

export async function getAllProjects() {
  return await ProjectModel.find().sort({
    createdAt: -1,
  });
}