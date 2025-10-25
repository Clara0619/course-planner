import { Course } from './mockData';

export type AllocationStrategy = 'balanced' | 'credit-weighted' | 'difficulty-weighted';

interface CourseWithAllocation extends Course {
  allocatedHours: number;
}

// 解析学年
export const parsePlannedYear = (semName: string) => Number(semName.match(/\b(20\d{2})\b/)?.[1] ?? 2025);

// 检查学年冲突
export const isConflict = (offered: number, planned: number) => offered !== planned;

// 生成微扰因子 (±10%)
const getRandomPerturbation = () => 0.9 + Math.random() * 0.2;

// 分配每周学习时长
export function allocateHours(
  courses: Course[],
  totalHoursPerWeek: number,
  strategy: AllocationStrategy = 'balanced'
): CourseWithAllocation[] {
  if (courses.length === 0) return [];

  let weights: number[] = [];
  switch (strategy) {
    case 'credit-weighted':
      weights = courses.map(course => course.credits);
      break;
    case 'difficulty-weighted':
      weights = courses.map(course => course.peerData?.weeklyHours ?? 1);
      break;
    case 'balanced':
    default:
      // 均分 + 微扰
      weights = courses.map(() => getRandomPerturbation());
      break;
  }

  // 计算权重总和
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);

  // 分配时长并确保总和等于 totalHoursPerWeek
  let allocatedCourses = courses.map((course, i) => ({
    ...course,
    allocatedHours: (weights[i] / totalWeight) * totalHoursPerWeek
  }));

  // 处理舍入误差，确保总和严格等于 totalHoursPerWeek
  const currentTotal = allocatedCourses.reduce((sum, c) => sum + c.allocatedHours, 0);
  const diff = totalHoursPerWeek - currentTotal;
  
  // 将差值平均分配到所有课程
  allocatedCourses = allocatedCourses.map((course, i) => ({
    ...course,
    allocatedHours: i === 0 
      ? course.allocatedHours + diff 
      : course.allocatedHours
  }));

  return allocatedCourses;
}

// 检查课程是否在指定学期开设
export function isOfferedInSemester(course: Course, semesterName: string): boolean {
  const year = parsePlannedYear(semesterName);
  const semMatch = semesterName.match(/S[12]|Summer/i);
  const sem = semMatch ? semMatch[0].toUpperCase() : 'S1';
  
  // 从 experiences 数组中提取最近的开课年份
  const latestOffering = course.experiences?.[0]?.semester?.split('-')[0];
  const offeredYear = latestOffering ? parseInt(latestOffering) : year;

  return (
    course.offeringSemesters.includes(sem) &&
    !isConflict(offeredYear, year)
  );
}
