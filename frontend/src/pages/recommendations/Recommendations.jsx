import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Info, RefreshCw, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import PageHeader from '../../components/layout/PageHeader';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import EmptyState from '../../components/common/EmptyState';
import RecommendationCard from '../../components/recommendations/RecommendationCard';
import RecommendationDetails from '../../components/recommendations/RecommendationDetails';
import { useDemo } from '../../context/DemoContext';
import { recommendationService } from '../../services/recommendationService';

export default function Recommendations() {
  const navigate = useNavigate();
  const { recommendations, setRecommendations, toggleSaveRecommendation, addActivity } =
    useDemo();

  const [categoryFilter, setCategoryFilter] = useState('All');
  const [formatFilter, setFormatFilter] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [minInterest, setMinInterest] = useState(0);
  const [minRelevance, setMinRelevance] = useState(75);
  const [savedOnly, setSavedOnly] = useState(false);
  const [activeRec, setActiveRec] = useState(null);
  const [generating, setGenerating] = useState(false);

  const categories = useMemo(
    () => ['All', ...new Set(recommendations.map((r) => r.category))],
    [recommendations]
  );
  const formats = useMemo(
    () => ['All', ...new Set(recommendations.map((r) => r.format))],
    [recommendations]
  );

  const filtered = useMemo(() => {
    return recommendations.filter((r) => {
      if (categoryFilter !== 'All' && r.category !== categoryFilter) return false;
      if (formatFilter !== 'All' && r.format !== formatFilter) return false;
      if (difficultyFilter !== 'All' && r.difficulty !== difficultyFilter) return false;
      if (r.audienceInterestScore < Number(minInterest)) return false;
      if (r.relevanceScore < Number(minRelevance)) return false;
      if (savedOnly && !r.saved) return false;
      return true;
    });
  }, [
    recommendations,
    categoryFilter,
    formatFilter,
    difficultyFilter,
    minInterest,
    minRelevance,
    savedOnly,
  ]);

  const handleRegenerate = async () => {
    setGenerating(true);
    try {
      await recommendationService.generateRecommendations({ niche: 'Programming & Technology' });
      const refreshed = recommendations.map((r) => ({
        ...r,
        relevanceScore: Math.min(98, r.relevanceScore + (r.id === 'rec_01' ? 1 : 0)),
      }));
      setRecommendations(refreshed);
      addActivity({
        type: 'ai',
        title: 'Refreshed AI Recommendation Engine',
        description: 'Re-scored topic opportunities against latest viewer comments.',
      });
      toast.success('AI recommendations refreshed from latest channel signals');
    } catch (err) {
      toast.error(err?.message || 'Unable to generate recommendations');
    } finally {
      setGenerating(false);
    }
  };

  const handleGenerateContent = (rec) => {
    navigate('/content-ideas', {
      state: { prefillTopic: rec.topicTitle, prefillRec: rec },
    });
  };

  const handleToggleSave = async (id) => {
    toggleSaveRecommendation(id);
    const target = recommendations.find((r) => r.id === id);
    await recommendationService.saveRecommendation(id);
    toast.success(target?.saved ? 'Removed from saved ideas' : 'Saved recommendation');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Discover What Your Audience Wants Next."
        subtitle="Creator-Side Recommendation Engine powered by your historical retention, comment questions, and niche momentum."
        badge={<Badge variant="accent">Signature AI Engine</Badge>}
        actions={
          <Button
            icon={RefreshCw}
            loading={generating}
            onClick={handleRegenerate}
          >
            Refresh Recommendations
          </Button>
        }
      />

      {/* Transparency Note */}
      <Card padding="p-3.5" className="bg-accent-primary/[0.06] border-accent-primary/25">
        <div className="flex items-start gap-2.5 text-xs text-text-secondary">
          <Info className="w-4 h-4 text-accent-primary shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <span className="font-semibold text-text-primary">How scoring works:</span>{' '}
            Relevance scores (0–100) measure alignment between your historical high-retention
            uploads, recurring viewer questions, and niche topic gaps. They are decision-support
            signals—not guaranteed view predictions.
          </p>
        </div>
      </Card>

      {/* Filters */}
      <Card padding="p-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end">
          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Topic Category</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full h-9 px-2.5 rounded-lg bg-bg-secondary border border-border-subtle text-xs text-text-primary focus:outline-none focus:border-accent-primary"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Content Format</label>
            <select
              value={formatFilter}
              onChange={(e) => setFormatFilter(e.target.value)}
              className="w-full h-9 px-2.5 rounded-lg bg-bg-secondary border border-border-subtle text-xs text-text-primary focus:outline-none focus:border-accent-primary"
            >
              {formats.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">Difficulty</label>
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="w-full h-9 px-2.5 rounded-lg bg-bg-secondary border border-border-subtle text-xs text-text-primary focus:outline-none focus:border-accent-primary"
            >
              {['All', 'Beginner-Friendly', 'Intermediate', 'Advanced'].map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">
              Audience Interest: {minInterest}+
            </label>
            <input
              type="range"
              min="0"
              max="95"
              step="5"
              value={minInterest}
              onChange={(e) => setMinInterest(Number(e.target.value))}
              className="w-full accent-accent-primary h-9"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-medium text-text-secondary">
              Min Relevance: {minRelevance}
            </label>
            <input
              type="range"
              min="50"
              max="95"
              step="5"
              value={minRelevance}
              onChange={(e) => setMinRelevance(Number(e.target.value))}
              className="w-full accent-accent-primary h-9"
            />
          </div>

          <Button
            variant={savedOnly ? 'primary' : 'secondary'}
            size="md"
            className="w-full"
            onClick={() => setSavedOnly((s) => !s)}
          >
            {savedOnly ? 'Showing Saved' : 'Saved Ideas Only'}
          </Button>
        </div>
      </Card>

      {/* Recommendations Grid */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={Sparkles}
          title="No recommendations match those thresholds"
          description="Lower your minimum relevance or audience interest filters to view all topic opportunities."
          actionLabel="Reset filters"
          onAction={() => {
            setCategoryFilter('All');
            setFormatFilter('All');
            setDifficultyFilter('All');
            setMinInterest(0);
            setMinRelevance(75);
            setSavedOnly(false);
          }}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((rec) => (
            <RecommendationCard
              key={rec.id}
              rec={rec}
              onOpenDetails={setActiveRec}
              onGenerateContent={handleGenerateContent}
              onToggleSave={handleToggleSave}
            />
          ))}
        </div>
      )}

      <RecommendationDetails
        rec={activeRec}
        open={Boolean(activeRec)}
        onClose={() => setActiveRec(null)}
        onGenerateContent={handleGenerateContent}
      />
    </div>
  );
}
