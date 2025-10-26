const STORAGE_KEY = 'user_points';

// 获取积分
export const getPoints = (): number => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const points = parseInt(saved, 10);
      // 验证解析结果是否为有效数字
      if (!isNaN(points) && points >= 0) {
        return points;
      }
      // 如果解析失败或为负数，清除无效数据并返回默认值
      console.warn('Invalid points data in localStorage, resetting to default');
      localStorage.removeItem(STORAGE_KEY);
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
    // 验证积分是否为有效数字
    if (isNaN(points) || points < 0) {
      console.error('Invalid points value:', points);
      return;
    }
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

// 调试功能：查看当前积分
export const debugGetPoints = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  const parsed = saved ? parseInt(saved, 10) : null;
  console.log('=== 积分调试信息 ===');
  console.log('localStorage 原始值:', saved);
  console.log('解析后的值:', parsed);
  console.log('是否为有效数字:', !isNaN(parsed as number));
  console.log('getPoints() 返回值:', getPoints());
  console.log('==================');
  return {
    raw: saved,
    parsed: parsed,
    isValid: !isNaN(parsed as number),
    current: getPoints()
  };
};

// 调试功能：重置积分
export const debugResetPoints = (newPoints: number = 75) => {
  if (confirm(`确定要重置积分为 ${newPoints} 吗？`)) {
    savePoints(newPoints);
    console.log(`积分已重置为: ${newPoints}`);
    return true;
  }
  return false;
};

// 调试功能：清除所有积分数据
export const debugClearPoints = () => {
  if (confirm('确定要清除所有积分数据吗？这将恢复到默认值 75 分。')) {
    localStorage.removeItem(STORAGE_KEY);
    console.log('积分数据已清除，下次获取时将返回默认值 75');
    return true;
  }
  return false;
};

// 暴露调试函数到全局（仅开发环境）
if (typeof window !== 'undefined' && (import.meta as any).env?.DEV) {
  (window as any).debugPoints = {
    get: debugGetPoints,
    reset: debugResetPoints,
    clear: debugClearPoints,
    add: addPoints,
    checkIn: checkInPoints,
    // 快速测试不同等级
    testLevels: () => {
      console.log('🧪 等级测试工具');
      console.log('使用 window.debugPoints.reset(分数) 测试不同等级：');
      console.log('  新手: reset(20)');
      console.log('  铜牌: reset(40)');
      console.log('  银牌: reset(75)');
      console.log('  金牌: reset(120)');
      console.log('  铂金: reset(170)');
      console.log('  钻石: reset(250)');
      console.log('  超级钻石: reset(1000) ← 测试修复bug');
    }
  };
  console.log('💡 积分调试工具已加载！输入 window.debugPoints.testLevels() 查看测试命令');
}
