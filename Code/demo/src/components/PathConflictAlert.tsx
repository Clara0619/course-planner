import { Alert, AlertDescription } from './ui/alert';
import { AlertTriangle } from 'lucide-react';

interface PathConflictAlertProps {
  conflicts: Array<{
    type: 'prerequisite' | 'semester' | 'workload';
    course: string;
    message: string;
  }>;
}

export function PathConflictAlert({ conflicts }: PathConflictAlertProps) {
  if (conflicts.length === 0) return null;

  return (
    <Alert variant="destructive">
      <AlertTriangle className="h-4 w-4" />
      <AlertDescription>
        <p className="mb-2">检测到以下冲突:</p>
        <ul className="list-disc list-inside space-y-1 text-sm">
          {conflicts.map((conflict, idx) => (
            <li key={idx}>
              <strong>{conflict.course}</strong>: {conflict.message}
            </li>
          ))}
        </ul>
      </AlertDescription>
    </Alert>
  );
}
