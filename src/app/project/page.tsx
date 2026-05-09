import { AppShell } from "../../shared/components/layout/AppShell";
import { getProjects } from "../../features/project/services/project.service";
import { ProjectGrid } from "../../features/project/components/ProjectGrid";
import { ProjectHero } from "../../features/project/components/ProjectHero";

export default async function ProjectPage() {
  const projects = await getProjects();

  return (
    <AppShell>
      <div className="space-y-10">
        <ProjectHero
          eyebrow="Projects"
          title="All project routes and cards now live under a feature boundary."
          description="This page renders the project collection from the same service used by the API route and the detail pages."
        />

        <ProjectGrid projects={projects} />
      </div>
    </AppShell>
  );
}
