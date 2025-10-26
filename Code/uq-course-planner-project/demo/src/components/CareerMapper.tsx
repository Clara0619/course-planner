import { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { SkillGapRadar } from './SkillGapRadar';
import { RecommendationCard } from './RecommendationCard';
import { Target, TrendingUp } from 'lucide-react';
import { mockCareerRoles, mockCourses } from '../lib/mockData';

interface CareerMapperProps {
  completedCourses: string[];
}

export function CareerMapper({ completedCourses }: CareerMapperProps) {
  const [selectedRole, setSelectedRole] = useState('software-engineer');
  const [selectedIndustry, setSelectedIndustry] = useState('tech');
  const [selectedLevel, setSelectedLevel] = useState('entry');

  const currentRole = mockCareerRoles.find(r => r.id === selectedRole);
  
  // Calculate acquired skills from completed courses
  const acquiredSkills = completedCourses.flatMap(courseCode => {
    const course = mockCourses.find(c => c.code === courseCode);
    return course?.skills || [];
  });

  const uniqueAcquired = [...new Set(acquiredSkills)];
  const requiredSkills = currentRole?.requiredSkills || [];
  const skillGaps = requiredSkills.filter(skill => !uniqueAcquired.includes(skill));

  // Find courses that fill skill gaps
  const recommendedCourses = mockCourses
    .filter(course => 
      !completedCourses.includes(course.code) &&
      course.skills.some(skill => skillGaps.includes(skill))
    )
    .slice(0, 6);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-gray-900 mb-2">Career Skill Mapping</h2>
        <p className="text-gray-600">
          Compare target career skills, identify gaps and get course recommendations
        </p>
      </div>

      {/* Career Goal Picker */}
      <Card className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <Target className="w-5 h-5 text-purple-600" />
          <h3 className="text-gray-900">Select Target Career</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label className="text-sm text-gray-600">Position</label>
            <Select value={selectedRole} onValueChange={setSelectedRole}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {mockCareerRoles.map(role => (
                  <SelectItem key={role.id} value={role.id}>
                    {role.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-600">Industry</label>
            <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tech">Technology</SelectItem>
                <SelectItem value="finance">Finance</SelectItem>
                <SelectItem value="consulting">Consulting</SelectItem>
                <SelectItem value="startup">Startup</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-600">Experience Level</label>
            <Select value={selectedLevel} onValueChange={setSelectedLevel}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="entry">Entry/0-2 years</SelectItem>
                <SelectItem value="mid">Mid-level/3-5 years</SelectItem>
                <SelectItem value="senior">Senior/5+ years</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Skill Gap Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Skill Gap Radar Chart</h3>
          <SkillGapRadar 
            requiredSkills={requiredSkills}
            acquiredSkills={uniqueAcquired}
          />
        </Card>

        <Card className="p-6">
          <h3 className="text-gray-900 mb-4">Skill Coverage Overview</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Acquired Skills</p>
                <p className="text-2xl text-green-700">{uniqueAcquired.length}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-green-600" />
            </div>

            <div className="flex items-center justify-between p-4 bg-amber-50 rounded-lg">
              <div>
                <p className="text-sm text-gray-600">Skill Gaps</p>
                <p className="text-2xl text-amber-700">{skillGaps.length}</p>
              </div>
              <Target className="w-8 h-8 text-amber-600" />
            </div>

            <div className="pt-4 border-t">
              <p className="text-sm text-gray-700 mb-2">Skills to Master</p>
              <div className="flex flex-wrap gap-2">
                {skillGaps.map(skill => (
                  <Badge key={skill} variant="outline" className="border-amber-300 text-amber-700">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Course Recommendations */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-gray-900">Recommended Courses</h3>
          <p className="text-sm text-gray-600">
            {recommendedCourses.length} courses to help fill skill gaps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendedCourses.map(course => {
            const fillsSkills = course.skills.filter(skill => skillGaps.includes(skill));
            return (
              <RecommendationCard
                key={course.code}
                course={course}
                fillsSkills={fillsSkills}
                targetRole={currentRole?.name || ''}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
