import { Strategy, SpecialPlanConfig, CourseWithAllocation, SemesterPlan } from './planningTypes';
import { Course, mockCourses } from './mockData';
import { allocateHours, parsePlannedYear, isOfferedInSemester } from './allocator';

// 生成稳定的特殊计划配置
export function generateSpecialPlanConfig(userId: string): SpecialPlanConfig {
  // 使用用户ID生成稳定的哈希值
  const hash = Array.from(userId).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  
  return {
    maxCoursesPerSem: 2 + (hash % 2), // 2-3门
    weeklyCap: 10 + (hash % 5), // 10-14小时
    defaultStrategy: 'difficulty-weighted' as Strategy
  };
}

// 计算课程优先级分数
function calculatePriorityScore(course: Course, plannedYear: number): number {
  let score = 0;
  
  // 必修课加分
  if (course.assessment.examWeight > 40) score += 30;
  
  // 先修课加分
  if (course.prerequisites.length === 0) score += 20;
  
  // 学年匹配加分
  const latestOffering = course.experiences?.[0]?.semester?.split('-')[0];
  if (latestOffering && parseInt(latestOffering) === plannedYear) score += 15;
  
  // 难度适中加分
  const difficulty = course.peerData?.weeklyHours || 0;
  if (difficulty > 10 && difficulty < 20) score += 10;
  
  return score;
}

// 获取替换建议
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
      reason: '更适合当前学期'
    };
  }
  
  return undefined;
}

// 生成特殊计划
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
    
    // 按优先级排序当前课程
    const prioritizedCourses = [...semester.courses]
      .sort((a, b) => {
        const courseA = mockCourses.find(c => c.code === a.code);
        const courseB = mockCourses.find(c => c.code === b.code);
        if (!courseA || !courseB) return 0;
        return calculatePriorityScore(courseB, plannedYear) - calculatePriorityScore(courseA, plannedYear);
      })
      .slice(0, config.maxCoursesPerSem);
    
    // 分配学习时长
    const weeklyLimit = Math.min(hoursPerWeek, config.weeklyCap);
    const allocatedCourses = allocateHours(
      prioritizedCourses.map(c => mockCourses.find(mc => mc.code === c.code)!),
      weeklyLimit,
      config.defaultStrategy
    );
    
    // 添加替换建议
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
