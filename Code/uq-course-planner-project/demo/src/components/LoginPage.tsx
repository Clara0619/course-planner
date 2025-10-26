import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { GraduationCap, Lock, Mail } from 'lucide-react';
import { toast } from 'sonner';

interface LoginPageProps {
  onLogin: (email: string, studentId: string) => void;
}

export function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSSOLogin = () => {
    setIsLoading(true);
    
    // Simulate UQ SSO authentication
    setTimeout(() => {
      const mockEmail = 'student@uq.edu.au';
      const mockStudentId = 's4512345';
      
      toast.success('Login successful!');
      onLogin(mockEmail, mockStudentId);
      setIsLoading(false);
    }, 1500);
  };

  const handleDemoLogin = () => {
    const demoEmail = email || 'demo@uq.edu.au';
    const demoId = 's' + Math.floor(4000000 + Math.random() * 999999);
    
    toast.success('Logged in with demo account');
    onLogin(demoEmail, demoId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Logo & Title */}
        <div className="text-center space-y-3">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
              <GraduationCap className="w-12 h-12 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-gray-900">UQ Course Planner</h1>
            <p className="text-gray-600 mt-2">
              Smart course planning to help you graduate easily
            </p>
          </div>
        </div>

        {/* Login Card */}
        <Card className="p-8 space-y-6 shadow-xl">
          <div className="space-y-2">
            <h2 className="text-gray-900 text-center">Login Account</h2>
            <p className="text-sm text-gray-600 text-center">
              Access using UQ Single Sign-On system
            </p>
          </div>

          {/* SSO Login Button */}
          <Button
            onClick={handleSSOLogin}
            disabled={isLoading}
            className="w-full h-12"
            size="lg"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Verifying...
              </>
            ) : (
              <>
                <Lock className="w-5 h-5 mr-2" />
                UQ SSO Login
              </>
            )}
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">or</span>
            </div>
          </div>

          {/* Demo Login */}
          <div className="space-y-3">
            <Input
              type="email"
              placeholder="Enter email (optional)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11"
            />
            <Button
              onClick={handleDemoLogin}
              variant="outline"
              className="w-full h-11"
            >
              <Mail className="w-4 h-4 mr-2" />
              Demo Mode Login
            </Button>
          </div>

          {/* Info */}
          <div className="pt-4 border-t">
            <div className="space-y-2 text-xs text-gray-600">
              <p className="flex items-start gap-2">
                <span>🔒</span>
                <span>We use UQ official single sign-on to ensure account security</span>
              </p>
              <p className="flex items-start gap-2">
                <span>🎯</span>
                <span>Automatically sync your course records, no manual input required</span>
              </p>
              <p className="flex items-start gap-2">
                <span>🤝</span>
                <span>Join 2000+ UQ students' course selection community</span>
              </p>
            </div>
          </div>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500">
          By UQ Students, For UQ Students<br />
          <span className="text-purple-600">Unofficial tool - for learning reference only</span>
        </p>
      </div>
    </div>
  );
}
