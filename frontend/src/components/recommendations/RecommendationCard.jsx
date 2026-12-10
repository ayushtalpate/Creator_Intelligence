import { Bookmark, CheckCircle2, Eye, Sparkles, TrendingUp, Wand2 } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';
import RecommendationScore from './RecommendationScore';
import { cn } from '../../utils/cn';

export default function RecommendationCard({
  rec,
  onOpenDetails,
  onGenerateContent,
  onToggleSave,
}) {
  return (
    <Card hover className="flex flex-col justify-between gap-4">
      <div className="space-y-3.5">
        <div className="flex items-start justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="indigo">{rec.category}</Badge>
            <Badge variant="neutral">{rec.format}</Badge>
            <Badge variant="neutral">{rec.difficulty}</Badge>
          </div>
          <RecommendationScore score={rec.relevanceScore} />
        </div>

        <div>
          <button
            type="button"
            onClick={() => onOpenDetails(rec)}
            className="text-left text-base font-semibold text-text-primary hover:text-accent-primary transition-colors leading-snug"
          >
            {rec.topicTitle}
          </button>
          <p className="text-xs text-text-secondary mt-1.5 leading-relaxed">
            {rec.explanation}
          </p>
        </div>

        {/* Score Breakdown Strip */}
        <div className="grid grid-cols-3 gap-2 p-3 rounded-lg bg-bg-secondary border border-border-subtle text-xs">
          <div>
            <div className="text-[11px] text-text-muted">Audience Interest</div>
            <div className="font-semibold text-text-primary mt-0.5 tabular-nums">
              {rec.audienceInterestScore}/100
            </div>
          </div>
          <div>
            <div className="text-[11px] text-text-muted">Historical Match</div>
            <div className="font-semibold text-text-primary mt-0.5 tabular-nums">
              {rec.historicalMatchScore}/100
            </div>
          </div>
          <div>
            <div className="text-[11px] text-text-muted">Trend Signal</div>
            <div className="font-semibold text-status-success mt-0.5 inline-flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {rec.trendIndicator}
            </div>
          </div>
        </div>

        {/* Why This Recommendation */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-text-muted flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-accent-primary" />
            Why this recommendation
          </div>
          <ul className="space-y-1">
            {rec.reasons.slice(0, 2).map((reason, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-xs text-text-secondary"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-accent-primary shrink-0 mt-0.5" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pt-3 border-t border-border-subtle flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Button size="sm" icon={Wand2} onClick={() => onGenerateContent(rec)}>
            Generate content
          </Button>
          <Button
            size="sm"
            variant="secondary"
            icon={Eye}
            onClick={() => onOpenDetails(rec)}
          >
            Inspect brief
          </Button>
        </div>

        <Button
          size="sm"
          variant={rec.saved ? 'outline' : 'ghost'}
          icon={Bookmark}
          onClick={() => onToggleSave(rec.id)}
          className={cn(rec.saved && 'text-accent-primary border-accent-primary/40')}
        >
          {rec.saved ? 'Saved' : 'Save idea'}
        </Button>
      </div>
    </Card>
  );
}
