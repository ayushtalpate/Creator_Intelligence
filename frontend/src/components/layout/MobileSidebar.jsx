import { useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Check, Plus, ChevronsUpDown } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import Dropdown from '../common/Dropdown';
import { SIDEBAR_SECTIONS } from '../../constants/navigation';
import { useDemo } from '../../context/DemoContext';
import { useAuth } from '../../context/AuthContext';
import { cn } from '../../utils/cn';
import { formatNumber } from '../../utils/formatters';

export default function MobileSidebar({ open, onClose }) {
  const { channels, activeChannel, setActiveChannelId } = useDemo();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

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
      onClick: () => {
        navigate('/channels');
        onClose();
      },
    },
  ];

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 w-[272px] max-w-[85vw] bg-bg-sidebar border-r border-border-subtle h-full flex flex-col"
          >
            <div className="h-16 px-4 flex items-center justify-between border-b border-border-subtle">
              <BrandLogo />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close navigation menu"
                className="p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-card"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-3 py-3 border-b border-border-subtle">
              <Dropdown
                className="w-full"
                menuClassName="w-60"
                value={activeChannel?.id}
                items={channelItems}
                trigger={
                  <button
                    type="button"
                    className="w-full flex items-center gap-2.5 p-2 rounded-lg bg-bg-card border border-border-subtle text-left"
                  >
                    <div
                      className={cn(
                        'w-7 h-7 rounded-md bg-gradient-to-br flex items-center justify-center text-[11px] font-semibold text-white shrink-0',
                        activeChannel?.avatarBg || 'from-violet-600 to-indigo-600'
                      )}
                    >
                      {activeChannel?.initials || 'CA'}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-medium text-text-primary truncate">
                        {activeChannel?.name || 'CodeWithAlex'}
                      </div>
                      <div className="text-[11px] text-text-secondary truncate">
                        {formatNumber(activeChannel?.subscribers)} subs
                      </div>
                    </div>
                    <ChevronsUpDown className="w-3.5 h-3.5 text-text-muted" />
                  </button>
                }
              />
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-5">
              {SIDEBAR_SECTIONS.map((section) => (
                <div key={section.title}>
                  <div className="px-2.5 mb-1.5 text-[10px] font-semibold tracking-wider text-text-muted uppercase">
                    {section.title}
                  </div>
                  <div className="space-y-0.5">
                    {section.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <NavLink
                          key={item.path}
                          to={item.path}
                          onClick={onClose}
                          className={({ isActive }) =>
                            cn(
                              'flex items-center gap-2.5 px-2.5 py-2.5 rounded-lg text-sm font-medium transition-colors',
                              isActive
                                ? 'bg-accent-primary/15 text-text-primary'
                                : 'text-text-secondary hover:text-text-primary hover:bg-bg-card'
                            )
                          }
                        >
                          <Icon className="w-4 h-4 shrink-0" />
                          <span className="flex-1 truncate">{item.label}</span>
                          {item.badge && (
                            <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-accent-primary/20 text-accent-primary">
                              {item.badge}
                            </span>
                          )}
                        </NavLink>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>

            <div className="p-3 border-t border-border-subtle">
              <div className="flex items-center gap-2.5 p-2">
                <div className="w-8 h-8 rounded-full bg-accent-primary/20 border border-accent-primary/40 flex items-center justify-center text-xs font-semibold text-accent-primary">
                  {user?.avatarInitials || 'AM'}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-medium text-text-primary truncate">
                    {user?.name || 'Alex Morgan'}
                  </div>
                  <div className="text-[11px] text-text-secondary truncate">
                    {user?.email || 'alex@codewithalex.dev'}
                  </div>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
