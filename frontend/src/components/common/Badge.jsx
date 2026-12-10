import { cn } from '../../utils/cn';

const VARIANTS = {
  neutral: 'bg-bg-elevated text-text-secondary border-border-subtle',
  accent: 'bg-accent-primary/15 text-accent-primary border-accent-primary/30',
  indigo: 'bg-accent-secondary/15 text-accent-secondary border-accent-secondary/30',
  success: 'bg-status-success/15 text-status-success border-status-success/30',
  warning: 'bg-status-warning/15 text-status-warning border-status-warning/30',
  danger: 'bg-status-danger/15 text-status-danger border-status-danger/30',
};

export default function Badge({ children, variant = 'neutral', className, dot = false }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[11px] font-medium border whitespace-nowrap',
        VARIANTS[variant] || VARIANTS.neutral,
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full',
            variant === 'success'
              ? 'bg-status-success'
              : variant === 'warning'
              ? 'bg-status-warning'
              : variant === 'danger'
              ? 'bg-status-danger'
              : 'bg-accent-primary'
          )}
        />
      )}
      {children}
    </span>
  );
}
