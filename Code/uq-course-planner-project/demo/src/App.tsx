import { useState, useEffect, lazy, Suspense, useCallback, useMemo } from 'react';
import { LoginPage } from './components/LoginPage';
import { OnboardingSurvey } from './components/OnboardingSurvey';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Button } from './components/ui/button';
import { GraduationCap, Map, Target, User, Sparkles, LogOut, Loader2 } from 'lucide-react';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';
import { safeGetItem, safeSetItem, safeRemoveItem } from './lib/storage';
import { validateUserProfile } from './lib/validation';
import { usePrefetchOnHover } from './hooks/usePrefetchOnHover';
import { NetworkStatusBanner } from './components/NetworkStatusBanner';

// Lazy load large components to improve initial loading performance
const importCourseExplorer = () => import('./components/CourseExplorer').then(m => ({ default: m.CourseExplorer }));
const importPathPlanner = () => import('./components/PathPlanner').then(m => ({ default: m.PathPlanner }));
const importCareerMapper = () => import('./components/CareerMapper').then(m => ({ default: m.CareerMapper }));
const importUserProfile = () => import('./components/UserProfile').then(m => ({ default: m.UserProfile }));
const importSmartRecommendations = () => import('./components/SmartRecommendations').then(m => ({ default: m.SmartRecommendations }));

const CourseExplorer = lazy(importCourseExplorer);
const PathPlanner = lazy(importPathPlanner);
const CareerMapper = lazy(importCareerMapper);
const UserProfile = lazy(importUserProfile);
const SmartRecommendations = lazy(importSmartRecommendations);

