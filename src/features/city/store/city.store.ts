import { create } from "zustand";

import { clamp } from "../utils/city.utils";

export type CityPreset = "dawn" | "day" | "night";

type CityStore = {
  timeOfDay: CityPreset;
  density: number;
  setTimeOfDay: (timeOfDay: CityPreset) => void;
  setDensity: (density: number) => void;
};

export const useCityStore = create<CityStore>((set) => ({
  timeOfDay: "day",
  density: 0.7,
  setTimeOfDay: (timeOfDay) => set({ timeOfDay }),
  setDensity: (density) => set({ density: clamp(density, 0, 1) }),
}));
