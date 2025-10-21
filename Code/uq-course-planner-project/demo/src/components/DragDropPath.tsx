import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { AlertCircle, Clock, GripVertical } from 'lucide-react';

interface DragDropPathProps {
  path: any;
  onPathChange: (path: any) => void;
  readOnly?: boolean;
}

export function DragDropPath({ path, onPathChange, readOnly = false }: DragDropPathProps) {
  const getRiskLevel = (hours: number) => {
    if (hours < 15) return { color: 'bg-green-500', label: '轻松' };
    if (hours < 25) return { color: 'bg-amber-500', label: '中等' };
    return { color: 'bg-red-500', label: '高压' };
  };

  return (
    <div className="space-y-4">
      {path.semesters.map((semester: any, semIdx: number) => {
        const totalHours = semester.courses.reduce((sum: number, c: any) => sum + c.estimatedHours, 0);
        const weeklyHours = totalHours / 13; // Assuming 13-week semester
        const risk = getRiskLevel(weeklyHours);

        return (
          <Card key={semIdx} className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-gray-900">{semester.name}</h4>
                <p className="text-sm text-gray-600">
                  {semester.courses.length} 门课程
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-500" />
                  <span className="text-sm text-gray-600">
                    {weeklyHours.toFixed(1)}h/周
                  </span>
                </div>
                <Badge className={`${risk.color} text-white`}>
                  {risk.label}
                </Badge>
              </div>
            </div>

            <div className="space-y-2">
              {semester.courses.map((course: any, courseIdx: number) => (
                <div
                  key={courseIdx}
                  className={`
                    flex items-center gap-3 p-3 bg-gray-50 rounded-lg border-2 border-transparent
                    ${!readOnly && 'hover:border-purple-200 cursor-move'}
                    ${course.hasConflict && 'border-red-300 bg-red-50'}
                  `}
                >
                  {!readOnly && (
                    <GripVertical className="w-4 h-4 text-gray-400" />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm">{course.code}</p>
                      <Badge variant="outline" className="text-xs">
                        {course.credits} 学分
                      </Badge>
                    </div>
                    <p className="text-xs text-gray-600">{course.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">
                      ~{course.estimatedHours}h
                    </p>
                  </div>
                  {course.hasConflict && (
                    <AlertCircle className="w-4 h-4 text-red-500" />
                  )}
                </div>
              ))}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
