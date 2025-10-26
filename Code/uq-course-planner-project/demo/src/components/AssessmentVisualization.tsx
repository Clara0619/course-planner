import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface AssessmentVisualizationProps {
  assessment: {
    assignmentWeight: number;
    examWeight: number;
    projectWeight: number;
    quizWeight: number;
  };
  showPieLabels?: boolean;
}

const COLORS = {
  assignment: '#8b5cf6',
  exam: '#ef4444',
  project: '#3b82f6',
  quiz: '#f59e0b'
};

export function AssessmentVisualization({ assessment }: AssessmentVisualizationProps) {
  const data = [
    { name: 'Assignment', value: assessment.assignmentWeight, color: COLORS.assignment },
    { name: 'Exam', value: assessment.examWeight, color: COLORS.exam },
    { name: 'Project', value: assessment.projectWeight, color: COLORS.project },
    { name: 'Quiz', value: assessment.quizWeight, color: COLORS.quiz }
  ].filter(item => item.value > 0);

  return (
    <div className="space-y-3">
      <p className="text-sm text-gray-700">📊 Assessment Structure</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name} ${value}%`}
                outerRadius={60}
                fill="#8884d8"
                dataKey="value"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="space-y-2 text-sm">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between p-2 bg-gray-50 rounded">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-gray-700">{item.name}</span>
              </div>
              <span className="text-gray-900">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
