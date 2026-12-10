import { useState } from 'react';
import {
  CheckCircle2,
  Plus,
  RefreshCw,
  ShieldCheck,
  Trash2,
  Youtube,
} from 'lucide-react';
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
import { channelService } from '../../services/channelService';
import { formatNumber, formatRelativeTime } from '../../utils/formatters';
import { cn } from '../../utils/cn';

export default function ConnectedChannels() {
  const { channels, setChannels, addActivity } = useDemo();
  const [syncingId, setSyncingId] = useState(null);
  const [disconnectTarget, setDisconnectTarget] = useState(null);
  const [connectOpen, setConnectOpen] = useState(false);
  const [newChannelName, setNewChannelName] = useState('');

  const handleSync = async (channel) => {
    setSyncingId(channel.id);
    try {
      await channelService.syncChannel(channel.id);
      const now = new Date().toISOString();
      setChannels((prev) =>
        prev.map((c) => (c.id === channel.id ? { ...c, lastSyncedAt: now } : c))
      );
      addActivity({
        type: 'sync',
        title: `Synchronized ${channel.name}`,
        description: 'Pulled latest YouTube Analytics & comment metrics.',
      });
      toast.success(`${channel.name} synchronized`);
    } finally {
      setSyncingId(null);
    }
  };

  const handleDisconnect = async () => {
    if (!disconnectTarget) return;
    await channelService.disconnectChannel(disconnectTarget.id);
    setChannels((prev) => prev.filter((c) => c.id !== disconnectTarget.id));
    toast.success(`Disconnected ${disconnectTarget.name}`);
    setDisconnectTarget(null);
  };

  const handleConnectOAuth = async (e) => {
    e.preventDefault();
    const label = newChannelName.trim() || 'CodeWithAlex DevOps';
    const handle = `@${label.replace(/\s+/g, '')}`;
    const newCh = {
      id: `ch_${Date.now()}`,
      name: label,
      handle,
      platform: 'YouTube',
      niche: 'Programming & Technology',
      subscribers: 12400,
      totalViews: 410000,
      videoCount: 28,
      status: 'connected',
      oauthStatus: 'authorized',
      oauthScope: 'youtube.readonly, yt-analytics.readonly',
      googleAccountEmail: 'alex@codewithalex.dev',
      lastSyncedAt: new Date().toISOString(),
      avatarBg: 'from-emerald-500 to-cyan-600',
      initials: label.slice(0, 2).toUpperCase(),
      primary: false,
    };
    await channelService.connectChannel(newCh);
    setChannels((prev) => [...prev, newCh]);
    setNewChannelName('');
    setConnectOpen(false);
    toast.success(`Connected ${label} via Google OAuth (Demo)`);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Connected Channels"
        subtitle="Manage YouTube OAuth connections, read-only data scopes, and synchronization status."
        actions={
          <Button size="sm" icon={Plus} onClick={() => setConnectOpen(true)}>
            Connect YouTube Account
          </Button>
        }
      />

      {/* Google OAuth Status Card */}
      <Card className="border-status-success/25 bg-status-success/[0.04]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-status-success/15 text-status-success flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-text-primary">
                  Google OAuth 2.0 Integration Active
                </h3>
                <Badge variant="success" dot>
                  Read-Only Scopes
                </Badge>
              </div>
              <p className="text-xs text-text-secondary mt-1 leading-relaxed">
                Authorized via Google OAuth2 (<span className="font-mono text-text-primary">youtube.readonly</span>,{' '}
                <span className="font-mono text-text-primary">yt-analytics.readonly</span>). CreatorPulse never
                collects or stores Google passwords.
              </p>
            </div>
          </div>
          <span className="text-xs text-text-muted shrink-0">
            Account: alex@codewithalex.dev
          </span>
        </div>
      </Card>

      {/* Channel List */}
      {channels.length === 0 ? (
        <EmptyState
          icon={Youtube}
          title="No YouTube channels connected"
          description="Connect a channel via Google OAuth to begin syncing analytics and recommendations."
          actionLabel="Connect YouTube Account"
          onAction={() => setConnectOpen(true)}
        />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {channels.map((ch) => (
            <Card key={ch.id} hover className="space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={cn(
                      'w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center text-sm font-semibold text-white shrink-0',
                      ch.avatarBg
                    )}
                  >
                    {ch.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-semibold text-text-primary truncate">
                        {ch.name}
                      </h3>
                      {ch.primary && <Badge variant="accent">Primary</Badge>}
                    </div>
                    <div className="text-xs text-text-secondary truncate">
                      {ch.handle} • {ch.niche}
                    </div>
                  </div>
                </div>
                <Badge variant="success" dot>
                  Connected
                </Badge>
              </div>

              <div className="grid grid-cols-3 gap-2 p-3 rounded-lg bg-bg-secondary border border-border-subtle text-xs">
                <div>
                  <div className="text-[11px] text-text-muted">Subscribers</div>
                  <div className="font-semibold text-text-primary tabular-nums mt-0.5">
                    {formatNumber(ch.subscribers)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-text-muted">Total Views</div>
                  <div className="font-semibold text-text-primary tabular-nums mt-0.5">
                    {formatNumber(ch.totalViews)}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-text-muted">Videos</div>
                  <div className="font-semibold text-text-primary tabular-nums mt-0.5">
                    {ch.videoCount}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-border-subtle">
                <div className="text-[11px] text-text-muted flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-status-success" />
                  Last synced {formatRelativeTime(ch.lastSyncedAt)}
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="xs"
                    variant="secondary"
                    icon={RefreshCw}
                    loading={syncingId === ch.id}
                    onClick={() => handleSync(ch)}
                  >
                    Sync now
                  </Button>
                  <Button
                    size="xs"
                    variant="danger"
                    icon={Trash2}
                    onClick={() => setDisconnectTarget(ch)}
                  >
                    Disconnect
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Connect OAuth Modal */}
      <Modal
        open={connectOpen}
        onClose={() => setConnectOpen(false)}
        title="Connect YouTube Channel"
        subtitle="Authorize read-only analytics via Google OAuth 2.0"
        size="sm"
      >
        <form onSubmit={handleConnectOAuth} className="space-y-4">
          <div className="p-3 rounded-lg bg-bg-secondary border border-border-subtle text-xs text-text-secondary leading-relaxed">
            In production, clicking Connect redirects to Google’s OAuth consent screen
            handled by the Spring Boot backend. Passwords are never handled by CreatorPulse.
          </div>
          <Input
            label="Demo Channel Label"
            value={newChannelName}
            onChange={(e) => setNewChannelName(e.target.value)}
            placeholder="e.g., CodeWithAlex Labs"
          />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setConnectOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" icon={Youtube}>
              Authorize via Google OAuth
            </Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(disconnectTarget)}
        onClose={() => setDisconnectTarget(null)}
        onConfirm={handleDisconnect}
        title="Disconnect YouTube channel?"
        description={`Disconnecting ${disconnectTarget?.name} revokes background analytics sync for this channel. You can reconnect via Google OAuth anytime.`}
        confirmLabel="Disconnect channel"
      />
    </div>
  );
}
