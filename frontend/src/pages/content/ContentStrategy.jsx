import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Compass, Plus, Sparkles, Target } from 'lucide-react';
import { toast } from 'sonner';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import Input from '../../components/common/Input';
import { useDemo } from '../../context/DemoContext';

const PILLARS = [
  { name: 'Java & Spring Boot', share: '40%', cadence: '2 uploads / month', retention: '56.2%' },
  { name: 'AI Engineering', share: '25%', cadence: '1–2 uploads / month', retention: '57.5%' },
  { name: 'System Design', share: '20%', cadence: '1 upload / month', retention: '54.8%' },
  { name: 'React & Full-Stack', share: '15%', cadence: '1 upload / month', retention: '51.0%' },
];

const STATUS_BADGE = {
  Scheduled: 'success',
  Planned: 'accent',
  Drafting: 'warning',
  Backlog: 'neutral',
};

export default function ContentStrategy() {
  const navigate = useNavigate();
  const { roadmap, setRoadmap } = useDemo();
  const [modalOpen, setModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newPillar, setNewPillar] = useState('AI Engineering');
  const [newGoal, setNewGoal] = useState('');

  const cycleStatus = (index) => {
    const order = ['Backlog', 'Drafting', 'Planned', 'Scheduled'];
    setRoadmap((prev) =>
      prev.map((item, idx) => {
        if (idx !== index) return item;
        const next = order[(order.indexOf(item.status) + 1) % order.length];
        toast.success(`Updated slot status to ${next}`);
        return { ...item, status: next };
      })
    );
  };

  const handleAddSlot = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setRoadmap((prev) => [
      ...prev,
      {
        week: `Week ${prev.length + 1}`,
        slot: 'Tuesday 15:00 UTC',
        title: newTitle.trim(),
        pillar: newPillar,
        goal: newGoal.trim() || 'Audience retention & search growth',
        status: 'Planned',
      },
    ]);
    setNewTitle('');
    setNewGoal('');
    setModalOpen(false);
    toast.success('Added upload to publishing roadmap');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Content Strategy"
        subtitle="Align your publishing cadence, content pillars, and upcoming upload roadmap."
        actions={
          <>
            <Button
              variant="secondary"
              size="sm"
              icon={Sparkles}
              onClick={() => navigate('/recommendations')}
            >
              Pull from AI Topics
            </Button>
            <Button size="sm" icon={Plus} onClick={() => setModalOpen(true)}>
              Add Roadmap Slot
            </Button>
          </>
        }
      />

      {/* Strategy Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {PILLARS.map((pillar) => (
          <Card key={pillar.name} hover className="space-y-3">
            <div className="flex items-center justify-between">
              <Compass className="w-4 h-4 text-accent-primary" />
              <Badge variant="accent">{pillar.share} Mix</Badge>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-text-primary">{pillar.name}</h3>
              <p className="text-xs text-text-secondary mt-0.5">{pillar.cadence}</p>
            </div>
            <div className="pt-2 border-t border-border-subtle flex items-center justify-between text-xs">
              <span className="text-text-muted">Avg Retention</span>
              <span className="font-semibold text-status-success tabular-nums">
                {pillar.retention}
              </span>
            </div>
          </Card>
        ))}
      </div>

      {/* Publishing Roadmap */}
      <Card className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h3 className="text-base font-semibold text-text-primary">
              4-Week Publishing Roadmap
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Optimal publish windows: Tuesdays & Thursdays at 15:00 UTC based on viewer activity
            </p>
          </div>
          <Badge variant="neutral">Click status pill to advance</Badge>
        </div>

        <div className="space-y-3">
          {roadmap.map((item, idx) => (
            <div
              key={`${item.week}-${idx}`}
              className="p-4 rounded-xl bg-bg-secondary border border-border-subtle flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2 flex-wrap text-xs text-text-muted">
                  <span className="inline-flex items-center gap-1 font-medium text-text-secondary">
                    <Calendar className="w-3.5 h-3.5 text-accent-primary" />
                    {item.week}
                  </span>
                  <span>•</span>
                  <span>{item.slot}</span>
                  <Badge variant="indigo">{item.pillar}</Badge>
                </div>
                <div className="text-sm font-semibold text-text-primary">{item.title}</div>
                <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                  <Target className="w-3.5 h-3.5 text-text-muted shrink-0" />
                  <span>{item.goal}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button type="button" onClick={() => cycleStatus(idx)}>
                  <Badge variant={STATUS_BADGE[item.status] || 'neutral'}>
                    {item.status}
                  </Badge>
                </button>
                <Button
                  size="xs"
                  variant="secondary"
                  onClick={() =>
                    navigate('/content-ideas', { state: { prefillTopic: item.title } })
                  }
                >
                  Open Brief
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="Add Publishing Slot"
        size="sm"
      >
        <form onSubmit={handleAddSlot} className="space-y-4">
          <Input
            label="Planned video title"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="e.g., Kubernetes Helm Charts for Spring Boot"
          />
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-text-secondary">Content Pillar</label>
            <select
              value={newPillar}
              onChange={(e) => setNewPillar(e.target.value)}
              className="w-full h-9 px-3 rounded-lg bg-bg-secondary border border-border-subtle text-sm text-text-primary"
            >
              {PILLARS.map((p) => (
                <option key={p.name}>{p.name}</option>
              ))}
            </select>
          </div>
          <Input
            label="Strategic goal"
            value={newGoal}
            onChange={(e) => setNewGoal(e.target.value)}
            placeholder="e.g., Capture search demand from backend developers"
          />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Add to Roadmap</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
