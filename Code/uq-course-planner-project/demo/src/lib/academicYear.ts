export function getRealAcademicYear(profile?: any): number {
  // 优先读取用户设置
  const fromProfile = profile?.realAcademicYear as number | undefined;
  if (fromProfile) return fromProfile;

  // 尝试从 localStorage 读取
  try {
    const raw = localStorage.getItem("uq_planner_profile");
    const p = raw ? JSON.parse(raw) : null;
    if (p?.realAcademicYear) return p.realAcademicYear;
  } catch {}

  // 默认使用当前年份
  return new Date().getFullYear();
}

export function parsePlannedYear(semName: string): number {
  return Number(semName.match(/\b(20\d{2})\b/)?.[1] ?? new Date().getFullYear());
}
