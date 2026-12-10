import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Radio,
  Sparkles,
  Youtube,
} from 'lucide-react';
import { toast } from 'sonner';
import BrandLogo from '../../components/common/BrandLogo';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Input from '../../components/common/Input';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../utils/cn';

const NICHES = [
  'Programming & Technology',
  'AI & Machine Learning',
  'Cloud & DevOps',
  'UI/UX & Product Design',
  'Tech Career & Engineering',
  'Cybersecurity',
];

const CATEGORIES = [
  'Deep-Dive Tutorials',
  'System Architecture',
  'Live Code Builds',
  'Tool & Stack Comparisons',
  'Developer Productivity',
  'Short-Form Clips',
];

const STEPS = [
  { id: 1, label: 'Welcome' },
  { id: 2, label: 'Connect YouTube' },
  { id: 3, label: 'Creator Niche' },
  { id: 4, label: 'Content Focus' },
  { id: 5, label: 'Complete Profile' },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const { user, completeOnboarding } = useAuth();
  const [step, setStep] = useState(1);
  const [channelConnected, setChannelConnected] = useState(true);
  const [selectedNiche, setSelectedNiche] = useState(user?.niche || 'Programming & Technology');
  const [selectedCategories, setSelectedCategories] = useState([
    'Deep-Dive Tutorials',
    'System Architecture',
  ]);
  const [displayName, setDisplayName] = useState(user?.name || 'Alex Morgan');
  const [goal, setGoal] = useState('Increase returning viewer retention and weekly upload consistency');

  const toggleCategory = (cat) => {
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleFinish = () => {
    completeOnboarding({
      name: displayName,
      niche: selectedNiche,
      categories: selectedCategories,
      goal,
    });
    toast.success('Workspace ready! Welcome to CreatorPulse.');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-bg-primary text-text-primary flex flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-2xl space-y-6">
        <div className="flex items-center justify-between">
          <BrandLogo />
          <span className="text-xs text-text-secondary">
            Step {step} of {STEPS.length}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="grid grid-cols-5 gap-2">
          {STEPS.map((s) => (
            <div key={s.id} className="space-y-1.5">
              <div
                className={cn(
                  'h-1.5 rounded-full transition-colors',
                  step >= s.id ? 'bg-accent-primary' : 'bg-bg-elevated'
                )}
              />
              <div className="hidden sm:block text-[11px] text-text-muted truncate">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        <Card padding="p-6 sm:p-8">
          {step === 1 && (
            <div className="space-y-5">
              <div className="w-11 h-11 rounded-xl bg-accent-primary/15 text-accent-primary flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold tracking-tight">
                  Welcome to CreatorPulse, {displayName.split(' ')[0]}
                </h1>
                <p className="text-sm text-text-secondary mt-2 leading-relaxed">
                  Let’s personalize your Creator-Side Recommendation Engine. In less than a
                  minute, we’ll connect your YouTube data scope and calibrate topic scoring
                  to your audience.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {[
                  { title: 'Read-Only OAuth', desc: 'We never ask for your Google password.' },
                  { title: 'Transparent AI', desc: 'Every topic score includes clear reasoning.' },
                  { title: 'Actionable Studio', desc: 'Turn insights into outlines & scripts.' },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-3.5 rounded-lg bg-bg-secondary border border-border-subtle"
                  >
                    <div className="text-xs font-semibold text-text-primary">{item.title}</div>
                    <div className="text-[11px] text-text-secondary mt-1">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-xl font-semibold">Connect your YouTube channel</h2>
                <p className="text-sm text-text-secondary mt-1">
                  Authorize read-only analytics via Google OAuth to analyze video retention
                  and audience comments.
                </p>
              </div>
              <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-status-danger/15 text-status-danger flex items-center justify-center shrink-0">
                    <Youtube className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-text-primary">
                      {channelConnected ? 'CodeWithAlex (@CodeWithAlex)' : 'YouTube Data & Analytics API'}
                    </div>
                    <div className="text-xs text-text-secondary">
                      {channelConnected
                        ? 'Demo OAuth connected • 148.4K subscribers • 164 videos'
                        : 'Scopes: youtube.readonly, yt-analytics.readonly'}
                    </div>
                  </div>
                </div>
                <Button
                  variant={channelConnected ? 'secondary' : 'primary'}
                  icon={channelConnected ? CheckCircle2 : Radio}
                  onClick={() => {
                    setChannelConnected((c) => !c);
                    toast.success(
                      channelConnected
                        ? 'Channel preview disconnected'
                        : 'Connected CodeWithAlex (Demo OAuth)'
                    );
                  }}
                >
                  {channelConnected ? 'Connected' : 'Connect Google OAuth'}
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-semibold">Select your creator niche</h2>
                <p className="text-sm text-text-secondary mt-1">
                  Used to benchmark engagement against peer channels and weight topic relevance.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {NICHES.map((niche) => {
                  const active = selectedNiche === niche;
                  return (
                    <button
                      key={niche}
                      type="button"
                      onClick={() => setSelectedNiche(niche)}
                      className={cn(
                        'p-3.5 rounded-lg border text-left text-sm font-medium flex items-center justify-between transition-colors',
                        active
                          ? 'bg-accent-primary/15 border-accent-primary text-text-primary'
                          : 'bg-bg-secondary border-border-subtle text-text-secondary hover:text-text-primary'
                      )}
                    >
                      <span>{niche}</span>
                      {active && <Check className="w-4 h-4 text-accent-primary" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-semibold">Choose primary content formats</h2>
                <p className="text-sm text-text-secondary mt-1">
                  Select all formats your channel publishes regularly.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {CATEGORIES.map((cat) => {
                  const active = selectedCategories.includes(cat);
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => toggleCategory(cat)}
                      className={cn(
                        'p-3.5 rounded-lg border text-left text-sm font-medium flex items-center justify-between transition-colors',
                        active
                          ? 'bg-accent-primary/15 border-accent-primary text-text-primary'
                          : 'bg-bg-secondary border-border-subtle text-text-secondary hover:text-text-primary'
                      )}
                    >
                      <span>{cat}</span>
                      {active && <Check className="w-4 h-4 text-accent-primary" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-semibold">Complete your creator profile</h2>
                <p className="text-sm text-text-secondary mt-1">
                  Confirm how your name and primary channel objective appear in reports.
                </p>
              </div>
              <Input
                label="Creator display name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
              />
              <Input
                label="90-day channel objective"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
              />
              <div className="p-3.5 rounded-lg bg-bg-secondary border border-border-subtle text-xs text-text-secondary space-y-1">
                <div>
                  Niche: <span className="text-text-primary font-medium">{selectedNiche}</span>
                </div>
                <div>
                  Formats:{' '}
                  <span className="text-text-primary font-medium">
                    {selectedCategories.join(', ') || 'General'}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 pt-5 border-t border-border-subtle flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={() => (step === 1 ? navigate('/dashboard') : setStep((s) => s - 1))}
            >
              {step === 1 ? 'Skip to Dashboard' : 'Back'}
            </Button>

            {step < STEPS.length ? (
              <Button onClick={() => setStep((s) => s + 1)}>
                Continue
                <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button onClick={handleFinish}>
                Launch CreatorPulse
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
