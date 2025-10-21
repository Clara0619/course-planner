import { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { X, Star, Send } from 'lucide-react';
import { toast } from 'sonner';

interface WorkloadTagWidgetProps {
  courseCode: string;
  onClose: () => void;
  onExperienceSubmit?: (experience: any) => void;
}

export function WorkloadTagWidget({ courseCode, onClose, onExperienceSubmit }: WorkloadTagWidgetProps) {
  const [ratings, setRatings] = useState({
    weeklyHours: 15,
    assignmentDensity: 0,
    groupworkIntensity: 0,
    examDifficulty: 0,
    theoryPractice: 50
  });
  const [comment, setComment] = useState('');
  const [hoveredRating, setHoveredRating] = useState<string | null>(null);

  const handleSubmit = () => {
    // Create experience object
    const experience = {
      content: comment || `周学时: ${ratings.weeklyHours}h, 作业密度: ${ratings.assignmentDensity}/5, 组工强度: ${ratings.groupworkIntensity}/5, 考试难度: ${ratings.examDifficulty}/5`,
      likes: 0,
      semester: '2025-S2', // Current semester
      outcome: null,
      isUserSubmitted: true,
      submittedAt: new Date().toISOString()
    };

    // Call the callback to add experience
    if (onExperienceSubmit) {
      onExperienceSubmit(experience);
    }

    toast.success('感谢您的反馈！经验已提交', {
      description: '您的经验分享已添加到课程页面'
    });
    onClose();
  };

  const StarRating = ({ value, onChange, label }: { value: number; onChange: (v: number) => void; label: string }) => (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            onMouseEnter={() => setHoveredRating(`${label}-${star}`)}
            onMouseLeave={() => setHoveredRating(null)}
            className="focus:outline-none"
          >
            <Star 
              className={`w-6 h-6 transition-colors ${
                star <= value || hoveredRating === `${label}-${star}`
                  ? 'fill-amber-400 text-amber-400' 
                  : 'text-gray-300'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl p-6 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-gray-900">提交工作量标签</h3>
            <p className="text-sm text-gray-600">{courseCode} - 匿名提交</p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="space-y-6">
          {/* Weekly Hours Slider */}
          <div className="space-y-2">
            <Label>平均周学时: {ratings.weeklyHours}h</Label>
            <input
              type="range"
              min="5"
              max="40"
              step="5"
              value={ratings.weeklyHours}
              onChange={(e) => setRatings({ ...ratings, weeklyHours: parseInt(e.target.value) })}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>5h</span>
              <span>40h</span>
            </div>
          </div>

          {/* Star Ratings */}
          <StarRating
            label="作业密度"
            value={ratings.assignmentDensity}
            onChange={(v) => setRatings({ ...ratings, assignmentDensity: v })}
          />

          <StarRating
            label="组工强度"
            value={ratings.groupworkIntensity}
            onChange={(v) => setRatings({ ...ratings, groupworkIntensity: v })}
          />

          <StarRating
            label="考试难度"
            value={ratings.examDifficulty}
            onChange={(v) => setRatings({ ...ratings, examDifficulty: v })}
          />

          {/* Theory/Practice */}
          <div className="space-y-2">
            <Label>理论 vs 实践: {ratings.theoryPractice}% / {100 - ratings.theoryPractice}%</Label>
            <input
              type="range"
              min="0"
              max="100"
              step="10"
              value={ratings.theoryPractice}
              onChange={(e) => setRatings({ ...ratings, theoryPractice: parseInt(e.target.value) })}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>纯理论</span>
              <span>纯实践</span>
            </div>
          </div>

          {/* Comment */}
          <div className="space-y-2">
            <Label>一句话备注 (可选)</Label>
            <Textarea
              placeholder="例如: 作业量大但很有收获，项目需要组队..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              maxLength={280}
              rows={3}
            />
            <p className="text-xs text-gray-500 text-right">{comment.length}/280</p>
          </div>

          {/* Submit */}
          <div className="flex gap-3">
            <Button variant="outline" onClick={onClose} className="flex-1">
              取消
            </Button>
            <Button onClick={handleSubmit} className="flex-1">
              <Send className="w-4 h-4 mr-2" />
              提交标签
            </Button>
          </div>

          <p className="text-xs text-gray-500 text-center">
            提交后将匿名聚合显示，极端值会自动过滤
          </p>
        </div>
      </Card>
    </div>
  );
}
