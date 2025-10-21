import { useState, useEffect } from 'react';
import { LoginPage } from './components/LoginPage';
import { OnboardingSurvey } from './components/OnboardingSurvey';
import { CourseExplorer } from './components/CourseExplorer';
import { PathPlanner } from './components/PathPlanner';
import { CareerMapper } from './components/CareerMapper';
import { UserProfile } from './components/UserProfile';
import { SmartRecommendations } from './components/SmartRecommendations';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { GraduationCap, Map, Target, User, Sparkles } from 'lucide-react';
import { Toaster } from './components/ui/sonner';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [hasCompletedSurvey, setHasCompletedSurvey] = useState(false);
  const [activeTab, setActiveTab] = useState('recommendations');
  const [userProfile, setUserProfile] = useState<any>(null);

  // Check for existing session
  useEffect(() => {
    const savedProfile = localStorage.getItem('uq_planner_profile');
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      setUserProfile(profile);
      setIsLoggedIn(true);
      setHasCompletedSurvey(true);
    }
  }, []);

  const handleLogin = (email: string, studentId: string) => {
    setIsLoggedIn(true);
    setUserProfile({ email, studentId });
  };

  const handleSurveyComplete = (profile: any) => {
    setUserProfile(profile);
    setHasCompletedSurvey(true);
    // Save to localStorage
    localStorage.setItem('uq_planner_profile', JSON.stringify(profile));
  };

  const handleProfileUpdate = (updatedProfile: any) => {
    setUserProfile(updatedProfile);
    localStorage.setItem('uq_planner_profile', JSON.stringify(updatedProfile));
  };

  // Show login page
  if (!isLoggedIn) {
    return (
      <>
        <LoginPage onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  // Show onboarding survey
  if (!hasCompletedSurvey) {
    return (
      <>
        <OnboardingSurvey 
          userEmail={userProfile.email} 
          onComplete={handleSurveyComplete} 
        />
        <Toaster />
      </>
    );
  }

  // Main application
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <GraduationCap className="w-8 h-8 text-purple-600" />
              <div>
                <h1 className="text-purple-600">UQ Course Planner</h1>
                <p className="text-gray-500 text-xs">Smart Path to Graduation</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <p className="text-sm">{userProfile.email}</p>
                <p className="text-xs text-gray-500">{userProfile.studentId}</p>
              </div>
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-purple-600">
                  {userProfile.email.charAt(0).toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-5">
            <TabsTrigger value="recommendations" className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">推荐</span>
            </TabsTrigger>
            <TabsTrigger value="explore" className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              <span className="hidden sm:inline">探索</span>
            </TabsTrigger>
            <TabsTrigger value="planner" className="flex items-center gap-2">
              <Map className="w-4 h-4" />
              <span className="hidden sm:inline">规划</span>
            </TabsTrigger>
            <TabsTrigger value="career" className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              <span className="hidden sm:inline">职业</span>
            </TabsTrigger>
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">设置</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="recommendations" className="space-y-6">
            <SmartRecommendations userProfile={userProfile} />
          </TabsContent>

          <TabsContent value="explore" className="space-y-6">
            <CourseExplorer completedCourses={userProfile.completedCourses || []} />
          </TabsContent>

          <TabsContent value="planner" className="space-y-6">
            <PathPlanner userProfile={userProfile} />
          </TabsContent>

          <TabsContent value="career" className="space-y-6">
            <CareerMapper completedCourses={userProfile.completedCourses || []} />
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <UserProfile 
              profile={userProfile} 
              onUpdate={handleProfileUpdate}
            />
          </TabsContent>
        </Tabs>
      </main>
      
      <Toaster />
    </div>
  );
}
