import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import LoadingSpinner from './LoadingSpinner';

const VARIANTS = {
  primary:
    'bg-accent-primary hover:bg-accent-hover text-white shadow-sm border border-transparent',
  secondary:
    'bg-bg-card hover:bg-bg-card-hover text-text-primary border border-border-subtle',
  ghost:
    'bg-transparent hover:bg-bg-card-hover text-text-secondary hover:text-text-primary border border-transparent',
  danger:
    'bg-status-danger/10 hover:bg-status-danger/20 text-status-danger border border-status-danger/25',
  outline:
    'bg-transparent hover:bg-bg-card text-text-primary border border-border-strong',
};

const SIZES = {
  xs: 'h-7 px-2.5 text-xs rounded-md gap-1.5',
  sm: 'h-8 px-3 text-xs rounded-lg gap-1.5',
  md: 'h-9 px-4 text-sm rounded-lg gap-2',
  lg: 'h-10 px-5 text-sm rounded-lg gap-2',
};

const Button = forwardRef(function Button(
  {
    children,
    variant = 'primary',
    size = 'md',
    loading = false,
    disabled = false,
    icon: Icon,
    className,
    type = 'button',
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary/60 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap',
        VARIANTS[variant] || VARIANTS.primary,
        SIZES[size] || SIZES.md,
        className
      )}
      {...props}
    >
      {loading ? (
        <LoadingSpinner size="sm" />
      ) : Icon ? (
        <Icon className="w-4 h-4 shrink-0" />
      ) : null}
      {children}
    </button>
  );
});

export default Button;
