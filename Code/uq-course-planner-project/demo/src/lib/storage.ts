// Safe localStorage operations with error handling and validation

/**
 * Safely get item from localStorage with JSON parsing
 */
export function safeGetItem<T>(key: string, defaultValue: T): T {
  try {
    const item = localStorage.getItem(key);
    if (!item) return defaultValue;
    
    const parsed = JSON.parse(item);
    return parsed ?? defaultValue;
  } catch (error) {
    console.error(`Error reading localStorage key "${key}":`, error);
    // Remove corrupted data
    try {
      localStorage.removeItem(key);
    } catch {}
    return defaultValue;
  }
}

/**
 * Safely set item to localStorage with JSON stringification
 */
export function safeSetItem<T>(key: string, value: T): boolean {
  try {
    const stringified = JSON.stringify(value);
    localStorage.setItem(key, stringified);
    return true;
  } catch (error) {
    console.error(`Error writing to localStorage key "${key}":`, error);
    
    // Check if quota exceeded
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      console.warn('localStorage quota exceeded. Attempting cleanup...');
      try {
        // Clear some old data (implement your cleanup strategy)
        const keys = Object.keys(localStorage);
        if (keys.length > 0) {
          localStorage.removeItem(keys[0]);
        }
      } catch {}
    }
    
    return false;
  }
}

/**
 * Safely remove item from localStorage
 */
export function safeRemoveItem(key: string): boolean {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Error removing localStorage key "${key}":`, error);
    return false;
  }
}

/**
 * Check if localStorage is available
 */
export function isLocalStorageAvailable(): boolean {
  try {
    const test = '__localStorage_test__';
    localStorage.setItem(test, test);
    localStorage.removeItem(test);
    return true;
  } catch {
    return false;
  }
}

/**
 * Get localStorage size in bytes (approximate)
 */
export function getStorageSize(): number {
  try {
    let total = 0;
    for (const key in localStorage) {
      if (localStorage.hasOwnProperty(key)) {
        total += localStorage[key].length + key.length;
      }
    }
    return total;
  } catch {
    return 0;
  }
}

/**
 * Clear all app-related localStorage data
 */
export function clearAppStorage(): void {
  try {
    const appKeys = [
      'uq_planner_profile',
      'user_points',
      'user_contributions',
      'last_check_in_date',
      'real_academic_year',
      'planning_inbox'
    ];
    
    appKeys.forEach(key => {
      try {
        localStorage.removeItem(key);
      } catch (e) {
        console.warn(`Failed to remove ${key}:`, e);
      }
    });
  } catch (error) {
    console.error('Error clearing app storage:', error);
  }
}

