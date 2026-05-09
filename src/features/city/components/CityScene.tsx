"use client";

import { CITY_BUILDINGS } from "../constants/city.constants";
import { useCityControls } from "../hooks/useCityControls";
import { Building } from "./Building";
import { CameraRig } from "./CameraRig";
import { Environment } from "./Environment";
import { Fog } from "./Fog";
import { Ground } from "./Ground";
import { Lighting } from "./Lighting";
import { MiniMap } from "./MiniMap";
import { Roads } from "./Roads";

export default function CityScene() {
  const { density, timeOfDay, setDensity, setTimeOfDay } = useCityControls();

  return (
    <section className="grid gap-6 xl:grid-cols-[minmax(0,1.6fr)_minmax(320px,0.8fr)]">
      <h1>City Scene</h1>
    </section>
  );
}
