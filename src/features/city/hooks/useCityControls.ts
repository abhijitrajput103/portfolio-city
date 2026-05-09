import { useCityStore } from "../store/city.store";

export function useCityControls() {
  const timeOfDay = useCityStore((state) => state.timeOfDay);
  const density = useCityStore((state) => state.density);
  const setTimeOfDay = useCityStore((state) => state.setTimeOfDay);
  const setDensity = useCityStore((state) => state.setDensity);

  return { timeOfDay, density, setTimeOfDay, setDensity };
}
