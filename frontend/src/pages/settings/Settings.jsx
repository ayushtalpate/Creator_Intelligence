import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Bell,
  Cpu,
  Monitor,
  Moon,
  Palette,
  Radio,
  Shield,
  Sun,
  User,
} from 'lucide-react';
import { toast } from 'sonner';
import PageHeader from '../../components/layout/PageHeader';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Badge from '../../components/common/Badge';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { cn } from '../../utils/cn';

const TABS = [
  { id: 'profile', label: 'Profile Settings', icon: User },
  { id: 'security', label: 'Account Security', icon: Shield },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'integrations', label: 'Integrations', icon: Cpu },
];

export default function Settings() {
  const navigate = useNavigate();
  const { user, updateUserProfile } = useAuth();
  const { preference, setPreference } = useTheme();
  const [activeTab, setActiveTab] = useState('profile');

  // Profile state
  const [name, setName] = useState(user?.name || 'Alex Morgan');
  const [email, setEmail] = useState(user?.email || 'alex@codewithalex.dev');
  const [niche, setNiche] = useState(user?.niche || 'Programming & Technology');

  // Security state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  // Notification toggles
  const [notifPrefs, setNotifPrefs] = useState({
    emailDigest: true,
    weeklyReports: true,
    performanceAlerts: true,
    aiRecommendations: true,
  });

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateUserProfile({ name, email, niche });
    toast.success('Profile settings updated');
  };

  const handlePasswordUpdate = (e) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      toast.error('New password must be at least 8 characters');
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    toast.success('Password update request queued');
  };

  const toggleNotif = (key) => {
    setNotifPrefs((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      toast.success('Notification preference saved');
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        subtitle="Manage your creator profile, security, notifications, appearance, and connected AI services."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Tabs Sidebar */}
        <Card padding="p-2" className="lg:col-span-3 space-y-1">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-medium transition-colors text-left',
                  active
                    ? 'bg-accent-primary/15 text-accent-primary'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-card-hover'
                )}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </Card>

        {/* Tab Content */}
        <div className="lg:col-span-9">
          {activeTab === 'profile' && (
            <Card className="space-y-5">
              <div>
                <h3 className="text-base font-semibold text-text-primary">Profile Settings</h3>
                <p className="text-xs text-text-secondary mt-0.5">
                  Update your public creator identity and niche calibration
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-accent-primary/20 border border-accent-primary/40 flex items-center justify-center text-base font-semibold text-accent-primary">
                  {user?.avatarInitials || 'AM'}
                </div>
                <div>
                  <div className="text-sm font-medium text-text-primary">{name}</div>
                  <div className="text-xs text-text-muted">{niche}</div>
                </div>
              </div>

              <form onSubmit={handleSaveProfile} className="space-y-4 max-w-lg">
                <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} />
                <Input
                  label="Email address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <Input
                  label="Creator niche"
                  value={niche}
                  onChange={(e) => setNiche(e.target.value)}
                />
                <Button type="submit">Save Profile</Button>
              </form>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card className="space-y-6">
              <div>
                <h3 className="text-base font-semibold text-text-primary">Account Security</h3>
                <p className="text-xs text-text-secondary mt-0.5">
                  Manage password credentials, 2FA, and active JWT sessions
                </p>
              </div>

              <form onSubmit={handlePasswordUpdate} className="space-y-3.5 max-w-md">
                <Input
                  label="Current password"
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
                <Input
                  label="New password"
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <Button type="submit" size="sm">
                  Update Password
                </Button>
              </form>

              <div className="pt-4 border-t border-border-subtle flex items-center justify-between gap-4">
                <div>
                  <div className="text-sm font-medium text-text-primary">
                    Two-Factor Authentication (2FA)
                  </div>
                  <div className="text-xs text-text-secondary">
                    Require an authenticator code when signing in from new devices
                  </div>
                </div>
                <Button
                  size="sm"
                  variant={twoFactorEnabled ? 'secondary' : 'primary'}
                  onClick={() => {
                    setTwoFactorEnabled((v) => !v);
                    toast.success(twoFactorEnabled ? '2FA disabled' : '2FA enabled');
                  }}
                >
                  {twoFactorEnabled ? 'Enabled' : 'Enable 2FA'}
                </Button>
              </div>

              <div className="pt-4 border-t border-border-subtle space-y-2">
                <div className="text-xs font-semibold text-text-primary">Active Sessions</div>
                <div className="p-3 rounded-lg bg-bg-secondary border border-border-subtle flex items-center justify-between text-xs">
                  <div>
                    <div className="font-medium text-text-primary">Windows • Chrome Desktop</div>
                    <div className="text-text-muted">San Francisco, US • Current session</div>
                  </div>
                  <Badge variant="success" dot>
                    Active
                  </Badge>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card className="space-y-4">
              <div>
                <h3 className="text-base font-semibold text-text-primary">
                  Notification Preferences
                </h3>
                <p className="text-xs text-text-secondary mt-0.5">
                  Control which intelligence digests and alerts CreatorPulse sends
                </p>
              </div>

              <div className="divide-y divide-border-subtle">
                {[
                  {
                    key: 'emailDigest',
                    title: 'Email notifications',
                    desc: 'Receive important account and sync status emails.',
                  },
                  {
                    key: 'weeklyReports',
                    title: 'Weekly channel reports',
                    desc: 'Automated Monday morning summary of channel growth and retention.',
                  },
                  {
                    key: 'performanceAlerts',
                    title: 'Performance milestone alerts',
                    desc: 'Alert when an upload outperforms 1.5x your channel baseline.',
                  },
                  {
                    key: 'aiRecommendations',
                    title: 'AI recommendation alerts',
                    desc: 'Notify when new high-relevance topic opportunities emerge.',
                  },
                ].map((item) => {
                  const enabled = notifPrefs[item.key];
                  return (
                    <div
                      key={item.key}
                      className="py-3.5 flex items-center justify-between gap-4"
                    >
                      <div>
                        <div className="text-sm font-medium text-text-primary">{item.title}</div>
                        <div className="text-xs text-text-secondary">{item.desc}</div>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={enabled}
                        onClick={() => toggleNotif(item.key)}
                        className={cn(
                          'w-10 h-6 rounded-full p-0.5 transition-colors shrink-0',
                          enabled ? 'bg-accent-primary' : 'bg-bg-elevated'
                        )}
                      >
                        <span
                          className={cn(
                            'block w-5 h-5 rounded-full bg-white transition-transform',
                            enabled && 'translate-x-4'
                          )}
                        />
                      </button>
                    </div>
                  );
                })}
              </div>
            </Card>
          )}

          {activeTab === 'appearance' && (
            <Card className="space-y-4">
              <div>
                <h3 className="text-base font-semibold text-text-primary">Appearance</h3>
                <p className="text-xs text-text-secondary mt-0.5">
                  Select your preferred interface theme
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'dark', label: 'Dark Mode', desc: 'Default low-glare SaaS UI', icon: Moon },
                  { id: 'light', label: 'Light Mode', desc: 'Crisp high-daylight contrast', icon: Sun },
                  { id: 'system', label: 'System', desc: 'Follow OS preference', icon: Monitor },
                ].map((opt) => {
                  const Icon = opt.icon;
                  const active = preference === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setPreference(opt.id);
                        toast.success(`Theme set to ${opt.label}`);
                      }}
                      className={cn(
                        'p-4 rounded-xl border text-left space-y-2 transition-colors',
                        active
                          ? 'bg-accent-primary/15 border-accent-primary text-text-primary'
                          : 'bg-bg-secondary border-border-subtle text-text-secondary hover:text-text-primary'
                      )}
                    >
                      <Icon className="w-5 h-5 text-accent-primary" />
                      <div className="text-sm font-semibold">{opt.label}</div>
                      <div className="text-xs text-text-muted">{opt.desc}</div>
                    </button>
                  );
                })}
              </div>
            </Card>
          )}

          {activeTab === 'integrations' && (
            <Card className="space-y-4">
              <div>
                <h3 className="text-base font-semibold text-text-primary">Integrations</h3>
                <p className="text-xs text-text-secondary mt-0.5">
                  Connected YouTube data pipelines and FastAPI AI inference services
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-bg-secondary border border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Radio className="w-5 h-5 text-status-success shrink-0" />
                    <div>
                      <div className="text-sm font-medium text-text-primary">
                        YouTube Data & Analytics API
                      </div>
                      <div className="text-xs text-text-secondary">
                        Managed via Google OAuth 2.0 • 2 channels linked
                      </div>
                    </div>
                  </div>
                  <Button size="xs" variant="secondary" onClick={() => navigate('/channels')}>
                    Manage Channels
                  </Button>
                </div>

                <div className="p-4 rounded-xl bg-bg-secondary border border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Cpu className="w-5 h-5 text-accent-primary shrink-0" />
                    <div>
                      <div className="text-sm font-medium text-text-primary">
                        FastAPI Creator Intelligence ML Service
                      </div>
                      <div className="text-xs text-text-secondary">
                        Topic clustering, comment sentiment, and recommendation scoring
                      </div>
                    </div>
                  </div>
                  <Badge variant="accent">Ready via Spring Gateway</Badge>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
