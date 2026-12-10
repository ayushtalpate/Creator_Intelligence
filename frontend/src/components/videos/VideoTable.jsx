import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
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

export default function VideoTable({ videos = [], selectedIds = [], onToggleSelect }) {
  return (
    <Card padding="p-0" className="overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] text-left border-collapse">
          <thead>
            <tr className="border-b border-border-subtle bg-bg-secondary/60 text-[11px] font-medium text-text-muted uppercase tracking-wider">
              <th className="py-3 px-4 w-10">Cmp</th>
              <th className="py-3 px-3">Video</th>
              <th className="py-3 px-3">Category</th>
              <th className="py-3 px-3">Published</th>
              <th className="py-3 px-3 text-right">Views</th>
              <th className="py-3 px-3 text-right">Likes</th>
              <th className="py-3 px-3 text-right">Comments</th>
              <th className="py-3 px-3 text-right">Engagement</th>
              <th className="py-3 px-4 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle text-xs">
            {videos.map((v) => {
              const selected = selectedIds.includes(v.id);
              return (
                <tr key={v.id} className="hover:bg-bg-card-hover/60 transition-colors">
                  <td className="py-3 px-4">
                    <button
                      type="button"
                      onClick={() => onToggleSelect?.(v.id)}
                      aria-label={`Select ${v.title}`}
                      className={cn(
                        'w-5 h-5 rounded border flex items-center justify-center transition-colors',
                        selected
                          ? 'bg-accent-primary border-accent-primary text-white'
                          : 'border-border-strong text-transparent hover:border-accent-primary'
                      )}
                    >
                      <Check className="w-3 h-3" />
                    </button>
                  </td>
                  <td className="py-3 px-3">
                    <Link to={`/videos/${v.id}`} className="flex items-center gap-3 group">
                      <div className="relative w-20 h-11 rounded-md overflow-hidden border border-border-subtle shrink-0">
                        <img src={v.thumbnail} alt={v.title} className="w-full h-full object-cover" />
                        <span className="absolute bottom-0.5 right-0.5 px-1 rounded bg-black/75 text-[9px] text-white font-mono">
                          {formatDuration(v.durationSec)}
                        </span>
                      </div>
                      <span className="font-medium text-text-primary group-hover:text-accent-primary transition-colors line-clamp-1 max-w-xs">
                        {v.title}
                      </span>
                    </Link>
                  </td>
                  <td className="py-3 px-3 text-text-secondary whitespace-nowrap">{v.category}</td>
                  <td className="py-3 px-3 text-text-secondary whitespace-nowrap">
                    {formatDate(v.publishedAt)}
                  </td>
                  <td className="py-3 px-3 text-right font-medium text-text-primary tabular-nums">
                    {formatNumber(v.views)}
                  </td>
                  <td className="py-3 px-3 text-right text-text-secondary tabular-nums">
                    {formatNumber(v.likes)}
                  </td>
                  <td className="py-3 px-3 text-right text-text-secondary tabular-nums">
                    {formatNumber(v.comments)}
                  </td>
                  <td className="py-3 px-3 text-right font-semibold text-accent-primary tabular-nums">
                    {formatPercent(v.engagementRate)}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Badge variant={STATUS_BADGE[v.performanceStatus] || 'neutral'}>
                      {v.performanceStatus}
                    </Badge>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
