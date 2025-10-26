import { Strategy, SpecialPlanConfig, CourseWithAllocation, SemesterPlan } from './planningTypes';
import { Course, mockCourses } from './mockData';
import { allocateHours, parsePlannedYear, isOfferedInSemester } from './allocator';

// Generate stable special plan configuration
export function generateSpecialPlanConfig(userId: string): SpecialPlanConfig {
  // Generate stable hash from user ID
  const hash = Array.from(userId).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  return {
    maxCoursesPerSem: 2 + (hash % 2), // 2-3 courses
    weeklyCap: 10 + (hash % 5), // 10-14 hours
    defaultStrategy: 'difficulty-weighted' as Strategy
  };
}

// Calculate course priority score
function calculatePriorityScore(course: Course, plannedYear: number): number {
  let score = 0;
  
  // Bonus for required courses
  if (course.assessment.examWeight > 40) score += 30;
  
  // Bonus for prerequisite-free courses
  if (course.prerequisites.length === 0) score += 20;
  
  // Bonus for academic year match
  const latestOffering = course.experiences?.[0]?.semester?.split('-')[0];
  if (latestOffering && parseInt(latestOffering) === plannedYear) score += 15;
  
  // Bonus for moderate difficulty
  const difficulty = course.peerData?.weeklyHours || 0;
  if (difficulty > 10 && difficulty < 20) score += 10;
  
  return score;
}

// Get replacement suggestions
function getReplacementSuggestion(
  course: Course,
  semester: string,
  availableCourses: Course[]
): CourseWithAllocation['replacementSuggestion'] | undefined {
  const plannedYear = parsePlannedYear(semester);
  const currentScore = calculatePriorityScore(course, plannedYear);
  
  const betterCourses = availableCourses
    .filter(c => 
      c.code !== course.code &&
      isOfferedInSemester(c, semester) &&
      calculatePriorityScore(c, plannedYear) > currentScore
    )
    .sort((a, b) => calculatePriorityScore(b, plannedYear) - calculatePriorityScore(a, plannedYear));
  
  if (betterCourses.length > 0) {
    return {
      code: betterCourses[0].code,
      name: betterCourses[0].name,
      reason: 'Better fit for current semester'
    };
  }
  
  return undefined;
}

// Generate special plan
export function generateSpecialPlan(
  currentPath: { semesters: SemesterPlan[] },
  config: SpecialPlanConfig,
  hoursPerWeek: number
): { semesters: SemesterPlan[] } {
  const newPath = { semesters: [] as SemesterPlan[] };
  
  currentPath.semesters.forEach(semester => {
    const plannedYear = parsePlannedYear(semester.name);
    const availableCourses = mockCourses.filter(c => 
      isOfferedInSemester(c, semester.name) &&
      !semester.courses.some(sc => sc.code === c.code)
    );
    
    // Sort current courses by priority
    const prioritizedCourses = [...semester.courses]
      .sort((a, b) => {
        const courseA = mockCourses.find(c => c.code === a.code);
        const courseB = mockCourses.find(c => c.code === b.code);
        if (!courseA || !courseB) return 0;
        return calculatePriorityScore(courseB, plannedYear) - calculatePriorityScore(courseA, plannedYear);
      })
      .slice(0, config.maxCoursesPerSem);
    
    // Allocate study hours
    const weeklyLimit = Math.min(hoursPerWeek, config.weeklyCap);
    const allocatedCourses = allocateHours(
      prioritizedCourses.map(c => mockCourses.find(mc => mc.code === c.code)!),
      weeklyLimit,
      config.defaultStrategy
    );
    
    // Add replacement suggestions
    const coursesWithSuggestions = allocatedCourses.map(course => {
      const originalCourse = mockCourses.find(c => c.code === course.code)!;
      return {
        ...course,
        replacementSuggestion: getReplacementSuggestion(originalCourse, semester.name, availableCourses)
      };
    });
    
    newPath.semesters.push({
      name: semester.name,
      courses: coursesWithSuggestions
    });
  });
  
  return newPath;
}
