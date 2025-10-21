import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { DragDropPath } from './DragDropPath';
import { PathConflictAlert } from './PathConflictAlert';
import { Sparkles, Calendar, Download, AlertTriangle } from 'lucide-react';
import { mockPaths } from '../lib/mockData';

interface PathPlannerProps {
  userProfile: any;
}

export function PathPlanner({ userProfile }: PathPlannerProps) {
  const [selectedPath, setSelectedPath] = useState<'fastest' | 'balanced'>('balanced');
  const [customPath, setCustomPath] = useState(mockPaths.balanced);
  const [conflicts, setConflicts] = useState<any[]>([]);

  const handlePathChange = (newPath: any) => {
    setCustomPath(newPath);
    // Mock conflict detection
    const newConflicts = [];
    // Check prerequisites, semester offerings, workload
    setConflicts(newConflicts);
  };

  const handleExport = (format: 'ical' | 'pdf') => {
    // Mock export
    const link = document.createElement('a');
    link.download = `study-plan.${format}`;
    link.click();
  };

  const currentPath = selectedPath === 'fastest' ? mockPaths.fastest : customPath;
  const totalWorkload = currentPath.semesters.reduce((sum, sem) => 
    sum + sem.courses.reduce((s, c) => s + c.estimatedHours, 0), 0
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-gray-900 mb-2">学习路径规划</h2>
        <p className="text-gray-600">
          智能生成符合先修要求的课程路径，拖拽调整
        </p>
      </div>

      {/* User Goals Summary */}
      <Card className="p-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-gray-600">专业</p>
            <p className="text-gray-900">{userProfile.degree}</p>
          </div>
          <div>
            <p className="text-gray-600">目标毕业</p>
            <p className="text-gray-900">{userProfile.gradSemester}</p>
          </div>
          <div>
            <p className="text-gray-600">周学习时长</p>
            <p className="text-gray-900">{userProfile.weeklyCapacity}h</p>
          </div>
          <div>
            <p className="text-gray-600">已完成</p>
            <p className="text-gray-900">{userProfile.completedCourses.length} 门</p>
          </div>
        </div>
      </Card>

      {/* Path Selection */}
      <Tabs value={selectedPath} onValueChange={(v: any) => setSelectedPath(v)}>
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="fastest">
            <Sparkles className="w-4 h-4 mr-2" />
            最快毕业
          </TabsTrigger>
          <TabsTrigger value="balanced">
            <Calendar className="w-4 h-4 mr-2" />
            轻松平衡
          </TabsTrigger>
        </TabsList>

        <TabsContent value="fastest" className="space-y-6 mt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">
                预计 <span className="text-purple-600">{mockPaths.fastest.totalSemesters}</span> 个学期完成
              </p>
              <p className="text-xs text-gray-500">
                总工作量: {mockPaths.fastest.totalWorkload}h
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => handleExport('ical')}>
                <Download className="w-4 h-4 mr-2" />
                导出日历
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleExport('pdf')}>
                <Download className="w-4 h-4 mr-2" />
                PDF
              </Button>
            </div>
          </div>
          <DragDropPath path={mockPaths.fastest} onPathChange={handlePathChange} readOnly />
        </TabsContent>

        <TabsContent value="balanced" className="space-y-6 mt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">
                预计 <span className="text-purple-600">{customPath.totalSemesters}</span> 个学期完成
              </p>
              <p className="text-xs text-gray-500">
                总工作量: {totalWorkload}h
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => handleExport('ical')}>
                <Download className="w-4 h-4 mr-2" />
                导出日历
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleExport('pdf')}>
                <Download className="w-4 h-4 mr-2" />
                PDF
              </Button>
            </div>
          </div>

          {conflicts.length > 0 && (
            <PathConflictAlert conflicts={conflicts} />
          )}

          <DragDropPath path={customPath} onPathChange={handlePathChange} />
        </TabsContent>
      </Tabs>

      {/* Workload Legend */}
      <Card className="p-4">
        <p className="text-sm text-gray-700 mb-3">工作量风险等级</p>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded" />
            <span className="text-gray-600">轻松 {'(<15h/周)'}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-amber-500 rounded" />
            <span className="text-gray-600">中等 (15-25h/周)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded" />
            <span className="text-gray-600">高压 {'(>25h/周)'}</span>
          </div>
        </div>
      </Card>
    </div>
  );
}
