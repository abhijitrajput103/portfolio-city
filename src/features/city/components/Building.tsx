type BuildingProps = {
  label: string;
  height: number;
  accent: string;
};

export function Building({ label, height, accent }: BuildingProps) {
  return (
    <div className="flex flex-1 flex-col items-center gap-3 rounded-3xl border border-white/10 bg-white/5 p-4 text-xs text-slate-100">
      <div className="w-full rounded-2xl border border-white/10" style={{ height, backgroundColor: accent }} />
      <span className="text-center uppercase tracking-[0.2em] text-slate-300">{label}</span>
    </div>
  );
}
