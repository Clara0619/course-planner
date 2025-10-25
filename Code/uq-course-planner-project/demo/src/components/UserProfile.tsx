import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Award, Save, Trophy } from 'lucide-react';
import { toast } from 'sonner';

interface UserProfileProps {
  profile: any;
  onUpdate: (profile: any) => void;
  onLogout?: () => void;
}

export function UserProfile({ profile, onUpdate }: UserProfileProps) {
  const [formData, setFormData] = useState(profile);
  const contributionScore = 23; // Mock

  // Local data merge write + read-back verification
  async function persistProfilePatch(patch: Partial<{
    hoursPerWeek: number;
    intensity: "Light" | "Standard" | "Intensive";
    realAcademicYear: number;
    hasSpecialPlan: boolean;
  }>) {
    let prev: any = {};
    try { prev = JSON.parse(localStorage.getItem("uq_planner_profile") || "{}"); } catch {}
    const next = { ...prev, ...patch };

    localStorage.setItem("uq_planner_profile", JSON.stringify(next));

    // Read-back verification: only successful when actually written to disk
    const verify = JSON.parse(localStorage.getItem("uq_planner_profile") || "{}");
    const ok = Object.entries(patch).every(([k, v]) => JSON.stringify(verify?.[k as keyof typeof verify]) === JSON.stringify(v));
    if (!ok) throw new Error("Profile verification failed.");
  }

  const handleSave = async () => {
    try {
      await persistProfilePatch({
        hasSpecialPlan: formData.hasSpecialPlan === true,
        hoursPerWeek: Number(formData.weeklyCapacity) || undefined,
        intensity: formData.intensity || undefined,
        realAcademicYear: Number(formData.startYear) || undefined,
      });
      onUpdate(formData);
      toast.success('Settings saved');
    } catch (err) {
      console.error(err);
      toast.error('Save failed, please try again');
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h2 className="text-gray-900 mb-2">Personal Settings</h2>
        <p className="text-gray-600">
          Manage your learning goals and preference settings
        </p>
      </div>

      {/* Contribution Badge */}
      <Card className="p-6 bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center">
              <Trophy className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-gray-900">Contribution Score</h3>
              <p className="text-2xl text-purple-600">{contributionScore} points</p>
              <p className="text-sm text-gray-600">
                {contributionScore >= 10 ? 'Advanced features unlocked' : `${10 - contributionScore} more points to unlock advanced features`}
              </p>
            </div>
          </div>
          <Badge className="bg-purple-600 text-white">
            <Award className="w-3 h-3 mr-1" />
            Active Contributor
          </Badge>
        </div>
        <div className="mt-4 pt-4 border-t border-purple-200">
          <p className="text-sm text-gray-700 mb-2">Contribution Record</p>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <p className="text-gray-900">12</p>
              <p className="text-gray-600">Tag Submission</p>
            </div>
            <div className="text-center">
              <p className="text-gray-900">5</p>
              <p className="text-gray-600">Error Feedback</p>
            </div>
            <div className="text-center">
              <p className="text-gray-900">6</p>
              <p className="text-gray-600">Experience Sharing</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Profile Form */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-6">Learning Goals Settings</h3>
        
        <div className="space-y-6">
          {/* Degree */}
          <div className="space-y-2">
            <Label>Major</Label>
            <Select 
              value={formData.degree} 
              onValueChange={(v) => setFormData({ ...formData, degree: v })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Bachelor of Computer Science">
                  Bachelor of Computer Science
                </SelectItem>
                <SelectItem value="Bachelor of Information Technology">
                  Bachelor of Information Technology
                </SelectItem>
                <SelectItem value="Bachelor of Engineering">
                  Bachelor of Engineering
                </SelectItem>
                <SelectItem value="Bachelor of Science">
                  Bachelor of Science
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Start Year */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Enrollment Year</Label>
              <Input
                type="number"
                value={formData.startYear}
                onChange={(e) => setFormData({ ...formData, startYear: parseInt(e.target.value) })}
              />
            </div>

            {/* Graduation Semester */}
            <div className="space-y-2">
              <Label>Target Graduation Semester</Label>
              <Input
                value={formData.gradSemester}
                onChange={(e) => setFormData({ ...formData, gradSemester: e.target.value })}
                placeholder="e.g. 2026-S2"
              />
            </div>
          </div>

          {/* Weekly Capacity */}
          <div className="space-y-2">
            <Label>Weekly Study Hours Available</Label>
            <div className="flex items-center gap-4">
              <Input
                type="range"
                min="10"
                max="60"
                step="5"
                value={formData.weeklyCapacity}
                onChange={(e) => setFormData({ ...formData, weeklyCapacity: parseInt(e.target.value) })}
                className="flex-1"
              />
              <span className="text-gray-900 w-16">{formData.weeklyCapacity}h</span>
            </div>
          </div>

          {/* Additional Options */}
          <div className="space-y-3">
            <Label>Special Plans</Label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="rounded"
                  checked={formData.hasSpecialPlan === true}
                  onChange={(e) => setFormData({ ...formData, hasSpecialPlan: e.target.checked })}
                />
                <span className="text-sm text-gray-700">Plan Internship/Gap Year</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="rounded"
                  checked={formData.hasExchange === true}
                  onChange={(e) => setFormData({ ...formData, hasExchange: e.target.checked })}
                />
                <span className="text-sm text-gray-700">Plan Overseas Exchange</span>
              </label>
            </div>
          </div>

          {/* Save Button */}
          <div className="pt-4">
            <Button onClick={handleSave} className="w-full md:w-auto">
              <Save className="w-4 h-4 mr-2" />
              Save Settings
            </Button>
          </div>
        </div>
      </Card>

      {/* Account Info */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">Account Information</h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Email</span>
            <span className="text-gray-900">{profile.email}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Student ID</span>
            <span className="text-gray-900">{profile.studentId}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Login Method</span>
            <Badge variant="outline">UQ SSO</Badge>
          </div>
        </div>
      </Card>
    </div>
  );
}