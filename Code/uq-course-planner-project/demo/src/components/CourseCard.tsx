import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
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
  TrendingUp,
  Plus,
  AlertTriangle
} from 'lucide-react';
import { WorkloadTagWidget } from './WorkloadTagWidget';
import { AssessmentVisualization } from './AssessmentVisualization';
import { checkCourseConflicts, getRecommendedSemesters } from '../lib/conflictDetector';
import { addToPlanningInbox } from '../lib/planBridge';
import { toast } from 'sonner';
import type { Course } from '../lib/mockData';

interface CourseCardProps {
  course: Course;
  isCompleted?: boolean;
  userProfile?: any;
  currentPath?: { semesters: Array<{ name: string; courses: Array<{ code: string; name: string }> }> };
}

export function CourseCard({ course, isCompleted, userProfile, currentPath }: CourseCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showTagWidget, setShowTagWidget] = useState(false);
  const [showPeerDataDetails, setShowPeerDataDetails] = useState(false);
  const [userExperiences, setUserExperiences] = useState<any[]>([]);
  const [showAddToPlan, setShowAddToPlan] = useState(false);
  const [conflictCheck, setConflictCheck] = useState<any>(null);
  const [selectedSemester, setSelectedSemester] = useState<string>('');


  const handleExperienceSubmit = (experience: any) => {
    setUserExperiences(prev => [experience, ...prev]);
  };

  const handleAddToPlan = () => {
    console.log('Add to plan clicked:', {
      courseCode: course.code,
      isCompleted,
      hasUserProfile: !!userProfile,
      hasCurrentPath: !!currentPath
    });

    // If course is completed, show prompt
    if (isCompleted) {
      toast.info('This course is already completed, no need to add to plan');
      return;
    }

    // Check conflicts (but don't prevent adding)
    let conflicts = null;
    if (userProfile && currentPath) {
      const recommendedSemesters = getRecommendedSemesters(course, currentPath, userProfile.completedCourses || []);
      if (recommendedSemesters.length > 0) {
        const firstRecommended = recommendedSemesters[0];
        conflicts = checkCourseConflicts(
          course, 
          firstRecommended, 
          currentPath, 
          userProfile.completedCourses || [], 
          userProfile.weeklyCapacity || 40
        );
      }
    }

    setConflictCheck(conflicts);
    setShowAddToPlan(true);
  };

  const confirmAddToPlan = () => {
    if (!selectedSemester) {
      toast.error('Please select a semester first');
      return;
    }

    // Create course object with semester information
    const courseWithSemester = {
      ...course,
      targetSemester: selectedSemester
    };

    if (addToPlanningInbox(courseWithSemester)) {
      toast.success(`Added ${course.code} to ${selectedSemester}`);
      setShowAddToPlan(false);
      setConflictCheck(null);
      setSelectedSemester('');
    } else {
      toast.error('Failed to add, please try again');
    }
  };

  // Combine original experiences with user submitted ones
  const allExperiences = [...userExperiences, ...(course.experiences || [])];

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
                  Completed
                </Badge>
              )}
              <Badge variant="outline">{course.credits} credits</Badge>
            </div>
            <p className="text-gray-700 mb-2">{course.name}</p>
            <p className="text-sm text-gray-600">{course.description}</p>
          </div>
        </div>

        {/* Official vs Peer Data Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
          {/* Official Data */}
          <div className="space-y-2">
            <p className="text-sm text-gray-700">📋 Official Data</p>
            <div className="space-y-1 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Credits</span>
                <span className="text-gray-900">{course.credits}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Offering Semesters</span>
                <span className="text-gray-900">{course.offeringSemesters.join(', ')}</span>
              </div>
              {course.prerequisites.length > 0 && (
                <div className="flex items-start justify-between">
                  <span className="text-gray-600">Prerequisites</span>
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
              <p className="text-sm text-gray-700">👥 Peer Feedback</p>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="text-xs">
                  n={course.peerData.sampleSize}
                </Badge>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowPeerDataDetails(!showPeerDataDetails)}
                  className="h-6 px-2 text-xs"
                >
                  {showPeerDataDetails ? 'Hide Details' : 'View Details'}
                </Button>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">Weekly Hours</span>
                <span className="ml-auto text-sm">{course.peerData.weeklyHours}h</span>
                <Progress value={course.peerData.weeklyHours * 2.5} className="w-16 h-2" />
              </div>
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">Assignment Density</span>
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
                <span className="text-sm text-gray-600">Group Work Intensity</span>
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
                <span className="text-sm text-gray-600">Theory/Practice</span>
                <span className="ml-auto text-sm">
                  {course.peerData.theoryPracticeRatio}%/{100 - course.peerData.theoryPracticeRatio}%
                </span>
              </div>
            </div>

            {/* Detailed Peer Data */}
            {showPeerDataDetails && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h4 className="text-sm font-medium text-gray-900 mb-3">📊 Detailed Peer Data</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Sample Size</span>
                      <span className="font-medium">{course.peerData.sampleSize} peers</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Last Updated</span>
                      <span className="font-medium">{course.peerData.lastUpdated}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Weekly Hours Range</span>
                      <span className="font-medium">
                        {Math.max(0, course.peerData.weeklyHours - 5)}-{course.peerData.weeklyHours + 5}h
                      </span>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Exam Difficulty</span>
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-3 h-3 ${i < course.peerData.examDifficulty ? 'fill-red-400 text-red-400' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Theory/Practice Ratio</span>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-blue-500" 
                            style={{ width: `${course.peerData.theoryPracticeRatio}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500">
                          {course.peerData.theoryPracticeRatio}% Theory
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Assignment Density Rating</span>
                      <span className="font-medium">
                        {course.peerData.assignmentDensity <= 2 ? 'Light' : 
                         course.peerData.assignmentDensity <= 3 ? 'Medium' : 'Heavy'}
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Additional Insights */}
                <div className="mt-4 pt-3 border-t border-blue-200">
                  <h5 className="text-xs font-medium text-gray-700 mb-2">💡 Peer Suggestions</h5>
                  <div className="space-y-1 text-xs text-gray-600">
                    {course.peerData.weeklyHours > 20 && (
                      <p>• Recommend starting assignments early, requires significant weekly time</p>
                    )}
                    {course.peerData.groupworkIntensity >= 4 && (
                      <p>• Many group projects, recommend finding reliable teammates</p>
                    )}
                    {course.peerData.examDifficulty >= 4 && (
                      <p>• High exam difficulty, requires thorough preparation</p>
                    )}
                    {course.peerData.theoryPracticeRatio > 70 && (
                      <p>• Theory-heavy, requires more time to understand concepts</p>
                    )}
                    {course.peerData.theoryPracticeRatio < 30 && (
                      <p>• Practice-heavy, recommend more hands-on exercises</p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Credibility Badge */}
        {course.peerData.sampleSize < 5 && (
          <div className="flex items-center gap-2 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <AlertCircle className="w-4 h-4 text-amber-600" />
            <p className="text-sm text-amber-700">
              Insufficient sample size (n={course.peerData.sampleSize}), data may be inaccurate
            </p>
          </div>
        )}

        {/* Impact Index (if available) */}
        {course.impactIndex && (
          <div className="flex items-center gap-2 p-3 bg-purple-50 border border-purple-200 rounded-lg">
            <TrendingUp className="w-4 h-4 text-purple-600" />
            <p className="text-sm text-purple-700">
              <strong>{course.impactIndex}%</strong> of peers achieved their target career after taking this course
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
                Hide Details
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4 mr-2" />
                View Details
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
            Submit Tags
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleAddToPlan}
            className="flex-1"
            disabled={isCompleted}
          >
            <Plus className="w-4 h-4 mr-2" />
            {isCompleted ? 'Completed' : 'Add to Plan'}
          </Button>
        </div>

        {/* Expanded Details */}
        {isExpanded && (
          <div className="pt-4 border-t space-y-6">
            <AssessmentVisualization assessment={course.assessment} />
            
            {course.skills.length > 0 && (
              <div>
                <p className="text-sm text-gray-700 mb-3">🎯 Skills Covered</p>
                <div className="flex flex-wrap gap-2">
                  {course.skills.map(skill => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {allExperiences.length > 0 && (
              <div>
                <p className="text-sm text-gray-700 mb-3">💬 Peer Experiences (Most Liked)</p>
                <div className="space-y-3">
                  {allExperiences.slice(0, 3).map((exp, idx) => (
                    <div key={idx} className={`p-3 rounded-lg ${
                      exp.isUserSubmitted 
                        ? 'bg-blue-50 border border-blue-200' 
                        : 'bg-gray-50'
                    }`}>
                      <div className="flex items-start justify-between">
                        <p className="text-sm text-gray-700 flex-1">{exp.content}</p>
                        {exp.isUserSubmitted && (
                          <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                            Mine
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        <span>👍 {exp.likes}</span>
                        <span>{exp.semester}</span>
                        {exp.outcome && <span className="text-purple-600">→ {exp.outcome}</span>}
                        {exp.isUserSubmitted && (
                          <span className="text-blue-600">• Just submitted</span>
                        )}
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
            onExperienceSubmit={handleExperienceSubmit}
          />
        )}

        {/* Add to Plan Confirmation Dialog */}
        {showAddToPlan && (
          <div className="pt-4 border-t space-y-4">
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Add to Plan Confirmation</h4>
              <p className="text-sm text-blue-700 mb-3">
                About to add <strong>{course.code}</strong> to your study plan
              </p>

              {/* Semester Selection */}
              {userProfile && currentPath && (
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Semester:
                  </label>
                  <select 
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    value={selectedSemester}
                    onChange={(e) => {
                      const semester = e.target.value;
                      setSelectedSemester(semester);
                      if (semester && userProfile && currentPath) {
                        const conflicts = checkCourseConflicts(
                          course, 
                          semester, 
                          currentPath, 
                          userProfile.completedCourses || [], 
                          userProfile.weeklyCapacity || 40
                        );
                        setConflictCheck(conflicts);
                      }
                    }}
                  >
                    <option value="">Please select a semester</option>
                    {currentPath.semesters.map((semester, index) => (
                      <option key={index} value={semester.name}>
                        {semester.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              
              {/* Conflict Warning */}
              {conflictCheck?.hasConflicts && (
                <Alert variant="destructive" className="mb-3">
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <p className="mb-2">The following conflicts detected:</p>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      {conflictCheck.conflicts.map((conflict: any, idx: number) => (
                        <li key={idx}>
                          <strong>{conflict.course}</strong>: {conflict.message}
                        </li>
                      ))}
                    </ul>
                  </AlertDescription>
                </Alert>
              )}

              {/* Warning Information */}
              {conflictCheck?.warnings?.length > 0 && (
                <Alert className="mb-3">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    <p className="mb-2">Please note the following:</p>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      {conflictCheck.warnings.map((warning: any, idx: number) => (
                        <li key={idx}>
                          <strong>{warning.course}</strong>: {warning.message}
                        </li>
                      ))}
                    </ul>
                  </AlertDescription>
                </Alert>
              )}

              {/* Action Buttons */}
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setShowAddToPlan(false);
                    setConflictCheck(null);
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  onClick={confirmAddToPlan}
                >
                  {conflictCheck?.hasConflicts ? 'Confirm Add (with conflicts)' : 'Confirm Add'}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
