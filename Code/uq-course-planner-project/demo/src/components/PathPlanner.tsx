import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { DragDropPath } from './DragDropPath';
import { PathConflictAlert } from './PathConflictAlert';
import { Sparkles, Calendar, Download } from 'lucide-react';
import { mockPaths } from '../lib/mockData';
import { AllocationStrategy } from '../lib/allocator';
import { getIntensity, applyIntensity } from '../lib/intensity';
import { getRealAcademicYear, parsePlannedYear } from '../lib/academicYear';
import { readPlanningInbox, clearPlanningInbox } from '../lib/planBridge';
import { toast } from 'sonner';
import type { UserInitSettings } from '../lib/planningTypes';

interface PathPlannerProps {
  userProfile: any;
  onPathChange?: (path: any) => void;
}

export function PathPlanner({ userProfile, onPathChange }: PathPlannerProps) {
  const [selectedPath, setSelectedPath] = useState<'fastest' | 'balanced' | 'special'>('balanced');
  const [customPath, setCustomPath] = useState(mockPaths.balanced);
  const [conflicts, setConflicts] = useState<any[]>([]);
  const [allocStrategy, setAllocStrategy] = useState<AllocationStrategy>('balanced');
  const [alignWithRealYear, setAlignWithRealYear] = useState(true);
  
  const [hasSpecialPlan, setHasSpecialPlan] = useState(false);
  const [specialPath, setSpecialPath] = useState(() => ({
    ...mockPaths.balanced,
    semesters: mockPaths.balanced.semesters.map(sem => ({
      ...sem,
      courses: sem.courses.slice(0, sem.name.includes('2') ? 3 : 2)
    }))
  }));
  
  // Study intensity and real academic year
  const intensity = getIntensity(userProfile);
  const realYear = getRealAcademicYear(userProfile);
  const adjustedHoursPerWeek = applyIntensity(userProfile.weeklyCapacity, intensity);

  
  useEffect(() => {
    const storedProfile = localStorage.getItem('uq_planner_profile');
    console.log('Loading profile:', { storedProfile });
    if (storedProfile) {
      try {
        const profile: UserInitSettings = JSON.parse(storedProfile);
        console.log('Parsed profile:', profile);
        const isSpecial = profile.hasSpecialPlan === true;
        console.log('Setting hasSpecialPlan:', isSpecial);
        setHasSpecialPlan(isSpecial);
        if (isSpecial) {
          setSelectedPath('special');
        }
      } catch (err) {
        console.error('Failed to parse user profile:', err);
        setHasSpecialPlan(false);
      }
    }
  }, [userProfile.id]);

  // Handle inbox
  useEffect(() => {
    const inbox = readPlanningInbox();
    if (inbox.length > 0) {
      const newPath = { ...customPath };
      const currentSemester = newPath.semesters[0];
      
      // Add new courses to specified semester
      inbox.forEach(course => {
        const targetSemester = course.targetSemester || currentSemester.name;
        const semester = newPath.semesters.find(sem => sem.name === targetSemester) || currentSemester;
        
        if (!semester.courses.some(c => c.code === course.code)) {
          semester.courses.push({
            code: course.code,
            name: course.name,
            estimatedHours: course.peerData?.weeklyHours * 13 || 0,
            credits: course.credits,
            isAddedFromExplorer: true // Mark as course added from explorer page
          } as any);
        }
      });
      
      handlePathChange(newPath);
      clearPlanningInbox();
      toast.success(`Added ${inbox.length} courses to planning page`);
    }
  }, []);

  const handlePathChange = (newPath: any) => {
    if (!newPath?.semesters || !Array.isArray(newPath.semesters)) {
      console.warn('Invalid path structure received');
      return;
    }
    
    setCustomPath(newPath);
    
    // Notify parent component of path changes
    if (onPathChange) {
      onPathChange(newPath);
    }
    
    const newConflicts: any[] = [];
    newPath.semesters.forEach((semester: any) => {
      const plannedYear = parsePlannedYear(semester.name);
      const effectiveYear = alignWithRealYear ? realYear : plannedYear;
      
      semester.courses.forEach((course: any) => {
        const latestOffering = course.experiences?.[0]?.semester?.split('-')[0];
        if (latestOffering && parseInt(latestOffering) !== effectiveYear) {
          newConflicts.push({
            type: 'year',
            course: `${course.code} - ${course.name}`,
            message: 'Course offering year does not match ' + (alignWithRealYear ? 'real' : 'planned') + ' academic year',
            semester: semester.name
          });
        }
      });
    });
    
    setConflicts(newConflicts);
  };

  const handleExport = (format: 'ical' | 'pdf') => {
    const link = document.createElement('a');
    link.download = `study-plan.${format}`;
    link.click();
  };

  const currentPath = {
    fastest: mockPaths.fastest,
    balanced: customPath,
    special: specialPath
  }[selectedPath] || customPath;
  const totalWorkload = currentPath.semesters.reduce((sum, sem) => 
    sum + sem.courses.reduce((s, c) => s + c.estimatedHours, 0), 0
  );

  console.log('Rendering PathPlanner:', {
    hasSpecialPlan,
    selectedPath,
    specialPath,
    customPath
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-gray-900 mb-2">Study Path Planning</h2>
        <p className="text-gray-600">
          Intelligently generate course paths that meet prerequisite requirements, drag to adjust
        </p>
      </div>

      {/* User Goals Summary */}
      <Card className="p-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-gray-600">Major</p>
            <p className="text-gray-900">{userProfile.degree}</p>
          </div>
          <div>
            <p className="text-gray-600">Target Graduation</p>
            <p className="text-gray-900">{userProfile.gradSemester}</p>
          </div>
          <div>
            <p className="text-gray-600">Weekly Study Hours</p>
            <p className="text-gray-900">{userProfile.weeklyCapacity}h</p>
          </div>
          <div>
            <p className="text-gray-600">Completed</p>
            <p className="text-gray-900">{userProfile.completedCourses.length} courses</p>
          </div>
        </div>
      </Card>

      {/* Path Selection */}
      <Tabs value={selectedPath} onValueChange={(v: any) => setSelectedPath(v)}>
        <TabsList className="grid w-full max-w-md grid-cols-3">
          <TabsTrigger value="fastest">
            <Sparkles className="w-4 h-4 mr-2" />
            Fastest Graduation
          </TabsTrigger>
          <TabsTrigger value="balanced">
            <Calendar className="w-4 h-4 mr-2" />
            Balanced
          </TabsTrigger>
          {hasSpecialPlan && (
            <TabsTrigger value="special">
              <Sparkles className="w-4 h-4 mr-2" />
              Special Plan
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="fastest" className="space-y-6 mt-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">
                Expected to complete in <span className="text-purple-600">{mockPaths.fastest.totalSemesters}</span> semesters
              </p>
              <p className="text-xs text-gray-500">
                Total workload: {mockPaths.fastest.semesters.reduce((sum, sem) => 
                  sum + sem.courses.reduce((s, c) => s + c.estimatedHours, 0), 0
                )}h
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => handleExport('ical')}>
                <Download className="w-4 h-4 mr-2" />
                Export Calendar
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleExport('pdf')}>
                <Download className="w-4 h-4 mr-2" />
                PDF
              </Button>
            </div>
          </div>
          <DragDropPath 
            path={mockPaths.fastest} 
            onPathChange={handlePathChange} 
            readOnly 
            allocStrategy={allocStrategy}
            hoursPerWeek={userProfile.weeklyCapacity}
          />
        </TabsContent>

        <TabsContent value="balanced" className="space-y-6 mt-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">
                  Expected to complete in <span className="text-purple-600">{customPath.totalSemesters}</span> semesters
                </p>
                <p className="text-xs text-gray-500">
                  Total workload: {totalWorkload}h
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => handleExport('ical')}>
                  <Download className="w-4 h-4 mr-2" />
                  Export Calendar
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleExport('pdf')}>
                  <Download className="w-4 h-4 mr-2" />
                  PDF
                </Button>
              </div>
            </div>

            <Card className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium mb-1">Study Intensity Settings</h4>
                  <p className="text-sm text-gray-600">
                    Current intensity: {intensity} ({adjustedHoursPerWeek}h/week)
                  </p>
                </div>
                <Select value={allocStrategy} onValueChange={(v: AllocationStrategy) => setAllocStrategy(v)}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select allocation strategy" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="balanced">Balanced Allocation</SelectItem>
                    <SelectItem value="credit-weighted">Credit-weighted</SelectItem>
                    <SelectItem value="difficulty-weighted">Difficulty-weighted</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-center justify-between border-t pt-4">
                <div>
                  <h4 className="font-medium mb-1">Academic Year Alignment</h4>
                  <p className="text-sm text-gray-600">
                    {alignWithRealYear ? `Aligned to real academic year: ${realYear}` : 'Using planned academic year'}
                  </p>
                </div>
                <Switch
                  checked={alignWithRealYear}
                  onCheckedChange={setAlignWithRealYear}
                />
              </div>
            </Card>
          </div>

          {conflicts.length > 0 && (
            <PathConflictAlert conflicts={conflicts} />
          )}

          <DragDropPath 
            path={customPath} 
            onPathChange={handlePathChange}
            allocStrategy={allocStrategy}
            hoursPerWeek={userProfile.weeklyCapacity}
            onReorderWithinSemester={(semIdx, fromIdx, toIdx) => {
              const newPath = { ...customPath };
              const semester = newPath.semesters[semIdx];
              const courses = [...semester.courses];
              const [moved] = courses.splice(fromIdx, 1);
              courses.splice(toIdx, 0, moved);
              semester.courses = courses;
              handlePathChange(newPath);
            }}
            onMoveAcrossSemesters={(fromSem, fromIdx, toSem, toIdx) => {
              const newPath = { ...customPath };
              const sourceSem = newPath.semesters[fromSem];
              const targetSem = newPath.semesters[toSem];
              
              const movedCourse = sourceSem.courses[fromIdx];
              if (targetSem.courses.some(c => c.code === movedCourse.code)) {
                toast.error('This course already exists in this semester');
                return;
              }

              const [moved] = sourceSem.courses.splice(fromIdx, 1);
              targetSem.courses.splice(toIdx, 0, moved);
              handlePathChange(newPath);
            }}
          />

        </TabsContent>

        <TabsContent value="special" className="space-y-6 mt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">
                  Expected to complete in <span className="text-purple-600">{specialPath.totalSemesters}</span> semesters
                </p>
                <p className="text-xs text-gray-500">
                  Total workload: {totalWorkload}h
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => handleExport('ical')}>
                  <Download className="w-4 h-4 mr-2" />
                  Export Calendar
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleExport('pdf')}>
                  <Download className="w-4 h-4 mr-2" />
                  PDF
                </Button>
              </div>
            </div>

            <Card className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium mb-1">Study Intensity Settings</h4>
                  <p className="text-sm text-gray-600">
                    Current intensity: {intensity} ({adjustedHoursPerWeek}h/week)
                  </p>
                </div>
                <Select value={allocStrategy} onValueChange={(v: AllocationStrategy) => setAllocStrategy(v)}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select allocation strategy" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="difficulty-weighted">Difficulty-weighted</SelectItem>
                    <SelectItem value="balanced">Balanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </Card>

            {conflicts.length > 0 && (
              <PathConflictAlert conflicts={conflicts} />
            )}

            <DragDropPath 
              path={specialPath}
              onPathChange={handlePathChange}
              allocStrategy={allocStrategy}
              hoursPerWeek={adjustedHoursPerWeek}
              onReorderWithinSemester={(semIdx, fromIdx, toIdx) => {
                const newPath = { ...specialPath };
                const semester = newPath.semesters[semIdx];
                const courses = [...semester.courses];
                const [moved] = courses.splice(fromIdx, 1);
                courses.splice(toIdx, 0, moved);
                semester.courses = courses;
                setSpecialPath(newPath);
              }}
              onMoveAcrossSemesters={(fromSem, fromIdx, toSem, toIdx) => {
                const newPath = { ...specialPath };
                const sourceSem = newPath.semesters[fromSem];
                const targetSem = newPath.semesters[toSem];
                
                const movedCourse = sourceSem.courses[fromIdx];
                if (targetSem.courses.some(c => c.code === movedCourse.code)) {
                  toast.error('This course already exists in this semester');
                  return;
                }

                const [moved] = sourceSem.courses.splice(fromIdx, 1);
                targetSem.courses.splice(toIdx, 0, moved);
                setSpecialPath(newPath);
              }}
            />
          </TabsContent>
      </Tabs>

      {/* Workload Legend */}
      <Card className="p-4">
        <p className="text-sm text-gray-700 mb-3">Workload Risk Level</p>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded" />
            <span className="text-gray-600">Light {'(<15h/week)'}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-amber-500 rounded" />
            <span className="text-gray-600">Medium (15-25h/week)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded" />
            <span className="text-gray-600">High {'(>25h/week)'}</span>
          </div>
        </div>
      </Card>
    </div>
  );
}