// Data validation utilities

/**
 * Validate user profile data
 */
export function validateUserProfile(profile: any): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (!profile) {
    errors.push('Profile is null or undefined');
    return { valid: false, errors };
  }
  
  // Check required fields
  if (!profile.email || typeof profile.email !== 'string') {
    errors.push('Valid email is required');
  }
  
  if (!profile.studentId || typeof profile.studentId !== 'string') {
    errors.push('Valid student ID is required');
  }
  
  // Validate optional fields if present
  if (profile.weeklyCapacity !== undefined) {
    const capacity = Number(profile.weeklyCapacity);
    if (isNaN(capacity) || capacity < 0 || capacity > 168) {
      errors.push('Weekly capacity must be between 0 and 168 hours');
    }
  }
  
  if (profile.theoryVsPractice !== undefined) {
    const value = Number(profile.theoryVsPractice);
    if (isNaN(value) || value < 0 || value > 100) {
      errors.push('Theory vs Practice value must be between 0 and 100');
    }
  }
  
  if (profile.currentYear !== undefined) {
    const validYears = ['Year 1', 'Year 2', 'Year 3', 'Year 4+', 1, 2, 3, 4];
    if (!validYears.includes(profile.currentYear)) {
      errors.push('Invalid current year value');
    }
  }
  
  if (profile.interests && !Array.isArray(profile.interests)) {
    errors.push('Interests must be an array');
  }
  
  if (profile.completedCourses && !Array.isArray(profile.completedCourses)) {
    errors.push('Completed courses must be an array');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
}

/**
 * Sanitize user input
 */
export function sanitizeString(input: string, maxLength: number = 500): string {
  if (typeof input !== 'string') return '';
  
  return input
    .trim()
    .slice(0, maxLength)
    .replace(/[<>]/g, ''); // Remove potential HTML tags
}

/**
 * Validate course data
 */
export function validateCourse(course: any): boolean {
  if (!course || typeof course !== 'object') return false;
  
  return Boolean(
    course.code &&
    typeof course.code === 'string' &&
    course.name &&
    typeof course.name === 'string'
  );
}

/**
 * Validate semester data
 */
export function validateSemester(semester: any): boolean {
  if (!semester || typeof semester !== 'object') return false;
  
  return Boolean(
    semester.name &&
    typeof semester.name === 'string' &&
    Array.isArray(semester.courses)
  );
}

/**
 * Validate path data
 */
export function validatePath(path: any): boolean {
  if (!path || typeof path !== 'object') return false;
  
  if (!Array.isArray(path.semesters)) return false;
  
  return path.semesters.every(validateSemester);
}

/**
 * Safe number parsing
 */
export function safeParseInt(value: any, defaultValue: number = 0): number {
  const parsed = parseInt(String(value), 10);
  return isNaN(parsed) ? defaultValue : parsed;
}

/**
 * Safe number parsing (float)
 */
export function safeParseFloat(value: any, defaultValue: number = 0): number {
  const parsed = parseFloat(String(value));
  return isNaN(parsed) ? defaultValue : parsed;
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate student ID format (customize based on your requirements)
 */
export function isValidStudentId(studentId: string): boolean {
  // Example: UQ student IDs are typically numeric with 8 digits
  const studentIdRegex = /^\d{7,10}$/;
  return studentIdRegex.test(studentId);
}

