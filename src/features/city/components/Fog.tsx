type FogProps = {
  intensity: number;
};

export function Fog({ intensity }: FogProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
      <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Fog</p>
      <p className="mt-2">Intensity {intensity.toFixed(2)}</p>
    </div>
  );
}
