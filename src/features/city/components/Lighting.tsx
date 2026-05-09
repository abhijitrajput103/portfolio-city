type LightingProps = {
  timeOfDay: string;
};

export function Lighting({ timeOfDay }: LightingProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
      <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Lighting</p>
      <p className="mt-2">Adjusted for {timeOfDay}.</p>
    </div>
  );
}
