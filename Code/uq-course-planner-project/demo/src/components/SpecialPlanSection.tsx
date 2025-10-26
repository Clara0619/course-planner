import { useMemo } from "react";
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Clock, AlertCircle } from 'lucide-react';

type Course = {
  code: string;
  name: string;
  credits?: number;
  difficulty?: number;
  yearOffered?: number;
  weeklyHours?: number;
  hasConflict?: boolean;
};

type Semester = { name: string; courses: Course[] };

type Props = {
  semesters: Semester[];
  hoursPerWeek: number;
  allocateHours: (
    items: Array<{ id: string; credits?: number; difficulty?: number }>,
    hours: number,
    strategy: "difficulty-weighted" | "balanced"
  ) => Record<string, number>;
  onApply: (semIdx: number, nextCourses: Course[]) => void;
};

const yearOf = (label: string) =>
  Number(label.match(/\b(20\d{2})\b/)?.[1] ?? new Date().getFullYear());

export function SpecialPlanSection({
  semesters,
  hoursPerWeek,
  allocateHours,
  onApply,
}: Props) {
  const weeklyCap = Math.max(6, Math.min(14, hoursPerWeek)); // 6..14

  // Calculate "preview plan" instantly - not modifying parent state, ensuring content to view
  const preview = useMemo(() => {
    return (semesters ?? []).map((s, i) => {
      const py = yearOf(s?.name ?? "");
      const list = Array.isArray(s?.courses) ? s.courses : [];

      // Sort: low conflict priority -> low difficulty priority -> high credit priority
      const sorted = [...list].sort((a, b) => {
        const ac = (a.yearOffered ?? py) !== py ? 1 : 0;
        const bc = (b.yearOffered ?? py) !== py ? 1 : 0;
        const ad = a.difficulty ?? 3;
        const bd = b.difficulty ?? 3;
        return (ac - bc) || (ad - bd) || ((b.credits ?? 0) - (a.credits ?? 0));
      });

      const cap = i % 2 === 0 ? 2 : 3; // Even semesters 2 courses, odd semesters 3 courses
      const picked = sorted.slice(0, cap);
      const preferDiff = picked.some((c) => c.difficulty != null);

      const alloc = allocateHours(
        picked.map((c) => ({ id: c.code, credits: c.credits, difficulty: c.difficulty })),
        weeklyCap,
        preferDiff ? "difficulty-weighted" : "balanced"
      );

      const withHours = picked.map((c) => ({
        ...c,
        weeklyHours: alloc[c.code] ?? 0,
        hasConflict: (c.yearOffered ?? py) !== py,
      }));

      return { name: s.name, courses: withHours };
    });
  }, [semesters, hoursPerWeek, allocateHours]);

  const applyPlan = (semIdx: number) => {
    const sem = preview[semIdx];
    onApply(semIdx, sem.courses);
  };

  const applyAll = () => {
    preview.forEach((_, i) => applyPlan(i));
  };

  return (
    <Card className="mt-6" data-testid="special-plan-section">
      <div className="p-4 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-medium">Special Plan</h3>
            <p className="text-sm text-gray-600 mt-1">
              Max 2-3 courses per semester, weekly study time limit {weeklyCap} hours
            </p>
          </div>
          <Button onClick={applyAll} variant="outline">
            Apply All at Once
          </Button>
        </div>

        {(!semesters || semesters.length === 0) ? (
          <div className="text-sm text-gray-500 p-4 text-center bg-gray-50 rounded-lg">
            No semesters loaded yet; please add courses above first before applying special plan.
          </div>
        ) : (
          <div className="space-y-4">
            {preview.map((sem, idx) => (
              <div key={sem.name} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <h4 className="font-medium">{sem.name}</h4>
                    <Badge variant="outline">
                      {sem.courses.length} / {idx % 2 === 0 ? 2 : 3} courses
                    </Badge>
                  </div>
                  <Button 
                    onClick={() => applyPlan(idx)} 
                    variant="ghost" 
                    size="sm"
                  >
                    Apply This Semester
                  </Button>
                </div>
                
                {sem.courses.length === 0 ? (
                  <p className="text-sm text-gray-500">(No recommended courses for this semester yet)</p>
                ) : (
                  <div className="space-y-2">
                    {sem.courses.map(course => (
                      <div key={course.code} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <span>{course.code}</span>
                          <Badge variant="outline" className="text-xs">
                            {course.credits} credits
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3">
                          {course.hasConflict && (
                            <div className="flex items-center gap-1 text-red-500">
                              <AlertCircle className="w-4 h-4" />
                              <span className="text-xs">Course Conflict</span>
                            </div>
                          )}
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-gray-500" />
                            <span className="text-gray-600">
                              {course.weeklyHours?.toFixed(1)}h/week
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}