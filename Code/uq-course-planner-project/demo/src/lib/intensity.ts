export type Intensity = "Light" | "Standard" | "Intensive";

export function getIntensity(profile?: any): Intensity {
  // Priority: user settings/context; then localStorage; default to "Standard"
  const fromProfile = profile?.intensity as Intensity | undefined;
  if (fromProfile) return fromProfile;
  try {
    const raw = localStorage.getItem("uq_planner_profile");
    const p = raw ? JSON.parse(raw) : null;
    if (p?.intensity) return p.intensity as Intensity;
  } catch {}
  return "Standard";
}

export function applyIntensity(hoursPerWeek: number, intensity: Intensity): number {
  const factor = intensity === "Light" ? 0.7 : intensity === "Intensive" ? 1.3 : 1.0;
  const capped = Math.max(2, Math.min(60, Math.round(hoursPerWeek * factor)));
  return capped;
}
