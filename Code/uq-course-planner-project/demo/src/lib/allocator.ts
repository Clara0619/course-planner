import { Course } from './mockData';

export type AllocationStrategy = 'balanced' | 'credit-weighted' | 'difficulty-weighted';

interface CourseWithAllocation extends Course {
  allocatedHours: number;
}

// Parse academic year
export const parsePlannedYear = (semName: string) => Number(semName.match(/\b(20\d{2})\b/)?.[1] ?? 2025);

// Check academic year conflict
export const isConflict = (offered: number, planned: number) => offered !== planned;

// Generate perturbation factor (±10%)
const getRandomPerturbation = () => 0.9 + Math.random() * 0.2;

// Allocate weekly study hours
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
      // Equal distribution + perturbation
      weights = courses.map(() => getRandomPerturbation());
      break;
  }

  // Calculate total weight
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);

  // Allocate hours ensuring total equals totalHoursPerWeek
  let allocatedCourses = courses.map((course, i) => ({
    ...course,
    allocatedHours: (weights[i] / totalWeight) * totalHoursPerWeek
  }));

  // Handle rounding errors to ensure total strictly equals totalHoursPerWeek
  const currentTotal = allocatedCourses.reduce((sum, c) => sum + c.allocatedHours, 0);
  const diff = totalHoursPerWeek - currentTotal;
  
  // Distribute difference evenly across all courses
  allocatedCourses = allocatedCourses.map((course, i) => ({
    ...course,
    allocatedHours: i === 0 
      ? course.allocatedHours + diff 
      : course.allocatedHours
  }));

  return allocatedCourses;
}

// Check if course is offered in specified semester
export function isOfferedInSemester(course: Course, semesterName: string): boolean {
  const year = parsePlannedYear(semesterName);
  const semMatch = semesterName.match(/S[12]|Summer/i);
  const sem = semMatch ? semMatch[0].toUpperCase() : 'S1';
  
  // Extract latest offering year from experiences array
  const latestOffering = course.experiences?.[0]?.semester?.split('-')[0];
  const offeredYear = latestOffering ? parseInt(latestOffering) : year;

  return (
    course.offeringSemesters.includes(sem) &&
    !isConflict(offeredYear, year)
  );
}
