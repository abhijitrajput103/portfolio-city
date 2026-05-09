import { describeTimeOfDay } from "../utils/city.utils";

type EnvironmentProps = {
  timeOfDay: string;
};

export function Environment({ timeOfDay }: EnvironmentProps) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
      <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Environment</p>
      <p className="mt-2 font-medium">{describeTimeOfDay(timeOfDay)}</p>
    </div>
  );
}
