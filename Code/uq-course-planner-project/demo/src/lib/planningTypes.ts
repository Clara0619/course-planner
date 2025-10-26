export type Strategy = "balanced" | "credit-weighted" | "difficulty-weighted";

export type UserInitSettings = {
  hoursPerWeek: number;
  preference?: Strategy;
  hasSpecialPlan?: boolean;
};

export type SpecialPlanConfig = {
  maxCoursesPerSem: number;
  weeklyCap: number;
  defaultStrategy: Strategy;
};

export type CourseWithAllocation = {
  code: string;
  name: string;
  credits: number;
  allocatedHours: number;
  hasConflict?: boolean;
  isRequired?: boolean;
  isPrerequisite?: boolean;
  difficulty?: number;
  replacementSuggestion?: {
    code: string;
    name: string;
    reason: string;
  };
};

export type SemesterPlan = {
  name: string;
  courses: CourseWithAllocation[];
};
