import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

import type { Project } from "../types/project.types";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="border-border/60 bg-card/95 shadow-sm transition-transform duration-200 hover:-translate-y-1">
      <CardHeader>
        <CardTitle>{project.title}</CardTitle>
        <CardDescription>{project.summary}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm leading-6 text-muted-foreground">{project.description}</p>
        <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          {project.stack.map((item) => (
            <span key={item} className="rounded-full border border-border bg-muted px-3 py-1">
              {item}
            </span>
          ))}
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between gap-3">
        <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
          {project.year} / {project.status}
        </span>
        <Button asChild size="sm" variant="outline">
          <Link href={`/project/${project.slug}`}>View details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
