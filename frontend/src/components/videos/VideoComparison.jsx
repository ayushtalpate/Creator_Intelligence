import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { formatDuration, formatNumber, formatPercent } from '../../utils/formatters';

export default function VideoComparison({ open, onClose, videos = [] }) {
  const chartData = videos.map((v) => ({
    name: v.title.length > 22 ? `${v.title.slice(0, 22)}...` : v.title,
    views: v.views,
    likes: v.likes,
    retention: v.avgPercentageViewed,
  }));

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Video Performance Comparison"
      subtitle={`Side-by-side metrics for ${videos.length} selected uploads`}
      size="xl"
      footer={
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      }
    >
      <div className="space-y-6">
        <div className="h-64 w-full rounded-xl bg-bg-secondary/60 border border-border-subtle p-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={formatNumber} tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#151923',
                  borderColor: 'rgba(148,163,184,0.2)',
                  borderRadius: '10px',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="views" name="Views" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="likes" name="Likes" fill="#22C55E" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-border-subtle text-text-muted uppercase text-[11px]">
                <th className="py-2 pr-4">Video</th>
                <th className="py-2 px-3 text-right">Views</th>
                <th className="py-2 px-3 text-right">CTR</th>
                <th className="py-2 px-3 text-right">Avg View</th>
                <th className="py-2 px-3 text-right">Retention</th>
                <th className="py-2 pl-3 text-right">Engagement</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {videos.map((v) => (
                <tr key={v.id}>
                  <td className="py-3 pr-4 font-medium text-text-primary max-w-xs">
                    {v.title}
                  </td>
                  <td className="py-3 px-3 text-right tabular-nums">{formatNumber(v.views)}</td>
                  <td className="py-3 px-3 text-right tabular-nums">{formatPercent(v.ctr)}</td>
                  <td className="py-3 px-3 text-right tabular-nums">
                    {formatDuration(v.avgViewDurationSec)}
                  </td>
                  <td className="py-3 px-3 text-right tabular-nums">
                    {formatPercent(v.avgPercentageViewed)}
                  </td>
                  <td className="py-3 pl-3 text-right">
                    <Badge variant="accent">{formatPercent(v.engagementRate)}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Modal>
  );
}
