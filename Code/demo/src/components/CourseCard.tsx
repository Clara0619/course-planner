import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { 
  Clock, 
  FileText, 
  BookOpen, 
  Users, 
  ChevronDown, 
  ChevronUp,
  Star,
  AlertCircle,
  CheckCircle2,
  TrendingUp
} from 'lucide-react';
import { WorkloadTagWidget } from './WorkloadTagWidget';
import { AssessmentVisualization } from './AssessmentVisualization';
import type { Course } from '../lib/mockData';

interface CourseCardProps {
  course: Course;
  isCompleted?: boolean;
}

export function CourseCard({ course, isCompleted }: CourseCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showTagWidget, setShowTagWidget] = useState(false);

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow">
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h3 className="text-gray-900">{course.code}</h3>
              {isCompleted && (
                <Badge variant="secondary" className="bg-green-100 text-green-700">
                  <CheckCircle2 className="w-3 h-3 mr-1" />
                  已完成
                </Badge>
              )}
              <Badge variant="outline">{course.credits} 学分</Badge>
            </div>
            <p className="text-gray-700 mb-2">{course.name}</p>
            <p className="text-sm text-gray-600">{course.description}</p>
          </div>
        </div>

        {/* Official vs Peer Data Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
          {/* Official Data */}
          <div className="space-y-2">
            <p className="text-sm text-gray-700">📋 官方数据</p>
            <div className="space-y-1 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">学分</span>
                <span className="text-gray-900">{course.credits}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">开设学期</span>
                <span className="text-gray-900">{course.offeringSemesters.join(', ')}</span>
              </div>
              {course.prerequisites.length > 0 && (
                <div className="flex items-start justify-between">
                  <span className="text-gray-600">先修</span>
                  <span className="text-gray-900 text-right">
                    {course.prerequisites.join(', ')}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Peer Data */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-700">👥 学长反馈</p>
              <Badge variant="secondary" className="text-xs">
                n={course.peerData.sampleSize}
              </Badge>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">周学时</span>
                <span className="ml-auto text-sm">{course.peerData.weeklyHours}h</span>
                <Progress value={course.peerData.weeklyHours * 2.5} className="w-16 h-2" />
              </div>
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">作业密度</span>
                <div className="ml-auto flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3 h-3 ${i < course.peerData.assignmentDensity ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">组工强度</span>
                <div className="ml-auto flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-3 h-3 ${i < course.peerData.groupworkIntensity ? 'fill-blue-400 text-blue-400' : 'text-gray-300'}`}
                    />
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">理论/实践</span>
                <span className="ml-auto text-sm">
                  {course.peerData.theoryPracticeRatio}%/{100 - course.peerData.theoryPracticeRatio}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Credibility Badge */}
        {course.peerData.sampleSize < 5 && (
          <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <p className="text-sm text-amber-700">
              样本过少 (n={course.peerData.sampleSize})，数据可能不够准确
            </p>
          </div>
        )}

        {/* Impact Index (if available) */}
        {course.impactIndex && (
          <div className="flex items-center gap-2 p-3 bg-purple-50 border border-purple-200 rounded-lg">
            <TrendingUp className="w-4 h-4 text-purple-600" />
            <p className="text-sm text-purple-700">
              <strong>{course.impactIndex}%</strong> 的学长选修后达成了目标职业
            </p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex-1"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="w-4 h-4 mr-2" />
                收起详情
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4 mr-2" />
                查看详情
              </>
            )}
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={() => setShowTagWidget(!showTagWidget)}
            className="flex-1"
          >
            <Star className="w-4 h-4 mr-2" />
            提交标签
          </Button>
        </div>

        {/* Expanded Details */}
        {isExpanded && (
          <div className="pt-4 border-t space-y-6">
            <AssessmentVisualization assessment={course.assessment} />
            
            {course.skills.length > 0 && (
              <div>
                <p className="text-sm text-gray-700 mb-3">🎯 涵盖技能</p>
                <div className="flex flex-wrap gap-2">
                  {course.skills.map(skill => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {course.experiences && course.experiences.length > 0 && (
              <div>
                <p className="text-sm text-gray-700 mb-3">💬 学长经验 (点赞最高)</p>
                <div className="space-y-3">
                  {course.experiences.slice(0, 3).map((exp, idx) => (
                    <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-sm text-gray-700">{exp.content}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        <span>👍 {exp.likes}</span>
                        <span>{exp.semester}</span>
                        {exp.outcome && <span className="text-purple-600">→ {exp.outcome}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tag Widget */}
        {showTagWidget && (
          <WorkloadTagWidget 
            courseCode={course.code}
            onClose={() => setShowTagWidget(false)}
          />
        )}
      </div>
    </Card>
  );
}
