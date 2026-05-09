type CameraRigProps = {
  density: number;
};

export function CameraRig({ density }: CameraRigProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
      <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Camera rig</p>
      <p className="mt-2">Scene density: {(density * 100).toFixed(0)}%</p>
    </div>
  );
}
