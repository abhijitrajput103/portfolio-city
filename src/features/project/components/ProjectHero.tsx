import Link from "next/link";

import { Button } from "@/components/ui/button";

type ProjectHeroProps = {
  title: string;
  description: string;
  eyebrow?: string;
};

export function ProjectHero({ title, description, eyebrow = "Featured work" }: ProjectHeroProps) {
  return (
    <section className="space-y-6 rounded-[2rem] border border-border bg-gradient-to-br from-background via-background to-muted/40 p-8 shadow-sm sm:p-10">
      <span className="text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground">
        {eyebrow}
      </span>
      <div className="max-w-3xl space-y-4">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{title}</h1>
        <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/city">Open the city scene</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Back to home</Link>
        </Button>
      </div>
    </section>
  );
}
