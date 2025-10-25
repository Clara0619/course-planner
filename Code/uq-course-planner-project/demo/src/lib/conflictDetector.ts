import { Course, mockCourses } from './mockData';
import { parsePlannedYear } from './academicYear';

export interface ConflictInfo {
  type: 'prerequisite' | 'semester' | 'workload' | 'year' | 'duplicate';
  course: string;
  message: string;
  semester?: string;
  severity: 'low' | 'medium' | 'high';
}

export interface ConflictCheckResult {
  hasConflicts: boolean;
  conflicts: ConflictInfo[];
  warnings: ConflictInfo[];
}

/**
 * Check conflicts when adding courses
 */
export function checkCourseConflicts(
  course: Course,
  targetSemester: string,
  currentPath: { semesters: Array<{ name: string; courses: Array<{ code: string; name: string }> }> },
  completedCourses: string[],
  userWeeklyCapacity: number = 40
): ConflictCheckResult {
  const conflicts: ConflictInfo[] = [];
  const warnings: ConflictInfo[] = [];

  // 1. Check prerequisite requirements
  if (course.prerequisites.length > 0) {
    const missingPrereqs = course.prerequisites.filter(prereq => !completedCourses.includes(prereq));
    if (missingPrereqs.length > 0) {
      conflicts.push({
        type: 'prerequisite',
        course: `${course.code} - ${course.name}`,
        message: `Missing prerequisites: ${missingPrereqs.join(', ')}`,
        semester: targetSemester,
        severity: 'high'
      });
    }
  }

  // 2. Check semester offering
  if (!course.offeringSemesters.includes(targetSemester.split(' ')[1])) {
    conflicts.push({
      type: 'semester',
      course: `${course.code} - ${course.name}`,
      message: `This course is not offered in ${targetSemester}, offered semesters: ${course.offeringSemesters.join(', ')}`,
      semester: targetSemester,
      severity: 'high'
    });
  }

  // 3. Check duplicate courses
  const allCourses = currentPath.semesters.flatMap(sem => sem.courses);
  const duplicateCourse = allCourses.find(c => c.code === course.code);
  if (duplicateCourse) {
    conflicts.push({
      type: 'duplicate',
      course: `${course.code} - ${course.name}`,
      message: 'This course already exists in the plan',
      semester: targetSemester,
      severity: 'high'
    });
  }

  // 4. Check academic year conflict
  const plannedYear = parsePlannedYear(targetSemester);
  const latestOffering = course.experiences?.[0]?.semester?.split('-')[0];
  if (latestOffering && parseInt(latestOffering) !== plannedYear) {
    warnings.push({
      type: 'year',
      course: `${course.code} - ${course.name}`,
      message: 'Course offering year does not match planned year',
      semester: targetSemester,
      severity: 'medium'
    });
  }

  // 5. Check workload conflict
  const targetSemesterData = currentPath.semesters.find(sem => sem.name === targetSemester);
  if (targetSemesterData) {
    const currentWorkload = targetSemesterData.courses.reduce((sum, c) => {
      // Use weekly hours from course data for estimation, need to find from mockCourses
      const courseData = mockCourses.find(course => course.code === c.code);
      return sum + ((courseData?.peerData?.weeklyHours || 0) * 13);
    }, 0);
    
    const newWorkload = currentWorkload + (course.peerData.weeklyHours * 13);
    const weeklyWorkload = newWorkload / 13;
    
    if (weeklyWorkload > userWeeklyCapacity) {
      warnings.push({
        type: 'workload',
        course: `${course.code} - ${course.name}`,
        message: `After adding this course, weekly workload will reach ${weeklyWorkload.toFixed(1)} hours, exceeding your capacity (${userWeeklyCapacity} hours)`,
        semester: targetSemester,
        severity: 'medium'
      });
    } else if (weeklyWorkload > userWeeklyCapacity * 0.9) {
      warnings.push({
        type: 'workload',
        course: `${course.code} - ${course.name}`,
        message: `After adding this course, weekly workload will reach ${weeklyWorkload.toFixed(1)} hours, approaching your capacity limit`,
        semester: targetSemester,
        severity: 'low'
      });
    }
  }

  return {
    hasConflicts: conflicts.length > 0,
    conflicts,
    warnings
  };
}

/**
 * Get recommended semesters
 */
export function getRecommendedSemesters(
  course: Course,
  currentPath: { semesters: Array<{ name: string; courses: Array<{ code: string }> }> },
  completedCourses: string[]
): string[] {
  const recommendations: string[] = [];
  
  // Check prerequisites
  if (course.prerequisites.length > 0) {
    const missingPrereqs = course.prerequisites.filter(prereq => !completedCourses.includes(prereq));
    if (missingPrereqs.length > 0) {
      return []; // Has uncompleted prerequisites, cannot recommend
    }
  }

  // Find available semesters
  for (const semester of currentPath.semesters) {
    const semesterCode = semester.name.split(' ')[1];
    if (course.offeringSemesters.includes(semesterCode)) {
      // Check if already exists
      const exists = semester.courses.some(c => c.code === course.code);
      if (!exists) {
        recommendations.push(semester.name);
      }
    }
  }

  return recommendations;
}
