import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Info,
  Plus,
  Search,
  Sparkles,
  Trash2,
  TrendingUp,
  Wand2,
} from 'lucide-react';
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
import { toast } from 'sonner';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import EmptyState from '../../components/common/EmptyState';
import { useDemo } from '../../context/DemoContext';
import { COMPETITOR_TOPIC_GAPS } from '../../data/recommendationsDemo';
import { competitorService } from '../../services/competitorService';
import { formatNumber } from '../../utils/formatters';
import { cn } from '../../utils/cn';

export default function CompetitorAnalysis() {
  const navigate = useNavigate();
  const { activeChannel, competitors, setCompetitors } = useDemo();

  const [searchQuery, setSearchQuery] = useState('');
  const [addOpen, setAddOpen] = useState(false);
  const [channelInput, setChannelInput] = useState('');
  const [removeTarget, setRemoveTarget] = useState(null);

  const filteredCompetitors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return competitors;
    return competitors.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.handle.toLowerCase().includes(q) ||
        c.popularTopics.some((t) => t.toLowerCase().includes(q))
    );
  }, [competitors, searchQuery]);

  const comparisonData = useMemo(() => {
    const mine = {
      name: activeChannel?.name || 'CodeWithAlex',
      subscribers: activeChannel?.subscribers || 148400,
      avgViews: Math.round((activeChannel?.totalViews || 6420800) / (activeChannel?.videoCount || 164)),
      uploadsPerMonth: 5.2,
    };
    return [
      mine,
      ...competitors.map((c) => ({
        name: c.name,
        subscribers: c.subscribers,
        avgViews: c.avgPublicViewsPerVideo,
        uploadsPerMonth: c.uploadsPerMonth,
      })),
    ];
  }, [activeChannel, competitors]);

  const categoryComparisonData = useMemo(() => {
    const categories = ['Java & Spring Boot', 'System Design', 'AI Engineering', 'DevOps & Docker'];
    return categories.map((cat) => {
      const row = { category: cat, CodeWithAlex: cat === 'Java & Spring Boot' ? 36 : cat === 'AI Engineering' ? 22 : 21 };
      competitors.forEach((c) => {
        row[c.name] = c.categoryMix?.[cat] ?? 0;
      });
      return row;
    });
  }, [competitors]);

  const handleAddCompetitor = async (e) => {
    e.preventDefault();
    if (!channelInput.trim()) return;
    const clean = channelInput.trim().replace(/^@/, '');
    const initials = clean.slice(0, 2).toUpperCase();
    const newComp = {
      id: `comp_${Date.now()}`,
      name: clean,
      handle: `@${clean}`,
      initials,
      avatarBg: 'from-cyan-500 to-blue-600',
      subscribers: 94500,
      totalPublicViews: 3840000,
      publicVideoCount: 112,
      uploadsPerMonth: 4.8,
      avgPublicViewsPerVideo: 34200,
      topVideos: [
        { title: `${clean}: Scalable API Architecture`, views: 118000, published: '2026-11-10' },
      ],
      popularTopics: ['Backend Systems', 'Cloud Native', 'Kubernetes'],
      categoryMix: {
        'Java & Spring Boot': 30,
        'System Design': 30,
        'AI Engineering': 20,
        'DevOps & Docker': 20,
      },
      privateMetricsAvailable: false,
    };
    await competitorService.addCompetitor(newComp);
    setCompetitors((prev) => [...prev, newComp]);
    setChannelInput('');
    setAddOpen(false);
    toast.success(`Added ${newComp.name} to competitor watchlist`);
  };

  const handleConfirmRemove = async () => {
    if (!removeTarget) return;
    await competitorService.deleteCompetitor(removeTarget.id);
    setCompetitors((prev) => prev.filter((c) => c.id !== removeTarget.id));
    toast.success(`Removed ${removeTarget.name}`);
    setRemoveTarget(null);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Competitor Analysis"
        subtitle="Benchmark public channel growth, upload cadence, and uncovered content opportunities."
        actions={
          <Button size="sm" icon={Plus} onClick={() => setAddOpen(true)}>
            Add Competitor
          </Button>
        }
      />

      {/* Public Data Notice */}
      <Card padding="p-3.5" className="bg-bg-secondary border-border-subtle">
        <div className="flex items-start gap-2.5 text-xs text-text-secondary">
          <Info className="w-4 h-4 text-accent-secondary shrink-0 mt-0.5" />
          <p>
            Competitor metrics use <span className="text-text-primary font-medium">public YouTube Data API fields only</span>{' '}
            (subscribers, public views, upload count, public videos). Private metrics such as watch time,
            CTR, and audience retention are marked <span className="text-text-primary font-medium">Unavailable</span> rather than zero.
          </p>
        </div>
      </Card>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search tracked channels or topics..."
          className="w-full h-9 pl-9 pr-3 rounded-lg bg-bg-card border border-border-subtle text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary"
        />
      </div>

      {/* Competitor Cards */}
      {filteredCompetitors.length === 0 ? (
        <EmptyState
          title="No competitor channels found"
          description="Add a public YouTube channel to benchmark subscriber velocity and topic coverage."
          actionLabel="Add competitor"
          onAction={() => setAddOpen(true)}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {filteredCompetitors.map((comp) => (
            <Card key={comp.id} hover className="flex flex-col justify-between gap-4">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className={cn(
                        'w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center text-xs font-semibold text-white shrink-0',
                        comp.avatarBg
                      )}
                    >
                      {comp.initials}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-text-primary truncate">
                        {comp.name}
                      </h3>
                      <div className="text-xs text-text-muted truncate">{comp.handle}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${comp.name}`}
                    onClick={() => setRemoveTarget(comp)}
                    className="p-1.5 rounded-lg text-text-muted hover:text-status-danger hover:bg-status-danger/10 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2.5 p-3 rounded-lg bg-bg-secondary border border-border-subtle text-xs">
                  <div>
                    <div className="text-[11px] text-text-muted">Subscribers</div>
                    <div className="font-semibold text-text-primary tabular-nums mt-0.5">
                      {formatNumber(comp.subscribers)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-text-muted">Public Views</div>
                    <div className="font-semibold text-text-primary tabular-nums mt-0.5">
                      {formatNumber(comp.totalPublicViews)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-text-muted">Public Videos</div>
                    <div className="font-semibold text-text-primary tabular-nums mt-0.5">
                      {comp.publicVideoCount}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-text-muted">Upload Cadence</div>
                    <div className="font-semibold text-text-primary tabular-nums mt-0.5">
                      {comp.uploadsPerMonth}/mo
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] px-1">
                  <span className="text-text-muted">Retention / CTR (Private)</span>
                  <span className="text-text-muted italic">Unavailable</span>
                </div>

                <div className="space-y-1.5">
                  <div className="text-[11px] font-medium text-text-muted">Top Public Videos</div>
                  {comp.topVideos.map((tv) => (
                    <div
                      key={tv.title}
                      className="text-xs flex items-center justify-between gap-2 p-2 rounded-lg bg-bg-secondary/60"
                    >
                      <span className="text-text-primary truncate">{tv.title}</span>
                      <span className="text-text-secondary tabular-nums shrink-0">
                        {formatNumber(tv.views)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {comp.popularTopics.map((topic) => (
                    <Badge key={topic} variant="neutral">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Comparison Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card className="space-y-4">
          <div>
            <h3 className="text-base font-semibold text-text-primary">
              Subscriber & Avg Public View Comparison
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Your channel vs tracked peers
            </p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
                <XAxis dataKey="name" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tickFormatter={formatNumber} tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  formatter={(v) => formatNumber(v)}
                  contentStyle={{
                    backgroundColor: '#151923',
                    borderColor: 'rgba(148,163,184,0.2)',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="subscribers" name="Subscribers" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="avgViews" name="Avg Public Views" fill="#6366F1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="space-y-4">
          <div>
            <h3 className="text-base font-semibold text-text-primary">
              Upload Frequency & Category Distribution
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Estimated share of recent uploads by topic pillar (%)
            </p>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryComparisonData} margin={{ top: 8, right: 8, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
                <XAxis dataKey="category" tick={{ fill: '#94A3B8', fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis unit="%" tick={{ fill: '#94A3B8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#151923',
                    borderColor: 'rgba(148,163,184,0.2)',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="CodeWithAlex" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
                {competitors.slice(0, 2).map((c, idx) => (
                  <Bar
                    key={c.id}
                    dataKey={c.name}
                    fill={idx === 0 ? '#22C55E' : '#F59E0B'}
                    radius={[4, 4, 0, 0]}
                  />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Opportunity Identification */}
      <Card className="border-accent-primary/25 space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-accent-primary" />
          <div>
            <h3 className="text-base font-semibold text-text-primary">
              Content Opportunity Gaps
            </h3>
            <p className="text-xs text-text-secondary">
              Topics competitors cover frequently but your channel has not explored.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {COMPETITOR_TOPIC_GAPS.map((gap) => (
            <div
              key={gap.topic}
              className="p-4 rounded-xl bg-bg-secondary border border-border-subtle flex flex-col justify-between gap-3"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="success">{gap.opportunityLevel} Gap</Badge>
                  <TrendingUp className="w-3.5 h-3.5 text-status-success" />
                </div>
                <div className="text-sm font-semibold text-text-primary">{gap.topic}</div>
                <p className="text-xs text-text-secondary">{gap.competitorCoverage}</p>
                <p className="text-[11px] text-text-muted">Your channel: {gap.yourCoverage}</p>
              </div>
              <Button
                size="xs"
                variant="secondary"
                icon={Wand2}
                onClick={() =>
                  navigate('/content-ideas', { state: { prefillTopic: gap.topic } })
                }
              >
                Draft Video Idea
              </Button>
            </div>
          ))}
        </div>
      </Card>

      {/* Add Competitor Modal */}
      <Modal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        title="Add Competitor Channel"
        subtitle="Enter a public YouTube handle or channel name to track"
        size="sm"
      >
        <form onSubmit={handleAddCompetitor} className="space-y-4">
          <Input
            label="Channel handle or name"
            value={channelInput}
            onChange={(e) => setChannelInput(e.target.value)}
            placeholder="e.g., @ByteByteGo or TechWorld"
          />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setAddOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Track Channel</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(removeTarget)}
        onClose={() => setRemoveTarget(null)}
        onConfirm={handleConfirmRemove}
        title="Remove competitor?"
        description={`Stop tracking ${removeTarget?.name} (${removeTarget?.handle}) in your competitor benchmarks?`}
        confirmLabel="Remove channel"
      />
    </div>
  );
}
