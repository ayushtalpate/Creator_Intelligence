import { useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  ExternalLink,
  HelpCircle,
  Mail,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import { cn } from '../../utils/cn';

const FAQS = [
  {
    q: 'How does CreatorPulse calculate AI relevance scores?',
    a: 'Relevance scores combine your historical video retention/engagement in similar topics, recurring questions in viewer comments, and niche topic gaps. They are advisory alignment scores—never guaranteed view predictions.',
  },
  {
    q: 'Does CreatorPulse ever access my Google password or write to my YouTube channel?',
    a: 'No. CreatorPulse uses standard Google OAuth 2.0 read-only scopes (youtube.readonly and yt-analytics.readonly) managed through the Spring Boot backend.',
  },
  {
    q: 'Why are competitor retention and CTR marked as Unavailable?',
    a: 'YouTube restricts watch time, retention curves, and click-through rate to channel owners. CreatorPulse only compares publicly available competitor fields and explicitly marks private metrics as Unavailable rather than zero.',
  },
  {
    q: 'How do I switch from Demo Mode to my Spring Boot + FastAPI backend?',
    a: 'Set VITE_API_BASE_URL in your .env file to your Spring Boot API URL, sign in with a real JWT account, or set VITE_DEMO_MODE=false.',
  },
];

const GUIDES = [
  {
    title: 'Getting Started in 3 Minutes',
    desc: 'Connect your YouTube channel, verify sync status, and review your first Dashboard snapshot.',
    icon: Rocket,
  },
  {
    title: 'Using the Creator-Side Recommendation Engine',
    desc: 'Filter topic opportunities by audience interest, inspect historical matches, and send briefs to Content Ideas Studio.',
    icon: Sparkles,
  },
  {
    title: 'Interpreting Audience Sentiment & Questions',
    desc: 'Turn high-frequency viewer questions into high-retention follow-up tutorials.',
    icon: BookOpen,
  },
];

export default function Help() {
  const [openFaq, setOpenFaq] = useState(0);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      toast.error('Please enter a subject and message');
      return;
    }
    setSubject('');
    setMessage('');
    toast.success('Support request logged — our team will reply shortly');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Help & Support"
        subtitle="Getting started guides, methodology FAQs, API docs, and direct creator support."
      />

      {/* Feature Guides */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {GUIDES.map((guide) => {
          const Icon = guide.icon;
          return (
            <Card key={guide.title} hover className="space-y-3">
              <div className="w-9 h-9 rounded-lg bg-accent-primary/15 text-accent-primary flex items-center justify-center">
                <Icon className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-semibold text-text-primary">{guide.title}</h3>
              <p className="text-xs text-text-secondary leading-relaxed">{guide.desc}</p>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* FAQ Accordion */}
        <Card className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-accent-primary" />
            <h3 className="text-base font-semibold text-text-primary">
              Frequently Asked Questions
            </h3>
          </div>

          <div className="divide-y divide-border-subtle">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-3">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-3 text-left text-xs sm:text-sm font-medium text-text-primary"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={cn(
                        'w-4 h-4 text-text-muted shrink-0 transition-transform',
                        isOpen && 'rotate-180'
                      )}
                    />
                  </button>
                  {isOpen && (
                    <p className="text-xs text-text-secondary mt-2 leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Contact Support & Docs */}
        <div className="lg:col-span-5 space-y-4">
          <Card className="space-y-4">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-accent-primary" />
              <h3 className="text-base font-semibold text-text-primary">Contact Support</h3>
            </div>
            <form onSubmit={handleSupportSubmit} className="space-y-3">
              <Input
                label="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g., OAuth sync question"
              />
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-text-secondary">Message</label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe what you need help with..."
                  className="w-full rounded-lg bg-bg-secondary border border-border-subtle p-3 text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary"
                />
              </div>
              <Button type="submit" size="sm" className="w-full">
                Send Support Message
              </Button>
            </form>
          </Card>

          <Card className="space-y-2.5">
            <div className="text-xs font-semibold text-text-primary">Documentation Links</div>
            {[
              'Spring Boot REST API Contract',
              'FastAPI ML Recommendation Pipeline',
              'YouTube Data & Analytics OAuth Scopes',
            ].map((doc) => (
              <button
                key={doc}
                type="button"
                onClick={() => toast.info(`See README.md for ${doc} details`)}
                className="w-full p-2.5 rounded-lg bg-bg-secondary hover:bg-bg-card-hover border border-border-subtle flex items-center justify-between text-xs text-text-secondary hover:text-text-primary transition-colors"
              >
                <span>{doc}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
}
