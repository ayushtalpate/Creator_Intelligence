import { useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Card from '../common/Card';
import DateRangeFilter from '../analytics/DateRangeFilter';
import { formatExactNumber, formatNumber } from '../../utils/formatters';
import { cn } from '../../utils/cn';

function CustomTooltip({ active, payload, label, metric }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl bg-bg-card border border-border-strong px-3.5 py-2.5 shadow-dropdown text-xs">
      <div className="font-semibold text-text-primary mb-1.5">{label}</div>
      {payload.map((entry) => (
        <div key={entry.dataKey} className="flex items-center justify-between gap-4 py-0.5">
          <span className="flex items-center gap-1.5 text-text-secondary">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            {entry.name}
          </span>
          <span className="font-semibold text-text-primary tabular-nums">
            {metric === 'engagement'
              ? `${entry.value}%`
              : formatExactNumber(entry.value)}
          </span>
        </div>
      ))}
    </div>
  );
}

export default function PerformanceChart({ series = [], dateRange, onDateRangeChange }) {
  const [metric, setMetric] = useState('views');

  const metricConfig = {
    views: {
      label: 'Views',
      dataKey: 'views',
      compareKey: 'prevViews',
      color: '#8B5CF6',
    },
    subscribers: {
      label: 'Subscribers',
      dataKey: 'subscribers',
      compareKey: null,
      color: '#6366F1',
    },
  };

  const activeCfg = metricConfig[metric];

  return (
    <Card className="flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-text-primary">
            Performance Overview
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Track channel velocity and compare against the previous cycle
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <div className="inline-flex rounded-lg bg-bg-secondary p-0.5 border border-border-subtle">
            {Object.entries(metricConfig).map(([key, cfg]) => (
              <button
                key={key}
                type="button"
                onClick={() => setMetric(key)}
                className={cn(
                  'px-2.5 py-1 rounded-md text-xs font-medium transition-colors',
                  metric === key
                    ? 'bg-bg-card text-text-primary shadow-sm'
                    : 'text-text-secondary hover:text-text-primary'
                )}
              >
                {cfg.label}
              </button>
            ))}
          </div>
          <DateRangeFilter value={dateRange} onChange={onDateRangeChange} />
        </div>
      </div>

      <div className="h-[290px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={series} margin={{ top: 8, right: 8, left: -12, bottom: 0 }}>
            <defs>
              <linearGradient id="cpPerfFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={activeCfg.color} stopOpacity={0.28} />
                <stop offset="95%" stopColor={activeCfg.color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(148, 163, 184, 0.12)"
              vertical={false}
            />
            <XAxis
              dataKey="date"
              tick={{ fill: '#94A3B8', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={(v) => formatNumber(v)}
              tick={{ fill: '#94A3B8', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip metric={metric} />} />
            {activeCfg.compareKey && (
              <Area
                type="monotone"
                dataKey={activeCfg.compareKey}
                name="Previous period"
                stroke="#64748B"
                strokeWidth={1.5}
                strokeDasharray="4 4"
                fill="none"
              />
            )}
            <Area
              type="monotone"
              dataKey={activeCfg.dataKey}
              name={activeCfg.label}
              stroke={activeCfg.color}
              strokeWidth={2.2}
              fill="url(#cpPerfFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
