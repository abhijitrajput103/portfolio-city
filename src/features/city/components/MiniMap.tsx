type MiniMapProps = {
  density: number;
};

export function MiniMap({ density }: MiniMapProps) {
  return (
    <div className="rounded-3xl border border-border bg-card p-5 text-sm shadow-sm">
      <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Mini map</p>
      <div className="mt-4 flex h-32 items-end gap-2">
        <div className="h-1/2 flex-1 rounded-t-2xl bg-muted" />
        <div className="h-2/3 flex-1 rounded-t-2xl bg-muted/80" />
        <div className="h-3/4 flex-1 rounded-t-2xl bg-muted/70" />
      </div>
    </div>
  );
}
