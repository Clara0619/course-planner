import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Lightbulb, Plus } from 'lucide-react';
import type { Course } from '../lib/mockData';

interface RecommendationCardProps {
  course: Course;
  fillsSkills: string[];
  targetRole: string;
}

export function RecommendationCard({ course, fillsSkills, targetRole }: RecommendationCardProps) {
  return (
    <Card className="p-4 hover:shadow-lg transition-shadow">
      <div className="space-y-3">
        <div className="flex items-start justify-between">
          <div>
            <h4 className="text-gray-900">{course.code}</h4>
            <p className="text-sm text-gray-600">{course.name}</p>
          </div>
          <Badge variant="outline">{course.credits} 学分</Badge>
        </div>

        <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
          <div className="flex items-start gap-2">
            <Lightbulb className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
            <div className="text-sm space-y-1">
              <p className="text-purple-900">
                <strong>为什么学:</strong>
              </p>
              <ul className="text-purple-700 space-y-0.5 ml-4 list-disc">
                <li>填补 {fillsSkills.length} 项技能缺口: {fillsSkills.slice(0, 2).join(', ')}</li>
                {course.impactIndex && (
                  <li>历届 {course.impactIndex}% 学长任职 {targetRole}</li>
                )}
                {course.prerequisites.length > 0 && (
                  <li>是后续高阶课程的先修</li>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {fillsSkills.slice(0, 3).map(skill => (
            <Badge key={skill} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
        </div>

        <Button className="w-full" variant="outline" size="sm">
          <Plus className="w-4 h-4 mr-2" />
          添加到学习计划
        </Button>
      </div>
    </Card>
  );
}
