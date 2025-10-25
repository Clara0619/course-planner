const STORAGE_KEY = 'user_points';

// 获取积分
export const getPoints = (): number => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return parseInt(saved);
    }
  } catch (error) {
    console.error('Failed to load points:', error);
  }
  // 默认值
  return 75;
};

// 保存积分
export const savePoints = (points: number) => {
  try {
    localStorage.setItem(STORAGE_KEY, points.toString());
    // 触发自定义事件，通知其他组件更新
    window.dispatchEvent(new Event('pointsUpdated'));
  } catch (error) {
    console.error('Failed to save points:', error);
  }
};

// 增加积分
export const addPoints = (amount: number) => {
  const currentPoints = getPoints();
  const newPoints = currentPoints + amount;
  savePoints(newPoints);
  return newPoints;
};

// 签到获得积分
export const checkInPoints = () => {
  return addPoints(5);
};

// 提交标签获得积分
export const tagSubmissionPoints = () => {
  return addPoints(8);
};


