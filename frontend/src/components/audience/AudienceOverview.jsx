import { Globe, Repeat, UserCheck, Users } from 'lucide-react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { formatNumber } from '../../utils/formatters';

export default function AudienceOverview({ overview }) {
  if (!overview) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Returning vs New + Gender */}
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-text-primary">
            Viewer Loyalty & Gender
          </h3>
          <Badge variant="neutral">YouTube API</Badge>
        </div>

        <div className="p-3.5 rounded-lg bg-bg-secondary border border-border-subtle space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 text-text-secondary">
              <Repeat className="w-3.5 h-3.5 text-accent-primary" />
              Returning Viewers
            </span>
            <span className="font-semibold text-text-primary tabular-nums">
              {overview.returningViewersPct}%
            </span>
          </div>
          <div className="h-2 rounded-full bg-bg-elevated overflow-hidden flex">
            <div
              className="bg-accent-primary h-full"
              style={{ width: `${overview.returningViewersPct}%` }}
            />
            <div
              className="bg-accent-secondary/50 h-full"
              style={{ width: `${overview.newViewersPct}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-text-muted">
            <span>Returning: {overview.returningViewersPct}%</span>
            <span>New: {overview.newViewersPct}%</span>
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-medium text-text-secondary flex items-center gap-1.5">
            <UserCheck className="w-3.5 h-3.5" />
            Gender Distribution
          </div>
          {overview.genderDistribution.map((g) => (
            <div key={g.label} className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-text-secondary">{g.label}</span>
                <span className="font-medium text-text-primary tabular-nums">
                  {g.percentage}%
                </span>
              </div>
              <div className="h-1.5 rounded-full bg-bg-elevated overflow-hidden">
                <div
                  className="h-full rounded-full bg-accent-secondary"
                  style={{ width: `${g.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Age Groups */}
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-text-primary">Age Groups</h3>
          <Users className="w-4 h-4 text-text-muted" />
        </div>
        <div className="space-y-3">
          {overview.ageGroups.map((age) => (
            <div key={age.range} className="space-y-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-text-secondary">{age.range} years</span>
                <span className="font-semibold text-text-primary tabular-nums">
                  {age.percentage}%
                </span>
              </div>
              <div className="h-2 rounded-full bg-bg-elevated overflow-hidden">
                <div
                  className="h-full rounded-full bg-accent-primary"
                  style={{ width: `${age.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Geographic Distribution */}
      <Card className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-text-primary">Top Geographies</h3>
          <Globe className="w-4 h-4 text-text-muted" />
        </div>
        <div className="space-y-2.5">
          {overview.geographies.map((geo) => (
            <div key={geo.code} className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <span className="px-1.5 py-0.5 rounded bg-bg-secondary border border-border-subtle text-[10px] font-mono text-text-secondary">
                  {geo.code}
                </span>
                <span className="text-text-primary truncate">{geo.country}</span>
              </div>
              <div className="flex items-center gap-3 tabular-nums">
                <span className="text-text-muted">{formatNumber(geo.views)}</span>
                <span className="font-semibold text-text-primary w-10 text-right">
                  {geo.percentage}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
