import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { X, Star, Send } from "lucide-react";
import { toast } from "sonner";
import {
    incrementTagSubmissions,
    incrementExperienceShares,
} from "../lib/contributions";
import { tagSubmissionPoints } from "../lib/points";

interface WorkloadTagWidgetProps {
    courseCode: string;
    onClose: () => void;
    onExperienceSubmit?: (experience: any) => void;
}

export function WorkloadTagWidget({
    courseCode,
    onClose,
    onExperienceSubmit,
}: WorkloadTagWidgetProps) {
    const [ratings, setRatings] = useState({
        weeklyHours: 15,
        assignmentDensity: 0,
        groupworkIntensity: 0,
        examDifficulty: 0,
        theoryPractice: 50,
    });
    const [comment, setComment] = useState("");
    const [hoveredRating, setHoveredRating] = useState<string | null>(null);

    const handleSubmit = () => {
        // Create experience object
        const experience = {
            content:
                comment ||
                `Weekly Hours: ${ratings.weeklyHours}h, Assignment Density: ${ratings.assignmentDensity}/5, Group Work Intensity: ${ratings.groupworkIntensity}/5, Exam Difficulty: ${ratings.examDifficulty}/5`,
            likes: 0,
            semester: "2025-S2", // Current semester
            outcome: null,
            isUserSubmitted: true,
            submittedAt: new Date().toISOString(),
        };

        // Call the callback to add experience
        if (onExperienceSubmit) {
            onExperienceSubmit(experience);
        }

        // Increase both tag submission and experience sharing counts
        incrementTagSubmissions();
        incrementExperienceShares();

        // Increase points
        const newPoints = tagSubmissionPoints();

        toast.success("Thank you for your feedback! Experience submitted 🎉", {
            description: `Points +8  Current points: ${newPoints} points`,
        });
        onClose();
    };

    const StarRating = ({
        value,
        onChange,
        label,
    }: {
        value: number;
        onChange: (v: number) => void;
        label: string;
    }) => (
        <div className="space-y-2">
            <Label>{label}</Label>
            <div className="flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                    <button
                        key={star}
                        type="button"
                        onClick={() => onChange(star)}
                        onMouseEnter={() =>
                            setHoveredRating(`${label}-${star}`)
                        }
                        onMouseLeave={() => setHoveredRating(null)}
                        className="focus:outline-none"
                    >
                        <Star
                            className={`w-6 h-6 transition-colors ${
                                star <= value ||
                                hoveredRating === `${label}-${star}`
                                    ? "fill-amber-400 text-amber-400"
                                    : "text-gray-300"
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
                        <h3 className="text-gray-900">Submit Workload Tags</h3>
                        <p className="text-sm text-gray-600">
                            {courseCode} - Anonymous submission
                        </p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={onClose}>
                        <X className="w-4 h-4" />
                    </Button>
                </div>

                <div className="space-y-6">
                    {/* Weekly Hours Slider */}
                    <div className="space-y-2">
                        <Label>Average Weekly Hours: {ratings.weeklyHours}h</Label>
                        <input
                            type="range"
                            min="5"
                            max="40"
                            step="5"
                            value={ratings.weeklyHours}
                            onChange={(e) =>
                                setRatings({
                                    ...ratings,
                                    weeklyHours: parseInt(e.target.value),
                                })
                            }
                            className="w-full"
                        />
                        <div className="flex justify-between text-xs text-gray-500">
                            <span>5h</span>
                            <span>40h</span>
                        </div>
                    </div>

                    {/* Star Ratings */}
                    <StarRating
                        label="Assignment Density"
                        value={ratings.assignmentDensity}
                        onChange={(v) =>
                            setRatings({ ...ratings, assignmentDensity: v })
                        }
                    />

                    <StarRating
                        label="Groupwork Intensity"
                        value={ratings.groupworkIntensity}
                        onChange={(v) =>
                            setRatings({ ...ratings, groupworkIntensity: v })
                        }
                    />

                    <StarRating
                        label="Exam Difficulty"
                        value={ratings.examDifficulty}
                        onChange={(v) =>
                            setRatings({ ...ratings, examDifficulty: v })
                        }
                    />

                    {/* Theory/Practice */}
                    <div className="space-y-2">
                        <Label>
                            Theory vs Practice: {ratings.theoryPractice}% /{" "}
                            {100 - ratings.theoryPractice}%
                        </Label>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            step="10"
                            value={ratings.theoryPractice}
                            onChange={(e) =>
                                setRatings({
                                    ...ratings,
                                    theoryPractice: parseInt(e.target.value),
                                })
                            }
                            className="w-full"
                        />
                        <div className="flex justify-between text-xs text-gray-500">
                            <span>Pure Theory</span>
                            <span>Pure Practice</span>
                        </div>
                    </div>

                    {/* Comment */}
                    <div className="space-y-2">
                        <Label>One-sentence comment (optional)</Label>
                        <Textarea
                            placeholder="e.g. Heavy workload but very rewarding, projects require teamwork..."
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            maxLength={280}
                            rows={3}
                        />
                        <p className="text-xs text-gray-500 text-right">
                            {comment.length}/280
                        </p>
                    </div>

                    {/* Submit */}
                    <div className="flex gap-3">
                        <Button
                            variant="outline"
                            onClick={onClose}
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button onClick={handleSubmit} className="flex-1">
                            <Send className="w-4 h-4 mr-2" />
                            Submit Tags
                        </Button>
                    </div>

                    <p className="text-xs text-gray-500 text-center">
                        After submission, will be displayed anonymously aggregated, extreme values will be automatically filtered
                    </p>
                </div>
            </Card>
        </div>
    );
}
