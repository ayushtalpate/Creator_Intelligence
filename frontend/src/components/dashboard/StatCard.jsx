import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { Line, LineChart, ResponsiveContainer } from 'recharts';
import Card from '../common/Card';
import { cn } from '../../utils/cn';

export default function StatCard({
  title,
  value,
  change,
  comparisonLabel = 'vs previous period',
  icon: Icon,
  sparkline = [],
  accentColor = '#8B5CF6',
}) {
  const isPositive = Number(change) >= 0;
  const chartData = sparkline.map((v, idx) => ({ idx, v }));

  return (
    <Card hover padding="p-5" className="flex flex-col justify-between gap-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-xs font-medium text-text-secondary">{title}</span>
          <div className="text-2xl sm:text-[26px] font-semibold tracking-tight text-text-primary mt-1.5 tabular-nums">
            {value}
          </div>
        </div>
        {Icon && (
          <div className="w-9 h-9 rounded-lg bg-accent-primary/10 border border-accent-primary/20 flex items-center justify-center text-accent-primary shrink-0">
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="flex items-end justify-between gap-3">
        <div className="space-y-0.5 min-w-0">
          <div
            className={cn(
              'inline-flex items-center gap-1 text-xs font-semibold tabular-nums',
              isPositive ? 'text-status-success' : 'text-status-danger'
            )}
          >
            {isPositive ? (
              <ArrowUpRight className="w-3.5 h-3.5" />
            ) : (
              <ArrowDownRight className="w-3.5 h-3.5" />
            )}
            {isPositive ? '+' : ''}
            {change}%
          </div>
          <div className="text-[11px] text-text-muted truncate">{comparisonLabel}</div>
        </div>

        {chartData.length > 0 && (
          <div className="w-20 h-9 shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <Line
                  type="monotone"
                  dataKey="v"
                  stroke={isPositive ? accentColor : '#EF4444'}
                  strokeWidth={2}
                  dot={false}
                  isAnimationActive={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </Card>
  );
}
