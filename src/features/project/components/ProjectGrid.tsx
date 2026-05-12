"use client";

import ProjectCard from "./ProjectCard";

import { useProjects } from "../hooks/useProjects";

const ProjectGrid = () => {
  const {
    projects,
    loading,
    error,
  } = useProjects();

  if (loading) {
    return (
      <div className="text-zinc-400">
        Loading projects...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500">
        {error}
      </div>
    );
  }

  return (
    <div
      className="
      grid
      grid-cols-1
      md:grid-cols-2
      xl:grid-cols-3
      gap-6
    "
    >
      {projects.map((project) => (
        <ProjectCard
          key={project.slug}
          project={project}
        />
      ))}
    </div>
  );
};

export default ProjectGrid;