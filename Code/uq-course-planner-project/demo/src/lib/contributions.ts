// Contribution data management tool
import { safeGetItem, safeSetItem } from './storage';

export interface UserContributions {
  tagSubmissions: number;
  errorReports: number;
  experienceShares: number;
}

const DEFAULT_CONTRIBUTIONS: UserContributions = {
  tagSubmissions: 12,
  errorReports: 5,
  experienceShares: 12,
};

// Validate contributions data
function validateContributions(data: any): data is UserContributions {
  return (
    data &&
    typeof data === 'object' &&
    typeof data.tagSubmissions === 'number' &&
    typeof data.errorReports === 'number' &&
    typeof data.experienceShares === 'number' &&
    data.tagSubmissions >= 0 &&
    data.errorReports >= 0 &&
    data.experienceShares >= 0
  );
}

// Get current contribution data with validation
export const getContributions = (): UserContributions => {
  try {
    const saved = safeGetItem<UserContributions>('user_contributions', DEFAULT_CONTRIBUTIONS);
    
    if (validateContributions(saved)) {
      return saved;
    }
    
    console.warn('Invalid contributions data, resetting to defaults');
    return DEFAULT_CONTRIBUTIONS;
  } catch (error) {
    console.error('Failed to load contributions:', error);
    return DEFAULT_CONTRIBUTIONS;
  }
};

// Save contribution data with validation
export const saveContributions = (contributions: UserContributions): boolean => {
  try {
    if (!validateContributions(contributions)) {
      console.error('Invalid contributions data:', contributions);
      return false;
    }
    
    const saved = safeSetItem('user_contributions', contributions);
    
    if (saved) {
      // Trigger custom event to notify other components of data update
      window.dispatchEvent(new Event('contributionsUpdated'));
      return true;
    }
    
    return false;
  } catch (error) {
    console.error('Failed to save contributions:', error);
    return false;
  }
};

// Increment tag submission count safely
export const incrementTagSubmissions = (): UserContributions => {
  const contributions = getContributions();
  const updated = {
    ...contributions,
    tagSubmissions: Math.min(contributions.tagSubmissions + 1, 9999) // Cap at reasonable max
  };
  saveContributions(updated);
  return updated;
};

// Increment error report count safely
export const incrementErrorReports = (): UserContributions => {
  const contributions = getContributions();
  const updated = {
    ...contributions,
    errorReports: Math.min(contributions.errorReports + 1, 9999)
  };
  saveContributions(updated);
  return updated;
};

// Increment experience share count safely
export const incrementExperienceShares = (): UserContributions => {
  const contributions = getContributions();
  const updated = {
    ...contributions,
    experienceShares: Math.min(contributions.experienceShares + 1, 9999)
  };
  saveContributions(updated);
  return updated;
};

// Batch update contribution data with validation
export const updateContributions = (updates: Partial<UserContributions>): UserContributions => {
  const contributions = getContributions();
  const updated = { ...contributions, ...updates };
  
  if (validateContributions(updated)) {
    saveContributions(updated);
    return updated;
  }
  
  console.error('Invalid contribution update:', updates);
  return contributions;
};

