import { useMemo, useState, useCallback } from "react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import {
    Sparkles,
    TrendingUp,
    Target,
    Clock,
    AlertCircle,
    CheckCircle2,
    ChevronRight,
    ChevronDown,
    ChevronUp,
    Star,
    FileText,
    BookOpen,
    Users,
    User,
} from "lucide-react";
import { mockCourses } from "../lib/mockData";
import { AssessmentVisualization } from "./AssessmentVisualization";

interface SmartRecommendationsProps {
    userProfile: any;
}

export function SmartRecommendations({
    userProfile,
}: SmartRecommendationsProps) {
    const [expandedCourses, setExpandedCourses] = useState<Set<string>>(
        new Set()
    );

    const toggleCourseExpansion = useCallback((courseCode: string) => {
        setExpandedCourses((prev) => {
            const newSet = new Set(prev);
            if (newSet.has(courseCode)) {
                newSet.delete(courseCode);
            } else {
                newSet.add(courseCode);
            }
            return newSet;
        });
    }, []);

    // Generate personalized recommendations based on user profile
    const recommendations = useMemo(() => {
        const completed = userProfile.completedCourses || [];
        const interests = userProfile.interests || [];
        const workloadTolerance = userProfile.workloadTolerance || "medium";
        const theoryPractice = userProfile.theoryVsPractice ?? 50;
        const groupworkPref = userProfile.groupworkPreference || "neutral";
        // Convert currentYear to number (handle both string "Year 1" and number 1)
        const currentYearRaw = userProfile.currentYear || 1;
        const currentYear = typeof currentYearRaw === 'number' 
            ? currentYearRaw 
            : parseInt(currentYearRaw.toString().match(/\d+/)?.[0] || "1");
        const weeklyCapacity = userProfile.weeklyCapacity || 55;
        const degree = userProfile.degree || "";
        const gradSemester = userProfile.gradSemester || "";

        // Define core courses (by major)
        const coreCoursesMap: Record<string, string[]> = {
            "computer science": ["CSSE1001", "CSSE2002", "CSSE2010", "MATH1051", "COMP3506"],
            "software engineering": ["CSSE1001", "CSSE2002", "CSSE2010", "MATH1051", "COMP3301"],
            "information technology": ["INFS1200", "CSSE1001", "INFS3100", "MATH1051"],
            "data science": ["MATH1051", "MATH1061", "STAT2203", "COMP3506", "COMP4702"],
            "business": ["MGTS1601", "FINM2401", "MGTS2607"],
            "commerce": ["ECON1010", "FINM2401", "MGTS1601"],
        };

        // Get core courses for user major
        let coreCourses: string[] = [];
        const degreeKeywords = degree.toLowerCase();
        for (const [key, courses] of Object.entries(coreCoursesMap)) {
            if (degreeKeywords.includes(key)) {
                coreCourses = courses;
                break;
            }
        }

        // Check if there are still uncompleted core courses
        const uncompletedCoreCourses = coreCourses.filter(
            courseCode => !completed.includes(courseCode)
        );
        const hasUncompletedCore = uncompletedCoreCourses.length > 0;


        // Filter available courses
        let available = mockCourses.filter((course) => {
            // Not completed
            if (completed.includes(course.code)) return false;

            // Prerequisites met
            // Relax prerequisite requirements: only filter out courses with 2+ prerequisites where none are completed
            if (course.prerequisites.length >= 2) {
                const completedPrereqs = course.prerequisites.filter(prereq =>
                    completed.includes(prereq)
                ).length;
                if (completedPrereqs === 0) {
                    return false; // No prerequisites completed, filter out
                }
            }
            // Courses with only 1 prerequisite or partially completed prerequisites can be recommended (will be penalized based on completion)

            return true;
        });

        // Score each course
        const scored = available.map((course) => {
            let score = 0;
            let reasons = [];

            // Base score: all available courses get a base score
            score += 10;

            // 0. Core courses priority (if there are still uncompleted core courses)
            const isCoreUnfinished = hasUncompletedCore && coreCourses.includes(course.code);
            if (isCoreUnfinished) {
                score += 50;
                reasons.push("🎓 Core Major Required");
            }

            // If all core courses are completed, give appropriate bonus to higher year courses for recommendation diversity
            if (!hasUncompletedCore) {
                const courseLevel = parseInt(course.code.match(/\d/)?.[0] || "1");
                if (courseLevel >= 3) {
                    score += 8; // Extra bonus for higher year courses
                }
            }

            // 1. Major matching
            if (degree) {
                const degreeKeywords = degree.toLowerCase();
                if (degreeKeywords.includes("computer science") || degreeKeywords.includes("software")) {
                    if (course.code.startsWith("CSSE") || course.code.startsWith("COMP") || course.code.startsWith("INFS")) {
                        score += 10;
                        if (!isCoreUnfinished) {
                            reasons.push("Major Related");
                        }
                    }
                } else if (degreeKeywords.includes("business") || degreeKeywords.includes("commerce")) {
                    if (course.code.startsWith("MGTS") || course.code.startsWith("FINM")) {
                        score += 10;
                        if (!isCoreUnfinished) {
                            reasons.push("Major Related");
                        }
                    }
                }
            }

            // 2. Year level adaptation
            const courseLevel = parseInt(course.code.match(/\d/)?.[0] || "1");
            const yearDiff = Math.abs(courseLevel - currentYear);
            
            if (yearDiff === 0) {
                score += 15;
                reasons.push("Year Level Match");
            } else if (yearDiff === 1) {
                score += 8;
                if (courseLevel > currentYear) {
                    reasons.push("Advanced Course");
                }
            } else if (yearDiff > 2) {
                score -= 5;
            }

            // 3. Interest area matching
            const matchingInterests =
                course.relatedAreas?.filter((area) =>
                    interests.some(
                        (interest: string) =>
                            area.toLowerCase() === interest.toLowerCase()
                    )
                ) || [];
            if (matchingInterests.length > 0) {
                score += matchingInterests.length * 5;
                reasons.push(`Matches ${matchingInterests.length} interests`);
            }

            // 4. Weekly study hours matching
            const weeklyHours = course.peerData.weeklyHours;
            const capacityDiff = Math.abs(weeklyCapacity - weeklyHours);
            
            if (capacityDiff < 5) {
                score += 8;
                reasons.push("Good Timing");
            } else if (capacityDiff > 15) {
                score -= 3;
            }

            // 5. Workload tolerance matching
            if (workloadTolerance === "low" && weeklyHours >= 10 && weeklyHours <= 14) {
                score += 8;
                reasons.push("Light Workload");
            } else if (workloadTolerance === "medium" && weeklyHours >= 14 && weeklyHours <= 18) {
                score += 8;
                reasons.push("Balanced Workload");
            } else if (workloadTolerance === "high" && weeklyHours >= 18 && weeklyHours <= 25) {
                score += 8;
                reasons.push("High Challenge");
            }

            // 6. Theory-practice preference matching
            const coursePractice = 100 - course.peerData.theoryPracticeRatio;
            const preferenceDiff = Math.abs(theoryPractice - coursePractice);
            if (preferenceDiff < 15) {
                score += 10;
                reasons.push(theoryPractice > 50 ? "Practice-oriented" : "Theory Strong");
            } else if (preferenceDiff < 30) {
                score += 5;
            }

            // 7. Group project attitude matching
            if (
                groupworkPref === "avoid" &&
                course.peerData.groupworkIntensity <= 2
            ) {
                score += 6;
                reasons.push("Individual Projects");
            } else if (
                groupworkPref === "prefer" &&
                course.peerData.groupworkIntensity >= 4
            ) {
                score += 6;
                reasons.push("Team Collaboration");
            } else if (
                groupworkPref === "neutral" &&
                course.peerData.groupworkIntensity >= 2 &&
                course.peerData.groupworkIntensity <= 4
            ) {
                score += 4;
            }

            // 8. Graduation goals
            if (gradSemester) {
                const semesterMap = {
                    "2025-S1": 1, "2025-S2": 2, "2026-S1": 3, "2026-S2": 4,
                    "2027-S1": 5, "2027-S2": 6, "2028-S1": 7, "2028-S2": 8
                };
                const targetSemester = semesterMap[gradSemester as keyof typeof semesterMap] || 8;
                const currentSemester = (currentYear - 1) * 2 + 1;
                const remainingSemesters = targetSemester - currentSemester;

                if (remainingSemesters <= 2 && (course.impactIndex || 0) > 70) {
                    score += 12;
                    reasons.push("Graduation Sprint");
                }
            }

            // 9. Career impact
            if (course.impactIndex && course.impactIndex > 65) {
                score += 12; // Increase career impact weight
                reasons.push("Career Boost");
            }

            // 10. Peer reputation
            if (course.peerData.sampleSize > 40) {
                score += 8;
                reasons.push("Excellent Reputation");
            }


            // Prerequisite course completion penalty
            if (course.prerequisites.length > 0) {
                const unmetPrereqs = course.prerequisites.filter(prereq =>
                    !completed.includes(prereq)
                );
                if (unmetPrereqs.length > 0) {
                    score -= unmetPrereqs.length * 3; // Deduct 3 points for each uncompleted prerequisite
                }
            }

            // 11. Completed course relevance
            const relatedCompleted = course.prerequisites.filter(prereq => 
                completed.includes(prereq)
            );
            if (relatedCompleted.length > 0) {
                score += relatedCompleted.length * 4;
                reasons.push("Knowledge Bridge");
            }

            return {
                ...course,
                recommendScore: score,
                recommendReasons: reasons,
            };
        });

        // Sort by score and return top recommendations
        return scored
            .sort((a, b) => b.recommendScore - a.recommendScore)
            .slice(0, 7);
    }, [userProfile]);

    // Top 3 high priority recommendations
    const topPicks = recommendations.slice(0, 3);

    // Next best courses - worth considering (4th-7th place, fixed 4 courses)
    const nextBest = recommendations.slice(3, 7);


    // Courses to consider
    // toConsider section removed

    const getMatchPercentage = useCallback((score: number) => {
        return Math.min(100, Math.round((score / 100) * 100));
    }, []);

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="text-center space-y-3">
                <div className="flex justify-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center">
                        <Sparkles className="w-10 h-10 text-white" />
                    </div>
                </div>
                <div>
                    <h2 className="text-gray-900">Personalized Course Recommendations</h2>
                    <p className="text-gray-600 mt-2">
                        Intelligently recommended based on your interests, learning preferences and career goals
                    </p>
                </div>
            </div>

            {/* User Preferences Summary */}
            <Card className="p-5 bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                        <User className="w-5 h-5 text-purple-600" />
                        Your Learning Profile
                    </h3>
                    <Badge className="bg-purple-600 text-white text-xs">
                        Real-time Update
                    </Badge>
                </div>

                {/* Basic Information */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                    <div className="p-2.5 bg-white/60 rounded-lg">
                        <p className="text-sm text-gray-600 mb-0.5">📚 Major</p>
                        <p className="text-[13px] text-gray-900 font-semibold">
                            {userProfile.degree?.split("of ")[1] || "Not set"}
                        </p>
                    </div>
                    <div className="p-2.5 bg-white/60 rounded-lg">
                        <p className="text-sm text-gray-600 mb-0.5">
                            📅 Current Year
                        </p>
                        <p className="text-[13px] text-gray-900 font-semibold">
                            {userProfile.currentYear || "Not set"}
                        </p>
                    </div>
                    <div className="p-2.5 bg-white/60 rounded-lg">
                        <p className="text-sm text-gray-600 mb-0.5">
                            🎓 Target Graduation
                        </p>
                        <p className="text-[13px] text-gray-900 font-semibold">
                            {userProfile.gradSemester || "Not set"}
                        </p>
                    </div>
                    <div className="p-2.5 bg-white/60 rounded-lg">
                        <p className="text-sm text-gray-600 mb-0.5">
                            ⏰ Weekly Study Hours
                        </p>
                        <p className="text-[13px] text-gray-900 font-semibold">
                            {userProfile.weeklyCapacity || 55}h/week
                        </p>
                    </div>
                </div>

                {/* Learning Preferences */}
                <div className="pt-3 border-t border-purple-200">
                    <p className="text-sm text-gray-700 font-semibold mb-2">
                        🎯 Learning Preference Settings
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
                        <div className="p-2.5 bg-white/60 rounded-lg">
                            <p className="text-sm text-gray-600 mb-0.5">
                                Workload Tolerance
                            </p>
                            <p className="text-[13px] text-gray-900 font-semibold">
                                {userProfile.workloadTolerance === "low"
                                    ? "🟢 Light Mode"
                                    : userProfile.workloadTolerance === "high"
                                    ? "🔴 High Intensity Mode"
                                    : "🟡 Standard Mode"}
                            </p>
                        </div>
                        <div className="p-2.5 bg-white/60 rounded-lg">
                            <p className="text-sm text-gray-600 mb-0.5">
                                Course Type Preference
                            </p>
                            <p className="text-[13px] text-gray-900 font-semibold">
                                {userProfile.theoryVsPractice < 40
                                    ? "📖 Theory-focused"
                                    : userProfile.theoryVsPractice > 60
                                    ? "💻 Practice-focused"
                                    : "⚖️ Theory-Practice Balanced"}
                            </p>
                        </div>
                        <div className="p-2.5 bg-white/60 rounded-lg">
                            <p className="text-sm text-gray-600 mb-0.5">
                                Group Project Attitude
                            </p>
                            <p className="text-[13px] text-gray-900 font-semibold">
                                {userProfile.groupworkPreference === "avoid"
                                    ? "🚫 Avoid"
                                    : userProfile.groupworkPreference ===
                                      "prefer"
                                    ? "👥 Prefer Team"
                                    : "➖ Neutral"}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Interest Areas */}
                <div className="pt-3 border-t border-purple-200">
                    <p className="text-sm text-gray-700 font-semibold mb-2">
                        💡 Interest Areas ({userProfile.interests?.length || 0} selected)
                    </p>
                    {userProfile.interests &&
                    userProfile.interests.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                            {userProfile.interests.map(
                                (interest: string, index: number) => (
                                    <Badge
                                        key={index}
                                        variant="secondary"
                                        className="bg-purple-100 text-purple-700 hover:bg-purple-200 text-xs"
                                    >
                                        {interest}
                                    </Badge>
                                )
                            )}
                        </div>
                    ) : (
                        <p className="text-xs text-gray-500 italic">
                            Interest areas not set yet, please go to "Settings" page to complete
                        </p>
                    )}
                </div>

                {/* Completed Courses */}
                <div className="pt-3 border-t border-purple-200">
                    <p className="text-sm text-gray-700 font-semibold mb-2">
                        ✅ Completed Courses (
                        {userProfile.completedCourses?.length || 0} courses)
                    </p>
                    {userProfile.completedCourses &&
                    userProfile.completedCourses.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                            {userProfile.completedCourses
                                .slice(0, 8)
                                .map((course: string, index: number) => (
                                    <Badge
                                        key={index}
                                        variant="outline"
                                        className="border-green-300 text-green-700 text-xs"
                                    >
                                        {course}
                                    </Badge>
                                ))}
                            {userProfile.completedCourses.length > 8 && (
                                <Badge
                                    variant="outline"
                                    className="border-gray-300 text-gray-600 text-xs"
                                >
                                    +{userProfile.completedCourses.length - 8}{" "}
                                    courses
                                </Badge>
                            )}
                        </div>
                    ) : (
                        <p className="text-xs text-gray-500 italic">
                            No completed course records yet
                        </p>
                    )}
                </div>

                {/* Tips */}
                <div className="mt-3 p-2.5 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-xs text-blue-900 flex items-center gap-2">
                        <Sparkles className="w-3 h-3" />
                        After modifying personal information in the "Settings" page, this will update in real-time and recommendations will be recalculated
                    </p>
                </div>
            </Card>

            {/* Top Picks */}
            <div className="space-y-4">
                <div className="flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-purple-600" />
                    <h3 className="text-gray-900">🎯 Highly Recommended</h3>
                    <Badge className="bg-purple-600 text-white">TOP 3</Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                    {topPicks.map((course, idx) => {
                        const isExpanded = expandedCourses.has(course.code);
                        return (
                            <Card
                                key={course.code}
                                className="p-5 hover:shadow-lg transition-shadow relative overflow-hidden flex flex-col"
                            >
                                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-purple-500 to-blue-500 rounded-bl-3xl flex items-center justify-center">
                                    <span className="text-white text-xl">
                                        #{idx + 1}
                                    </span>
                                </div>

                                <div className="space-y-3 flex-1 flex flex-col">
                                    <div>
                                        <div className="flex items-start justify-between mb-2">
                                            <div className="flex-1 pr-12">
                                                <h4 className="text-gray-900">
                                                    {course.code}
                                                </h4>
                                                <p className="text-sm text-gray-600 line-clamp-2">
                                                    {course.name}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-2 mb-3">
                                            <Progress
                                                value={getMatchPercentage(
                                                    course.recommendScore
                                                )}
                                                className="h-2 flex-1"
                                            />
                                            <span className="text-sm text-purple-600">
                                                {getMatchPercentage(
                                                    course.recommendScore
                                                )}
                                                % Match
                                            </span>
                                        </div>
                                    </div>

                                    <div className="space-y-1.5 min-h-[60px]">
                                        {course.recommendReasons
                                            .slice(0, 3)
                                            .map(
                                                (reason: string, i: number) => (
                                                    <div
                                                        key={i}
                                                        className="flex items-center gap-2 text-xs text-gray-600"
                                                    >
                                                        <CheckCircle2 className="w-3 h-3 text-green-600" />
                                                        <span>{reason}</span>
                                                    </div>
                                                )
                                            )}
                                    </div>

                                    <div className="mt-auto space-y-3">
                                        <div className="pt-3 border-t flex items-center justify-between text-sm">
                                            <div className="flex items-center gap-2 text-gray-600">
                                                <Clock className="w-4 h-4" />
                                                <span>
                                                    {
                                                        course.peerData
                                                            .weeklyHours
                                                    }
                                                    h/week
                                                </span>
                                            </div>
                                            <Badge variant="outline">
                                                {course.credits} credits
                                            </Badge>
                                        </div>

                                        {/* View Details Button */}
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() =>
                                                toggleCourseExpansion(
                                                    course.code
                                                )
                                            }
                                            className="w-full"
                                        >
                                            {isExpanded ? (
                                                <>
                                                    <ChevronUp className="w-4 h-4 mr-2" />
                                                    Hide Details
                                                </>
                                            ) : (
                                                <>
                                                    <ChevronDown className="w-4 h-4 mr-2" />
                                                    View Details
                                                </>
                                            )}
                                        </Button>
                                    </div>

                                    {/* Expanded Details */}
                                    {isExpanded && (
                                        <div className="pt-4 border-t space-y-4">
                                            {/* Course Description */}
                                            <div>
                                                <p className="text-sm text-gray-700 mb-2">
                                                    📖 Course Description
                                                </p>
                                                <p className="text-sm text-gray-600">
                                                    {course.description}
                                                </p>
                                            </div>

                                            {/* Peer Data Details */}
                                            <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                                <p className="text-sm text-gray-700 mb-3">
                                                    👥 Peer Feedback Details
                                                </p>
                                                <div className="space-y-2 text-sm">
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-2">
                                                            <FileText className="w-4 h-4 text-gray-500" />
                                                            <span className="text-gray-600">
                                                                Assignment Density
                                                            </span>
                                                        </div>
                                                        <div className="flex gap-0.5">
                                                            {[...Array(5)].map(
                                                                (_, i) => (
                                                                    <Star
                                                                        key={i}
                                                                        className={`w-3 h-3 ${
                                                                            i <
                                                                            course
                                                                                .peerData
                                                                                .assignmentDensity
                                                                                ? "fill-amber-400 text-amber-400"
                                                                                : "text-gray-300"
                                                                        }`}
                                                                    />
                                                                )
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-2">
                                                            <Users className="w-4 h-4 text-gray-500" />
                                                            <span className="text-gray-600">
                                                                Group Work Intensity
                                                            </span>
                                                        </div>
                                                        <div className="flex gap-0.5">
                                                            {[...Array(5)].map(
                                                                (_, i) => (
                                                                    <Star
                                                                        key={i}
                                                                        className={`w-3 h-3 ${
                                                                            i <
                                                                            course
                                                                                .peerData
                                                                                .groupworkIntensity
                                                                                ? "fill-blue-400 text-blue-400"
                                                                                : "text-gray-300"
                                                                        }`}
                                                                    />
                                                                )
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center justify-between">
                                                        <div className="flex items-center gap-2">
                                                            <BookOpen className="w-4 h-4 text-gray-500" />
                                                            <span className="text-gray-600">
                                                                Theory/Practice
                                                            </span>
                                                        </div>
                                                        <span className="text-gray-900">
                                                            {
                                                                course.peerData
                                                                    .theoryPracticeRatio
                                                            }
                                                            %/
                                                            {100 -
                                                                course.peerData
                                                                    .theoryPracticeRatio}
                                                            %
                                                        </span>
                                                    </div>
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-gray-600">
                                                            Sample Size
                                                        </span>
                                                        <span className="text-gray-900">
                                                            {
                                                                course.peerData
                                                                    .sampleSize
                                                            }{" "}
                                                            peers
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Assessment Visualization */}
                                            <div>
                                                <p className="text-sm text-gray-700 mb-3">
                                                    📊 Assessment Method
                                                </p>
                                                <AssessmentVisualization
                                                    assessment={
                                                        course.assessment
                                                    }
                                                    showPieLabels={false}
                                                />
                                            </div>

                                            {/* Skills Covered */}
                                            {course.skills.length > 0 && (
                                                <div>
                                                    <p className="text-sm text-gray-700 mb-2">
                                                        🎯 Skills Covered
                                                    </p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {course.skills.map(
                                                            (skill) => (
                                                                <Badge
                                                                    key={skill}
                                                                    variant="secondary"
                                                                    className="text-xs"
                                                                >
                                                                    {skill}
                                                                </Badge>
                                                            )
                                                        )}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Prerequisites */}
                                            {course.prerequisites.length >
                                                0 && (
                                                <div>
                                                    <p className="text-sm text-gray-700 mb-2">
                                                        ⚠️ Prerequisites
                                                    </p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {course.prerequisites.map(
                                                            (prereq) => (
                                                                <Badge
                                                                    key={prereq}
                                                                    variant="outline"
                                                                    className="text-xs"
                                                                >
                                                                    {prereq}
                                                                </Badge>
                                                            )
                                                        )}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Peer Experiences */}
                                            {course.experiences &&
                                                course.experiences.length >
                                                    0 && (
                                                    <div>
                                                        <p className="text-sm text-gray-700 mb-2">
                                                            💬 Peer Experiences
                                                        </p>
                                                        <div className="space-y-2">
                                                            {course.experiences
                                                                .slice(0, 2)
                                                                .map(
                                                                    (
                                                                        exp,
                                                                        expIdx
                                                                    ) => (
                                                                        <div
                                                                            key={
                                                                                expIdx
                                                                            }
                                                                            className="p-3 bg-gray-50 rounded-lg"
                                                                        >
                                                                            <p className="text-sm text-gray-700">
                                                                                {
                                                                                    exp.content
                                                                                }
                                                                            </p>
                                                                            <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                                                                                <span>
                                                                                    👍{" "}
                                                                                    {
                                                                                        exp.likes
                                                                                    }
                                                                                </span>
                                                                                <span>
                                                                                    {
                                                                                        exp.semester
                                                                                    }
                                                                                </span>
                                                                                {exp.outcome && (
                                                                                    <span className="text-purple-600">
                                                                                        →{" "}
                                                                                        {
                                                                                            exp.outcome
                                                                                        }
                                                                                    </span>
                                                                                )}
                                                                            </div>
                                                                        </div>
                                                                    )
                                                                )}
                                                        </div>
                                                    </div>
                                                )}
                                        </div>
                                    )}
                                </div>
                            </Card>
                        );
                    })}
                </div>
            </div>

            {/* Next Best */}
            {nextBest.length > 0 && (
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <Target className="w-5 h-5 text-blue-600" />
                        <h3 className="text-gray-900">Worth Considering</h3>
                    </div>
                    <div className="space-y-3">
                        {nextBest.map((course) => {
                            const isExpanded = expandedCourses.has(course.code);
                            return (
                                <Card
                                    key={course.code}
                                    className="p-4 hover:shadow-md transition-shadow"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-start justify-between mb-2">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-3 mb-1">
                                                        <h4 className="text-gray-900">
                                                            {course.code}
                                                        </h4>
                                                        <Badge
                                                            variant="outline"
                                                            className="text-xs"
                                                        >
                                                            {course.credits}{" "}
                                                            credits
                                                        </Badge>
                                                        <div className="flex items-center gap-1 text-xs text-purple-600">
                                                            <Sparkles className="w-3 h-3" />
                                                            {getMatchPercentage(
                                                                course.recommendScore
                                                            )}
                                                            % Match
                                                        </div>
                                                    </div>
                                                    <p className="text-sm text-gray-600">
                                                        {course.name}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap gap-2 mt-2">
                                                {course.recommendReasons
                                                    .slice(0, 4)
                                                    .map(
                                                        (
                                                            reason: string,
                                                            i: number
                                                        ) => (
                                                            <Badge
                                                                key={i}
                                                                variant="secondary"
                                                                className="text-xs"
                                                            >
                                                                {reason}
                                                            </Badge>
                                                        )
                                                    )}
                                            </div>
                                            {isExpanded && (
                                                <div className="pt-4 mt-4 border-t space-y-4">
                                                    {/* Course Description */}
                                                    <div>
                                                        <p className="text-sm text-gray-700 mb-2">
                                                            📖 Course Description
                                                        </p>
                                                        <p className="text-sm text-gray-600">
                                                            {course.description}
                                                        </p>
                                                    </div>

                                                    {/* Peer Data Details */}
                                                    <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                                        <p className="text-sm text-gray-700 mb-3">
                                                            👥 Peer Feedback Details
                                                        </p>
                                                        <div className="space-y-2 text-sm">
                                                            <div className="flex items-center justify-between">
                                                                <div className="flex items-center gap-2">
                                                                    <FileText className="w-4 h-4 text-gray-500" />
                                                                    <span className="text-gray-600">
                                                                        Assignment Density
                                                                    </span>
                                                                </div>
                                                                <div className="flex gap-0.5">
                                                                    {[
                                                                        ...Array(
                                                                            5
                                                                        ),
                                                                    ].map(
                                                                        (
                                                                            _,
                                                                            i
                                                                        ) => (
                                                                            <Star
                                                                                key={
                                                                                    i
                                                                                }
                                                                                className={`w-3 h-3 ${
                                                                                    i <
                                                                                    course
                                                                                        .peerData
                                                                                        .assignmentDensity
                                                                                        ? "fill-amber-400 text-amber-400"
                                                                                        : "text-gray-300"
                                                                                }`}
                                                                            />
                                                                        )
                                                                    )}
                                                                </div>
                                                            </div>
                                                            <div className="flex items-center justify-between">
                                                                <div className="flex items-center gap-2">
                                                                    <Users className="w-4 h-4 text-gray-500" />
                                                                    <span className="text-gray-600">
                                                                        Group Work Intensity
                                                                    </span>
                                                                </div>
                                                                <div className="flex gap-0.5">
                                                                    {[
                                                                        ...Array(
                                                                            5
                                                                        ),
                                                                    ].map(
                                                                        (
                                                                            _,
                                                                            i
                                                                        ) => (
                                                                            <Star
                                                                                key={
                                                                                    i
                                                                                }
                                                                                className={`w-3 h-3 ${
                                                                                    i <
                                                                                    course
                                                                                        .peerData
                                                                                        .groupworkIntensity
                                                                                        ? "fill-blue-400 text-blue-400"
                                                                                        : "text-gray-300"
                                                                                }`}
                                                                            />
                                                                        )
                                                                    )}
                                                                </div>
                                                            </div>
                                                            <div className="flex items-center justify-between">
                                                                <div className="flex items-center gap-2">
                                                                    <BookOpen className="w-4 h-4 text-gray-500" />
                                                                    <span className="text-gray-600">
                                                                        Theory/Practice
                                                                    </span>
                                                                </div>
                                                                <span className="text-gray-900">
                                                                    {
                                                                        course
                                                                            .peerData
                                                                            .theoryPracticeRatio
                                                                    }
                                                                    %/
                                                                    {100 -
                                                                        course
                                                                            .peerData
                                                                            .theoryPracticeRatio}
                                                                    %
                                                                </span>
                                                            </div>
                                                            <div className="flex items-center justify-between">
                                                                <span className="text-gray-600">
                                                                    Sample Size
                                                                </span>
                                                                <span className="text-gray-900">
                                                                    {
                                                                        course
                                                                            .peerData
                                                                            .sampleSize
                                                                    }{" "}
                                                                    peers
                                                                </span>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Assessment Visualization */}
                                                    <div>
                                                        <p className="text-sm text-gray-700 mb-3">
                                                            📊 Assessment Method
                                                        </p>
                                                        <AssessmentVisualization
                                                            assessment={
                                                                course.assessment
                                                            }
                                                        />
                                                    </div>

                                                    {/* Skills Covered */}
                                                    {course.skills.length >
                                                        0 && (
                                                        <div>
                                                            <p className="text-sm text-gray-700 mb-2">
                                                                🎯 Skills Covered
                                                            </p>
                                                            <div className="flex flex-wrap gap-2">
                                                                {course.skills.map(
                                                                    (skill) => (
                                                                        <Badge
                                                                            key={
                                                                                skill
                                                                            }
                                                                            variant="secondary"
                                                                            className="text-xs"
                                                                        >
                                                                            {
                                                                                skill
                                                                            }
                                                                        </Badge>
                                                                    )
                                                                )}
                                                            </div>
                                                        </div>
                                                    )}

                                                    {/* Prerequisites */}
                                                    {course.prerequisites
                                                        .length > 0 && (
                                                        <div>
                                                            <p className="text-sm text-gray-700 mb-2">
                                                                ⚠️ Prerequisites
                                                            </p>
                                                            <div className="flex flex-wrap gap-2">
                                                                {course.prerequisites.map(
                                                                    (
                                                                        prereq
                                                                    ) => (
                                                                        <Badge
                                                                            key={
                                                                                prereq
                                                                            }
                                                                            variant="outline"
                                                                            className="text-xs"
                                                                        >
                                                                            {
                                                                                prereq
                                                                            }
                                                                        </Badge>
                                                                    )
                                                                )}
                                                            </div>
                                                        </div>
                                                    )}

                                                    {/* Peer Experiences */}
                                                    {course.experiences &&
                                                        course.experiences
                                                            .length > 0 && (
                                                            <div>
                                                                <p className="text-sm text-gray-700 mb-2">
                                                                    💬 Peer Experiences
                                                                </p>
                                                                <div className="space-y-2">
                                                                    {course.experiences
                                                                        .slice(
                                                                            0,
                                                                            2
                                                                        )
                                                                        .map(
                                                                            (
                                                                                exp,
                                                                                expIdx
                                                                            ) => (
                                                                                <div
                                                                                    key={
                                                                                        expIdx
                                                                                    }
                                                                                    className="p-3 bg-gray-50 rounded-lg"
                                                                                >
                                                                                    <p className="text-sm text-gray-700">
                                                                                        {
                                                                                            exp.content
                                                                                        }
                                                                                    </p>
                                                                                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                                                                                        <span>
                                                                                            👍{" "}
                                                                                            {
                                                                                                exp.likes
                                                                                            }
                                                                                        </span>
                                                                                        <span>
                                                                                            {
                                                                                                exp.semester
                                                                                            }
                                                                                        </span>
                                                                                        {exp.outcome && (
                                                                                            <span className="text-purple-600">
                                                                                                →{" "}
                                                                                                {
                                                                                                    exp.outcome
                                                                                                }
                                                                                            </span>
                                                                                        )}
                                                                                    </div>
                                                                                </div>
                                                                            )
                                                                        )}
                                                                </div>
                                                            </div>
                                                        )}
                                                </div>
                                            )}
                                        </div>

                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() =>
                                                toggleCourseExpansion(
                                                    course.code
                                                )
                                            }
                                        >
                                            {isExpanded ? (
                                                <ChevronDown className="w-4 h-4" />
                                            ) : (
                                                <ChevronRight className="w-4 h-4" />
                                            )}
                                        </Button>
                                    </div>
                                </Card>
                            );
                        })}
                    </div>
                </div>
            )}
            {/* Tips */}
            <Card className="p-4 bg-blue-50 border-blue-200">
                <div className="flex gap-3">
                    <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-blue-900">
                        <p className="mb-1">💡 Recommendation Tips</p>
                        <ul className="space-y-1 text-blue-800 text-xs ml-4 list-disc">
                            <li>
                                Recommendation algorithm is based on your learning preferences, completed courses and career goals
                            </li>
                            <li>The higher the match percentage, the more the course fits your personal profile</li>
                            <li>Recommend making final decisions based on prerequisite requirements and semester planning</li>
                            <li>Update preferences in "Personal Settings" for more accurate recommendations</li>
                        </ul>
                    </div>
                </div>
            </Card>
        </div>
    );
}
