import { Link } from 'react-router-dom';
import { Check, Eye, MessageSquare, ThumbsUp } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { formatDate, formatDuration, formatNumber, formatPercent } from '../../utils/formatters';
import { cn } from '../../utils/cn';

const STATUS_BADGE = {
  Outperforming: 'success',
  Trending: 'accent',
  Steady: 'neutral',
  'Needs Attention': 'warning',
};

export default function VideoCard({ video, selected, onToggleSelect }) {
  return (
    <Card hover padding="p-0" className="overflow-hidden flex flex-col">
      <div className="relative aspect-video bg-bg-secondary overflow-hidden">
        <Link to={`/videos/${video.id}`} className="block w-full h-full">
          <img
            src={video.thumbnail}
            alt={video.title}
            className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
          />
        </Link>
        <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/75 text-[11px] font-mono text-white">
          {formatDuration(video.durationSec)}
        </span>
        {onToggleSelect && (
          <button
            type="button"
            onClick={() => onToggleSelect(video.id)}
            aria-label={`Select ${video.title} for comparison`}
            className={cn(
              'absolute top-2.5 left-2.5 w-6 h-6 rounded-md border flex items-center justify-center transition-colors',
              selected
                ? 'bg-accent-primary border-accent-primary text-white'
                : 'bg-black/55 border-white/25 text-transparent hover:border-white/60'
            )}
          >
            <Check className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <Badge variant={STATUS_BADGE[video.performanceStatus] || 'neutral'}>
              {video.performanceStatus}
            </Badge>
            <span className="text-[11px] text-text-muted">{formatDate(video.publishedAt)}</span>
          </div>
          <Link
            to={`/videos/${video.id}`}
            className="block text-sm font-semibold text-text-primary hover:text-accent-primary transition-colors line-clamp-2 leading-snug"
          >
            {video.title}
          </Link>
        </div>

        <div className="pt-3 border-t border-border-subtle grid grid-cols-4 gap-2 text-center text-[11px]">
          <div>
            <div className="text-text-muted flex items-center justify-center gap-1">
              <Eye className="w-3 h-3" /> Views
            </div>
            <div className="font-semibold text-text-primary mt-0.5 tabular-nums">
              {formatNumber(video.views)}
            </div>
          </div>
          <div>
            <div className="text-text-muted flex items-center justify-center gap-1">
              <ThumbsUp className="w-3 h-3" /> Likes
            </div>
            <div className="font-semibold text-text-primary mt-0.5 tabular-nums">
              {formatNumber(video.likes)}
            </div>
          </div>
          <div>
            <div className="text-text-muted flex items-center justify-center gap-1">
              <MessageSquare className="w-3 h-3" /> Cmts
            </div>
            <div className="font-semibold text-text-primary mt-0.5 tabular-nums">
              {formatNumber(video.comments)}
            </div>
          </div>
          <div>
            <div className="text-text-muted">Eng.</div>
            <div className="font-semibold text-accent-primary mt-0.5 tabular-nums">
              {formatPercent(video.engagementRate)}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
