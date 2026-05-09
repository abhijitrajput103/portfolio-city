import { AppShell } from "../../shared/components/layout/AppShell";
import CityScene from "../../features/city/components/CityScene";

export default function CityPage() {
  return (
    <AppShell>
      <div className="space-y-8">
        <section className="space-y-4">
          <span className="text-xs font-medium uppercase tracking-[0.35em] text-muted-foreground">
            City
          </span>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Interactive city scene</h1>
        </section>

        <CityScene />
      </div>
    </AppShell>
  );
}
