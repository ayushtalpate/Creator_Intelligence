import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function Dropdown({
  trigger,
  label,
  items = [],
  value,
  onSelect,
  align = 'left',
  className,
  menuClassName,
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div ref={ref} className={cn('relative inline-block', className)}>
      {trigger ? (
        <div onClick={() => setOpen((o) => !o)} className="cursor-pointer">
          {trigger}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="h-9 px-3 rounded-lg bg-bg-card hover:bg-bg-card-hover border border-border-subtle text-sm text-text-primary inline-flex items-center justify-between gap-2 transition-colors"
        >
          <span className="truncate">{label}</span>
          <ChevronDown
            className={cn(
              'w-3.5 h-3.5 text-text-secondary transition-transform duration-150',
              open && 'rotate-180'
            )}
          />
        </button>
      )}

      {open && (
        <div
          className={cn(
            'absolute mt-1.5 min-w-[180px] rounded-xl bg-bg-card border border-border-subtle shadow-dropdown py-1.5 z-40',
            align === 'right' ? 'right-0' : 'left-0',
            menuClassName
          )}
        >
          {items.map((item, index) => {
            if (item.divider) {
              return <div key={`div-${index}`} className="my-1 border-t border-border-subtle" />;
            }
            const Icon = item.icon;
            const active = value !== undefined && item.value === value;
            return (
              <button
                key={item.value ?? item.label ?? index}
                type="button"
                disabled={item.disabled}
                onClick={() => {
                  onSelect?.(item);
                  item.onClick?.();
                  setOpen(false);
                }}
                className={cn(
                  'w-full px-3 py-2 text-left text-xs flex items-center gap-2.5 transition-colors disabled:opacity-50',
                  active
                    ? 'bg-accent-primary/15 text-accent-primary font-medium'
                    : item.danger
                    ? 'text-status-danger hover:bg-status-danger/10'
                    : 'text-text-secondary hover:text-text-primary hover:bg-bg-card-hover'
                )}
              >
                {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
                <span className="flex-1 truncate">{item.label}</span>
                {item.badge && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-bg-elevated text-text-secondary">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
