import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { AlertCircle, Clock, RefreshCw, ArrowRight } from 'lucide-react';
import { SpecialPlanConfig, SemesterPlan } from '../lib/planningTypes';

interface SpecialPlanPlannerProps {
  config: SpecialPlanConfig;
  path: { semesters: SemesterPlan[] };
  onUpdatePlan: () => void;
  onRemoveCourse: (semesterIndex: number, courseIndex: number) => void;
}

export function SpecialPlanPlanner({
  config,
  path,
  onUpdatePlan,
  onRemoveCourse
}: SpecialPlanPlannerProps) {
  return (
    <Card className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h3 className="text-lg font-semibold">Special Plan</h3>
          <p className="text-sm text-gray-500">
            Customized study plan for you to ensure balanced workload
          </p>
        </div>
        <Badge variant="secondary" className="text-purple-600">
          Special Plan Student
        </Badge>
      </div>

      {/* Parameters */}
      <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
        <div>
          <p className="text-sm text-gray-600">Max courses per semester</p>
          <p className="text-lg font-medium">{config.maxCoursesPerSem} courses</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Weekly study limit</p>
          <p className="text-lg font-medium">{config.weeklyCap} hours</p>
        </div>
        <div>
          <p className="text-sm text-gray-600">Allocation strategy</p>
          <p className="text-lg font-medium">Difficulty-weighted</p>
        </div>
      </div>

      {/* Update Button */}
      <Button 
        className="w-full"
        onClick={onUpdatePlan}
        data-testid="update-special-plan"
      >
        <RefreshCw className="w-4 h-4 mr-2" />
        Update Custom Plan
      </Button>

      {/* Semesters */}
      <div className="space-y-4">
        {path.semesters.map((semester, semIdx) => (
          <Card key={semIdx} className="p-4">
            <h4 className="text-gray-900 mb-4">{semester.name}</h4>
            <div className="space-y-3">
              {semester.courses.map((course, courseIdx) => (
                <div
                  key={courseIdx}
                  className={`
                    flex items-center gap-3 p-3 bg-gray-50 rounded-lg border-2
                    ${course.hasConflict ? 'border-red-300 bg-red-50' : 'border-transparent'}
                  `}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm">{course.code}</p>
                      <Badge variant="outline" className="text-xs">
                        {course.credits} credits
                      </Badge>
                      <div className="flex items-center gap-1 text-gray-500">
                        <Clock className="w-4 h-4" />
                        <span className="text-sm">{course.allocatedHours.toFixed(1)}h/week</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600">{course.name}</p>
                  </div>

                  {course.hasConflict && (
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-500" />
                      <span className="text-sm text-red-500">Course Conflict</span>
                    </div>
                  )}

                  {course.replacementSuggestion && (
                    <div className="flex items-center gap-2 text-purple-600">
                      <ArrowRight className="w-4 h-4" />
                      <div className="text-xs">
                        <p>Suggested replacement: {course.replacementSuggestion.code}</p>
                        <p className="text-gray-500">{course.replacementSuggestion.reason}</p>
                      </div>
                    </div>
                  )}

                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-gray-400 hover:text-red-500"
                    onClick={() => onRemoveCourse(semIdx, courseIdx)}
                  >
                    Remove
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </Card>
  );
}
