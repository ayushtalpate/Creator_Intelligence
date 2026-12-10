import { ArrowDownRight, ArrowUpRight, Info } from 'lucide-react';
import Card from '../common/Card';
import Tooltip from '../common/Tooltip';
import { cn } from '../../utils/cn';

export default function MetricCard({
  label,
  value,
  change,
  subtitle,
  icon: Icon,
  tooltip,
}) {
  const hasChange = change !== undefined && change !== null;
  const isPositive = Number(change) >= 0;

  return (
    <Card hover padding="p-4" className="space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-medium text-text-secondary">
          <span>{label}</span>
          {tooltip && (
            <Tooltip content={tooltip}>
              <Info className="w-3.5 h-3.5 text-text-muted cursor-help" />
            </Tooltip>
          )}
        </div>
        {Icon && <Icon className="w-4 h-4 text-accent-primary shrink-0" />}
      </div>

      <div className="text-xl sm:text-2xl font-semibold tracking-tight text-text-primary tabular-nums">
        {value}
      </div>

      {(hasChange || subtitle) && (
        <div className="flex items-center justify-between gap-2 text-[11px]">
          {hasChange ? (
            <span
              className={cn(
                'inline-flex items-center gap-0.5 font-semibold tabular-nums',
                isPositive ? 'text-status-success' : 'text-status-danger'
              )}
            >
              {isPositive ? (
                <ArrowUpRight className="w-3 h-3" />
              ) : (
                <ArrowDownRight className="w-3 h-3" />
              )}
              {isPositive ? '+' : ''}
              {change}%
            </span>
          ) : (
            <span />
          )}
          {subtitle && <span className="text-text-muted truncate">{subtitle}</span>}
        </div>
      )}
    </Card>
  );
}
