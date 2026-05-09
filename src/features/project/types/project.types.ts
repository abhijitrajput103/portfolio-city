export type ProjectStatus = "live" | "building" | "archived";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string;
  stack: string[];
  status: ProjectStatus;
  year: string;
  featured?: boolean;
  image?: string;
  links?: ProjectLink[];
};

export interface IProject {
  title: string;
  slug: string;
  description: string;

  techStack: string[];

  githubUrl?: string;
  liveUrl?: string;

  position: {
    x: number;
    y: number;
    z: number;
  };

  featured: boolean;

  createdAt?: Date;
  updatedAt?: Date;
}