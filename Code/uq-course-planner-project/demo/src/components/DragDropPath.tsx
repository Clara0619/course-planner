import { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { AlertCircle, Clock, GripVertical, Plus, X } from 'lucide-react';
import { mockCourses } from '../lib/mockData';
import { allocateHours, isOfferedInSemester, parsePlannedYear } from '../lib/allocator';
import type { AllocationStrategy } from '../lib/allocator';

interface DragState {
  fromSem?: number;
  fromIdx?: number;
  overSem?: number;
  overIdx?: number;
}

interface DragDropPathProps {
  path: any;
  onPathChange: (path: any) => void;
  readOnly?: boolean;
  allocStrategy?: AllocationStrategy;
  hoursPerWeek?: number;
  onReorderWithinSemester?: (semIdx: number, fromIdx: number, toIdx: number) => void;
  onMoveAcrossSemesters?: (fromSem: number, fromIdx: number, toSem: number, toIdx: number) => void;
}

export function DragDropPath({ 
  path, 
  onPathChange, 
  readOnly = false,
  allocStrategy = 'balanced',
  hoursPerWeek = 40,
  onReorderWithinSemester,
  onMoveAcrossSemesters
}: DragDropPathProps) {
  const [dragState, setDragState] = useState<DragState>({});
  const [addBySem, setAddBySem] = useState<Record<number, string>>({});
  const [courseOptions, setCourseOptions] = useState<CourseLite[]>([]);

  useEffect(() => {
    const external: CourseLite[] = (typeof mockCourses !== "undefined" ? mockCourses : []) as any;
    setCourseOptions(buildCourseCatalog(path.semesters ?? [], external));
  }, [path.semesters]);
  const getRiskLevel = (hours: number) => {
    if (hours < 15) return { color: 'bg-green-500', label: 'Light' };
    if (hours < 25) return { color: 'bg-amber-500', label: 'Medium' };
    return { color: 'bg-red-500', label: 'High' };
  };

  // Build course options from current semesters or mock catalog
  type CourseLite = { code: string; name: string; credits?: number; difficulty?: number; yearOffered?: number };

  function buildCourseCatalog(
    semesters: Array<{ courses: any[] }>,
    external?: CourseLite[]
  ): CourseLite[] {
    const map = new Map<string, CourseLite>();
    (external ?? []).forEach(c => map.set(c.code, c));
    (semesters ?? []).forEach(s => (s?.courses ?? []).forEach((c:any) => {
      if (!map.has(c.code)) map.set(c.code, { code: c.code, name: c.name, credits: c.credits, difficulty: c.difficulty, yearOffered: c.yearOffered });
    }));
    return Array.from(map.values()).sort((a,b)=>a.code.localeCompare(b.code));
  }

  const handleAddCourse = (semesterIndex: number, courseCode: string) => {
    if (!courseCode) return;
    
    const course = mockCourses.find(c => c.code === courseCode);
    if (!course) return;

    const newPath = { ...path };
    const semester = newPath.semesters[semesterIndex];
    
    // Check if already exists
    if (semester.courses.some((c: any) => c.code === courseCode)) return;
    
    // Check academic year conflict
    const plannedYear = parsePlannedYear(semester.name);
    const latestOffering = course.experiences?.[0]?.semester?.split('-')[0];
    const hasConflict = latestOffering ? parseInt(latestOffering) !== plannedYear : false;

    // Allocate study hours
    const allocatedCourses = allocateHours(
      [...semester.courses, course],
      hoursPerWeek,
      allocStrategy
    );

    semester.courses = allocatedCourses.map(c => ({
      ...c,
      hasConflict: c.code === courseCode ? hasConflict : false,
      estimatedHours: c.allocatedHours * 13 // Convert to total semester hours
    }));

    onPathChange(newPath);
  };

  const handleRemoveCourse = (semesterIndex: number, courseIndex: number) => {
    const newPath = { ...path };
    const semester = newPath.semesters[semesterIndex];
    
    semester.courses.splice(courseIndex, 1);
    
    // Reallocate study hours
    if (semester.courses.length > 0) {
      const allocatedCourses = allocateHours(
        semester.courses,
        hoursPerWeek,
        allocStrategy
      );
      
      semester.courses = allocatedCourses.map(c => ({
        ...c,
        estimatedHours: c.allocatedHours * 13
      }));
    }

    onPathChange(newPath);
  };

  return (
    <div className="space-y-4">
      {path.semesters.map((semester: any, semIdx: number) => {
        const totalHours = semester.courses.reduce((sum: number, c: any) => sum + c.estimatedHours, 0);
        const weeklyHours = totalHours / 13; // Assuming 13-week semester
        const risk = getRiskLevel(weeklyHours);
        
        // Get available courses for this semester
        const availableCourses = mockCourses.filter(course => 
          isOfferedInSemester(course, semester.name) &&
          !semester.courses.some((c: any) => c.code === course.code)
        );

        return (
          <Card key={semIdx} className="p-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-gray-900">{semester.name}</h4>
                    <p className="text-sm text-gray-600">
                      {semester.courses.length} courses
                    </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-600">
                      {weeklyHours.toFixed(1)}h/week
                    </span>
                  </div>
                  <Badge className={`${risk.color} text-white`}>
                    {risk.label}
                  </Badge>
                </div>
              </div>
              
              {!readOnly && (
                <div className="flex gap-2">
                  <select
                    aria-label="Select course to add"
                    value={addBySem[semIdx] ?? ""}
                    onChange={(e)=> setAddBySem(s => ({ ...s, [semIdx]: e.target.value }))}
                    style={{ minWidth: 240 }}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="" disabled>{courseOptions.length ? "Select a course" : "No courses available"}</option>
                    {courseOptions.map(c => (
                      <option key={c.code} value={c.code}>
                        {c.code} — {c.name}
                      </option>
                    ))}
                  </select>
                  <Button 
                    type="button"
                    variant="outline" 
                    size="icon"
                    onClick={() => {
                      const code = addBySem[semIdx];
                      if (!code) return;
                      const c = courseOptions.find(x=>x.code===code);
                      if (!c) return;
                      if (semester.courses.some((x:any)=>x.code===code)) return;
                      const plannedYear = Number(String(semester.name).match(/\b(20\d{2})\b/)?.[1] ?? new Date().getFullYear());
                      const item = {
                        id: `${code}-${Date.now()}`,
                        code: c.code,
                        name: c.name,
                        credits: c.credits ?? 2,
                        difficulty: c.difficulty ?? 3,
                        yearOffered: c.yearOffered ?? plannedYear
                      };
                      handleAddCourse(semIdx, code);
                    }}
                    data-testid="add-course-btn"
                    aria-label="Add course"
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>

            <div className="space-y-2">
              {semester.courses.map((course: any, courseIdx: number) => (
                <div
                  key={courseIdx}
                  draggable={!readOnly}
                  onDragStart={(e) => {
                    if (readOnly) return;
                    e.dataTransfer.effectAllowed = 'move';
                    setDragState({ fromSem: semIdx, fromIdx: courseIdx });
                  }}
                  onDragOver={(e) => {
                    if (readOnly) return;
                    e.preventDefault();
                    e.dataTransfer.dropEffect = 'move';
                    setDragState(prev => ({ ...prev, overSem: semIdx, overIdx: courseIdx }));
                  }}
                  onDragEnd={() => {
                    if (readOnly) return;
                    const { fromSem, fromIdx, overSem, overIdx } = dragState;
                    if (fromSem === undefined || fromIdx === undefined || 
                        overSem === undefined || overIdx === undefined) return;

                    if (fromSem === overSem) {
                      onReorderWithinSemester?.(fromSem, fromIdx, overIdx);
                    } else {
                      onMoveAcrossSemesters?.(fromSem, fromIdx, overSem, overIdx);
                    }
                    setDragState({});
                  }}
                  className={`
                    flex items-center gap-3 p-3 bg-gray-50 rounded-lg border-2 border-transparent
                    ${!readOnly && 'hover:border-purple-200 cursor-move'}
                    ${course.hasConflict && 'border-red-300 bg-red-50'}
                    ${dragState.overSem === semIdx && dragState.overIdx === courseIdx ? 'border-purple-500' : ''}
                  `}
                >
                  {!readOnly && (
                    <GripVertical className="w-4 h-4 text-gray-400" />
                  )}
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm">
                        {course.code}
                      </span>
                      <Badge variant="outline" className="text-xs">
                        {course.credits} credits
                      </Badge>
                      {course.isAddedFromExplorer && (
                        <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-700">
                          New
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-gray-600">{course.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">
                      ~{course.estimatedHours}h
                    </p>
                  </div>
                  {course.hasConflict && (
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-red-500" />
                      <span className="text-sm text-red-500">Course Conflict</span>
                    </div>
                  )}
                  {!readOnly && (
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-gray-400 hover:text-red-500"
                      onClick={() => handleRemoveCourse(semIdx, courseIdx)}
                      aria-label="Remove course"
                    >
                      <X className="h-4 w-4" />
                    </Button>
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
