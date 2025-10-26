export function getRealAcademicYear(profile?: any): number {
  // Priority: read from user settings
  const fromProfile = profile?.realAcademicYear as number | undefined;
  if (fromProfile) return fromProfile;

  // Try to read from localStorage
  try {
    const raw = localStorage.getItem("uq_planner_profile");
    const p = raw ? JSON.parse(raw) : null;
    if (p?.realAcademicYear) return p.realAcademicYear;
  } catch {}

  // Default: use current year
  return new Date().getFullYear();
}

export function parsePlannedYear(semName: string): number {
  return Number(semName.match(/\b(20\d{2})\b/)?.[1] ?? new Date().getFullYear());
}
