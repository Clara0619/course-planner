import { useMemo } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  Sparkles, 
  TrendingUp, 
  Target, 
  Clock, 
  Heart,
  AlertCircle,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { mockCourses } from '../lib/mockData';

interface SmartRecommendationsProps {
  userProfile: any;
}

export function SmartRecommendations({ userProfile }: SmartRecommendationsProps) {
  // Generate personalized recommendations based on user profile
  const recommendations = useMemo(() => {
    const completed = userProfile.completedCourses || [];
    const interests = userProfile.interests || [];
    const workloadTolerance = userProfile.workloadTolerance || 'medium';
    const theoryPractice = userProfile.theoryVsPractice || 50;
    const groupworkPref = userProfile.groupworkPreference || 'neutral';

    // Filter available courses
    let available = mockCourses.filter(course => {
      // Not completed
      if (completed.includes(course.code)) return false;
      
      // Prerequisites met
      const prereqsMet = course.prerequisites.every(prereq => 
        completed.includes(prereq)
      );
      if (!prereqsMet) return false;

      return true;
    });

    // Score each course
    const scored = available.map(course => {
      let score = 0;
      let reasons = [];

      // Interest match
      const matchingInterests = course.skills.filter(skill => 
        interests.some((interest: string) => 
          skill.toLowerCase().includes(interest.toLowerCase()) ||
          interest.toLowerCase().includes(skill.toLowerCase())
        )
      );
      if (matchingInterests.length > 0) {
        score += matchingInterests.length * 20;
        reasons.push(`匹配 ${matchingInterests.length} 个兴趣方向`);
      }

      // Workload tolerance
      const weeklyHours = course.peerData.weeklyHours / 13; // per week
      if (workloadTolerance === 'low' && weeklyHours < 15) {
        score += 15;
        reasons.push('工作量适中');
      } else if (workloadTolerance === 'high' && weeklyHours > 20) {
        score += 15;
        reasons.push('挑战性强');
      } else if (workloadTolerance === 'medium' && weeklyHours >= 15 && weeklyHours <= 25) {
        score += 15;
        reasons.push('工作量平衡');
      }

      // Theory vs Practice preference
      const coursePractice = 100 - course.peerData.theoryPracticeRatio;
      const preferenceDiff = Math.abs(theoryPractice - coursePractice);
      if (preferenceDiff < 20) {
        score += 20;
        reasons.push(theoryPractice > 50 ? '实践导向' : '理论扎实');
      }

      // Groupwork preference
      if (groupworkPref === 'avoid' && course.peerData.groupworkIntensity <= 2) {
        score += 10;
        reasons.push('个人项目为主');
      } else if (groupworkPref === 'prefer' && course.peerData.groupworkIntensity >= 4) {
        score += 10;
        reasons.push('团队协作机会');
      }

      // Career impact
      if (course.impactIndex && course.impactIndex > 60) {
        score += 25;
        reasons.push(`${course.impactIndex}% 就业成功率`);
      }

      // High peer rating
      if (course.peerData.sampleSize > 30) {
        score += 10;
        reasons.push('口碑优秀');
      }

      return {
        ...course,
        recommendScore: score,
        recommendReasons: reasons
      };
    });

    // Sort by score and return top recommendations
    return scored
      .sort((a, b) => b.recommendScore - a.recommendScore)
      .slice(0, 12);
  }, [userProfile]);

  // Top 3 high priority recommendations
  const topPicks = recommendations.slice(0, 3);
  
  // Next best courses
  const nextBest = recommendations.slice(3, 8);

  // Courses to consider
  const toConsider = recommendations.slice(8, 12);

  const getMatchPercentage = (score: number) => {
    return Math.min(100, Math.round((score / 100) * 100));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center">
            <Sparkles className="w-10 h-10 text-white" />
          </div>
        </div>
        <div>
          <h2 className="text-gray-900">个性化课程推荐</h2>
          <p className="text-gray-600 mt-2">
            基于你的兴趣、学习偏好和职业目标智能推荐
          </p>
        </div>
      </div>

      {/* User Preferences Summary */}
      <Card className="p-6 bg-gradient-to-r from-purple-50 to-blue-50">
        <h3 className="text-gray-900 mb-4">你的学习画像</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="space-y-1">
            <p className="text-xs text-gray-600">专业</p>
            <p className="text-sm text-gray-900">{userProfile.degree?.split('of ')[1] || '未设置'}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-gray-600">工作量偏好</p>
            <p className="text-sm text-gray-900">
              {userProfile.workloadTolerance === 'low' ? '轻松' : 
               userProfile.workloadTolerance === 'high' ? '高强度' : '中等'}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-gray-600">课程类型</p>
            <p className="text-sm text-gray-900">
              {userProfile.theoryVsPractice < 40 ? '偏理论' : 
               userProfile.theoryVsPractice > 60 ? '偏实践' : '均衡'}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-gray-600">兴趣方向</p>
            <p className="text-sm text-gray-900">
              {userProfile.interests?.length || 0} 个领域
            </p>
          </div>
        </div>
      </Card>

      {/* Top Picks */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-purple-600" />
          <h3 className="text-gray-900">🎯 强烈推荐</h3>
          <Badge className="bg-purple-600 text-white">TOP 3</Badge>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {topPicks.map((course, idx) => (
            <Card key={course.code} className="p-5 hover:shadow-lg transition-shadow relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-bl-3xl flex items-center justify-center">
                <span className="text-white text-xl">#{idx + 1}</span>
              </div>
              
              <div className="space-y-3">
                <div>
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 pr-12">
                      <h4 className="text-gray-900">{course.code}</h4>
                      <p className="text-sm text-gray-600 line-clamp-2">{course.name}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-3">
                    <Progress 
                      value={getMatchPercentage(course.recommendScore)} 
                      className="h-2 flex-1"
                    />
                    <span className="text-sm text-purple-600">
                      {getMatchPercentage(course.recommendScore)}% 匹配
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  {course.recommendReasons.slice(0, 3).map((reason: string, i: number) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-600">
                      <CheckCircle2 className="w-3 h-3 text-green-600" />
                      <span>{reason}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-3 border-t flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>{course.peerData.weeklyHours}h/学期</span>
                  </div>
                  <Badge variant="outline">{course.credits} 学分</Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Next Best */}
      {nextBest.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-600" />
            <h3 className="text-gray-900">值得考虑</h3>
          </div>
          <div className="space-y-3">
            {nextBest.map((course) => (
              <Card key={course.code} className="p-4 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h4 className="text-gray-900">{course.code}</h4>
                          <Badge variant="outline" className="text-xs">
                            {course.credits} 学分
                          </Badge>
                          <div className="flex items-center gap-1 text-xs text-purple-600">
                            <Sparkles className="w-3 h-3" />
                            {getMatchPercentage(course.recommendScore)}% 匹配
                          </div>
                        </div>
                        <p className="text-sm text-gray-600">{course.name}</p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mt-2">
                      {course.recommendReasons.slice(0, 4).map((reason: string, i: number) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {reason}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <Button variant="ghost" size="sm">
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* To Consider */}
      {toConsider.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-gray-600" />
            <h3 className="text-gray-900">其他选择</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {toConsider.map((course) => (
              <Card key={course.code} className="p-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm">{course.code}</h4>
                      <span className="text-xs text-purple-600">
                        {getMatchPercentage(course.recommendScore)}%
                      </span>
                    </div>
                    <p className="text-xs text-gray-600 line-clamp-1">{course.name}</p>
                    <div className="flex items-center gap-2 mt-2 text-xs text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>{course.peerData.weeklyHours}h</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Tips */}
      <Card className="p-4 bg-blue-50 border-blue-200">
        <div className="flex gap-3">
          <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-blue-900">
            <p className="mb-1">💡 推荐提示</p>
            <ul className="space-y-1 text-blue-800 text-xs ml-4 list-disc">
              <li>推荐算法基于你的学习偏好、已完成课程和职业目标</li>
              <li>匹配度越高，课程越符合你的个人画像</li>
              <li>建议结合先修要求和学期规划做最终决定</li>
              <li>在"个人设置"中更新偏好可获得更精准的推荐</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
