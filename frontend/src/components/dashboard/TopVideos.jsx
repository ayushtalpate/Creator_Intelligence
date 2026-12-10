import { Link } from 'react-router-dom';
import { ArrowRight, Eye, MessageSquare, ThumbsUp } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { formatDate, formatNumber, formatPercent } from '../../utils/formatters';

export default function TopVideos({ videos = [] }) {
  return (
    <Card className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-text-primary">
            Top Performing Videos
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Highest reach and engagement across recent uploads
          </p>
        </div>
        <Link
          to="/videos"
          className="inline-flex items-center gap-1 text-xs font-medium text-accent-primary hover:underline"
        >
          View all
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto -mx-5 px-5">
        <table className="w-full min-w-[640px] text-left border-collapse">
          <thead>
            <tr className="border-b border-border-subtle text-[11px] font-medium text-text-muted uppercase tracking-wider">
              <th className="pb-2.5 pr-4">Video</th>
              <th className="pb-2.5 px-3">Published</th>
              <th className="pb-2.5 px-3 text-right">Views</th>
              <th className="pb-2.5 px-3 text-right">Likes</th>
              <th className="pb-2.5 px-3 text-right">Comments</th>
              <th className="pb-2.5 pl-3 text-right">Engagement</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle text-xs">
            {videos.map((video) => (
              <tr
                key={video.id}
                className="group hover:bg-bg-card-hover/70 transition-colors"
              >
                <td className="py-3 pr-4">
                  <Link
                    to={`/videos/${video.id}`}
                    className="flex items-center gap-3 min-w-0"
                  >
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-20 h-11 rounded-md object-cover border border-border-subtle shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="font-medium text-text-primary group-hover:text-accent-primary transition-colors line-clamp-1">
                        {video.title}
                      </div>
                      <div className="text-[11px] text-text-muted mt-0.5">
                        {video.category}
                      </div>
                    </div>
                  </Link>
                </td>
                <td className="py-3 px-3 text-text-secondary whitespace-nowrap">
                  {formatDate(video.publishedAt)}
                </td>
                <td className="py-3 px-3 text-right font-medium text-text-primary tabular-nums">
                  <span className="inline-flex items-center gap-1 justify-end">
                    <Eye className="w-3 h-3 text-text-muted" />
                    {formatNumber(video.views)}
                  </span>
                </td>
                <td className="py-3 px-3 text-right text-text-secondary tabular-nums">
                  <span className="inline-flex items-center gap-1 justify-end">
                    <ThumbsUp className="w-3 h-3 text-text-muted" />
                    {formatNumber(video.likes)}
                  </span>
                </td>
                <td className="py-3 px-3 text-right text-text-secondary tabular-nums">
                  <span className="inline-flex items-center gap-1 justify-end">
                    <MessageSquare className="w-3 h-3 text-text-muted" />
                    {formatNumber(video.comments)}
                  </span>
                </td>
                <td className="py-3 pl-3 text-right tabular-nums">
                  <Badge
                    variant={
                      video.engagementRate >= 7
                        ? 'success'
                        : video.engagementRate >= 6
                        ? 'accent'
                        : 'neutral'
                    }
                  >
                    {formatPercent(video.engagementRate)}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
