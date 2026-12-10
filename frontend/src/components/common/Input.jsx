import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

const Input = forwardRef(function Input(
  { label, error, hint, icon: Icon, rightElement, className, id, ...props },
  ref
) {
  const inputId = id || props.name;
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-xs font-medium text-text-secondary"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <Icon className="w-4 h-4 text-text-muted absolute left-3 pointer-events-none" />
        )}
        <input
          ref={ref}
          id={inputId}
          className={cn(
            'w-full h-9 rounded-lg bg-bg-secondary border border-border-subtle px-3 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary/40 disabled:opacity-60',
            Icon && 'pl-9',
            rightElement && 'pr-10',
            error && 'border-status-danger focus:border-status-danger focus:ring-status-danger/30',
            className
          )}
          {...props}
        />
        {rightElement && (
          <div className="absolute right-2.5 flex items-center">{rightElement}</div>
        )}
      </div>
      {error ? (
        <p className="text-xs text-status-danger">{error}</p>
      ) : hint ? (
        <p className="text-xs text-text-muted">{hint}</p>
      ) : null}
    </div>
  );
});

export default Input;
