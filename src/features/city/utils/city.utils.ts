export function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function describeTimeOfDay(timeOfDay: string) {
  switch (timeOfDay) {
    case "dawn":
      return "Soft morning light";
    case "night":
      return "Neon reflections";
    default:
      return "Clear daytime skyline";
  }
}
