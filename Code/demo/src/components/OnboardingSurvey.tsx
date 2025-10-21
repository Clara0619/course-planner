import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  ChevronRight, 
  ChevronLeft, 
  Check,
  GraduationCap,
  Target,
  BookOpen,
  Zap,
  Calendar
} from 'lucide-react';
import { toast } from 'sonner';

interface OnboardingSurveyProps {
  userEmail: string;
  onComplete: (profile: any) => void;
}

export function OnboardingSurvey({ userEmail, onComplete }: OnboardingSurveyProps) {
  const [step, setStep] = useState(1);
  const totalSteps = 5;

  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    degree: '',
    startYear: new Date().getFullYear() - 2,
    currentYear: 2,
    
    // Step 2: Goals
    gradSemester: '',
    weeklyCapacity: 30,
    hasInternship: false,
    hasExchange: false,
    
    // Step 3: Preferences
    theoryVsPractice: 50, // 0=pure theory, 100=pure practice
    workloadTolerance: 'medium', // low, medium, high
    groupworkPreference: 'neutral', // avoid, neutral, prefer
    
    // Step 4: Career Goals
    careerRole: '',
    careerIndustry: '',
    careerLevel: 'entry',
    
    // Step 5: Completed Courses
    completedCourses: [] as string[],
    interests: [] as string[]
  });

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const toggleInterest = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const toggleCourse = (course: string) => {
    setFormData(prev => ({
      ...prev,
      completedCourses: prev.completedCourses.includes(course)
        ? prev.completedCourses.filter(c => c !== course)
        : [...prev.completedCourses, course]
    }));
  };

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    toast.success('个人资料设置完成！正在生成智能推荐...');
    
    setTimeout(() => {
      onComplete({
        email: userEmail,
        studentId: 's4512345',
        ...formData
      });
    }, 800);
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.degree && formData.startYear;
      case 2:
        return formData.gradSemester;
      case 3:
        return true;
      case 4:
        return formData.careerRole;
      case 5:
        return true;
      default:
        return false;
    }
  };

  const progressPercent = (step / totalSteps) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center">
              <GraduationCap className="w-10 h-10 text-white" />
            </div>
          </div>
          <h2 className="text-gray-900 mb-2">欢迎使用 UQ Course Planner</h2>
          <p className="text-gray-600">
            让我们花 2 分钟了解你，为你生成个性化推荐
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2 text-sm text-gray-600">
            <span>步骤 {step} / {totalSteps}</span>
            <span>{Math.round(progressPercent)}% 完成</span>
          </div>
          <Progress value={progressPercent} className="h-2" />
        </div>

        {/* Survey Card */}
        <Card className="p-8 shadow-xl">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-gray-900">基本信息</h3>
                  <p className="text-sm text-gray-600">告诉我们你的专业和年级</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>专业 *</Label>
                  <Select value={formData.degree} onValueChange={(v) => updateField('degree', v)}>
                    <SelectTrigger>
                      <SelectValue placeholder="选择你的专业" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Bachelor of Computer Science">
                        Bachelor of Computer Science
                      </SelectItem>
                      <SelectItem value="Bachelor of Information Technology">
                        Bachelor of Information Technology
                      </SelectItem>
                      <SelectItem value="Bachelor of Engineering">
                        Bachelor of Engineering (Software)
                      </SelectItem>
                      <SelectItem value="Bachelor of Science">
                        Bachelor of Science
                      </SelectItem>
                      <SelectItem value="Bachelor of Business">
                        Bachelor of Business
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>入学年份 *</Label>
                    <Input
                      type="number"
                      value={formData.startYear}
                      onChange={(e) => updateField('startYear', parseInt(e.target.value))}
                      min="2020"
                      max={new Date().getFullYear()}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>当前年级 *</Label>
                    <Select 
                      value={formData.currentYear.toString()} 
                      onValueChange={(v) => updateField('currentYear', parseInt(v))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">第一年</SelectItem>
                        <SelectItem value="2">第二年</SelectItem>
                        <SelectItem value="3">第三年</SelectItem>
                        <SelectItem value="4">第四年+</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Goals */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-gray-900">毕业目标</h3>
                  <p className="text-sm text-gray-600">设定你的学习计划</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>目标毕业学期 *</Label>
                  <Select 
                    value={formData.gradSemester} 
                    onValueChange={(v) => updateField('gradSemester', v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="选择目标毕业学期" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="2025-S2">2025 Semester 2</SelectItem>
                      <SelectItem value="2026-S1">2026 Semester 1</SelectItem>
                      <SelectItem value="2026-S2">2026 Semester 2</SelectItem>
                      <SelectItem value="2027-S1">2027 Semester 1</SelectItem>
                      <SelectItem value="2027-S2">2027 Semester 2</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>每周可学习小时数</Label>
                    <span className="text-purple-600">{formData.weeklyCapacity}h</span>
                  </div>
                  <input
                    type="range"
                    min="15"
                    max="50"
                    step="5"
                    value={formData.weeklyCapacity}
                    onChange={(e) => updateField('weeklyCapacity', parseInt(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>15h (轻松)</span>
                    <span>50h (高强度)</span>
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t">
                  <Label>特殊计划</Label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50">
                      <input
                        type="checkbox"
                        checked={formData.hasInternship}
                        onChange={(e) => updateField('hasInternship', e.target.checked)}
                        className="w-4 h-4 rounded border-gray-300"
                      />
                      <div>
                        <p className="text-sm text-gray-900">计划实习/Gap Year</p>
                        <p className="text-xs text-gray-500">会为你预留学期</p>
                      </div>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-gray-50">
                      <input
                        type="checkbox"
                        checked={formData.hasExchange}
                        onChange={(e) => updateField('hasExchange', e.target.checked)}
                        className="w-4 h-4 rounded border-gray-300"
                      />
                      <div>
                        <p className="text-sm text-gray-900">计划海外交换</p>
                        <p className="text-xs text-gray-500">推荐提前修完先修课</p>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Preferences */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Zap className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-gray-900">学习偏好</h3>
                  <p className="text-sm text-gray-600">帮助我们推荐更适合你的课程</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label>课程类型偏好</Label>
                    <span className="text-sm text-gray-600">
                      {formData.theoryVsPractice < 40 ? '偏理论' : 
                       formData.theoryVsPractice > 60 ? '偏实践' : '均衡'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="10"
                    value={formData.theoryVsPractice}
                    onChange={(e) => updateField('theoryVsPractice', parseInt(e.target.value))}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>📚 纯理论</span>
                    <span>💻 纯实践</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>工作量承受能力</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {['low', 'medium', 'high'].map(level => (
                      <button
                        key={level}
                        onClick={() => updateField('workloadTolerance', level)}
                        className={`
                          p-4 rounded-lg border-2 transition-all
                          ${formData.workloadTolerance === level 
                            ? 'border-purple-600 bg-purple-50' 
                            : 'border-gray-200 hover:border-gray-300'
                          }
                        `}
                      >
                        <div className="text-center">
                          <div className="text-2xl mb-1">
                            {level === 'low' ? '🌱' : level === 'medium' ? '⚡' : '🚀'}
                          </div>
                          <p className="text-sm">
                            {level === 'low' ? '轻松' : level === 'medium' ? '中等' : '高强度'}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>组队项目态度</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {['avoid', 'neutral', 'prefer'].map(pref => (
                      <button
                        key={pref}
                        onClick={() => updateField('groupworkPreference', pref)}
                        className={`
                          p-4 rounded-lg border-2 transition-all
                          ${formData.groupworkPreference === pref 
                            ? 'border-purple-600 bg-purple-50' 
                            : 'border-gray-200 hover:border-gray-300'
                          }
                        `}
                      >
                        <div className="text-center">
                          <div className="text-2xl mb-1">
                            {pref === 'avoid' ? '🙅' : pref === 'neutral' ? '🤷' : '🤝'}
                          </div>
                          <p className="text-sm">
                            {pref === 'avoid' ? '避免' : pref === 'neutral' ? '无所谓' : '喜欢'}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Career Goals */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-gray-900">职业目标</h3>
                  <p className="text-sm text-gray-600">帮我们推荐对职业发展有帮助的课程</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>目标职位 *</Label>
                  <Select 
                    value={formData.careerRole} 
                    onValueChange={(v) => updateField('careerRole', v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="选择你的目标职位" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="software-engineer">Software Engineer</SelectItem>
                      <SelectItem value="data-scientist">Data Scientist</SelectItem>
                      <SelectItem value="product-designer">Product Designer</SelectItem>
                      <SelectItem value="devops-engineer">DevOps Engineer</SelectItem>
                      <SelectItem value="product-manager">Product Manager</SelectItem>
                      <SelectItem value="researcher">Research Scientist</SelectItem>
                      <SelectItem value="consultant">IT Consultant</SelectItem>
                      <SelectItem value="unsure">还不确定</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>目标行业</Label>
                  <Select 
                    value={formData.careerIndustry} 
                    onValueChange={(v) => updateField('careerIndustry', v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="选择目标行业" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tech">科技公司</SelectItem>
                      <SelectItem value="finance">金融科技</SelectItem>
                      <SelectItem value="consulting">咨询</SelectItem>
                      <SelectItem value="startup">创业公司</SelectItem>
                      <SelectItem value="research">学术研究</SelectItem>
                      <SelectItem value="government">政府/公共部门</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Completed Courses & Interests */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-gray-900">兴趣领域</h3>
                  <p className="text-sm text-gray-600">选择你感兴趣的方向（多选）</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {[
                    'Web Development',
                    'Mobile Apps',
                    'Machine Learning',
                    'Data Science',
                    'Cybersecurity',
                    'Cloud Computing',
                    'Game Development',
                    'UI/UX Design',
                    'Algorithms',
                    'Systems Programming',
                    'Databases',
                    'Networks'
                  ].map(interest => (
                    <button
                      key={interest}
                      onClick={() => toggleInterest(interest)}
                      className={`
                        px-4 py-2 rounded-full border-2 transition-all text-sm
                        ${formData.interests.includes(interest)
                          ? 'border-purple-600 bg-purple-600 text-white'
                          : 'border-gray-200 text-gray-700 hover:border-purple-300'
                        }
                      `}
                    >
                      {interest}
                    </button>
                  ))}
                </div>

                {formData.interests.length > 0 && (
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <p className="text-sm text-purple-900">
                      ✨ 已选择 {formData.interests.length} 个兴趣方向，我们会据此推荐相关课程！
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t space-y-3">
                <Label>已完成的核心课程（可选）</Label>
                <div className="flex flex-wrap gap-2">
                  {['CSSE1001', 'MATH1051', 'INFS1200', 'CSSE2010', 'MATH1061'].map(course => (
                    <button
                      key={course}
                      onClick={() => toggleCourse(course)}
                      className={`
                        px-3 py-1.5 rounded-lg border text-sm
                        ${formData.completedCourses.includes(course)
                          ? 'border-green-600 bg-green-50 text-green-700'
                          : 'border-gray-300 text-gray-600 hover:border-gray-400'
                        }
                      `}
                    >
                      {course}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex items-center gap-3 mt-8 pt-6 border-t">
            {step > 1 && (
              <Button
                variant="outline"
                onClick={() => setStep(step - 1)}
                className="flex-1"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                上一步
              </Button>
            )}
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className="flex-1"
            >
              {step === totalSteps ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  完成设置
                </>
              ) : (
                <>
                  下一步
                  <ChevronRight className="w-4 h-4 ml-2" />
                </>
              )}
            </Button>
          </div>
        </Card>

        {/* Skip Option */}
        <div className="text-center mt-4">
          <button
            onClick={handleComplete}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            跳过，稍后设置
          </button>
        </div>
      </div>
    </div>
  );
}
