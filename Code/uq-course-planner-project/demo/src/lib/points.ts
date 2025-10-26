import { safeGetItem, safeSetItem } from './storage';

const STORAGE_KEY = 'user_points';
const DEFAULT_POINTS = 75;
const MIN_POINTS = 0;
const MAX_POINTS = 10000;

// Get points with validation
export const getPoints = (): number => {
  try {
    const saved = safeGetItem<string>(STORAGE_KEY, String(DEFAULT_POINTS));
    const points = parseInt(saved, 10);
    
    // Verify if parse result is a valid number within bounds
    if (!isNaN(points) && points >= MIN_POINTS && points <= MAX_POINTS) {
      return points;
    }
    
    // If invalid, reset to default
    console.warn('Invalid points data, resetting to default');
    savePoints(DEFAULT_POINTS);
    return DEFAULT_POINTS;
  } catch (error) {
    console.error('Failed to load points:', error);
    return DEFAULT_POINTS;
  }
};

// Save points with validation
export const savePoints = (points: number): boolean => {
  try {
    // Verify if points is a valid number within bounds
    if (isNaN(points) || points < MIN_POINTS || points > MAX_POINTS) {
      console.error('Invalid points value:', points);
      return false;
    }
    
    const saved = safeSetItem(STORAGE_KEY, String(points));
    
    if (saved) {
      // Trigger custom event to notify other components to update
      window.dispatchEvent(new Event('pointsUpdated'));
      return true;
    }
    
    return false;
  } catch (error) {
    console.error('Failed to save points:', error);
    return false;
  }
};

// Add points with validation
export const addPoints = (amount: number): number => {
  if (isNaN(amount) || amount < 0) {
    console.error('Invalid points amount:', amount);
    return getPoints();
  }
  
  const currentPoints = getPoints();
  const newPoints = Math.min(currentPoints + amount, MAX_POINTS); // Cap at maximum
  
  if (savePoints(newPoints)) {
    return newPoints;
  }
  
  return currentPoints;
};

// Check-in to earn points
export const checkInPoints = (): number => {
  return addPoints(5);
};

// Submit tag to earn points
export const tagSubmissionPoints = (): number => {
  return addPoints(8);
};

// Debug function: View current points
export const debugGetPoints = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  const parsed = saved ? parseInt(saved, 10) : null;
  console.log('=== Points Debug Info ===');
  console.log('localStorage raw value:', saved);
  console.log('Parsed value:', parsed);
  console.log('Is valid number:', !isNaN(parsed as number));
  console.log('getPoints() return value:', getPoints());
  console.log('========================');
  return {
    raw: saved,
    parsed: parsed,
    isValid: !isNaN(parsed as number),
    current: getPoints()
  };
};

// Debug function: Reset points
export const debugResetPoints = (newPoints: number = 75) => {
  if (confirm(`Are you sure you want to reset points to ${newPoints}?`)) {
    savePoints(newPoints);
    console.log(`Points have been reset to: ${newPoints}`);
    return true;
  }
  return false;
};

// Debug function: Clear all points data
export const debugClearPoints = () => {
  if (confirm('Are you sure you want to clear all points data? This will restore to default value of 75 points.')) {
    localStorage.removeItem(STORAGE_KEY);
    console.log('Points data cleared, will return default value 75 on next get');
    return true;
  }
  return false;
};

// Expose debug functions to global (dev environment only)
if (typeof window !== 'undefined' && (import.meta as any).env?.DEV) {
  (window as any).debugPoints = {
    get: debugGetPoints,
    reset: debugResetPoints,
    clear: debugClearPoints,
    add: addPoints,
    checkIn: checkInPoints,
    // Quick test for different levels
    testLevels: () => {
      console.log('🧪 Level Testing Tool');
      console.log('Use window.debugPoints.reset(points) to test different levels:');
      console.log('  Novice: reset(20)');
      console.log('  Bronze: reset(40)');
      console.log('  Silver: reset(75)');
      console.log('  Gold: reset(120)');
      console.log('  Platinum: reset(170)');
      console.log('  Diamond: reset(250)');
      console.log('  Super Diamond: reset(1000) ← Test bug fix');
    }
  };
  console.log('💡 Points debug tool loaded! Type window.debugPoints.testLevels() to view test commands');
}
