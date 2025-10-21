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
}

export function UserProfile({ profile, onUpdate }: UserProfileProps) {
  const [formData, setFormData] = useState(profile);
  const contributionScore = 23; // Mock

  const handleSave = () => {
    onUpdate(formData);
    toast.success('设置已保存');
  };

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Header */}
      <div>
        <h2 className="text-gray-900 mb-2">个人设置</h2>
        <p className="text-gray-600">
          管理你的学习目标和偏好设置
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
              <h3 className="text-gray-900">贡献值</h3>
              <p className="text-2xl text-purple-600">{contributionScore} 分</p>
              <p className="text-sm text-gray-600">
                {contributionScore >= 10 ? '已解锁高级功能' : `还差 ${10 - contributionScore} 分解锁高级功能`}
              </p>
            </div>
          </div>
          <Badge className="bg-purple-600 text-white">
            <Award className="w-3 h-3 mr-1" />
            活跃贡献者
          </Badge>
        </div>
        <div className="mt-4 pt-4 border-t border-purple-200">
          <p className="text-sm text-gray-700 mb-2">贡献记录</p>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <p className="text-gray-900">12</p>
              <p className="text-gray-600">标签提交</p>
            </div>
            <div className="text-center">
              <p className="text-gray-900">5</p>
              <p className="text-gray-600">纠错反馈</p>
            </div>
            <div className="text-center">
              <p className="text-gray-900">6</p>
              <p className="text-gray-600">经验分享</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Profile Form */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-6">学习目标设置</h3>
        
        <div className="space-y-6">
          {/* Degree */}
          <div className="space-y-2">
            <Label>专业</Label>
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
              <Label>入学年份</Label>
              <Input
                type="number"
                value={formData.startYear}
                onChange={(e) => setFormData({ ...formData, startYear: parseInt(e.target.value) })}
              />
            </div>

            {/* Graduation Semester */}
            <div className="space-y-2">
              <Label>目标毕业学期</Label>
              <Input
                value={formData.gradSemester}
                onChange={(e) => setFormData({ ...formData, gradSemester: e.target.value })}
                placeholder="例: 2026-S2"
              />
            </div>
          </div>

          {/* Weekly Capacity */}
          <div className="space-y-2">
            <Label>每周可学习小时数</Label>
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
            <Label>特殊计划</Label>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded" />
                <span className="text-sm text-gray-700">计划实习/Gap Year</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded" />
                <span className="text-sm text-gray-700">计划海外交换</span>
              </label>
            </div>
          </div>

          {/* Save Button */}
          <div className="pt-4">
            <Button onClick={handleSave} className="w-full md:w-auto">
              <Save className="w-4 h-4 mr-2" />
              保存设置
            </Button>
          </div>
        </div>
      </Card>

      {/* Account Info */}
      <Card className="p-6">
        <h3 className="text-gray-900 mb-4">账户信息</h3>
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">邮箱</span>
            <span className="text-gray-900">{profile.email}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">学号</span>
            <span className="text-gray-900">{profile.studentId}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">登录方式</span>
            <Badge variant="outline">UQ SSO</Badge>
          </div>
        </div>
      </Card>
    </div>
  );
}
