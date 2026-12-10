import { useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Wand2 } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';

export default function RecommendedContent({ recommendations = [] }) {
  const navigate = useNavigate();

  return (
    <Card className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-semibold text-text-primary">
              Recommended Next Content
            </h3>
            <Badge variant="accent">Creator-Side Engine</Badge>
          </div>
          <p className="text-xs text-text-secondary mt-0.5">
            Topics prioritized by historical retention, audience comments, and channel fit
          </p>
        </div>
        <button
          type="button"
          onClick={() => navigate('/recommendations')}
          className="inline-flex items-center gap-1 text-xs font-medium text-accent-primary hover:underline self-start sm:self-auto"
        >
          All recommendations
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {recommendations.slice(0, 3).map((rec) => (
          <div
            key={rec.id}
            className="rounded-xl bg-bg-secondary/80 border border-border-subtle hover:border-border-strong p-4 flex flex-col justify-between gap-4 transition-colors"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <Badge variant="indigo">{rec.category}</Badge>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-accent-primary tabular-nums">
                  <Sparkles className="w-3 h-3" />
                  {rec.relevanceScore}/100 relevance
                </span>
              </div>
              <h4 className="text-sm font-semibold text-text-primary leading-snug">
                {rec.topicTitle}
              </h4>
              <p className="text-xs text-text-secondary leading-relaxed line-clamp-3">
                {rec.explanation}
              </p>
            </div>

            <Button
              size="sm"
              variant="secondary"
              icon={Wand2}
              className="w-full"
              onClick={() =>
                navigate('/content-ideas', {
                  state: { prefillTopic: rec.topicTitle, prefillRec: rec },
                })
              }
            >
              Generate content
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}
