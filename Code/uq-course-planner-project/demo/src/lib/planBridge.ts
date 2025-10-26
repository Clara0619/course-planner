import { Course } from './mockData';

const INBOX_KEY = 'uq_planner_inbox';

export interface PlanningInboxItem extends Course {
  addedAt: number;
  targetSemester?: string;
}

export function addToPlanningInbox(course: Course & { targetSemester?: string }) {
  try {
    const raw = localStorage.getItem(INBOX_KEY);
    const inbox: PlanningInboxItem[] = raw ? JSON.parse(raw) : [];
    
    // Add timestamp and semester info
    const item: PlanningInboxItem = {
      ...course,
      addedAt: Date.now(),
      targetSemester: course.targetSemester
    };
    
    // Append to queue
    inbox.push(item);
    localStorage.setItem(INBOX_KEY, JSON.stringify(inbox));
    return true;
  } catch {
    return false;
  }
}

export function readPlanningInbox(): PlanningInboxItem[] {
  try {
    const raw = localStorage.getItem(INBOX_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function clearPlanningInbox() {
  try {
    localStorage.setItem(INBOX_KEY, '[]');
    return true;
  } catch {
    return false;
  }
}
