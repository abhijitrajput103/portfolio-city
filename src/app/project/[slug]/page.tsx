import { notFound } from "next/navigation";

import { AppShell } from "../../../shared/components/layout/AppShell";
import { ProjectDetails } from "../../../features/project/components/ProjectDetails";
import { getProjectBySlug, getProjects } from "../../../features/project/services/project.service";

type ProjectDetailPageProps = {
  params: Promise<{ slug: string }> | { slug: string };
};

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await Promise.resolve(params);
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <AppShell>
      <div className="space-y-8">
        <section className="space-y-3">
          <span className="text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground">
            Project details
          </span>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{project.title}</h1>
        </section>

        <ProjectDetails project={project} />
      </div>
    </AppShell>
  );
}
