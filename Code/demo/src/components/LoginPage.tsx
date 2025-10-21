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
      
      toast.success('登录成功！');
      onLogin(mockEmail, mockStudentId);
      setIsLoading(false);
    }, 1500);
  };

  const handleDemoLogin = () => {
    const demoEmail = email || 'demo@uq.edu.au';
    const demoId = 's' + Math.floor(4000000 + Math.random() * 999999);
    
    toast.success('使用演示账号登录');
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
              智能选课规划，助你轻松毕业
            </p>
          </div>
        </div>

        {/* Login Card */}
        <Card className="p-8 space-y-6 shadow-xl">
          <div className="space-y-2">
            <h2 className="text-gray-900 text-center">登录账户</h2>
            <p className="text-sm text-gray-600 text-center">
              使用 UQ 单点登录系统访问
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
                正在验证...
              </>
            ) : (
              <>
                <Lock className="w-5 h-5 mr-2" />
                UQ SSO 登录
              </>
            )}
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">或</span>
            </div>
          </div>

          {/* Demo Login */}
          <div className="space-y-3">
            <Input
              type="email"
              placeholder="输入邮箱 (可选)"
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
              演示模式登录
            </Button>
          </div>

          {/* Info */}
          <div className="pt-4 border-t">
            <div className="space-y-2 text-xs text-gray-600">
              <p className="flex items-start gap-2">
                <span>🔒</span>
                <span>我们使用 UQ 官方单点登录确保账户安全</span>
              </p>
              <p className="flex items-start gap-2">
                <span>🎯</span>
                <span>自动同步你的课程记录，无需手动输入</span>
              </p>
              <p className="flex items-start gap-2">
                <span>🤝</span>
                <span>加入 2000+ UQ 学生的选课社区</span>
              </p>
            </div>
          </div>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-gray-500">
          By UQ Students, For UQ Students<br />
          <span className="text-purple-600">非官方工具 - 仅供学习参考</span>
        </p>
      </div>
    </div>
  );
}
