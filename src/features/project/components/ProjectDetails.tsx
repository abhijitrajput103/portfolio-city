import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

import type { IProject } from "../types/project.types";

type ProjectDetailsProps = {
  project: IProject;
};

export function ProjectDetails({ project }: ProjectDetailsProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(320px,0.8fr)]">
      <Card>
        <CardHeader>
          <CardTitle>{project.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-base leading-7 text-muted-foreground">{project.description}</p>
          <div className="space-y-3">
            <h2 className="text-sm font-medium uppercase tracking-[0.28em] text-muted-foreground">Stack</h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-border bg-muted px-3 py-1 text-sm"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Project meta</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground">
          <p>
            <span className="text-foreground">Slug:</span> {project.slug}
          </p>
          {project.createdAt ? (
            <p>
              <span className="text-foreground">Created:</span> {new Date(project.createdAt).toLocaleDateString()}
            </p>
          ) : null}
          <div className="flex flex-wrap gap-3 pt-2">
            <Button asChild variant="outline" size="sm">
              <Link href="/project">All projects</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/city">City scene</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
