import Link from "next/link";

import { Button } from "@/components/ui/button";

import { AppShell } from "../shared/components/layout/AppShell";
import { getFeaturedProjects } from "../features/project/services/project.service";
import { ProjectGrid } from "../features/project/components/ProjectGrid";
import { ProjectHero } from "../features/project/components/ProjectHero";

export default async function HomePage() {
  const featuredProjects = await getFeaturedProjects();

  return (
    <AppShell>
      <div className="space-y-10">
        <section className="rounded-[2rem] border border-border bg-gradient-to-br from-background via-background to-muted/50 p-8 shadow-sm sm:p-12">
          <div className="max-w-3xl space-y-6">
            <span className="text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground">
              Portfolio City
            </span>
          </div>
        </section>
      </div >
    </AppShell >
  );
}
