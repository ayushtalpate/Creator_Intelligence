import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Eye,
  HeartPulse,
  MessageSquare,
  Sparkles,
  Tag,
  ThumbsUp,
  Wand2,
} from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import ErrorState from '../../components/common/ErrorState';
import { DashboardSkeleton } from '../../components/common/Skeleton';
import MetricCard from '../../components/analytics/MetricCard';
import AnalyticsChart from '../../components/analytics/AnalyticsChart';
import { useAsyncData } from '../../hooks/useAsyncData';
import { videoService } from '../../services/videoService';
import {
  formatDate,
  formatDuration,
  formatNumber,
  formatPercent,
} from '../../utils/formatters';

export default function VideoDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: video, loading, error, reload } = useAsyncData(
    () => videoService.getVideoById(id),
    [id]
  );

  if (loading && !video) return <DashboardSkeleton />;
  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!video) {
    return (
      <EmptyState
        title="Video not found"
        description="This video may have been removed or is not part of your synced catalog."
        actionLabel="Back to Video Intelligence"
        onAction={() => navigate('/videos')}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <Link
          to="/videos"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-text-primary"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Video Intelligence
        </Link>
        <Button
          size="sm"
          icon={Wand2}
          onClick={() =>
            navigate('/content-ideas', {
              state: { prefillTopic: `Follow-up to: ${video.title}` },
            })
          }
        >
          Generate Follow-Up Idea
        </Button>
      </div>

      {/* Hero Header Card */}
      <Card className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 relative aspect-video rounded-lg overflow-hidden border border-border-subtle">
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover"
          />
          <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-xs font-mono text-white">
            {formatDuration(video.durationSec)}
          </span>
        </div>

        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="accent">{video.category}</Badge>
            <Badge variant="success">{video.performanceStatus}</Badge>
            <span className="text-xs text-text-muted">
              Published {formatDate(video.publishedAt)}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold text-text-primary leading-snug">
            {video.title}
          </h2>
          <p className="text-sm text-text-secondary leading-relaxed">
            {video.description}
          </p>
          <div className="flex items-center gap-1.5 flex-wrap pt-1">
            <Tag className="w-3.5 h-3.5 text-text-muted mr-1" />
            {video.keywords.map((kw) => (
              <span
                key={kw}
                className="px-2 py-0.5 rounded-md bg-bg-secondary border border-border-subtle text-[11px] text-text-secondary"
              >
                #{kw}
              </span>
            ))}
          </div>
        </div>
      </Card>

      {/* Performance KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <MetricCard label="Views" value={formatNumber(video.views)} icon={Eye} />
        <MetricCard label="Likes" value={formatNumber(video.likes)} icon={ThumbsUp} />
        <MetricCard label="Comments" value={formatNumber(video.comments)} icon={MessageSquare} />
        <MetricCard
          label="Engagement Rate"
          value={formatPercent(video.engagementRate)}
          icon={HeartPulse}
        />
        <MetricCard
          label="Avg View Duration"
          value={formatDuration(video.avgViewDurationSec)}
          subtitle={
            video.avgPercentageViewed
              ? `${formatPercent(video.avgPercentageViewed)} retained`
              : 'Retention unavailable'
          }
          icon={Clock}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <AnalyticsChart
          title="Views Over Time"
          subtitle="Cumulative view trajectory since publish"
          type="area"
          data={video.viewsOverTime}
          xKey="day"
          series={[{ key: 'views', name: 'Views', color: '#8B5CF6' }]}
        />
        <AnalyticsChart
          title="Engagement Growth"
          subtitle="Likes & comments accumulation by week"
          type="bar"
          data={video.engagementSeries}
          xKey="day"
          series={[
            { key: 'likes', name: 'Likes', color: '#6366F1' },
            { key: 'comments', name: 'Comments', color: '#22C55E' },
          ]}
        />
      </div>

      {/* Audience Retention + Metadata Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-6">
          <AnalyticsChart
            title="Audience Retention Curve"
            subtitle="Percentage of viewers watching at each timestamp"
            type="line"
            data={video.retentionCurve}
            xKey="minute"
            valueSuffix="%"
            series={[{ key: 'retention', name: 'Audience Retained', color: '#22C55E' }]}
            height={250}
          />
        </div>

        <Card className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-text-primary">
              Title, Description & Keyword Audit
            </h3>
            <Badge variant="accent">CTR {formatPercent(video.ctr)}</Badge>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-lg bg-bg-secondary border border-border-subtle space-y-1">
              <div className="flex items-center justify-between font-medium text-text-primary">
                <span>Title Analysis</span>
                <span className="text-status-success font-semibold">
                  {video.analysis.titleScore}/100
                </span>
              </div>
              <p className="text-text-secondary">{video.analysis.titleNotes}</p>
            </div>

            <div className="p-3 rounded-lg bg-bg-secondary border border-border-subtle space-y-1">
              <div className="flex items-center justify-between font-medium text-text-primary">
                <span>Description Analysis</span>
                <span className="text-accent-primary font-semibold">
                  {video.analysis.descriptionScore}/100
                </span>
              </div>
              <p className="text-text-secondary">{video.analysis.descriptionNotes}</p>
            </div>

            <div className="p-3 rounded-lg bg-bg-secondary border border-border-subtle space-y-1">
              <div className="flex items-center justify-between font-medium text-text-primary">
                <span>Keyword Coverage</span>
                <span className="text-accent-secondary font-semibold">
                  {video.analysis.keywordCoverage}/100
                </span>
              </div>
              <p className="text-text-secondary">
                Indexed terms: {video.keywords.join(', ')}
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* AI Improvement Suggestions */}
      <Card className="border-accent-primary/25 space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-accent-primary" />
          <h3 className="text-base font-semibold text-text-primary">
            AI Improvement Suggestions
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {video.analysis.suggestions.map((suggestion, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-lg bg-bg-secondary border border-border-subtle flex items-start gap-2.5 text-xs text-text-secondary"
            >
              <CheckCircle2 className="w-4 h-4 text-accent-primary shrink-0 mt-0.5" />
              <span className="leading-relaxed">{suggestion}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
