import { z } from "zod";

export const createProjectSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters"),

  slug: z
    .string()
    .min(3, "Slug must be at least 3 characters"),

  description: z
    .string()
    .min(10, "Description must be at least 10 characters"),

  techStack: z.array(z.string()).optional(),

  githubUrl: z.string().url().optional(),

  liveUrl: z.string().url().optional(),

  position: z.object({
    x: z.number(),
    y: z.number(),
    z: z.number(),
  }),

  featured: z.boolean().optional(),
});