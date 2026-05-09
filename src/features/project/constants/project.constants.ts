import type { Project } from "../types/project.types";

export const PROJECTS: Project[] = [
  {
    slug: "portfolio-city",
    title: "Portfolio City",
    summary: "A three-dimensional portfolio experience with routes, scenes, and reusable feature modules.",
    description:
      "Portfolio City combines a structured Next.js app router, feature-focused modules, and a visual city scene so each section of the portfolio can evolve independently.",
    stack: ["Next.js", "React", "TypeScript", "Three.js"],
    status: "live",
    featured: true,
    year: "2026",
    links: [
      { label: "Live demo", href: "https://example.com/portfolio-city" },
      { label: "Source", href: "https://example.com/portfolio-city-code" },
    ],
  },
  {
    slug: "project-dashboard",
    title: "Project Dashboard",
    summary: "A structured operations dashboard for tracking active work and delivery status.",
    description:
      "This concept project keeps the reporting surface separate from the implementation details so it can grow as the feature set expands.",
    stack: ["Next.js", "Zustand", "Mongoose"],
    status: "building",
    year: "2026",
  },
  {
    slug: "city-interface",
    title: "City Interface",
    summary: "An exploratory interface for steering the visual city scene from a lightweight control panel.",
    description:
      "The city interface keeps scene controls, presets, and viewport state isolated from presentation so the scene remains easy to extend.",
    stack: ["React", "Zustand", "GSAP"],
    status: "archived",
    year: "2025",
  },
];
