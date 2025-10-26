import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Legend } from 'recharts';

interface SkillGapRadarProps {
  requiredSkills: string[];
  acquiredSkills: string[];
}

export function SkillGapRadar({ requiredSkills, acquiredSkills }: SkillGapRadarProps) {
  const data = requiredSkills.slice(0, 8).map(skill => ({
    skill: skill.length > 15 ? skill.substring(0, 12) + '...' : skill,
    required: 100,
    acquired: acquiredSkills.includes(skill) ? 100 : 0
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart data={data}>
        <PolarGrid />
        <PolarAngleAxis dataKey="skill" tick={{ fontSize: 11 }} />
        <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
        <Radar
          name="Required Skills"
          dataKey="required"
          stroke="#8b5cf6"
          fill="#8b5cf6"
          fillOpacity={0.3}
        />
        <Radar
          name="Acquired"
          dataKey="acquired"
          stroke="#10b981"
          fill="#10b981"
          fillOpacity={0.5}
        />
        <Legend />
      </RadarChart>
    </ResponsiveContainer>
  );
}
