import Tooltip from '../common/Tooltip';
import { cn } from '../../utils/cn';

export default function RecommendationScore({ score, label = 'Relevance', size = 'md' }) {
  const tone =
    score >= 90
      ? 'text-status-success border-status-success/30 bg-status-success/10'
      : score >= 80
      ? 'text-accent-primary border-accent-primary/30 bg-accent-primary/10'
      : 'text-accent-secondary border-accent-secondary/30 bg-accent-secondary/10';

  return (
    <Tooltip content="Topic alignment & audience demand score (not a guaranteed view prediction)">
      <div
        className={cn(
          'inline-flex items-center gap-1.5 rounded-lg border font-semibold tabular-nums cursor-help',
          size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs',
          tone
        )}
      >
        <span>{score}/100</span>
        <span className="font-normal opacity-80">{label}</span>
      </div>
    </Tooltip>
  );
}
