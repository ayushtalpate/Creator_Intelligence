import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  Plus,
  Rocket,
  Save,
  Sparkles,
  Trash2,
  Wand2,
} from 'lucide-react';
import { toast } from 'sonner';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';
import ConfirmDialog from '../../components/common/ConfirmDialog';
import EmptyState from '../../components/common/EmptyState';
import { useDemo } from '../../context/DemoContext';
import { recommendationService } from '../../services/recommendationService';
import { cn } from '../../utils/cn';

const STATUS_VARIANTS = {
  draft: 'neutral',
  planned: 'accent',
  published: 'success',
};

export default function ContentIdeas() {
  const location = useLocation();
  const { contentIdeas, setContentIdeas } = useDemo();

  const prefill = location.state?.prefillRec;
  const prefillTopic = location.state?.prefillTopic || '';

  const [topic, setTopic] = useState(
    prefillTopic || 'Spring Boot 3.4 Observability with OpenTelemetry & Grafana'
  );
  const [niche, setNiche] = useState('Programming & Technology');
  const [targetAudience, setTargetAudience] = useState('Mid-to-Senior Java & Full-Stack Developers');
  const [contentType, setContentType] = useState('Deep-Dive Tutorial');
  const [tone, setTone] = useState('Practical & Architectural');
  const [generating, setGenerating] = useState(false);

  const [activeIdeaId, setActiveIdeaId] = useState(contentIdeas[0]?.id || null);
  const [editing, setEditing] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [workspace, setWorkspace] = useState(() => {
    if (prefill) {
      return {
        title: prefill.suggestedTitle,
        titleSuggestions: [
          prefill.suggestedTitle,
          `${prefill.topicTitle}: Production Walkthrough`,
          `How to Build ${prefill.topicTitle} Step-by-Step`,
        ],
        description: prefill.suggestedDescription,
        keywords: prefill.keywords,
        hook: `Most developers struggle when moving ${prefill.topicTitle} from toy demos to production. Today we are building it cleanly from scratch.`,
        outline: prefill.suggestedOutline,
        cta: 'Clone the starter repository in the description and comment your architecture questions below.',
        status: 'draft',
      };
    }
    const first = contentIdeas[0];
    return first
      ? {
          title: first.title,
          titleSuggestions: first.titleSuggestions || [first.title],
          description: first.description,
          keywords: first.keywords || [],
          hook: first.hook,
          outline: first.outline || [],
          cta: first.cta,
          status: first.status || 'draft',
        }
      : null;
  });

  useEffect(() => {
    if (prefill) {
      setActiveIdeaId(null);
    }
  }, [prefill]);

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic.trim()) {
      toast.error('Please enter a video topic first');
      return;
    }
    setGenerating(true);
    setTimeout(() => {
      const cleanTopic = topic.trim();
      const generated = {
        title: `${cleanTopic}: Production Guide for ${targetAudience.split(' ')[0]} Engineers`,
        titleSuggestions: [
          `${cleanTopic} (Complete Production Walkthrough)`,
          `Why Most Devs Get ${cleanTopic} Wrong — And How to Fix It`,
          `Building ${cleanTopic} From Scratch | ${niche}`,
        ],
        description: `In this ${tone.toLowerCase()} ${contentType.toLowerCase()}, we build and benchmark ${cleanTopic} tailored for ${targetAudience}. Includes architecture diagrams, edge-case handling, and repository links.`,
        keywords: [
          ...cleanTopic
            .toLowerCase()
            .split(/\s+/)
            .filter((w) => w.length > 3)
            .slice(0, 4),
          'tutorial',
          'production architecture',
        ],
        hook: `If you've ever shipped ${cleanTopic} and hit unexpected bottlenecks in production, this ${contentType.toLowerCase()} walks through the exact blueprint we use.`,
        outline: [
          `00:00 – Final working demo & architecture overview`,
          `02:15 – Core problem statement for ${targetAudience}`,
          `06:40 – Step-by-step implementation`,
          `14:20 – Testing, edge cases & performance tuning`,
          `19:00 – Publishing strategy & next steps`,
        ],
        cta: `Subscribe for weekly ${niche} deep dives and grab the source code linked below.`,
        status: 'draft',
      };
      setWorkspace(generated);
      setActiveIdeaId(null);
      setEditing(false);
      setGenerating(false);
      toast.success('Generated titles, outline, hook, and publishing brief');
    }, 450);
  };

  const handleSaveIdea = async () => {
    if (!workspace) return;
    if (activeIdeaId) {
      await recommendationService.updateContentIdea(activeIdeaId, workspace);
      setContentIdeas((prev) =>
        prev.map((item) => (item.id === activeIdeaId ? { ...item, ...workspace } : item))
      );
      toast.success('Updated saved content idea');
    } else {
      const created = await recommendationService.createContentIdea({
        ...workspace,
        niche,
        targetAudience,
        contentType,
        tone,
      });
      const newIdea = created.data || {
        id: `idea_${Date.now()}`,
        ...workspace,
        niche,
        targetAudience,
        contentType,
        tone,
        createdAt: new Date().toISOString(),
      };
      setContentIdeas((prev) => [newIdea, ...prev]);
      setActiveIdeaId(newIdea.id);
      toast.success('Saved idea to your Content Studio library');
    }
    setEditing(false);
  };

  const handleStatusChange = (nextStatus) => {
    if (!workspace) return;
    setWorkspace((prev) => ({ ...prev, status: nextStatus }));
    if (activeIdeaId) {
      setContentIdeas((prev) =>
        prev.map((item) => (item.id === activeIdeaId ? { ...item, status: nextStatus } : item))
      );
    }
    toast.success(`Marked idea as ${nextStatus}`);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    await recommendationService.deleteContentIdea(deleteTarget.id);
    const remaining = contentIdeas.filter((i) => i.id !== deleteTarget.id);
    setContentIdeas(remaining);
    if (activeIdeaId === deleteTarget.id) {
      const next = remaining[0] || null;
      setActiveIdeaId(next?.id || null);
      setWorkspace(next ? { ...next } : null);
    }
    setDeleteTarget(null);
    toast.success('Content idea deleted');
  };

  const copyToClipboard = (text, label) => {
    navigator.clipboard?.writeText(text);
    toast.success(`${label} copied`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Content Ideas Studio"
        subtitle="Draft high-converting titles, hooks, outlines, and metadata powered by your channel patterns."
      />

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* Left: Generator Form + Saved Ideas List */}
        <div className="xl:col-span-4 space-y-5">
          <Card>
            <form onSubmit={handleGenerate} className="space-y-3.5">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-accent-primary" />
                <h3 className="text-sm font-semibold text-text-primary">
                  Brief Generator
                </h3>
              </div>

              <Input
                label="Topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Spring AI RAG evaluation"
              />
              <Input
                label="Channel Niche"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
              />
              <Input
                label="Target Audience"
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
              />

              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-text-secondary">
                    Content Type
                  </label>
                  <select
                    value={contentType}
                    onChange={(e) => setContentType(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-lg bg-bg-secondary border border-border-subtle text-xs text-text-primary"
                  >
                    <option>Deep-Dive Tutorial</option>
                    <option>Architecture Review</option>
                    <option>Benchmark Comparison</option>
                    <option>Quick Tip / Short</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-text-secondary">
                    Desired Tone
                  </label>
                  <select
                    value={tone}
                    onChange={(e) => setTone(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-lg bg-bg-secondary border border-border-subtle text-xs text-text-primary"
                  >
                    <option>Practical & Architectural</option>
                    <option>Zero-Fluff</option>
                    <option>Story-Driven</option>
                    <option>Beginner Friendly</option>
                  </select>
                </div>
              </div>

              <Button type="submit" icon={Wand2} className="w-full" loading={generating}>
                Generate Content Brief
              </Button>
            </form>
          </Card>

          {/* Saved Ideas Library */}
          <Card className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-text-primary">
                Saved Ideas ({contentIdeas.length})
              </h3>
              <Button
                size="xs"
                variant="ghost"
                icon={Plus}
                onClick={() => {
                  setActiveIdeaId(null);
                  setEditing(true);
                  setWorkspace({
                    title: 'Untitled Video Idea',
                    titleSuggestions: ['Untitled Video Idea'],
                    description: '',
                    keywords: ['programming', 'tutorial'],
                    hook: '',
                    outline: ['00:00 – Hook & Problem', '03:00 – Walkthrough'],
                    cta: '',
                    status: 'draft',
                  });
                }}
              >
                New Blank
              </Button>
            </div>

            <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
              {contentIdeas.map((idea) => (
                <div
                  key={idea.id}
                  onClick={() => {
                    setActiveIdeaId(idea.id);
                    setWorkspace({ ...idea });
                    setEditing(false);
                  }}
                  className={cn(
                    'p-3 rounded-lg border cursor-pointer transition-colors space-y-1.5',
                    activeIdeaId === idea.id
                      ? 'bg-accent-primary/10 border-accent-primary/50'
                      : 'bg-bg-secondary border-border-subtle hover:border-border-strong'
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={STATUS_VARIANTS[idea.status] || 'neutral'}>
                      {idea.status}
                    </Badge>
                    <button
                      type="button"
                      aria-label={`Delete ${idea.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteTarget(idea);
                      }}
                      className="text-text-muted hover:text-status-danger p-0.5"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="text-xs font-medium text-text-primary line-clamp-2">
                    {idea.title}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right: Editor-like Output Workspace */}
        <div className="xl:col-span-8">
          {!workspace ? (
            <EmptyState
              title="No active content brief"
              description="Generate a new brief on the left or create a blank idea to start editing."
            />
          ) : (
            <Card className="space-y-5">
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border-subtle">
                <div className="flex items-center gap-2">
                  <Badge variant={STATUS_VARIANTS[workspace.status] || 'neutral'}>
                    {workspace.status}
                  </Badge>
                  <span className="text-xs text-text-muted">
                    {activeIdeaId ? 'Editing saved idea' : 'Unsaved AI draft'}
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <Button
                    size="xs"
                    variant="secondary"
                    icon={Edit3}
                    onClick={() => setEditing((e) => !e)}
                  >
                    {editing ? 'Preview' : 'Edit'}
                  </Button>
                  <Button
                    size="xs"
                    variant="secondary"
                    icon={CheckCircle2}
                    onClick={() => handleStatusChange('planned')}
                  >
                    Mark Planned
                  </Button>
                  <Button
                    size="xs"
                    variant="secondary"
                    icon={Rocket}
                    onClick={() => handleStatusChange('published')}
                  >
                    Mark Published
                  </Button>
                  <Button size="xs" icon={Save} onClick={handleSaveIdea}>
                    Save Idea
                  </Button>
                </div>
              </div>

              {/* Title & Suggestions */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold uppercase tracking-wider text-text-muted">
                    Primary Title
                  </label>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(workspace.title, 'Title')}
                    className="inline-flex items-center gap-1 text-[11px] text-accent-primary hover:underline"
                  >
                    <Copy className="w-3 h-3" /> Copy
                  </button>
                </div>
                {editing ? (
                  <Input
                    value={workspace.title}
                    onChange={(e) =>
                      setWorkspace((prev) => ({ ...prev, title: e.target.value }))
                    }
                  />
                ) : (
                  <h3 className="text-lg font-semibold text-text-primary">
                    {workspace.title}
                  </h3>
                )}

                {workspace.titleSuggestions?.length > 1 && (
                  <div className="space-y-1.5 pt-1">
                    <div className="text-[11px] text-text-muted">
                      Alternative Title Angles (click to apply)
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {workspace.titleSuggestions.map((alt) => (
                        <button
                          key={alt}
                          type="button"
                          onClick={() => setWorkspace((prev) => ({ ...prev, title: alt }))}
                          className={cn(
                            'text-left px-3 py-2 rounded-lg border text-xs flex items-center justify-between transition-colors',
                            workspace.title === alt
                              ? 'bg-accent-primary/10 border-accent-primary/40 text-text-primary'
                              : 'bg-bg-secondary border-border-subtle text-text-secondary hover:text-text-primary'
                          )}
                        >
                          <span>{alt}</span>
                          {workspace.title === alt && (
                            <Check className="w-3.5 h-3.5 text-accent-primary shrink-0" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Introduction Hook */}
              <div className="p-4 rounded-xl bg-bg-secondary border border-border-subtle space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-text-primary">
                    Introduction Hook (First 30s)
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(workspace.hook, 'Hook')}
                    className="text-text-muted hover:text-text-primary"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </div>
                {editing ? (
                  <textarea
                    rows={2}
                    value={workspace.hook}
                    onChange={(e) =>
                      setWorkspace((prev) => ({ ...prev, hook: e.target.value }))
                    }
                    className="w-full rounded-lg bg-bg-card border border-border-subtle p-2.5 text-xs text-text-primary focus:outline-none focus:border-accent-primary"
                  />
                ) : (
                  <p className="text-xs text-text-secondary leading-relaxed">
                    “{workspace.hook}”
                  </p>
                )}
              </div>

              {/* Description & Outline */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-bg-secondary border border-border-subtle space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-text-primary">
                      YouTube Description
                    </span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(workspace.description, 'Description')}
                      className="text-text-muted hover:text-text-primary"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {editing ? (
                    <textarea
                      rows={5}
                      value={workspace.description}
                      onChange={(e) =>
                        setWorkspace((prev) => ({ ...prev, description: e.target.value }))
                      }
                      className="w-full rounded-lg bg-bg-card border border-border-subtle p-2.5 text-xs text-text-primary focus:outline-none focus:border-accent-primary"
                    />
                  ) : (
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {workspace.description}
                    </p>
                  )}
                </div>

                <div className="p-4 rounded-xl bg-bg-secondary border border-border-subtle space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-text-primary">
                      Video Outline
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        copyToClipboard((workspace.outline || []).join('\n'), 'Outline')
                      }
                      className="text-text-muted hover:text-text-primary"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  {editing ? (
                    <textarea
                      rows={5}
                      value={(workspace.outline || []).join('\n')}
                      onChange={(e) =>
                        setWorkspace((prev) => ({
                          ...prev,
                          outline: e.target.value.split('\n'),
                        }))
                      }
                      className="w-full rounded-lg bg-bg-card border border-border-subtle p-2.5 text-xs text-text-primary focus:outline-none focus:border-accent-primary"
                    />
                  ) : (
                    <ul className="space-y-1.5 text-xs text-text-secondary">
                      {(workspace.outline || []).map((line, idx) => (
                        <li key={idx} className="leading-relaxed">
                          • {line}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Tags & CTA */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-bg-secondary border border-border-subtle space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-text-primary">
                      Tags & Keywords
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        copyToClipboard((workspace.keywords || []).join(', '), 'Keywords')
                      }
                      className="text-text-muted hover:text-text-primary"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(workspace.keywords || []).map((kw) => (
                      <span
                        key={kw}
                        className="px-2 py-0.5 rounded bg-bg-card border border-border-subtle text-[11px] text-text-secondary"
                      >
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-bg-secondary border border-border-subtle space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-text-primary">
                      Call to Action (CTA)
                    </span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(workspace.cta, 'CTA')}
                      className="text-text-muted hover:text-text-primary"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {workspace.cta}
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete content idea?"
        description={`Are you sure you want to remove "${deleteTarget?.title}" from your saved studio library?`}
        confirmLabel="Delete idea"
      />
    </div>
  );
}
