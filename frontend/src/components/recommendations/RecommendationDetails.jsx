import { Link } from 'react-router-dom';
import { CheckCircle2, Copy, Image, ListOrdered, Tag, Wand2 } from 'lucide-react';
import { toast } from 'sonner';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Badge from '../common/Badge';
import RecommendationScore from './RecommendationScore';

export default function RecommendationDetails({
  rec,
  open,
  onClose,
  onGenerateContent,
}) {
  if (!rec) return null;

  const copyText = (text, label) => {
    navigator.clipboard?.writeText(text);
    toast.success(`${label} copied to clipboard`);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={rec.topicTitle}
      subtitle={`${rec.category} • ${rec.format} • ${rec.difficulty}`}
      size="xl"
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Close
          </Button>
          <Button
            icon={Wand2}
            onClick={() => {
              onClose();
              onGenerateContent(rec);
            }}
          >
            Open in Content Ideas Studio
          </Button>
        </>
      }
    >
      <div className="space-y-5 text-xs">
        <div className="flex items-center justify-between gap-3 flex-wrap p-3.5 rounded-xl bg-bg-secondary border border-border-subtle">
          <p className="text-text-secondary max-w-xl leading-relaxed">{rec.explanation}</p>
          <RecommendationScore score={rec.relevanceScore} />
        </div>

        {/* Why recommended */}
        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Why it is recommended
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {rec.reasons.map((reason, i) => (
              <div
                key={i}
                className="p-3 rounded-lg bg-bg-secondary/70 border border-border-subtle flex items-start gap-2 text-text-secondary"
              >
                <CheckCircle2 className="w-4 h-4 text-accent-primary shrink-0 mt-0.5" />
                <span>{reason}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Related historical videos */}
        {rec.relatedVideos?.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted">
              Related historical videos on your channel
            </h4>
            <div className="space-y-1.5">
              {rec.relatedVideos.map((rv) => (
                <Link
                  key={rv.id}
                  to={`/videos/${rv.id}`}
                  onClick={onClose}
                  className="flex items-center justify-between p-2.5 rounded-lg bg-bg-secondary border border-border-subtle hover:border-accent-primary/50 transition-colors"
                >
                  <span className="font-medium text-text-primary">{rv.title}</span>
                  <Badge variant="success">{rv.engagementRate}% engagement</Badge>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Suggested Title & Description */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-lg bg-bg-secondary border border-border-subtle space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-text-primary">Suggested Title</span>
              <button
                type="button"
                onClick={() => copyText(rec.suggestedTitle, 'Suggested title')}
                className="text-text-muted hover:text-text-primary"
                aria-label="Copy suggested title"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-text-primary font-medium leading-relaxed">
              {rec.suggestedTitle}
            </p>
          </div>

          <div className="p-3.5 rounded-lg bg-bg-secondary border border-border-subtle space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-text-primary">Suggested Description</span>
              <button
                type="button"
                onClick={() => copyText(rec.suggestedDescription, 'Suggested description')}
                className="text-text-muted hover:text-text-primary"
                aria-label="Copy suggested description"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
            </div>
            <p className="text-text-secondary leading-relaxed">{rec.suggestedDescription}</p>
          </div>
        </div>

        {/* Outline & Thumbnail Concept */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-3.5 rounded-lg bg-bg-secondary border border-border-subtle space-y-2">
            <div className="flex items-center gap-1.5 font-semibold text-text-primary">
              <ListOrdered className="w-3.5 h-3.5 text-accent-primary" />
              Suggested Outline
            </div>
            <ul className="space-y-1.5 text-text-secondary">
              {rec.suggestedOutline.map((item, idx) => (
                <li key={idx} className="leading-relaxed">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="p-3.5 rounded-lg bg-bg-secondary border border-border-subtle space-y-2">
              <div className="flex items-center gap-1.5 font-semibold text-text-primary">
                <Image className="w-3.5 h-3.5 text-accent-secondary" />
                Suggested Thumbnail Concept
              </div>
              <p className="text-text-secondary leading-relaxed">{rec.thumbnailConcept}</p>
            </div>

            <div className="p-3.5 rounded-lg bg-bg-secondary border border-border-subtle space-y-2">
              <div className="flex items-center gap-1.5 font-semibold text-text-primary">
                <Tag className="w-3.5 h-3.5 text-accent-primary" />
                Target Keywords
              </div>
              <div className="flex flex-wrap gap-1.5">
                {rec.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="px-2 py-0.5 rounded bg-bg-card border border-border-subtle text-[11px] text-text-secondary"
                  >
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
