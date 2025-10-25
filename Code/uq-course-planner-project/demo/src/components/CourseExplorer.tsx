import { useState, useMemo } from 'react';
import { CourseCard } from './CourseCard';
import { CourseFilters } from './CourseFilters';
import { Input } from './ui/input';
import { Search } from 'lucide-react';
import { mockCourses } from '../lib/mockData';

interface CourseExplorerProps {
  completedCourses: string[];
  userProfile?: any;
  currentPath?: { semesters: Array<{ name: string; courses: Array<{ code: string; name: string }> }> };
}

export function CourseExplorer({ completedCourses, userProfile, currentPath }: CourseExplorerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    semester: 'all',
    weeklyHours: [0, 40],
    assignmentDensity: [0, 5],
    examWeight: [0, 100],
    prerequisitesMet: false
  });

  const filteredCourses = useMemo(() => {
    return mockCourses.filter(course => {
      // Search filter
      const matchesSearch = searchQuery === '' || 
        course.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        course.name.toLowerCase().includes(searchQuery.toLowerCase());

      // Semester filter
      const matchesSemester = filters.semester === 'all' || 
        course.offeringSemesters.includes(filters.semester);

      // Workload filters
      const matchesWorkload = 
        course.peerData.weeklyHours >= filters.weeklyHours[0] &&
        course.peerData.weeklyHours <= filters.weeklyHours[1] &&
        course.peerData.assignmentDensity >= filters.assignmentDensity[0] &&
        course.peerData.assignmentDensity <= filters.assignmentDensity[1] &&
        course.assessment.examWeight >= filters.examWeight[0] &&
        course.assessment.examWeight <= filters.examWeight[1];

      // Prerequisites filter
      const matchesPrereqs = !filters.prerequisitesMet || 
        course.prerequisites.every(prereq => completedCourses.includes(prereq));

      return matchesSearch && matchesSemester && matchesWorkload && matchesPrereqs;
    });
  }, [searchQuery, filters, completedCourses]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-gray-900 mb-2">Course Explorer</h2>
        <p className="text-gray-600">
          Browse course information, compare official data with peer feedback
        </p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <Input
          type="text"
          placeholder="Search course code or name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Filters & Results */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <CourseFilters filters={filters} onFiltersChange={setFilters} />
        </div>
        
        <div className="lg:col-span-3 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-gray-600">
              Found <span className="text-purple-600">{filteredCourses.length}</span> courses
            </p>
            <p className="text-sm text-gray-500">
              0.{Math.floor(Math.random() * 3)}s
            </p>
          </div>

          <div className="space-y-4">
            {filteredCourses.map(course => (
              <CourseCard 
                key={course.code} 
                course={course}
                isCompleted={completedCourses.includes(course.code)}
                userProfile={userProfile}
                currentPath={currentPath}
              />
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No courses found matching the criteria</p>
              <p className="text-sm text-gray-400 mt-2">Try adjusting the filter conditions</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
