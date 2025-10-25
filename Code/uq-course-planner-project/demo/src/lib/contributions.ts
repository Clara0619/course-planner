// 贡献数据管理工具

export interface UserContributions {
  tagSubmissions: number;
  errorReports: number;
  experienceShares: number;
}

// 获取当前贡献数据
export const getContributions = (): UserContributions => {
  try {
    const saved = localStorage.getItem('user_contributions');
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (error) {
    console.error('Failed to load contributions:', error);
  }
  
  return {
    tagSubmissions: 12,
    errorReports: 5,
    experienceShares: 12,
  };
};

// 保存贡献数据
export const saveContributions = (contributions: UserContributions) => {
  try {
    localStorage.setItem('user_contributions', JSON.stringify(contributions));
    // 触发自定义事件，通知其他组件数据已更新
    window.dispatchEvent(new Event('contributionsUpdated'));
  } catch (error) {
    console.error('Failed to save contributions:', error);
  }
};

// 增加标签提交次数
export const incrementTagSubmissions = () => {
  const contributions = getContributions();
  contributions.tagSubmissions += 1;
  saveContributions(contributions);
  return contributions;
};

// 增加纠错反馈次数
export const incrementErrorReports = () => {
  const contributions = getContributions();
  contributions.errorReports += 1;
  saveContributions(contributions);
  return contributions;
};

// 增加经验分享次数
export const incrementExperienceShares = () => {
  const contributions = getContributions();
  contributions.experienceShares += 1;
  saveContributions(contributions);
  return contributions;
};

// 批量更新贡献数据
export const updateContributions = (updates: Partial<UserContributions>) => {
  const contributions = getContributions();
  const updated = { ...contributions, ...updates };
  saveContributions(updated);
  return updated;
};

