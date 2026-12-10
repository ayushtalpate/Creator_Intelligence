import { NavLink, useNavigate } from 'react-router-dom';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Plus,
} from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import Dropdown from '../common/Dropdown';
import Tooltip from '../common/Tooltip';
import { SIDEBAR_SECTIONS } from '../../constants/navigation';
import { useDemo } from '../../context/DemoContext';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../utils/cn';
import { formatNumber } from '../../utils/formatters';

export default function Sidebar({ collapsed, onToggleCollapse }) {
  const { channels, activeChannel, setActiveChannelId } = useDemo();
  const { user } = useAuth();
  const navigate = useNavigate();

  const channelItems = [
    ...channels.map((ch) => ({
      value: ch.id,
      label: `${ch.name} (${formatNumber(ch.subscribers)})`,
      icon: ch.id === activeChannel?.id ? Check : undefined,
      onClick: () => setActiveChannelId(ch.id),
    })),
    { divider: true },
    {
      value: '__manage',
      label: 'Manage Connected Channels',
      icon: Plus,
      onClick: () => navigate('/channels'),
    },
  ];

  return (
    <aside
      className={cn(
        'hidden lg:flex flex-col shrink-0 bg-bg-sidebar border-r border-border-subtle h-screen sticky top-0 transition-[width] duration-200 z-30',
        collapsed ? 'w-[74px]' : 'w-[252px]'
      )}
    >
      {/* Brand Header */}
      <div className="h-16 px-4 flex items-center justify-between border-b border-border-subtle">
        <NavLink to="/dashboard" className="min-w-0">
          <BrandLogo collapsed={collapsed} />
        </NavLink>
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-card transition-colors"
        >
          {collapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Workspace / Channel Switcher */}
      <div className="px-3 py-3 border-b border-border-subtle">
        <Dropdown
          className="w-full"
          menuClassName="w-60"
          value={activeChannel?.id}
          items={channelItems}
          trigger={
            <button
              type="button"
              className={cn(
                'w-full flex items-center gap-2.5 p-2 rounded-lg bg-bg-card hover:bg-bg-card-hover border border-border-subtle transition-colors text-left',
                collapsed && 'justify-center px-1.5'
              )}
            >
              <div
                className={cn(
                  'w-7 h-7 rounded-md bg-gradient-to-br flex items-center justify-center text-[11px] font-semibold text-white shrink-0',
                  activeChannel?.avatarBg || 'from-violet-600 to-indigo-600'
                )}
              >
                {activeChannel?.initials || 'CA'}
              </div>
              {!collapsed && (
                <>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-medium text-text-primary truncate">
                      {activeChannel?.name || 'CodeWithAlex'}
                    </div>
                    <div className="text-[11px] text-text-secondary truncate">
                      {formatNumber(activeChannel?.subscribers)} subs
                    </div>
                  </div>
                  <ChevronsUpDown className="w-3.5 h-3.5 text-text-muted shrink-0" />
                </>
              )}
            </button>
          }
        />
      </div>

      {/* Navigation Sections */}
      <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-5" aria-label="Sidebar navigation">
        {SIDEBAR_SECTIONS.map((section) => (
          <div key={section.title}>
            {!collapsed && (
              <div className="px-2.5 mb-1.5 text-[10px] font-semibold tracking-wider text-text-muted uppercase">
                {section.title}
              </div>
            )}
            <div className="space-y-0.5">
              {section.items.map((item) => {
                const Icon = item.icon;
                const link = (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      cn(
                        'group relative flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors',
                        collapsed && 'justify-center px-2',
                        isActive
                          ? 'bg-accent-primary/15 text-text-primary'
                          : 'text-text-secondary hover:text-text-primary hover:bg-bg-card'
                      )
                    }
                  >
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-accent-primary" />
                        )}
                        <Icon
                          className={cn(
                            'w-4 h-4 shrink-0 transition-colors',
                            isActive
                              ? 'text-accent-primary'
                              : 'text-text-secondary group-hover:text-text-primary'
                          )}
                        />
                        {!collapsed && (
                          <>
                            <span className="truncate flex-1">{item.label}</span>
                            {item.badge && (
                              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-accent-primary/20 text-accent-primary">
                                {item.badge}
                              </span>
                            )}
                          </>
                        )}
                      </>
                    )}
                  </NavLink>
                );

                return collapsed ? (
                  <Tooltip key={item.path} content={item.label} position="right">
                    <div className="w-full">{link}</div>
                  </Tooltip>
                ) : (
                  link
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom User Profile */}
      <div className="p-3 border-t border-border-subtle">
        <button
          type="button"
          onClick={() => navigate('/settings')}
          className={cn(
            'w-full flex items-center gap-2.5 p-2 rounded-lg hover:bg-bg-card transition-colors text-left',
            collapsed && 'justify-center'
          )}
        >
          <div className="w-8 h-8 rounded-full bg-accent-primary/20 border border-accent-primary/40 flex items-center justify-center text-xs font-semibold text-accent-primary shrink-0">
            {user?.avatarInitials || 'AM'}
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <div className="text-xs font-medium text-text-primary truncate">
                {user?.name || 'Alex Morgan'}
              </div>
              <div className="text-[11px] text-text-secondary truncate">
                {user?.niche || 'Programming & Technology'}
              </div>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
}