// Loading indicator component
const LoadingFallback = () => (
  <div className="flex items-center justify-center min-h-[400px]">
    <div className="text-center">
      <Loader2 className="w-8 h-8 text-purple-600 animate-spin mx-auto mb-2" />
      <p className="text-gray-600">Loading...</p>
    </div>
  </div>
);

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [hasCompletedSurvey, setHasCompletedSurvey] = useState(false);
  const [activeTab, setActiveTab] = useState('recommendations');
  const [userProfile, setUserProfile] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentPath, setCurrentPath] = useState<any>(null);

  // Auto login - restore session from localStorage with validation
  useEffect(() => {
    try {
      const profile = safeGetItem('uq_planner_profile', null);
      
      if (profile) {
        // Validate profile data
        const validation = validateUserProfile(profile);
        
        if (validation.valid) {
          setUserProfile(profile);
          setIsLoggedIn(true);
          setHasCompletedSurvey(true);
          // Initialize default path
          setCurrentPath({
            semesters: [
              { name: '2025 Semester 1', courses: [] },
              { name: '2025 Semester 2', courses: [] },
              { name: '2026 Semester 1', courses: [] },
              { name: '2026 Semester 2', courses: [] }
            ]
          });
        } else {
          console.warn('Invalid profile data:', validation.errors);
          // Clean up invalid data
          safeRemoveItem('uq_planner_profile');
        }
      }
    } catch (error) {
      console.error('Failed to restore session:', error);
      // Clean up corrupted data
      safeRemoveItem('uq_planner_profile');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleLogin = useCallback((email: string, studentId: string) => {
    const profile = { email, studentId };
    setIsLoggedIn(true);
    setUserProfile(profile);
    // Initialize default path
    setCurrentPath({
      semesters: [
        { name: '2025 Semester 1', courses: [] },
        { name: '2025 Semester 2', courses: [] },
        { name: '2026 Semester 1', courses: [] },
        { name: '2026 Semester 2', courses: [] }
      ]
    });
  }, []);

  const handleSurveyComplete = useCallback((profile: any) => {
    // Validate before saving
    const validation = validateUserProfile(profile);
    
    if (!validation.valid) {
      console.warn('Invalid survey data:', validation.errors);
      toast.error('Invalid profile data. Please check your inputs.');
      return;
    }
    
    setUserProfile(profile);
    setHasCompletedSurvey(true);
    // Initialize default path
    setCurrentPath({
      semesters: [
        { name: '2025 Semester 1', courses: [] },
        { name: '2025 Semester 2', courses: [] },
        { name: '2026 Semester 1', courses: [] },
        { name: '2026 Semester 2', courses: [] }
      ]
    });
    // Save to localStorage with error handling
    const saved = safeSetItem('uq_planner_profile', profile);
    if (!saved) {
      toast.error('Failed to save profile. Storage may be full.');
    }
  }, []);

  const handleProfileUpdate = useCallback((updatedProfile: any) => {
    try {
      // Validate before saving
      const validation = validateUserProfile(updatedProfile);
      
      if (!validation.valid) {
        console.warn('Invalid profile update:', validation.errors);
        toast.error('Invalid profile data: ' + validation.errors[0]);
        return;
      }
      
      setUserProfile(updatedProfile);
      const saved = safeSetItem('uq_planner_profile', updatedProfile);
      
      if (!saved) {
        throw new Error('Failed to write to storage');
      }
    } catch (error) {
      console.error('Failed to save profile:', error);
      toast.error('Save failed, please try again');
    }
  }, []);

  const handleLogout = useCallback(() => {
    try {
      // Clear localStorage
      safeRemoveItem('uq_planner_profile');
      // Reset state
      setIsLoggedIn(false);
      setHasCompletedSurvey(false);
      setUserProfile(null);
      setCurrentPath(null);
      setActiveTab('recommendations');
      // Show success message
      toast.success('Successfully logged out');
    } catch (error) {
      console.error('Logout error:', error);
      // Force logout even if there's an error
      setIsLoggedIn(false);
      setUserProfile(null);
    }
  }, []);

  // Call all hooks unconditionally (before any early return) to avoid React #310
  const prefetchRec = usePrefetchOnHover(importSmartRecommendations);
  const prefetchExplore = usePrefetchOnHover(importCourseExplorer);
  const prefetchPlanner = usePrefetchOnHover(importPathPlanner);
  const prefetchCareer = usePrefetchOnHover(importCareerMapper);
  const prefetchProfile = usePrefetchOnHover(importUserProfile);

  // Show loading state
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <Loader2 className="w-12 h-12 text-purple-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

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
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </Button>
            </div>
          </div>
        </div>
        <NetworkStatusBanner />
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-3xl mx-auto grid-cols-5">
            <TabsTrigger
              value="recommendations"
              className="flex items-center gap-2"
              {...prefetchRec}
            >
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">Recommendations</span>
            </TabsTrigger>
            <TabsTrigger
              value="explore"
              className="flex items-center gap-2"
              {...prefetchExplore}
            >
              <GraduationCap className="w-4 h-4" />
              <span className="hidden sm:inline">Explore</span>
            </TabsTrigger>
            <TabsTrigger
              value="planner"
              className="flex items-center gap-2"
              {...prefetchPlanner}
            >
              <Map className="w-4 h-4" />
              <span className="hidden sm:inline">Planner</span>
            </TabsTrigger>
            <TabsTrigger
              value="career"
              className="flex items-center gap-2"
              {...prefetchCareer}
            >
              <Target className="w-4 h-4" />
              <span className="hidden sm:inline">Career</span>
            </TabsTrigger>
            <TabsTrigger
              value="profile"
              className="flex items-center gap-2"
              {...prefetchProfile}
            >
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Settings</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="recommendations" className="space-y-6">
            <Suspense fallback={<LoadingFallback />}>
              <SmartRecommendations userProfile={userProfile} />
            </Suspense>
          </TabsContent>

          <TabsContent value="explore" className="space-y-6">
            <Suspense fallback={<LoadingFallback />}>
              <CourseExplorer 
                completedCourses={userProfile.completedCourses || []} 
                userProfile={userProfile}
                currentPath={currentPath}
              />
            </Suspense>
          </TabsContent>

          <TabsContent value="planner" className="space-y-6">
            <Suspense fallback={<LoadingFallback />}>
              <PathPlanner 
                userProfile={userProfile} 
                onPathChange={setCurrentPath}
              />
            </Suspense>
          </TabsContent>

          <TabsContent value="career" className="space-y-6">
            <Suspense fallback={<LoadingFallback />}>
              <CareerMapper completedCourses={userProfile.completedCourses || []} />
            </Suspense>
          </TabsContent>

          <TabsContent value="profile" className="space-y-6">
            <Suspense fallback={<LoadingFallback />}>
              <UserProfile 
                profile={userProfile} 
                onUpdate={handleProfileUpdate}
                onLogout={handleLogout}
              />
            </Suspense>
          </TabsContent>
        </Tabs>
      </main>
      
      <Toaster />
    </div>
  );
}
