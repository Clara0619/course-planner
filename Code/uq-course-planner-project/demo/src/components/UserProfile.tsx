import { useState, useEffect } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Label } from "./ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "./ui/select";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import {
    Award,
    Save,
    Trophy,
    LogOut,
    CheckCircle2,
    AlertCircle,
    Calendar,
    Pencil,
    FolderOpen,
    Search,
    Shield,
    MessageCircle,
    Volume2,
    Crown,
    Medal,
} from "lucide-react";
import { toast } from "sonner";
import { getPoints, checkInPoints } from "../lib/points";

interface UserProfileProps {
  profile: any;
  onUpdate: (profile: any) => void;
  onLogout?: () => void;
}

export function UserProfile({ profile, onUpdate, onLogout }: UserProfileProps) {
    const [isInitialized, setIsInitialized] = useState(false);

    // 初始化formData，映射interests到interestAreas
    const initializeFormData = (profileData: any) => {
        const reverseInterestMapping: Record<string, string> = {
            "Web Development": "web-development",
            "Mobile Apps": "mobile-apps",
            "Machine Learning": "machine-learning",
            "Data Science": "data-science",
            Cybersecurity: "cybersecurity",
            "Cloud Computing": "cloud-computing",
            "Game Development": "game-development",
            "UI/UX Design": "ui-ux-design",
            Algorithms: "algorithms",
            "Systems Programming": "systems-programming",
            Databases: "databases",
            Networks: "networks",
        };

        const interestAreas = (profileData.interests || []).map(
            (interest: string) => reverseInterestMapping[interest] || interest
        );

        // 将 currentYear 数字转换为字符串格式
        const yearMapping: Record<number, string> = {
            1: "Year 1",
            2: "Year 2",
            3: "Year 3",
            4: "Year 4+",
        };
        const currentYear =
            typeof profileData.currentYear === "number"
                ? yearMapping[profileData.currentYear] || "Year 1"
                : profileData.currentYear || "Year 1";

        return {
            ...profileData,
            currentYear: currentYear,
            interestAreas: interestAreas,
            completedCoreCourses: profileData.completedCourses || [],
        };
    };

    const [formData, setFormData] = useState(() => initializeFormData(profile));
    const [contributionScore, setContributionScore] = useState(() =>
        getPoints()
    ); // 从localStorage读取积分
  const [hasCheckedInToday, setHasCheckedInToday] = useState(false);
  
    // 只在首次加载时同步外部profile，之后不再自动同步，避免覆盖用户修改
    useEffect(() => {
        if (!isInitialized) {
            setFormData(initializeFormData(profile));
            setIsInitialized(true);
        }
    }, [profile, isInitialized]);

    // 贡献统计数据 (从localStorage动态读取)
    const [contributions, setContributions] = useState(() => {
        try {
            const saved = localStorage.getItem("user_contributions");
            if (saved) {
                return JSON.parse(saved);
            }
        } catch (error) {
            console.error("Failed to load contributions:", error);
        }
        // 默认值
        return {
            tagSubmissions: 12,
            errorReports: 5,
            experienceShares: 12,
        };
    });

    // 监听贡献数据变化
    useEffect(() => {
        const handleStorageChange = () => {
            try {
                const saved = localStorage.getItem("user_contributions");
                if (saved) {
                    setContributions(JSON.parse(saved));
                }
            } catch (error) {
                console.error("Failed to reload contributions:", error);
            }
        };

        // 监听storage事件（跨标签页）
        window.addEventListener("storage", handleStorageChange);

        // 监听自定义事件（同一页面内）
        window.addEventListener("contributionsUpdated", handleStorageChange);

        return () => {
            window.removeEventListener("storage", handleStorageChange);
            window.removeEventListener(
                "contributionsUpdated",
                handleStorageChange
            );
        };
    }, []);

    // 监听积分变化
    useEffect(() => {
        const handlePointsChange = () => {
            const newPoints = getPoints();
            setContributionScore(newPoints);
        };

        // 监听storage事件（跨标签页）
        window.addEventListener("storage", handlePointsChange);

        // 监听自定义事件（同一页面内）
        window.addEventListener("pointsUpdated", handlePointsChange);

        return () => {
            window.removeEventListener("storage", handlePointsChange);
            window.removeEventListener("pointsUpdated", handlePointsChange);
        };
    }, []);

  // 检查今天是否已签到
  useEffect(() => {
        const lastCheckIn = localStorage.getItem("last_check_in_date");
    const today = new Date().toDateString();
    setHasCheckedInToday(lastCheckIn === today);
  }, []);

  const handleSave = () => {
    // 兴趣领域映射表
    const interestMapping: Record<string, string> = {
            "web-development": "Web Development",
            "mobile-apps": "Mobile Apps",
            "machine-learning": "Machine Learning",
            "data-science": "Data Science",
            cybersecurity: "Cybersecurity",
            "cloud-computing": "Cloud Computing",
            "game-development": "Game Development",
            "ui-ux-design": "UI/UX Design",
            algorithms: "Algorithms",
            "systems-programming": "Systems Programming",
            databases: "Databases",
            networks: "Networks",
        };

        // 将UI中的interestAreas转换回interests格式
        const interests = (formData.interestAreas || []).map(
            (area: string) => interestMapping[area] || area
        );

        // 将UI中的completedCoreCourses转换回completedCourses格式
        const completedCourses = formData.completedCoreCourses || [];

        // 将 currentYear 字符串转换回数字格式
        const reverseYearMapping: Record<string, number> = {
            "Year 1": 1,
            "Year 2": 2,
            "Year 3": 3,
            "Year 4+": 4,
        };
        const currentYear =
            reverseYearMapping[formData.currentYear] || formData.currentYear;
    
    // 同步所有数据
    const updatedProfile = {
      ...formData,
            currentYear: currentYear,
            completedCourses: completedCourses,
      interests: interests,
            // 移除UI专用字段，保留数据模型字段
            interestAreas: undefined,
            completedCoreCourses: undefined,
        };

        // 清理undefined字段
        Object.keys(updatedProfile).forEach(
            (key) =>
                updatedProfile[key] === undefined && delete updatedProfile[key]
        );

    onUpdate(updatedProfile);
        toast.success("设置已保存");
  };

  const handleCheckIn = () => {
    if (hasCheckedInToday) {
            toast.error("今天已经签到过了，明天再来吧！");
      return;
    }

    // 增加积分
        const newScore = checkInPoints();
    setContributionScore(newScore);
    
    // 记录签到日期
    const today = new Date().toDateString();
        localStorage.setItem("last_check_in_date", today);
    setHasCheckedInToday(true);
    
    // 显示成功提示
        toast.success("🎉 签到成功！积分 +5", {
      description: `当前积分：${newScore} 分`,
      duration: 3000,
    });
  };

  // 积分等级系统
  const levels = [
        {
            name: "新手",
            minScore: 0,
            maxScore: 29,
            color: "slate",
            unlocked: ["课程搜索", "基础信息查看"],
        },
        {
            name: "铜牌会员",
            minScore: 30,
            maxScore: 49,
            color: "orange",
            unlocked: ["同学反馈数据", "课程过滤器", "评估占比"],
        },
        {
            name: "银牌会员",
            minScore: 50,
            maxScore: 99,
            color: "gray",
            unlocked: ["智能推荐", "学长经验", "就业数据"],
        },
        {
            name: "金牌会员",
            minScore: 100,
            maxScore: 149,
            color: "yellow",
            unlocked: ["AI路径规划", "拖拽规划", "冲突检测"],
        },
        {
            name: "铂金会员",
            minScore: 150,
            maxScore: 199,
            color: "purple",
            unlocked: ["技能雷达图", "缺口分析", "职业推荐"],
        },
        {
            name: "钻石会员",
            minScore: 200,
            maxScore: Infinity, // 使用 Infinity 表示无上限
            color: "cyan",
            unlocked: ["导出计划", "高级分析", "优先体验", "专属徽章"],
        },
    ];

    const currentLevel =
        levels.find(
            (level) =>
                contributionScore >= level.minScore &&
                contributionScore <= level.maxScore
  ) || levels[0];

    const nextLevel = levels.find(
        (level) => level.minScore > contributionScore
    );
  const progressToNext = nextLevel 
        ? ((contributionScore - currentLevel.minScore) /
              (nextLevel.minScore - currentLevel.minScore)) *
          100
    : 100;

  // 徽章系统定义
  const badgeSystems = {
    tagSubmissions: {
            title: "标签提交",
      count: contributions.tagSubmissions,
      badges: [
        { 
                    tier: "铜牌",
                    name: "初级标注者",
          threshold: 10, 
          icon: Pencil, 
                    description: "你已迈出贡献的第一步！",
                    bgGradient:
                        "linear-gradient(to bottom right, #d97706, #c2410c)",
                    badgeGradient: "#d97706, #c2410c",
                },
                {
                    tier: "银牌",
                    name: "资深标注员",
          threshold: 50, 
          icon: FolderOpen, 
                    description: "你正在用数据帮助更多人。",
                    bgGradient:
                        "linear-gradient(to bottom right, #cbd5e1, #64748b)",
                    badgeGradient: "#cbd5e1, #64748b",
                },
                {
                    tier: "金牌",
                    name: "标注大师",
          threshold: 200, 
          icon: Trophy, 
                    description: "你的标注已成为系统学习的基石！",
                    bgGradient:
                        "linear-gradient(to bottom right, #fcd34d, #f59e0b)",
                    badgeGradient: "#fcd34d, #f59e0b",
                },
            ],
    },
    errorReports: {
            title: "纠错反馈",
      count: contributions.errorReports,
      badges: [
        { 
                    tier: "铜牌",
                    name: "问题发现者",
          threshold: 3, 
          icon: Search, 
                    description: "善于发现细节的眼睛。",
                    bgGradient:
                        "linear-gradient(to bottom right, #d97706, #c2410c)",
                    badgeGradient: "#d97706, #c2410c",
                },
                {
                    tier: "银牌",
                    name: "质量守护者",
          threshold: 10, 
          icon: Shield, 
                    description: "你的反馈正在提升系统质量。",
                    bgGradient:
                        "linear-gradient(to bottom right, #cbd5e1, #64748b)",
                    badgeGradient: "#cbd5e1, #64748b",
                },
                {
                    tier: "金牌",
                    name: "系统监察官",
          threshold: 30, 
          icon: Medal, 
                    description: "你是平台的守护者！",
                    bgGradient:
                        "linear-gradient(to bottom right, #fcd34d, #f59e0b)",
                    badgeGradient: "#fcd34d, #f59e0b",
                },
            ],
    },
    experienceShares: {
            title: "经验分享",
      count: contributions.experienceShares,
      badges: [
        { 
                    tier: "铜牌",
                    name: "初级讲述者",
          threshold: 3, 
          icon: MessageCircle, 
                    description: "你的经验已帮助他人。",
                    bgGradient:
                        "linear-gradient(to bottom right, #d97706, #c2410c)",
                    badgeGradient: "#d97706, #c2410c",
                },
                {
                    tier: "银牌",
                    name: "热门创作者",
          threshold: 10, 
          icon: Volume2, 
                    description: "你的故事正在被更多人听见。",
                    bgGradient:
                        "linear-gradient(to bottom right, #cbd5e1, #64748b)",
                    badgeGradient: "#cbd5e1, #64748b",
                },
                {
                    tier: "金牌",
                    name: "知识布道者",
          threshold: 30, 
          icon: Crown, 
                    description: "你的声音影响了整个社区！",
                    bgGradient:
                        "linear-gradient(to bottom right, #fcd34d, #f59e0b)",
                    badgeGradient: "#fcd34d, #f59e0b",
                },
            ],
        },
  };

  // 获取当前已解锁的徽章
  const getUnlockedBadge = (badges: any[], count: number) => {
        const unlocked = badges.filter((badge) => count >= badge.threshold);
    return unlocked[unlocked.length - 1] || null; // 返回最高等级的徽章
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h2 className="text-gray-900 mb-2">个人设置</h2>
                <p className="text-gray-600">管理你的学习目标和偏好设置</p>
      </div>

      {/* Contribution Badge */}
      <Card className="p-6 bg-white border-gray-200">
                <div className="flex items-center justify-between gap-3 mb-4">
                    <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
            <div 
                            className="w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shadow-lg flex-shrink-0"
              style={{
                background: 
                                    currentLevel.color === "cyan"
                                        ? "linear-gradient(to bottom right, #06b6d4, #0891b2)"
                                        : currentLevel.color === "purple"
                                        ? "linear-gradient(to bottom right, #a855f7, #9333ea)"
                                        : currentLevel.color === "yellow"
                                        ? "linear-gradient(to bottom right, #facc15, #eab308)"
                                        : currentLevel.color === "gray"
                                        ? "linear-gradient(to bottom right, #9ca3af, #6b7280)"
                                        : currentLevel.color === "orange"
                                        ? "linear-gradient(to bottom right, #ea580c, #c2410c)"
                                        : "linear-gradient(to bottom right, #475569, #334155)",
                            }}
                        >
                            <Trophy className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                                <h3 className="text-gray-900">
                                    {currentLevel.name}
                                </h3>
                <Badge 
                  className="text-white"
                  style={{
                    backgroundColor: 
                                            currentLevel.color === "cyan"
                                                ? "#0891b2"
                                                : currentLevel.color ===
                                                  "purple"
                                                ? "#9333ea"
                                                : currentLevel.color ===
                                                  "yellow"
                                                ? "#eab308"
                                                : currentLevel.color === "gray"
                                                ? "#6b7280"
                                                : currentLevel.color ===
                                                  "orange"
                                                ? "#ea580c"
                                                : "#475569",
                  }}
                >
                  <Award className="w-3 h-3 mr-1" />
                                    Lv.
                                    {levels.findIndex(
                                        (l) => l.name === currentLevel.name
                                    ) + 1}
                </Badge>
              </div>
                            <div
                                className="inline-block rounded-lg px-6 sm:px-10 py-1 my-1"
                                style={{
                                    background:
                                        "linear-gradient(to right, #9333ea, #2563eb)",
                                }}
                            >
                                <p className="text-xl sm:text-2xl font-bold text-white">
                  {contributionScore} 分
                </p>
              </div>
              {nextLevel ? (
                <p className="text-sm text-gray-600">
                                    还需{" "}
                                    <span className="font-medium text-purple-600">
                                        {nextLevel.minScore - contributionScore}
                                    </span>{" "}
                                    分升级到 {nextLevel.name}
                </p>
              ) : (
                                <p className="text-sm text-purple-600 font-medium">
                                    🎉 已达到最高等级！
                                </p>
              )}
            </div>
          </div>
          
          {/* Check-in Button */}
                    <div className="flex-shrink-0">
            <Button
              onClick={handleCheckIn}
              disabled={hasCheckedInToday}
              size="lg"
              style={{
                                background: hasCheckedInToday
                                    ? "#9ca3af"
                                    : "linear-gradient(to right, #9333ea, #2563eb)",
                                cursor: hasCheckedInToday
                                    ? "not-allowed"
                                    : "pointer",
                            }}
                            className="text-white px-4 sm:px-6 py-3"
            >
              {hasCheckedInToday ? (
                <>
                                    <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                                    <span className="text-sm sm:text-base font-medium">
                                        已签到
                                    </span>
                </>
              ) : (
                <>
                                    <Calendar className="w-4 h-4 sm:w-5 sm:h-5 mr-1 sm:mr-2" />
                                    <span className="text-sm sm:text-base font-medium">
                                        每日签到
                                    </span>
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Progress Bar */}
        {nextLevel && (
          <div className="mb-4">
            <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
              <span>{currentLevel.name}</span>
              <span>{nextLevel.name}</span>
            </div>
                        <div className="relative h-2 w-full overflow-hidden rounded-full bg-gray-200">
                            <div
                                className="h-full transition-all"
                                style={{
                                    width: `${progressToNext}%`,
                                    background:
                                        "linear-gradient(to right, #9333ea, #2563eb)",
                                }}
                            />
                        </div>
            <p className="text-xs text-gray-500 mt-1 text-center">
              {Math.round(progressToNext)}% 完成
            </p>
          </div>
        )}

        <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm font-medium text-gray-700 mb-3">
                        贡献记录与徽章
                    </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.entries(badgeSystems).map(([key, system]) => {
                            const unlockedBadge = getUnlockedBadge(
                                system.badges,
                                system.count
                            );
              const Icon = unlockedBadge?.icon || Trophy;
              
              return (
                <div 
                  key={key} 
                  className="text-center p-4 rounded-xl border-2 hover:shadow-lg transition-all hover:scale-105"
                  style={{
                    background: unlockedBadge 
                                            ? "linear-gradient(135deg, #faf5ff 0%, #f3e8ff 50%, #faf5ff 100%)"
                                            : "linear-gradient(135deg, #f9fafb 0%, #f3f4f6 50%, #f9fafb 100%)",
                                        borderColor: "#a855f7",
                  }}
                >
                  <div className="flex flex-col items-center gap-2">
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
                      style={{
                        background: unlockedBadge 
                          ? unlockedBadge.bgGradient 
                                                    : "linear-gradient(to bottom right, #e5e7eb, #d1d5db)",
                                            }}
                                        >
                                            <Icon
                                                className={`w-6 h-6 ${
                                                    unlockedBadge
                                                        ? "text-white"
                                                        : "text-gray-400"
                                                }`}
                                            />
                    </div>
                    <div>
                                            <p className="text-2xl font-bold text-gray-900">
                                                {system.count}
                                            </p>
                                            <p className="text-xs text-gray-500">
                                                {system.title}
                                            </p>
            </div>
                    {unlockedBadge && (
                      <Badge 
                        className="text-xs font-semibold text-white shadow-sm"
                        style={{
                                                    background: `linear-gradient(to right, ${unlockedBadge.badgeGradient})`,
                        }}
                      >
                                                {unlockedBadge.tier} ·{" "}
                                                {unlockedBadge.name}
                      </Badge>
                    )}
            </div>
            </div>
              );
            })}
          </div>
        </div>
      </Card>

      {/* Level Benefits */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">积分等级与特权</h3>
        <p className="text-sm text-gray-600 mb-6">
          完成社区贡献任务即可获得积分，解锁更多高级功能
        </p>
        
        <div className="space-y-3">
          {levels.map((level, index) => {
            const isUnlocked = contributionScore >= level.minScore;
            const isCurrent = level.name === currentLevel.name;
            
            return (
              <div 
                key={level.name}
                className={`p-4 rounded-lg border-2 transition-all ${
                  isCurrent 
                                        ? "border-purple-500 bg-purple-50"
                    : isUnlocked 
                                        ? "border-green-200 bg-green-50"
                                        : "border-gray-200 bg-gray-50"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center shadow-sm"
                      style={{
                        backgroundColor: 
                                                    level.color === "cyan"
                                                        ? "#0891b2"
                                                        : level.color ===
                                                          "purple"
                                                        ? "#9333ea"
                                                        : level.color ===
                                                          "yellow"
                                                        ? "#eab308"
                                                        : level.color === "gray"
                                                        ? "#6b7280"
                                                        : level.color ===
                                                          "orange"
                                                        ? "#c2410c"
                                                        : "#334155",
                      }}
                    >
                      <span 
                        className="text-xs font-bold drop-shadow"
                                                style={{
                                                    color:
                                                        level.color === "yellow"
                                                            ? "#111827"
                                                            : "#ffffff",
                                                }}
                      >
                        Lv.{index + 1}
                      </span>
                    </div>
                    <div>
                                            <h4
                                                className={`font-medium ${
                                                    isCurrent
                                                        ? "text-purple-700"
                                                        : "text-gray-900"
                                                }`}
                                            >
                        {level.name}
                      </h4>
                      <p className="text-xs text-gray-500">
                                                {level.minScore} -{" "}
                                                {!isFinite(level.maxScore)
                                                    ? "∞"
                                                    : level.maxScore}{" "}
                                                分
                      </p>
                    </div>
                  </div>
                  <div>
                    {isUnlocked ? (
                      <Badge 
                        className="text-white font-semibold shadow-md"
                        style={{
                                                    background:
                                                        "linear-gradient(to right, #10b981, #059669)",
                        }}
                      >
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        已解锁
                      </Badge>
                    ) : (
                                            <Badge
                                                variant="outline"
                                                className="text-gray-500 font-semibold shadow-md"
                                            >
                        <AlertCircle className="w-3 h-3 mr-1" />
                        未解锁
                      </Badge>
                    )}
                  </div>
                </div>
                
                <div className="ml-10">
                                    <p className="text-sm text-gray-600 mb-2">
                                        🎁 解锁特权：
                                    </p>
                  <ul className="space-y-1">
                    {level.unlocked.map((feature, idx) => (
                                            <li
                                                key={idx}
                                                className="text-sm flex items-center gap-2"
                                            >
                                                <span
                                                    className={
                                                        isUnlocked
                                                            ? "text-green-600"
                                                            : "text-gray-400"
                                                    }
                                                >
                                                    {isUnlocked ? "✓" : "○"}
                        </span>
                                                <span
                                                    className={
                                                        isUnlocked
                                                            ? "text-gray-700"
                                                            : "text-gray-400"
                                                    }
                                                >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-900 mb-2">
                        💡 如何获得积分？
                    </p>
          <ul className="text-sm text-blue-800 space-y-1">
                        <li>
                            • 每日登录打卡：
                            <span className="font-medium">+5 分</span>
                        </li>
                        <li>
                            • 完成课程评价：
                            <span className="font-medium">+8 分</span>
                        </li>
                        <li>
                            • 分享学习心得：
                            <span className="font-medium">+10 分</span>
                        </li>
                        <li>
                            • 帮助同学答疑：
                            <span className="font-medium">+10 分</span>
                        </li>
                        <li>
                            • 参与平台改进：
                            <span className="font-medium">+15 分</span>
                        </li>
          </ul>
        </div>
      </Card>

      {/* Badge Details */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">徽章成就系统</h3>
        <p className="text-sm text-gray-600 mb-6">
          通过完成各类贡献任务解锁专属徽章，展示你在社区的影响力
        </p>
        
        <div className="space-y-8">
          {Object.entries(badgeSystems).map(([key, system]) => {
                        const currentBadge = getUnlockedBadge(
                            system.badges,
                            system.count
                        );
            
            return (
              <div key={key}>
                <div className="flex items-center justify-between mb-4">
                                    <h4 className="font-medium text-gray-900">
                                        {system.title}
                                    </h4>
                  <span className="text-sm text-gray-500">
                                        当前进度:{" "}
                                        <span className="font-bold text-purple-600">
                                            {system.count}
                                        </span>
                  </span>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {system.badges.map((badge, index) => {
                                        const isUnlocked =
                                            system.count >= badge.threshold;
                                        const isCurrent =
                                            currentBadge?.name === badge.name;
                    const BadgeIcon = badge.icon;
                    
                    return (
                      <div
                        key={index}
                        className={`relative p-4 rounded-xl border-2 transition-all ${
                          isCurrent
                                                        ? "border-purple-500 bg-purple-50 shadow-lg scale-105"
                            : isUnlocked
                                                        ? "border-green-300 bg-green-50"
                                                        : "border-gray-200 bg-gray-50 opacity-60"
                        }`}
                      >
                        {/* 徽章图标 */}
                        <div className="flex justify-center mb-3">
                          <div
                                                        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-xl transform ${
                                                            isCurrent
                                                                ? "scale-110"
                                                                : ""
                                                        }`}
                            style={{
                                                            background:
                                                                isUnlocked
                                ? badge.bgGradient 
                                                                    : "linear-gradient(to bottom right, #e5e7eb, #d1d5db)",
                                                        }}
                                                    >
                                                        <BadgeIcon
                                                            className={`w-8 h-8 ${
                                                                isUnlocked
                                                                    ? "text-white"
                                                                    : "text-gray-400"
                                                            }`}
                                                        />
                          </div>
                        </div>
                        
                        {/* 徽章信息 */}
                        <div className="text-center space-y-2">
                          <div>
                            <Badge
                                                            variant={
                                                                isUnlocked
                                                                    ? "default"
                                                                    : "outline"
                                                            }
                              className={`text-xs font-semibold mb-1 ${
                                                                isUnlocked
                                                                    ? "text-white"
                                                                    : "text-gray-500"
                                                            }`}
                                                            style={
                                                                isUnlocked
                                                                    ? {
                                                                          background: `linear-gradient(to right, ${badge.badgeGradient})`,
                                                                      }
                                                                    : {}
                                                            }
                            >
                              {badge.tier}
                            </Badge>
                                                        <h5
                                                            className={`font-bold ${
                                                                isCurrent
                                                                    ? "text-purple-700"
                                                                    : "text-gray-900"
                                                            }`}
                                                        >
                              {badge.name}
                            </h5>
                          </div>
                          
                                                    <p
                                                        className={`text-xs italic ${
                                                            isUnlocked
                                                                ? "text-gray-600"
                                                                : "text-gray-400"
                                                        }`}
                                                    >
                            "{badge.description}"
                          </p>
                          
                          <div className="pt-2 border-t">
                            <p className="text-xs text-gray-500">
                                                            解锁条件:{" "}
                                                            <span className="font-medium">
                                                                ≥{" "}
                                                                {
                                                                    badge.threshold
                                                                }{" "}
                                                                次
                                                            </span>
                            </p>
                            {!isUnlocked && (
                              <div className="mt-2">
                                <Progress 
                                                                    value={
                                                                        (system.count /
                                                                            badge.threshold) *
                                                                        100
                                                                    }
                                  className="h-1"
                                />
                                <p className="text-xs text-gray-400 mt-1">
                                                                    还需{" "}
                                                                    {badge.threshold -
                                                                        system.count}{" "}
                                                                    次
                                </p>
                              </div>
                            )}
                            {isUnlocked && (
                              <div className="mt-2 flex items-center justify-center gap-1 text-green-600">
                                <CheckCircle2 className="w-3 h-3" />
                                                                <span className="text-xs font-medium">
                                                                    已解锁
                                                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        {/* 当前徽章高亮标记 */}
                        {isCurrent && (
                          <div className="absolute -top-2 -right-2">
                            <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center shadow-lg">
                              <Trophy className="w-3 h-3 text-white" />
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Profile Form */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-6">学习目标设置</h3>
        
        <div className="space-y-6">
          {/* Degree */}
          <div className="space-y-2">
            <Label>专业</Label>
            <Select 
              value={formData.degree} 
                            onValueChange={(v: string) =>
                                setFormData({ ...formData, degree: v })
                            }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Bachelor of Computer Science">
                  Bachelor of Computer Science
                </SelectItem>
                <SelectItem value="Bachelor of Information Technology">
                  Bachelor of Information Technology
                </SelectItem>
                <SelectItem value="Bachelor of Engineering">
                  Bachelor of Engineering
                </SelectItem>
                <SelectItem value="Bachelor of Science">
                  Bachelor of Science
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Start Year and Current Year */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>入学年份</Label>
              <Select 
                                value={formData.startYear?.toString() || "2024"}
                                onValueChange={(v: string) =>
                                    setFormData({
                                        ...formData,
                                        startYear: parseInt(v),
                                    })
                                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2022">2022</SelectItem>
                  <SelectItem value="2023">2023</SelectItem>
                  <SelectItem value="2024">2024</SelectItem>
                  <SelectItem value="2025">2025</SelectItem>
                  <SelectItem value="2026">2026</SelectItem>
                  <SelectItem value="2027">2027</SelectItem>
                  <SelectItem value="2028">2028</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>当前年级</Label>
              <Select 
                                value={formData.currentYear || "Year 1"}
                                onValueChange={(v: string) =>
                                    setFormData({ ...formData, currentYear: v })
                                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                                    <SelectItem value="Year 1">
                                        Year 1 (第一年)
                                    </SelectItem>
                                    <SelectItem value="Year 2">
                                        Year 2 (第二年)
                                    </SelectItem>
                                    <SelectItem value="Year 3">
                                        Year 3 (第三年)
                                    </SelectItem>
                                    <SelectItem value="Year 4+">
                                        Year 4+ (延期)
                                    </SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Graduation Semester */}
          <div className="space-y-2">
            <Label>目标毕业学期</Label>
            <Select 
                            value={formData.gradSemester || "2025-S2"}
                            onValueChange={(v: string) =>
                                setFormData({ ...formData, gradSemester: v })
                            }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2022-S1">2022-S1</SelectItem>
                <SelectItem value="2022-S2">2022-S2</SelectItem>
                <SelectItem value="2023-S1">2023-S1</SelectItem>
                <SelectItem value="2023-S2">2023-S2</SelectItem>
                <SelectItem value="2024-S1">2024-S1</SelectItem>
                <SelectItem value="2024-S2">2024-S2</SelectItem>
                <SelectItem value="2025-S1">2025-S1</SelectItem>
                <SelectItem value="2025-S2">2025-S2</SelectItem>
                <SelectItem value="2026-S1">2026-S1</SelectItem>
                <SelectItem value="2026-S2">2026-S2</SelectItem>
                <SelectItem value="2027-S1">2027-S1</SelectItem>
                <SelectItem value="2027-S2">2027-S2</SelectItem>
                <SelectItem value="2028-S1">2028-S1</SelectItem>
                <SelectItem value="2028-S2">2028-S2</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Weekly Capacity */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label>每周可学习小时数</Label>
                            <span className="text-base font-semibold text-purple-600">
                                {formData.weeklyCapacity || 55}h
                            </span>
            </div>
            <input
              type="range"
              min="30"
              max="80"
              step="5"
              value={formData.weeklyCapacity || 55}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    weeklyCapacity: parseInt(e.target.value),
                                })
                            }
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600 hover:accent-purple-700 transition-all"
              style={{
                                background: `linear-gradient(to right, #9333ea 0%, #9333ea ${
                                    (((formData.weeklyCapacity || 55) - 30) /
                                        50) *
                                    100
                                }%, #e5e7eb ${
                                    (((formData.weeklyCapacity || 55) - 30) /
                                        50) *
                                    100
                                }%, #e5e7eb 100%)`,
              }}
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>30h</span>
              <span>80h</span>
            </div>
          </div>

                    {/* Theory vs Practice - Using slider to match OnboardingSurvey */}
                    <div className="space-y-3">
                        <div className="flex items-center justify-between">
                            <Label>理论 vs 实践偏好</Label>
                            <span className="text-base font-semibold text-purple-600">
                                {formData.theoryVsPractice < 40
                                    ? "偏理论"
                                    : formData.theoryVsPractice > 60
                                    ? "偏实践"
                                    : "平衡"}
                            </span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            step="10"
                            value={formData.theoryVsPractice ?? 50}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    theoryVsPractice: parseInt(e.target.value),
                                })
                            }
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600 hover:accent-purple-700 transition-all"
                            style={{
                                background: `linear-gradient(to right, #9333ea 0%, #9333ea ${
                                    formData.theoryVsPractice ?? 50
                                }%, #e5e7eb ${
                                    formData.theoryVsPractice ?? 50
                                }%, #e5e7eb 100%)`,
                            }}
                        />
                        <div className="flex justify-between text-xs text-gray-500">
                            <span>📖 理论</span>
                            <span>💻 实践</span>
                        </div>
          </div>

          {/* Workload Capacity and Team Project Attitude */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>工作承受能力</Label>
              <Select 
                                value={formData.workloadTolerance || "medium"}
                                onValueChange={(v: string) =>
                                    setFormData({
                                        ...formData,
                                        workloadTolerance: v,
                                    })
                                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                                    <SelectItem value="low">
                                        轻度 (Low) - 兼职工作/其他承诺较多
                                    </SelectItem>
                                    <SelectItem value="medium">
                                        中等 (Medium) - 标准全日制学习
                                    </SelectItem>
                                    <SelectItem value="high">
                                        高强度 (High) - 能够承受高强度学习
                                    </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>组队项目态度</Label>
              <Select 
                                value={
                                    formData.groupworkPreference || "neutral"
                                }
                                onValueChange={(v: string) =>
                                    setFormData({
                                        ...formData,
                                        groupworkPreference: v,
                                    })
                                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="avoid">避免</SelectItem>
                                    <SelectItem value="neutral">
                                        无所谓
                                    </SelectItem>
                  <SelectItem value="prefer">喜欢</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Interest Areas */}
          <div className="space-y-3">
            <Label>兴趣领域 (可多选)</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              <label className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-gray-50">
                <input 
                  type="checkbox" 
                  className="rounded"
                                    checked={
                                        formData.interestAreas?.includes(
                                            "web-development"
                                        ) || false
                                    }
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                        const areas =
                                            formData.interestAreas || [];
                    setFormData({
                      ...formData,
                      interestAreas: e.target.checked 
                                                ? [...areas, "web-development"]
                                                : areas.filter(
                                                      (a: string) =>
                                                          a !==
                                                          "web-development"
                                                  ),
                    });
                  }}
                />
                                <span className="text-sm text-gray-700">
                                    Web Development
                                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-gray-50">
                <input 
                  type="checkbox" 
                  className="rounded"
                                    checked={
                                        formData.interestAreas?.includes(
                                            "mobile-apps"
                                        ) || false
                                    }
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                        const areas =
                                            formData.interestAreas || [];
                    setFormData({
                      ...formData,
                      interestAreas: e.target.checked 
                                                ? [...areas, "mobile-apps"]
                                                : areas.filter(
                                                      (a: string) =>
                                                          a !== "mobile-apps"
                                                  ),
                    });
                  }}
                />
                                <span className="text-sm text-gray-700">
                                    Mobile Apps
                                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-gray-50">
                <input 
                  type="checkbox" 
                  className="rounded"
                                    checked={
                                        formData.interestAreas?.includes(
                                            "machine-learning"
                                        ) || false
                                    }
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                        const areas =
                                            formData.interestAreas || [];
                    setFormData({
                      ...formData,
                      interestAreas: e.target.checked 
                                                ? [...areas, "machine-learning"]
                                                : areas.filter(
                                                      (a: string) =>
                                                          a !==
                                                          "machine-learning"
                                                  ),
                    });
                  }}
                />
                                <span className="text-sm text-gray-700">
                                    Machine Learning
                                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-gray-50">
                <input 
                  type="checkbox" 
                  className="rounded"
                                    checked={
                                        formData.interestAreas?.includes(
                                            "data-science"
                                        ) || false
                                    }
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                        const areas =
                                            formData.interestAreas || [];
                    setFormData({
                      ...formData,
                      interestAreas: e.target.checked 
                                                ? [...areas, "data-science"]
                                                : areas.filter(
                                                      (a: string) =>
                                                          a !== "data-science"
                                                  ),
                    });
                  }}
                />
                                <span className="text-sm text-gray-700">
                                    Data Science
                                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-gray-50">
                <input 
                  type="checkbox" 
                  className="rounded"
                                    checked={
                                        formData.interestAreas?.includes(
                                            "cybersecurity"
                                        ) || false
                                    }
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                        const areas =
                                            formData.interestAreas || [];
                    setFormData({
                      ...formData,
                      interestAreas: e.target.checked 
                                                ? [...areas, "cybersecurity"]
                                                : areas.filter(
                                                      (a: string) =>
                                                          a !== "cybersecurity"
                                                  ),
                    });
                  }}
                />
                                <span className="text-sm text-gray-700">
                                    Cybersecurity
                                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-gray-50">
                <input 
                  type="checkbox" 
                  className="rounded"
                                    checked={
                                        formData.interestAreas?.includes(
                                            "cloud-computing"
                                        ) || false
                                    }
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                        const areas =
                                            formData.interestAreas || [];
                    setFormData({
                      ...formData,
                      interestAreas: e.target.checked 
                                                ? [...areas, "cloud-computing"]
                                                : areas.filter(
                                                      (a: string) =>
                                                          a !==
                                                          "cloud-computing"
                                                  ),
                    });
                  }}
                />
                                <span className="text-sm text-gray-700">
                                    Cloud Computing
                                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-gray-50">
                <input 
                  type="checkbox" 
                  className="rounded"
                                    checked={
                                        formData.interestAreas?.includes(
                                            "game-development"
                                        ) || false
                                    }
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                        const areas =
                                            formData.interestAreas || [];
                    setFormData({
                      ...formData,
                      interestAreas: e.target.checked 
                                                ? [...areas, "game-development"]
                                                : areas.filter(
                                                      (a: string) =>
                                                          a !==
                                                          "game-development"
                                                  ),
                    });
                  }}
                />
                                <span className="text-sm text-gray-700">
                                    Game Development
                                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-gray-50">
                <input 
                  type="checkbox" 
                  className="rounded"
                                    checked={
                                        formData.interestAreas?.includes(
                                            "ui-ux-design"
                                        ) || false
                                    }
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                        const areas =
                                            formData.interestAreas || [];
                    setFormData({
                      ...formData,
                      interestAreas: e.target.checked 
                                                ? [...areas, "ui-ux-design"]
                                                : areas.filter(
                                                      (a: string) =>
                                                          a !== "ui-ux-design"
                                                  ),
                    });
                  }}
                />
                                <span className="text-sm text-gray-700">
                                    UI/UX Design
                                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-gray-50">
                <input 
                  type="checkbox" 
                  className="rounded"
                                    checked={
                                        formData.interestAreas?.includes(
                                            "algorithms"
                                        ) || false
                                    }
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                        const areas =
                                            formData.interestAreas || [];
                    setFormData({
                      ...formData,
                      interestAreas: e.target.checked 
                                                ? [...areas, "algorithms"]
                                                : areas.filter(
                                                      (a: string) =>
                                                          a !== "algorithms"
                                                  ),
                    });
                  }}
                />
                                <span className="text-sm text-gray-700">
                                    Algorithms
                                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-gray-50">
                <input 
                  type="checkbox" 
                  className="rounded"
                                    checked={
                                        formData.interestAreas?.includes(
                                            "systems-programming"
                                        ) || false
                                    }
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                        const areas =
                                            formData.interestAreas || [];
                    setFormData({
                      ...formData,
                      interestAreas: e.target.checked 
                                                ? [
                                                      ...areas,
                                                      "systems-programming",
                                                  ]
                                                : areas.filter(
                                                      (a: string) =>
                                                          a !==
                                                          "systems-programming"
                                                  ),
                    });
                  }}
                />
                                <span className="text-sm text-gray-700">
                                    Systems Programming
                                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-gray-50">
                <input 
                  type="checkbox" 
                  className="rounded"
                                    checked={
                                        formData.interestAreas?.includes(
                                            "databases"
                                        ) || false
                                    }
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                        const areas =
                                            formData.interestAreas || [];
                    setFormData({
                      ...formData,
                      interestAreas: e.target.checked 
                                                ? [...areas, "databases"]
                                                : areas.filter(
                                                      (a: string) =>
                                                          a !== "databases"
                                                  ),
                    });
                  }}
                />
                                <span className="text-sm text-gray-700">
                                    Databases
                                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-2 rounded hover:bg-gray-50">
                <input 
                  type="checkbox" 
                  className="rounded"
                                    checked={
                                        formData.interestAreas?.includes(
                                            "networks"
                                        ) || false
                                    }
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                        const areas =
                                            formData.interestAreas || [];
                    setFormData({
                      ...formData,
                      interestAreas: e.target.checked 
                                                ? [...areas, "networks"]
                                                : areas.filter(
                                                      (a: string) =>
                                                          a !== "networks"
                                                  ),
                    });
                  }}
                />
                                <span className="text-sm text-gray-700">
                                    Networks
                                </span>
              </label>
            </div>
          </div>

          {/* Completed Core Courses */}
          <div className="space-y-3">
            <Label>已完成的核心课程 (可多选)</Label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
              <label className="flex items-center gap-2 cursor-pointer p-3 rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-purple-300 transition-all">
                <input 
                  type="checkbox" 
                  className="rounded"
                                    checked={
                                        formData.completedCoreCourses?.includes(
                                            "CSSE1001"
                                        ) || false
                                    }
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                        const courses =
                                            formData.completedCoreCourses || [];
                    setFormData({
                      ...formData,
                                            completedCoreCourses: e.target
                                                .checked
                                                ? [...courses, "CSSE1001"]
                                                : courses.filter(
                                                      (c: string) =>
                                                          c !== "CSSE1001"
                                                  ),
                    });
                  }}
                />
                                <span className="text-sm font-medium text-gray-700">
                                    CSSE1001
                                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-3 rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-purple-300 transition-all">
                <input 
                  type="checkbox" 
                  className="rounded"
                                    checked={
                                        formData.completedCoreCourses?.includes(
                                            "MATH1051"
                                        ) || false
                                    }
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                        const courses =
                                            formData.completedCoreCourses || [];
                    setFormData({
                      ...formData,
                                            completedCoreCourses: e.target
                                                .checked
                                                ? [...courses, "MATH1051"]
                                                : courses.filter(
                                                      (c: string) =>
                                                          c !== "MATH1051"
                                                  ),
                    });
                  }}
                />
                                <span className="text-sm font-medium text-gray-700">
                                    MATH1051
                                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-3 rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-purple-300 transition-all">
                <input 
                  type="checkbox" 
                  className="rounded"
                                    checked={
                                        formData.completedCoreCourses?.includes(
                                            "INFS1200"
                                        ) || false
                                    }
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                        const courses =
                                            formData.completedCoreCourses || [];
                    setFormData({
                      ...formData,
                                            completedCoreCourses: e.target
                                                .checked
                                                ? [...courses, "INFS1200"]
                                                : courses.filter(
                                                      (c: string) =>
                                                          c !== "INFS1200"
                                                  ),
                    });
                  }}
                />
                                <span className="text-sm font-medium text-gray-700">
                                    INFS1200
                                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-3 rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-purple-300 transition-all">
                <input 
                  type="checkbox" 
                  className="rounded"
                                    checked={
                                        formData.completedCoreCourses?.includes(
                                            "CSSE2010"
                                        ) || false
                                    }
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                        const courses =
                                            formData.completedCoreCourses || [];
                    setFormData({
                      ...formData,
                                            completedCoreCourses: e.target
                                                .checked
                                                ? [...courses, "CSSE2010"]
                                                : courses.filter(
                                                      (c: string) =>
                                                          c !== "CSSE2010"
                                                  ),
                    });
                  }}
                />
                                <span className="text-sm font-medium text-gray-700">
                                    CSSE2010
                                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer p-3 rounded-lg border border-gray-200 hover:bg-gray-50 hover:border-purple-300 transition-all">
                <input 
                  type="checkbox" 
                  className="rounded"
                                    checked={
                                        formData.completedCoreCourses?.includes(
                                            "MATH1061"
                                        ) || false
                                    }
                                    onChange={(
                                        e: React.ChangeEvent<HTMLInputElement>
                                    ) => {
                                        const courses =
                                            formData.completedCoreCourses || [];
                    setFormData({
                      ...formData,
                                            completedCoreCourses: e.target
                                                .checked
                                                ? [...courses, "MATH1061"]
                                                : courses.filter(
                                                      (c: string) =>
                                                          c !== "MATH1061"
                                                  ),
                    });
                  }}
                />
                                <span className="text-sm font-medium text-gray-700">
                                    MATH1061
                                </span>
              </label>
            </div>
            <p className="text-xs text-gray-500 mt-2">
                            已选择 {formData.completedCoreCourses?.length || 0}{" "}
                            门课程
            </p>
          </div>

          {/* Additional Options */}
          <div className="space-y-3">
            <Label className="text-base">特殊计划</Label>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded" />
                                <span className="text-sm text-gray-700">
                                    计划实习/Gap Year
                                </span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded" />
                                <span className="text-sm text-gray-700">
                                    计划海外交换
                                </span>
              </label>
            </div>
          </div>

          {/* Save Button */}
                    <div className="pt-4 flex justify-end pr-2">
                        <Button
                            onClick={handleSave}
                            className="text-white px-8"
                            style={{
                                background:
                                    "linear-gradient(to right, #9333ea, #2563eb)",
                            }}
                        >
              <Save className="w-4 h-4 mr-2" />
              保存设置
            </Button>
          </div>
        </div>
      </Card>

      {/* Account Info */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">账户信息</h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">邮箱</span>
            <span className="text-gray-900">{profile.email}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">学号</span>
                        <span className="text-gray-900">
                            {profile.studentId}
                        </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">登录方式</span>
            <Badge variant="outline">UQ SSO</Badge>
          </div>
        </div>
        
        {onLogout && (
          <div className="mt-6 pt-6 border-t">
            <Button 
              variant="outline" 
              onClick={onLogout}
              className="w-full text-red-600 border-red-200 hover:bg-red-50"
            >
              <LogOut className="w-4 h-4 mr-2" />
              登出账户
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}
