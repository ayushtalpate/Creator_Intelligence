import { useNavigate } from 'react-router-dom';
import { ArrowRight, Lightbulb, Sparkles } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';

export default function AIInsights({ insights = [] }) {
  const navigate = useNavigate();

  return (
    <Card className="flex flex-col justify-between gap-4 border-accent-primary/25 bg-gradient-to-b from-accent-primary/[0.06] to-transparent">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent-primary/15 text-accent-primary flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-text-primary">AI Channel Insights</h3>
              <p className="text-[11px] text-text-secondary">Pattern signals from your catalog</p>
            </div>
          </div>
          <Badge variant="accent">Live Analysis</Badge>
        </div>

        <div className="space-y-3">
          {insights.map((insight) => (
            <div
              key={insight.id}
              className="rounded-lg bg-bg-secondary/90 border border-border-subtle p-3.5 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <Badge variant={insight.tone === 'warning' ? 'warning' : 'success'}>
                  {insight.category}
                </Badge>
              </div>
              <p className="text-xs font-medium text-text-primary leading-relaxed">
                {insight.headline}
              </p>
              <p className="text-[11px] text-text-secondary leading-relaxed">
                {insight.explanation}
              </p>
              <div className="pt-1.5 border-t border-border-subtle flex items-start gap-1.5 text-[11px] text-accent-primary">
                <Lightbulb className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{insight.suggestedAction}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Button
        variant="secondary"
        size="sm"
        className="w-full justify-between"
        onClick={() => navigate('/recommendations')}
      >
        <span>Explore AI Recommendation Engine</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </Button>
    </Card>
  );
}
