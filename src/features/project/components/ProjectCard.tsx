import { IProject } from "../types/project.types";

interface ProjectCardProps {
  project: IProject;
}

const ProjectCard = ({
  project,
}: ProjectCardProps) => {
  return (
    <div
      className="
      border border-zinc-800
      bg-zinc-900/50
      rounded-2xl
      p-6
      backdrop-blur-md
      transition-all
      hover:border-yellow-500
      hover:-translate-y-1
    "
    >
      <h2 className="text-2xl font-bold mb-3">
        {project.title}
      </h2>

      <p className="text-zinc-400 mb-4">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="
              px-3 py-1
              bg-yellow-500/10
              text-yellow-400
              rounded-full
              text-sm
            "
          >
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;