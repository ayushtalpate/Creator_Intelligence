import { useState } from 'react';
import {
  Clock,
  Download,
  Eye,
  MessageSquare,
  Share2,
  ThumbsUp,
  UserMinus,
  UserPlus,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { toast } from 'sonner';
import PageHeader from '../../components/layout/PageHeader';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { DashboardSkeleton } from '../../components/common/Skeleton';
import ErrorState from '../../components/common/ErrorState';
import MetricCard from '../../components/analytics/MetricCard';
import AnalyticsChart from '../../components/analytics/AnalyticsChart';
import DateRangeFilter from '../../components/analytics/DateRangeFilter';
import { useDemo } from '../../context/DemoContext';
import { useAsyncData } from '../../hooks/useAsyncData';
import { analyticsService } from '../../services/analyticsService';
import {
  formatDuration,
  formatNumber,
  formatPercent,
  formatWatchHours,
} from '../../utils/formatters';
import { cn } from '../../utils/cn';

const SELECTABLE_METRICS = [
  { key: 'views', label: 'Views', color: '#8B5CF6' },
  { key: 'watchTimeHrs', label: 'Watch Time (hrs)', color: '#6366F1' },
  { key: 'subscribers', name: 'Subscribers', label: 'Subscribers', color: '#22C55E' },
];

export default function ChannelAnalytics() {
  const { dateRange, setDateRange } = useDemo();
  const [comparePrevious, setComparePrevious] = useState(true);
  const [selectedMetric, setSelectedMetric] = useState('views');

  const { data, loading, error, reload } = useAsyncData(
    () => analyticsService.getChannelAnalytics(dateRange),
    [dateRange]
  );

  const handleExport = () => {
    if (!data) return;
    const csvRows = [
      ['Date', 'Views', 'Previous Views', 'Watch Time (hrs)', 'Subscribers', 'Engagement (%)'],
      ...data.series.map((r) => [
        r.date,
        r.views,
        r.prevViews,
        r.watchTimeHrs,
        r.subscribers,
        r.engagement,
      ]),
    ];
    const blob = new Blob([csvRows.map((e) => e.join(',')).join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `creatorpulse-channel-analytics-${dateRange}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success('Exported channel analytics CSV report');
  };

  if (loading && !data) return <DashboardSkeleton />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  const { summary, series, subscriberFlow, trafficSources, categoryPerformance } = data;
  const activeMetricCfg =
    SELECTABLE_METRICS.find((m) => m.key === selectedMetric) || SELECTABLE_METRICS[0];

  const mainSeries = [
    { key: activeMetricCfg.key, name: activeMetricCfg.label, color: activeMetricCfg.color },
    ...(comparePrevious && activeMetricCfg.key === 'views'
      ? [{ key: 'prevViews', name: 'Previous Period', color: '#64748B', dashed: true }]
      : []),
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Channel Analytics"
        subtitle="Deep performance breakdown across reach, watch time, subscriber retention, and traffic sources."
        actions={
          <>
            <DateRangeFilter value={dateRange} onChange={setDateRange} />
            <Button
              variant={comparePrevious ? 'primary' : 'secondary'}
              size="sm"
              onClick={() => setComparePrevious((v) => !v)}
            >
              {comparePrevious ? 'Comparing Previous' : 'Compare Period'}
            </Button>
            <Button variant="secondary" size="sm" icon={Download} onClick={handleExport}>
              Export CSV
            </Button>
          </>
        }
      />

      {/* Core Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          label="Views"
          value={formatNumber(summary.views)}
          change={summary.viewsChange}
          subtitle="YouTube Analytics"
          icon={Eye}
        />
        <MetricCard
          label="Watch Time"
          value={formatWatchHours(summary.watchTimeHours)}
          change={summary.watchTimeChange}
          subtitle="Total hours watched"
          icon={Clock}
        />
        <MetricCard
          label="Subscribers Gained / Lost"
          value={`+${formatNumber(summary.subscribersGained)} / -${formatNumber(summary.subscribersLost)}`}
          subtitle={`Net +${formatNumber(summary.subscribersGained - summary.subscribersLost)}`}
          icon={UserPlus}
        />
        <MetricCard
          label="Avg View Duration"
          value={formatDuration(summary.avgViewDurationSec)}
          subtitle={
            summary.avgPercentageViewed !== null
              ? `${formatPercent(summary.avgPercentageViewed)} avg viewed`
              : 'Avg % unavailable'
          }
          icon={UserMinus}
          tooltip="Average watch duration and percentage viewed across public uploads."
        />
      </div>

      {/* Secondary Engagement Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard label="Likes" value={formatNumber(summary.likes)} icon={ThumbsUp} />
        <MetricCard label="Comments" value={formatNumber(summary.comments)} icon={MessageSquare} />
        <MetricCard
          label="Shares"
          value={summary.shares !== null ? formatNumber(summary.shares) : 'Unavailable'}
          subtitle="When reported by YouTube API"
          icon={Share2}
        />
      </div>

      {/* Main Interactive Metric Trend */}
      <AnalyticsChart
        title={`${activeMetricCfg.label} Trend`}
        subtitle="Switch metrics to inspect daily or monthly channel momentum"
        type="area"
        data={series}
        xKey="date"
        series={mainSeries}
        height={300}
        rightSlot={
          <div className="inline-flex rounded-lg bg-bg-secondary p-0.5 border border-border-subtle">
            {SELECTABLE_METRICS.map((m) => (
              <button
                key={m.key}
                type="button"
                onClick={() => setSelectedMetric(m.key)}
                className={cn(
                  'px-2.5 py-1 rounded-md text-xs font-medium transition-colors',
                  selectedMetric === m.key
                    ? 'bg-bg-card text-text-primary shadow-sm'
                    : 'text-text-secondary hover:text-text-primary'
                )}
              >
                {m.label}
              </button>
            ))}
          </div>
        }
      />

      {/* Subscriber Growth & Engagement Trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <AnalyticsChart
          title="Subscriber Flow (Gained vs Lost)"
          subtitle="Weekly subscriber acquisition and churn balance"
          type="bar"
          data={subscriberFlow}
          xKey="period"
          series={[
            { key: 'gained', name: 'Gained', color: '#22C55E' },
            { key: 'lost', name: 'Lost', color: '#EF4444' },
          ]}
          height={250}
        />

        <AnalyticsChart
          title="Engagement Rate Trend"
          subtitle="(Likes + Comments + Shares) / Views percentage over time"
          type="line"
          data={series}
          xKey="date"
          valueSuffix="%"
          series={[{ key: 'engagement', name: 'Engagement Rate', color: '#8B5CF6' }]}
          height={250}
        />
      </div>

      {/* Traffic Sources & Content Performance by Category */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-5 space-y-4">
          <div>
            <h3 className="text-base font-semibold text-text-primary">
              Traffic Source Breakdown
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Where viewers discover your content
            </p>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={trafficSources}
                  dataKey="percentage"
                  nameKey="source"
                  innerRadius={52}
                  outerRadius={80}
                  paddingAngle={3}
                >
                  {trafficSources.map((entry) => (
                    <Cell key={entry.source} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val) => `${val}%`}
                  contentStyle={{
                    backgroundColor: '#151923',
                    borderColor: 'rgba(148,163,184,0.2)',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2">
            {trafficSources.map((src) => (
              <div key={src.source} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: src.color }}
                  />
                  <span className="text-text-secondary truncate">{src.source}</span>
                </div>
                <div className="flex items-center gap-3 tabular-nums">
                  <span className="text-text-muted">{formatNumber(src.views)}</span>
                  <span className="font-semibold text-text-primary w-11 text-right">
                    {src.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-text-primary">
                Content Performance by Category
              </h3>
              <p className="text-xs text-text-secondary mt-0.5">
                Average views and engagement across topic pillars
              </p>
            </div>
            <Badge variant="accent">Best: AI Engineering</Badge>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryPerformance}
                layout="vertical"
                margin={{ top: 4, right: 16, left: 24, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" horizontal={false} />
                <XAxis type="number" tickFormatter={formatNumber} tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="category" width={135} tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  formatter={(v) => formatNumber(v)}
                  contentStyle={{
                    backgroundColor: '#151923',
                    borderColor: 'rgba(148,163,184,0.2)',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="avgViews" name="Avg Views" fill="#6366F1" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-border-subtle text-[11px] text-text-muted uppercase">
                  <th className="py-2">Category</th>
                  <th className="py-2 text-right">Videos</th>
                  <th className="py-2 text-right">Avg Views</th>
                  <th className="py-2 text-right">Engagement</th>
                  <th className="py-2 text-right">Retention</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {categoryPerformance.map((cat) => (
                  <tr key={cat.category}>
                    <td className="py-2 font-medium text-text-primary">{cat.category}</td>
                    <td className="py-2 text-right text-text-secondary tabular-nums">{cat.videos}</td>
                    <td className="py-2 text-right text-text-primary tabular-nums">
                      {formatNumber(cat.avgViews)}
                    </td>
                    <td className="py-2 text-right text-accent-primary font-semibold tabular-nums">
                      {formatPercent(cat.engagementRate)}
                    </td>
                    <td className="py-2 text-right text-text-secondary tabular-nums">
                      {formatPercent(cat.avgRetention)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}
