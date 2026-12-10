import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Card from '../common/Card';
import { formatExactNumber } from '../../utils/formatters';

export default function SentimentChart({ sentiment }) {
  if (!sentiment) return null;

  const pieData = [
    { name: 'Positive', value: sentiment.positive, color: '#22C55E' },
    { name: 'Neutral', value: sentiment.neutral, color: '#94A3B8' },
    { name: 'Negative', value: sentiment.negative, color: '#EF4444' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      <Card className="lg:col-span-5 space-y-4">
        <div>
          <h3 className="text-base font-semibold text-text-primary">
            Comment Sentiment Distribution
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Based on {formatExactNumber(sentiment.analyzedComments)} analyzed public comments
          </p>
        </div>

        <div className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                innerRadius={54}
                outerRadius={82}
                paddingAngle={3}
              >
                {pieData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                formatter={(val) => `${val}%`}
                contentStyle={{
                  backgroundColor: '#151923',
                  borderColor: 'rgba(148,163,184,0.2)',
                  borderRadius: '10px',
                  fontSize: '12px',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border-subtle text-center">
          {pieData.map((d) => (
            <div key={d.name}>
              <div className="text-[11px] text-text-muted">{d.name}</div>
              <div className="text-base font-semibold mt-0.5 tabular-nums" style={{ color: d.color }}>
                {d.value}%
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="lg:col-span-7 space-y-4">
        <div>
          <h3 className="text-base font-semibold text-text-primary">
            Weekly Sentiment Trend
          </h3>
          <p className="text-xs text-text-secondary mt-0.5">
            Comment tone evolution across recent uploads
          </p>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={sentiment.trend} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
              <XAxis dataKey="week" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis unit="%" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#151923',
                  borderColor: 'rgba(148,163,184,0.2)',
                  borderRadius: '10px',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="positive" name="Positive %" stackId="a" fill="#22C55E" />
              <Bar dataKey="neutral" name="Neutral %" stackId="a" fill="#64748B" />
              <Bar dataKey="negative" name="Negative %" stackId="a" fill="#EF4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
