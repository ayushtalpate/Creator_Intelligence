import { useMemo, useRef, useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  Calendar,
  ChevronRight,
  LogOut,
  Menu,
  Moon,
  Radio,
  Search,
  Settings,
  Sparkles,
  Sun,
  UserCheck,
  Video,
} from 'lucide-react';
import Dropdown from '../common/Dropdown';
import Tooltip from '../common/Tooltip';
import Badge from '../common/Badge';
import { DATE_RANGES, ROUTE_META } from '../../constants/navigation';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useDemo } from '../../context/DemoContext';
import { DEMO_VIDEOS } from '../../data/videosDemo';
import { toast } from 'sonner';

export default function Navbar({ onOpenMobileMenu }) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { user, isDemoMode, logout } = useAuth();
  const {
    dateRange,
    setDateRange,
    globalSearch,
    setGlobalSearch,
    notifications,
    markAllNotificationsRead,
    markNotificationRead,
    recommendations,
  } = useDemo();

  const [searchFocused, setSearchFocused] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const searchRef = useRef(null);
  const notifRef = useRef(null);

  const meta = useMemo(() => {
    if (pathname.startsWith('/videos/') && pathname !== '/videos') {
      return { title: 'Video Deep Dive', breadcrumb: ['Analytics', 'Video Intelligence', 'Detail'] };
    }
    return ROUTE_META[pathname] || { title: 'CreatorPulse', breadcrumb: ['Workspace'] };
  }, [pathname]);

  const unreadCount = notifications.filter((n) => n.unread).length;
  const activeDateLabel =
    DATE_RANGES.find((d) => d.value === dateRange)?.label || 'Last 30 days';

  const searchResults = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    if (!q) return [];
    const videoHits = DEMO_VIDEOS.filter(
      (v) =>
        v.title.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q)
    )
      .slice(0, 3)
      .map((v) => ({
        id: v.id,
        label: v.title,
        sub: `Video • ${v.category}`,
        icon: Video,
        path: `/videos/${v.id}`,
      }));

    const recHits = recommendations
      .filter((r) => r.topicTitle.toLowerCase().includes(q))
      .slice(0, 2)
      .map((r) => ({
        id: r.id,
        label: r.topicTitle,
        sub: `AI Recommendation • ${r.relevanceScore}/100`,
        icon: Sparkles,
        path: '/recommendations',
      }));

    return [...videoHits, ...recHits];
  }, [globalSearch, recommendations]);

  useEffect(() => {
    const onOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchFocused(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const handleLogout = () => {
    logout();
    toast.success('Signed out of CreatorPulse');
    navigate('/login');
  };

  return (
    <header className="h-16 sticky top-0 z-20 glass-panel border-b border-border-subtle px-4 sm:px-6 flex items-center justify-between gap-3">
      {/* Left: Mobile Trigger + Breadcrumb & Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open navigation menu"
          className="lg:hidden p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-card transition-colors"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <div className="hidden sm:flex items-center gap-1 text-[11px] text-text-muted">
            {meta.breadcrumb.map((crumb, idx) => (
              <span key={crumb} className="flex items-center gap-1">
                {idx > 0 && <ChevronRight className="w-3 h-3" />}
                <span className={idx === meta.breadcrumb.length - 1 ? 'text-text-secondary font-medium' : ''}>
                  {crumb}
                </span>
              </span>
            ))}
          </div>
          <h1 className="text-sm sm:text-base font-semibold text-text-primary truncate">
            {meta.title}
          </h1>
        </div>

        {isDemoMode && (
          <Tooltip content="Displaying realistic sample data for CodeWithAlex until Spring Boot & YouTube OAuth are connected.">
            <Badge variant="accent" dot className="hidden md:inline-flex ml-1">
              DEMO MODE
            </Badge>
          </Tooltip>
        )}
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-2.5">
        {/* Global Search */}
        <div ref={searchRef} className="relative hidden md:block w-56 lg:w-64">
          <Search className="w-3.5 h-3.5 text-text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={globalSearch}
            onFocus={() => setSearchFocused(true)}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Search videos, AI topics..."
            aria-label="Global search"
            className="w-full h-9 pl-8 pr-3 rounded-lg bg-bg-card border border-border-subtle text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary transition-colors"
          />
          {searchFocused && globalSearch.trim() && (
            <div className="absolute left-0 right-0 mt-1.5 rounded-xl bg-bg-card border border-border-subtle shadow-dropdown py-1.5 z-50">
              {searchResults.length > 0 ? (
                searchResults.map((hit) => {
                  const Icon = hit.icon;
                  return (
                    <button
                      key={hit.id}
                      type="button"
                      onClick={() => {
                        navigate(hit.path);
                        setSearchFocused(false);
                        setGlobalSearch('');
                      }}
                      className="w-full px-3 py-2 text-left hover:bg-bg-card-hover flex items-start gap-2.5 transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5 text-accent-primary mt-0.5 shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-medium text-text-primary truncate">
                          {hit.label}
                        </div>
                        <div className="text-[11px] text-text-muted truncate">{hit.sub}</div>
                      </div>
                    </button>
                  );
                })
              ) : (
                <div className="px-3 py-3 text-xs text-text-muted text-center">
                  No matching videos or AI topics found.
                </div>
              )}
            </div>
          )}
        </div>

        {/* Date Range Selector */}
        <Dropdown
          align="right"
          value={dateRange}
          items={DATE_RANGES.map((r) => ({
            value: r.value,
            label: r.label,
            icon: Calendar,
            onClick: () => setDateRange(r.value),
          }))}
          trigger={
            <button
              type="button"
              className="h-9 px-2.5 sm:px-3 rounded-lg bg-bg-card hover:bg-bg-card-hover border border-border-subtle text-xs font-medium text-text-primary inline-flex items-center gap-1.5 transition-colors"
            >
              <Calendar className="w-3.5 h-3.5 text-text-secondary" />
              <span className="hidden sm:inline">{activeDateLabel}</span>
              <span className="sm:hidden uppercase">{dateRange}</span>
            </button>
          }
        />

        {/* Theme Toggle */}
        <Tooltip content={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="h-9 w-9 rounded-lg bg-bg-card hover:bg-bg-card-hover border border-border-subtle flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </Tooltip>

        {/* Notifications */}
        <div ref={notifRef} className="relative">
          <button
            type="button"
            onClick={() => setNotifOpen((o) => !o)}
            aria-label="Notifications"
            className="relative h-9 w-9 rounded-lg bg-bg-card hover:bg-bg-card-hover border border-border-subtle flex items-center justify-center text-text-secondary hover:text-text-primary transition-colors"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent-primary" />
            )}
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-1.5 w-80 max-w-[calc(100vw-2rem)] rounded-xl bg-bg-card border border-border-subtle shadow-dropdown overflow-hidden z-50">
              <div className="px-3.5 py-2.5 border-b border-border-subtle flex items-center justify-between">
                <span className="text-xs font-semibold text-text-primary">
                  Notifications ({unreadCount} unread)
                </span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="text-[11px] text-accent-primary hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="divide-y divide-border-subtle max-h-80 overflow-y-auto">
                {notifications.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => {
                      markNotificationRead(n.id);
                      setNotifOpen(false);
                      navigate(n.route);
                    }}
                    className="w-full px-3.5 py-3 text-left hover:bg-bg-card-hover transition-colors flex items-start gap-2.5"
                  >
                    <span
                      className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${
                        n.unread ? 'bg-accent-primary' : 'bg-transparent'
                      }`}
                    />
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-text-primary">{n.title}</div>
                      <p className="text-[11px] text-text-secondary mt-0.5 line-clamp-2">
                        {n.message}
                      </p>
                      <span className="text-[10px] text-text-muted mt-1 inline-block">
                        {n.time}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Avatar Dropdown */}
        <Dropdown
          align="right"
          menuClassName="w-56"
          items={[
            {
              label: 'Account & Profile',
              icon: Settings,
              onClick: () => navigate('/settings'),
            },
            {
              label: 'Connected Channels',
              icon: Radio,
              onClick: () => navigate('/channels'),
            },
            {
              label: 'Run Onboarding Flow',
              icon: UserCheck,
              onClick: () => navigate('/onboarding'),
            },
            { divider: true },
            {
              label: 'Sign out',
              icon: LogOut,
              danger: true,
              onClick: handleLogout,
            },
          ]}
          trigger={
            <button
              type="button"
              aria-label="User menu"
              className="h-9 pl-1.5 pr-2.5 rounded-lg bg-bg-card hover:bg-bg-card-hover border border-border-subtle flex items-center gap-2 transition-colors"
            >
              <div className="w-6 h-6 rounded-full bg-accent-primary/20 border border-accent-primary/40 flex items-center justify-center text-[11px] font-semibold text-accent-primary">
                {user?.avatarInitials || 'AM'}
              </div>
              <span className="hidden xl:inline text-xs font-medium text-text-primary max-w-[100px] truncate">
                {user?.name || 'Alex Morgan'}
              </span>
            </button>
          }
        />
      </div>
    </header>
  );
}
