import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Activity,
  Award,
  Eye,
  HeartPulse,
  RefreshCw,
  Sparkles,
  Upload,
  Users,
  Video,
} from 'lucide-react';
import { toast } from 'sonner';
import PageHeader from '../../components/layout/PageHeader';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import { DashboardSkeleton } from '../../components/common/Skeleton';
import ErrorState from '../../components/common/ErrorState';
import StatCard from '../../components/dashboard/StatCard';
import PerformanceChart from '../../components/dashboard/PerformanceChart';
import TopVideos from '../../components/dashboard/TopVideos';
import AIInsights from '../../components/dashboard/AIInsights';
import RecommendedContent from '../../components/dashboard/RecommendedContent';
import AnalyticsChart from '../../components/analytics/AnalyticsChart';
import { useDemo } from '../../context/DemoContext';
import { useAsyncData } from '../../hooks/useAsyncData';
import { analyticsService } from '../../services/analyticsService';
import { videoService } from '../../services/videoService';
import { formatNumber, formatPercent, formatRelativeTime } from '../../utils/formatters';

const ACTIVITY_ICON = {
  milestone: Award,
  sync: RefreshCw,
  ai: Sparkles,
  upload: Upload,
};

export default function Dashboard() {
  const navigate = useNavigate();
  const { dateRange, setDateRange, activeChannel, activities, addActivity, recommendations } =
    useDemo();

  const overviewReq = useAsyncData(
    () => analyticsService.getOverview(dateRange),
    [dateRange]
  );
  const growthReq = useAsyncData(() => analyticsService.getGrowth('1y'), []);
  const videosReq = useAsyncData(() => videoService.getVideos(), []);

  const topVideos = useMemo(() => {
    const list = videosReq.data || [];
    return [...list].sort((a, b) => b.views - a.views).slice(0, 5);
  }, [videosReq.data]);

  const handleSync = () => {
    addActivity({
      type: 'sync',
      title: `Synced ${activeChannel?.name || 'CodeWithAlex'} analytics`,
      description: 'Refreshed latest views, subscriber deltas, and comment threads.',
    });
    toast.success('Channel snapshot synchronized');
    overviewReq.reload();
  };

  if (overviewReq.loading && !overviewReq.data) {
    return (
      <div>
        <PageHeader
          title="Good morning, Creator!"
          subtitle="Here's what's happening with your channel."
        />
        <DashboardSkeleton />
      </div>
    );
  }

  if (overviewReq.error) {
    return (
      <ErrorState
        title="Unable to load dashboard analytics"
        message={overviewReq.error}
        onRetry={overviewReq.reload}
      />
    );
  }

  const { kpis, series, insights } = overviewReq.data;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Good morning, Creator!"
        subtitle={`Here's what's happening with ${activeChannel?.name || 'your channel'}.`}
        badge={
          overviewReq.isDemo ? (
            <Badge variant="neutral">Sample Dataset • CodeWithAlex</Badge>
          ) : null
        }
        actions={
          <>
            <Button variant="secondary" size="sm" icon={RefreshCw} onClick={handleSync}>
              Sync Channel
            </Button>
            <Button
              size="sm"
              icon={Sparkles}
              onClick={() => navigate('/recommendations')}
            >
              AI Recommendations
            </Button>
          </>
        }
      />

      {/* A. KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Views"
          value={formatNumber(kpis.totalViews.value)}
          change={kpis.totalViews.change}
          comparisonLabel={`vs ${formatNumber(kpis.totalViews.previous)} prev.`}
          icon={Eye}
          sparkline={kpis.totalViews.sparkline}
          accentColor="#8B5CF6"
        />
        <StatCard
          title="Subscribers"
          value={formatNumber(kpis.subscribers.value)}
          change={kpis.subscribers.change}
          comparisonLabel={`+${formatNumber(kpis.subscribers.netGain)} gained`}
          icon={Users}
          sparkline={kpis.subscribers.sparkline}
          accentColor="#6366F1"
        />
        <StatCard
          title="Total Videos"
          value={kpis.totalVideos.value}
          change={kpis.totalVideos.change}
          comparisonLabel={`+${kpis.totalVideos.newUploads} published in range`}
          icon={Video}
          sparkline={kpis.totalVideos.sparkline}
          accentColor="#22C55E"
        />
        <StatCard
          title="Avg Engagement Rate"
          value={formatPercent(kpis.engagementRate.value)}
          change={kpis.engagementRate.change}
          comparisonLabel={`vs ${formatPercent(kpis.engagementRate.previous)} prev.`}
          icon={HeartPulse}
          sparkline={kpis.engagementRate.sparkline}
          accentColor="#8B5CF6"
        />
      </div>

      {/* B. Performance Overview + D. AI Insights */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2">
          <PerformanceChart
            series={series}
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
          />
        </div>
        <AIInsights insights={insights} />
      </div>

      {/* E. Recommended Next Content */}
      <RecommendedContent recommendations={recommendations} />

      {/* C. Top Performing Videos */}
      <TopVideos videos={topVideos} />

      {/* F. Recent Activity + G. Channel Growth */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <Card className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-text-primary">Recent Activity</h3>
              <p className="text-xs text-text-secondary mt-0.5">
                Uploads, milestones, and sync events
              </p>
            </div>
            <Activity className="w-4 h-4 text-text-muted" />
          </div>

          <div className="space-y-3">
            {activities.slice(0, 5).map((item) => {
              const Icon = ACTIVITY_ICON[item.type] || Activity;
              return (
                <div
                  key={item.id}
                  className="flex items-start gap-3 p-3 rounded-lg bg-bg-secondary/70 border border-border-subtle"
                >
                  <div className="w-8 h-8 rounded-lg bg-accent-primary/10 text-accent-primary flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-medium text-text-primary">{item.title}</div>
                    <p className="text-[11px] text-text-secondary mt-0.5">
                      {item.description}
                    </p>
                    <span className="text-[10px] text-text-muted mt-1 inline-block">
                      {formatRelativeTime(item.timestamp)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <div className="lg:col-span-7">
          <AnalyticsChart
            title="Channel Growth Trajectory"
            subtitle="Monthly net subscriber additions over the past 12 months"
            type="area"
            data={growthReq.data || []}
            xKey="date"
            series={[
              { key: 'subscribers', name: 'New Subscribers', color: '#22C55E' },
            ]}
            height={300}
          />
        </div>
      </div>
    </div>
  );
}
