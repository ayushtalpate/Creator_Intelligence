import { MessageCircle } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';

export default function TopicCluster({ topics = [] }) {
  return (
    <Card className="space-y-4">
      <div>
        <h3 className="text-base font-semibold text-text-primary">
          Frequently Discussed Topics
        </h3>
        <p className="text-xs text-text-secondary mt-0.5">
          NLP topic clusters extracted from viewer comments
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {topics.map((item) => (
          <div
            key={item.topic}
            className="p-3.5 rounded-xl bg-bg-secondary border border-border-subtle flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="text-xs font-semibold text-text-primary truncate">
                {item.topic}
              </div>
              <div className="flex items-center gap-2 text-[11px] text-text-muted mt-1">
                <span className="inline-flex items-center gap-1">
                  <MessageCircle className="w-3 h-3" />
                  {item.mentions} mentions
                </span>
                <span className="text-status-success font-medium">{item.growth}</span>
              </div>
            </div>
            <Badge
              variant={
                item.sentiment === 'positive'
                  ? 'success'
                  : item.sentiment === 'negative'
                  ? 'danger'
                  : 'neutral'
              }
            >
              {item.sentiment}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}
