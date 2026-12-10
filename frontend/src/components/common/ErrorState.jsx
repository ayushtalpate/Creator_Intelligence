import { AlertTriangle, RefreshCw } from 'lucide-react';
import Button from './Button';

export default function ErrorState({
  title = 'Something went wrong',
  message = 'Unable to load this section right now.',
  onRetry,
}) {
  return (
    <div className="rounded-xl border border-status-danger/25 bg-status-danger/5 p-8 flex flex-col items-center text-center">
      <div className="w-10 h-10 rounded-xl bg-status-danger/15 flex items-center justify-center text-status-danger mb-3">
        <AlertTriangle className="w-5 h-5" />
      </div>
      <h3 className="text-sm font-semibold text-text-primary">{title}</h3>
      <p className="text-xs text-text-secondary mt-1 max-w-md">{message}</p>
      {onRetry && (
        <Button variant="secondary" size="sm" icon={RefreshCw} onClick={onRetry} className="mt-4">
          Retry
        </Button>
      )}
    </div>
  );
}
