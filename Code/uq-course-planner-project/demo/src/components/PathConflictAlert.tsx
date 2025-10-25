import { Alert, AlertDescription } from './ui/alert';
import { AlertTriangle } from 'lucide-react';

interface PathConflictAlertProps {
  conflicts: Array<{
    type: 'prerequisite' | 'semester' | 'workload' | 'year';
    course: string;
    message: string;
    semester?: string;
  }>;
}

export function PathConflictAlert({ conflicts }: PathConflictAlertProps) {
  if (conflicts.length === 0) return null;

  return (
    <Alert variant="destructive">
      <AlertTriangle className="h-4 w-4" />
      <AlertDescription>
        <p className="mb-2">The following conflicts detected:</p>
        <ul className="list-disc list-inside space-y-1 text-sm">
          {conflicts.map((conflict, idx) => (
            <li key={idx}>
              <strong>{conflict.course}</strong>
              {conflict.semester && <span className="text-gray-500"> ({conflict.semester})</span>}
              : {conflict.message}
            </li>
          ))}
        </ul>
      </AlertDescription>
    </Alert>
  );
}

