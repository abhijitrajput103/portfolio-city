import Project from "../models/project.model";

import { IProject } from "../types/project.types";

export const getAllProjects = async () => {
  return await Project.find().sort({
    createdAt: -1,
  });
};

export const getProjectBySlug = async (
  slug: string
) => {
  return await Project.findOne({ slug });
};

export const createProject = async (
  projectData: IProject
) => {
  return await Project.create(projectData);
};

export const getProjects = getAllProjects;