import { useNavigate } from 'react-router-dom';
import { HelpCircle, Sparkles, TrendingUp, Wand2 } from 'lucide-react';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { DashboardSkeleton } from '../../components/common/Skeleton';
import ErrorState from '../../components/common/ErrorState';
import AudienceOverview from '../../components/audience/AudienceOverview';
import SentimentChart from '../../components/audience/SentimentChart';
import TopicCluster from '../../components/audience/TopicCluster';
import { useAsyncData } from '../../hooks/useAsyncData';
import { audienceService } from '../../services/audienceService';

export default function AudienceIntelligence() {
  const navigate = useNavigate();

  const overviewReq = useAsyncData(() => audienceService.getOverview(), []);
  const sentimentReq = useAsyncData(() => audienceService.getSentiment(), []);
  const topicsReq = useAsyncData(() => audienceService.getTopics(), []);

  const loading = overviewReq.loading || sentimentReq.loading || topicsReq.loading;
  const error = overviewReq.error || sentimentReq.error || topicsReq.error;

  if (loading && !overviewReq.data) return <DashboardSkeleton />;
  if (error) {
    return (
      <ErrorState
        message={error}
        onRetry={() => {
          overviewReq.reload();
          sentimentReq.reload();
          topicsReq.reload();
        }}
      />
    );
  }

  const { topics, questions, interests, aiSummary } = topicsReq.data;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Audience Intelligence"
        subtitle="Understand viewer demographics, comment sentiment, recurring questions, and emerging content demand."
        badge={<Badge variant="neutral">YouTube API + NLP Sentiment</Badge>}
      />

      {/* F. AI Summary Banner */}
      <Card className="border-accent-primary/30 bg-gradient-to-r from-accent-primary/10 via-accent-secondary/5 to-transparent">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-lg bg-accent-primary/20 text-accent-primary flex items-center justify-center shrink-0 mt-0.5">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-accent-primary">
                AI Audience Summary
              </div>
              <p className="text-sm font-medium text-text-primary mt-1 leading-relaxed">
                {aiSummary}
              </p>
            </div>
          </div>
          <Button
            size="sm"
            variant="secondary"
            className="shrink-0"
            onClick={() => navigate('/recommendations')}
          >
            View Topic Matches
          </Button>
        </div>
      </Card>

      {/* A. Audience Overview */}
      <AudienceOverview overview={overviewReq.data} />

      {/* B. Sentiment Analysis */}
      <SentimentChart sentiment={sentimentReq.data} />

      {/* C. Frequently Discussed Topics + E. Audience Interests */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7">
          <TopicCluster topics={topics} />
        </div>

        <Card className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-semibold text-text-primary">
                Audience Interests
              </h3>
              <p className="text-xs text-text-secondary mt-0.5">
                Themes with highest comment & watch affinity
              </p>
            </div>
            <TrendingUp className="w-4 h-4 text-accent-primary" />
          </div>

          <div className="space-y-3">
            {interests.map((interest) => (
              <div key={interest.label} className="space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-text-primary font-medium truncate">
                    {interest.label}
                  </span>
                  <span className="font-semibold text-accent-primary tabular-nums">
                    {interest.score}/100
                  </span>
                </div>
                <div className="h-2 rounded-full bg-bg-elevated overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary"
                    style={{ width: `${interest.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* D. Audience Questions */}
      <Card className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-text-primary">
            Extracted Audience Questions
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            High-frequency viewer questions ready to turn into follow-up videos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {questions.map((q) => (
            <div
              key={q.id}
              className="p-4 rounded-xl bg-bg-secondary border border-border-subtle flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="indigo">{q.intent}</Badge>
                  <span className="text-[11px] font-semibold text-accent-primary">
                    Asked ~{q.frequency}x
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <HelpCircle className="w-4 h-4 text-accent-primary shrink-0 mt-0.5" />
                  <p className="text-xs font-medium text-text-primary leading-relaxed">
                    {q.question}
                  </p>
                </div>
                <p className="text-[11px] text-text-muted">Source: {q.sourceVideo}</p>
              </div>

              <Button
                size="xs"
                variant="secondary"
                icon={Wand2}
                className="self-start"
                onClick={() =>
                  navigate('/content-ideas', {
                    state: { prefillTopic: q.question },
                  })
                }
              >
                Turn into video idea
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
